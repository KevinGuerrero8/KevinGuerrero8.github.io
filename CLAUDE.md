# CLAUDE.md — Portafolio

Sitio personal de Kevin Guerrero. Una sola página, Astro 7 + TypeScript, salida
estática, publicado en GitHub Pages.

## Comandos

```bash
npm run dev        # http://localhost:4321
npm run build      # astro check && astro build  → dist/
npm run typecheck  # sólo astro check
```

**Antes de dar algo por terminado: `npm run build`.** Incluye la comprobación de
tipos; si falla, no está listo.

El puerto 4321 se eligió fuera de la tabla de puertos fijos de los otros
proyectos. `astro preview` corre como demonio: se cierra con `npx astro preview
stop`, no con `pkill`.

## Arquitectura

```
src/
├── pages/index.astro       Única página; sólo compone secciones
├── layouts/Base.astro      <html>, meta, fuentes, entrada del cliente
├── components/
│   ├── secciones/          Portada, Proyectos, QueConstruyo, SobreMi, Contacto
│   ├── modal/              ModalProyecto + MaquetaNavegador/MaquetaCelular
│   │   └── demos/          PanelOperaciones, TablaSincronizacion, PanelInfraestructura
│   └── ui/TextoVivo.astro  Plantillas con huecos `{clave}` que se animan
├── datos/                  Contenido y configuración (ver abajo)
├── estilos/                tokens, base, animaciones, fuentes
├── interaccion/            Módulos de cliente (~2 KB gzip en total)
└── assets/stickers/        Fuente de las imágenes; Astro las optimiza al compilar
```

Alias de importación definidos en `tsconfig.json`: `@datos/*`, `@componentes/*`
(apunta a `src/components/`), `@estilos/*`, `@interaccion/*`, `@assets/*`.

## Reglas de este repo

- **Todo en español**: nombres de archivo, clases CSS, variables, comentarios.
- **El contenido no va en el marcado.** Vive en `src/datos/`. Un `.astro` decide
  cómo se ve algo, nunca qué dice.
- **Ningún hexadecimal fuera de `src/estilos/tokens.css`.** Los componentes sólo
  consumen variables CSS.
- **Estilos con `<style>` en cada componente**, que Astro encapsula. Sólo va a
  `base.css` lo que usan varias secciones.
- **Nuevo dato que se anima**: añadir la clave en `datosVivos.ts` y marcar el
  hueco con `data-vivo="clave"` en el marcado. Si además debe leerse sin
  JavaScript, registrar el valor inicial en `src/datos/valoresVivos.ts`.

### Dónde se cambia cada cosa

| Cosa | Archivo |
|---|---|
| Correo, redes, biografía, fichas | `src/datos/sitio.ts` |
| Proyectos y lista de la portada | `src/datos/proyectos.ts` |
| Capacidades y capas del stack | `src/datos/capacidades.ts` |
| Stickers y dónde sale cada uno | `src/datos/stickers.ts` |
| Colores, tipografía, espaciado | `src/estilos/tokens.css` |

## Decisiones de diseño que conviene no deshacer

- **`<dialog>` nativo para el modal.** Aporta atrapado de foco, `Escape` y fondo
  inerte sin código propio. El botón de cerrar lleva `autofocus` a propósito:
  sin él Chrome enfoca `.modal__caja` —la considera enfocable por tener
  `overflow: auto`— y el anillo de foco rodea el modal entero.
- **Los cuatro proyectos se renderizan en el servidor y se ocultan con `hidden`.**
  El cliente sólo alterna cuál se ve. Así el contenido es indexable y no depende
  de que se ejecute JavaScript.
- **Fuentes auto-hospedadas, sólo subsets latin y latin-ext**, declaradas a mano
  en `src/estilos/fuentes.css`. Importar el CSS completo de Fontsource arrastraba
  nueve subsets (cirílico, griego, vietnamita) que este sitio no pide nunca.
- **Los stickers se importan desde `src/assets/`, no desde `public/`.** Así pasan
  por `astro:assets`: de 124 KB a ~22 KB, con variantes por tamaño y
  `width`/`height` en el HTML.
- **IntersectionObserver en lugar del sondeo con `setInterval`** que usaba el
  diseño original para el revelado y la navegación activa.
- **Los temporizadores se paran con la pestaña oculta** (`intervaloVisible` en
  `src/interaccion/preferencias.ts`).
- **Sólo tema claro**, con `color-scheme: light` declarado. El diseño de partida
  no define variante oscura; si se añade, hay que redefinir los tokens, no
  parchear componentes.

## Trampas conocidas

