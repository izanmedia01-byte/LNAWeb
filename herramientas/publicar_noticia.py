#!/usr/bin/env python3
"""Publica una noticia en la web de LNA Space a partir de un archivo JSON y sus fotos.

    python3 herramientas/publicar_noticia.py noticia.json --comprobar   # solo revisa, no toca nada
    python3 herramientas/publicar_noticia.py noticia.json               # publica
    python3 herramientas/publicar_noticia.py --versiones                # tras cambiar CSS, JS o fotos con ?v=

Hace todo esto de una vez, y si algo falla no cambia ningún archivo:
  · fotos: endereza, quita los datos ocultos (ubicación GPS incluida) y crea la versión grande y la ligera
  · noticias/<direccion>.html a partir de noticias/_plantilla-noticia.html
  · textos en los diez idiomas dentro de js/i18n.js
  · galeria.html: noticia destacada, lista y, si se pide, fotos en la galería
  · index.html: las tres novedades de "Lo último"
  · sitemap.xml y los números de versión (?v=) de todas las páginas

Formato del JSON y ejemplo: noticias/COMO_PUBLICAR_NOTICIAS.md
Necesita Python 3.8 o posterior y Pillow (pip install pillow).
"""
import argparse, datetime, hashlib, html, io, json, re, sys
from pathlib import Path

IDIOMAS = ["es", "en", "va", "fr", "nl", "de", "it", "pt", "ja", "zh"]
CATEGORIAS = ["argos", "lab", "fairs", "talks"]
WEB = "https://www.lnaspace.com/"
GRANDE, LIGERA = 2400, 1000  # lado mayor de cada versión, en píxeles
MESES = {
    "es": "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre",
    "en": "January February March April May June July August September October November December",
    "va": "gener febrer març abril maig juny juliol agost setembre octubre novembre desembre",
    "fr": "janvier février mars avril mai juin juillet août septembre octobre novembre décembre",
    "nl": "januari februari maart april mei juni juli augustus september oktober november december",
    "de": "Januar Februar März April Mai Juni Juli August September Oktober November Dezember",
    "it": "gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre",
    "pt": "janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro",
}


class Fallo(Exception):
    pass


# ---------- textos ----------
def fecha_en_idiomas(iso, solo_mes=False):
    a, m, d = map(int, iso.split("-"))
    salida = {}
    for l in IDIOMAS:
        if l == "ja":
            salida[l] = f"{a}年{m}月" + ("" if solo_mes else f"{d}日")
        elif l == "zh":
            salida[l] = f"{a} 年 {m} 月" + ("" if solo_mes else f" {d} 日")
        else:
            mes, de = MESES[l].split()[m - 1], " de " if l == "pt" else " "
            salida[l] = mes[0].upper() + mes[1:] + de + str(a) if solo_mes else f"{d}{'.' if l == 'de' else ''}{de}{mes}{de}{a}"
    return salida


def llano(texto):
    """Sin etiquetas, para títulos de pestaña, atributos y datos estructurados."""
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<br\s*/?>", " ", texto).replace("<b>", "").replace("</b>", ""))).strip()


def atr(texto):
    return html.escape(llano(texto), quote=True)


def revisar_texto(nombre, valor, errores, formato=False):
    if not isinstance(valor, dict):
        errores.append(f"{nombre}: tiene que llevar un texto por idioma")
        return
    faltan = [l for l in IDIOMAS if not str(valor.get(l, "")).strip()]
    if faltan:
        errores.append(f"{nombre}: falta en {', '.join(faltan)}")
    for l, t in valor.items():
        if l not in IDIOMAS:
            errores.append(f"{nombre}: idioma desconocido «{l}»")
        elif re.search(r"<(?!/?b>|br\s*/?>)" if formato else "<", str(t)):
            errores.append(f"{nombre} ({l}): " + ("solo se admiten <b> y <br>" if formato else "aquí no caben etiquetas HTML"))


