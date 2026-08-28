/**
 * Punto único de importación de los stickers.
 *
 * Se importan como módulos (no como rutas de public/) para que Astro los procese
 * con `astro:assets`: genera variantes reducidas en el build y añade width/height
 * al HTML, lo que evita saltos de layout al cargar.
 */
import type { ImageMetadata } from 'astro';

import guino from '@assets/stickers/guino.webp';
import laptop from '@assets/stickers/laptop.webp';
import pulgar from '@assets/stickers/pulgar.webp';
import risa from '@assets/stickers/risa.webp';
import sonrisa from '@assets/stickers/sonrisa.webp';

export const stickers = { guino, laptop, pulgar, risa, sonrisa } satisfies Record<
  string,
  ImageMetadata
>;

export type NombreSticker = keyof typeof stickers;

/** Sticker grande del panel "Sobre mí". */
export const stickerPrincipal: NombreSticker = 'laptop';

/** Trío de stickers con pie de foto bajo el panel de "Sobre mí". */
export const stickersReaccion = [
  { sticker: 'sonrisa', texto: 'compiló de primeras' },
  { sticker: 'risa', texto: 'era un typo' },
  { sticker: 'guino', texto: 'en producción' },
] as const satisfies ReadonlyArray<{ sticker: NombreSticker; texto: string }>;
