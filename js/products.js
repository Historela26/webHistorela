/**
 * HISTORELA — BOOKS AND TOYS
 * Curated Catalog & Product Data
 */

const featuredBookCover = new URL('../src/assets/images/featured_book_cover_1794197220576.jpg', import.meta.url).href;
const curatedBookImage = new URL('../src/assets/images/curated_book_flatlay_1794197237013.jpg', import.meta.url).href;
const heroReadingImage = new URL('../src/assets/images/hero_reading_world_1794197221546.jpg', import.meta.url).href;
const storeInteriorImage = new URL('../src/assets/images/about_store_interior_1794197236655.jpg', import.meta.url).href;

export const CATEGORIES = [
  { id: 'all', name: 'Todos los títulos', count: 18, description: 'La colección completa seleccionada para ti' },
  { id: 'fiction', name: 'Ficción', count: 4, description: 'Voces literarias contemporáneas y relatos fascinantes' },
  { id: 'classics', name: 'Clásicos', count: 3, description: 'Ediciones atemporales encuadernadas en tela' },
  { id: 'personal-development', name: 'Desarrollo personal', count: 3, description: 'Filosofía, atención plena y vida consciente' },
  { id: 'history', name: 'Historia', count: 3, description: 'Crónicas de civilizaciones, archivos olvidados y logros humanos' },
  { id: 'mystery-thriller', name: 'Misterio y suspenso', count: 2, description: 'Intrigas, enigmas y atmósferas cautivadoras' },
  { id: 'romance', name: 'Romance', count: 2, description: 'Prosa apasionada, afectos serenos y vínculos perdurables' },
  { id: 'fantasy-scifi', name: 'Fantasía y ciencia ficción', count: 2, description: 'Universos míticos y mundos imaginarios' },
  { id: 'childrens-books', name: 'Libros infantiles', count: 2, description: 'Relatos fantásticos e ilustraciones para lectores jóvenes' },
  { id: 'education', name: 'Educación y juguetes', count: 2, description: 'Juguetes de madera y objetos de aprendizaje sensorial' }
];

