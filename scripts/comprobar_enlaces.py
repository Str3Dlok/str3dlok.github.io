"""Comprueba que todos los enlaces, imágenes y archivos que apuntan a str3dlok.github.io existen.

Si falta alguno, la publicación se detiene y la web que ya está en línea no cambia.
Uso: python3 scripts/comprobar_enlaces.py _site
"""
import html
import pathlib
import re
import sys
from urllib.parse import unquote, urljoin, urlsplit

ORIGEN = "https://str3dlok.github.io"
sitio = pathlib.Path(sys.argv[1])
rotos, total = set(), 0
ids = {}


def texto(f):
    return f.read_text(encoding="utf-8", errors="replace")


def anclas(f):
    if f not in ids:
        ids[f] = set(re.findall(r'\bid="([^"]+)"', texto(f)))
    return ids[f]


for f in sitio.rglob("*.html"):
    aqui = ORIGEN + "/" + f.relative_to(sitio).as_posix().removesuffix("index.html")
    limpio = re.sub(r"<script\b(?![^>]*\bsrc=).*?</script>", "", texto(f), flags=re.S)
    urls = re.findall(r'\b(?:href|src)="([^"]*)"', limpio) + re.findall(r'content="(https://str3dlok\.github\.io[^"]*)"', limpio)
    for u in urls:
        p = urlsplit(urljoin(aqui, html.unescape(u)))
        if f"{p.scheme}://{p.netloc}" != ORIGEN:
            continue
        total += 1
        d = sitio / unquote(p.path).lstrip("/")
        if d.is_dir():
            d = d / "index.html"
        es_app = p.path == "/CHOPT-Web/"  # usa el # para sus pantallas
        if not d.is_file() or (p.fragment and d.suffix == ".html" and not es_app and unquote(p.fragment) not in anclas(d)):
            rotos.add(f"{aqui} -> {u}")
print(f"{total} enlaces internos revisados, {len(rotos)} rotos")
print("\n".join(sorted(rotos)))
sys.exit(1 if rotos else 0)
