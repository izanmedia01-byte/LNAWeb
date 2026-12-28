# Publicar la web en www.lnaspace.com

Tiempo de trabajo: unos 15 minutos. Después, el dominio puede tardar desde minutos hasta 24 horas en actualizarse.

**Tu situación de partida** (comprobada el 28 de diciembre de 2026):

- El dominio está gestionado en **IONOS**.
- `www.lnaspace.com` apunta ahora a la web antigua de Google Sites.
- El dominio tiene correo de IONOS configurado. **No toques los registros MX ni TXT** o dejaría de funcionar.

La web antigua sigue visible hasta que hagas el paso 3, así que puedes ir con calma.

**Los pasos 1 y 2 ya están hechos**: la web está en `main` y el archivo `CNAME` le asigna el dominio `www.lnaspace.com`. Falta el paso 3. La dirección provisional <https://izanmedia01-byte.github.io/LNAWeb/> lleva ahora al dominio, así que hasta completar el paso 3 se verá ahí la web antigua.

---

## Paso 1 · Que los archivos estén en la rama `main`

Los archivos ya están en tu repositorio `izanmedia01-byte/LNAWeb`, en la rama `claude/eager-hawking-uod79y`. Hay que pasarlos a la principal:

1. Entra en <https://github.com/izanmedia01-byte/LNAWeb>.
2. Abre **Pull requests** y pulsa **New pull request**.
3. En **base** deja `main`; en **compare** elige `claude/eager-hawking-uod79y`.
4. Pulsa **Create pull request**, otra vez **Create pull request**, y después **Merge pull request** y **Confirm merge**.

Al volver a la portada del repositorio debes ver `index.html` en la lista.

> El repositorio tiene que ser **público** para usar GitHub Pages gratis. El tuyo ya lo es.

## Paso 2 · Activar GitHub Pages

1. En el repositorio, entra en **Settings** y, en el menú izquierdo, **Pages**.
2. En **Source** elige **Deploy from a branch**.
3. En **Branch** elige `main` y la carpeta `/ (root)`. Pulsa **Save**.
4. En **Custom domain** debe aparecer `www.lnaspace.com`. Si está vacío, escríbelo y pulsa **Save**.

Es normal que GitHub avise de que el DNS todavía no es correcto: se arregla en el paso 3.

## Paso 3 · Cambiar el DNS en IONOS

1. Entra en <https://www.ionos.es> con tu cuenta.
2. Ve a **Dominios y SSL**, elige `lnaspace.com` y abre la pestaña **DNS**.

**a) El registro `www`** (el importante). Edita el CNAME que ya existe:

| Tipo | Nombre de host | Antes | Ahora |
|---|---|---|---|
| CNAME | `www` | `ghs.googlehosted.com` | `izanmedia01-byte.github.io` |

**b) El dominio sin www.** Borra estos dos registros de IONOS:

| Tipo | Nombre de host | Valor que hay que borrar |
|---|---|---|
| A | `@` | `217.160.0.24` |
| AAAA | `@` | `2001:8d8:100f:f000::200` |

Y crea estos ocho:

| Tipo | Nombre de host | Valor |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

Si IONOS tiene activada una **redirección** del dominio, desactívala. GitHub llevará solo de `lnaspace.com` a `www.lnaspace.com`.

**Deja como están** los registros `MX` (`mx00.ionos.es`, `mx01.ionos.es`) y `TXT`.

## Paso 4 · Activar el candado (HTTPS)

1. Vuelve a **Settings → Pages** en GitHub.
2. Cuando ponga **DNS check successful**, marca **Enforce HTTPS**.

Si la casilla sale en gris, GitHub está creando el certificado. Vuelve en una hora.

## Paso 5 · Comprobar

- [ ] `https://www.lnaspace.com` abre la web nueva
- [ ] `https://lnaspace.com` lleva a la misma web
- [ ] `https://www.lnaspace.com/prueba` muestra la página de error con Argos a la deriva
- [ ] El selector de idiomas funciona

---

## Recibir los mensajes del formulario

Cada mensaje llega a `lna.space.official@gmail.com` a través de <https://formsubmit.co>, gratis y sin crear cuenta.

1. La primera vez que se envía el formulario, FormSubmit manda un correo de confirmación. Ábrelo y pulsa el botón para activarlo (mira también en spam).
2. Envíate un mensaje de prueba y comprueba que llega. Al darle a **Responder**, contestas directamente a quien escribió.
3. **Al conectar tu dominio propio, repite la prueba:** es posible que FormSubmit pida confirmar otra vez.

Para usar otro correo, cambia la dirección en `contacto.html`: aparece en `data-endpoint`, `data-mail` y `action` del formulario.

## Google y vista previa al compartir

Las direcciones de la imagen social, de `sitemap.xml` y de las etiquetas para Google apuntan a `https://www.lnaspace.com`. Empiezan a funcionar **cuando conectes el dominio**; con la dirección provisional la imagen no aparece.

Con el dominio ya conectado:

1. Entra en <https://search.google.com/search-console>, añade `lnaspace.com` y verifica el dominio en IONOS.
2. En **Sitemaps**, envía `https://www.lnaspace.com/sitemap.xml`.
3. Si WhatsApp o LinkedIn muestran una imagen antigua, pasa el enlace por <https://developers.facebook.com/tools/debug/> o <https://www.linkedin.com/post-inspector/> para refrescarla.

Al publicar una noticia con `herramientas/publicar_noticia.py`, su dirección se añade sola a `sitemap.xml`.

## Cambiar cosas más adelante

> Las páginas piden los estilos y programas con un número de versión, por ejemplo `styles.css?v=10ee0d2c`. Si editas a mano un archivo de `css/` o `js/`, los visitantes habituales pueden tardar unos 10 minutos en verlo. Para que sea inmediato, ejecuta `python3 herramientas/publicar_noticia.py --versiones` o pídeselo a Claude.

Todo se puede hacer desde la web de GitHub. Cada cambio se publica solo en uno o dos minutos.

- **Textos:** abre `js/i18n.js`, pulsa el lápiz y edita la frase en los diez idiomas (una línea por idioma).
- **Fotos y vídeos:** entra en `assets/img/galeria/`, pulsa **Add file → Upload files**. El resto está explicado en `STYLE_GUIDE.md`.

## Si algo falla

| Qué ves | Qué hacer |
|---|---|
| Sigue saliendo la web antigua | El DNS aún se está actualizando. Prueba en una ventana de incógnito o con datos móviles |
| "There isn't a GitHub Pages site here" | Revisa que en **Settings → Pages** esté la rama `main` y el dominio `www.lnaspace.com` |
| La web sale sin colores ni diseño | Comprueba que las carpetas `css`, `js` y `assets` están en el repositorio |
| Aviso de "sitio no seguro" | Falta el certificado: espera y marca **Enforce HTTPS** (paso 4) |

**Archivo `CNAME`:** le dice a GitHub cuál es tu dominio. Ahora no está, a propósito, para que funcione la dirección provisional. GitHub lo crea solo cuando escribes el dominio en **Settings → Pages → Custom domain**. Después, no lo borres.
