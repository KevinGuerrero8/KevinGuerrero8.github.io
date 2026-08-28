/**
 * Proyectos que se listan en la sección "Proyectos" y se abren en el modal.
 *
 * El campo `demo` decide qué maqueta interactiva se dibuja dentro del modal.
 * Se modela como una unión de literales en vez de un índice numérico (como
 * hacía el diseño original) para que reordenar la lista no rompa las maquetas.
 */

/** Maqueta que acompaña a cada proyecto dentro del modal. */
export type TipoDemo = 'chat' | 'panel' | 'sincronizacion' | 'infraestructura';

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
}

export const proyectos: readonly Proyecto[] = [
  {
    id: 'whatsapp',
    numero: '01',
    titulo: 'Chatbot y automatización para WhatsApp',
    plataforma: 'Móvil',
    dispositivo: 'celular',
    demo: 'chat',
    url: 'app.kevinguerrero.dev/mensajeria',
    descripcion:
      'Plataforma conversacional que atiende, clasifica y responde mensajes conectada a los sistemas internos del negocio.',
    problema:
      'Atención manual de mensajes, respuestas lentas e información dispersa entre canales.',
    solucion:
      'Bot conectado a la API de WhatsApp con flujos automatizados, base de datos y panel de control en React.',
    rol: 'Diseño del sistema, backend, integraciones y despliegue.',
    stack: ['React', 'Node.js', 'API de WhatsApp', 'Automatización', 'Bases de datos'],
  },
  {
    id: 'web',
    numero: '02',
    titulo: 'Aplicaciones web',
    plataforma: 'Web',
    dispositivo: 'escritorio',
    demo: 'panel',
    url: 'app.kevinguerrero.dev/panel',
    descripcion:
      'Interfaces rápidas y claras sobre las que se apoyan procesos reales. Todas responsivas: la misma aplicación funciona en escritorio, tablet y celular.',
    problema: 'Herramientas internas lentas y difíciles de usar para el equipo.',
    solucion:
      'Aplicaciones en React y Next.js con backend propio en Node.js, con diseño responsivo desde el primer día.',
    rol: 'Diseño de interfaz, frontend y backend.',
    stack: ['React', 'Next.js', 'Node.js', 'JavaScript', 'Diseño responsivo'],
  },
  {
    id: 'integraciones',
    numero: '03',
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
    numero: '04',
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
 * Lista de la portada: "¿Qué necesitas construir?".
 *
 * Está redactada desde el problema del cliente, no desde la tecnología, y cada
 * entrada abre el modal del proyecto que sirve de ejemplo. Por eso el orden no
 * coincide con el de `proyectos`: aquí manda lo que más suelen pedir.
 */
export const necesidades = [
  {
    proyecto: 'web',
    titulo: 'Una página o aplicación web',
    detalle: 'Rápida, clara y que se vea bien en cualquier pantalla',
  },
  {
    proyecto: 'whatsapp',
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
  proyecto: string;
  titulo: string;
  detalle: string;
}>;
