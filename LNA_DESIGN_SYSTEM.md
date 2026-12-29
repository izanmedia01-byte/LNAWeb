# LNA Space · Sistema de diseño

Referencia técnica completa de la identidad visual y de la interfaz de LNA Space. Sirve para reproducir el mismo aspecto en cualquier web, app o producto.

- **Dónde está el código:** `css/styles.css`, `js/main.js`, `js/cursor.js`, `js/space-scene.js`, `js/intro.js`, `js/i18n.js`.
- **Si algo no coincide, manda el código.** Cuando cambies un valor en el CSS, cámbialo también aquí.
- Para retocar textos y fotos del día a día: `STYLE_GUIDE.md`. Para publicar noticias: `noticias/COMO_PUBLICAR_NOTICIAS.md`. Para el dominio: `DEPLOY_GUIDE.md`.

**Índice:** 1 Principios · 2 Color · 3 Tipografía · 4 Espacio y forma · 5 Liquid Glass · 6 Componentes · 7 Navegación · 8 Ventanas · 9 Fondo 3D · 10 Entrada con eclipse · 11 Cursor espacial · 12 Movimiento · 13 Idiomas · 14 Logotipo · 15 SEO y vista previa · 16 Móvil y rendimiento · 17 Accesibilidad · 18 Lista final

---

## 1. Principios

1. **Todo sale de lo que mide Argos: luz y temperatura.** El ámbar significa luz, día y «ahora». El cian significa temperatura, sombra y foco. No son colores de adorno.
2. **El espacio es el fondo; el cristal es la interfaz.** Fondo casi negro con una escena 3D viva y, encima, piezas de cristal para lo que se toca o se consulta. El texto largo va directamente sobre el espacio.
3. **Menos es más.** Un mensaje por sección, frases cortas, ningún dato inventado.
4. **Rápido antes que espectacular.** Un efecto que hace perder fluidez se simplifica o se quita.
5. **Sin dependencias innecesarias.** HTML, CSS y JavaScript sin compilar. La única librería es Three.js.

## 2. Color

### Variables

| Variable | HEX | RGB | Uso |
|---|---|---|---|
| `--void` | `#03060b` | 3, 6, 11 | Fondo general, `theme-color`, texto sobre blanco |
| `--ink` | `#070d16` | 7, 13, 22 | Superficie oscura opaca |
| `--graphite` | `#1b232d` | 27, 35, 45 | Puntos y elementos inactivos |
| `--white` | `#ffffff` | 255, 255, 255 | Titulares, botón principal, elemento seleccionado |
| `--text` | `#dfe7f0` | 223, 231, 240 | Texto corrido |
| `--muted` | `#a3b2c4` | 163, 178, 196 | Texto secundario y datos |
| `--sun` | `#ffb650` | 255, 182, 80 | Luz, «ahora», fechas destacadas, enlace al pasar por encima, selección de texto |
| `--cold` | `#6cd6ff` | 108, 214, 255 | Temperatura, sombra, foco de teclado, campo activo |
| `--orbit` | `#7ba0ee` | 123, 160, 238 | Azul del logotipo: órbitas y numeración |
| `--error` | `#ff9a8a` | 255, 154, 138 | Errores de formulario |

### Cristal

| Variable | Valor |
|---|---|
| `--glass-bg` | `rgba(140, 175, 220, .075)` |
| `--glass-bg-strong` | `rgba(12, 20, 32, .72)` |
| `--glass-line` | `rgba(200, 222, 250, .16)` (bordes y separadores de 1 px) |
| `--glass-blur` | `blur(22px) saturate(150%)` |
| `--glass-shadow` | `0 30px 60px -30px rgba(0, 0, 0, .85)` |

### Degradados

| Uso | Valor |
|---|---|
| Relleno de cristal | `linear-gradient(160deg, rgba(255,255,255,.085), rgba(255,255,255,.012) 42%)` sobre `--glass-bg` |
| Cristal profundo | `linear-gradient(160deg, rgba(255,255,255,.06), transparent 40%)` sobre `--glass-bg-strong` |
| Tarjeta con luz | `linear-gradient(120deg, rgba(255,182,80,.16), transparent 60%)` sobre `--glass-bg-strong` |
| Termómetro | `linear-gradient(90deg, var(--cold), var(--orbit) 40%, var(--sun))` |
| Pie de foto | `linear-gradient(transparent, rgba(3,6,11,.85))` |
| Planeta sin WebGL | `radial-gradient(circle at 60% 0%, #12365f 0, #081a31 18%, #03060b 48%)` con halo `0 -4px 26px rgba(120,190,255,.55), 0 -24px 110px rgba(60,130,240,.4)` |

