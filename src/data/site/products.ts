import { ACCOUNTING_APP_URL } from '@/data/site/accounting';

/**
 * Saklar produk lain (HRIS, Billing, Accounting). `false` = disembunyikan dari
 * landing: banner beranda, menu & bagian "Produk lain", kolom footer, halaman
 * /accounting (404) dan entri sitemap-nya. Ubah ke `true` untuk menampilkan lagi.
 */
export const COMPANION_PRODUCTS_LIVE = false;

export const companionProducts = [
  {
    key: 'hris',
    name: 'LokaKasir HRIS',
    shortName: 'HRIS',
    use: 'Absensi & gaji',
    url: 'https://hris.lokakasir.id/',
  },
  {
    key: 'billing',
    name: 'LokaKasir Billing',
    shortName: 'Billing',
    use: 'Rental PS & PC',
    url: 'https://billing.lokakasir.id/',
  },
  {
    key: 'accounting',
    name: 'Loka Kasir Accounting',
    shortName: 'Accounting',
    use: 'Pembukuan',
    url: ACCOUNTING_APP_URL,
  },
] as const;
