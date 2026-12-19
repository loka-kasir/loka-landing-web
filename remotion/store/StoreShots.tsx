import type { ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';
import { Car, ChefHat, CloudOff, Coffee, Dumbbell, Flame, Gamepad2, Printer, QrCode, RefreshCw, Scissors, ShieldCheck, Store, TrendingUp, Trophy, WashingMachine, Wallet } from 'lucide-react';

import { AppIcon, Callout, Chip, DevCtx, LangCtx, Laptop, laptopH, useDev, LuxBg, MenuCard, P, Phone, phoneH, rp, Screen, Tablet, tabletH, TAB_W, Title, useLang, useTr, Wordmark, type Lang } from './StoreKit';

/**
 * Gambar diam listing toko: HP (Play 1080×1920, iPhone 6.3" 1206×2622),
 * tablet (Play 1920×1080, iPad 13" 2752×2064, Mac 2880×1800), dan feature
 * graphic Play 1024×500. Gambar HP 1 & 2 adalah satu panorama yang menyambung
 * di carousel Play.
 *
 * Render: `npm run store:render` (lihat scripts/render-store.sh).
 */

export type ShotProps = { n: number; ios?: boolean; lang?: Lang };

/** Layar HP: tangkapan asli (Android untuk Play, iOS Simulator untuk App Store). */
function HpScreen({ src }: { src: string; ios?: boolean; dark?: boolean }) {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Screen src={`hp/${src}.png`} />
    </div>
  );
}

function TabScreen({ src }: { src: string }) {
  return <Screen src={`tab/${src}.png`} />;
}

const ic = (Icon: typeof Coffee, s: number) => <Icon size={s} strokeWidth={2.4} />;

// ---------------------------------------------------------------------
// HP — kanvas normal 1080 × Hn (Hn = 1920 untuk Play, lebih tinggi untuk iPhone)
// ---------------------------------------------------------------------

