# LNA Space · Guía de estilo

Guía breve para el día a día. La referencia técnica completa está en `LNA_DESIGN_SYSTEM.md`.

## La idea

Argos mide dos cosas: **luz** y **temperatura**. Toda la web sale de ahí.

- **Ámbar = luz solar.** Cara de día, estado activo, lo que ocurre ahora.
- **Cian = temperatura y sombra.** Cara de noche, foco de teclado, lecturas.

Los acentos no se usan como simple decoración: si algo es ámbar, tiene que ver con luz o con "ahora".

## Paleta

| Variable | Valor | Uso |
|---|---|---|
| `--void` | `#03060b` | Fondo general, negro espacial |
| `--ink` | `#070d16` | Superficies oscuras |
| `--graphite` | `#1b232d` | Gris grafito, puntos inactivos |
| `--white` | `#ffffff` | Titulares y botón principal |
| `--text` | `#dfe7f0` | Texto corrido |
| `--muted` | `#a3b2c4` | Texto secundario (contraste superior a 4.5:1) |
| `--sun` | `#ffb650` | Ámbar, luz |
| `--cold` | `#6cd6ff` | Cian, temperatura |
| `--orbit` | `#7ba0ee` | Azul orbital, tomado del dibujo del logotipo |

Todo está al principio de `css/styles.css`. Cambiar ahí un valor lo cambia en toda la web.

## Tipografía (Google Fonts)

- **Michroma** (`--display`): titulares `h1`, `h2`, `h3`, nombres y cifras grandes. Es geométrica, ancha y de esquinas redondeadas, igual que las letras del logotipo.
- **DINish** (en `assets/fonts/`): solo el título de la portada, en mayúsculas, negrita y muy grande. Es la versión libre de la D-DIN, la letra de estilo SpaceX.
- **Saira** (`--font`): texto corrido, botones y menú. Limpia y muy legible.
- **B612 Mono** (`--mono`): datos, fechas y lecturas. La encargó Airbus para las pantallas de cabina.

Reglas: titulares en minúscula normal; solo el título de la portada va en mayúsculas. Michroma solo tiene un grosor: no usar negrita con ella ni ponerla en párrafos. La monoespaciada solo para datos de verdad (cifras, fechas, coordenadas).

El nombre del colaborador se escribe siempre **TEIDESAT**, todo en mayúsculas.

| Clase | Uso |
|---|---|
| `.hero-title` | Titular principal, uno por página |
| `.h1` | Título de sección |
| `.h2` | Título de tarjeta o elemento |
| `.lede` | Entradilla |
| `.copy` | Párrafo |
| `.data` | Dato en monoespaciada |

## Liquid Glass

Se aplica añadiendo la clase `glass` a un elemento. Tiene cuatro capas:

1. Relleno translúcido con degradado diagonal.
2. `backdrop-filter: blur(22px) saturate(150%)`.
3. Borde de 1 px con un **brillo especular que sigue al cursor** (`--mx`, `--my`).
4. Reflejo interior que aparece al acercarse.

Reglas:

- El cristal es para lo que se **toca o se consulta** (navegación, simulador, formulario, fotos). El texto largo va directamente sobre el espacio.
- No meter un `glass` dentro de otro: se pierde el desenfoque y cuesta rendimiento.
- Si hay mucho texto encima del fondo 3D, usar `glass glass--deep`.
- Si el navegador no soporta el desenfoque, el panel pasa a ser oscuro casi opaco.

### Navegación (`.liquid` y `.lens`)

- La barra es una cápsula con brillo arriba y a los lados, sombra interior y un reflejo en el borde que gira con el scroll.
- `.lens` es la lente: se desliza y se estira hasta el enlace señalado, y vuelve a la página actual.
- En Chrome y Edge los bordes **refractan de verdad** lo que hay detrás. Safari y Firefox no lo permiten todavía y muestran el mismo cristal con desenfoque.
- El logo va siempre a la izquierda, en todas las páginas y tamaños.
- Archivos del logo, en `assets/img/`: `logo-lna-space.png` (original, 950 px, fondo transparente), `logo-lna-space.webp` (el que carga la web), `favicon-*.png` (pestaña), `apple-touch-icon.png` (pantalla de inicio) y `og-image.jpg` (1200 × 630, al compartir enlaces).
- El círculo no se recorta, no se deforma y no se le quita el borde blanco.
- Idioma: un botón con el código (ES, FR, JA…) abre un desplegable de cristal con los diez idiomas. La lista sale de `IDIOMAS`, en `js/i18n.js`.
- Móvil: logo · página actual con flecha · idioma. Pulsar la página actual abre el menú con el resto.

## Redes sociales

Cada logotipo oficial va en su burbuja: `<a class="bubble liquid" href="…" aria-label="Nombre"><svg>…</svg></a>`, dentro de un `<div class="social">`. Un solo color (blanco). Los logotipos salen de simpleicons.org; para añadir otra red, copia una burbuja y cambia el enlace, el nombre y el `<svg>`.

## Esfera térmica (Inicio)

