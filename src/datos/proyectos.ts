/**
 * Proyectos que se listan en la sección "Proyectos" y se abren en el modal.
 *
 * El campo `demo` decide qué maqueta interactiva se dibuja dentro del modal.
 * Se modela como una unión de literales en vez de un índice numérico (como
 * hacía el diseño original) para que reordenar la lista no rompa las maquetas.
 */

import type { NombreCaptura } from './capturas';

/** Maqueta que acompaña a cada proyecto dentro del modal. */
export type TipoDemo =
  | 'chat'
  | 'panel'
  | 'sincronizacion'
  | 'infraestructura'
  /** Captura real del sitio publicado, dentro del marco de navegador. */
  | 'captura';

/** Marco en el que se dibuja la maqueta. */
export type Dispositivo = 'celular' | 'escritorio';

export interface Proyecto {
  /** Identificador estable: es lo que viaja en el atributo data del DOM. */
  readonly id: string;
  /** Número visible en la lista y en la cabecera del modal. */
  readonly numero: string;
  readonly titulo: string;
  /** Insignia corta junto al título ("Móvil" / "Web"). */
  readonly plataforma: string;
  readonly dispositivo: Dispositivo;
  readonly demo: TipoDemo;
  /** URL ficticia que aparece en la barra del navegador de la maqueta. */
  readonly url: string;
  /** Resumen en la lista y encabezado del modal. */
  readonly descripcion: string;
  readonly problema: string;
  readonly solucion: string;
  readonly rol: string;
  readonly stack: readonly string[];
  /**
   * Enlace al proyecto funcionando. Es lo que más convence de todo el modal:
   * cualquiera puede comprobarlo en un clic. Si falta, no se pinta el botón.
   */
  readonly enlace?: { readonly url: string; readonly texto: string };
  /**
   * Número de WhatsApp de una instancia de PRUEBAS donde el visitante pueda
   * escribirle al bot. Nunca el de producción: al otro lado hay clientas reales.
   * Mientras esté sin definir, el botón no aparece.
   */
  readonly demoWhatsapp?: string;
  /** Desde cuándo está funcionando. Un dato concreto pesa más que un adjetivo. */
  readonly estado?: string;
  /**
   * Rótulos de la maqueta. Van aquí y no en el componente porque son contenido:
   * el mismo panel sirve para varios proyectos y hablar de "pedidos" en uno que
   * es un agente conversacional descoloca a quien lo lee.
   */
  readonly maqueta?: {
    /** Cabecera del chat, como el nombre de una cuenta de WhatsApp Business. */
    readonly negocio?: string;
    readonly titulo?: string;
    readonly etiquetas?: readonly [string, string, string];
    /**
     * Claves en `src/datos/capturas.ts`, para el demo de tipo 'captura'.
     * Se apilan en el orden de la lista, como al bajar por la página.
     */
    readonly capturas?: readonly NombreCaptura[];
  };
}