### Reglas

- Solo tema oscuro (`color-scheme: dark`).
- El botón principal es **blanco**, no de color. Solo hay uno por bloque.
- Texto normal: contraste mínimo 4,5:1. Sobre una foto, siempre con el degradado del pie de foto.
- Nada de morados, neones ni degradados de colores en textos.

## 3. Tipografía

| Variable | Familia | Uso | Origen |
|---|---|---|---|
| `--display` | **Michroma** 400 | Titulares, nombres, cifras grandes | Google Fonts |
| `--font` | **Saira** 300–600 | Texto, botones, menú | Google Fonts |
| `--mono` | **B612 Mono** 400 | Fechas, medidas, códigos de idioma | Google Fonts |
| – | **DINish** 700 | Solo el título de la portada | `assets/fonts/dinish-700.woff2` |

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=B612+Mono&family=Michroma&family=Saira:wght@300..600&display=swap" media="print" onload="this.media='all'">
```

Se cargan sin bloquear la página (`media="print"` y `onload`), con `<noscript>` de respaldo y `preconnect`.

### Escala

| Clase | Tamaño | Interlineado | Espaciado | Uso |
|---|---|---|---|---|
| `.hero-title--max` | `clamp(3.2rem, min(12.2vw, 20.5vh), 13.5rem)` | .9 | −.015em, mayúsculas | Título de la portada |
| `.hero-title` | `--t-hero` = `clamp(2.15rem, 1.1rem + 4.7vw, 5.6rem)` | 1.14 | −.035em | `h1` de cada página |
| `.h1` | `--t-1` = `clamp(1.6rem, 1.05rem + 2.1vw, 2.95rem)` | 1.24 | −.03em | Título de sección |
| `.h2` | `--t-2` = `clamp(1.08rem, .98rem + .45vw, 1.4rem)` | 1.45 | −.02em | Título de tarjeta |
| `.lede` | `--t-lede` = `clamp(1.1rem, 1rem + .5vw, 1.4rem)` | 1.55 | 0 | Entradilla, máx. 34em |
| `.copy` | `1.0625rem` (17 px) | 1.65 | 0 | Párrafo, máx. 60 caracteres |
| `.article .copy` | `1.15rem` | 1.75 | 0 | Párrafo de noticia |
| `.data` | `--t-data` = `.8125rem` (13 px) | 1.6 | 0, cifras tabulares | Dato |

En móvil (≤ 860 px), el título de la portada usa `clamp(3rem, min(16.6vw, 15vh), 9rem)`.

### Reglas

- Pesos: 400 texto, 500 botones y énfasis, 600 negrita dentro de un párrafo. **Michroma y B612 Mono nunca en negrita.**
- Michroma no se usa en párrafos ni por debajo de 16 px (en móvil se admite algo menos en tarjetas pequeñas).
- La monoespaciada, solo para datos reales.
- Titulares en minúscula normal. Las mayúsculas se reservan para la portada y para noticias cuyo título original las lleva.
- `text-wrap: balance` en títulos y `pretty` en párrafos.
- Un solo `h1` por página, sin saltar niveles.
- Japonés y chino usan las fuentes del dispositivo (`--cjk`), sin espaciado negativo. En alemán y neerlandés, los títulos se parten con guion.
- El colaborador se escribe siempre **TEIDESAT**.

## 4. Espacio y forma

| Elemento | Valor |
|---|---|
| Ancho máximo (`.wrap`) | 1360 px |
| Margen lateral `--gutter` | `clamp(1.25rem, 5vw, 4.5rem)` |
| Separación entre secciones `--section` | `clamp(6rem, 14vh + 3vw, 11rem)`; en móvil `clamp(4.5rem, 10vh, 6.5rem)` |
| Separación entre tarjetas | 1.1rem; en móvil .8rem |
| Radios | `--r-l` 28 px (tarjetas) · `--r-m` 18 px (fotos) · `--r-s` 11 px (piezas pequeñas) |
| Otros radios | botón 16 px · campo 14 px · filtro 12 px · menú 30 px · ventana 34 px · cápsulas 99 px · burbuja 36 % |
| Columna de lectura | 47rem |

Cuadrículas de 12 columnas en noticias y galería. **Una fila nunca queda coja**: las noticias alternan filas de 3 y 4 con reglas `:has()`; el equipo centra la última fila; la galería filtrada ensancha la primera foto.

Puntos de corte: **1080** (tableta), **860** (cambia a menú móvil), **560** (teléfono) y ajustes finos en 480, 430, 380 y 350 px.

Capas (`z-index`): fondo −1 · progreso 40 · navegación 50 · entrada 90 · salto al contenido 100 · cursor 200.

## 5. Liquid Glass

Hay dos materiales. **No se anidan**: un cristal dentro de otro pierde el desenfoque y cuesta rendimiento.

### 5.1 `.glass`: tarjetas y paneles

```css
.glass {
  --mx: 25%; --my: -10%; --glow: 0;             /* los mueve js/main.js con el ratón */
  position: relative; isolation: isolate; border-radius: 28px;
  background: linear-gradient(160deg, rgba(255,255,255,.085), rgba(255,255,255,.012) 42%), rgba(140,175,220,.075);
  backdrop-filter: blur(22px) saturate(150%);
  box-shadow: 0 30px 60px -30px rgba(0,0,0,.85), inset 0 1px 0 rgba(255,255,255,.1);
}
```

| Capa | Cómo |
|---|---|
| Relleno | Degradado a 160° sobre azul translúcido |
| Desenfoque | 22 px, saturación 150 % |
| Borde especular | `::before` de 1 px con máscara; círculo de luz de 260 px, blanco al 80 %, centrado en el ratón |
| Reflejo interior | `::after` con círculo de 420 px `rgba(160,205,255,.16)`; aparece a menos de 160 px del ratón |
| Sombra | Exterior profunda y línea de luz interior arriba |

`.glass--deep` usa `--glass-bg-strong`: para tarjetas con mucho texto o sobre zonas claras del fondo.

### 5.2 `.liquid`: navegación, menús y burbujas

Cristal más grueso y brillante.

```css
.liquid {
  background: linear-gradient(180deg, rgba(255,255,255,.15), rgba(255,255,255,.035) 42%, rgba(255,255,255,.08)), rgba(9,16,27,.36);
  backdrop-filter: blur(16px) saturate(190%) brightness(1.06);
  box-shadow:
    inset 0 1.5px 1px -.5px rgba(255,255,255,.7),    /* filo superior */
    inset 1.5px 0 1px -1px rgba(255,255,255,.5),     /* filo izquierdo */
    inset -1.5px 0 1px -1px rgba(255,255,255,.28),   /* filo derecho */
    inset 0 -1px 1px rgba(255,255,255,.16),          /* filo inferior */
    inset 0 -14px 22px -16px rgba(150,200,255,.5),   /* luz azul que rebota abajo */
    inset 0 12px 22px -14px rgba(0,0,0,.5),          /* grosor */
    0 22px 44px -18px rgba(0,0,0,.85);               /* sombra */
}
```

El borde (`::before`) es un `conic-gradient` que arranca en `--ang`. En la barra gira con el scroll (`scrollY × 0.12` grados); en las burbujas, media vuelta al pasar por encima.

**Refracción real:** solo en Chrome y Edge. `js/main.js` genera un mapa de desplazamiento SVG con forma de cápsula y añade la clase `refracta`. La barra baja entonces a `blur(7px)`. En los demás navegadores queda el cristal normal.

### 5.3 Estados

| Elemento | Al pasar por encima | Al pulsar | Seleccionado |
|---|---|---|---|
| `.btn` | sube 2 px; la flecha avanza 4 px | `scale(.975)` | – |
| `.btn--main` | además, resplandor `0 10px 44px -6px rgba(255,182,80,.65)` | igual | – |
| `.bubble` | sube 3 px, `scale(1.09)`, gira el borde y cruza un reflejo | `scale(.94)` | – |
| `.chip` | borde blanco al 50 % | – | fondo blanco, texto `--void` |
| `.link` | ámbar; el subrayado se recoge | – | – |
| `.lead`, `.ncard`, `.shot` | la foto crece (1.04–1.05); el título de `.ncard`, ámbar | – | – |
| Tarjeta de equipo | la foto sube 6 px y el «+» pasa a blanco | abre la ventana | – |
| `.route` | sube 6 px; la flecha avanza 8 px | – | – |

### 5.4 Rendimiento

- **En móvil (≤ 860 px), `.glass` no desenfoca**: fondo `rgba(9,15,25,.84)` con el mismo degradado y borde. El desenfoque queda para la navegación y las ventanas.
- Sin `backdrop-filter`, el cristal pasa a casi opaco (`rgba(13,20,31,.94)`).
- No se anima `backdrop-filter`, `width` ni `box-shadow` de forma continua. Excepción: la lente del menú, que ajusta su ancho mientras se desliza.

## 6. Componentes

| Clase | Qué es |
|---|---|
| `.btn .btn--main` / `.btn .glass` | Botón principal (blanco) / secundario. Alto mínimo 3.25rem |
| `.actions` | Fila de botones; en teléfono, a todo el ancho |
| `.chip` | Filtro u opción con `aria-pressed` |
| `.link` | Enlace de texto con subrayado animado |
| `.lead` | Noticia destacada: texto e imagen. La foto normal lleva `.lead__foto` (4:3) |
| `.ncard` en `.ncards` | Tarjeta de noticia. Toda la tarjeta se pulsa, pero el enlace es el titular |
| `.article`, `.trioF`, `.pie` | Noticia: columna de lectura, cuadrícula de 1 a 4 fotos, pie de foto |
| `.bento` con `.shot` | Galería. Tamaños: normal, `--wide`, `--tall`, `--xl`, `--half`, `--full` |
| `.save` | Botón de descarga. Lo crea `js/main.js` en cada foto de la galería y de las noticias; baja `data-full` |
| `.team` / `.member` | Equipo: 5, 3 o 2 columnas; fotos 3:4 de 900 × 1200 |
| `.partners` | Colaboradores: logotipo de 8rem de alto en `assets/img/colaboradores/` |
| `.tl`, `.phases`, `.road` | Línea temporal, fases y ruta |
| `.sim` | Simulador de una órbita con globo térmico |
| `.form`, `.field`, `.topics` | Formulario. Campo de 3.4rem, foco cian con halo de 4 px |
| `.lap` | Progreso de lectura: un satélite da una vuelta a la órbita. Al pulsarlo se vuelve arriba |
| `.scroll-indicator` | Flechas que invitan a bajar (ver abajo) |
| `.foot` | Pie: logotipo grande, páginas y redes |

### Indicador de scroll

Dos flechas finas (`.scroll-indicator`): trazo blanco de 1,6 con brillo `rgba(125,200,255,.75)`, que bajan 8 px y se encienden una tras otra cada 2,6 s. Zona táctil de 3rem.

```html
<button class="scroll-indicator" type="button" aria-label="Seguir bajando" data-i18n-attr="aria-label:nav.down"><svg …/><svg …/></button>
```

- **`--inicio`**: una por página, antes de `.lap`. Fija y centrada abajo, a `1.1rem + env(safe-area-inset-bottom)`. Se apaga al bajar 90 px y vuelve al subir. Si tiene texto o fotos detrás, `js/main.js` añade `--velo` y se funden a oscuro.
- **Sin modificador**: último elemento de una `<section>` que parece terminar ahí. Hoy está en los bloques `.part` de Argos y en algunos huecos de Inicio, Misión y Novedades. No se pone donde el contenido ya asoma por abajo.
- Al pulsarla baja al bloque siguiente; si queda lejos, avanza tres cuartos de pantalla.
- Solo se mueve mientras se ve. Con «reducir movimiento», queda quieta y el salto es directo.
- La página 404 no la lleva: no hay nada debajo.

### Burbujas de redes

`.bubble.liquid`: 3.4rem, radio 36 %, icono al 44 %; `.social--big` a 5.2rem. Rebote `cubic-bezier(.3, 1.6, .5, 1)`. Siempre con `aria-label` y `rel="noopener"`.

- Instagram `https://www.instagram.com/lna_space/`
- YouTube `https://youtube.com/@lnaspace`
- TikTok `https://www.tiktok.com/@lna.space`
- Correo `lna.space.official@gmail.com`