export const PRODUCTS = [
  {
    id: 'arch-solitude',
    title: 'La arquitectura de la soledad',
    author: 'Clara Vance',
    publisher: 'Atelier Press, London',
    category: 'fiction',
    categoryName: 'Ficción',
    price: 32.00,
    originalPrice: 38.00,
    isTrending: true,
    isNewRelease: true,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 168,
    image: featuredBookCover,
    accentColor: '#002564',
    badge: 'Tendencia',
    synopsis: 'Una fascinante meditación sobre la memoria, la geometría sagrada y las habitaciones silenciosas que construimos dentro de nosotros. Entre un observatorio en la costa de Bretaña y una antigua biblioteca de Lisboa, Vance entrelaza la observación celestial con los anhelos más íntimos.',
    authorBio: 'Clara Vance es una novelista galardonada y geógrafa cultural radicada en Edimburgo. Su obra explora los cruces entre el paisaje, la astronomía y la historia de la arquitectura.',
    specs: {
      isbn: '978-0-9844-3210-9',
      pages: 368,
      format: 'Tapa dura de lino con estampado en lámina dorada',
      language: 'Inglés',
      publishedDate: 'Septiembre de 2026',
      dimensions: '155 × 230 mm'
    },
    quote: '“To be quiet in the presence of stones and stars is not solitude; it is communion.”',
    matchTags: {
      mood: 'contemplative',
      genre: 'fiction',
      pace: 'reflective',
      format: 'hardcover'
    }
  },
  {
    id: 'hidden-life-trees',
    title: 'La memoria oculta del dosel del bosque',
    author: 'Peter Wohlleben & S. Aris',
    publisher: 'Verdant Editions',
    category: 'history',
    categoryName: 'Historia y naturaleza',
    price: 29.50,
    originalPrice: null,
    isTrending: true,
    isNewRelease: false,
    isBestseller: true,
    rating: 4.8,
    reviewsCount: 214,
    image: curatedBookImage,
    accentColor: '#07566A',
    badge: 'Recomendación del equipo',
    synopsis: 'Una investigación monumental sobre la comunicación de las antiguas redes de raíces de los árboles a través del micelio subterráneo, un reflejo de los archivos históricos humanos y de la supervivencia a lo largo de los milenios.',
    authorBio: 'Peter Wohlleben trabajó durante más de veinte años como guardabosques en las montañas de Eifel. S. Aris es historiador de botánica en Cambridge.',
    specs: {
      isbn: '978-1-5534-8891-2',
      pages: 320,
      format: 'Encuadernado en tela con separador de seda',
      language: 'Inglés',
      publishedDate: 'Agosto de 2026',
      dimensions: '148 × 210 mm'
    },
    quote: '“A tree can be only as strong as the forest that envelops it.”',
    matchTags: {
      mood: 'philosophical',
      genre: 'history',
      pace: 'steady',
      format: 'hardcover'
    }
  },
  {
    id: 'phosphorescence',
    title: 'Fosforescencia: asombro y maravilla',
    author: 'Julia Baird',
    publisher: 'Fourth Estate Books',
    category: 'personal-development',
    categoryName: 'Desarrollo personal',
    price: 26.00,
    originalPrice: 30.00,
    isTrending: true,
    isNewRelease: true,
    isBestseller: false,
    rating: 4.9,
    reviewsCount: 95,
    image: curatedBookImage,
    accentColor: '#E8755B',
    badge: 'Más vendido',
    synopsis: 'Una exploración íntima y luminosa sobre cómo encontrar una luz interior que nos sostenga en épocas de sequía emocional, inspirada en la biología marina, la contemplación estoica y la historia natural.',
    authorBio: 'Julia Baird es periodista, presentadora e historiadora. Escribe para The New York Times y revistas literarias nacionales.',
    specs: {
      isbn: '978-0-0630-1120-4',
      pages: 288,
      format: 'Tapa blanda texturizada con relieve',
      language: 'Inglés',
      publishedDate: 'Octubre de 2026',
      dimensions: '135 × 205 mm'
    },
    quote: '“The light that sustains us is often quiet, subterranean, and found only when we slow our stride.”',
    matchTags: {
      mood: 'uplifting',
      genre: 'personal-development',
      pace: 'reflective',
      format: 'paperback'
    }
  },
  {
    id: 'meditations-aurelius',
    title: 'Meditaciones: diario de un emperador',
    author: 'Marcus Aurelius',
    publisher: 'Historela Library Classics',
    category: 'classics',
    categoryName: 'Clásicos',
    price: 34.00,
    originalPrice: 40.00,
    isTrending: false,
    isNewRelease: true,
    isBestseller: true,
    rating: 5.0,
    reviewsCount: 340,
    image: curatedBookImage,
    accentColor: '#002564',
    badge: 'Edición patrimonial Historela',
    synopsis: 'Una traducción definitiva, restaurada recientemente y acompañada de anotaciones de especialistas de Oxford. Encuadernada en tela azul marino con cintas doradas y guardas impresas a mano.',
    authorBio: 'Marco Aurelio fue emperador romano entre los años 161 y 180, y uno de los últimos filósofos estoicos de la Antigüedad.',
    specs: {
      isbn: '978-0-1988-6622-0',
      pages: 256,
      format: 'Encuadernación en tela con cantos dorados',
      language: 'Inglés (del griego koiné)',
      publishedDate: 'Noviembre de 2026',
      dimensions: '140 × 215 mm'
    },
    quote: '“Dwell on the beauty of life. Watch the stars, and see yourself running with them.”',
    matchTags: {
      mood: 'philosophical',
      genre: 'classics',
      pace: 'reflective',
      format: 'hardcover'
    }
  },
  {
    id: 'wintering-may',
    title: 'Invernar: el poder del descanso y el retiro',
    author: 'Katherine May',
    publisher: 'Riverhead Books',
    category: 'personal-development',
    categoryName: 'Desarrollo personal',
    price: 24.50,
    originalPrice: null,
    isTrending: true,
    isNewRelease: false,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 182,
    image: curatedBookImage,
    accentColor: '#07566A',
    badge: 'Tendencia',
    synopsis: 'Una exploración conmovedora y reconfortante de las temporadas de pausa en la vida. May muestra que los períodos de barbecho no son fracasos, sino ritmos esenciales para la resiliencia y la renovación.',
    authorBio: 'Katherine May es una autora y ensayista de reconocimiento internacional que vive en la costa inglesa de Whitstable.',
    specs: {
      isbn: '978-0-5931-8958-0',
      pages: 272,
      format: 'Tapa dura con título grabado en bajo relieve',
      language: 'Inglés',
      publishedDate: 'Julio de 2026',
      dimensions: '145 × 215 mm'
    },
    quote: '“Plants and animals don’t fight the winter; they don’t pretend it’s not happening. They adapt. They retreat.”',
    matchTags: {
      mood: 'contemplative',
      genre: 'personal-development',
      pace: 'steady',
      format: 'hardcover'
    }
  },
  {
    id: 'odyssey-fagles',
    title: 'La Odisea: edición ilustrada',
    author: 'Homer (Trans. Robert Fagles)',
    publisher: 'Pelican Classical Press',
    category: 'classics',
    categoryName: 'Clásicos',
    price: 48.00,
    originalPrice: 55.00,
    isTrending: false,
    isNewRelease: true,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 128,
    image: heroReadingImage,
    accentColor: '#E9BD57',
    badge: 'Edición de colección',
    synopsis: 'El poema épico fundamental de la literatura occidental, en la célebre traducción de Robert Fagles, con 24 grabados de archivo en cobre y mapas históricos del Mediterráneo.',
    authorBio: 'Homero fue el legendario poeta griego de la Antigüedad a quien se atribuyen la Ilíada y la Odisea.',
    specs: {
      isbn: '978-0-1402-6886-7',
      pages: 560,
      format: 'Edición en estuche con lomo de cuero',
      language: 'Inglés (del griego antiguo)',
      publishedDate: 'Septiembre de 2026',
      dimensions: '175 × 255 mm'
    },
    quote: '“There is a time for many words, and there is also a time for sleep.”',
    matchTags: {
      mood: 'philosophical',
      genre: 'classics',
      pace: 'steady',
      format: 'hardcover'
    }
  },
  {
    id: 'shadow-wind',
    title: 'La sombra del viento',
    author: 'Carlos Ruiz Zafón',
    publisher: 'Penguin Modern Classics',
    category: 'mystery-thriller',
    categoryName: 'Misterio y suspenso',
    price: 27.00,
    originalPrice: 32.00,
    isTrending: true,
    isNewRelease: false,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 420,
    image: featuredBookCover,
    accentColor: '#002564',
    badge: 'Más vendido',
    synopsis: 'Barcelona, 1945: el padre de un niño, librero de antigüedades, lo lleva al secreto Cementerio de los Libros Olvidados. El volumen que elige lo sumerge en un laberinto de asesinatos, amores malditos y obsesiones.',
    authorBio: 'Carlos Ruiz Zafón fue uno de los autores españoles más leídos en el mundo desde Cervantes.',
    specs: {
      isbn: '978-0-1431-2639-3',
      pages: 512,
      format: 'Tapa blanda con bordes irregulares',
      language: 'Inglés (trad. de Lucia Graves)',
      publishedDate: 'Junio de 2026',
      dimensions: '135 × 210 mm'
    },
    quote: '“Every book, every volume you see here, has a soul. The soul of the person who wrote it and of those who read it.”',
    matchTags: {
      mood: 'gripping',
      genre: 'mystery-thriller',
      pace: 'fast-paced',
      format: 'paperback'
    }
  },
  {
    id: 'chronicles-lost-cities',
    title: 'Crónicas de la cartografía olvidada',
    author: 'Dr. Alistair Thorne',
    publisher: 'Geographical Archive Press',
    category: 'history',
    categoryName: 'Historia',
    price: 36.50,
    originalPrice: null,
    isTrending: false,
    isNewRelease: true,
    isBestseller: false,
    rating: 4.7,
    reviewsCount: 79,
    image: storeInteriorImage,
    accentColor: '#07566A',
    badge: 'Novedad',
    synopsis: 'Un suntuoso atlas visual que relata la historia de los mapas perdidos de los navegantes del Renacimiento, las islas míticas que desaparecieron de las cartas náuticas y la manera en que la imaginación humana trazó nuestras fronteras.',
    authorBio: 'El Dr. Alistair Thorne es curador emérito de las colecciones cartográficas de la Biblioteca Bodleiana.',
    specs: {
      isbn: '978-1-9122-4411-9',
      pages: 410,
      format: 'Tapa dura de gran formato con mapas desplegables',
      language: 'Inglés',
      publishedDate: 'Octubre de 2026',
      dimensions: '215 × 290 mm'
    },
    quote: '“The map does not merely describe the world; it dreams the destination before the voyage begins.”',
    matchTags: {
      mood: 'contemplative',
      genre: 'history',
      pace: 'steady',
      format: 'hardcover'
    }
  },
  {
    id: 'tokyo-listening-rooms',
    title: 'Las salas de escucha de Tokio',
    author: 'Kenji Takahashi',
    publisher: 'Sound & Space Editions',
    category: 'fiction',
    categoryName: 'Ficción',
    price: 25.00,
    originalPrice: 29.00,
    isTrending: true,
    isNewRelease: true,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 110,
    image: featuredBookCover,
    accentColor: '#E8755B',
    badge: 'Lanzamiento reciente',
    synopsis: 'En un callejón lluvioso de Shibuya, el dueño de un café de jazz para audiófilos presencia cómo tres generaciones de desconocidos confiesan secretos que nunca se atreverían a susurrar a plena luz.',
    authorBio: 'Kenji Takahashi es arquitecto y escritor de ficción radicado en Tokio. Sus novelas exploran la acústica y la memoria.',
    specs: {
      isbn: '978-4-0877-1044-8',
      pages: 296,
      format: 'Papel de tacto suave con guardas de papel washi',
      language: 'Inglés (trad. de Michael Emmerich)',
      publishedDate: 'Noviembre de 2026',
      dimensions: '130 × 195 mm'
    },
    quote: '“Between the needle dropping and the first note, there is an entire universe of anticipation.”',
    matchTags: {
      mood: 'contemplative',
      genre: 'fiction',
      pace: 'reflective',
      format: 'paperback'
    }
  },
  {
    id: 'invisible-cities-calvino',
    title: 'Las ciudades invisibles: edición tipográfica',
    author: 'Italo Calvino',
    publisher: 'Folio Typography Studio',
    category: 'fiction',
    categoryName: 'Ficción',
    price: 38.00,
    originalPrice: null,
    isTrending: false,
    isNewRelease: false,
    isBestseller: true,
    rating: 5.0,
    reviewsCount: 290,
    image: curatedBookImage,
    accentColor: '#E9BD57',
    badge: 'Recomendación del equipo',
    synopsis: 'Marco Polo imagina cincuenta y cinco ciudades para el emperador Kublai Kan. Cada una es una joya filosófica que explora el deseo, la memoria, el tiempo y el lenguaje. Ilustrada con tipografía artesanal impresa en prensa.',
    authorBio: 'Italo Calvino fue un periodista y escritor italiano de cuentos y novelas, reconocido por la brillante imaginación de sus relatos.',
    specs: {
      isbn: '978-0-1564-5380-6',
      pages: 192,
      format: 'Encuadernación en tela con detalle de impresión tipográfica artesanal',
      language: 'Inglés (trad. de William Weaver)',
      publishedDate: 'Mayo de 2026',
      dimensions: '140 × 210 mm'
    },
    quote: '“You take delight not in a city’s seven or seventy wonders, but in the answer it gives to a question of yours.”',
    matchTags: {
      mood: 'philosophical',
      genre: 'fiction',
      pace: 'reflective',
      format: 'hardcover'
    }
  },
  {
    id: 'stars-beneath-us',
    title: 'Las estrellas bajo nuestra piel',
    author: 'Mireille Duchamp',
    publisher: 'Celeste Press, Paris',
    category: 'romance',
    categoryName: 'Romance',
    price: 24.00,
    originalPrice: 28.00,
    isTrending: true,
    isNewRelease: true,
    isBestseller: false,
    rating: 4.7,
    reviewsCount: 88,
    image: featuredBookCover,
    accentColor: '#E8755B',
    badge: 'Tendencia',
    synopsis: 'Dos restauradores de vitrales que trabajan en Notre-Dame encuentran cartas ocultas desde 1889 entre los perfiles de plomo. El hallazgo revela un romance imposible que refleja el suyo.',
    authorBio: 'Mireille Duchamp es una novelista y conservadora francesa que reparte su tiempo entre París y Provenza.',
    specs: {
      isbn: '978-2-0704-5123-1',
      pages: 340,
      format: 'Tapa blanda con solapas francesas',
      language: 'Inglés',
      publishedDate: 'Septiembre de 2026',
      dimensions: '135 × 205 mm'
    },
    quote: '“We hold each other like fragile glass held up to the late October sun.”',
    matchTags: {
      mood: 'uplifting',
      genre: 'romance',
      pace: 'steady',
      format: 'paperback'
    }
  },
  {
    id: 'song-of-achilles',
    title: 'La canción de Aquiles',
    author: 'Madeline Miller',
    publisher: 'Bloomsbury Publishing',
    category: 'romance',
    categoryName: 'Romance',
    price: 22.50,
    originalPrice: null,
    isTrending: false,
    isNewRelease: false,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 512,
    image: curatedBookImage,
    accentColor: '#07566A',
    badge: 'Más vendido',
    synopsis: 'Una fascinante reimaginación de la Ilíada y del profundo vínculo entre Patroclo y Aquiles, desde su niñez hasta las trágicas costas de Troya.',
    authorBio: 'Madeline Miller tiene una maestría en Clásicas por la Universidad Brown y ganó el premio Orange. Es autora de Circe y La canción de Aquiles.',
    specs: {
      isbn: '978-1-4088-9138-4',
      pages: 368,
      format: 'Tapa dura con papel en relieve',
      language: 'Inglés',
      publishedDate: 'Marzo de 2026',
      dimensions: '130 × 200 mm'
    },
    quote: '“He is half of my soul, as the poets say.”',
    matchTags: {
      mood: 'gripping',
      genre: 'romance',
      pace: 'steady',
      format: 'paperback'
    }
  },
  {
    id: 'name-of-the-rose',
    title: 'El nombre de la rosa',
    author: 'Umberto Eco',
    publisher: 'Harcourt Heritage',
    category: 'mystery-thriller',
    categoryName: 'Misterio y suspenso',
    price: 31.00,
    originalPrice: 36.00,
    isTrending: false,
    isNewRelease: true,
    isBestseller: true,
    rating: 4.8,
    reviewsCount: 310,
    image: heroReadingImage,
    accentColor: '#002564',
    badge: 'Edición patrimonial Historela',
    synopsis: 'Estamos en 1327. En una rica abadía italiana, varios franciscanos son acusados de herejía. La investigación de fray Guillermo de Baskerville queda de pronto eclipsada por siete extrañas muertes en una biblioteca laberíntica.',
    authorBio: 'Umberto Eco fue un medievalista, semiólogo, filósofo y novelista italiano.',
    specs: {
      isbn: '978-0-1514-4647-6',
      pages: 536,
      format: 'Tapa dura con cubierta de laberinto grabada en bajo relieve',
      language: 'Inglés (trad. de William Weaver)',
      publishedDate: 'Octubre de 2026',
      dimensions: '150 × 225 mm'
    },
    quote: '“Books are not made to be believed, but to be subjected to inquiry.”',
    matchTags: {
      mood: 'philosophical',
      genre: 'mystery-thriller',
      pace: 'steady',
      format: 'hardcover'
    }
  },
  {
    id: 'solaris-lem',
    title: 'Solaris: traducción restaurada',
    author: 'Stanisław Lem',
    publisher: 'Faber Horizon',
    category: 'fantasy-scifi',
    categoryName: 'Fantasía y ciencia ficción',
    price: 26.50,
    originalPrice: 30.00,
    isTrending: true,
    isNewRelease: false,
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 140,
    image: featuredBookCover,
    accentColor: '#07566A',
    badge: 'Tendencia',
    synopsis: 'Un psicólogo enviado a investigar sucesos extraños en una estación que orbita el planeta oceánico Solaris descubre que el mar puede materializar la culpa y los anhelos del subconsciente humano.',
    authorBio: 'Stanisław Lem fue un escritor polaco de ciencia ficción y filosofía cuyas obras se han traducido a más de cuarenta idiomas.',
    specs: {
      isbn: '978-0-5712-1972-8',
      pages: 224,
      format: 'Tapa dura con acabado mate',
      language: 'Inglés (trad. de Bill Johnston)',
      publishedDate: 'Julio de 2026',
      dimensions: '135 × 210 mm'
    },
    quote: '“We don’t want to conquer the cosmos; we simply want to extend the boundaries of Earth to the frontiers of the cosmos.”',
    matchTags: {
      mood: 'philosophical',
      genre: 'fantasy-scifi',
      pace: 'steady',
      format: 'hardcover'
    }
  },
  {
    id: 'earthsea-illustrated',
    title: 'Un mago de Terramar',
    author: 'Ursula K. Le Guin',
    publisher: 'Gollancz Masterworks',
    category: 'fantasy-scifi',
    categoryName: 'Fantasía y ciencia ficción',
    price: 35.00,
    originalPrice: null,
    isTrending: false,
    isNewRelease: true,
    isBestseller: true,
    rating: 5.0,
    reviewsCount: 275,
    image: storeInteriorImage,
    accentColor: '#002564',
    badge: 'Edición de colección',
    synopsis: 'Una obra maestra de fantasía, lírica y atemporal, que sigue a Ged, el mago más grande de Terramar. En su juventud imprudente, desató una sombra terrible sobre el archipiélago, a la que solo él puede nombrar y enfrentar.',
    authorBio: 'Ursula K. Le Guin fue una escritora estadounidense de ficción especulativa y recibió varios premios Hugo, Nebula y National Book.',
    specs: {
      isbn: '978-1-4732-2355-4',
      pages: 240,
      format: 'Tapa dura con mapas a color',
      language: 'Inglés',
      publishedDate: 'Noviembre de 2026',
      dimensions: '155 × 230 mm'
    },
    quote: '“Only in silence the word, only in dark the light, only in dying life: bright the hawk’s flight on the empty sky.”',
    matchTags: {
      mood: 'uplifting',
      genre: 'fantasy-scifi',
      pace: 'steady',
      format: 'hardcover'
    }
  },
  {
    id: 'little-prince-linen',
    title: 'El principito: edición de colección en lino',
    author: 'Antoine de Saint-Exupéry',
    publisher: 'Reynal & Hitchcock Heritage',
    category: 'childrens-books',
    categoryName: 'Libros infantiles',
    price: 30.00,
    originalPrice: 35.00,
    isTrending: true,
    isNewRelease: true,
    isBestseller: true,
    rating: 5.0,
    reviewsCount: 460,
    image: curatedBookImage,
    accentColor: '#E9BD57',
    badge: 'Edición patrimonial Historela',
    synopsis: 'La entrañable fábula de un aviador varado en el Sahara que conoce a un principito llegado del asteroide B-612. Incluye ilustraciones en acuarela restauradas a partir del manuscrito original de 1943.',
    authorBio: 'Antoine de Saint-Exupéry fue un pionero de la aviación, poeta y escritor francés.',
    specs: {
      isbn: '978-0-1560-1219-5',
      pages: 112,
      format: 'Encuadernación en lino color crema con rosa en lámina dorada',
      language: 'Inglés',
      publishedDate: 'Octubre de 2026',
      dimensions: '180 × 230 mm'
    },
    quote: '“It is only with the heart that one can see rightly; what is essential is invisible to the eye.”',
    matchTags: {
      mood: 'uplifting',
      genre: 'childrens-books',
      pace: 'reflective',
      format: 'hardcover'
    }
  },
  {
    id: 'heirloom-wooden-astronomy',
    title: 'Planetario celeste de madera artesanal',
    author: 'Artesanos del Atelier Historela',
    publisher: 'Historela Artisan Workshop',
    category: 'education',
    categoryName: 'Educación y juguetes',
    price: 78.00,
    originalPrice: 90.00,
    isTrending: true,
    isNewRelease: true,
    isBestseller: false,
    rating: 4.9,
    reviewsCount: 64,
    image: storeInteriorImage,
    accentColor: '#002564',
    badge: 'Juguete artesanal',
    synopsis: 'Tallado a mano en nogal y arce de origen sostenible, con engranajes planetarios de latón. Representa con fluidez la rotación heliocéntrica de la Tierra, la Luna y los planetas interiores, para curiosos de todas las edades.',
    authorBio: 'Elaborado en pequeñas series limitadas por artesanos jugueteros tradicionales del valle de las montañas del Jura.',
    specs: {
      isbn: 'TOY-HIST-2026-04',
      pages: null,
      format: 'Juguete mecánico de nogal macizo y engranajes de latón',
      language: 'Incluye guía ilustrada',
      publishedDate: 'Noviembre de 2026',
      dimensions: '220 × 220 × 260 mm'
    },
    quote: '“Toys that invite touch, observation, and lifelong wonder.”',
    matchTags: {
      mood: 'philosophical',
      genre: 'education',
      pace: 'steady',
      format: 'toy'
    }
  },
  {
    id: 'wooden-forest-storytelling-blocks',
    title: 'Bloques nórdicos para inventar historias',
    author: 'Historela Studio',
    publisher: 'Historela Children & Play',
    category: 'childrens-books',
    categoryName: 'Infantil y juguetes',
    price: 44.00,
    originalPrice: null,
    isTrending: false,
    isNewRelease: true,
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 82,
    image: storeInteriorImage,
    accentColor: '#07566A',
    badge: 'Novedad',
    synopsis: 'Un conjunto de 24 bloques de tilo tallados a mano e impresos con motivos botánicos, mitológicos y animales. Diseñado para inspirar relatos imaginativos y juegos de equilibrio espacial.',
    authorBio: 'Diseñado por educadores infantiles y fabricantes de juguetes comprometidos con la exploración sensorial natural y sin pantallas.',
    specs: {
      isbn: 'TOY-HIST-2026-09',
      pages: null,
      format: '24 bloques de tilo en bolsa de algodón',
      language: 'Sin palabras / Universal',
      publishedDate: 'Septiembre de 2026',
      dimensions: 'Wood tray 240 × 180 mm'
    },
    quote: '“Before children read sentences, they build stories in their hands.”',
    matchTags: {
      mood: 'uplifting',
      genre: 'childrens-books',
      pace: 'steady',
      format: 'toy'
    }
  }
];

export const BRAND_VALUES = [
  {
    number: '01',
    title: 'Elegancia',
    tagline: 'La forma encuentra su esencia',
    description: 'Creemos que un libro es un objeto físico de belleza perdurable. Cada encuadernación de tela, serif grabada en bajo relieve y página libre de ácido celebra el ritual sensorial de la lectura.'
  },
  {
    number: '02',
    title: 'Conocimiento',
    tagline: 'Profundidad antes que velocidad',
    description: 'En una época de contenidos fugaces, nuestro catálogo reúne obras de valor intelectual perdurable, resonancia histórica y prosa transformadora, capaces de trascender las décadas.'
  },
  {
    number: '03',
    title: 'Serenidad',
    tagline: 'Un refugio para pensar con calma',
    description: 'Entrar en Historela es una invitación a respirar. Creamos espacios tranquilos, recorridos sin prisa y la alegría contemplativa de descubrir sin guion.'
  },
  {
    number: '04',
    title: 'Comunidad',
    tagline: 'Historias compartidas y recuerdos',
    description: 'Desde charlas al atardecer y lecturas de autores hasta juguetes que pasan de una generación a otra, reunimos mentes curiosas a través del poder de las historias.'
  }
];
