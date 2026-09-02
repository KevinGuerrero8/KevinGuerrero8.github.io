/**
 * Menú desplegable de la barra de kevdevstores.
 *
 * Sólo existe por debajo de 860 px, donde los enlaces de sección no caben en
 * una línea. Se abre y se cierra quitando y poniendo `hidden`, no con una
 * clase: así el contenido queda de verdad fuera del árbol de accesibilidad
 * mientras está cerrado.
 */
export function iniciarMenuComercial(): void {
  const boton = document.querySelector<HTMLButtonElement>('[data-menu-comercial]');
  if (!boton) return;

  const menu = document.getElementById(boton.getAttribute('aria-controls') ?? '');
  if (!menu) return;

  const etiqueta = boton.querySelector<HTMLElement>('[data-menu-etiqueta]');

  const pintar = (abierto: boolean) => {
    menu.hidden = !abierto;
    boton.setAttribute('aria-expanded', String(abierto));
    if (etiqueta) etiqueta.textContent = abierto ? 'Cerrar' : 'Menú';
  };

  /* `hidden` no es sólo booleano —admite "until-found"—, así que se normaliza:
     cualquier valor que oculte el menú significa que toca abrirlo. */
  boton.addEventListener('click', () => pintar(Boolean(menu.hidden)));

  /* Al tocar un enlace el menú tiene que irse: si no, tapa media pantalla
     justo cuando el visitante acaba de saltar a una sección. */
  menu.querySelectorAll('[data-cierra-menu]').forEach((enlace) => {
    enlace.addEventListener('click', () => pintar(false));
  });

  /* Escape cierra, como en cualquier menú: quien navega con teclado no
     debería tener que tabular hasta el botón para salir. */
  document.addEventListener('keydown', (evento) => {
    if (evento.key !== 'Escape' || menu.hidden) return;
    pintar(false);
    boton.focus();
  });

  /*
   * Si la ventana se ensancha con el menú abierto, los enlaces de escritorio
   * vuelven y el desplegable se queda colgando debajo de la barra.
   */
  window.matchMedia('(min-width: 861px)').addEventListener('change', (consulta) => {
    if (consulta.matches) pintar(false);
  });
}
