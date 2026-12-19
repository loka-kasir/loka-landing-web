import { faqsId } from '@/data/faq/id';
import { featureGuideGroups } from '@/data/site/featureGuides';
import { getHargaCopy } from '@/data/site/harga';
import { PANDUAN_PDF, SERVICE_HOURS, SUPPORT_EMAIL, WHATSAPP_DISPLAY } from '@/data/site/links';
import { getGuides } from '@/data/site/panduan';
import { siteDetails } from '@/data/siteDetails';
import { fetchPrices, formatPrice } from '@/lib/pricing';

/**
 * Bahan jawaban Tanya Loka AI.
 *
 * Hanya konten yang memang sudah tampil untuk publik di situs ini: Buku
 * Panduan, panduan fitur, FAQ, dan halaman harga. Kode sumber, struktur database, dan detail
 * internal sengaja tidak ikut — model yang bisa diajak ngobrol siapa saja bisa
 * dipancing membocorkan apa pun yang ada di promptnya.
 *
 * Teksnya statis dan selalu di awal prompt, jadi cache konteks DeepSeek
 * membuat bagian besar ini murah setelah permintaan pertama.
 */

const site = siteDetails.siteUrl;

function guidesText() {
  return getGuides('id').map((guide) => [
    `### ${guide.title} (${guide.group})`,
    `Tautan: ${site}/panduan/${guide.slug}`,
    guide.desc,
    guide.intro,
    ...(guide.steps ?? []).map((step, i) => `${i + 1}. ${step.title}: ${step.body}`),
    guide.tip && `Tips: ${guide.tip}`,
  ].filter(Boolean).join('\n')).join('\n\n');
}

function featureGuidesText() {
  return featureGuideGroups.map(({ group, guides }) => [
    `## ${group}`,
    ...guides.map((guide) => [`### ${guide.title}`, ...guide.steps.map((step, i) => `${i + 1}. ${step}`)].join('\n')),
  ].join('\n\n')).join('\n\n');
}

function faqText() {
  return faqsId.map((faq) => `### ${faq.question} [${faq.category ?? 'Umum'}]\n${faq.answer.trim()}`).join('\n\n');
}

function pricingText() {
  const harga = getHargaCopy('id');
  const rows = harga.groups.flatMap((group) => group.rows.map((row) => {
    const value = (v: boolean | string) => (v === true ? 'ya' : v === false ? 'tidak' : v);
    return `- ${group.title} / ${row.label}: Trial ${value(row.trial)}, Pro ${value(row.pro)}`;
  }));
  return [
    harga.metaDescription,
    harga.trial.title, ...harga.trial.items.map((item) => `- ${item}`),
    harga.costs.title, ...harga.costs.items.map((item) => `- ${item}`),
    'Perbandingan Trial dan Pro:', ...rows,
    `${harga.referral.title}. ${harga.referral.desc}`,
    ...harga.referral.rows.map((row) => `- ${row.plan}: teman hemat ${row.friend}, pengajak dapat ${row.you}`),
    harga.referral.note,
  ].join('\n');
}

const staticKnowledge = `
# Tentang Loka Kasir
Loka Kasir adalah aplikasi kasir (POS) untuk UMKM: kafe, resto, warung, toko ritel, jasa (laundry, salon, bengkel), rental (PS, biliar, lapangan), dan gym.
- App Kasir: Android (Google Play / file APK untuk mesin POS), iPhone & iPad (App Store), Windows (Microsoft Store, resmi dan diperbarui otomatis). Bisa transaksi saat offline lalu tersinkron otomatis.
- Web Admin: ${siteDetails.dashboardUrl} di browser, untuk pemilik: laporan, produk, stok, karyawan, pengaturan. Daftar akun baru: ${siteDetails.dashboardUrl}/register.
- Satu akun dipakai di semua perangkat. Kasir masuk memakai PIN 4 digit setelah perangkat terdaftar sebagai terminal.
- Halaman situs: harga ${site}/harga, unduh ${site}/download, panduan ${site}/panduan, FAQ ${site}/faq, Buku Panduan PDF ${site}${PANDUAN_PDF}.
- Kontak resmi (berikan HANYA bila pengguna memintanya sendiri): email ${SUPPORT_EMAIL}, WhatsApp ${WHATSAPP_DISPLAY}, ${SERVICE_HOURS}.

# Harga & langganan
${pricingText()}

# Buku Panduan
${guidesText()}

# Panduan fitur (dari "Yang baru" di aplikasi)
${featureGuidesText()}

# FAQ
${faqText()}
`.trim();

let livePrice: { text: string; at: number } | undefined;

/** Harga Pro terbaru dari API yang sama dengan halaman harga, disimpan 1 jam per isolate. */
export async function currentPriceText(): Promise<string> {
  if (livePrice && Date.now() - livePrice.at < 3_600_000) return livePrice.text;
  const list = await Promise.race([fetchPrices('ID'), new Promise<null>((resolve) => setTimeout(resolve, 1500, null))]);
  const lines = (list ?? []).map((price) => `- ${price.plan}: ${formatPrice(price.charge_amount, 'IDR', 'ID')}`);
  if (!lines.length) return livePrice?.text ?? '';
  livePrice = { text: `Harga langganan saat ini (sumber: API harga, sudah termasuk PPN):\n${lines.join('\n')}`, at: Date.now() };
  return livePrice.text;
}

export const knowledge = staticKnowledge;
