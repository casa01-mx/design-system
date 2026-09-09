#!/usr/bin/env python3
"""
Genera index.html (sitio estático desplegable) a partir del canvas de diseño
source/Casa01 Design System.dc.html.

El canvas usa el formato .dc (custom element <x-dc> + <helmet>) que necesita el
runtime support.js. Para publicarlo como página web normal basta con:
  - subir el contenido de <helmet> al <head>
  - dejar el cuerpo del canvas tal cual en el <body>
  - reemplazar la única lógica del canvas (inicializar los iconos de lucide)
    por un script plano

No se toca ni un estilo ni un contenido: el sitio publicado es idéntico al canvas.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "source" / "Casa01 Design System.dc.html"
OUT = ROOT / "index.html"

raw = SRC.read_text(encoding="utf-8")

def between(text, start, end, what):
    i = text.find(start)
    j = text.find(end)
    if i == -1 or j == -1 or j < i:
        sys.exit(f"ERROR: no se encontró {what} ({start} … {end})")
    return text[i + len(start):j].strip()

helmet = between(raw, "<helmet>", "</helmet>", "el bloque <helmet>")
body = between(raw, "</helmet>", "</x-dc>", "el cuerpo del canvas")

TITLE = "CASA 01 · Sistema de diseño"
DESCRIPTION = (
    "Fundamentos visuales, componentes y tokens para construir los productos "
    "digitales de CASA 01. Derivado del Manual de identidad corporativa."
)
# Favicon: el "01" de la marca en naranja sobre fondo arena.
FAVICON = (
    "data:image/svg+xml,"
    "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E"
    "%3Crect width='32' height='32' rx='6' fill='%23182631'/%3E"
    "%3Ctext x='16' y='23' font-family='Montserrat,sans-serif' font-size='17'"
    " font-weight='600' fill='%23C16017' text-anchor='middle'%3E01%3C/text%3E"
    "%3C/svg%3E"
)

html = f"""<!DOCTYPE html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{TITLE}</title>
<meta name="description" content="{DESCRIPTION}">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="{FAVICON}">
<meta property="og:type" content="website">
<meta property="og:title" content="{TITLE}">
<meta property="og:description" content="{DESCRIPTION}">
<meta property="og:locale" content="es_MX">

{helmet}
</head>
<body>

{body}

<script>
  // El canvas de diseño inicializaba los iconos de lucide desde su runtime.
  // Aquí se hace directamente, una vez que la librería cargó.
  (function () {{
    function drawIcons() {{
      if (window.lucide) {{
        try {{ window.lucide.createIcons(); }} catch (e) {{}}
        return true;
      }}
      return false;
    }}
    if (!drawIcons()) {{
      // lucide viene de un CDN: reintentar hasta 6s mientras carga.
      var tries = setInterval(function () {{
        if (drawIcons()) clearInterval(tries);
      }}, 120);
      setTimeout(function () {{ clearInterval(tries); }}, 6000);
    }}
  }})();
</script>

</body>
</html>
"""

OUT.write_text(html, encoding="utf-8")
print(f"OK  index.html generado — {len(html):,} bytes")
print(f"    helmet: {len(helmet):,} bytes · cuerpo: {len(body):,} bytes")
