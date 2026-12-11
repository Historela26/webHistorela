/**
 * HISTORELA — BOOKS AND TOYS
 * HISTORELA book catalog.
 */

const categoryDefinitions = [
  { id: 'all', name: 'Todos los títulos', description: 'La colección completa de HISTORELA' },
  { id: 'fiction', name: 'Ficción', description: 'Novelas, relatos y aventuras inolvidables' },
  { id: 'classics', name: 'Clásicos', description: 'Obras literarias que atraviesan generaciones' },
  { id: 'personal-development', name: 'Filosofía y desarrollo personal', description: 'Ideas para pensar y vivir con intención' },
  { id: 'history', name: 'Historia y sociedad', description: 'Ensayos, memoria y pensamiento social' },
  { id: 'mystery-thriller', name: 'Misterio y suspenso', description: 'Relatos góticos, enigmas y mundos inquietantes' },
  { id: 'romance', name: 'Romance', description: 'Historias de amor y vínculos perdurables' },
  { id: 'fantasy-scifi', name: 'Fantasía y ciencia ficción', description: 'Mundos imaginarios y mitologías extraordinarias' },
  { id: 'childrens-books', name: 'Libros infantiles', description: 'Historias para lectores de todas las edades' }
];

const categoryNames = Object.fromEntries(
  categoryDefinitions.map(category => [category.id, category.name])
);

const panamericanaPrices = [
  23400, 17400, 17400, 25200, 29000, 17400, 44000, 31200,
  20900, 25200, 17400, 17400, 29400, 59400, 19100, 14000,
  57000, 29400, 60000, 17900, 10200, 13800, 17400, 18000,
  21000, 23400, 19700, 31200, 15000, 17400, 17400, 23400,
  25800, 13800, null, 15000, 17400, 39600, 60000, 14000,
  null, 35400, 19200, null, 41400, 26400, 44800, null
];

const panamericanaOriginalPrices = [
  39000, 29000, 29000, 42000, 29000, 29000, 62900, 52000,
  34900, 42000, 29000, 29000, 49000, 99000, 31900, 20000,
  57000, 49000, 60000, 29900, 17000, 23000, 29000, 30000,
  30000, 39000, 32900, 52000, 25000, 29000, 29000, 39000,
  43000, 23000, null, 25000, 29000, 66000, 60000, 20000,
  null, 59000, 32000, null, 69000, 44000, 56000, null
];

