import { pick, type Locale } from './localized';

export const siteDetails = {
  siteName: 'Loka Kasir',
  // Domain apex mengarah ke www. Seluruh canonical, hreflang,
  // sitemap, OpenGraph, dan structured data harus menunjuk langsung ke host
  // final agar sinyal ranking tidak melewati redirect.
  siteUrl: 'https://www.lokakasir.id',
  dashboardUrl: 'https://app.lokakasir.id',
  metadata: {
    title: 'Aplikasi Kasir UMKM, Toko & Restoran | Loka Kasir',
    description:
      'Loka Kasir adalah aplikasi kasir (POS) modern untuk warung, toko, dan UMKM. Kelola stok, transaksi, shift, dan laporan bisnis Anda dengan mudah dan profesional.',
  },
  language: 'id',
  locale: 'id-ID',
  siteLogo: '/images/logo.png', // ✅ Perbaikan: tanda kutip ditutup
  // ID GA4 (G-XXXX). Diisi lewat env var NEXT_PUBLIC_GA_ID — biarkan kosong jika belum ada.
  googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID || '',
  // ID Meta Pixel (angka). Diisi lewat env var NEXT_PUBLIC_META_PIXEL_ID — kosong berarti Pixel tidak dimuat.
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || '',
  sitemapUrl: 'https://www.lokakasir.id/sitemap.xml',
  robotsUrl: 'https://www.lokakasir.id/robots.txt',
  social: {
    instagramPage: 'https://instagram.com/lokakasir.id',
    youtubePage: 'https://www.youtube.com/channel/UCR_-58j_zdN6Nh4-HoxkxWA',
  },
};

/**
 * Judul & deskripsi hasil pencarian, per pasar.
 *
 * Bukan terjemahan judul Indonesia: yang diketik orang di kotak pencarian
 * berbeda di tiap pasar. "Kasir digital UMKM" tidak dicari siapa pun di Jepang;
 * yang dicari di sana adalah POSレジアプリ untuk 個人店 (toko perorangan). Judul
 * yang menang di satu pasar dan judul yang menang di pasar lain jarang berupa
 * kalimat yang sama.
 */
const metadataByLocale: Record<Locale, { title: string; description: string }> = {
  id: {
    title: 'Aplikasi Kasir UMKM, Toko & Restoran | Loka Kasir',
    description:
      'Loka Kasir adalah aplikasi kasir (POS) modern untuk warung, toko, dan UMKM. Kelola stok, transaksi, shift, dan laporan bisnis Anda dengan mudah dan profesional.',
  },
  en: {
    title: 'Loka Kasir — POS App for Small Shops, Cafés & Restaurants',
    description:
      'A complete point-of-sale app for small businesses. Ring up sales, track stock, manage shifts and staff, and read your numbers from anywhere. Free for 14 days.',
  },
  ms: {
    title: 'Loka Kasir — Aplikasi POS untuk Kedai, Kafe & Restoran',
    description:
      'Aplikasi mesin daftar tunai (POS) lengkap untuk perniagaan kecil. Urus jualan, stok, syif, dan pekerja, serta baca laporan dari mana-mana. Percuma 14 hari.',
  },
  ja: {
    title: 'Loka Kasir — 個人店・カフェ・飲食店のためのPOSレジアプリ',
    description:
      'スマホやタブレットがそのままレジになるPOSアプリ。会計・在庫・シフト・スタッフ管理から売上レポートまで、これひとつで。初回14日間無料です。',
  },
};

export const getSiteMetadata = (locale: Locale) => pick(metadataByLocale, locale);

const homeShareByLocale = {
  id: {
    title: 'Loka Kasir | Kasir, Stok & Laporan Usaha',
    description: 'Aplikasi kasir untuk toko, kafe, dan restoran. Catat transaksi meski offline, pantau stok, dan cek laporan. Coba gratis 14 hari.',
    alt: 'Perangkat dengan aplikasi Loka Kasir dan kartu fitur transaksi offline, kelola stok, serta laporan penjualan.',
  },
  en: {
    title: 'Loka Kasir | Sales, Stock & Reports',
    description: 'A POS app for shops, cafés, and restaurants. Ring up sales offline, track stock, and review your sales. Try it free for 14 days.',
    alt: 'Devices running Loka Kasir alongside feature cards for offline sales, stock tracking, and sales reports.',
  },
  ms: {
    title: 'Loka Kasir | Jualan, Stok & Laporan',
    description: 'Aplikasi POS untuk kedai, kafe dan restoran. Rekod jualan luar talian, urus stok dan semak laporan. Cuba percuma 14 hari.',
    alt: 'Peranti dengan aplikasi Loka Kasir serta kad ciri jualan luar talian, pengurusan stok dan laporan jualan.',
  },
  ja: {
    title: 'Loka Kasir | 会計・在庫・売上をひとつに',
    description: 'お店・カフェ・飲食店向けのPOSレジ。オフライン会計、在庫管理、売上レポートをひとつのアプリで。14日間無料で試せます。',
    alt: 'Loka Kasirの画面を表示した端末と、オフライン会計・在庫管理・売上レポートの機能カード。',
  },
} satisfies Record<Locale, { title: string; description: string; alt: string }>;

export function getHomeShareMetadata(locale: Locale) {
  const { title, description, alt } = homeShareByLocale[locale];
  return {
    title,
    description,
    image: {
      url: new URL(`/images/share/loka-kasir-${locale}-v2.jpg`, siteDetails.siteUrl),
      width: 1200,
      height: 630,
      alt,
    },
  };
}
