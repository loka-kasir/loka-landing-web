import { pick, type Locale } from '@/data/localized';

export function getProBusinessesCopy(locale: Locale, count: number) {
  const copy = pick({
    id: {
      label: 'usaha berlangganan Loka Kasir Pro',
      more: 'Lihat semua usaha',
      less: 'Tampilkan lebih sedikit',
    },
    en: {
      label: `${count === 1 ? 'business uses' : 'businesses use'} Loka Kasir Pro`,
      more: 'View all businesses',
      less: 'Show fewer businesses',
    },
    ms: {
      label: 'perniagaan melanggan Loka Kasir Pro',
      more: 'Lihat semua perniagaan',
      less: 'Tunjukkan lebih sedikit',
    },
    ja: {
      label: '社がLoka Kasir Proを利用しています',
      more: 'すべてのお店を見る',
      less: '表示を減らす',
    },
  }, locale);
  const number = count.toLocaleString(locale);
  return { ...copy, number, title: `${number}${locale === 'ja' ? '' : ' '}${copy.label}` };
}