- **Astro colapsa el salto de línea entre texto y un elemento contiguo.** Escribir
  `respuesta <span>…</span> ·\n<span>…</span>` pierde el espacio antes del punto
  medio. Cuando un texto mezcla literales y `<span>`, dejarlo en una sola línea.
  Ya pasó en `TablaSincronizacion.astro` y `PanelInfraestructura.astro`.
- **Los estilos de un componente no alcanzan al marcado de otro.** Una regla
  para `.navegador` escrita en `ModalProyecto.astro` no aplica: va en
  `MaquetaNavegador.astro`. Si de verdad hace falta cruzar el límite, `:global()`.
- **El recambio en caliente de `astro dev` se queda atascado con los estilos.**
  Tras muchas ediciones seguidas de un mismo componente, el navegador puede
  quedarse con CSS viejo: se vio un modal roto en localhost:4321 mientras el
  build salía correcto a todos los anchos. Se comprueba leyendo el valor
  calculado (`getComputedStyle(el).gridTemplateAreas` devolvía `none`), y se
  arregla con `npx astro dev stop`, borrar `.astro` y `node_modules/.vite`, y
  arrancar de nuevo. **Antes de perseguir un fallo visual que sólo aparece en
  dev, comprobarlo contra `npm run build && npm run preview`.**
- **`grid-area` con nombre exige `grid-template-areas` en TODOS los anchos.**
  Si un hijo lleva `grid-area: numero` y el contenedor sólo define
  `grid-template-columns`, el navegador toma ese nombre por una línea que no
  existe y coloca el elemento en una pista implícita: la rejilla se desarma sin
  dar ningún error. Pasó al preparar `.proyectos__fila` para móvil — se
  declararon las áreas en la media query y se olvidaron en escritorio.
- **Selectores descendentes sobre `span`.** `.celular__etiquetas span` alcanzaba
  también el `<span data-vivo>` anidado y le pintaba su propia pastilla. Usar
  hijo directo (`> span`) en contenedores que llevan valores animados dentro.
- **iOS pinta “↗” (U+2197) como emoji**: un cuadro azul que rompe la tipografía
  del botón. Sólo se ve en un móvil real, no en el navegador de escritorio. Por
  eso los enlaces externos usan `src/components/ui/FlechaExterna.astro`, que es
  un SVG. La flecha simple “→” (U+2192) no tiene versión emoji y sí se puede
  escribir como carácter — es la que usan la portada y las filas de proyectos.
- **Los `clamp()` de tipografía se resolvían al mínimo en móvil.** Con
  `clamp(48px, 9vw, 132px)`, a 375 px el término medio da 34 px y manda el
  suelo. Al ajustar tamaños para móvil hay que tocar el **primer** valor, no el
  del medio. Afecta al nombre de la portada, la cita de "Sobre mí" y el titular
  de contacto.
- **`flex-basis: 100%` sobre un `<img>` lo estira**, no sólo lo empuja de línea.
  Para forzar un salto en una fila flex, el `flex-basis` va en un contenedor y
  la imagen conserva su ancho dentro.
- **npm 11 bloquea los scripts de instalación.** `package.json` declara
  `allowScripts` para `esbuild` y `fsevents`; sin eso `npm ci` avisa en CI.

## Móvil

El diseño de partida sólo definía escritorio; lo de móvil se ajustó contra un
iPhone real. Decisiones que conviene no deshacer:

- Las filas de **Proyectos** cambian a dos filas por debajo de 640 px (número y
  flecha arriba, texto a todo el ancho debajo). Con las tres columnas del
  escritorio, el número quedaba flotando a media altura y el círculo aplastado.
- La insignia ("En vivo") fluye **dentro del texto** del título en móvil
  (`display: inline`), no como elemento flex: si no, saltaba siempre de línea y
  dejaba un renglón suelto de dos palabras.
- La navegación esconde los enlaces de sección por debajo de 640 px y deja sólo
  la marca y el botón de contacto.
- **En el modal, el resumen sube por encima de la maqueta** (`grid-template-areas`
  en `ModalProyecto.astro`). Con la maqueta primero se abría la ficha, se veía
  una imagen grande y nada indicaba que debajo hubiera texto.
- **El ancho mínimo de 520 px del marco de navegador es sólo para las maquetas
  dibujadas**, cuyas rejillas de 3 columnas se recortan al encoger. Las capturas
  van sin él (`.navegador--ajustado`): son imágenes y escalan enteras, así que
  no hay que arrastrar el dedo para ver algo que cabía.
- **La maqueta de celular baja a 430 px de alto en móvil.** El valor sale de
  medir la conversación completa (406 px en el paso con los cuatro mensajes);
  por debajo se recortarían globos. La altura es fija a propósito: con
  `height: auto` el teléfono crecería con cada mensaje de la animación.