def revisar(n, raiz, base, i18n):
    e = []
    slug, clave = n.get("direccion", ""), n.get("clave", "")
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", slug):
        e.append("direccion: solo minúsculas sin acentos, números y guiones")
    elif (raiz / "noticias" / f"{slug}.html").exists():
        e.append(f"direccion: ya existe noticias/{slug}.html")
    if not re.fullmatch(r"[a-z][a-z0-9]*", clave):
        e.append("clave: una palabra corta en minúsculas, sin acentos ni guiones")
    elif f'"news.{clave}.' in i18n or clave in ("ig", "redes", "title", "more", "back", "read"):
        e.append(f"clave: «{clave}» ya se usa en js/i18n.js")
    try:
        datetime.date.fromisoformat(n.get("fecha", ""))
    except (ValueError, TypeError):
        e.append("fecha: tiene que ser AAAA-MM-DD")
    revisar_texto("titulo", n.get("titulo"), e)
    revisar_texto("resumen", n.get("resumen"), e)
    if not n.get("parrafos"):
        e.append("parrafos: hace falta al menos uno")
    for i, p in enumerate(n.get("parrafos", []), 1):
        revisar_texto(f"párrafo {i}", {k: v for k, v in p.items() if k != "subtitulo"} if isinstance(p, dict) else p, e, True)
    if not n.get("fotos"):
        e.append("fotos: hace falta al menos una (la primera es la principal)")
    vistos = set()
    for i, f in enumerate(n.get("fotos", []), 1):
        fid = f.get("id", "")
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", fid) or fid in vistos:
            e.append(f"foto {i}: «id» debe ser único, en minúsculas y con guiones")
        elif (raiz / f"assets/img/galeria/{fid}.jpg").exists() or f'"img.{fid}"' in i18n:
            e.append(f"foto {i}: ya hay una foto llamada «{fid}»")
        vistos.add(fid)
        if not (base / f.get("archivo", "")).is_file():
            e.append(f"foto {i}: no encuentro {base / f.get('archivo', '')}")
        if f.get("galeria") and any(c not in CATEGORIAS for c in f["galeria"].split()):
            e.append(f"foto {i}: «galeria» admite {', '.join(CATEGORIAS)}")
        if f.get("encuadre") and not re.fullmatch(r"\d{1,3}% \d{1,3}%", f["encuadre"]):
            e.append(f"foto {i}: «encuadre» se escribe como «50% 20%»")
        revisar_texto(f"foto {i}, titulo", f.get("titulo"), e)
        if "pie" in f:
            revisar_texto(f"foto {i}, pie", f["pie"], e, True)
    if e:
        raise Fallo("\n".join("  · " + x for x in e))


# ---------- fotos ----------
def preparar_foto(origen):
    from PIL import Image, ImageOps
    try:
        import pillow_heif  # fotos de iPhone (.heic), si está instalado
        pillow_heif.register_heif_opener()
    except ImportError:
        pass
    try:
        im = Image.open(origen)
        color = im.info.get("icc_profile")
        im = ImageOps.exif_transpose(im)
        if im.mode in ("RGBA", "LA", "P"):
            im = im.convert("RGBA")
            fondo = Image.new("RGB", im.size, "white")
            fondo.paste(im, mask=im.getchannel("A"))
            im = fondo
        elif im.mode != "RGB":
            im, color = im.convert("RGB"), None
    except OSError as x:
        raise Fallo(f"  · no puedo abrir {origen} ({x}). Si es .heic: pip install pillow-heif")

    def version(lado, formato, **op):
        c = im.copy()
        c.thumbnail((lado, lado), Image.LANCZOS)
        c.info = {}  # fuera los datos ocultos: ubicación, móvil, hora
        b = io.BytesIO()
        c.save(b, formato, icc_profile=color, **op)
        return b.getvalue(), c.size

    grande, medidas = version(GRANDE, "JPEG", quality=86, optimize=True, progressive=True)
    ligera, _ = version(LIGERA, "WEBP", quality=80, method=6)
    return grande, ligera, medidas


# ---------- piezas de HTML ----------
def img(f, prefijo, ligera=True, extra=""):
    ruta = f"mini/{f['id']}.webp" if ligera else f"{f['id']}.jpg"
    estilo = f' style="object-position:{f["encuadre"]}"' if f.get("encuadre") else ""
    carga = ' loading="lazy"' if ligera else ""
    return (f'<img src="{prefijo}assets/img/galeria/{ruta}" width="{f["w"]}" height="{f["h"]}" alt="{atr(f["titulo"]["es"])}" '
            f'data-i18n-attr="alt:img.{f["id"]}"{carga} decoding="async"{extra}{estilo}>')