/** Panorama gambar 1 & 2: satu kanvas 2160 lebar, tiap gambar menampilkan separuhnya. */
function Panorama({ Hn, ios }: { Hn: number; ios?: boolean }) {
  const ex = Hn - 1920;
  const ty = 130 + ex * 0.3;
  const pw = 660 + ex * 0.25;
  const tr = useTr();
  const lang = useLang();
  const en = lang === 'en';
  return (
    <LuxBg w={2160} h={Hn} glow={[0.5, 0.78]}>
      <svg width={2160} height={Hn} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="rib" x1="0" x2="1">
            <stop offset="0" stopColor="#ffc93c" stopOpacity="0" />
            <stop offset="0.35" stopColor="#ffe28a" stopOpacity="0.9" />
            <stop offset="0.7" stopColor="#ffffff" stopOpacity="0.7" />
            <stop offset="1" stopColor="#7cc4ff" stopOpacity="0" />
          </linearGradient>
          <filter id="ribBlur"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>
        <path d={`M -100 ${Hn * 0.86} C 600 ${Hn * 0.62}, 1300 ${Hn * 0.98}, 2300 ${Hn * 0.5}`} stroke="url(#rib)" strokeWidth={26} fill="none" filter="url(#ribBlur)" opacity={0.75} />
        <path d={`M -100 ${Hn * 0.86} C 600 ${Hn * 0.62}, 1300 ${Hn * 0.98}, 2300 ${Hn * 0.5}`} stroke="url(#rib)" strokeWidth={5} fill="none" />
      </svg>

      <AppIcon size={112} style={{ left: 484, top: ty }} />
      <Title kicker={tr('Aplikasi Kasir UMKM', 'POS App for Small Business')} a={tr('Kasir Lengkap,', 'Full-Featured POS,')} b={tr('Cukup dari HP', 'Right on Your Phone')} sub={tr('Jualan, stok, dapur, dan laporan dalam satu aplikasi', 'Sales, stock, kitchen, and reports in one app')} size={104} style={{ left: 0, width: 1080, top: ty + 150 }} subWidth={860} />
      <Phone w={pw} rot={{ y: -14, x: 5, z: -3 }} style={{ left: 250, top: ty + 720 }}>
        <HpScreen src="kasir-cart" ios={ios} />
      </Phone>
      <MenuCard photo="es-kopi-susu-gula-aren" name="Es Kopi Susu Gula Aren" price={rp(lang, 22000)} badge={1} w={250} rot={-9} style={{ left: 40, top: ty + 860 }} />
      <MenuCard photo="cappuccino" name="Cappuccino" price={rp(lang, 26000)} badge={2} w={232} rot={8} style={{ left: 806, top: ty + 1010 }} />
      <Callout src="hp/kasir-cart.png" box={en ? [30, 1960, 1050, 2160] : [30, 1950, 1050, 2110]} iosBox={[30, 2090, 1176, 2270]} w={780} rot={-2} radius={0.06} style={{ left: 150, top: ty + 1520 }} />

      <MenuCard photo="nasi-goreng-spesial" name="Nasi Goreng Spesial" price={rp(lang, 28000)} badge={1} w={270} rot={-4} style={{ left: 945, top: ty + 1240 }} />

      <Title kicker={tr('Bayar Sekali Tap', 'One-Tap Checkout')} a={tr('Tunai, QRIS,', 'Cash, QRIS,')} b={tr('Struk Langsung Jadi', 'Instant Receipts')} sub={tr('Cetak ke printer Bluetooth atau kirim lewat WhatsApp', 'Print to a Bluetooth printer or send via WhatsApp')} size={104} style={{ left: 1080, width: 1080, top: ty + 150 }} subWidth={860} />
      <Phone w={pw - 40} rot={{ y: 14, x: 5, z: 3 }} style={{ left: 1080 + 400, top: ty + 760 }}>
        <HpScreen src="sukses" ios={ios} dark />
      </Phone>
      <Callout src="tab/struk.png" box={[1500, 230, 2500, 1560]} iosBox={[1730, 220, 2700, 1560]} srcW={TAB_W} w={400} rot={-7} radius={0.02} style={{ left: 1080 + 90, top: ty + 900 }} />
      <Chip icon={ic(Wallet, 30)} text={tr('Tunai', 'Cash')} size={36} tone="white" style={{ left: 1080 + 700, top: ty + 640 }} />
      <Chip icon={ic(QrCode, 30)} text="QRIS" size={36} tone="accent" style={{ left: 1080 + 760, top: ty + 760 + 0 }} />
      <Chip icon={ic(Printer, 30)} text={tr('Struk Bluetooth', 'Bluetooth receipts')} size={34} style={{ left: 1080 + 150, top: ty + 1560 }} />
    </LuxBg>
  );
}

function HpFrame({ Hn, children, glow = [0.55, 0.75] }: { Hn: number; children: ReactNode; glow?: [number, number] }) {
  return (
    <LuxBg w={1080} h={Hn} glow={glow}>
      {children}
    </LuxBg>
  );
}

