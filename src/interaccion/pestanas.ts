/**
 * Pestañas que alternan capturas dentro de la web comercial.
 *
 * Las vistas están todas en el HTML servido y sólo se alterna cuál lleva
 * `hidden`, igual que hace el modal del portafolio con los proyectos: sin
 * JavaScript se ve la primera, que es contenido real e indexable, en vez de
 * un hueco.
 *
 * Botonera y vistas se emparejan por el atributo `grupo`, no por anidación:
 * en el diseño están lejos en el marcado.
 */

/** Implementa el patrón de teclado de una lista de pestañas. */
const TECLAS: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

function activarGrupo(grupo: string): void {
  const botones = [
    ...document.querySelectorAll<HTMLButtonElement>(`[data-pestanas="${grupo}"] [data-indice]`),
  ];
  const vistas = [...document.querySelectorAll<HTMLElement>(`[data-vistas="${grupo}"]`)];
  if (botones.length === 0 || vistas.length === 0) return;

  const mostrar = (indice: number, mover: boolean) => {
    botones.forEach((boton, posicion) => {
      const activo = posicion === indice;
      boton.setAttribute('aria-selected', String(activo));
      /* Sólo la pestaña activa entra en el orden de tabulación: dentro del
         grupo se navega con las flechas. */
      boton.tabIndex = activo ? 0 : -1;
    });

    vistas.forEach((vista, posicion) => {
      vista.hidden = posicion !== indice;
    });

    if (mover) botones[indice]?.focus();
  };

  botones.forEach((boton, posicion) => {
    boton.addEventListener('click', () => mostrar(posicion, false));

    boton.addEventListener('keydown', (evento) => {
      const salto = TECLAS[evento.key];
      if (salto === undefined) return;
      evento.preventDefault();
      /* Da la vuelta en los extremos, como espera el patrón de pestañas. */
      mostrar((posicion + salto + botones.length) % botones.length, true);
    });
  });
}

export function iniciarPestanas(): void {
  const grupos = new Set<string>();
  document.querySelectorAll<HTMLElement>('[data-pestanas]').forEach((nodo) => {
    if (nodo.dataset.pestanas) grupos.add(nodo.dataset.pestanas);
  });

  grupos.forEach(activarGrupo);
}
