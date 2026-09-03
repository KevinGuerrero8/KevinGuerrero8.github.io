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
├── pages/
│   ├── index.astro         Portafolio; sólo compone secciones
│   └── kevdevstores.astro  Web comercial del producto propio (ver abajo)
├── layouts/Base.astro      <html>, meta, fuentes, entrada del cliente
├── components/
│   ├── secciones/          Portada, Proyectos, QueConstruyo, SobreMi, Contacto
│   ├── modal/              ModalProyecto + MaquetaNavegador/MaquetaCelular
│   │   └── demos/          PanelOperaciones, TablaSincronizacion, PanelInfraestructura
│   ├── kevdevstores/       Secciones y marcos de la web comercial
│   └── ui/TextoVivo.astro  Plantillas con huecos `{clave}` que se animan
├── datos/                  Contenido y configuración (ver abajo)
├── estilos/                tokens, base, animaciones, fuentes
├── interaccion/            Módulos de cliente (~2 KB gzip en total)
└── assets/
    ├── stickers/           Fuente de las imágenes; Astro las optimiza al compilar
    ├── capturas/           Capturas de sitios públicos de clientes
    └── kevdevstores/       Capturas del producto propio
```

Las dos páginas comparten `Base.astro`, los tokens, las fuentes y el punto de
entrada `interaccion/principal.ts`. Cada módulo de interacción sale en su
primera línea si no encuentra su marcado, así que los del modal no estorban en
la web comercial ni los de ésta en el portafolio.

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
| Todo el texto de la web comercial | `src/datos/kevdevstores.ts` |
| Capturas del producto | `src/datos/capturasKevdev.ts` |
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
  **Lo mismo vale para una clase que se pasa como prop**: `<MarcoCelular
  claseExtra="canal__celular">` no recibe nunca el estilo de `.canal__celular`
  escrito en `Canales.astro`, porque el elemento lo pinta el hijo y lleva su
  token de encapsulado, no el del padre. **El fallo es silencioso**: no hay
  error, la regla simplemente no existe. Costó una tarde en la web comercial —
  las maquetas se desbordaban en móvil y los teléfonos que debían ocultarse
  seguían ahí. La solución es un envoltorio que sí pertenece al padre:
  `<div class="canal__celular"><MarcoCelular>…</MarcoCelular></div>`.
  Y para el contenido que llega por `<slot>`, al revés: lo pinta el padre, así
  que el hijo lo alcanza sólo con `:global()` (ver `.marco__lienzo :global(img)`).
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
- **Una captura de Chrome muy alta miente sobre el ancho.** Un
  `--window-size=390,5200` para ver toda la página de una vez recortaba el
  texto por la derecha en cada sección: parecía desbordamiento horizontal y no
  lo había. Para comprobar el ancho de verdad, una sonda del mismo origen
  dentro de `dist/` que meta la página en un `<iframe>` de 390 px y lea
  `documentElement.scrollWidth` — que además permite pulsar botones y leer
  estilos calculados, cosa que una captura no. Con altura normal (390x844) la
  captura vuelve a ser fiable.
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

## kevdevstores (web comercial)

`/kevdevstores` es la página que vende el producto propio: la plataforma de
`~/Dev/Personal/kevdevstores` (bot de WhatsApp + tienda + panel, multi-marca).
Implementa `KevDev Stores - Web comercial.dc.html` del mismo proyecto de diseño
que el portafolio.

**`kevdevstores` es el nombre definitivo**, en minúscula y una sola palabra.
El `NOMBRE.md` de aquel repo lo daba por provisional; ya no lo es.

Es independiente del portafolio —otra navegación, otro cierre, otro pie— pero
comparte layout, tokens, fuentes, build y despliegue. Se llega desde dos
sitios, y sólo desde ahí:

- la fila **06** de "Proyectos", que en vez de abrir el modal navega;
- la **primera** entrada de "¿Qué necesitas construir?" de la portada.

El pie de la página comercial lleva el único enlace de vuelta al portafolio.

### Decisiones que conviene no deshacer

- **Marcos propios, no los del modal.** `kevdevstores/MarcoNavegador.astro` no
  reutiliza `modal/MaquetaNavegador.astro`: aquél está hecho para el modal
  —ancho máximo de 660 px, mínimo de 520 px en móvil, aviso "en vivo" fijo— y
  aquí hacen falta tres variantes sin ninguna de esas restricciones.
- **El ancho de cada maqueta lo fija un envoltorio del componente padre**, no
  una clase pasada al marco. Ver la trampa de los límites de componente: pasar
  `class` a un componente hijo no funciona, y el fallo es silencioso.
- **Botonera y vistas se emparejan por el atributo `grupo`**, no por anidación:
  en el diseño las pestañas cierran la columna de texto y el marco está al
  fondo de la tarjeta, lejos en el marcado.
- **Las tres vistas de cada grupo se renderizan en el servidor y se ocultan con
  `hidden`**, igual que los proyectos del portafolio: sin JavaScript se ve la
  primera, que es contenido real, en vez de un hueco.
- **El corte a móvil es 860 px** (el del diseño), no los 640 px del portafolio:
  por debajo, cuatro enlaces más el botón no caben junto a la marca.

### Las capturas

`src/assets/kevdevstores/` tiene las **siete capturas reales**, todas del
sistema de Kelly funcionando (es el cliente cero del producto). Salen de
`~/Pictures/Screenshots/Imagenes kevdevstore`.

| Archivo | Tamaño | Qué muestra |
|---|---|---|
| `tienda-inicio.png` | 1648x871 | portada de la tienda |
| `tienda-catalogo.png` | 1648x871 | rejilla de la colección |
| `tienda-carrito.png` | 1648x871 | carrito y resumen del pedido |
| `panel-inventario.png` | 1662x871 | panel → inventario |
| `panel-despachos.png` | 1662x871 | panel → despachos |
| `bot-catalogo.png` | 1206x2622 | el bot mostrando tallas y colores |
| `bot-pago.png` | 1206x2622 | el bot apartando y pidiendo el pago |

Van en `capturasKevdev.ts` y no en `capturas.ts` a propósito: aquél está
restringido a **páginas públicas de clientes**, y éstas son de un backoffice.

**Las capturas van redactadas: no las regeneres desde el original.**

Dos traían datos de terceros y se sustituyeron por valores genéricos, dibujando
texto nuevo encima con Chrome (`herramientas/` no las guarda; el procedimiento
está aquí). Los archivos del repo son **los redactados**; los originales sin
tocar siguen en `~/Pictures/Screenshots/Imagenes kevdevstore`.

| Imagen | Antes | Ahora |
|---|---|---|
| `bot-pago.png` | Nequi `301 626 9780` (Sandra Torres) | `300 000 0000` (Tu Negocio) |
| `panel-despachos.png` | nombres, `Cra 4a este 24 41`, `310 332 5067` | Ana M. / Carlos R. / Diego S., `Calle 00 # 00-00`, `300 000 0000` |