## 7. Navegación

Cinco páginas: **Inicio, Argos, Misión, Novedades, Contacto**.

**Ordenador (> 860 px).** Cápsula `.liquid` fija a 1rem del borde, 4.1rem de alto. Logotipo y «LNA Space» en Saira 500 a la izquierda; enlaces y botón de idioma a la derecha. Una **lente** (`.lens`) se desliza entre enlaces con un muelle: el borde de delante tira más (460) que el de atrás (210), y por eso se estira. Al salir vuelve a la página actual (`aria-current`). Al hacer scroll reacciona un poco.

**Móvil (≤ 860 px).** Barra de 3.75rem con logotipo, **página actual con flecha** (`.nav__cur`) e idioma. Al pulsar la página actual se despliega el menú (`.sheet`), con las opciones entrando escalonadas cada 45 ms. Desde 430 px, el nombre ocupa dos líneas.

**Idiomas.** `.sheet--lang`: diez idiomas en dos columnas. Solo puede haber un panel abierto. Se cierran con Escape, al pulsar fuera o al elegir, y el foco vuelve al botón.

## 8. Ventanas

Se usa `<dialog>` con `showModal()`: el navegador resuelve el foco, Escape y el fondo inactivo.

| Ventana | Aspecto |
|---|---|
| `.modal` (equipo) | Hasta 60rem, radio 34 px, `blur(34px) saturate(180%)`, fondo `rgba(10,17,28,.74)`. Entra subiendo 26 px desde `scale(.96)`. Telón `rgba(2,5,10,.72)` |
| `.viewer` (galería) | Foto a 94vw × 82vh como máximo, telón `rgba(3,6,11,.9)` |

