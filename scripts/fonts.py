"""Prepara las web fonts del sitio en public/fonts/.

- George Sans Geometric SemiBold Italic y Gatyhare Bold: se toman los WOFF2 del kit.
- Poppins 300-700: se convierten de TTF a WOFF2 con subconjunto latino.

Uso: python3 -I scripts/fonts.py <carpeta assets/tipografia del brandbook>
"""
import sys
import zipfile
from pathlib import Path

from fontTools import subset

SRC = Path(sys.argv[1])
DEST = Path(__file__).resolve().parent.parent / "public" / "fonts"
DEST.mkdir(parents=True, exist_ok=True)

with zipfile.ZipFile(SRC / "casa01-tipografias.zip") as z:
    for name in ("George-SemiboldItalic.woff2", "Gatyhare-Bold.woff2"):
        (DEST / name).write_bytes(z.read(name))

UNICODES = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215"
weights = {"300": "300Light", "400": "400Regular", "500": "500Medium", "600": "600SemiBold", "700": "700Bold"}
with zipfile.ZipFile(SRC / "casa01-poppins.zip") as z:
    for w, name in weights.items():
        tmp = DEST / f"_tmp-{w}.ttf"
        tmp.write_bytes(z.read(f"Poppins-{name}.ttf"))
        opts = subset.Options()
        opts.flavor = "woff2"
        opts.layout_features = ["*"]
        font = subset.load_font(str(tmp), opts)
        sub = subset.Subsetter(opts)
        sub.populate(unicodes=subset.parse_unicodes(UNICODES))
        sub.subset(font)
        subset.save_font(font, str(DEST / f"Poppins-{w}.woff2"), opts)
        tmp.unlink()

for f in sorted(DEST.iterdir()):
    print(f"{f.name}\t{f.stat().st_size // 1024} KB")
