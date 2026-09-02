/**
 * Capturas de la web comercial de kevdevstores.
 *
 * Van aparte de `capturas.ts` a propósito: aquéllas son de sitios públicos de
 * clientes y esta regla las protege ("sólo páginas públicas"). Éstas son del
 * producto propio y salen del proyecto de diseño, no de un sitio en vivo.
 *
 * Se importan como módulos para que Astro las procese con `astro:assets`:
 * las convierte a WebP, genera variantes por tamaño y añade width/height.
 */
import type { ImageMetadata } from 'astro';

import botCatalogo from '@assets/kevdevstores/bot-catalogo.png';
import botPago from '@assets/kevdevstores/bot-pago.png';
import panelDespachos from '@assets/kevdevstores/panel-despachos.png';
import panelInventario from '@assets/kevdevstores/panel-inventario.png';
import tiendaCarrito from '@assets/kevdevstores/tienda-carrito.png';
import tiendaCatalogo from '@assets/kevdevstores/tienda-catalogo.png';
import tiendaInicio from '@assets/kevdevstores/tienda-inicio.png';

export const capturasKevdev = {
  botCatalogo,
  botPago,
  panelDespachos,
  panelInventario,
  tiendaCarrito,
  tiendaCatalogo,
  tiendaInicio,
} satisfies Record<string, ImageMetadata>;

export type NombreCapturaKevdev = keyof typeof capturasKevdev;