def leer_noticia(pagina, slug):
    """Datos de una noticia ya escrita, sacados de su propia página."""
    def uno(patron):
        m = re.search(patron, pagina, re.S)
        if not m:
            raise Fallo(f"  · noticias/{slug}.html no sigue la plantilla (falta {patron[:40]}…)")
        return m
    t = uno(r'<h1 class="hero-title" data-i18n="news\.(\w+)\.title">(.*?)</h1>')
    f = uno(r'<div class="slot">.*?<img src="\.\./assets/img/galeria/([\w-]+)\.jpg" width="(\d+)" height="(\d+)" alt="([^"]*)"[^>]*>')
    pos = re.search(r'style="(object-position:[^"]+)"', f[0])
    return {"slug": slug, "clave": t[1], "titulo": t[2], "dia": uno(r'"datePublished": "([\d-]+)"')[1],
            "fecha": uno(r'data-i18n="news\.\w+\.date">(.*?)</p>')[1], "foto": f[1], "w": f[2], "h": f[3], "alt": f[4], "estilo": pos[1] if pos else ""}


def tarjeta(n, prefijo=""):
    """prefijo "" para la raíz y "../" para las páginas de /noticias/"""
    enlace = f"{n['slug']}.html" if prefijo else f"noticias/{n['slug']}.html"
    estilo = f' style="{n["estilo"]}"' if n["estilo"] else ""
    return (f'<article class="ncard glass"><div class="slot"><img src="{prefijo}assets/img/galeria/mini/{n["foto"]}.webp" width="{n["w"]}" height="{n["h"]}" '
            f'alt="{n["alt"]}" data-i18n-attr="alt:img.{n["foto"]}" loading="lazy" decoding="async"{estilo}></div><div>'
            f'<p class="data" data-i18n="news.{n["clave"]}.date">{n["fecha"]}</p><h3 class="h2"><a href="{enlace}" data-i18n="news.{n["clave"]}.title">{n["titulo"]}</a></h3></div></article>')


def tamanos(n):
    """Tamaños que completan siempre la fila, en ordenador (3 columnas) y en móvil (2)."""
    r = []
    while n >= 6:
        r += [""] * 6
        n -= 6
    if n % 2:
        r.append(" shot--full")
    return r + [" shot--half"] * (n - n % 2)


def cambiar(texto, patron, nuevo, donde):
    salida, veces = re.subn(patron, lambda m: nuevo(m) if callable(nuevo) else nuevo, texto, count=1, flags=re.S)
    if not veces:
        raise Fallo(f"  · no encuentro en {donde} el sitio donde escribir. ¿Ha cambiado su estructura?")
    return salida


def datos_estructurados(n, url):
    org = {"@type": "Organization", "@id": WEB + "#organizacion", "name": "LNA Space",
           "logo": {"@type": "ImageObject", "url": WEB + "assets/img/logo-lna-space.png", "width": 950, "height": 950}}
    migas = [("Inicio", WEB), ("Novedades", WEB + "galeria.html"), (llano(n["titulo"]["es"]), url)]
    return json.dumps({"@context": "https://schema.org", "@graph": [
        {"@type": "NewsArticle", "mainEntityOfPage": url, "headline": llano(n["titulo"]["es"]), "description": llano(n["resumen"]["es"]),
         "image": [f"{WEB}assets/img/galeria/{f['id']}.jpg" for f in n["fotos"]], "datePublished": n["fecha"], "inLanguage": "es",
         "author": {"@type": "Organization", "name": "LNA Space", "url": WEB}, "publisher": org},
        {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i, "name": a, "item": b} for i, (a, b) in enumerate(migas, 1)]},
    ]}, ensure_ascii=False, indent=1).replace("</", "<\\/")


# ---------- versiones ?v= ----------
def poner_versiones(raiz, paginas, cambios):
    def huella(rel):
        datos = cambios.get(rel) or (raiz / rel).read_bytes()
        return hashlib.sha1(datos.encode() if isinstance(datos, str) else datos).hexdigest()[:8]
    for rel in paginas:
        t = cambios.get(rel) or (raiz / rel).read_text("utf-8")
        nuevo = re.sub(r'((?:\.\./)?((?:css|js|assets/img)/[\w./-]+))\?v=[0-9a-f]{8}', lambda m: f"{m[1]}?v={huella(m[2])}", t)
        if nuevo != t:
            cambios[rel] = nuevo


def paginas_de(raiz):
    return [p.relative_to(raiz).as_posix() for p in sorted([*raiz.glob("*.html"), *(raiz / "noticias").glob("*.html")])]


def escribir(raiz, cambios):
    for rel, datos in cambios.items():
        p = raiz / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_bytes(datos.encode("utf-8") if isinstance(datos, str) else datos)


