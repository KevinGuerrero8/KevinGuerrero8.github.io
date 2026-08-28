# Portafolio — Kevin Guerrero

Sitio personal de una sola página, construido con [Astro](https://astro.build) y
TypeScript. Se compila a HTML estático y se publica en GitHub Pages.

## Arrancar

```bash
npm install
npm run dev        # http://localhost:4321
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Comprueba tipos y compila a `dist/` |
| `npm run preview` | Sirve `dist/` como lo haría producción |
| `npm run typecheck` | Sólo la comprobación de tipos (`astro check`) |

El puerto **4321** está elegido a propósito fuera de los que ya usan los otros
proyectos (3001, 3306, 4000, 5173-5175, 5432, 8081).

## Cómo está organizado

```
src/
├── pages/index.astro          Única página: compone las secciones en orden
├── layouts/Base.astro         <html>, metaetiquetas, fuentes, entrada del cliente
├── components/
│   ├── Navegacion.astro       Barra fija con sección activa
│   ├── PieDePagina.astro      Pie con el reloj de Bogotá
│   ├── secciones/             Una sección de la página por archivo
│   ├── modal/                 Modal de proyecto y maquetas de dispositivo
│   │   └── demos/             Las tres interfaces falsas del interior
│   └── ui/                    Piezas reutilizables
├── datos/                     TODO el contenido y la configuración
├── estilos/                   tokens.css, base.css, animaciones.css, fuentes.css
├── interaccion/               Módulos de cliente en TypeScript
└── assets/stickers/           Ilustraciones (Astro las optimiza al compilar)
```

Dos reglas que sostienen el resto:

1. **El contenido no vive en el marcado.** Textos, proyectos, capacidades y datos
   de contacto están en `src/datos/`. Un componente `.astro` sólo decide cómo se
   ve algo, nunca qué dice.
2. **Los colores no se escriben a mano.** Todo sale de las variables de
   `src/estilos/tokens.css`. Cambiar el azul de acento es tocar una línea.

### Dónde se cambia cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| Correo, GitHub, LinkedIn, textos de "Sobre mí" | `src/datos/sitio.ts` |
| Proyectos y la lista "¿Qué necesitas construir?" | `src/datos/proyectos.ts` |
| Las seis capacidades y las capas del stack | `src/datos/capacidades.ts` |
| Qué sticker sale en cada sitio | `src/datos/stickers.ts` |
| Colores, tipografías, espaciados, sombras | `src/estilos/tokens.css` |

## Interacción

Todo el JavaScript son ~2 KB comprimidos, en módulos independientes bajo
`src/interaccion/`. Cada uno se rinde solo si no encuentra sus elementos en el
DOM, así que añadir o quitar una sección no rompe nada.

| Módulo | Responsabilidad |
|---|---|
| `revelar.ts` | Aparición al entrar en pantalla (IntersectionObserver) |
| `navActivo.ts` | Resaltar en la navegación la sección visible |
| `reloj.ts` | Hora de Bogotá en el pie y en el panel de operaciones |
| `capasStack.ts` | Ciclo de las capas del stack, con pausa al pasar el ratón |
| `datosVivos.ts` | Cifras que se mueven dentro de las maquetas |
| `modal.ts` | Apertura y cierre del modal de proyecto |

El modal usa el elemento `<dialog>` nativo: el navegador aporta el atrapado de
foco, el cierre con `Escape` y el fondo inerte.

Los cuatro proyectos se renderizan en el servidor y se ocultan con `hidden`; el
cliente sólo alterna cuál se ve. Así el contenido existe en el HTML —un buscador
lo indexa— en vez de aparecer sólo si se ejecuta JavaScript.

### Accesibilidad y degradación

- Con `prefers-reduced-motion` no arranca ningún temporizador y todo aparece ya
  colocado.
- Los temporizadores se detienen cuando la pestaña deja de estar visible.
- Sin JavaScript la página se lee entera: un bloque `<noscript>` anula el
  `opacity: 0` del revelado. Lo único que se pierde es el modal.

## La tarjeta para compartir (Open Graph)

`public/og.png` es la imagen de 1200x630 que dibujan WhatsApp, LinkedIn o Slack
cuando alguien recibe el enlace. No se genera en el build: su plantilla es
`herramientas/og-imagen.html` y se renderiza a mano cuando cambian los datos.

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --hide-scrollbars --force-device-scale-factor=1 \
  --allow-file-access-from-files --virtual-time-budget=4000 \
  --window-size=1200,630 \
  --screenshot="$PWD/public/og.png" \
  "file://$PWD/herramientas/og-imagen.html"
```

La plantilla lee las fuentes de `node_modules/` y el sticker de `src/assets/`,
así que hace falta haber corrido `npm install` antes.

## Publicar

`.github/workflows/desplegar.yml` compila y publica en cada push a `main`.
El sitio vive en **https://kevinguerrero8.github.io**.

La ruta base se calcula sola, así que el mismo workflow sirve si algún día se
mueve de sitio:

| Situación | URL resultante |
|---|---|
| Existe `public/CNAME` | `https://<dominio-del-CNAME>/` |
| Repo llamado `<usuario>.github.io` | `https://<usuario>.github.io/` |
| Cualquier otro repo | `https://<usuario>.github.io/<repo>/` |

**Para usar dominio propio**: crear `public/CNAME` con el dominio dentro y
configurarlo en Settings → Pages. No hay que tocar el workflow ni la config.

En Settings → Pages hay que dejar *Source* en **GitHub Actions**.

## Origen del diseño

El sitio implementa `Kevin Guerrero - Portfolio v3.dc.html` del proyecto de
Claude Design "Diseño de portafolio". Los stickers vienen de ahí.

Las opciones que el diseño exponía como ajustables (tipografía de etiquetas,
color de acento, sticker principal, movimiento) no se reprodujeron como interfaz
de configuración: se fijaron en sus valores por defecto como tokens y datos,
porque en un sitio publicado nadie las va a cambiar en caliente.
