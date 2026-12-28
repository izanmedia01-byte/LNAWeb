# Cómo publicar una noticia

## Para el equipo de LNA Space

Abre una conversación con Claude en este repositorio, adjunta las fotos y escribe algo así:

> Publica esta noticia. Fue el 14 de marzo de 2027.
> **Título:** Argos en la Feria de la Ciencia
> **Texto:** (el texto, tal como quieres que salga)
> Las fotos 1 y 3, también en la galería.

No hace falta nada más. Claude prepara las fotos, traduce a los diez idiomas, la coloca en Novedades y en Inicio, y la sube.

**Consejos:** fotos originales, no capturas; la primera, horizontal. Avisa si en alguna sale gente que no ha dado permiso para publicarla.

---

## Para Claude (o quien lo haga a mano)

1. Prepara una carpeta **fuera del repositorio** con las fotos y un archivo `noticia.json`.
2. Revisa sin tocar nada: `python3 herramientas/publicar_noticia.py /ruta/noticia.json --comprobar`
3. Publica en los archivos: `python3 herramientas/publicar_noticia.py /ruta/noticia.json`
4. Revisa toda la web: `python3 herramientas/revisar_web.py`
5. Míralo en el navegador y súbelo a `main`.

Hace falta Python 3 y Pillow (`pip install pillow`; para fotos `.heic` de iPhone, también `pillow-heif`).

### El archivo `noticia.json`

Donde pone `{…}` van los diez idiomas: `{"es": "", "en": "", "va": "", "fr": "", "nl": "", "de": "", "it": "", "pt": "", "ja": "", "zh": ""}`.

```json
{
  "direccion": "feria-de-la-ciencia",
  "clave": "feria",
  "fecha": "2027-03-14",
  "titulo": {…},
  "resumen": {…},
  "parrafos": [
    {…},
    { "subtitulo": true, …los diez idiomas… },
    {…}
  ],
  "fotos": [
    { "archivo": "IMG_1.jpg", "id": "feria-ciencia-stand", "titulo": {…}, "pie": {…}, "galeria": "fairs", "encuadre": "50% 20%" },
    { "archivo": "IMG_2.jpg", "id": "feria-ciencia-publico", "titulo": {…} }
  ]
}
```

| Campo | Qué es |
|---|---|
| `direccion` | Nombre de la página: `/noticias/feria-de-la-ciencia.html` |
| `clave` | Palabra corta y única para los textos: `news.feria.title`… |
| `fecha` | `AAAA-MM-DD`. Se escribe sola en cada idioma. Con `"solo_mes": true` sale «Marzo 2027» |
| `resumen` | Una frase, menos de 90 caracteres. Sale en Google y al compartir |
| `parrafos` | Uno por elemento. Admiten `<b>` y `<br>` |
| `fotos` | La primera es la principal. Mejor entre una y cinco en total |
| `fotos › id` | Nombre del archivo final, único |
| `fotos › titulo` | Qué se ve, en pocas palabras. Es también la descripción para personas ciegas |
| `fotos › pie` | Opcional: pie más largo |
| `fotos › galeria` | Opcional, para que salga en la galería: `argos`, `lab` (taller), `fairs` (ferias y premios) o `talks` (charlas). Puede llevar varias separadas por un espacio |
| `fotos › encuadre` | Opcional: qué parte se conserva si se recorta. `50% 0%` es arriba; útil para no cortar caras |

### Qué hace la herramienta

- Endereza las fotos, **borra los datos ocultos (ubicación incluida)** y guarda una grande (`assets/img/galeria/`) y otra ligera (`mini/`).
- Crea la página desde `_plantilla-noticia.html`, con cabecera, pie, cristal, SEO, Open Graph, datos para Google y botones de descarga.
- Añade los textos a `js/i18n.js`.
- Ordena las noticias por fecha en `galeria.html`; si es la más reciente, pasa a ser la destacada.
- Actualiza «Lo último» en `index.html`, `sitemap.xml` y las versiones `?v=`.

Si algo está mal, lo explica y **no cambia ningún archivo**. Para deshacer una publicación que aún no se ha subido: `git status` para ver qué ha cambiado y `git restore` de esos archivos.

La imagen al compartir es el logotipo, igual que en toda la web.