# ---------- publicar ----------
def publicar(raiz, n, base):
    leer = lambda rel: (raiz / rel).read_text("utf-8")
    i18n, cambios = leer("js/i18n.js"), {}
    revisar(n, raiz, base, i18n)
    slug, clave, url = n["direccion"], n["clave"], f"{WEB}noticias/{n['direccion']}.html"

    for f in n["fotos"]:
        grande, ligera, (f["w"], f["h"]) = preparar_foto(base / f["archivo"])
        cambios[f"assets/img/galeria/{f['id']}.jpg"] = grande
        cambios[f"assets/img/galeria/mini/{f['id']}.webp"] = ligera

    # Textos
    textos = {f"news.{clave}.date": fecha_en_idiomas(n["fecha"], n.get("solo_mes")), f"news.{clave}.title": n["titulo"], f"news.{clave}.sum": n["resumen"]}
    cuerpo, p1 = [], None
    for i, p in enumerate(n["parrafos"], 1):
        k = f"news.{clave}.{'h' if p.get('subtitulo') else 'p'}{i}"
        textos[k] = p
        cuerpo.append(f'<h2 class="h2" data-i18n="{k}">{p["es"]}</h2>' if p.get("subtitulo") else f'<p class="copy" data-i18n="{k}">{p["es"]}</p>')
        p1 = p1 or (None if p.get("subtitulo") else k)
    if not p1:
        raise Fallo("  · parrafos: hace falta al menos uno que no sea subtítulo")
    for f in n["fotos"]:
        textos[f"img.{f['id']}"] = f["titulo"]
        if "pie" in f:
            textos[f"pie.{f['id']}"] = f["pie"]
    bloques = "".join('    "%s": {\n%s\n    },\n' % (k, ",\n".join(f"      {l}: {json.dumps(v[l], ensure_ascii=False)}" for l in IDIOMAS)) for k, v in textos.items())
    cambios["js/i18n.js"] = cambiar(i18n, r'    "meta\.404\.title": \{', lambda m: bloques + m[0], "js/i18n.js")

    # Página de la noticia
    def pie(f):
        k = ("pie." if "pie" in f else "img.") + f["id"]
        return k, (f.get("pie") or f["titulo"])["es"]
    primera, resto = n["fotos"][0], n["fotos"][1:]
    principal = img(primera, "../", ligera=False)
    leyenda = '\n          <p class="pie" data-i18n="%s">%s</p>' % pie(primera) if "pie" in primera else ""
    fotos = ""
    if resto:
        figuras = "\n".join('          <figure class="slot">%s<figcaption><span data-i18n="%s">%s</span></figcaption></figure>' % (
            (img(f, "../", extra=f' data-full="../assets/img/galeria/{f["id"]}.jpg"'),) + pie(f)) for f in resto)
        columnas = {1: " trioF--1", 2: " trioF--2", 4: " trioF--4"}.get(len(resto), " trioF--3" if len(resto) == 3 else "")
        fotos = f'        <!-- MÁS FOTOS de la noticia -->\n        <div class="trioF{columnas}">\n{figuras}\n        </div>\n'
    otras = [leer_noticia(leer(r), Path(r).stem) for r in paginas_de(raiz) if r.startswith("noticias/") and not Path(r).name.startswith("_")]
    otras.sort(key=lambda o: o["dia"], reverse=True)
    valores = {
        "CLAVE": clave, "DIRECCION": url, "TITULO_LLANO": atr(n["titulo"]["es"]), "RESUMEN_LLANO": atr(n["resumen"]["es"]),
        "TITULO": n["titulo"]["es"], "FECHA": textos[f"news.{clave}.date"]["es"], "FOTO_PRINCIPAL": principal, "PIE_PRINCIPAL": leyenda,
        "PARRAFOS": "\n          ".join(cuerpo), "MAS_FOTOS": fotos, "DATOS_ESTRUCTURADOS": datos_estructurados(n, url),
        "MAS_NOVEDADES": "\n            ".join(tarjeta(o, "../") for o in otras[:3]),
    }
    plantilla = leer("noticias/_plantilla-noticia.html")
    plantilla = re.sub(r"<!-- =+ PLANTILLA.*?-->\n", "", plantilla, flags=re.S)
    plantilla = plantilla.replace('content="noindex, nofollow"', 'content="index, follow, max-image-preview:large"')
    pagina = re.sub(r"\{\{(\w+)\}\}", lambda m: valores[m[1]], plantilla)
    cambios[f"noticias/{slug}.html"] = pagina

    # Portada de novedades, lista y "Lo último"
    nueva = leer_noticia(pagina, slug)
    todas = sorted([nueva] + otras, key=lambda o: o["dia"], reverse=True)
    galeria = leer("galeria.html")
    if todas[0] is nueva:
        lead = (f'<article class="lead glass glass--deep" data-reveal>\n          <div>\n            <p class="data is-sun" data-i18n="news.{clave}.date">{nueva["fecha"]}</p>\n'
                f'            <h3><a href="noticias/{slug}.html" data-i18n="news.{clave}.title">{nueva["titulo"]}</a></h3>\n'
                f'            <p class="lede" data-i18n="{p1}">{textos[p1]["es"]}</p>\n            <p><span class="link" data-i18n="news.read">Leer la noticia</span></p>\n          </div>\n'
                f'          {img(primera, "").replace("<img ", "<img class=%slead__foto%s " % (chr(34), chr(34))).replace(" loading=%slazy%s" % (chr(34), chr(34)), "")}\n        </article>')
        galeria = cambiar(galeria, r'<article class="lead .*?</article>', lead, "galeria.html (noticia destacada)")
    lista = "\n".join("          " + tarjeta(o) for o in todas[1:])
    galeria = cambiar(galeria, r'(<div class="ncards ncards--lista"[^>]*>\n).*?(\n        </div>)', lambda m: m[1] + lista + m[2], "galeria.html (lista)")
    en_galeria = [f for f in n["fotos"] if f.get("galeria")]
    if en_galeria:
        figs = "".join(f'          <figure class="shot{t}" data-cat="{f["galeria"]}">\n            <div class="slot">{img(f, "", extra=f" data-full=%sassets/img/galeria/{f["id"]}.jpg%s" % (chr(34), chr(34)))}</div>\n'
                       f'            <figcaption><p class="h2" data-i18n="img.{f["id"]}">{f["titulo"]["es"]}</p></figcaption>\n          </figure>\n'
                       for f, t in zip(en_galeria, tamanos(len(en_galeria))))
        galeria = cambiar(galeria, r'(<div class="bento"[^>]*>\n)', lambda m: m[1] + figs, "galeria.html (galería)")
    cambios["galeria.html"] = galeria
    ultimas = "\n".join("          " + tarjeta(o) for o in todas[:3])
    cambios["index.html"] = cambiar(leer("index.html"), r'(<div class="ncards"[^>]*>\n).*?(\n        </div>)', lambda m: m[1] + ultimas + m[2], "index.html (Lo último)")

    # Mapa del sitio
    hoy, mapa = datetime.date.today().isoformat(), leer("sitemap.xml")
    for u in ("", "galeria.html"):
        mapa = cambiar(mapa, rf"(<loc>{re.escape(WEB + u)}</loc><lastmod>)[\d-]+", lambda m: m[1] + hoy, "sitemap.xml")
    cambios["sitemap.xml"] = mapa.replace("</urlset>", f"  <url><loc>{url}</loc><lastmod>{hoy}</lastmod></url>\n</urlset>")

    poner_versiones(raiz, sorted(set(paginas_de(raiz)) | {f"noticias/{slug}.html"}), cambios)
    return cambios


