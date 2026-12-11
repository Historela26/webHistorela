import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { createServer as createHttpServer } from 'node:http';
import { mkdirSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { DatabaseSync } from 'node:sqlite';
import express from 'express';
import { createServer as createViteServer } from 'vite';

const scryptAsync = promisify(scrypt);
const app = express();
const httpServer = createHttpServer(app);
const production = process.argv.includes('--production');
const dataDirectory = process.env.LOCALAPPDATA || path.join(os.homedir(), '.historela');
const databasePath = path.resolve(
  process.env.HISTORELA_DB_PATH || path.join(dataDirectory, 'historela.sqlite')
);
const sessionDurationMs = 7 * 24 * 60 * 60 * 1000;
const passwordKeyLength = 64;

mkdirSync(path.dirname(databasePath), { recursive: true });

const database = new DatabaseSync(databasePath);
database.exec(`
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL COLLATE NOCASE UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS sessions_user_id_idx ON sessions(user_id);
`);
database.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(Date.now());

const liveServerOrigins = new Set([
  'http://localhost:5500',
  'http://127.0.0.1:5500',
  'http://localhost:5501',
  'http://127.0.0.1:5501'
]);

function hashSessionToken(token) {
  return createHash('sha256').update(token).digest('hex');
}

function readSessionToken(request) {
  const match = request.headers.cookie?.match(/(?:^|;\s*)historela_session=([^;]*)/);
  return match ? match[1] : null;
}

function setSessionCookie(response, token) {
  const cookie = [
    `historela_session=${token}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    `Max-Age=${sessionDurationMs / 1000}`
  ];
  if (process.env.COOKIE_SECURE === 'true') cookie.push('Secure');
  response.setHeader('Set-Cookie', cookie.join('; '));
}

function clearSessionCookie(response) {
  const cookie = ['historela_session=', 'HttpOnly', 'SameSite=Lax', 'Path=/', 'Max-Age=0'];
  if (process.env.COOKIE_SECURE === 'true') cookie.push('Secure');
  response.setHeader('Set-Cookie', cookie.join('; '));
}

async function createPasswordHash(password) {
  const salt = randomBytes(16);
  const derivedKey = await scryptAsync(password, salt, passwordKeyLength, {
    N: 32768,
    maxmem: 64 * 1024 * 1024
  });
  return `scrypt$${salt.toString('hex')}$${derivedKey.toString('hex')}`;
}

async function verifyPassword(password, storedHash) {
  const [algorithm, saltHex, keyHex] = storedHash.split('$');
  if (algorithm !== 'scrypt' || !saltHex || !keyHex) return false;

  const salt = Buffer.from(saltHex, 'hex');
  const expectedKey = Buffer.from(keyHex, 'hex');
  const actualKey = await scryptAsync(password, salt, expectedKey.length, {
    N: 32768,
    maxmem: 64 * 1024 * 1024
  });
  return expectedKey.length === actualKey.length && timingSafeEqual(expectedKey, actualKey);
}

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email };
}

function startSession(response, userId) {
  const token = randomBytes(32).toString('base64url');
  database.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)')
    .run(hashSessionToken(token), userId, Date.now() + sessionDurationMs);
  setSessionCookie(response, token);
}

function getSessionUser(request) {
  const token = readSessionToken(request);
  if (!token) return null;

  const tokenHash = hashSessionToken(token);
  const session = database.prepare(`
    SELECT users.id, users.name, users.email, sessions.expires_at
    FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ?
  `).get(tokenHash);

  if (!session) return null;
  if (session.expires_at <= Date.now()) {
    database.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
    return null;
  }
  return session;
}

app.disable('x-powered-by');
app.use((request, response, next) => {
  const origin = request.headers.origin;
  if (!production && liveServerOrigins.has(origin)) {
    response.setHeader('Access-Control-Allow-Origin', origin);
    response.setHeader('Access-Control-Allow-Credentials', 'true');
    response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    response.setHeader('Vary', 'Origin');
    if (request.method === 'OPTIONS') return response.sendStatus(204);
  }
  next();
});
app.use(express.json({ limit: '10kb' }));
app.use('/api', (_request, response, next) => {
  response.setHeader('Cache-Control', 'no-store');
  next();
});

app.post('/api/auth/register', async (request, response) => {
  const { name, email, password } = request.body || {};
  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    !name.trim() ||
    name.trim().length > 80 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    password.length < 8 ||
    password.length > 128
  ) {
    return response.status(400).json({
      error: 'Ingresa un nombre, un correo válido y una contraseña de 8 a 128 caracteres.'
    });
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (database.prepare('SELECT id FROM users WHERE email = ?').get(normalizedEmail)) {
    return response.status(409).json({ error: 'Ya existe una cuenta con ese correo.' });
  }

  try {
    const passwordHash = await createPasswordHash(password);
    database.exec('BEGIN IMMEDIATE');
    let transactionOpen = true;
    try {
      const result = database.prepare(
        'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)'
      ).run(name.trim(), normalizedEmail, passwordHash);
      const userId = Number(result.lastInsertRowid);
      database.exec('COMMIT');
      transactionOpen = false;
      return response.status(201).json({
        user: publicUser({ id: userId, name: name.trim(), email: normalizedEmail })
      });
    } catch (error) {
      if (transactionOpen) database.exec('ROLLBACK');
      throw error;
    }
  } catch (error) {
    if (error.code === 'ERR_SQLITE_ERROR' && error.message.includes('UNIQUE constraint failed')) {
      return response.status(409).json({ error: 'Ya existe una cuenta con ese correo.' });
    }
    console.error('Error al registrar una cuenta:', error);
    return response.status(500).json({ error: 'No se pudo crear la cuenta. Inténtalo de nuevo.' });
  }
});

app.post('/api/auth/login', async (request, response) => {
  const { email, password } = request.body || {};
  if (typeof email !== 'string' || typeof password !== 'string') {
    return response.status(400).json({ error: 'Ingresa tu correo y contraseña.' });
  }

  try {
    const user = database.prepare(
      'SELECT id, name, email, password_hash FROM users WHERE email = ?'
    ).get(email.trim().toLowerCase());
    if (!user || !(await verifyPassword(password, user.password_hash))) {
      return response.status(401).json({ error: 'Correo o contraseña incorrectos.' });
    }

    startSession(response, user.id);
    return response.json({ user: publicUser(user) });
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    return response.status(500).json({ error: 'No se pudo iniciar sesión. Inténtalo de nuevo.' });
  }
});

app.get('/api/auth/me', (request, response) => {
  const user = getSessionUser(request);
  response.json({ user: user ? publicUser(user) : null });
});

app.post('/api/auth/logout', (request, response) => {
  const token = readSessionToken(request);
  if (token) {
    database.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashSessionToken(token));
  }
  clearSessionCookie(response);
  response.json({ success: true });
});

app.use('/api', (_request, response) => {
  response.status(404).json({ error: 'La ruta solicitada no existe.' });
});

if (production) {
  const distDirectory = path.resolve('dist');
  app.use(express.static(distDirectory));
  app.get('*', (_request, response) => response.sendFile(path.join(distDirectory, 'index.html')));
} else {
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: { server: httpServer } },
    appType: 'spa'
  });
  app.use(vite.middlewares);
}

app.use((error, _request, response, _next) => {
  if (error.status === 400 && error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'El cuerpo de la solicitud no es válido.' });
  }
  console.error('Error no controlado en el servidor:', error);
  return response.status(500).json({ error: 'Ocurrió un error interno.' });
});

const port = Number(process.env.PORT) || 3000;
httpServer.listen(port, process.env.HOST || '0.0.0.0', () => {
  console.log(`HISTORELA disponible en http://localhost:${port}`);
  console.log(`Base de datos SQLite: ${databasePath}`);
});

function closeServer() {
  httpServer.close(() => {
    database.close();
    process.exit(0);
  });
}

process.on('SIGINT', closeServer);
process.on('SIGTERM', closeServer);
