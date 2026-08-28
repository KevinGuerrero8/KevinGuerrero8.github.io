/**
 * Resalta en la navegación la sección que se está mirando.
 *
 * Se apoya en IntersectionObserver con una franja de detección estrecha en
 * mitad de la ventana: la sección "activa" es la que cruza esa línea, lo que
 * da un resultado más estable que medir distancias en cada scroll.
 */
export function iniciarNavActivo(): void {
  const enlaces = document.querySelectorAll<HTMLAnchorElement>('[data-nav]');
  if (enlaces.length === 0 || !('IntersectionObserver' in window)) return;

  const porId = new Map<string, HTMLAnchorElement>();
  enlaces.forEach((enlace) => {
    const id = enlace.dataset.nav;
    if (id) porId.set(id, enlace);
  });

  const secciones = [...porId.keys()]
    .map((id) => document.getElementById(id))
    .filter((seccion): seccion is HTMLElement => seccion !== null);

  /* Conjunto de secciones que cruzan la franja ahora mismo. */
  const visibles = new Set<string>();

  const pintar = () => {
    /* Si hay varias, gana la última en el orden del documento: es la que
       el visitante acaba de alcanzar bajando. */
    const activa = secciones.filter((seccion) => visibles.has(seccion.id)).at(-1);

    porId.forEach((enlace, id) => {
      if (id === activa?.id) enlace.setAttribute('data-activo', '');
      else enlace.removeAttribute('data-activo');
    });
  };

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) visibles.add(entrada.target.id);
        else visibles.delete(entrada.target.id);
      });
      pintar();
    },
    /* Franja de 1px a media altura: recorta arriba y abajo hasta dejar
       sólo la línea central de la ventana como zona de detección. */
    { rootMargin: '-50% 0px -50% 0px' },
  );

  secciones.forEach((seccion) => observador.observe(seccion));
}