La Tierra de "Del calor al frío" se dibuja al final de `js/space-scene.js`. Los colores de calor están en la función `calor`. El satélite solo se arrastra con ratón; en pantallas táctiles el dedo desplaza la página. Elegir acabado aparece solo en ordenadores.

## Animación de entrada (`js/intro.js`)

Un eclipse: la Tierra gira y el Sol recorre su borde hasta asomar. Solo en Inicio, 1 segundo. Sale al entrar directamente por primera vez y al recargar. No sale al llegar desde otra página de la web, con atrás/adelante ni con "reducir movimiento". La duración se cambia en `DURACION`.

## Animación

| Qué | Cómo |
|---|---|
| Aparición al hacer scroll | Atributo `data-reveal`; retardo opcional con `style="--d:.1s"` |
| Contadores | `<span data-count="250">250</span>` |
| Entrada de cabecera | Clase `enter` en el contenedor |
| Cambio de página | Fundido nativo (`@view-transition`) |
| Progreso de lectura | Botón `.lap`: una vuelta a la órbita por página, ámbar de día y cian de noche |

Curva única: `--ease`. Con "reducir movimiento" activado en el sistema, todo queda quieto y la escena 3D no se anima.

## Escenas 3D (`js/space-scene.js`)

Cada página elige la suya con `<div class="space" data-scene="...">`:

| Valor | Página | Escena |
|---|---|---|
| `earth` | Inicio | Tierra con luces nocturnas, atmósfera, amanecer y órbitas |
| `module` | Argos | El módulo Argos, que se despieza con el scroll |
| `orbits` | Misión | Globo de puntos con órbitas |
| `drift` | Novedades y noticias | Estrellas en profundidad |
| `signal` | Contacto | Globo de puntos con señal desde el Grau de Castelló |
| `lost` | 404 | Argos a la deriva |

La forma del módulo sigue el modelo CAD de la web anterior. Los componentes interiores son orientativos.

## Carpetas

```
index.html  argos.html  mision.html  galeria.html  contacto.html  404.html
noticias/             una página por noticia
CNAME                 dominio propio
css/styles.css        sistema de diseño
js/i18n.js            TODOS los textos, en los 10 idiomas
js/main.js            interacción
js/intro.js           animación de entrada de Inicio
js/space-scene.js     escenas 3D
js/cursor.js          cursor espacial (solo ordenador)
herramientas/         publicar una noticia y revisar la web
.claude/skills/       instrucciones de estilo y de noticias para Claude
assets/img/           logotipo, imagen para redes, galeria/, equipo/ y colaboradores/
assets/textures/      texturas de la Tierra
assets/video/         vídeos propios
```

## Cambiar un texto

Abre `js/i18n.js`, busca la frase y edítala en cada idioma. No hace falta tocar el HTML: lo que hay ahí es la copia en español que leen los buscadores.

## Fotos

- `assets/img/galeria/`: foto grande en `.jpg` (la que se descarga).
- `assets/img/galeria/mini/`: la misma foto, ligera, en `.webp` y unos 1000 px (la que se ve en la página).
- `assets/img/equipo/`: retratos verticales, 900 × 1200 px.
- Si una foto ancha de la galería corta algo importante, cambia su encuadre en `css/styles.css` (busca `stand-vilaciencia` como ejemplo).
- El pie de cada foto está en `js/i18n.js` con la clave `img.nombre-de-la-foto`.
- Toda foto lleva `loading="lazy" decoding="async"`, salvo las que se ven nada más abrir la página.
- Antes de subir una foto, quita la ubicación GPS y comprueba que las personas (o sus familias, si son menores) están de acuerdo.

## Textos: menos es más

- Titulares: 8 palabras como máximo. Subtítulo: una frase corta.
- Tarjetas: un dato y hasta 15 palabras. Los detalles van en la noticia.

## Cursor espacial

Estrella con halo y estela, solo en ordenador con ratón (`js/cursor.js` y la sección 17 de `css/styles.css`). Para quitarlo, borra la línea de `cursor.js` de cada página.

## Destellos

Todas las páginas tienen estrellas que brillan un momento en un punto al azar, se apagan y reaparecen en otro. La cantidad se cambia en `js/space-scene.js`, en `crearDestellos` (menos en móvil para no gastar batería).

## Añadir una noticia

Mira `noticias/COMO_PUBLICAR_NOTICIAS.md`: basta con enviar el texto y las fotos a Claude.

## Botón de descarga

Aparece solo en cada foto de la galería y de las noticias. Descarga el mismo archivo que se ve; para ofrecer uno más grande, añade `data-full="ruta/de/la/foto-grande.jpg"` a la `<img>`.

## Perfiles del equipo

Cada tarjeta de `mision.html` guarda sus méritos en `member__more`. La ventana usa la misma foto que la tarjeta: al poner la foto una vez, sale en los dos sitios.

## Cambiar una foto

Sube la nueva con el mismo nombre y a la misma carpeta: sustituye a la anterior en toda la web. En la galería, cambia las dos versiones (la grande y la de `mini/`).
