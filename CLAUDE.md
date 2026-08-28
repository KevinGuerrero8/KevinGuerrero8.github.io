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
- **Selectores descendentes sobre `span`.** `.celular__etiquetas span` alcanzaba
  también el `<span data-vivo>` anidado y le pintaba su propia pastilla. Usar
  hijo directo (`> span`) en contenedores que llevan valores animados dentro.
- **npm 11 bloquea los scripts de instalación.** `package.json` declara
  `allowScripts` para `esbuild` y `fsevents`; sin eso `npm ci` avisa en CI.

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

## Pendiente

- **Los proyectos son categorías, no casos reales.** Los cuatro describen tipos
  de trabajo ("Aplicaciones web", "Integraciones de sistemas") en lugar de
  clientes concretos, y las maquetas van etiquetadas como "interfaz ilustrativa".
  Viene así del diseño. Si se cambian por casos reales, tocar
  `src/datos/proyectos.ts`; el resto se adapta solo.
- **Las URLs de las maquetas son ficticias** (`app.kevinguerrero.dev/panel` y
  similares, en `src/datos/proyectos.ts`). Es un dominio que no está registrado:
  salen dentro de la barra del navegador de mentira, no son enlaces.
- **El modal no funciona sin JavaScript.** El resto de la página sí.

## Origen

Implementa `Kevin Guerrero - Portfolio v3.dc.html` del proyecto de Claude Design
"Diseño de portafolio" (`31ecac52-4c49-4b17-9e67-6141ea7ed882`). Los stickers
salen de ahí.

Los ajustes que el diseño exponía como configurables (tipografía de etiquetas,
color de acento, sticker principal, interruptor de movimiento) se fijaron en sus
valores por defecto como tokens y datos, en lugar de reproducirlos como interfaz.