const coverEntries = [
  { title: 'Orgullo y prejuicio', author: 'Jane Austen', category: 'classics', synopsis: 'Elizabeth Bennet y el señor Darcy desafían sus prejuicios mientras el amor y las normas sociales ponen a prueba sus decisiones.' },
  { title: 'Frankenstein', author: 'Mary Shelley', category: 'classics', synopsis: 'El científico Víctor Frankenstein da vida a una criatura y enfrenta las consecuencias de su ambición y su abandono.' },
  { title: 'La Divina Comedia', author: 'Dante Alighieri', category: 'classics', synopsis: 'Dante recorre Infierno, Purgatorio y Paraíso en un viaje sobre la justicia, la fe y la búsqueda de salvación.' },
  { title: 'Crimen y castigo', author: 'Fiódor Dostoyevski', category: 'classics', synopsis: 'Tras cometer un crimen, Raskólnikov lucha con la culpa y sus ideas sobre la moral mientras un investigador sigue sus pasos.' },
  { title: 'La voluntad de poder', author: 'Friedrich Nietzsche', category: 'personal-development', synopsis: 'Nietzsche examina la voluntad de poder, la creación de valores y las fuerzas que impulsan la vida.' },
  { title: 'El lobo estepario', author: 'Hermann Hesse', category: 'fiction', synopsis: 'Harry Haller, dividido entre su lado humano y su espíritu solitario, emprende un viaje interior hacia la reconciliación.' },
  { title: 'De ratones y hombres', author: 'John Steinbeck', category: 'fiction', synopsis: 'George y Lennie recorren California soñando con una pequeña granja, en una historia de amistad y esperanzas frágiles.' },
  { title: 'El extranjero', author: 'Albert Camus', category: 'classics', synopsis: 'Meursault afronta un juicio tras un hecho inesperado, mientras su indiferencia expone el absurdo y las convenciones sociales.' },
  { title: 'Indigno de ser humano: El declive', author: 'Osamu Dazai', category: 'fiction', synopsis: 'Yozo oculta su desconexión del mundo tras una máscara de humor, en un retrato de soledad y desarraigo.' },
  { title: 'La vorágine', author: 'José Eustasio Rivera', category: 'classics', synopsis: 'Arturo Cova y Alicia se adentran en la selva amazónica, donde la naturaleza y la explotación revelan una realidad implacable.' },
  { title: 'La Ilíada', author: 'Homero', category: 'classics', synopsis: 'La cólera de Aquiles cambia el curso de la guerra de Troya en este poema de honor, destino y pérdida.' },
  { title: '1984', author: 'George Orwell', category: 'fantasy-scifi', synopsis: 'Winston Smith intenta conservar su libertad y su memoria bajo el control absoluto del Partido y el Gran Hermano.' },
  { title: 'El camino del estoico', author: 'Epicteto, Séneca y Marco Aurelio', category: 'personal-development', synopsis: 'Una selección de enseñanzas estoicas sobre virtud, dominio de sí y serenidad ante aquello que no podemos controlar.' },
  { title: 'Ética', author: 'Baruch Spinoza', category: 'personal-development', synopsis: 'Spinoza propone comprender a Dios, la naturaleza y las emociones para alcanzar una vida más libre y racional.' },
  { title: 'Manual de vida', author: 'Epicteto', category: 'personal-development', synopsis: 'Epicteto ofrece consejos prácticos para distinguir lo que depende de nosotros y actuar con virtud y serenidad.' },
  { title: 'Meditaciones', author: 'Marco Aurelio', category: 'personal-development', synopsis: 'Reflexiones de Marco Aurelio sobre la disciplina, la humildad y la calma frente a las dificultades.' },
  { title: 'El príncipe y La mandrágora', author: 'Nicolás Maquiavelo', category: 'classics', synopsis: 'Dos obras de Maquiavelo: un tratado sobre el poder político y una comedia de engaños, deseo y ambición.' },
  { title: 'Momentos estelares de la humanidad', author: 'Stefan Zweig', category: 'history', synopsis: 'Zweig recrea momentos decisivos de la historia en relatos donde un instante transforma el destino colectivo.' },
  { title: 'Noches blancas / Memorias del subsuelo', author: 'Fiódor Dostoyevski', category: 'classics', synopsis: 'Dos relatos sobre el anhelo amoroso, la soledad y las contradicciones que habitan la conciencia humana.' },
  { title: 'Narraciones extraordinarias', author: 'Edgar Allan Poe', category: 'mystery-thriller', synopsis: 'Una colección de cuentos que combina misterio, terror y suspense con personajes al límite de la razón.' },
  { title: 'La isla del tesoro', author: 'Robert Louis Stevenson', category: 'fiction', synopsis: 'Jim Hawkins encuentra un mapa del tesoro y zarpa en una aventura de piratas, lealtades inciertas y valentía.' },
  { title: 'El contrato social', author: 'Jean-Jacques Rousseau', category: 'history', synopsis: 'Rousseau reflexiona sobre la libertad, la soberanía popular y el pacto que puede dar legitimidad a una comunidad.' },
  { title: 'La vuelta al mundo en 80 días', author: 'Julio Verne', category: 'fiction', synopsis: 'Phileas Fogg acepta una apuesta y emprende un viaje contrarreloj alrededor del mundo junto a Passepartout.' },
  { title: 'Carmilla y otros relatos de terror', author: 'Sheridan Le Fanu', category: 'mystery-thriller', synopsis: 'Una historia gótica de vampirismo y relatos de terror exploran el miedo, el deseo y lo inexplicable.' },
  { title: 'Necronomicón', author: 'H. P. Lovecraft', category: 'fantasy-scifi', synopsis: 'Relatos de horror cósmico donde el saber prohibido revela fuerzas antiguas que superan la comprensión humana.' },
  { title: 'María', author: 'Jorge Isaacs', category: 'romance', synopsis: 'Efraín y María viven un amor profundo marcado por la distancia y la enfermedad, en el paisaje del Valle del Cauca.' },
  { title: 'El príncipe', author: 'Nicolás Maquiavelo', category: 'classics', synopsis: 'Maquiavelo analiza cómo se conquista, conserva y ejerce el poder en medio de las tensiones políticas.' },
  { title: 'El extranjero', author: 'Albert Camus', category: 'classics', synopsis: 'Meursault afronta un juicio tras un hecho inesperado, mientras su indiferencia expone el absurdo y las convenciones sociales.' },
  { title: 'Demian', author: 'Hermann Hesse', category: 'fiction', synopsis: 'Emil Sinclair busca su identidad y su propio camino, guiado por Demian en su tránsito hacia la madurez.' },
  { title: 'Los mitos de Cthulhu', author: 'H. P. Lovecraft', category: 'fantasy-scifi', synopsis: 'Relatos de horror cósmico sobre cultos, secretos y entidades ancestrales que desafían la visión humana del universo.' },
  { title: 'Frankenstein', author: 'Mary Shelley', category: 'classics', synopsis: 'El científico Víctor Frankenstein da vida a una criatura y enfrenta las consecuencias de su ambición y su abandono.' },
  { title: 'Orgullo y prejuicio', author: 'Jane Austen', category: 'classics', synopsis: 'Elizabeth Bennet y el señor Darcy desafían sus prejuicios mientras el amor y las normas sociales ponen a prueba sus decisiones.' },
  { title: 'Un mundo feliz', author: 'Aldous Huxley', category: 'fantasy-scifi', synopsis: 'En una sociedad diseñada para la estabilidad, algunos personajes cuestionan el control y el precio de la felicidad.' },
  { title: 'El faro del fin del mundo', author: 'Julio Verne', category: 'fiction', synopsis: 'Un grupo de fareros aislado enfrenta a piratas y a la violencia en una aventura de supervivencia en el fin del mundo.' },
  { title: 'Ana Karenina', author: 'León Tolstói', category: 'romance', synopsis: 'Anna desafía las convenciones de su época al vivir una relación que transforma su vida, mientras Levin busca sentido en el amor y la familia.' },
  { title: 'El principito', author: 'Antoine de Saint-Exupéry', category: 'childrens-books', synopsis: 'Un piloto perdido en el desierto conoce a un pequeño viajero cuyo relato invita a pensar en la amistad, el amor y la responsabilidad.' },
  { title: 'El Kybalion', author: 'Los Tres Iniciados', category: 'personal-development', synopsis: 'Una exposición de principios herméticos que relaciona la mente, la correspondencia, la vibración y otros conceptos sobre el universo.' },
  { title: 'Novela de ajedrez / Carta de una desconocida', author: 'Stefan Zweig', category: 'fiction', synopsis: 'Dos novelas breves: una partida de ajedrez revela la fragilidad mental; una carta póstuma cuenta un amor en secreto.' },
  { title: 'El arte de tener siempre la razón / El arte de tratar a las mujeres', author: 'Arthur Schopenhauer', category: 'personal-development', synopsis: 'Dos textos sobre la disputa y las relaciones entre los sexos, leídos como reflexiones polémicas de su época.' },
  { title: 'El libro de Enoc ilustrado', author: 'Autor anónimo', category: 'classics', synopsis: 'Un antiguo relato apocalíptico atribuido a Enoc reúne visiones sobre ángeles, juicio, justicia y el destino del mundo.' },
  { title: 'Los Evangelios apócrifos', author: 'Autoría colectiva', category: 'history', synopsis: 'Escritos cristianos antiguos, no incluidos en el canon bíblico, ofrecen otras voces y relatos sobre Jesús y sus seguidores.' },
  { title: 'El libro tibetano de los muertos', author: 'Padmasambhava', category: 'personal-development', synopsis: 'Un texto budista tibetano describe enseñanzas y rituales para acompañar la muerte y los estados posteriores.' },
  { title: 'Relatos eróticos y otras narraciones inconvenientes', author: 'Marqués de Sade', category: 'fiction', synopsis: 'Relatos provocadores sobre el deseo, el poder y la moral, con la transgresión como eje de sus conflictos.' },
  { title: 'Una habitación propia', author: 'Virginia Woolf', category: 'classics', synopsis: 'Woolf reflexiona sobre las condiciones materiales y la libertad intelectual que necesita una mujer para escribir.' },
  { title: 'El mito de Sísifo', author: 'Albert Camus', category: 'personal-development', synopsis: 'Camus explora el absurdo y plantea cómo vivir con lucidez en un mundo sin respuestas definitivas.' },
  { title: 'Mendel el de los libros / 24 horas en la vida de una mujer', author: 'Stefan Zweig', category: 'fiction', synopsis: 'Dos relatos: un librero apasionado enfrenta la persecución; una mujer recuerda una decisión que cambió su vida.' },
  { title: 'El hombre más rico de Babilonia', author: 'George S. Clason', category: 'personal-development', synopsis: 'A través de relatos ambientados en Babilonia, Clason presenta principios de ahorro, disciplina y administración del dinero.' },
  { title: 'Mindfulness para asesinos', author: 'Karsten Dusse', category: 'mystery-thriller', synopsis: 'Un abogado criminal intenta equilibrar su vida con técnicas de mindfulness, que pronto aplica de forma insólita a su trabajo.' }
];

const accentColors = {
  fiction: '#07566A',
  classics: '#002564',
  'personal-development': '#8B6B45',
  history: '#6E5B49',
  'mystery-thriller': '#283746',
  romance: '#9B5266',
  'fantasy-scifi': '#40546A',
  'childrens-books': '#D6A53D'
};

export const PRODUCTS = coverEntries.map((book, index) => {
  const page = String(index + 1).padStart(2, '0');
  const price = panamericanaPrices[index] ?? null;
  const originalPrice = panamericanaOriginalPrices[index] ?? null;

  return {
    ...book,
    id: `mariela-${page}`,
    categoryName: categoryNames[book.category],
    price,
    originalPrice,
    isTrending: index < 8,
    isNewRelease: false,
    isBestseller: false,
    accentColor: accentColors[book.category],
    badge: index < 8 ? 'Selección HISTORELA' : 'Colección HISTORELA',
    image: new URL(`../src/assets/images/portadas-mariela/portada-${page}.jpg`, import.meta.url).href
  };
});

export const CATEGORIES = categoryDefinitions.map(category => ({
  ...category,
  count: category.id === 'all'
    ? PRODUCTS.length
    : PRODUCTS.filter(product => product.category === category.id).length
}));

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