- **Pendiente**: en 04 y 05 la maqueta dibujada aún se arrastra en horizontal
  dentro de su marco. Con el texto arriba ya no es lo primero que estorba, pero
  la tabla sigue sin caber en una pantalla de teléfono.

## Despliegue

Repositorio: **KevinGuerrero8/KevinGuerrero8.github.io** (público).
Sitio: **https://kevinguerrero8.github.io**

`.github/workflows/desplegar.yml`, en cada push a `main`. El workflow calcula
`SITE_URL` y `BASE_URL` según el repositorio:

- existe `public/CNAME` → dominio propio, base `/`
- repo `<usuario>.github.io` → base `/`
- cualquier otro → base `/<repo>/`

`astro.config.mjs` lee ambas de variables de entorno, con valores por defecto
para dominio propio. En Settings → Pages, *Source* debe estar en **GitHub Actions**.

## Tarjeta Open Graph

`public/og.png` (1200x630) es lo que ven WhatsApp, LinkedIn o Slack al recibir el
enlace. **No se genera en el build**: la plantilla es `herramientas/og-imagen.html`
y se renderiza a mano con Chrome (comando en el README). Si cambian el nombre, el
rol o la frase de la portada, hay que regenerarla — si no, la tarjeta y el sitio
dicen cosas distintas.

## Estado de los proyectos

Los dos primeros son casos reales, con enlace comprobable y la insignia "En
vivo". Los dos últimos siguen siendo categorías heredadas del diseño de partida:

| # | Proyecto | Real | Enlace |
|---|---|---|---|
| 01 | Kelly — tienda online | sí | kellycol.com |
| 02 | Kelly — bot de WhatsApp y backoffice | sí | — (sin URL pública) |
| 03 | DomiCity — sitio web corporativo | sí | domicity.com.co |
| 04 | Integraciones de sistemas empresariales | no, es una categoría | — |
| 05 | Infraestructura y despliegue en la nube | no, es una categoría | — |

Kelly va partido en dos entradas a propósito: la tienda y el sistema que la
atiende demuestran cosas distintas, y juntas hacían una ficha demasiado densa.

La conversación del bot de Kelly usa prenda y precio del catálogo público
(Vestido Sia, $125.000) y un número de pedido inventado. **Nunca meter datos de
una clienta real**: los `comprobantes/` de Kelly son pagos de terceros.

DomiCity es **sólo el sitio web**. El agente conversacional todavía está en
desarrollo: no se menciona en ninguna parte hasta que esté en producción.

El tipo de demo `'captura'` pinta imágenes reales del sitio dentro del marco de
navegador, a sangre y sin relleno, y quita el aviso de "interfaz ilustrativa"
—no hay nada que matizar sobre algo real—. `maqueta.capturas` acepta **varias**,
que se apilan sin separación para leerse como la misma página al bajar: la
tienda usa portada + rejilla de producto.

Las capturas se registran en `src/datos/capturas.ts` y **sólo pueden ser de
páginas públicas**. Se generan apuntando Chrome headless a la URL con
`--window-size=1280,660`. Para una franja interior de la página: capturar largo
(p. ej. 1280x2600) y recortar con un HTML envoltorio que posicione la imagen con
`margin-top` negativo dentro de un div de 1280x660, y volver a capturar — no hay
PIL ni ImageMagick en esta máquina, y el `--cropOffset` de `sips` recorta desde
el centro, no desde la esquina.

## Pendiente

- **El agente conversacional de DomiCity está en desarrollo.** Cuando salga a
  producción, se le puede dar entrada propia o ampliar la de DomiCity.
- **04 y 05 siguen siendo categorías.** Ahora que 01 y 02 son casos reales, el
  contraste se nota. GymTrack (Expo + Supabase) es el candidato natural para
  uno de los dos huecos.
- **Falta el número de demo del bot.** El campo `demoWhatsapp` ya existe en
  `Proyecto` y el modal pinta el botón "Escríbele al bot" en cuanto se rellene.
  Tiene que apuntar a una **instancia de pruebas**, jamás al WhatsApp de
  producción de Kelly: al otro lado hay clientas reales.
- **El modal no funciona sin JavaScript.** El resto de la página sí.

## Origen

Implementa `Kevin Guerrero - Portfolio v3.dc.html` del proyecto de Claude Design
"Diseño de portafolio" (`31ecac52-4c49-4b17-9e67-6141ea7ed882`). Los stickers
salen de ahí.

Los ajustes que el diseño exponía como configurables (tipografía de etiquetas,
color de acento, sticker principal, interruptor de movimiento) se fijaron en sus
valores por defecto como tokens y datos, en lugar de reproducirlos como interfaz.
