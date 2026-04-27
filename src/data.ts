/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CreatorType = 'Child' | 'Adult' | 'Both';

export type Dimension = 'Red' | 'Yellow' | 'Blue' | 'Green';

export interface Artwork {
  id: number;
  title: string;
  date: string;
  context: string;
  creator: CreatorType;
  dimensions: Dimension[];
  observations: string[];
  imageUrl?: string;
}

export const DIMENSION_INFO: Record<Dimension, { name: string; color: string; description: string }> = {
  Red: { name: 'EMOCIONAL', color: '#B24C3D', description: 'Vínculos, afectos y expresión emocional' },
  Yellow: { name: 'RELACIONAL', color: '#C5A059', description: 'Comunicación e interacción social' },
  Blue: { name: 'SIMBÓLICA', color: '#4A6B9D', description: 'Imaginación y representación' },
  Green: { name: 'LINGÜÍSTICA', color: '#7A8C78', description: 'Vocabulario y organización de la experiencia' }
};

export const INITIAL_DATA: Artwork[] = [
  {
    id: 1,
    title: "Tarjetas Visuales",
    date: "2026-03-20",
    context: "Apoyos textuales para la comunicación escolar",
    creator: "Adult",
    dimensions: ["Green", "Yellow"],
    observations: ["Uso de palabras", "Intención comunicativa"]
  },
  {
    id: 2,
    title: "Tarjeta de Agradecimiento",
    date: "2026-03-24",
    context: "Dirigida al entorno escolar",
    creator: "Adult",
    dimensions: ["Red", "Yellow"],
    observations: ["Expresión afectiva", "Vínculo con la escuela"]
  },
  {
    id: 3,
    title: "Tortuguita-Mascota",
    date: "2026-04-07",
    context: "Creación de figura simbólica de acompañamiento",
    creator: "Child",
    dimensions: ["Red", "Blue"],
    observations: ["Proyección imaginativa", "Elaboración simbólica"]
  },
  {
    id: 4,
    title: "Regalo para Mamá",
    date: "2026-04-30",
    context: "Regalo afectivo",
    creator: "Child",
    dimensions: ["Red", "Yellow"],
    observations: ["Expresión afectiva", "Fortalecimiento del vínculo"]
  },
  {
    id: 5,
    title: "Maleta de Tortuga",
    date: "2026-05-01",
    context: "Narración ilustrada de un trayecto imaginado",
    creator: "Both",
    dimensions: ["Red", "Yellow", "Blue", "Green"],
    observations: ["Construcción narrativa", "Integración de experiencia"]
  },
  {
    id: 6,
    title: "Mimicraft",
    date: "2026-05-14",
    context: "Construcción manual inspirada en videojuegos",
    creator: "Child",
    dimensions: ["Blue", "Yellow"],
    observations: ["Exploración imaginativa", "Construcción de mundo"]
  },
  {
    id: 7,
    title: "Figuras Geométricas",
    date: "2026-05-25",
    context: "Exploración de vocabulario básico",
    creator: "Both",
    dimensions: ["Green"],
    observations: ["Ampliación de vocabulario", "Aproximación al lenguaje"]
  },
  {
    id: 8,
    title: "Concurso de Cocina",
    date: "2026-06-06",
    context: "Actividad colectiva entorno escolar",
    creator: "Adult",
    dimensions: ["Yellow"],
    observations: ["Participación entorno escolar", "Reconocimiento colectivo"]
  },
  {
    id: 9,
    title: "Juego de Cartas",
    date: "2026-06-10",
    context: "Creación autónoma de juego con diseño propio",
    creator: "Child",
    dimensions: ["Blue"],
    observations: ["Organización autónoma", "Proyección interacción"]
  },
  {
    id: 10,
    title: "Mona Lisa de Botero",
    date: "2026-06-15",
    context: "Reinterpretación visual",
    creator: "Child",
    dimensions: ["Blue"],
    observations: ["Apropiación referentes", "Reinterpretación entorno"]
  },
  {
    id: 11,
    title: "Máscara Teatral",
    date: "2026-06-16",
    context: "Finalización máscara carácter expresivo",
    creator: "Child",
    dimensions: ["Blue", "Red"],
    observations: ["Expresión simbólica", "Continuidad casa-escuela"]
  },
  {
    id: 12,
    title: "Danza China",
    date: "2026-06-17",
    context: "Acto de fin de curso",
    creator: "Child",
    dimensions: ["Yellow"],
    observations: ["Pertenencia cultural", "Visibilización identidad"]
  },
  {
    id: 13,
    title: "Dibujo Museo",
    date: "2026-06-21",
    context: "Dibujo de observación Museo Ciencias",
    creator: "Child",
    dimensions: ["Blue"],
    observations: ["Atención realidad", "Representación entorno"]
  },
  {
    id: 14,
    title: "Figuras Teatrales",
    date: "2026-07-01",
    context: "Tarjetas para juegos de rol",
    creator: "Child",
    dimensions: ["Blue", "Yellow"],
    observations: ["Situaciones imaginadas", "Interacción lúdica"]
  },
  {
    id: 15,
    title: "Guía Artística",
    date: "2026-07-15",
    context: "Guía de museo tras visita",
    creator: "Both",
    dimensions: ["Blue", "Green"],
    observations: ["Organización experiencia", "Reconstrucción recorrido"]
  },
  {
    id: 16,
    title: "Etiquetas Domésticas",
    date: "2026-08-01",
    context: "Uso escolar para vocabulario cotidiano",
    creator: "Adult",
    dimensions: ["Green", "Yellow"],
    observations: ["Vocabulario cotidiano", "Lenguaje contexto real"]
  },
  {
    id: 17,
    title: "Oraciones Básicas",
    date: "2026-08-02",
    context: "Juego de tarjetas para frases",
    creator: "Adult",
    dimensions: ["Green"],
    observations: ["Construcción frases", "Estructuración gramatical"]
  },
  {
    id: 18,
    title: "Libro Ilustrado",
    date: "2026-08-09",
    context: "Aprendizaje del español",
    creator: "Child",
    dimensions: ["Green", "Blue"],
    observations: ["Integración lenguaje/imagen", "Construcción narrativa"]
  },
  {
    id: 19,
    title: "Regalo de Cumpleaños",
    date: "2026-08-12",
    context: "Producción compartida para madre",
    creator: "Both",
    dimensions: ["Red", "Yellow", "Blue"],
    observations: ["Expresión afectiva", "Creación compartida"]
  },
  {
    id: 20,
    title: "Juego Tienda",
    date: "2026-08-26",
    context: "Práctica de diálogos cotidianos",
    creator: "Child",
    dimensions: ["Green", "Yellow", "Blue"],
    observations: ["Uso funcional lenguaje", "Simulación situaciones"]
  },
  {
    id: 21,
    title: "Tarjeta Compañero",
    date: "2026-09-19",
    context: "Realizada para un compañero",
    creator: "Child",
    dimensions: ["Red", "Yellow", "Green"],
    observations: ["Vínculo iguales", "Expresión afectiva"]
  },
  {
    id: 22,
    title: "Pequeñas Narrativas",
    date: "2026-09-21",
    context: "Serie de cuatro producciones",
    creator: "Child",
    dimensions: ["Red", "Blue"],
    observations: ["Construcción relato", "Elaboración simbólica"]
  },
  {
    id: 23,
    title: "Diario de Dibujo I",
    date: "2026-10-01",
    context: "Registro gráfico diario",
    creator: "Child",
    dimensions: ["Blue", "Green"],
    observations: ["Organización experiencia", "Escritura emergente"]
  },
  {
    id: 24,
    title: "Diario de Dibujo II",
    date: "2026-10-02",
    context: "Escenas cotidianas",
    creator: "Child",
    dimensions: ["Blue", "Green"],
    observations: ["Integración dibujo/escritura", "Palabras enlazadas"]
  },
  {
    id: 25,
    title: "Diario de Dibujo III",
    date: "2026-10-08",
    context: "Vivencias personales",
    creator: "Child",
    dimensions: ["Blue", "Green"],
    observations: ["Expresión vivencias", "Organización simbólica"]
  },
  {
    id: 26,
    title: "Universo y Planetas",
    date: "2026-10-12",
    context: "Exploración visual astronómica",
    creator: "Child",
    dimensions: ["Blue"],
    observations: ["Exploración imaginativa", "Ampliación mundo"]
  },
  {
    id: 27,
    title: "Juego de Mesa",
    date: "2026-10-18",
    context: "Diseño autónomo de reglas y materiales",
    creator: "Child",
    dimensions: ["Blue", "Yellow"],
    observations: ["Reglas y objetos", "Sistema lúdico"]
  },
  {
    id: 28,
    title: "Cuaderno de Historias",
    date: "2026-10-22",
    context: "Escenas y pequeñas historias",
    creator: "Both",
    dimensions: ["Red", "Blue"],
    observations: ["Narrativas propias", "Elaboración simbólica"]
  },
  {
    id: 29,
    title: "Tarjeta Decorada",
    date: "2026-10-25",
    context: "Escrita a mano para compañero",
    creator: "Child",
    dimensions: ["Red", "Yellow", "Green"],
    observations: ["Vínculo iguales", "Escritura autónoma"]
  },
  {
    id: 30,
    title: "Diario de Dibujo IV",
    date: "2026-10-27",
    context: "Palabras y sílabas",
    creator: "Child",
    dimensions: ["Blue", "Green"],
    observations: ["Integración escritura", "Experimentación"]
  },
  {
    id: 31,
    title: "Ruleta de Juego",
    date: "2026-11-02",
    context: "Recurso lúdico de interacción",
    creator: "Child",
    dimensions: ["Blue", "Yellow"],
    observations: ["Dinámicas compartidas", "Organización lúdica"]
  },
  {
    id: 32,
    title: "Aviones de Papel",
    date: "2026-11-05",
    context: "Dispositivo de papel con dibujos",
    creator: "Child",
    dimensions: ["Blue"],
    observations: ["Exploración objetos", "Proyección imaginativa"]
  },
  {
    id: 33,
    title: "Tarjeta Tutora",
    date: "2026-11-13",
    context: "Agradecimiento tutora escolar",
    creator: "Child",
    dimensions: ["Red", "Yellow", "Green"],
    observations: ["Expresión gratitud", "Fortalecimiento vínculo"]
  },
  {
    id: 34,
    title: "Camiseta Ilustrada",
    date: "2026-11-22",
    context: "Palabras y elementos gráficos",
    creator: "Child",
    dimensions: ["Green", "Blue"],
    observations: ["Vocabulario propio", "Visión identidad"]
  },
  {
    id: 35,
    title: "Lista de Vocabulario",
    date: "2026-11-26",
    context: "Vocabulario cotidiano estructurado",
    creator: "Child",
    dimensions: ["Green", "Yellow"],
    observations: ["Ampliación léxica", "Organización visual"]
  },
  {
    id: 36,
    title: "Paisaje Decorativo",
    date: "2026-11-28",
    context: "Ilustración paisaje encuadre propio",
    creator: "Child",
    dimensions: ["Blue"],
    observations: ["Estética personal", "Entorno imaginado"]
  }
];