Se cierran con la X (`.close`, 3rem, gira 90°), pulsando fuera o con Escape. En teléfono, la ventana se desplaza por dentro sin cortar el botón de cerrar.

## 9. Fondo 3D (`js/space-scene.js`)

Un `<div class="space" data-scene="…" aria-hidden="true">` fijo por página. Three.js **0.170** desde jsDelivr, con unpkg de reserva.

| `data-scene` | Página | Qué muestra |
|---|---|---|
| `earth` | Inicio | La Tierra con día, noche, nubes, atmósfera y luces de ciudades; tres órbitas |
| `module` | Argos | El módulo Argos, que se despieza con el scroll |
| `orbits` | Misión | Globo con órbitas |
| `drift` | Novedades y noticias | Deriva entre estrellas |
| `signal` | Contacto | Globo con señal |
| `lost` | 404 | Módulo a la deriva |

**Tierra:** luz solar desde arriba a la derecha con amanecer en el borde; atmósfera azul `rgb(107,189,255)`; órbitas ámbar, cian y azul con estela. Se mueve con el scroll y, muy poco, con el ratón.

**Estrellas:** unas 2000 en ordenador y 420 en móvil. El 80 % azuladas, el 20 % cálidas.

**Destellos aleatorios (`crearDestellos`):** 26 en ordenador y 14 en móvil. Cada uno nace en un sitio al azar, brilla con cuatro puntas, se apaga y renace en otro sitio; su ciclo dura entre 4,5 y 10 segundos. Todo en la tarjeta gráfica con una sola llamada de dibujo. Azul `rgb(168,209,255)` o cálido `rgb(255,230,189)`.

