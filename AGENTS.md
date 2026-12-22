<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Tanya Loka AI

- Live chat AI hanya untuk pengguna yang login: aplikasi (Flutter) dan Web Admin (`loka-kasir-web` `TanyaLokaChat`) memanggil `POST /tanya-loka` di `loka-kasir-service` (DeepSeek + alat baca angka toko dengan token pengguna, 30 pertanyaan/jam per usaha).
- Situs publik (`src/components/site/SupportChat.tsx`) tetap bot kata kunci + kartu ajakan Daftar/Masuk (`liveChat` di `src/data/site/supportChat.ts`). Regresi bot: `npm run chat:check` (11 kasus memang sudah gagal sebelum AI ditambahkan).
- Situs ini hanya menyajikan bahannya: `GET /api/tanya-loka/knowledge` (`worker.ts` → `src/lib/tanyaLoka/server.ts`, isi dari `knowledge.ts`: Panduan, FAQ id, harga). Jangan masukkan kode/detail internal — model bisa dipancing membocorkan isi prompt.
- Uji worker hasil build: `npm run build:vinext` lalu `npx wrangler dev --config dist/server/wrangler.json --local --local-upstream localhost:8799 --port 8799` (tanpa `--local-upstream` semua request jadi 307 karena host ditulis ulang ke `lokakasir.id`).

## Aset listing toko (Play Store & App Store)

- Komposisi di `remotion/store/` (StoreKit = latar, bingkai HP/tablet, callout; StoreShots = gambar diam; StorePromo = video). Render semua: `./scripts/store-listing/render.sh [stills|videos]` → `../loka-kasir-app/store-assets/listing-v2/`.
- Bahan di `remotion/public/store/`: `hp/` (1080×2400) & `tab/` (2560×1600) tangkapan emulator `Kasir_HP` / `Kasir_Tablet`, `rec/` rekaman `adb shell screenrecord` (dikonversi 30 fps CFR), `foto/` foto produk CC0 (lihat `credits.json`).
- Data demo "Kedai Senja": di `loka-kasir-service`, `git apply ../loka-landing-web/scripts/store-listing/seed-promo.patch`, `go run ./cmd/seed-demo -password admin123 -only kuliner`, lalu kembalikan patch (`git apply -R`). Foto produk ikut terpasang otomatis dari seeder (Cloudinary `master-catalog/demo/`, butuh `CLD_*` di `.env`). Bisnis ini ada di akun demo gabungan `demo@lokakasir.id`.
- Status bar rapi saat menangkap: `adb shell settings put global sysui_demo_allowed 1` lalu broadcast `com.android.systemui.demo` (`clock -e hhmm 0941`, `network -e mobile hide`, `notifications -e visible false`).
- Waktu ketukan di video = waktu log `input tap` + ~1,2 dtk (jeda mulai screenrecord); cocokkan dengan `ffmpeg -vf "select='gt(scene,0.002)',showinfo"`.
- Audio video promo: narasi `CONCEPT=storepromo VOICE_ID=0y2lh9AdQANoJIRtEsRp python3 remotion/make-voice-elevenlabs.py` (teks di `remotion/narasi-store-promo.json`, satu kalimat per adegan; panjang adegan mengikuti `meta.json`), efek suara `python3 remotion/make-sfx-elevenlabs.py` → `remotion/public/audio/sfx/` (puncak dinormalkan ke −1 dB).
- App Store: layar dari iOS Simulator (build `flutter build ios --simulator --debug --flavor development -t lib/main_development.dart`, ketuk lewat `idb ui tap` dari `pip install fb-idb` + `/opt/homebrew/bin/idb_companion`; tangkap `xcrun simctl io <udid> screenshot|recordVideo`). Simulator iPad "Hening iPad 13" berorientasi landscape-left tanpa Simulator.app: ketuk di koordinat portrait (`x' = 1032 - y`, `y' = x`) dan putar screenshot 90°. Folder: `public/store/ip|ipad|iprec[-en]/`, komposisi `AppStore-*` memakai `DevCtx` = 'ios'. Render: `./scripts/store-listing/render.sh appstore`.

## Gerakan di beranda

- Hanya tiga tempat yang bergerak, dan semuanya menjelaskan produk: `HeroKasir` (transaksi contoh), `ClosingSlip` (hitungan selisih kas), `SehariDiToko` (layar HP mengikuti langkah). Efek hias (reveal, parallax, 3D, count-up) sengaja dihapus November 2026; jangan dikembalikan.
- GSAP lewat `src/lib/motion.ts` (dimuat setelah halaman selesai; dilewati saat `prefers-reduced-motion` atau hemat data). HTML awal selalu berisi keadaan akhir yang utuh.
- Layar `public/images/site/sehari/` dan `public/videos/dapur.mp4` berasal dari `remotion/public/store/hp|rec` dengan status bar dipotong (128 px dari 2400); jamnya digambar di halaman. Kalau gambarnya diganti, ukur ulang `mark` di `src/data/site/home.ts`.
- Setelah `build:vinext`, nyalakan ulang wrangler dengan `--persist-to <folder baru>`; cache lama menyajikan HTML build sebelumnya.