function HpShot({ n, Hn, ios }: { n: number; Hn: number; ios?: boolean }) {
  const ex = Hn - 1920;
  const ty = 130 + ex * 0.3;
  const T = (p: { kicker: string; a: string; b: string; sub: string }) => <Title {...p} size={100} style={{ left: 0, width: 1080, top: ty }} subWidth={880} />;
  const pw = 650 + ex * 0.25;
  const tr = useTr();
  const en = useLang() === 'en';
  switch (n) {
    case 3:
      return (
        <HpFrame Hn={Hn}>
          {T({ kicker: tr('Meja & Dapur', 'Tables & Kitchen'), a: tr('Dari Meja ke Dapur,', 'From Table to Kitchen,'), b: tr('Tanpa Teriak', 'No Shouting'), sub: tr('Pesanan langsung muncul di layar dapur, status masak terpantau dari kasir', 'Orders appear on the kitchen screen; track cooking status from the register') })}
          <Phone w={pw} rot={{ y: -12, x: 5, z: -2 }} style={{ left: 330, top: ty + 600 }}>
            <HpScreen src="kds-masak" ios={ios} />
          </Phone>
          <Callout src="hp/kds-masak.png" box={en ? [30, 1420, 1050, 2120] : [30, 560, 1050, 1060]} iosBox={[30, 640, 1176, 1440]} w={600} rot={-3} style={{ left: 40, top: ty + 1050 }} />
          <Chip icon={ic(ChefHat, 30)} text={tr('Masuk → Dimasak → Siap', 'Incoming → Cooking → Ready')} size={34} tone="accent" style={{ left: 60, top: ty + 860 }} />
          <Chip icon={ic(QrCode, 30)} text={tr('Tamu pesan via QR meja', 'Guests order via table QR')} size={32} style={{ left: 60, top: ty + 1700 }} />
        </HpFrame>
      );
    case 4:
      return (
        <HpFrame Hn={Hn}>
          {T({ kicker: tr('Pantau Usaha', 'Track Your Business'), a: tr('Omzet Hari Ini,', "Today's Revenue,"), b: tr('Langsung Kelihatan', 'At a Glance'), sub: tr('Pendapatan, laba, dan transaksi ter-update setiap ada penjualan', 'Revenue, profit, and transactions update with every sale') })}
          <Phone w={pw} rot={{ y: -12, x: 5, z: -2 }} style={{ left: 350, top: ty + 600 }}>
            <HpScreen src="beranda2" ios={ios} />
          </Phone>
          <Callout src="hp/beranda2.png" box={en ? [30, 580, 1050, 830] : [30, 400, 1050, 680]} iosBox={[30, 700, 1176, 960]} w={730} rot={-3} style={{ left: 40, top: ty + 960 }} />
          <Callout src="hp/beranda2.png" box={en ? [30, 850, 1050, 1100] : [30, 680, 1050, 940]} iosBox={[30, 990, 1176, 1250]} w={600} rot={2} style={{ left: 110, top: ty + 1290 }} />
          <Chip icon={ic(TrendingUp, 30)} text={tr('Laba kotor otomatis', 'Automatic gross profit')} size={34} tone="accent" style={{ left: 80, top: ty + 1620 }} />
        </HpFrame>
      );
    case 5:
      return (
        <HpFrame Hn={Hn} glow={[0.5, 0.8]}>
          {T({ kicker: tr('Laporan', 'Reports'), a: tr('Tahu Menu Terlaris', 'Know Your Best Sellers'), b: tr('& Jam Paling Ramai', '& Busiest Hours'), sub: tr('Laporan penjualan dan jam ramai tersusun otomatis dari setiap nota', 'Sales and peak-hour reports built automatically from every receipt') })}
          <Phone w={pw - 90} rot={{ y: 12, x: 5, z: -3 }} style={{ left: 50, top: ty + 640 }}>
            <HpScreen src="lap-penjualan2" ios={ios} />
          </Phone>
          <Phone w={pw - 90} rot={{ y: -12, x: 5, z: 3 }} style={{ left: 480, top: ty + 760 }}>
            <HpScreen src="jamramai" ios={ios} />
          </Phone>
          <Callout src="hp/jamramai.png" box={en ? [40, 900, 1040, 1180] : [40, 880, 1040, 1200]} iosBox={[30, 1120, 1176, 1300]} w={560} rot={2} style={{ left: 470, top: ty + 1480 }} />
          <Chip icon={ic(Flame, 30)} text={tr('Menu terlaris', 'Best sellers')} size={34} tone="accent" style={{ left: 70, top: ty + 1560 }} />
        </HpFrame>
      );
    case 6:
      return (
        <HpFrame Hn={Hn}>
          {T({ kicker: tr('Rapor Toko', 'Store Report Card'), a: tr('Nilai Toko Mingguan,', 'Weekly Store Score,'), b: tr('Lengkap dengan Saran', 'With Clear Advice'), sub: tr('Penjualan, untung, menu, pelanggan, dan kebocoran dinilai otomatis', 'Sales, profit, menu, customers, and cash leaks scored automatically') })}
          <Phone w={pw} rot={{ y: -12, x: 5, z: -2 }} style={{ left: 340, top: ty + 600 }}>
            <HpScreen src="rapor" ios={ios} />
          </Phone>
          <Callout src="hp/rapor.png" box={en ? [40, 440, 1040, 970] : [40, 430, 1040, 960]} iosBox={[30, 560, 1176, 1040]} w={680} rot={-3} style={{ left: 40, top: ty + 1000 }} />
          <Chip icon={ic(ShieldCheck, 30)} text={tr('Deteksi kebocoran kas', 'Cash leak detection')} size={34} tone="accent" style={{ left: 80, top: ty + 1520 }} />
        </HpFrame>
      );
    case 7: {
      const tw = 1060 + ex * 0.3;
      return (
        <HpFrame Hn={Hn} glow={[0.6, 0.72]}>
          {T({ kicker: tr('Multi Perangkat', 'Multi-Device'), a: tr('HP & Tablet,', 'Phone & Tablet,'), b: tr('Semua Tersinkron', 'Always in Sync'), sub: tr('Tetap bisa jualan saat internet putus — data terkirim otomatis begitu online', "Keep selling when the internet drops — data syncs automatically once you're back online") })}
          <Tablet w={tw} rot={{ y: -16, x: 6, z: -2 }} style={{ left: 150, top: ty + 720 }}>
            <TabScreen src="kasir-cart" />
          </Tablet>
          <Phone w={400 + ex * 0.1} rot={{ y: 14, x: 4, z: 3 }} style={{ left: 40, top: ty + 980 }}>
            <HpScreen src="kasir-cart" ios={ios} />
          </Phone>
          <Chip icon={ic(CloudOff, 30)} text={tr('Jalan saat offline', 'Works offline')} size={36} tone="accent" style={{ left: 520, top: ty + 1450 + ex * 0.2 }} />
          <Chip icon={ic(RefreshCw, 30)} text={tr('Sinkron otomatis', 'Auto sync')} size={36} style={{ left: 560, top: ty + 1570 + ex * 0.2 }} />
        </HpFrame>
      );
    }
    case 8: {
      const items: [typeof Coffee, string][] = [
        [Coffee, tr('Kafe & Resto', 'Cafés & Restaurants')],
        [Store, tr('Warung & Toko', 'Shops & Stalls')],
        [Scissors, tr('Salon & Jasa', 'Salons & Services')],
        [WashingMachine, 'Laundry'],
        [Gamepad2, tr('Rental PS', 'PlayStation Rental')],
        [Car, tr('Rental Mobil', 'Car Rental')],
        [Dumbbell, tr('Gym & Member', 'Gyms & Members')],
        [Trophy, tr('Sewa Lapangan', 'Court Rental')],
      ];
      return (
        <HpFrame Hn={Hn} glow={[0.7, 0.75]}>
          {T({ kicker: tr('Semua Jenis Usaha', 'Every Business Type'), a: tr('Satu Aplikasi,', 'One App,'), b: tr('Banyak Jenis Usaha', 'Many Businesses'), sub: tr('Fitur menyesuaikan usahamu: meja, antrean, sewa bertimer, sampai member', 'Features adapt to you: tables, queues, timed rentals, and memberships') })}
          <Phone w={pw - 20} rot={{ y: -14, x: 5, z: 2 }} style={{ left: 440, top: ty + 620 }}>
            <HpScreen src="menu" ios={ios} />
          </Phone>
          {items.map(([I, t], i) => (
            <Chip key={t} icon={ic(I, 30)} text={t} size={34} tone={i % 3 === 0 ? 'white' : i % 3 === 1 ? 'glass' : 'accent'} style={{ left: 50 + (i % 2) * 40, top: ty + 640 + i * (118 + ex * 0.08) }} />
          ))}
        </HpFrame>
      );
    }
    default:
      return null;
  }
}

