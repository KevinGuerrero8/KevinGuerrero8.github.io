/**
 * Preferencias de accesibilidad del visitante.
 *
 * Se consulta una sola vez desde cada módulo para decidir si arrancar
 * temporizadores. Respetarlo no es sólo cortesía: en un portátil sin
 * enchufe, cuatro intervalos corriendo a la vez se notan en la batería.
 */

/** ¿El sistema pide reducir el movimiento? */
export function prefiereMenosMovimiento(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Crea un intervalo que se detiene cuando la pestaña deja de estar visible
 * y se reanuda al volver. Evita que las maquetas sigan animándose —y gastando
 * CPU— en una pestaña que nadie está mirando.
 */
export function intervaloVisible(accion: () => void, milisegundos: number): () => void {
  let id: number | undefined;

  const arrancar = () => {
    if (id === undefined) id = window.setInterval(accion, milisegundos);
  };

  const parar = () => {
    if (id !== undefined) {
      window.clearInterval(id);
      id = undefined;
    }
  };

  const alCambiarVisibilidad = () => (document.hidden ? parar() : arrancar());

  document.addEventListener('visibilitychange', alCambiarVisibilidad);
  if (!document.hidden) arrancar();

  /* Devuelve la función de limpieza, útil si algún día se navega sin recargar. */
  return () => {
    parar();
    document.removeEventListener('visibilitychange', alCambiarVisibilidad);
  };
}
