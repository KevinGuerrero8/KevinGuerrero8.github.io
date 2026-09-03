/**
 * Contenido de la web comercial de kevdevstores.
 *
 * kevdevstores es el producto propio: la plataforma que vende Kevin, no un
 * trabajo hecho para un cliente. Por eso vive en su propia página y no como
 * una ficha más del portafolio.
 *
 * Igual que `sitio.ts`, este archivo es la única fuente del texto: los
 * componentes de `@componentes/kevdevstores/` deciden cómo se ve algo,
 * nunca qué dice.
 */

import type { NombreCapturaKevdev } from './capturasKevdev';
import { sitio } from './sitio';

/** Una captura dentro de un marco de navegador, con la URL que se lee arriba. */
export interface VistaNavegador {
  readonly captura: NombreCapturaKevdev;
  readonly url: string;
  readonly alt: string;
}

/** Una vista con su pestaña: el visitante alterna entre varias. */
export interface VistaConPestana extends VistaNavegador {
  readonly pestana: string;
}

export const kevdevstores = {
  marca: 'kevdevstores',
  /* Aparece en <title>, en la tarjeta al compartir y en el pie. */
  titulo: 'kevdevstores — Vender en vivo sin perder ni una venta',
  descripcion:
    'Un bot de WhatsApp y una tienda web que venden por ti, sobre el mismo inventario y el mismo panel de control. Software para marcas que venden en vivo.',
  tagline: 'Software para marcas que venden en vivo',
  anio: 2026,

  contacto: {
    /*
     * El diseño escribía hola@kevdevstores.com, pero ese dominio todavía no
     * existe: un correo muerto en una página de venta cuesta más que uno
     * genérico. Se usa el real hasta que el dominio esté registrado; entonces
     * esto es una línea.
     */
    correo: sitio.contacto.correo,
    /** Número en formato internacional, sin signos: es lo que espera wa.me. */
    whatsapp: '573103325067',
  },

  /** Enlaces de la barra fija. El observador de scroll los resalta por id. */
  navegacion: [
    { id: 'problema', texto: 'El problema' },
    { id: 'canales', texto: 'La solución' },
    { id: 'panel', texto: 'Centro de operación' },
    { id: 'precios', texto: 'Precios' },
  ],

  portada: {
    aviso: 'Para marcas que venden en live de TikTok',
    titular: 'Vender en vivo sin perder ni una venta',
    entrada:
      'Un bot de WhatsApp y una tienda web que venden por ti, sobre el mismo inventario y el mismo panel de control.',
    /* Se pinta en tinta plena, como remate de la frase anterior. */
    entradaFuerte: 'Un solo sistema para todo tu negocio.',
    piezas: ['Bot de WhatsApp', 'Tienda web', 'Inventario y despachos', 'Pagos por Nequi'],
    vista: {
      captura: 'tiendaInicio',
      url: 'tutienda.com',
      alt: 'Tienda web del cliente',
    },
    celular: {
      captura: 'botCatalogo',
      alt: 'Bot de WhatsApp mostrando una prenda',
    },
  },

  problema: {
    etiqueta: 'El problema',
    titulo: 'Así se vende hoy, sin sistema',
    relato:
      'Son las 8:47 p.m. Estás en vivo, cambiando de prenda, leyendo comentarios, apuntando tallas en un cuaderno. Alguien pregunta “¿la 8 sigue disponible?” y antes de que mires el cuaderno, otra clienta ya dijo “la compro”. Dos personas creen que tienen apartada la misma prenda, misma talla. En el chat se mezclan comentarios, capturas de Nequi y clientas preguntando por pedidos de la semana pasada. A las 11 de la noche, alguien te escribe: “¿ya llegó mi pago?”',
    momentos: [
      { hora: '8:47', texto: 'Dos clientas, una sola prenda' },
      { hora: '9:12', texto: 'Capturas de Nequi mezcladas en el chat' },
      { hora: '10:30', texto: 'Pedidos transcritos a mano del cuaderno' },
      { hora: '11:00', texto: '“¿ya llegó mi pago?”' },
    ],
  },

  canales: {
    etiqueta: 'La solución',
    titulo: 'Dos canales de venta sobre un mismo sistema',
    entrada:
      'El bot de WhatsApp y la tienda web conviven en un mismo software donde se controla el inventario, los pagos y las entregas.',
    bot: {
      orden: 'CANAL 1',
      titulo: 'El bot de WhatsApp',
      subtitulo: 'Atiende sola, sin que tú estés ahí',
      puntos: [
        'Reconoce el código que anunciaste en el live',
        'Muestra tallas y colores disponibles',
        'Aparta la prenda por un tiempo límite',
        'Pide los datos de entrega y recibe el comprobante de pago',
        'Avisa cuando el pago queda aprobado',
      ],
      cierre:
        'Atiende a muchas clientas a la vez, a cualquier hora, y nunca aparta algo que no hay. Si alguien pide hablar con una persona, te avisa.',
      celulares: [
        { captura: 'botCatalogo', alt: 'El bot muestra la prenda con sus tallas y colores' },
        { captura: 'botPago', alt: 'El bot aparta la prenda y pide el comprobante de pago' },
      ],
    },
    tienda: {
      orden: 'CANAL 2',
      titulo: 'La tienda web',
      subtitulo: 'Para cuando no estás en vivo',
      puntos: [
        'Catálogo público con tu marca',
        'Carrito y pago por Nequi',
        'Seguimiento del pedido con link propio, sin crear cuenta',
        'Sirve para vender también fuera de los lives',
      ],
      vistas: [
        {
          pestana: 'Catálogo',
          captura: 'tiendaInicio',
          url: 'tutienda.com',
          alt: 'Portada de la tienda web',
        },
        {
          pestana: 'Colección',
          captura: 'tiendaCatalogo',
          url: 'tutienda.com/coleccion',
          alt: 'Rejilla de prendas de la colección',
        },
        {
          pestana: 'Carrito y pago',
          captura: 'tiendaCarrito',
          url: 'tutienda.com/carrito',
          alt: 'Carrito con el resumen del pedido y el pago',
        },
      ],
    },
  },

  panel: {
    etiqueta: 'El centro de operación',
    titulo: 'Todo tu negocio, en una pantalla',
    puntos: [
      'Aprobar pagos',
      'Ver y mover pedidos hasta la entrega',
      'Manejar el inventario y las tallas',
      'Marcar agotados, subir fotos y precios',
      'Ver reportes de ventas y ganancia real',
      'Controlar quién de tu equipo entra y qué hizo cada quien',
    ],
    cierre: 'Todo se actualiza solo en pantalla mientras estás en vivo.',
    vistas: [
      {
        pestana: 'Inventario',
        captura: 'panelInventario',
        url: 'tutienda.com/panel/inventario',
        alt: 'Panel de control en la pantalla de inventario',
      },
      {
        pestana: 'Despachos',
        captura: 'panelDespachos',
        url: 'tutienda.com/panel/despachos',
        alt: 'Panel de control en la pantalla de despachos',
      },
    ],
  },

  beneficios: {
    etiqueta: 'Lo que te ahorra',
    titulo: 'No es una app más. Es dejar de perder plata.',
    tarjetas: [
      'No vuelves a vender dos veces la misma prenda',
      'No pierdes la clienta que escribió mientras grababas',
      'Sabes tu ganancia real, por prenda y por live',
      'Dejas de transcribir pedidos a mano',
    ],
  },

  precios: {
    etiqueta: 'Planes y precios',
    titulo: 'Elige por dónde entra la venta',
    accion: 'Quiero este plan',
    planes: [
      {
        nombre: 'Vitrina',
        resumen: 'Panel de control completo + tienda web. Sin bot.',
        implementacion: '$8.900.000',
        mensualidad: '$490.000',
        destacado: false,
      },
      {
        nombre: 'Bot',
        resumen: 'Panel de control completo + bot de WhatsApp. Sin tienda web.',
        implementacion: '$8.900.000',
        mensualidad: '$690.000',
        destacado: false,
      },
      {
        nombre: 'Completo',
        insignia: 'RECOMENDADO',
        resumen: 'Los dos canales de venta sobre el mismo inventario.',
        implementacion: '$14.900.000',
        mensualidad: '$790.000',
        destacado: true,
      },
      {
        nombre: 'Completo + Marketing',
        resumen:
          'Completo, más la creación de tu marca y el contenido semanal para Instagram y TikTok.',
        implementacion: '$18.000.000',
        mensualidad: '$2.300.000',
        destacado: false,
      },
    ],
    /*
     * El plan con marketing necesita explicarse aparte: no cabe en la tarjeta
     * y no pertenece a la sección de cobertura, que describe lo que trae el
     * producto en cualquiera de sus planes.
     */
    marketing: {
      etiqueta: 'COMPLETO + MARKETING',
      titulo: 'Qué añade el plan con marketing',
      bloques: [
        {
          titulo: 'En la implementación',
          puntos: [
            'Creación de marca completa: definición de colores, logotipo y diseños',
            'Manual de marca',
            'Material POP',
            'Mockups de marca',
          ],
        },
        {
          titulo: 'En la mensualidad',
          puntos: [
            'Creación de contenido semanal, enfocado en los objetivos que se definan para la marca',
            'De 3 a 5 publicaciones por semana',
            'De 5 a 7 historias por semana',
            'Para Instagram y TikTok',
          ],
        },
      ],
      nota: 'No incluye el valor de la pauta: esa inversión la define y la paga el cliente aparte.',
    },

    nota: 'Vitrina y Bot cuestan igual porque los dos incluyen el sistema de control completo: inventario, pedidos, pagos y despachos. Lo único que cambia es por dónde entra la venta. Sumar el otro canal más adelante cuesta una implementación completa de $8.900.000, y la mensualidad pasa a ser la del plan nuevo: si sabes que vas a querer los dos, sale mejor empezar por Completo.',
  },

  cobertura: {
    implementacion: {
      etiqueta: 'Qué cubre la implementación',
      titulo: 'Es lo que evita discusiones después',
      puntos: [
        'Servidor para tu negocio, dominio y candado de seguridad (HTTPS)',
        'Instalación y puesta en marcha completa del sistema',
        'Personalización con tu marca: nombre, colores, textos, tu portada',
        'Configuración de tus datos de pago y tu código QR de Nequi',
        'Redacción y ajuste de todos los mensajes del bot con tu forma de hablar',
        'Vinculación de tu número de WhatsApp',
        'Montaje de la estructura de tu catálogo: categorías, tallas y colores',
        'Creación de los usuarios de tu equipo',
        'Dos sesiones de capacitación: una del panel y una de cómo operar durante un live',
        'Acompañamiento en vivo durante tu primer live con el sistema',
        '30 días de garantía para ajustes después de la entrega',
      ],
    },
    mensualidad: {
      etiqueta: 'Qué cubre la mensualidad',
      titulo: 'No es una cuota por existir',
      entrada: 'Es operación real, todos los días.',
      puntos: [
        'Servidor, dominio y certificado de seguridad, siempre pagados y vigentes',
        'Copias de seguridad diarias de tus ventas, pedidos y catálogo',
        'Corrección de cualquier error del sistema, sin cobro adicional',
        'Algunas de las mejoras nuevas que le haga al sistema, incluidas',
        'Soporte de lunes a viernes y cambios de textos o configuración cuando los pidas',
        '4 horas mensuales de soporte y ajustes menores incluidas',
      ],
    },
    complementos: {
      etiqueta: 'Complementos y condiciones',
      titulo: 'Complementos opcionales',
      lineas: [
        { concepto: 'Cargue de tu catálogo adicional', precio: '$45.000 / prenda' },
        { concepto: 'O hasta 30 prendas', precio: '$900.000' },
        {
          concepto: 'Integración de pasarela de pago automática (Wompi o ePayco)',
          precio: 'desde $5.500.000',
        },
        { concepto: 'Acompañamiento de live fuera de horario', precio: '$180.000 / live' },
        { concepto: 'Desarrollo de funciones nuevas a la medida', precio: '$130.000 / hora' },
      ],
      condiciones: [
        '50% al iniciar, 50% contra entrega',
        'La mensualidad se cancela a mes vencido',
        'Tiempo de implementación: 2 a 3 semanas',
      ],
    },
  },

  cierre: {
    etiqueta: 'Contacto',
    titulo: 'Hablemos de tu próximo live',
    whatsapp: 'Escríbeme por WhatsApp',
    planes: 'Volver a los planes',
  },
} as const;

/** Enlace listo para el botón de WhatsApp. */
export const enlaceWhatsapp = `https://wa.me/${kevdevstores.contacto.whatsapp}`;
