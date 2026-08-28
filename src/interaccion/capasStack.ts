/**
 * Ciclo de resaltado de las capas del stack.
 *
 * Rota entre las capas cada 1,6 s y cede el control al puntero: mientras el
 * ratón está sobre la lista manda el visitante, y al salir se reanuda el ciclo.
 * También responde al foco del teclado, para que no sea una función
 * exclusiva de quien usa ratón.
 */
import { intervaloVisible, prefiereMenosMovimiento } from './preferencias';

const PERIODO = 1600;

export function iniciarCapasStack(): void {
  const lista = document.querySelector<HTMLElement>('[data-capas]');
  const etiqueta = document.querySelector<HTMLElement>('[data-capa-etiqueta]');
  if (!lista) return;

  const capas = [...lista.querySelectorAll<HTMLElement>('[data-capa]')];
  if (capas.length === 0) return;

  const total = String(capas.length).padStart(2, '0');
  let actual = 0;
  let congelado = false;

  const pintar = () => {
    capas.forEach((capa, indice) => {
      capa.dataset.activa = String(indice === actual);
    });
    if (etiqueta) {
      etiqueta.textContent = `capa ${String(actual + 1).padStart(2, '0')} / ${total}`;
    }
  };

  const seleccionar = (indice: number) => {
    actual = indice;
    pintar();
  };

  capas.forEach((capa, indice) => {
    capa.addEventListener('mouseenter', () => {
      congelado = true;
      seleccionar(indice);
    });
    capa.addEventListener('focusin', () => {
      congelado = true;
      seleccionar(indice);
    });
  });

  lista.addEventListener('mouseleave', () => {
    congelado = false;
  });
  lista.addEventListener('focusout', (evento) => {
    /* Sólo se reanuda si el foco salió de la lista entera, no al saltar
       de una capa a la siguiente. */
    if (!lista.contains(evento.relatedTarget as Node | null)) congelado = false;
  });

  pintar();

  /* Con movimiento reducido la primera capa se queda fija y resaltada:
     el bloque sigue leyéndose, simplemente no rota solo. */
  if (prefiereMenosMovimiento()) return;

  intervaloVisible(() => {
    if (congelado) return;
    actual = (actual + 1) % capas.length;
    pintar();
  }, PERIODO);
}