export function PhoneShot({ n, ios, lang = 'id' }: ShotProps) {
  const W = ios ? 1206 : 1080;
  const H = ios ? 2622 : 1920;
  const k = W / 1080;
  const Hn = H / k;
  return (
    <LangCtx.Provider value={lang}>
    <DevCtx.Provider value={ios ? 'ios' : 'android'}>
    <AbsoluteFill style={{ background: P.night }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: Hn, transform: `scale(${k})`, transformOrigin: '0 0', overflow: 'hidden' }}>
        {n <= 2 ? (
          <div style={{ position: 'absolute', left: n === 1 ? 0 : -1080, top: 0, width: 2160, height: Hn }}>
            <Panorama Hn={Hn} ios={ios} />
          </div>
        ) : (
          <HpShot n={n} Hn={Hn} ios={ios} />
        )}
      </div>
    </AbsoluteFill>
    </DevCtx.Provider>
    </LangCtx.Provider>
  );
}

export const PHONE_SHOTS = [1, 2, 3, 4, 5, 6, 7, 8];

// ---------------------------------------------------------------------
// Tablet — kanvas normal 1920 × Hn (1080 Play, 1200 Mac, 1440 iPad)
// ---------------------------------------------------------------------

type TabSpec = { src: string; kicker: string; a: string; b: string; sub: string; extra?: (o: { x: number; y: number }) => ReactNode };

