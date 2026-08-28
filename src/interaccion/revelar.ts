/**
 * Aparición progresiva de los bloques al entrar en pantalla.
 *
 * Usa IntersectionObserver en vez del sondeo con setInterval del diseño
 * original: el navegador avisa cuando toca, sin trabajo en cada fotograma.
 * Cada elemento se deja de observar en cuanto se revela — sólo ocurre una vez.
 */
import { prefiereMenosMovimiento } from './preferencias';

export function iniciarRevelado(): void {
  const elementos = document.querySelectorAll<HTMLElement>('[data-revelar]');
  if (elementos.length === 0) return;

  const revelar = (elemento: HTMLElement) => elemento.setAttribute('data-visible', '');

  /* Sin animación: se muestra todo de una vez y no se observa nada. */
  if (prefiereMenosMovimiento() || !('IntersectionObserver' in window)) {
    elementos.forEach(revelar);
    return;
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        revelar(entrada.target as HTMLElement);
        observador.unobserve(entrada.target);
      });
    },
    /* Se dispara cuando al elemento le falta un 8% de la altura de la ventana
       para entrar, igual que el umbral del diseño original. */
    { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
  );

  elementos.forEach((elemento) => observador.observe(elemento));
}
