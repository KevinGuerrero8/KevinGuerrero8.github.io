/**
 * Reloj de Bogotá.
 *
 * Alimenta todos los <… data-vivo="reloj"> del documento: el del pie de página
 * y el del panel de operaciones dentro del modal.
 */
import { sitio } from '@datos/sitio';
import { intervaloVisible } from './preferencias';

const formato = new Intl.DateTimeFormat(sitio.idioma, {
  timeZone: sitio.zonaHoraria,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

export function iniciarReloj(): void {
  const destinos = document.querySelectorAll<HTMLElement>('[data-vivo="reloj"]');
  if (destinos.length === 0) return;

  const pintar = () => {
    const hora = formato.format(new Date());
    destinos.forEach((destino) => {
      destino.textContent = hora;
    });
  };

  pintar();
  /* El reloj sí corre siempre que la pestaña esté visible, aunque el visitante
     pida menos movimiento: es información, no decoración. */
  intervaloVisible(pintar, 1000);
}
