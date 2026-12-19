#!/usr/bin/env bash
# Render semua aset listing toko (komposisi di remotion/store/) ke
# loka-kasir-app/store-assets/listing-v2/. Jalankan dari loka-landing-web:
#   ./scripts/store-listing/render.sh            # semua
#   ./scripts/store-listing/render.sh stills     # gambar saja
#   ./scripts/store-listing/render.sh videos     # video saja
#   ./scripts/store-listing/render.sh en         # listing English (gambar + video)
#   ./scripts/store-listing/render.sh appstore   # App Store (layar iOS asli, ID + EN)
set -euo pipefail
cd "$(dirname "$0")/../.."
OUT=../loka-kasir-app/store-assets/listing-v2
what=${1:-all}
still() { npx remotion still remotion/index.ts "$1" "$2" --log=error; }
mkdir -p "$OUT"/play/phone "$OUT"/play/tablet "$OUT"/app-store/iphone-6.3 "$OUT"/app-store/ipad-13 "$OUT"/app-store/mac "$OUT"/video

if [[ $what == all || $what == stills ]]; then
  names=(01-kasir-lengkap 02-bayar-struk 03-meja-dapur 04-omzet-hari-ini 05-menu-terlaris 06-rapor-toko 07-hp-tablet-sinkron 08-semua-usaha)
  for i in "${!names[@]}"; do
    n=$((i + 1))
    still "Play-HP-$n" "$OUT/play/phone/${names[$i]}.png"
  done
  tnames=(01-kasir-tablet 02-layar-dapur 03-bayar-struk 04-laporan-penjualan 05-jam-ramai 06-beranda)
  for i in "${!tnames[@]}"; do still "Play-Tablet-$((i + 1))" "$OUT/play/tablet/${tnames[$i]}.png"; done
  still Play-Feature "$OUT/play/feature-graphic-1024x500.png"
  # Play & App Store menolak PNG beralfa untuk sebagian slot: ratakan ke RGB.
  find "$OUT" -name '*.png' -exec sh -c 'ffmpeg -v error -y -i "$1" -pix_fmt rgb24 "$1.tmp.png" && mv "$1.tmp.png" "$1"' _ {} \;
fi

if [[ $what == all || $what == videos ]]; then
  npx remotion render remotion/index.ts Play-Promo "$OUT/video/play-promo-1920x1080.mp4" --codec=h264 --crf=16 --log=error
  # YouTube: loudness -14 LUFS.
  ffmpeg -v error -y -i "$OUT/video/play-promo-1920x1080.mp4" -c:v copy -af loudnorm=I=-14:TP=-1:LRA=11 -c:a aac -b:a 256k -ar 48000 "$OUT/video/tmp.mp4" && mv "$OUT/video/tmp.mp4" "$OUT/video/play-promo-1920x1080.mp4"
fi
if [[ $what == all || $what == en ]]; then
  EN=$OUT/en
  mkdir -p "$EN"/play/phone "$EN"/play/tablet "$EN"/video
  names=(01-full-featured-pos 02-checkout-receipts 03-table-to-kitchen 04-todays-revenue 05-best-sellers 06-store-report 07-phone-tablet-sync 08-every-business)
  for i in "${!names[@]}"; do still "Play-HP-en-$((i + 1))" "$EN/play/phone/${names[$i]}.png"; done
  tnames=(01-pos-tablet 02-kitchen-display 03-checkout-receipts 04-sales-reports 05-peak-hours 06-home)
  for i in "${!tnames[@]}"; do still "Play-Tablet-en-$((i + 1))" "$EN/play/tablet/${tnames[$i]}.png"; done
  still Play-Feature-en "$EN/play/feature-graphic-1024x500.png"
  find "$EN" -name '*.png' -exec sh -c 'ffmpeg -v error -y -i "$1" -pix_fmt rgb24 "$1.tmp.png" && mv "$1.tmp.png" "$1"' _ {} \;
  npx remotion render remotion/index.ts Play-Promo-en "$EN/video/play-promo-en-1920x1080.mp4" --codec=h264 --crf=16 --log=error
  ffmpeg -v error -y -i "$EN/video/play-promo-en-1920x1080.mp4" -c:v copy -af loudnorm=I=-14:TP=-1:LRA=11 -c:a aac -b:a 256k -ar 48000 "$EN/video/tmp.mp4" && mv "$EN/video/tmp.mp4" "$EN/video/play-promo-en-1920x1080.mp4"
fi
if [[ $what == all || $what == appstore ]]; then
  # App Store: layar iOS Simulator asli (iPhone 17 Pro 1206×2622, iPad Pro 13" 2752×2064).
  ipn=(01-kasir-lengkap 02-bayar-struk 03-meja-dapur 04-omzet-hari-ini 05-menu-terlaris 06-rapor-toko 07-hp-tablet-sinkron 08-semua-usaha)
  padn=(01-kasir-tablet 02-layar-dapur 03-bayar-struk 04-laporan-penjualan 05-jam-ramai 06-beranda)
  for L in id en; do
    base=$OUT/app-store; sfx=""; [[ $L == en ]] && base=$OUT/en/app-store && sfx="-en"
    mkdir -p "$base/iphone-6.3" "$base/ipad-13" "$base/preview"
    for i in "${!ipn[@]}"; do still "AppStore-iPhone$sfx-$((i + 1))" "$base/iphone-6.3/${ipn[$i]}.png"; done
    for i in "${!padn[@]}"; do still "AppStore-iPad$sfx-$((i + 1))" "$base/ipad-13/${padn[$i]}.png"; done
    macn=(01-kasir-mac 02-layar-dapur 03-bayar-struk 04-laporan-penjualan 05-laporan-lengkap 06-beranda)
    rm -rf "$base/mac"; mkdir -p "$base/mac"
    for i in "${!macn[@]}"; do still "AppStore-Mac$sfx-$((i + 1))" "$base/mac/${macn[$i]}.png"; done
    mkdir -p "$base/header"
    still "AppStore-Header$sfx" "$base/header/header-3840x1646.png"
    still "AppStore-Search$sfx" "$base/header/search-results-1920x1280.png"
    find "$base" -name '*.png' -exec sh -c 'ffmpeg -v error -y -i "$1" -pix_fmt rgb24 "$1.tmp.png" && mv "$1.tmp.png" "$1"' _ {} \;
    npx remotion render remotion/index.ts "AppStore-Preview$sfx" "$base/preview/app-preview-886x1920.mp4" --codec=h264 --crf=16 --log=error
    ffmpeg -v error -y -i "$base/preview/app-preview-886x1920.mp4" -c:v copy -af loudnorm=I=-16:TP=-1:LRA=11 -c:a aac -b:a 256k -ar 48000 -ac 2 "$base/preview/tmp.mp4" && mv "$base/preview/tmp.mp4" "$base/preview/app-preview-886x1920.mp4"
  done
  for L in id en; do
    base=$OUT/app-store; sfx=""; [[ $L == en ]] && base=$OUT/en/app-store && sfx="-en"
    npx remotion render remotion/index.ts "AppStore-MacPreview$sfx" "$base/preview/mac-preview-1920x1080.mp4" --codec=h264 --crf=16 --log=error
    ffmpeg -v error -y -i "$base/preview/mac-preview-1920x1080.mp4" -c:v copy -af loudnorm=I=-16:TP=-1:LRA=11 -c:a aac -b:a 256k -ar 48000 -ac 2 "$base/preview/tmp.mp4" && mv "$base/preview/tmp.mp4" "$base/preview/mac-preview-1920x1080.mp4"
  done
fi
echo "Selesai: $OUT"
