#!/bin/zsh
# Genera le versioni web (WebP) delle foto originali in img/web/.
# Uso: zsh tools/optimize-images.sh   (richiede sips + cwebp)
set -e
cd "${0:A:h}/.."
SRC_TEAM="new-imgs/filemail.com - Thomas jpg"
OUT=img/web
TMP=$(mktemp -d)
mkdir -p $OUT

# sorgente | nome output | larghezza max
convert() {
  sips -Z $3 "$1" --out "$TMP/x.jpg" >/dev/null
  cwebp -quiet -q 80 -metadata none "$TMP/x.jpg" -o "$OUT/$2.webp"
}

# Team
convert "$SRC_TEAM/092A7105.jpg" team-gruppo      2400
convert "$SRC_TEAM/092A7060.jpg" thomas           1200
convert "$SRC_TEAM/092A7089.jpg" thomas-alt       1200
convert "$SRC_TEAM/092A6996.jpg" federica         1000
convert "$SRC_TEAM/092A6986.jpg" federica-alt     1000
convert "$SRC_TEAM/092A6955.jpg" ilaria           1000
convert "$SRC_TEAM/092A7056.jpg" rotelli          1000
convert "$SRC_TEAM/092A7044.jpg" rotelli-alt      1000
convert "$SRC_TEAM/092A7028.jpg" samantha         1000
convert "$SRC_TEAM/092A7037.jpg" samantha-alt     1000

# Studio
for f in sala-operatoria-1 sala-attesa accoglienza prima-visita scanner; do
  convert img/studio/$f.jpg $f 2200
done
for f in sala-operatoria-2 sala-radiologica; do
  convert img/studio/$f.jpg $f 1400
done

# Immagine di anteprima social (JPEG)
sips -Z 1200 "$SRC_TEAM/092A7105.jpg" --out "$OUT/og.jpg" -s formatOptions 75 >/dev/null

rm -rf $TMP
ls -la $OUT
