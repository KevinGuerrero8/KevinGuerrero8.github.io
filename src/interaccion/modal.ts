/**
 * Apertura y cierre del modal de proyecto.
 *
 * Todo el contenido ya está en el HTML: aquí sólo se decide qué panel se ve.
 * Al usar <dialog>.showModal() el navegador aporta gratis el atrapado de foco,
 * el cierre con Escape, el fondo inerte y la capa superior — reimplementar
 * eso a mano es la parte que se suele hacer mal.
 */

/** Guarda el elemento que abrió el modal para devolverle el foco al cerrar. */
let origenDelFoco: HTMLElement | null = null;

export function iniciarModal(): void {
  const dialogo = document.querySelector<HTMLDialogElement>('[data-modal]');
  if (!dialogo) return;

  const paneles = [...dialogo.querySelectorAll<HTMLElement>('[data-panel]')];
  if (paneles.length === 0) return;

  const mostrarPanel = (id: string): boolean => {
    let encontrado = false;

    paneles.forEach((panel) => {
      const coincide = panel.dataset.panel === id;
      panel.hidden = !coincide;
      if (coincide) {
        encontrado = true;
        /* El modal se anuncia con el título del proyecto que se está viendo. */
        const titulo = panel.querySelector<HTMLElement>('[id^="modal-titulo-"]');
        if (titulo) dialogo.setAttribute('aria-labelledby', titulo.id);
      }
    });

    return encontrado;
  };

  const abrir = (id: string, origen: HTMLElement) => {
    if (!mostrarPanel(id)) return;
    origenDelFoco = origen;
    dialogo.showModal();
    /* La caja arranca siempre desde arriba, aunque el modal anterior
       se hubiera dejado con scroll. */
    dialogo.querySelector('.modal__caja')?.scrollTo({ top: 0 });
  };

  /* Delegación en el documento: cubre los disparadores de la portada y los de
     la lista de proyectos sin tener que registrarlos uno a uno. */
  document.addEventListener('click', (evento) => {
    const disparador = (evento.target as HTMLElement | null)?.closest<HTMLElement>('[data-abrir]');
    if (!disparador?.dataset.abrir) return;
    abrir(disparador.dataset.abrir, disparador);
  });

  dialogo.querySelector<HTMLElement>('[data-cerrar]')?.addEventListener('click', () => {
    dialogo.close();
  });

  /*
   * Cierre al pulsar fuera de la caja. <dialog> entrega los clics del fondo
   * al propio diálogo, así que basta con comprobar que el objetivo del clic
   * es el diálogo y no algo de su interior.
   */
  dialogo.addEventListener('click', (evento) => {
    if (evento.target === dialogo) dialogo.close();
  });

  dialogo.addEventListener('close', () => {
    /* Devolver el foco a la fila que abrió el modal evita que quien navega
       con teclado acabe de vuelta al principio de la página. */
    origenDelFoco?.focus();
    origenDelFoco = null;
  });
}
