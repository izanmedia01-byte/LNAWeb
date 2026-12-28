# LNA Space · Guía de estilo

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

- **Saira**: titulares y texto. Es variable en anchura; los titulares usan `font-stretch: 116%` para acercarse a las letras anchas y de esquina redonda del logotipo.
- **B612 Mono**: datos, fechas y lecturas. La encargó Airbus para las pantallas de cabina.

Reglas: titulares en minúscula normal, nunca todo en mayúsculas. La monoespaciada solo para datos de verdad (cifras, fechas, coordenadas).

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
| `drift` | Galería | Estrellas en profundidad |
| `signal` | Contacto | Globo de puntos con señal desde el Grau de Castelló |
| `lost` | 404 | Argos a la deriva |

La forma del módulo sigue el modelo CAD de la web anterior. Los componentes interiores son orientativos.

## Carpetas

```
index.html  argos.html  mision.html  galeria.html  contacto.html  404.html
CNAME                 dominio propio
css/styles.css        sistema de diseño
js/i18n.js            TODOS los textos, en los 3 idiomas
js/main.js            interacción
js/space-scene.js     escenas 3D
assets/img/           logotipo, imagen para redes, galeria/ y equipo/
assets/textures/      texturas de la Tierra
assets/video/         vídeos propios
```

## Cambiar un texto

Abre `js/i18n.js`, busca la frase y edítala en los tres idiomas. No hace falta tocar el HTML: lo que hay ahí es la copia en español que leen los buscadores.

## Poner una foto real

1. Sube la foto a la carpeta que indica el comentario `FOTO:` del HTML.
2. En ese mismo punto, borra el bloque `<div class="slot__mark">…</div>`.
3. Quita las marcas de comentario `<!--` y `-->` que rodean la línea `<img …>`.

Formato recomendado: `.jpg` o `.webp` de menos de 400 KB.
