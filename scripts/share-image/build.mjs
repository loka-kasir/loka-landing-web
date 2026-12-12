// Membuat gambar pratinjau link (Open Graph, 1200×630) untuk tiap bahasa:
// public/images/share/loka-kasir-<locale>-v2.jpg
//
//   node scripts/share-image/build.mjs
//
// Butuh Google Chrome (headless) dan internet (font dari Google Fonts).
// Ganti VERSION + URL di src/data/siteDetails.ts saat gambar berubah, supaya
// WhatsApp/Facebook mengambil gambar baru, bukan salinan lama di cache mereka.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { FaApple, FaGooglePlay, FaWindows } from 'react-icons/fa';

const VERSION = 'v2';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const icon = (C, size) => renderToStaticMarkup(createElement(C, { size }));
const logoIcon = readFileSync(join(root, 'public/images/site/logo.svg'), 'utf8')
  .replace(/<\?xml[^>]*>/, '')
  .replace(/viewBox="[^"]*"/, 'viewBox="0 0 156 156"')
  .replace('<svg', '<svg width="54" height="54"');

const copy = {
  id: { h1: 'Kasir, stok,', h2: 'dan laporan.', sub: 'Untuk toko, kafe, dan restoran.', cta: 'Coba gratis 14 hari', avail: 'Tersedia di', get: 'Download di', win: 'Download untuk' },
  en: { h1: 'Sales, stock,', h2: 'and reports.', sub: 'For shops, cafés, and restaurants.', cta: 'Try free for 14 days', avail: 'Available on', get: 'Get it on', win: 'Download for' },
  ms: { h1: 'Jualan, stok,', h2: 'dan laporan.', sub: 'Untuk kedai, kafe, dan restoran.', cta: 'Cuba percuma 14 hari', avail: 'Tersedia di', get: 'Dapatkan di', win: 'Muat turun untuk' },
  ja: { h1: '会計・在庫・', h2: '売上をひとつに。', sub: 'お店・カフェ・飲食店向けのPOSレジ。', cta: '14日間無料で試す', avail: '対応OS', get: 'ダウンロード', win: 'ダウンロード' },
};

const html = (locale, t) => {
  const badge = (svg, small, big) => `
    <div class="badge"><span class="ic">${svg}</span><span class="tx"><small>${small}</small><b>${big}</b></span></div>`;
  return `<!DOCTYPE html><html lang="${locale}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Noto+Sans+JP:wght@500;700;900&display=block" rel="stylesheet">
<style>
  *{box-sizing:border-box;margin:0}
  body{width:1200px;height:630px;overflow:hidden;font-family:'Plus Jakarta Sans','Noto Sans JP',sans-serif;color:#101828;
    background:radial-gradient(circle at 15% 20%,#fff 0,#f4f7fb 60%);position:relative}
  .blob{position:absolute;right:-260px;top:-120px;width:900px;height:640px;border-radius:50%;background:linear-gradient(135deg,#1f6bff,#0b4fe0)}
  .brand{position:absolute;left:62px;top:62px;display:flex;align-items:center;gap:14px;font-weight:800;font-size:31px;letter-spacing:-.5px}
  h1{position:absolute;left:60px;top:148px;font-size:${locale === 'ja' ? 68 : 84}px;line-height:1.04;font-weight:800;letter-spacing:${locale === 'ja' ? '0' : '-3.5px'}}
  h1 span{color:#1463ff;display:block}
  .sub{position:absolute;left:62px;top:${locale === 'ja' ? 330 : 328}px;font-size:26px;font-weight:500;color:#475467}
  .cta{position:absolute;left:62px;top:394px;background:#ffcb3d;border-radius:999px;padding:15px 26px;font-size:21px;font-weight:800;display:flex;gap:14px;align-items:center}
  .shot{position:absolute;right:60px;top:48px;width:522px;height:420px;background:#fff;border-radius:30px;display:flex;align-items:center;justify-content:center;box-shadow:0 20px 50px -20px rgba(16,24,40,.3)}
  .shot img{width:400px}
  .row{position:absolute;left:60px;right:60px;bottom:44px;display:flex;align-items:center;gap:20px}
  .avail{font-size:19px;font-weight:700;color:#475467;width:150px;line-height:1.2}
  .badge{flex:1;height:84px;background:#0b0f19;color:#fff;border-radius:18px;display:flex;align-items:center;gap:16px;padding:0 24px}
  .ic{display:flex;width:40px;justify-content:center}
  .tx{display:flex;flex-direction:column;line-height:1.1}
  .tx small{font-size:15px;font-weight:600;opacity:.8}
  .tx b{font-size:28px;font-weight:700;letter-spacing:-.3px}
</style></head><body>
  <div class="blob"></div>
  <div class="brand">${logoIcon}Loka Kasir</div>
  <h1>${t.h1}<span>${t.h2}</span></h1>
  <div class="sub">${t.sub}</div>
  <div class="cta">${t.cta} <span>→</span></div>
  <div class="shot"><img src="${join(root, 'public/images/site/hero-perangkat.webp')}"></div>
  <div class="row">
    <div class="avail">${t.avail}</div>
    ${badge(icon(FaGooglePlay, 34), t.get, 'Google Play')}
    ${badge(icon(FaApple, 40), t.get, 'App Store')}
    ${badge(icon(FaWindows, 34), t.win, 'Windows')}
  </div>
</body></html>`;
};

const work = mkdtempSync(join(tmpdir(), 'loka-share-'));
for (const [locale, t] of Object.entries(copy)) {
  const page = join(work, `${locale}.html`);
  const png = join(work, `${locale}.png`);
  writeFileSync(page, html(locale, t));
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', '--window-size=1200,630', '--virtual-time-budget=8000', `--screenshot=${png}`, `file://${page}`], { stdio: 'ignore' });
  const out = join(root, `public/images/share/loka-kasir-${locale}-${VERSION}.jpg`);
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '88', png, '--out', out], { stdio: 'ignore' });
  console.log('✓', out);
}