**Límites:**

- Densidad de píxeles máxima 1,75 (1,5 en móvil y en las escenas `drift`, `orbits` y `signal`).
- Si va lento, baja la resolución sola, hasta 0,75.
- Se detiene con la pestaña oculta. En móvil y en esas mismas escenas, si nadie toca nada, baja a unos 30 fotogramas.
- «Reducir movimiento»: imagen fija.
- «Ahorro de datos» o sin WebGL: cielo y planeta en CSS, con 8 destellos CSS.

## 10. Entrada con eclipse (`js/intro.js`)

- **Un segundo exacto** (`DURACION = 1000`). El Sol recorre el borde de la Tierra, estalla como un anillo de diamante al 70 % y se funde con la portada.
- Capa `.intro` con `z-index: 90`, sin bloquear clics.
- Solo en la primera visita directa a Inicio y al recargar. Nunca al navegar por la web, ni con «reducir movimiento» o sin WebGL.
- Si algo falla, un temporizador la quita.

## 11. Cursor espacial (`js/cursor.js`)

Estrella de cuatro puntas con halo y estela. **Solo ordenador con ratón.**

**Se activa si:** `(hover: hover) and (pointer: fine)`, sin `prefers-reduced-motion: reduce` y sin `forced-colors`. En móviles y tabletas no se crea ningún elemento. Si se toca una pantalla táctil, se oculta. Si cambian las preferencias, se adapta al momento.