const tabShots = (tr: (id: string, en: string) => string, lang: Lang): TabSpec[] => [
  {
    src: 'kasir-cart',
    kicker: tr('Aplikasi Kasir UMKM', 'POS App for Small Business'),
    a: tr('Kasir Lengkap,', 'Full-Featured POS,'),
    b: tr('Lega di Tablet', 'Roomy on Tablet'),
    sub: tr('Pilih meja, pisah bill, tahan pesanan — semua dalam satu layar', 'Pick tables, split bills, hold orders — all on one screen'),
    extra: ({ x, y }) => (
      <>
        <MenuCard photo="es-kopi-susu-gula-aren" name="Es Kopi Susu Gula Aren" price={rp(lang, 22000)} badge={1} w={210} rot={-8} style={{ left: x - 40, top: y - 60 }} />
        <MenuCard photo="ayam-goreng-crispy" name="Ayam Goreng Crispy" price={rp(lang, 27000)} badge={1} w={190} rot={7} style={{ left: x + 170, top: y }} />
      </>
    ),
  },
  {
    src: 'dapur',
    kicker: tr('Meja & Dapur', 'Tables & Kitchen'),
    a: tr('Layar Dapur', 'Kitchen Display'),
    b: tr('Real-time', 'in Real Time'),
    sub: tr('Pesanan masuk, dimasak, siap saji — kasir dan dapur selalu sejalan', 'Incoming, cooking, ready to serve — register and kitchen always in step'),
    extra: ({ x, y }) => <Chip icon={ic(ChefHat, 28)} text={tr('Masuk → Dimasak → Siap', 'Incoming → Cooking → Ready')} size={32} tone="accent" style={{ left: x, top: y + 80 }} />,
  },
  {
    src: 'struk',
    kicker: tr('Bayar Sekali Tap', 'One-Tap Checkout'),
    a: tr('Tunai, QRIS,', 'Cash, QRIS,'),
    b: tr('Struk Instan', 'Instant Receipts'),
    sub: tr('Cetak ke printer Bluetooth, kirim lewat WhatsApp, atau simpan PDF', 'Print via Bluetooth, send on WhatsApp, or save as PDF'),
    extra: ({ x, y }) => <Chip icon={ic(Printer, 28)} text={tr('Printer Bluetooth', 'Bluetooth printer')} size={32} tone="white" style={{ left: x, top: y + 80 }} />,
  },
  {
    src: 'lap-penjualan',
    kicker: tr('Laporan', 'Reports'),
    a: tr('Laporan Penjualan', 'Sales Reports'),
    b: tr('Siap Dibaca', 'Ready to Read'),
    sub: tr('Tren omzet, menu terlaris, dan wawasan otomatis dari setiap nota', 'Revenue trends, best sellers, and automatic insights from every receipt'),
    extra: ({ x, y }) => <Chip icon={ic(TrendingUp, 28)} text={tr('Wawasan otomatis', 'Automatic insights')} size={32} tone="accent" style={{ left: x, top: y + 80 }} />,
  },
  {
    src: 'jamramai',
    kicker: tr('Jam Ramai', 'Peak Hours'),
    a: tr('Tahu Kapan Toko', "Know When You're"),
    b: tr('Paling Ramai', 'Busiest'),
    sub: tr('Atur jadwal karyawan dan stok sesuai jam sibuk tokomu', 'Plan staff schedules and stock around your rush hours'),
    extra: ({ x, y }) => <Chip icon={ic(Flame, 28)} text={tr('Jam tersibuk 13.00', 'Busiest at 1 PM')} size={32} tone="accent" style={{ left: x, top: y + 80 }} />,
  },
  {
    src: 'beranda',
    kicker: tr('Pantau Usaha', 'Track Your Business'),
    a: tr('Semua Angka,', 'All Key Numbers,'),
    b: tr('Sekali Lihat', 'One Glance'),
    sub: tr('Pendapatan, pesanan berjalan, stok menipis, dan rapor toko di beranda', 'Revenue, open orders, low stock, and store score on your home screen'),
    extra: ({ x, y }) => <Callout src="tab/beranda.png" box={lang === 'en' ? [555, 715, 1200, 990] : [555, 715, 1190, 980]} iosBox={[600, 780, 1272, 1060]} srcW={TAB_W} w={470} rot={-3} style={{ left: x, top: y }} />,
  },
];

