/**
 * Valores iniciales de los datos "en vivo".
 *
 * Sirven para dos cosas: que el HTML estático se vea completo antes de que
 * corra el JavaScript, y que el sitio siga siendo legible si el visitante
 * tiene el movimiento reducido o el script no llega a ejecutarse.
 */
export const valoresIniciales: Record<string, string> = {
  reloj: '--:--:--',
  latenciaApi: '84',
  idTarea: '4820',
  estadoTarea: 'recibida',
  estadoApi: '200 OK',
  confianza: '94',
  compilacion: '214',
  estadoDespliegue: 'estable',
};