| Pieza | Valor |
|---|---|
| Estrella | SVG de 30 px, blanca, borde `rgba(3,6,11,.6)`. **Va exactamente donde está el ratón**, sin retraso |
| Halo | 88 px, `rgba(160,205,255,.55)` → `rgba(108,214,255,.16)` → transparente |
| Halo sobre enlaces | `rgba(255,214,150,.6)` → `rgba(255,182,80,.24)` → transparente |
| Estela | Tres puntos de 6 px, cada vez más pequeños; solo mientras se mueve |

**Movimiento:** `k = 1 − e^(−rapidez × dt)`, que va igual a 60 que a 144 Hz. Rapidez: halo 13; estela 24, 17 y 12.

| Situación | Reacción |
|---|---|
| Cristal | Halo más grande y brillante |
| Enlace, botón, tarjeta | La estrella gira 45° y se hace fina para no tapar el texto; el halo crece y pasa a ámbar |
| Superficie blanca | La estrella pasa a `--void` |
| Al pulsar | Se contrae |
| Campo de texto | Vuelve la barra de escribir |
| Ventanas | Sigue por encima (`popover`); en navegadores sin `popover`, cursor normal |

**Rendimiento:** solo `transform` y `opacity`. El bucle **se para en cuanto el ratón está quieto**. Al cambiar de página aparece donde estaba.

## 12. Movimiento

- Curva única: `--ease: cubic-bezier(.2, .75, .2, 1)`.
- Duraciones: color .25–.3 s · botones .45 s · tarjetas .6 s · fotos 1.1–1.2 s.
- Aparición con scroll: `data-reveal` (sube 34 px, 1 s). Retraso con `--d`.
- Cabecera de página: `.enter` (escalonado de .14 s).
- Contadores: `data-count`, 1,9 s.
- Entre páginas: `@view-transition`, .45 s.
- **`prefers-reduced-motion: reduce` anula todo** y muestra el contenido directamente.

## 13. Idiomas (`js/i18n.js`)

| Id | Idioma | `lang` | Se detecta con |
|---|---|---|---|
| `es` | Español (origen y reserva) | es | es |
| `en` | English | en | en |
| `va` | Valencià | ca-valencia | ca, va |
| `fr` | Français | fr | fr |
| `nl` | Nederlands | nl | nl |
| `de` | Deutsch | de | de |
| `it` | Italiano | it | it |
| `pt` | Português | pt | pt |
| `ja` | 日本語 | ja | ja |
| `zh` | 中文 | zh-Hans | zh |

**Orden de elección:** lo elegido antes (`localStorage lna-idioma`) → `?lang=xx` → idiomas del dispositivo, en su orden → español.

```html
<h2 data-i18n="log.title">Lo último</h2>
<img src="…" alt="Prototipo" data-i18n-attr="alt:img.prototipo; title:img.prototipo">
<title data-i18n="news.vila.title+meta.marca">…</title>   <!-- varias claves unidas con + -->
```

```js
LNA.t("log.title"); LNA.idioma(); LNA.region(); LNA.cambiarIdioma("ja");
document.addEventListener("lna:idioma", redibujar);
```

- El español también va escrito en el HTML: lo leen Google y quien no tenga JavaScript.
- **Ningún texto visible sin clave**, tampoco `alt`, `aria-label` ni los mensajes del formulario.
- Cada clave, en los diez idiomas, con traducciones naturales. Los nombres propios no se traducen.
- Cifras con `LNA.region()`. Fechas: `9 mayo 2026`, `9. Mai 2026`, `9 de maio de 2026`, `2026年5月9日`, `2026 年 5 月 9 日`.
- Hay que probar con alemán (palabras largas) y japonés (sin espacios).

## 14. Logotipo