def main():
    a = argparse.ArgumentParser(description="Publica una noticia en la web de LNA Space.")
    a.add_argument("json", nargs="?", help="archivo con los textos y las fotos")
    a.add_argument("--comprobar", action="store_true", help="revisa todo sin escribir nada")
    a.add_argument("--versiones", action="store_true", help="solo actualiza los ?v= de todas las páginas")
    a.add_argument("--raiz", default=Path(__file__).resolve().parent.parent, type=Path, help=argparse.SUPPRESS)
    o = a.parse_args()
    try:
        if o.versiones:
            cambios = {}
            poner_versiones(o.raiz, paginas_de(o.raiz), cambios)
        elif o.json:
            fuente = Path(o.json).resolve()
            try:
                cambios = publicar(o.raiz, json.loads(fuente.read_text("utf-8")), fuente.parent)
            except json.JSONDecodeError as x:
                raise Fallo(f"  · {fuente.name} no es un JSON válido: {x}")
        else:
            a.error("falta el archivo JSON")
    except Fallo as x:
        sys.exit(f"No se ha cambiado nada. Hay que corregir:\n{x}")
    if not o.comprobar:
        escribir(o.raiz, cambios)
    print("Todo correcto; se cambiaría:" if o.comprobar else "Hecho:")
    print("\n".join("  " + r for r in sorted(cambios)) or "  nada, ya estaba al día")


if __name__ == "__main__":
    main()