export const proyectos: readonly Proyecto[] = [
  {
    id: 'kelly-tienda',
    numero: '01',
    titulo: 'Kelly — tienda online',
    plataforma: 'En vivo',
    dispositivo: 'escritorio',
    demo: 'captura',
    url: 'kellycol.com',
    enlace: { url: 'https://kellycol.com/', texto: 'Ver la tienda' },
    estado: 'En producción',
    descripcion:
      'Catálogo público de una marca de moda femenina que vende por Instagram Live. Nueve categorías, tallas y tonos por prenda, y carrito propio.',
    problema:
      'El catálogo vivía en fotos de Instagram. Una clienta que llegaba tarde al live no tenía forma de saber qué quedaba, en qué talla ni a qué precio, y acababa preguntándolo por mensaje una por una.',
    solucion:
      'Tienda con el catálogo navegable por categoría, talla y tono, sobre el mismo inventario que ve el equipo por dentro. Lo que se agota deja de aparecer sin que nadie lo actualice a mano.',
    rol: 'Diseño de interfaz, frontend, backend y despliegue.',
    stack: ['TypeScript', 'Node.js', 'MySQL', 'Docker'],
    maqueta: { capturas: ['kelly', 'kellyProductos'] },
  },
  {
    id: 'kelly-bot',
    numero: '02',
    titulo: 'Kelly — bot de WhatsApp y backoffice',
    plataforma: 'En vivo',
    dispositivo: 'celular',
    demo: 'chat',
    url: 'kellycol.com',
    // demoWhatsapp: '57XXXXXXXXXX',  ← instancia de PRUEBAS, nunca la de producción
    estado: 'En producción',
    descripcion:
      'El sistema que atiende los pedidos de la tienda: bot sobre WhatsApp conectado al inventario, y el backoffice donde el equipo ve lo que entra.',
    problema:
      'Los jueves por la noche, durante el live, los pedidos llegaban todos a la vez por WhatsApp. Apartar una prenda significaba responder a mano, mirar si quedaba talla y anotarlo en otro sitio: se perdían ventas por pura velocidad.',
    solucion:
      'Bot sobre la API de WhatsApp que consulta el inventario real, aparta la prenda y genera el enlace de pago. El pedido aparece en el backoffice en el momento, sin que nadie lo transcriba.',
    rol: 'Diseño del sistema, backend, integración con WhatsApp, base de datos y despliegue.',
    stack: ['TypeScript', 'Node.js', 'API de WhatsApp', 'MySQL', 'Docker'],
    maqueta: { negocio: 'Kelly' },
  },
  {
    id: 'domicity',
    numero: '03',
    titulo: 'DomiCity — sitio web corporativo',
    plataforma: 'En vivo',
    dispositivo: 'escritorio',
    demo: 'captura',
    url: 'domicity.com.co',
    enlace: { url: 'https://domicity.com.co/', texto: 'Ver el sitio' },
    estado: 'En producción',
    descripcion:
      'Sitio web para DomiCity, una empresa colombiana de soluciones tecnológicas con más de veinte años de trayectoria. Construido a mano, sin framework ni plantilla.',
    problema:
      'Una empresa con veinte años de recorrido necesitaba una presencia web que se cargara rápido desde cualquier conexión y que la encontraran quienes buscan sus servicios.',
    solucion:
      'Sitio estático escrito a mano: HTML semántico con atributos ARIA, datos estructurados para los buscadores y una sola hoja de estilos. Sin framework, no hay nada que descargar antes de ver el contenido.',
    rol: 'Diseño, maquetado, SEO y despliegue.',
    stack: ['HTML', 'CSS', 'JavaScript', 'SEO', 'Netlify'],
    maqueta: { capturas: ['domicity'] },
  },
  {
    id: 'integraciones',
    numero: '04',
    titulo: 'Integraciones de sistemas empresariales',
    plataforma: 'Web',
    dispositivo: 'escritorio',
    demo: 'sincronizacion',
    url: 'sync.kevinguerrero.dev/erp-crm',
    descripcion:
      'Hacer que herramientas que no fueron diseñadas para hablarse trabajen como un solo sistema.',
    problema:
      'Datos duplicados entre plataformas y procesos que dependían de copiar y pegar.',
    solucion: 'Capa de integración con APIs REST, webhooks y sincronización sobre SQL.',
    rol: 'Diseño de la integración, desarrollo y monitoreo.',
    stack: ['APIs REST', 'SQL', 'Webhooks', 'Automatización'],
  },
  {
    id: 'infraestructura',
    numero: '05',
    titulo: 'Infraestructura y despliegue en la nube',
    plataforma: 'Web',
    dispositivo: 'escritorio',
    demo: 'infraestructura',
    url: 'infra.kevinguerrero.dev/produccion',
    descripcion:
      'Servidores, contenedores y pipelines para que el software llegue a producción sin drama.',
    problema:
      'Despliegues manuales, entornos inconsistentes y configuraciones no documentadas.',
    solucion:
      'Servidores Linux en AWS, contenedores Docker detrás de Nginx y despliegue continuo automatizado.',
    rol: 'Arquitectura de infraestructura, configuración y operación.',
    stack: ['AWS', 'Linux', 'Docker', 'Nginx', 'CI/CD'],
  },
];

/**
 * Productos propios, no encargos de un cliente.
 *
 * Se listan junto a los proyectos pero son otra cosa: en vez de abrir el modal,
 * su fila navega a la página que los vende. Por eso no llevan `demo`, `stack`
 * ni el resto de campos que sólo existen para alimentar la maqueta del modal.
 */
export interface Producto {
  readonly id: string;
  readonly numero: string;
  readonly titulo: string;
  /** Insignia corta junto al título. */
  readonly plataforma: string;
  readonly descripcion: string;
  /** Ruta dentro del sitio, sin la barra inicial: la añade el componente. */
  readonly pagina: string;
}

export const productos: readonly Producto[] = [
  {
    id: 'kevdevstores',
    numero: '06',
    titulo: 'kevdevstores — plataforma para vender en vivo',
    plataforma: 'Producto propio',
    descripcion:
      'Bot de WhatsApp y tienda web sobre un mismo inventario, para marcas que venden en live. Es producto propio: se vende con implementación y mensualidad.',
    pagina: 'kevdevstores',
  },
];

/**
 * Lista de la portada: "¿Qué necesitas construir?".
 *
 * Está redactada desde el problema del cliente, no desde la tecnología, y cada
 * entrada abre el modal del proyecto que sirve de ejemplo. Por eso el orden no
 * coincide con el de `proyectos`: aquí manda lo que más suelen pedir.
 */
export const necesidades = [
  {
    /* Va primero porque es lo único de la lista que ya tiene página y precio:
       lleva a una venta directa, no a una conversación. */
    pagina: 'kevdevstores',
    titulo: 'Vender en vivo sin perder ventas',
    detalle: 'Bot de WhatsApp y tienda web sobre un mismo inventario',
  },
  {
    proyecto: 'kelly-tienda',
    titulo: 'Una página o aplicación web',
    detalle: 'Rápida, clara y que se vea bien en cualquier pantalla',
  },
  {
    proyecto: 'kelly-bot',
    titulo: 'Atender clientes por WhatsApp',
    detalle: 'Respuestas automáticas conectadas a tu negocio, 24/7',
  },
  {
    proyecto: 'integraciones',
    titulo: 'Conectar los programas que ya usas',
    detalle: 'Sin volver a digitar lo mismo en dos sitios',
  },
  {
    proyecto: 'infraestructura',
    titulo: 'Poner tu sistema en línea y estable',
    detalle: 'Servidores, seguridad y respaldos bien puestos',
  },
] as const satisfies ReadonlyArray<{
  /** Abre el modal de este proyecto… */
  proyecto?: string;
  /** …o navega a esta página del sitio. Cada entrada usa una de las dos. */
  pagina?: string;
  titulo: string;
  detalle: string;
}>;
