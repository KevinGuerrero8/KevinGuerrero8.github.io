/**
 * Punto de entrada de la interacción del cliente.
 *
 * Es lo único que importa el layout. Cada módulo es independiente y sale por
 * su cuenta si no encuentra en el DOM los elementos que le tocan, de modo que
 * el orden de arranque no importa y añadir o quitar una sección no rompe nada.
 */
import { iniciarCapasStack } from './capasStack';
import { iniciarDatosVivos } from './datosVivos';
import { iniciarModal } from './modal';
import { iniciarNavActivo } from './navActivo';
import { iniciarReloj } from './reloj';
import { iniciarRevelado } from './revelar';

function iniciar(): void {
  iniciarRevelado();
  iniciarNavActivo();
  iniciarReloj();
  iniciarCapasStack();
  iniciarDatosVivos();
  iniciarModal();
}

/* El script se carga como módulo (defer implícito), pero se comprueba el
   estado igualmente por si el navegador lo ejecuta antes de tiempo. */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', iniciar, { once: true });
} else {
  iniciar();
}