El de despachos era dato sembrado (misma dirección y mismo teléfono en las ocho
filas, y el teléfono era el propio de Kevin); el Nequi de `bot-pago.png` no lo
era. Se normalizaron los dos.

**Cómo se hizo, por si hay que repetirlo.** No hay PIL ni ImageMagick: se monta
un HTML con la imagen a tamaño real y `<div>` de fondo del color muestreado
encima de cada texto, con el reemplazo dibujado dentro, y se recaptura con
Chrome a las dimensiones exactas. Las tres cosas que hay que acertar:

- **Coordenadas**: escanear los píxeles con un `<canvas>` para encontrar las
  bandas de tinta, no estimarlas a ojo — las estimaciones salieron desviadas.
- **Color**: muestrear del propio original (el globo de WhatsApp es `#feffff`,
  no blanco puro; el verde del enlace es `#1b8755`).
- **Tipografía**: calibrar el tamaño midiendo el ancho del texto real y
  comparando por diferencia de píxeles. Salió Helvetica 54px para el globo y
  12/11/10,5px para la tabla. **`-apple-system` no sirve**: en Chrome headless
  cae a una serif. Y el teléfono de la tabla no es monoespaciada, es la misma
  sans con `letter-spacing`.

### Reglas de precio

Los planes forman una escalera: la mensualidad sube con lo que incluye.

| Plan | Implementación | Mensualidad |
|---|---|---|
| Vitrina | $8.900.000 | $490.000 |
| Bot | $8.900.000 | $690.000 |
| Completo *(recomendado)* | $14.900.000 | $790.000 |
| Completo + Marketing | $18.000.000 | $2.300.000 |

**Completo + Marketing no es sólo diseño.** Es el único plan que vende un
servicio continuo además del software, así que no cabe en su tarjeta y se
explica en un panel aparte bajo los planes (`precios.marketing`), no en la
sección de cobertura —que describe lo que trae el producto en cualquiera de
sus planes—. La implementación añade la creación de marca (colores, logotipo,
diseños), manual de marca, material POP y mockups; la mensualidad añade de 3 a
5 publicaciones y de 5 a 7 historias por semana para Instagram y TikTok.
**La pauta no está incluida**: la define y la paga el cliente aparte, y eso
tiene que seguir dicho en la página.

**Cambiar de plan cobra una implementación completa otra vez ($8.900.000)** y
la mensualidad pasa a la del plan nuevo. No hay descuento por reutilizar lo ya
montado: por eso a quien vaya a querer los dos canales le sale mejor empezar
por Completo (8,9 + 8,9 = 17,8 contra 14,9). La nota bajo los planes lo dice.

El `.dc.html` de origen traía otras cifras y una nota que afirmaba lo
contrario ("pasar de un canal a los dos cuesta $3.000.000 más, porque reutiliza
todo lo que ya está montado"). **Manda lo de esta tabla**, no el diseño.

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
| 06 | kevdevstores — producto propio | sí | `/kevdevstores` (página interna) |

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

- **La tarjeta Open Graph de `/kevdevstores` es la del portafolio.** `Base.astro`
  sirve el mismo `public/og.png` en las dos páginas, así que al compartir el
  enlace de venta por WhatsApp sale la tarjeta de Kevin Guerrero, no la del
  producto. Hace falta un segundo PNG y una prop `imagenOg` en el layout.
- **`hola@kevdevstores.com` no existe.** El diseño lo usaba; la página sirve
  el correo real de `sitio.ts` mientras tanto. Cuando se registre el dominio,
  es una línea en `kevdevstores.contacto.correo`.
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
