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