| Archivo | Medidas | Uso |
|---|---|---|
| `assets/img/logo-lna-space.png` | 950 × 950 | Original, datos para Google, impresión |
| `assets/img/logo-lna-space.webp` | 400 × 400 | Web: menú y pie |
| `favicon.ico`, `favicon-96/192/512.png` | – | Icono de la pestaña y del móvil |
| `apple-touch-icon.png` | 180 × 180 | Acceso directo en iPhone |
| `og-image.jpg` | 1200 × 630 | Al compartir |

```html
<a class="logo" href="index.html" aria-label="LNA Space, ir al inicio"><img src="assets/img/logo-lna-space.webp" width="54" height="54" alt="LNA Space"><span>LNA Space</span></a>
```

- Es un **círculo**: siempre 1:1, con `width`, `height` y `object-fit: contain`.
- No se recorta, inclina, recolorea ni redibuja. No se le añaden sombras ni efectos.
- Sobre fondo oscuro. Tamaño mínimo 40 px; espacio libre alrededor, un 10 % de su ancho.
- El nombre junto al logotipo va en Saira 500, no en Michroma.

## 15. SEO y vista previa al compartir

Cada página lleva:

- `<title>` único acabado en «· LNA Space» y descripción de unos 150 caracteres.
- `<link rel="canonical">` con la dirección completa en `https://www.lnaspace.com/`.
- `robots`: `index, follow, max-image-preview:large` (404 y plantilla: `noindex`).
- Open Graph: `og:type` (`website` o `article`), `site_name`, `title`, `description`, `url`, `image` con tipo, medidas y texto alternativo, y `locale`.
- `twitter:card` = `summary_large_image`.
- Datos para Google (JSON-LD): organización en toda la web, `NewsArticle` y migas de pan en las noticias.
- `theme-color` `#03060b`, iconos y `site.webmanifest`.

La imagen al compartir es siempre `og-image.jpg`, con dirección completa. `sitemap.xml` incluye todas las páginas indexables.

**Versiones:** `css/`, `js/`, el equipo y los colaboradores llevan `?v=` y ocho caracteres que dependen del contenido. Así nadie ve una mezcla de archivos viejos y nuevos. Tras cambiar alguno:

```
python3 herramientas/publicar_noticia.py --versiones
```

## 16. Móvil y rendimiento

- Se diseña primero para 360–430 px. **Nunca hay desplazamiento horizontal.**
- Zonas táctiles de **44 × 44 px** como mínimo.
- Alturas con `svh`/`dvh`, no solo `vh`.
- `touch-action: pan-y` en lo que se arrastra. El dedo siempre desplaza la página: girar el globo es solo de ratón.
- Los efectos al pasar por encima van en `@media (hover: hover)` si pueden quedarse pegados al tocar.
- Fotos: versión ligera en WebP (~1000 px) y grande en JPG (hasta 2400 px) para descargar. Siempre con `width` y `height`; `loading="lazy"` salvo la primera. **Sin ubicación GPS ni otros datos ocultos.**
- JavaScript con `defer`. Los bucles se paran cuando no hacen falta.
- Eventos de scroll y puntero, `passive`.

## 17. Accesibilidad

- Todo se puede usar con teclado; foco visible de 2 px en `--cold`.
- Enlace «Saltar al contenido», `<main id="main">`, navegación con `aria-label`, página actual con `aria-current`.
- Lo decorativo (3D, cursor, iconos) lleva `aria-hidden="true"`.
- Botones de despliegue con `aria-expanded` y `aria-controls`; opciones con `aria-pressed`.
- Formularios con `<label>`, errores junto al campo (`aria-invalid`) y resultado anunciado.
- El color nunca es la única señal.
- Funciona sin JavaScript (`.no-js`): se lee todo en español.

## 18. Lista final

- [ ] Colores, tamaños y radios salen de las variables.
- [ ] Un solo `h1`, un solo botón principal por bloque.
- [ ] Ningún cristal dentro de otro.
- [ ] Textos en los diez idiomas; probado en alemán y japonés.
- [ ] Sin desplazamiento horizontal a 360 px; botones de 44 px.
- [ ] Probado con teclado y con «reducir movimiento».
- [ ] Título, descripción, canónica, Open Graph y `sitemap.xml`.
- [ ] Sin errores en la consola.
- [ ] `python3 herramientas/revisar_web.py` termina en «Todo correcto».
