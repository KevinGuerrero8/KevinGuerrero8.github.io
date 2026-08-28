/**
 * Datos que se mueven solos.
 *
 * Un único contador (`pulso`) avanza cada 1,2 s y de él salen todos los valores
 * de las maquetas: indicadores, barras, estados de sincronización, uso de CPU
 * y los pasos de la conversación del bot. Son cifras deterministas derivadas
 * del contador, no aleatorias, para que la animación se sienta como un sistema
 * en marcha y no como ruido.
 *
 * Es deliberado que sean falsos: el pie de cada maqueta lo dice
 * ("interfaz ilustrativa"). Sirven para enseñar la forma de la interfaz,
 * no para simular datos de un cliente real.
 */
import { intervaloVisible, prefiereMenosMovimiento } from './preferencias';

const PERIODO = 1200;

/** Fases por las que pasa cada ciclo de la demo. */
const PASOS_TAREA = ['recibida', 'clasificada', 'ejecutada', 'notificada'] as const;

/** Estados de sincronización: la clave alimenta el color vía CSS. */
const ESTADOS_SINCRONIZACION = [
  { clave: 'sincronizado', texto: 'sincronizado' },
  { clave: 'sincronizando', texto: 'sincronizando…' },
  { clave: 'cola', texto: 'en cola' },
] as const;

/** Nodos que se actualizan, buscados una sola vez al arrancar. */
interface Destinos {
  textos: Map<string, HTMLElement[]>;
  barras: HTMLElement[];
  cpus: HTMLElement[];
  filas: HTMLElement[];
  globos: HTMLElement[];
  escribiendo: HTMLElement | null;
}

function recogerDestinos(): Destinos {
  const textos = new Map<string, HTMLElement[]>();

  document.querySelectorAll<HTMLElement>('[data-vivo]').forEach((nodo) => {
    const clave = nodo.dataset.vivo;
    /* El reloj lo lleva su propio módulo: tiene otra cadencia y otra fuente. */
    if (!clave || clave === 'reloj') return;
    const grupo = textos.get(clave);
    if (grupo) grupo.push(nodo);
    else textos.set(clave, [nodo]);
  });

  return {
    textos,
    barras: [...document.querySelectorAll<HTMLElement>('[data-barra]')],
    cpus: [...document.querySelectorAll<HTMLElement>('[data-cpu]')],
    filas: [...document.querySelectorAll<HTMLElement>('[data-fila]')],
    globos: [...document.querySelectorAll<HTMLElement>('[data-chat]')],
    escribiendo: document.querySelector<HTMLElement>('[data-escribiendo]'),
  };
}

/** Calcula todos los valores textuales de este pulso. */
function calcularValores(pulso: number): Record<string, string> {
  const paso = pulso % PASOS_TAREA.length;

  return {
    kpiPedidos: String(128 + ((pulso * 7) % 40)),
    kpiProceso: String(12 + ((pulso * 3) % 9)),
    kpiTiempo: (1.2 + ((pulso * 13) % 9) / 10).toFixed(1),
    latenciaApi: String(60 + ((pulso * 11) % 90)),
    estadoApi: paso === 0 ? '· · ·' : '200 OK',
    /* El identificador de tarea se mantiene dentro de un rango legible en vez
       de crecer sin fin mientras la pestaña siga abierta. */
    idTarea: String(4820 + (pulso % 500)),
    estadoTarea: PASOS_TAREA[paso]!,
    confianza: String(92 + (pulso % 7)),
    compilacion: String(214 + (pulso % 6)),
    estadoDespliegue: paso < 2 ? 'desplegando…' : 'estable',
    'cpu-web': String(22 + ((pulso * 9) % 40)),
    'cpu-api': String(34 + ((pulso * 5) % 30)),
    'cpu-db': String(18 + ((pulso * 13) % 25)),
  };
}

function aplicar(destinos: Destinos, pulso: number): void {
  const paso = pulso % PASOS_TAREA.length;
  const valores = calcularValores(pulso);

  destinos.textos.forEach((nodos, clave) => {
    const valor = valores[clave];
    if (valor === undefined) return;
    nodos.forEach((nodo) => {
      nodo.textContent = valor;
    });
  });

  /* Barras de la gráfica: cada una con su propio desfase para que suban
     y bajen a ritmos distintos. */
  destinos.barras.forEach((barra, indice) => {
    const alto = 30 + ((pulso * (7 + indice * 3) + indice * 17) % 65);
    barra.style.height = `${alto}%`;
  });

  destinos.cpus.forEach((medidor) => {
    const valor = valores[`cpu-${medidor.dataset.cpu}`];
    if (valor !== undefined) medidor.style.width = `${valor}%`;
  });

  destinos.filas.forEach((celda, indice) => {
    const estado = ESTADOS_SINCRONIZACION[(pulso + indice) % ESTADOS_SINCRONIZACION.length]!;
    celda.textContent = estado.texto;
    celda.dataset.estado = estado.clave;
  });

  /* La conversación se va escribiendo sola y vuelve a empezar cada cuatro pulsos. */
  destinos.globos.forEach((globo) => {
    const desde = Number(globo.dataset.chat);
    globo.hidden = paso < desde;
  });

  if (destinos.escribiendo) destinos.escribiendo.hidden = paso !== 0;
}

export function iniciarDatosVivos(): void {
  const destinos = recogerDestinos();

  /* Se pinta siempre una vez: aunque no haya animación, los valores deben
     ser coherentes entre sí y la conversación tiene que verse completa. */
  const pulsoInicial = prefiereMenosMovimiento() ? PASOS_TAREA.length - 1 : 0;
  aplicar(destinos, pulsoInicial);

  if (prefiereMenosMovimiento()) return;

  let pulso = pulsoInicial;
  intervaloVisible(() => {
    pulso += 1;
    aplicar(destinos, pulso);
  }, PERIODO);
}
