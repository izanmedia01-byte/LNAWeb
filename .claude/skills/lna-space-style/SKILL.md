---
name: lna-space-style
description: Identidad visual y estándares técnicos de LNA Space (Proyecto Argos). Úsala siempre que se cree, amplíe o rediseñe una web, página, app, panel, componente, presentación o cualquier interfaz para LNA Space o Argos, o se toque el CSS, el HTML o el JavaScript de este repositorio. Aplica Liquid Glass y estética espacial, logotipo oficial, diez idiomas con detección automática, SEO, rendimiento móvil y accesibilidad.
---

# Estilo LNA Space

LNA Space es un equipo de estudiantes del Grau de Castelló que desarrolla **Argos**, un módulo para satélites que mide luz y temperatura. Su estilo: espacio profundo de fondo, interfaz de cristal líquido, tipografía aeroespacial y muy poco texto.

## 1. Antes de empezar

1. Lee **`LNA_DESIGN_SYSTEM.md`** en la raíz del repositorio: tiene los valores exactos. Si trabajas en otro proyecto y no está, descárgalo:
   `https://raw.githubusercontent.com/izanmedia01-byte/LNAWeb/main/LNA_DESIGN_SYSTEM.md`
2. Reutiliza el código real en vez de rehacerlo. En la misma dirección están:

| Archivo | Para qué |
|---|---|
| `css/styles.css` | Variables, `.glass`, `.liquid`, botones, navegación, ventanas, cursor |
| `js/i18n.js` | Traducción y detección de idioma. Conserva el mecanismo y cambia solo `TEXTOS` |
| `js/main.js` | Lente del menú, refracción, brillo del cristal, apariciones, descargas |
| `js/cursor.js` | Cursor espacial, independiente del resto |
| `js/space-scene.js` | Fondos 3D. Necesita las texturas de `assets/textures/` |
| `assets/img/logo-lna-space.png` y `.webp` | Logotipo oficial |

3. Si la petición es **publicar una noticia**, usa la skill `lna-publicar-noticia`.

## 2. Valores esenciales

```css
:root {
  --void:#03060b; --ink:#070d16; --graphite:#1b232d; --white:#fff; --text:#dfe7f0; --muted:#a3b2c4;
  --sun:#ffb650;   /* luz, "ahora" */
  --cold:#6cd6ff;  /* temperatura, foco */
  --orbit:#7ba0ee; /* azul del logotipo */
  --error:#ff9a8a;
  --display:"Michroma"; --font:"Saira"; --mono:"B612 Mono";
  --r-l:28px; --r-m:18px; --r-s:11px; --ease:cubic-bezier(.2,.75,.2,1);
}
.glass { border-radius:28px; background:linear-gradient(160deg,rgba(255,255,255,.085),rgba(255,255,255,.012) 42%),rgba(140,175,220,.075);
  backdrop-filter:blur(22px) saturate(150%); box-shadow:0 30px 60px -30px rgba(0,0,0,.85),inset 0 1px 0 rgba(255,255,255,.1); }
```

## 3. Reglas que siempre se cumplen

**Aspecto**
- Solo tema oscuro. Ámbar y cian con significado, nunca de adorno. Botón principal blanco.
- Cristal para lo que se toca o se consulta; texto largo directamente sobre el fondo. Nunca un cristal dentro de otro.
- Michroma para títulos (sin negrita), Saira para texto, B612 Mono solo para datos reales.
- Textos breves. No inventes cifras, fechas, premios, colaboradores ni méritos: si falta un dato, pregunta.

**Logotipo**
- Usa los archivos oficiales. Siempre 1:1, sobre fondo oscuro, sin recortar, recolorear, deformar ni redibujar.
- Favicon, icono de Apple, manifest e imagen al compartir salen de él.
- «LNA Space» y «Argos» no se traducen. El colaborador se escribe **TEIDESAT**.

**Idiomas**
- Diez: `es` (origen), `en`, `va`, `fr`, `nl`, `de`, `it`, `pt`, `ja`, `zh`.
- Elección: guardado → `?lang=` → idiomas del dispositivo → español. Selector siempre visible.
- Ningún texto suelto: todo lleva clave, también `alt`, `aria-label`, errores y títulos de pestaña. Traduce con naturalidad, no palabra por palabra.
- En apps sin HTML, mismo comportamiento con el sistema de traducción de la plataforma.

**SEO**
- Título y descripción únicos, canónica, Open Graph completo con imagen de 1200 × 630, JSON-LD, `sitemap.xml` y un solo `h1`.

**Móvil y rendimiento**
- Primero 360–430 px. Sin desplazamiento horizontal. Zonas táctiles de 44 px.
- Bajo 860 px, las tarjetas no desenfocan el fondo; solo la navegación y las ventanas.
- Anima `transform` y `opacity`. Para los bucles en reposo y con la pestaña oculta. Imágenes en WebP con medidas y carga diferida.
- Fotos sin GPS ni otros datos ocultos.
- Cursor espacial solo con `(hover: hover) and (pointer: fine)`.

**Accesibilidad**
- Teclado completo, foco visible, contraste mínimo 4,5:1, `aria-*` correctos y respeto total a `prefers-reduced-motion`.

## 4. Fuera de la web

- **App móvil o de escritorio:** mismos colores, radios y tipografías. Usa el material translúcido nativo si existe; si no, `rgba(9,15,25,.84)` con borde `rgba(200,222,250,.16)`. Sin cursor propio en táctil.
- **Panel de datos:** cristal profundo, cifras en B612 Mono. Ámbar para luz y cian para temperatura también en las gráficas.
- **Presentación o documento:** fondo `#03060b`, títulos en Michroma, un mensaje por página, logotipo pequeño en una esquina.

## 5. Antes de entregar

1. Repasa la lista final de `LNA_DESIGN_SYSTEM.md`.
2. Ábrelo de verdad en un navegador: ordenador, móvil de 390 px, en español, alemán y japonés. Sin errores en la consola.
3. En este repositorio, si cambiaste CSS, JS o fotos con `?v=`: `python3 herramientas/publicar_noticia.py --versiones`. Después, `python3 herramientas/revisar_web.py` debe decir «Todo correcto».
4. No envíes mensajes reales con el formulario de contacto al hacer pruebas.
5. Si cambia una regla de diseño, actualiza `LNA_DESIGN_SYSTEM.md` en el mismo cambio.
