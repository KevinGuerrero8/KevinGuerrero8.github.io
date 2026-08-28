/**
 * Tarjetas de la sección "Qué construyo" y capas del bloque técnico.
 */

/**
 * Claves de los valores que se actualizan solos en el cliente.
 * Se escriben en el texto entre llaves — `{latenciaApi}` — y el componente
 * las convierte en <span data-vivo="latenciaApi">, que después rellena
 * el módulo de interacción `datosVivos`.
 */
export type ClaveVivo =
  | 'latenciaApi'
  | 'idTarea'
  | 'estadoTarea'
  | 'reloj'
  | 'confianza'
  | 'estadoApi'
  | 'compilacion'
  | 'estadoDespliegue';

export interface Capacidad {
  readonly numero: string;
  readonly titulo: string;
  readonly descripcion: string;
  /** Pie de la tarjeta. Admite marcadores `{clave}` que se animan en el cliente. */
  readonly pie: string;
}

export const capacidades: readonly Capacidad[] = [
  {
    numero: '01',
    titulo: 'Aplicaciones web',
    descripcion: 'Paneles internos donde el equipo ve, filtra y actúa sobre datos reales.',
    pie: 'react · next.js',
  },
  {
    numero: '02',
    titulo: 'APIs e integraciones',
    descripcion:
      'Una petición dispara la cadena completa entre sistemas que antes no se hablaban.',
    pie: 'rest · webhooks · {latenciaApi} ms',
  },
  {
    numero: '03',
    titulo: 'Automatización',
    descripcion:
      'Procesos que antes tomaban horas de trabajo manual y ahora corren solos.',
    pie: 'tarea #{idTarea} — {estadoTarea}',
  },
  {
    numero: '04',
    titulo: 'Inteligencia artificial',
    descripcion:
      'Modelos conectados a los datos reales del negocio, no respuestas genéricas.',
    pie: 'chatbots · clasificación',
  },
  {
    numero: '05',
    titulo: 'Nube e infraestructura',
    descripcion:
      'Entornos reproducibles: lo que funciona en desarrollo funciona en producción.',
    pie: 'aws · docker · nginx',
  },
  {
    numero: '06',
    titulo: 'Sistemas de negocio',
    descripcion: 'Un solo dato verdadero, propagado a todas las herramientas del negocio.',
    pie: 'sql · procesos',
  },
];

export interface Capa {
  readonly titulo: string;
  readonly tecnologias: string;
}

/**
 * Capas del bloque "Con qué lo construyo". Se resaltan en ciclo automático
 * y el ciclo se pausa cuando el puntero entra en la lista.
 */
export const capas: readonly Capa[] = [
  { titulo: 'Interfaz', tecnologias: 'React · Next.js' },
  { titulo: 'Aplicación y API', tecnologias: 'Node.js · REST · Webhooks' },
  { titulo: 'Datos', tecnologias: 'SQL · Modelado' },
  { titulo: 'Infraestructura', tecnologias: 'AWS · Docker · Nginx · Linux' },
];

/** Trozo de texto plano o hueco para un valor que se actualiza en el cliente. */
export type Fragmento = { readonly texto: string } | { readonly vivo: string };

/**
 * Parte un texto con marcadores `{clave}` en fragmentos estáticos y dinámicos.
 * Permite escribir el contenido de forma legible en los archivos de datos
 * sin tener que armar el HTML a mano en cada sitio.
 */
export function partirPlantilla(plantilla: string): Fragmento[] {
  const fragmentos: Fragmento[] = [];
  const patron = /\{(\w+)\}/g;
  let ultimo = 0;
  let coincidencia: RegExpExecArray | null;

  while ((coincidencia = patron.exec(plantilla)) !== null) {
    if (coincidencia.index > ultimo) {
      fragmentos.push({ texto: plantilla.slice(ultimo, coincidencia.index) });
    }
    fragmentos.push({ vivo: coincidencia[1]! });
    ultimo = coincidencia.index + coincidencia[0].length;
  }

  if (ultimo < plantilla.length) fragmentos.push({ texto: plantilla.slice(ultimo) });
  return fragmentos;
}