export const TABLET_SHOTS = [1, 2, 3, 4, 5, 6];

function TabShot({ n, Hn }: { n: number; Hn: number }) {
  const s = tabShots(useTr(), useLang())[n - 1];
  const dev = useDev();
  // iPad 4:3: judul di atas, tablet besar di bawah. Lainnya: judul kiri, tablet kanan.
  if (Hn > 1300) {
    const tw = dev === 'ios' ? 1380 : 1560;
    const tt = dev === 'ios' ? 600 : 640;
    return (
      <LuxBg w={1920} h={Hn} glow={[0.5, 0.72]}>
        <Tablet w={tw} rot={{ y: -10, x: 12, z: -1 }} style={{ left: (1920 - tw) / 2 + 30, top: tt }}>
          <TabScreen src={s.src} />
        </Tablet>
        <AppIcon size={96} style={{ left: 912, top: 80 }} />
        <Title kicker={s.kicker} a={s.a} b={s.b} sub={s.sub} size={100} style={{ left: 0, width: 1920, top: 210 }} subWidth={1100} />
        {s.extra?.({ x: 90, y: Math.min(tt + tabletH(tw, dev) * 0.5, Hn - 300) })}
      </LuxBg>
    );
  }
  const tw = Math.min(1180, (Hn - 120) * 1.62);
  const th = tabletH(tw, dev);
  const tl = 1920 - tw + 40;
  const tt = (Hn - th) / 2 + 20;
  return (
    <LuxBg w={1920} h={Hn} glow={[0.72, 0.62]}>
      <Tablet w={tw} rot={{ y: -20, x: 6, z: -1 }} style={{ left: tl, top: tt }}>
        <TabScreen src={s.src} />
      </Tablet>
      <AppIcon size={84} style={{ left: 100, top: Hn * 0.13 }} />
      <Title kicker={s.kicker} a={s.a} b={s.b} sub={s.sub} size={80} align="left" style={{ left: 100, top: Hn * 0.13 + 120, width: 720 }} subWidth={600} />
      {s.extra?.({ x: tl - 190, y: tt + th * 0.62 })}
    </LuxBg>
  );
}

export function TabletShot({ n, w, h, lang = 'id', ios = false }: { n: number; w: number; h: number; lang?: Lang; ios?: boolean }) {
  const k = w / 1920;
  const Hn = h / k;
  return (
    <LangCtx.Provider value={lang}>
      <DevCtx.Provider value={ios ? 'ios' : 'android'}>
        <AbsoluteFill style={{ background: P.night }}>
          <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: Hn, transform: `scale(${k})`, transformOrigin: '0 0', overflow: 'hidden' }}>
            <TabShot n={n} Hn={Hn} />
          </div>
        </AbsoluteFill>
      </DevCtx.Provider>
    </LangCtx.Provider>
  );
}

// ---------------------------------------------------------------------
// Feature graphic Play 1024×500 (juga thumbnail video promo)
// ---------------------------------------------------------------------
export function FeatureGraphic({ lang = 'id' }: { lang?: Lang }) {
  return (
    <LangCtx.Provider value={lang}>
      <FeatureInner />
    </LangCtx.Provider>
  );
}

