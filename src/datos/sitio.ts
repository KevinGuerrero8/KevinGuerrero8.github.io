/**
 * Configuración global del sitio.
 *
 * Todo lo que sea "un dato sobre Kevin" vive aquí y en ningún otro lado:
 * si mañana cambia el correo o el dominio, se cambia en este archivo
 * y se propaga a la navegación, el pie de página, el modal y las metaetiquetas.
 */

/*
 * Nombre y rol salen del objeto porque el título los reutiliza. Escribirlos
 * dos veces era pedir que se desincronizaran: la pestaña del navegador podía
 * acabar diciendo un rol distinto del que anuncia la portada.
 */
const NOMBRE = 'Kevin Guerrero';
const ROL = 'Desarrollador de software';

export const sitio = {
  nombre: NOMBRE,
  rol: ROL,
  ciudad: 'Bogotá, CO',
  zonaHoraria: 'America/Bogota',
  idioma: 'es-CO',

  /** Se usa en <title>, Open Graph y el aviso de disponibilidad de la portada. */
  titulo: `${NOMBRE} — ${ROL}`,
  descripcion:
    'Construyo aplicaciones, APIs e infraestructura para convertir problemas complejos en sistemas simples.',

  /** Año que aparece en la pastilla de disponibilidad y en el pie de página. */
  anio: 2026,
  disponibilidad: 'Disponible para proyectos',

  /** Cambiarlo aquí actualiza el enlace del cierre, el del modal y el mailto. */
  contacto: {
    correo: 'kevinn8guerrero@gmail.com',
  },

  /** Etiquetas cortas bajo el nombre en la portada. */
  descriptores: ['Ingeniero de sistemas', 'Desarrollador de software', 'Bogotá, CO'],
} as const;

/**
 * Enlaces a perfiles externos, en el orden en que salen en el cierre del sitio.
 *
 * Se modela como lista y no como campos sueltos para que añadir o quitar una red
 * sea una línea aquí, sin tocar el componente: `Contacto.astro` la recorre.
 */
export const redes: ReadonlyArray<{ nombre: string; url: string }> = [
  { nombre: 'GitHub', url: 'https://github.com/KevinGuerrero8' },
  { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/kevguerrero/' },
];

/** Enlaces de la navegación principal. El observador de scroll los resalta por id. */
export const navegacion = [
  { id: 'proyectos', texto: 'Proyectos' },
  { id: 'construyo', texto: 'Qué construyo' },
  { id: 'sobre-mi', texto: 'Sobre mí' },
] as const;

/** Datos de la ficha "Sobre mí". */
export const perfil = {
  cita: 'Me interesa entender cómo funcionan las cosas y después construirlas mejor.',
  /** Fragmento de la cita que va resaltado en color de acento. */
  citaResaltada: 'construirlas mejor',
  parrafos: [
    'Soy Kevin Guerrero, ingeniero de sistemas. Trabajo en la frontera entre el producto y la infraestructura: diseño cómo se comporta un sistema y después lo construyo, lo despliego y lo mantengo funcionando.',
    'Me gustan los problemas que empiezan siendo un caos operativo y terminan siendo un proceso claro. Casi siempre la solución no es más software, sino el software correcto en el lugar correcto.',
    'Cuido el detalle porque el detalle es lo que separa algo que funciona de algo en lo que se puede confiar.',
  ],
  fichas: [
    { etiqueta: 'Formación', valor: 'Ingeniería de Sistemas' },
    { etiqueta: 'Rol', valor: ROL },
    { etiqueta: 'Enfoque', valor: 'Sistemas · APIs · Nube' },
    { etiqueta: 'Idiomas', valor: 'Español · Inglés' },
  ],
} as const;
