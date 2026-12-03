#!/usr/bin/env bash
# Importa los activos del brandbook (new-brand/, no versionado) a public/.
# Regenera el ZIP completo del kit: sin tipografías (la licencia cubre uso web,
# no redistribución), con el PDF vigente y con los tokens del sistema.
#
# Uso: bash scripts/build-assets.sh   (desde la raíz del repo, después de `npm run tokens`)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/new-brand/Brandbook-Casa01-HTML/assets"
PDF="$ROOT/new-brand/casa01-brandbook.pdf"
KIT="$ROOT/public/kit"
IMG="$ROOT/public/img"

[ -d "$SRC" ] || { echo "No encuentro $SRC" >&2; exit 1; }
[ -f "$PDF" ] || { echo "No encuentro $PDF" >&2; exit 1; }

rm -rf "$KIT" "$IMG"
mkdir -p "$KIT" "$IMG/fotografia" "$IMG/aplicaciones" "$IMG/plantillas"

# Descargas por categoría
cp "$SRC/logo/casa01-logos.zip" "$SRC/logo/casa01-monocromaticos.zip" "$KIT/"
cp "$SRC/isotipo/casa01-isotipos.zip" "$KIT/"
cp "$SRC/color/casa01-paleta.zip" "$KIT/"
cp "$SRC/ruta/casa01-ruta-y-nodos.zip" "$SRC/ruta/casa01-recursos-base.zip" "$KIT/"
cp "$SRC/plantillas/casa01-plantillas.zip" "$KIT/"
cp "$PDF" "$KIT/casa01-brandbook.pdf"

# Favicons: un solo ZIP con las siete variantes
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$TMP/favicons"
for z in "$SRC"/isotipo/*-favicon.zip; do
  name="$(basename "$z" -favicon.zip)"
  mkdir -p "$TMP/favicons/$name"
  unzip -q "$z" -d "$TMP/favicons/$name"
done
(cd "$TMP" && zip -qr "$KIT/casa01-favicons.zip" favicons)

# Imágenes que el sitio muestra
cp "$SRC"/fotografia/*.jpg "$IMG/fotografia/"
cp "$SRC"/aplicaciones/*.jpg "$IMG/aplicaciones/"
cp "$SRC"/plantillas/*.png "$IMG/plantillas/"

# ZIP completo
unzip -q "$SRC/casa01-brandbook-kit-completo.zip" -d "$TMP/kit"
rm -rf "$TMP/kit/Casa01-Brandbook/tipografia"
cp "$PDF" "$TMP/kit/Casa01-Brandbook/casa01-brandbook.pdf"
if [ -d "$ROOT/public/tokens" ]; then
  mkdir -p "$TMP/kit/Casa01-Brandbook/tokens"
  cp "$ROOT"/public/tokens/* "$TMP/kit/Casa01-Brandbook/tokens/"
fi
find "$TMP/kit" -name '.DS_Store' -delete
(cd "$TMP/kit" && zip -qr "$KIT/casa01-brandbook-kit-completo.zip" Casa01-Brandbook)

# Favicon del sitio
cp "$SRC/aplicaciones-color/casa01-isotipo-verde-brote-sobre-verde-profundo.ico" "$ROOT/app/favicon.ico"

du -sh "$KIT"/* "$IMG"
