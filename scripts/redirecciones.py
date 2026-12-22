"""Mantiene vivas las direcciones antiguas de la tesis.

La bitácora estuvo en la raíz (str3dlok.github.io/bitacora/...) y después en /CHOPT-Web/.
Crea en esos sitios una página mínima que lleva a la misma entrada dentro de /Tesis-Web/.
Uso: python3 scripts/redirecciones.py _site
"""
import pathlib
import sys

BASE = "https://str3dlok.github.io/Tesis-Web/"
sitio = pathlib.Path(sys.argv[1])
tesis = sitio / "Tesis-Web"
paginas = [p.parent.relative_to(tesis).as_posix() + "/"
           for raiz in ("bitacora", "contacto") for p in (tesis / raiz).rglob("index.html")]
VISOR = "https://str3dlok.github.io/CHOPT-Web/"
cambios = [(prefijo + ruta, BASE + ruta) for prefijo in ("", "CHOPT-Web/") for ruta in paginas]
# La página del visor desapareció: el visor es la propia web de CHOPT
cambios += [(ruta, VISOR) for ruta in ("visor/", "CHOPT-Web/visor/", "Tesis-Web/visor/")]
n = 0
for vieja, url in cambios:
    destino = sitio / vieja / "index.html"
    if destino.exists():  # nunca pisa una página real
        continue
    destino.parent.mkdir(parents=True, exist_ok=True)
    destino.write_text(f"""<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><title>Esta página se ha movido</title>
<link rel="canonical" href="{url}"><meta name="viewport" content="width=device-width,initial-scale=1">
<script>location.replace("{url}" + location.search + location.hash)</script>
<meta http-equiv="refresh" content="1;url={url}"></head>
<body><p>Esta página se ha movido a <a href="{url}">{url}</a>.</p></body></html>
""", encoding="utf-8")
    n += 1
print(f"{n} redirecciones creadas")
