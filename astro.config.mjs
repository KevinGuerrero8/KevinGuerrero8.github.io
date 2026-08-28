// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Dominio y ruta base del sitio publicado.
 *
 * Se leen de variables de entorno para que el workflow de GitHub Pages pueda
 * inyectarlas sin tocar código. Los valores por defecto corresponden al destino
 * real: el repositorio de sitio de usuario KevinGuerrero8.github.io, que se
 * sirve en la raíz del dominio.
 *
 * Si algún día se publica desde un repo de proyecto, la base pasa a ser
 * /<repo>/ — el workflow lo calcula solo, no hay que tocar este archivo.
 */
const SITIO = process.env.SITE_URL ?? 'https://kevinguerrero8.github.io';
const BASE = process.env.BASE_URL ?? '/';

export default defineConfig({
  site: SITIO,
  base: BASE,
  // Sitio 100% estático: el build produce dist/ con HTML plano, servible por
  // GitHub Pages, nginx o cualquier CDN sin runtime de Node detrás.
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // Deja los assets bajo dist/_assets con hash en el nombre, para poder
    // cachearlos de forma agresiva sin miedo a servir una versión vieja.
    assets: '_assets',
    inlineStylesheets: 'auto',
  },
  image: {
    // Los stickers son WebP de 512px. Astro genera las variantes reducidas
    // en tiempo de build, así el navegador no descarga 100 KB para pintar 56 px.
    responsiveStyles: true,
  },
  devToolbar: { enabled: false },
  server: {
    // 4321 es el puerto por defecto de Astro y está fuera de la tabla de
    // puertos fijos de los otros proyectos (3001, 3306, 4000, 5173-5175, 5432, 8081).
    port: 4321,
    host: true,
  },
});
