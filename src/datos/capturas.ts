/**
 * Capturas reales de los proyectos publicados.
 *
 * Se importan como módulos —igual que los stickers— para que Astro las procese
 * con `astro:assets`: las convierte a WebP, genera variantes por tamaño y añade
 * width/height al HTML.
 *
 * Sólo entran aquí capturas de páginas **públicas**. Nada que muestre datos de
 * un cliente o de una clienta: para eso está la maqueta ilustrativa.
 */
import type { ImageMetadata } from 'astro';

import domicity from '@assets/capturas/domicity.png';
import kelly from '@assets/capturas/kelly.png';
import kellyProductos from '@assets/capturas/kelly-productos.png';

export const capturas = { domicity, kelly, kellyProductos } satisfies Record<
  string,
  ImageMetadata
>;

export type NombreCaptura = keyof typeof capturas;
