<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/6ff6bc3f-a671-4b49-8832-fff3aab67258

## Run Locally

**Prerequisites:** Node.js 22.13 or higher

1. Install dependencies: `npm install`
2. Set `GEMINI_API_KEY` in `.env.local` if required by the AI features.
3. Run the app: `npm run dev`

## Registro e inicio de sesión

En `http://localhost:3000/login.html` puedes crear una cuenta e iniciar sesión. Después del registro, el formulario vuelve al modo de inicio de sesión; el acceso correcto abre la página principal. El servidor guarda nombre, correo, fecha de registro y hash de contraseña en una base SQLite local; nunca almacena la contraseña en texto legible. En Windows la base está en `%LOCALAPPDATA%\Historela\historela.sqlite`; en otros sistemas, en `~/.historela/historela.sqlite`. Puedes cambiar la ubicación con `HISTORELA_DB_PATH`.

Si abres el sitio con VS Code Live Server (puerto 5500 o 5501), deja también `npm run dev` ejecutándose en una terminal para que el login pueda conectarse al servidor de autenticación.

Para producción, ejecuta `npm run build` y luego `npm start`. Configura `COOKIE_SECURE=true` cuando el sitio esté servido por HTTPS y usa una ruta de base de datos persistente (`HISTORELA_DB_PATH`) en el servidor.
