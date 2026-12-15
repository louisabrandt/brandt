#!/bin/zsh
# Erzeugt einen Gutschein als PDF.
# Beispiel:
#   docs/gutschein/gutschein-pdf.sh kurs "Anna und Tom" "Lena" "Für mehr Zeit zu zweit. Alles Liebe!" BR-2027-001
# art: kurs | sitzung. Ergebnis: docs/gutschein/ausgabe/Gutschein-<nr>.pdf
set -e
DIR="${0:A:h}"
art="$1"; fuer="$2"; von="$3"; widmung="$4"; nr="$5"
enc() { python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$1" }
mkdir -p "$DIR/ausgabe"
url="file://$DIR/gutschein.html?art=$(enc "$art")&fuer=$(enc "$fuer")&von=$(enc "$von")&widmung=$(enc "$widmung")&nr=$(enc "$nr")&datum=$(date +%F)"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-pdf-header-footer \
  --allow-file-access-from-files --print-to-pdf="$DIR/ausgabe/Gutschein-$nr.pdf" "$url" 2>/dev/null
echo "$DIR/ausgabe/Gutschein-$nr.pdf"
