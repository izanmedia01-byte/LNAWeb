# Publicar la web en www.lnaspace.com

Tiempo de trabajo: unos 15 minutos. Después, el dominio puede tardar desde minutos hasta 24 horas en actualizarse.

**Tu situación de partida** (comprobada el 28 de diciembre de 2026):

- El dominio está gestionado en **IONOS**.
- `www.lnaspace.com` apunta ahora a la web antigua de Google Sites.
- El dominio tiene correo de IONOS configurado. **No toques los registros MX ni TXT** o dejaría de funcionar.

La web antigua sigue visible hasta que hagas el paso 3, así que puedes ir con calma.

**Dirección provisional:** con los pasos 1 y 2 (dejando vacío **Custom domain**) la web se ve en <https://izanmedia01-byte.github.io/LNAWeb/>. Cuando quieras usar tu dominio, escríbelo en **Custom domain** y sigue con el paso 3.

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
- [ ] El selector ES, EN, VA funciona

---

## Recibir los mensajes del formulario

Ahora el formulario abre la aplicación de correo del visitante con el mensaje ya escrito. Para que os lleguen directamente:

1. Crea una cuenta gratis en <https://formspree.io> con `lna.space.official@gmail.com`.
2. Crea un formulario y copia su dirección, parecida a `https://formspree.io/f/abcdwxyz`.
3. En GitHub abre `contacto.html`, pulsa el lápiz, busca `data-endpoint=""` y pega la dirección entre las comillas.
4. Pulsa **Commit changes** y envíate un mensaje de prueba.

## Cambiar cosas más adelante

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
