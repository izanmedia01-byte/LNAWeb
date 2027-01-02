#!/usr/bin/env python3
"""Revisa la web entera sin cambiar nada. Úsalo antes de subir cambios.

    python3 herramientas/revisar_web.py

Comprueba: rutas y enlaces internos, anclas, textos en los diez idiomas, título, descripción, h1 y dirección
canónica de cada página, texto alternativo de las fotos, datos para Google, sitemap.xml, versiones ?v=,
huecos de plantilla sin rellenar y ubicación GPS oculta en las fotos (esto último, si está Pillow).
"""
import hashlib, json, re, sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent).resolve()
WEB = "https://www.lnaspace.com/"
IDIOMAS = ["es", "en", "va", "fr", "nl", "de", "it", "pt", "ja", "zh"]
fallos = []


def fallo(donde, que):
    fallos.append(f"  · {donde}: {que}")


# Textos
i18n = (RAIZ / "js/i18n.js").read_text("utf-8")
claves = {}
for k, cuerpo in re.findall(r'^    "([\w.\-]+)": \{(.*?)\n    \}', i18n, re.S | re.M):
    if k in claves:
        fallo("js/i18n.js", f"clave repetida {k}")
    claves[k] = True
    faltan = [l for l in IDIOMAS if not re.search(rf'^\s*{l}: "[^"]', cuerpo, re.M)]
    if faltan:
        fallo("js/i18n.js", f"{k} sin texto en {', '.join(faltan)}")

paginas = [p for p in sorted([*RAIZ.glob("*.html"), *(RAIZ / "noticias").glob("*.html")]) if not p.name.startswith("_")]
titulos, mapa = {}, (RAIZ / "sitemap.xml").read_text("utf-8")
direcciones = re.findall(r"<loc>(.*?)</loc>", mapa)
for p in paginas:
    rel, t = p.relative_to(RAIZ).as_posix(), p.read_text("utf-8")
    # nuestro-equipo se anuncia sin ".html": GitHub Pages abre las dos direcciones
    url, ids = WEB + {"index.html": "", "nuestro-equipo.html": "nuestro-equipo"}.get(rel, rel), set(re.findall(r'\bid="([^"]+)"', t))
    limpio = re.sub(r"<!--.*?-->", "", t, flags=re.S)
    if "{{" in limpio:
        fallo(rel, "quedan huecos {{…}} de la plantilla")
    for etiqueta, patron in (("título", r"<title[^>]*>[^<]+"), ("descripción", r'<meta name="description" content="[^"]+'), ("h1", r"<h1[\s>]")):
        if len(re.findall(patron, limpio)) != 1:
            fallo(rel, f"debe tener exactamente un {etiqueta}")
    titulo = re.search(r"<title[^>]*>([^<]+)", limpio)
    if titulo and titulos.setdefault(titulo[1], rel) != rel:
        fallo(rel, f"mismo título que {titulos[titulo[1]]}")
    if rel != "404.html":
        if f'<link rel="canonical" href="{url}">' not in t:
            fallo(rel, f"la dirección canónica debería ser {url}")
        if direcciones.count(url) != 1:
            fallo("sitemap.xml", f"{url} debe aparecer una vez")
    for im in re.findall(r"<img\b[^>]*>", limpio):
        if not re.search(r'\balt="', im):
            fallo(rel, f"imagen sin alt: {im[:80]}")
    for bloque in re.findall(r'<script type="application/ld\+json">(.*?)</script>', t, re.S):
        try:
            json.loads(bloque)
        except ValueError as x:
            fallo(rel, f"datos para Google mal formados ({x})")
    usadas = re.findall(r'data-i18n="([^"]+)"', limpio)
    for par in re.findall(r'data-i18n-attr="([^"]+)"', limpio):
        usadas += [x.split(":")[1] for x in par.split(";") if ":" in x]
    for k in {c.strip() for u in usadas for c in u.split("+")} - set(claves):
        fallo(rel, f"texto sin traducir: {k}")
    for ruta in re.findall(r'\b(?:href|src|data-full)="([^"]+)"', limpio):
        if re.match(r"(https?:|mailto:|tel:|data:)", ruta):
            continue
        camino, _, ancla = ruta.partition("#")
        camino, _, consulta = camino.partition("?")
        version = consulta[2:] if consulta.startswith("v=") else ""
        destino = (p.parent / camino).resolve() if camino else p
        if not destino.exists():
            fallo(rel, f"no existe {ruta}")
        elif version and hashlib.sha1(destino.read_bytes()).hexdigest()[:8] != version:
            fallo(rel, f"versión antigua de {camino} (python3 herramientas/publicar_noticia.py --versiones)")
        elif ancla and destino.suffix == ".html":
            otros = ids if destino == p else set(re.findall(r'\bid="([^"]+)"', destino.read_text("utf-8")))
            if ancla not in otros:
                fallo(rel, f"no existe el ancla {ruta}")
for d in direcciones:
    if not any((RAIZ / (d[len(WEB):] + fin)).is_file() for fin in ("", ".html", "index.html")):
        fallo("sitemap.xml", f"{d} no existe")

try:
    from PIL import Image
    for f in [*(RAIZ / "assets").rglob("*.jpg"), *(RAIZ / "assets").rglob("*.webp")]:
        with Image.open(f) as im:
            if im.getexif().get_ifd(0x8825):
                fallo(f.relative_to(RAIZ), "la foto lleva la ubicación GPS")
except ImportError:
    print("(Sin Pillow: no se ha mirado si las fotos llevan ubicación)")

print(f"{len(paginas)} páginas, {len(claves)} textos en {len(IDIOMAS)} idiomas.")
if fallos:
    sys.exit(f"{len(fallos)} cosas por corregir:\n" + "\n".join(fallos))
print("Todo correcto.")
