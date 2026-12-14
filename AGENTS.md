<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Tanya Loka AI

- Widget `src/components/site/SupportChat.tsx` (juga di-embed Web Admin lewat `/tanya-loka/embed`) mengirim pertanyaan ke `POST /api/tanya-loka`, ditangani `worker.ts` → `src/lib/tanyaLoka/server.ts` (DeepSeek `deepseek-chat`, streaming teks). Bahan jawaban: `src/lib/tanyaLoka/knowledge.ts` (Panduan, FAQ id, harga) — jangan masukkan kode/detail internal.
- Status selain 200 → widget jatuh ke bot kata kunci lama (`npm run chat:check`; 11 kasus memang sudah gagal sebelum AI ditambahkan).
- Secret: `npx wrangler secret put DEEPSEEK_API_KEY`; lokal isi `.dev.vars`. Rate limit binding `TANYA_LOKA_LIMIT` (10/menit/IP) di `wrangler.jsonc`.
- Uji worker hasil build: `npm run build:vinext` lalu `npx wrangler dev --config dist/server/wrangler.json --local --local-upstream localhost:8799 --port 8799` (tanpa `--local-upstream` semua request jadi 307 karena host ditulis ulang ke `lokakasir.id`).