function FeatureInner() {
  const tr = useTr();
  const en = useLang() === 'en';
  return (
    <LuxBg w={1024} h={500} glow={[0.74, 0.6]}>
      <Tablet w={470} rot={{ y: -20, x: 6, z: -1 }} style={{ left: 560, top: 120 }}>
        <TabScreen src="kasir-cart" />
      </Tablet>
      <Phone w={150} rot={{ y: 14, x: 4, z: 3 }} style={{ left: 505, top: 175 }} shadow={1.2}>
        <HpScreen src="kasir-cart" />
      </Phone>
      <AppIcon size={60} style={{ left: 56, top: 64 }} />
      <Wordmark h={30} style={{ left: 132, top: 79 }} />
      <Title a={tr('Kasir Lengkap', 'Full-Featured POS')} b={tr('untuk UMKM', 'for Small Business')} size={en ? 48 : 56} align="left" style={{ left: 56, top: 160, width: 460 }} />
      <Chip icon={ic(CloudOff, 16)} text={tr('Bisa offline', 'Works offline')} size={18} tone="accent" style={{ left: 56, top: 350 }} />
      <Chip icon={ic(Printer, 16)} text={tr('Struk Bluetooth', 'Bluetooth receipts')} size={18} style={{ left: en ? 236 : 218, top: 350 }} />
    </LuxBg>
  );
}

export { phoneH };

// ---------------------------------------------------------------------
// App Store "Header and Search Results": header 3840×1646, hasil cari 1920×1280
// ---------------------------------------------------------------------
function HeaderInner({ Hn, W }: { Hn: number; W: number }) {
  const tr = useTr();
  const lang = useLang();
  const tall = Hn > 1000;
  const tw = tall ? 860 : 840;
  const tt = (Hn - tabletH(tw, 'ios')) / 2 + (tall ? 60 : 30);
  const tl = tall ? W - 620 : W - tw - 50;
  const top = tall ? Hn * 0.2 : Hn * 0.16;
  return (
    <LuxBg w={W} h={Hn} glow={[0.7, 0.55]} floor={!tall}>
      <Tablet w={tw} rot={{ y: -18, x: 6, z: -1 }} style={{ left: tl, top: tt }}>
        <TabScreen src="kasir-cart" />
      </Tablet>
      {!tall && (
        <>
          <Phone w={250} rot={{ y: 14, x: 4, z: 3 }} style={{ left: tl - 110, top: tt + 150 }} shadow={1.2}>
            <HpScreen src="kasir-cart" />
          </Phone>
          <MenuCard photo="es-kopi-susu-gula-aren" name="Es Kopi Susu Gula Aren" price={rp(lang, 22000)} badge={1} w={160} rot={8} style={{ left: tl + tw - 120, top: tt + 330 }} />
        </>
      )}
      {tall && <MenuCard photo="es-kopi-susu-gula-aren" name="Es Kopi Susu Gula Aren" price={rp(lang, 22000)} badge={1} w={210} rot={-7} style={{ left: tl - 120, top: tt + 380 }} />}
      <AppIcon size={80} style={{ left: 130, top }} />
      <Wordmark h={42} style={{ left: 228, top: top + 19 }} />
      <Title a={tr('Kasir Lengkap', 'Complete POS')} b={tr('untuk UMKM', 'for Small Business')} sub={tr('Kafe, warung, toko, salon, sampai rental — jualan, stok, dapur, dan laporan dalam satu aplikasi.', 'Cafés, shops, salons, and rentals — sales, stock, kitchen, and reports in one app.')} size={76} align="left" style={{ left: 130, top: top + 120, width: 720 }} subWidth={620} />
      <Chip icon={ic(CloudOff, 24)} text={tr('Tetap jalan offline', 'Works offline')} size={28} tone="accent" style={{ left: 130, top: top + 470 }} />
      <Chip icon={ic(Printer, 24)} text={tr('Struk Bluetooth', 'Bluetooth receipts')} size={28} style={{ left: lang === 'en' ? 400 : 430, top: top + 470 }} />
    </LuxBg>
  );
}

export function StoreHeader({ w, h, lang = 'id' }: { w: number; h: number; lang?: Lang }) {
  // Gambar hasil cari tampil kecil: kanvas normalnya dipersempit supaya isinya lebih besar.
  const W = h / w > 0.6 ? 1560 : 1920;
  const k = w / W;
  const Hn = h / k;
  return (
    <LangCtx.Provider value={lang}>
      <DevCtx.Provider value="ios">
        <AbsoluteFill style={{ background: P.night }}>
          <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: Hn, transform: `scale(${k})`, transformOrigin: '0 0', overflow: 'hidden' }}>
            <HeaderInner Hn={Hn} W={W} />
          </div>
        </AbsoluteFill>
      </DevCtx.Provider>
    </LangCtx.Provider>
  );
}

// ---------------------------------------------------------------------
// Mac App Store 2880×1800 — tangkapan jendela aplikasi macOS asli (1920×1200)
// ---------------------------------------------------------------------
const macShots = (tr: (id: string, en: string) => string) => [
  { src: 'kasir-cart', kicker: tr('Aplikasi Kasir UMKM', 'POS App for Small Business'), a: tr('Kasir Lengkap,', 'Full-Featured POS,'), b: tr('Nyaman di Mac', 'Right on Your Mac'), sub: tr('Layar lebar, pintasan keyboard, dan printer struk — siap untuk meja kasir', 'Wide screen, keyboard shortcuts, and receipt printers — ready for the counter') },
  { src: 'dapur', kicker: tr('Meja & Dapur', 'Tables & Kitchen'), a: tr('Layar Dapur', 'Kitchen Display'), b: tr('Real-time', 'in Real Time'), sub: tr('Pesanan masuk, dimasak, siap saji — kasir dan dapur selalu sejalan', 'Incoming, cooking, ready to serve — register and kitchen always in step') },
  { src: 'struk', kicker: tr('Bayar Sekali Tap', 'One-Click Checkout'), a: tr('Tunai, QRIS,', 'Cash, QRIS,'), b: tr('Struk Instan', 'Instant Receipts'), sub: tr('Cetak ke printer struk, kirim lewat WhatsApp, atau simpan PDF', 'Print receipts, send them on WhatsApp, or save as PDF') },
  { src: 'lap-penjualan', kicker: tr('Laporan', 'Reports'), a: tr('Laporan Penjualan', 'Sales Reports'), b: tr('Siap Dibaca', 'Ready to Read'), sub: tr('Tren omzet, menu terlaris, dan wawasan otomatis dari setiap nota', 'Revenue trends, best sellers, and automatic insights from every receipt') },
  { src: 'laporan', kicker: tr('Laporan Lengkap', 'Full Reporting'), a: tr('Dari Penjualan', 'From Sales'), b: tr('Sampai Akuntansi', 'to Accounting'), sub: tr('Laba rugi, neraca, buku besar, stok, dan kas — semua di satu tempat', 'Profit & loss, balance sheet, ledger, stock, and cash — all in one place') },
  { src: 'beranda', kicker: tr('Pantau Usaha', 'Track Your Business'), a: tr('Semua Angka,', 'All Key Numbers,'), b: tr('Sekali Lihat', 'One Glance'), sub: tr('Pendapatan, pesanan berjalan, stok menipis, dan rapor toko di beranda', 'Revenue, open orders, low stock, and store score on your home screen') },
];
export const MAC_SHOTS = [1, 2, 3, 4, 5, 6];

function MacInner({ n }: { n: number }) {
  const s = macShots(useTr())[n - 1];
  const Hn = 1200;
  const lw = 1180;
  const lt = (Hn - laptopH(lw)) / 2 + 60;
  const ll = 1920 - lw - 40;
  return (
    <LuxBg w={1920} h={Hn} glow={[0.7, 0.58]}>
      <Laptop w={lw} rot={{ y: -16, x: 5, z: -1 }} style={{ left: ll, top: lt }}>
        <Screen src={`mac/${s.src}.png`} />
      </Laptop>
      <AppIcon size={84} style={{ left: 100, top: Hn * 0.16 }} />
      <Title kicker={s.kicker} a={s.a} b={s.b} sub={s.sub} size={78} align="left" style={{ left: 100, top: Hn * 0.16 + 120, width: 700 }} subWidth={580} />
    </LuxBg>
  );
}

export function MacShot({ n, lang = 'id' }: { n: number; lang?: Lang }) {
  const k = 2880 / 1920;
  return (
    <LangCtx.Provider value={lang}>
      <AbsoluteFill style={{ background: P.night }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1200, transform: `scale(${k})`, transformOrigin: '0 0', overflow: 'hidden' }}>
          <MacInner n={n} />
        </div>
      </AbsoluteFill>
    </LangCtx.Provider>
  );
}
