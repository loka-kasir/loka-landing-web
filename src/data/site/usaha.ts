import { pick, type Locale } from '@/data/localized';

/**
 * Halaman per jenis usaha (/usaha/<slug>).
 *
 * Pertanyaan FAQ di sini harus SAMA PERSIS dengan pertanyaan di
 * `data/faq/id.ts`, karena jawabannya diambil dari sana oleh `FaqList`.
 */
export type BusinessFeatureIcon = 'layers' | 'qr' | 'monitor' | 'clock' | 'grid' | 'chef' | 'receipt' | 'user' | 'package' | 'barcode' | 'truck' | 'notebook' | 'phone' | 'offline' | 'wallet' | 'chart';

export type BusinessPage = {
  slug: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  sub: string;
  image: string;
  imageAlt: string;
  screenshot: string;
  screenshotAlt: string;
  painTitle: string;
  pains: { before: string; after: string }[];
  featTitle: string;
  feats: { icon: BusinessFeatureIcon; title: string; desc: string; pro?: boolean }[];
  planTitle: string;
  planNote: string;
  faq: string[];
};

export const BUSINESS_SLUGS = ['kafe', 'resto', 'toko', 'warung', 'gym', 'renang', 'rental-ps', 'rental-mobil', 'laundry', 'salon', 'bengkel', 'lapangan'] as const;
export type BusinessSlug = (typeof BUSINESS_SLUGS)[number];

const id: Record<BusinessSlug, BusinessPage> = {
  kafe: {
    slug: 'kafe',
    name: 'Kafe & Kedai Kopi',
    short: 'kafe',
    metaTitle: 'Aplikasi Kasir untuk Kafe & Kedai Kopi',
    metaDescription: 'Pesanan dengan varian dan add-on tetap cepat di jam ramai. QR order, layar bar, serta resep dan HPP per gelas di Loka Kasir.',
    h1: 'Aplikasi kasir untuk kafe & kedai kopi',
    sub: 'Pesanan dengan varian dan add-on tetap cepat di jam ramai. Modal per gelas kelihatan, harga jual jadi masuk akal.',
    image: '/images/site/foto-kasir-kafe.webp',
    imageAlt: 'Barista melayani pesanan di meja kasir kedai kopi',
    screenshot: '/images/site/app-transaksi.webp',
    screenshotAlt: 'Layar transaksi Loka Kasir dengan pesanan kopi di keranjang',
    painTitle: 'Jam ramai datang, antrean panjang, pesanan salah varian',
    pains: [
      { before: 'Antrean menumpuk karena kasir harus menulis pesanan satu per satu.', after: 'Pilih menu dan varian dalam beberapa ketukan, struk langsung tercetak.' },
      { before: 'Pesanan ukuran atau extra shot sering salah sampai ke barista.', after: 'Varian dan add-on tercatat jelas di pesanan dan layar bar.' },
      { before: 'Tidak tahu berapa modal satu gelas kopi susu.', after: 'Resep dan bahan baku menghitung HPP per gelas secara otomatis.' },
    ],
    featTitle: 'Dibuat untuk alur pesanan kafe',
    feats: [
      { icon: 'layers', title: 'Varian & add-on', desc: 'Ukuran, level gula, extra shot, semuanya dengan harga sendiri.' },
      { icon: 'qr', title: 'QR order dari meja', desc: 'Pelanggan memesan dari HP, pesanan langsung masuk ke kasir.', pro: true },
      { icon: 'monitor', title: 'Layar dapur & bar', desc: 'Barista melihat pesanan yang masuk dan statusnya.', pro: true },
      { icon: 'clock', title: 'Analisis jam ramai', desc: 'Atur jadwal karyawan sesuai jam paling sibuk.', pro: true },
    ],
    planTitle: 'Pro, Rp59.000/bulan',
    planNote: 'QR order, layar dapur, resep & HPP ada di paket Pro. Coba gratis 14 hari dulu.',
    faq: [
      'Apa itu variasi produk dan bagaimana cara menggunakannya?',
      'Apakah stok bahan baku berkurang otomatis saat ada transaksi?',
      'Bagaimana alur order untuk restoran dan kafe (FNB)?',
    ],
  },
  resto: {
    slug: 'resto',
    name: 'Rumah Makan & Resto',
    short: 'resto',
    metaTitle: 'Aplikasi Kasir untuk Rumah Makan & Restoran',
    metaDescription: 'Meja, pesanan, dan dapur terhubung. Denah meja, Kitchen Display System, pajak dan service otomatis di Loka Kasir.',
    h1: 'Aplikasi kasir untuk rumah makan & restoran',
    sub: 'Meja, pesanan, dan dapur terhubung. Kasir tahu meja mana yang belum bayar, dapur tahu pesanan mana yang harus dimasak dulu.',
    image: '/images/site/foto-resto.webp',
    imageAlt: 'Hidangan rumah makan tersaji di meja',
    screenshot: '/images/site/app-dapur.webp',
    screenshotAlt: 'Layar pesanan berjalan dengan status dapur di Loka Kasir',
    painTitle: 'Pesanan tercecer antara meja, kasir, dan dapur',
    pains: [
      { before: 'Kertas pesanan ke dapur hilang atau terbaca salah.', after: 'Pesanan langsung muncul di layar dapur lengkap dengan catatannya.' },
      { before: 'Sulit tahu meja mana yang masih makan dan mana yang belum bayar.', after: 'Denah meja menampilkan status setiap meja secara langsung.' },
      { before: 'Pajak dan service charge dihitung manual di kalkulator.', after: 'Pajak dan service terhitung otomatis di setiap transaksi.' },
    ],
    featTitle: 'Dari meja sampai dapur, satu alur',
    feats: [
      { icon: 'grid', title: 'Denah & status meja', desc: 'Lihat meja kosong, terisi, dan menunggu bayar.', pro: true },
      { icon: 'chef', title: 'Kitchen Display System', desc: 'Status pesanan: menunggu, dimasak, siap saji, tersaji.', pro: true },
      { icon: 'receipt', title: 'Pajak & service', desc: 'Diatur sekali, terhitung otomatis di struk.' },
      { icon: 'user', title: 'Mode pelayan', desc: 'Pelayan membuat pesanan dari meja tanpa akses pembayaran.' },
    ],
    planTitle: 'Pro, Rp59.000/bulan',
    planNote: 'Denah meja, layar dapur, dan QR order per meja ada di paket Pro. Coba gratis 14 hari dulu.',
    faq: [
      'Bagaimana alur order untuk restoran dan kafe (FNB)?',
      'Apa saja peran (role) yang tersedia dan apa bedanya?',
      'Apakah bisa mencetak struk ke printer thermal?',
    ],
  },
  toko: {
    slug: 'toko',
    name: 'Toko & Kelontong',
    short: 'toko',
    metaTitle: 'Aplikasi Kasir untuk Toko & Kelontong',
    metaDescription: 'Ratusan produk tetap rapi. Stok berkurang otomatis, peringatan stok menipis, supplier dan kasbon pelanggan di Loka Kasir.',
    h1: 'Aplikasi kasir untuk toko & kelontong',
    sub: 'Ratusan produk tetap rapi. Stok berkurang sendiri setiap ada penjualan, dan Anda diberi tahu sebelum barang habis.',
    image: '/images/site/foto-toko.webp',
    imageAlt: 'Pemilik toko buah tersenyum di kiosnya',
    screenshot: '/images/site/app-produk.webp',
    screenshotAlt: 'Layar daftar produk dan stok Loka Kasir',
    painTitle: 'Barang habis tanpa sadar, utang pelanggan tercatat di buku',
    pains: [
      { before: 'Baru sadar stok habis saat pembeli menanyakan barangnya.', after: 'Peringatan muncul saat stok di bawah batas minimum.' },
      { before: 'Memasukkan ratusan produk satu per satu memakan waktu.', after: 'Impor produk sekaligus dari file CSV.' },
      { before: 'Utang pelanggan dicatat di buku dan sering lupa ditagih.', after: 'Kasbon pelanggan tercatat di aplikasi lengkap dengan riwayatnya.' },
    ],
    featTitle: 'Stok rapi tanpa hitung manual',
    feats: [
      { icon: 'package', title: 'Stok & peringatan menipis', desc: 'Batas minimum per produk dan per outlet.' },
      { icon: 'barcode', title: 'Scan barcode', desc: 'Cari dan tambah produk lebih cepat dengan kamera.' },
      { icon: 'truck', title: 'Supplier & purchase order', desc: 'Catat pembelian, stok bertambah otomatis.', pro: true },
      { icon: 'notebook', title: 'Kasbon pelanggan', desc: 'Utang pelanggan tercatat dan mudah ditagih.', pro: true },
    ],
    planTitle: 'Coba gratis 14 hari, lanjut Pro saat cocok',
    planNote: 'Stok dan peringatan menipis ada di semua paket. Supplier, PO, dan kasbon pelanggan ada di Pro.',
    faq: [
      'Bagaimana cara menambah produk ke dalam sistem?',
      'Bagaimana cara memantau stok yang hampir habis?',
      'Bagaimana cara transfer stok antar outlet atau cabang?',
    ],
  },
  warung: {
    slug: 'warung',
    name: 'Warung & Usaha Kecil',
    short: 'warung',
    metaTitle: 'Aplikasi Kasir untuk Warung & Usaha Kecil, Coba Gratis 14 Hari',
    metaDescription: 'Cukup pakai HP Android yang sudah ada. Penjualan tercatat, kas jelas, dan tetap jalan walau sinyal hilang. Coba gratis 14 hari.',
    h1: 'Aplikasi kasir untuk warung & usaha kecil',
    sub: 'Cukup pakai HP Android yang sudah ada. Penjualan tercatat, uang usaha tidak bercampur, dan tetap jalan walau sinyal hilang.',
    image: '/images/site/foto-warung.webp',
    imageAlt: 'Warung makan kecil di pinggir jalan',
    screenshot: '/images/site/app-beranda.webp',
    screenshotAlt: 'Layar beranda Loka Kasir dengan ringkasan penjualan hari ini',
    painTitle: 'Penjualan dicatat di buku, uang usaha bercampur',
    pains: [
      { before: 'Catatan di buku sering terlewat saat warung sedang ramai.', after: 'Setiap penjualan tercatat otomatis, lengkap dengan jamnya.' },
      { before: 'Uang usaha dan uang pribadi bercampur di satu dompet.', after: 'Kas masuk dan keluar tercatat, saldo laci selalu jelas.' },
      { before: 'Sinyal di lokasi warung sering hilang.', after: 'Mode offline menyimpan transaksi dan mengirimnya saat online.' },
    ],
    featTitle: 'Sederhana, cukup dari HP',
    feats: [
      { icon: 'phone', title: 'Cukup HP Android', desc: 'Tidak perlu beli mesin kasir atau komputer.' },
      { icon: 'offline', title: 'Tetap jalan offline', desc: 'Jualan tidak berhenti karena sinyal.' },
      { icon: 'wallet', title: 'Kas masuk & keluar', desc: 'Catat belanja harian supaya kas tetap cocok.' },
      { icon: 'chart', title: 'Laporan harian', desc: 'Lihat penjualan hari ini langsung di beranda.' },
    ],
    planTitle: 'Coba gratis 14 hari, lalu Rp59.000/bulan',
    planNote: 'Semua fitur Pro terbuka selama 14 hari sejak transaksi pertama. Setelah itu pilih paket langganan untuk terus berjualan — data tetap aman dan bisa dilihat kapan saja.',
    faq: [
      'Apakah ada masa percobaan gratis?',
      'Bagaimana jika koneksi internet terputus saat transaksi?',
      'Di perangkat apa saja App Kasir bisa dijalankan?',
    ],
  },
  gym: {
    slug: 'gym',
    name: 'Gym & Fitness',
    short: 'gym',
    metaTitle: 'Aplikasi Member Gym & Kasir Fitness Center',
    metaDescription: 'Paket member, check-in QR, kelas grup, coach & honor per sesi, sampai perpanjang online lewat QRIS. Kelola gym dari HP atau tablet dengan Loka Kasir.',
    h1: 'Aplikasi kasir & member untuk gym',
    sub: 'Masa aktif dan kuota kunjungan terhitung sendiri. Member check-in dengan QR, coach melihat jadwal dan honornya, Anda melihat semuanya dari satu aplikasi.',
    image: '/images/site/usaha-gym.webp',
    imageAlt: 'Layar Rekap Coach Loka Kasir dengan jumlah pertemuan dan honor coach',
    screenshot: '/images/site/app-gym.webp',
    screenshotAlt: 'Rekap Coach di tablet: pertemuan, murid aktif, dan honor tiap coach',
    painTitle: 'Member habis masa aktif tanpa ketahuan, honor coach dihitung manual',
    pains: [
      { before: 'Masa aktif member dicatat di buku, banyak yang lewat tanpa diperpanjang.', after: 'Masa aktif dan sisa kunjungan terhitung otomatis, member hampir habis tampil di daftar.' },
      { before: 'Penjaga meja harus mencari nama member satu per satu saat datang.', after: 'Member cukup scan QR kartu atau QR di pintu masuk.' },
      { before: 'Honor coach dihitung dari catatan absen yang tercecer.', after: 'Rekap coach menghitung pertemuan dan honor per sesi atau per kelas.' },
    ],
    featTitle: 'Dibuat untuk alur gym',
    feats: [
      { icon: 'user', title: 'Paket & masa aktif member', desc: 'Harian, bulanan, atau kuota kunjungan. Cuti dan tambah hari tercatat.', pro: true },
      { icon: 'qr', title: 'Check-in QR', desc: 'Scan kartu member atau QR di pintu; kunjungan dobel tidak memotong kuota.', pro: true },
      { icon: 'clock', title: 'Kelas grup & coach', desc: 'Jadwal kelas dengan kuota, plus coach pribadi per member.', pro: true },
      { icon: 'wallet', title: 'Honor coach', desc: 'Tarif per sesi atau per kelas, langsung masuk ke slip gaji.', pro: true },
    ],
    planTitle: 'Pro, Rp59.000/bulan',
    planNote: 'Member gym, check-in QR, kelas, dan honor coach ada di paket Pro. Coba gratis 14 hari dulu.',
    faq: [
      'Bagaimana Loka Kasir membantu gym mengelola member?',
      'Apakah ada masa percobaan gratis?',
      'Di perangkat apa saja App Kasir bisa dijalankan?',
    ],
  },
  renang: {
    slug: 'renang',
    name: 'Les Renang',
    short: 'les renang',
    metaTitle: 'Aplikasi Les Renang: Daftar Online, Absen Coach & Rapor Latihan',
    metaDescription: 'Orang tua daftar online dan bayar QRIS atau transfer, dapat QR absen dan QR data siswa. Coach absen, scan murid, dan menulis catatan latihan. Coba Loka Kasir gratis 14 hari.',
    h1: 'Aplikasi untuk les & klub renang',
    sub: 'Dari pendaftaran online sampai rapor latihan untuk orang tua. Coach memegang jadwal, absen murid, dan catatan latihan langsung dari HP-nya.',
    image: '/images/site/usaha-renang.webp',
    imageAlt: 'Daftar murid les renang di Loka Kasir lengkap dengan paket dan coach',
    screenshot: '/images/site/app-renang.webp',
    screenshotAlt: 'Menu Murid Renang di tablet: paket, masa aktif, coach, dan pertemuan terakhir',
    painTitle: 'Pendaftaran lewat chat, absen di kertas, orang tua bertanya terus',
    pains: [
      { before: 'Orang tua mendaftar lewat chat; data, paket, dan bukti transfer tercecer.', after: 'Halaman daftar online: isi data siswa, pilih paket & coach, bayar QRIS atau transfer.' },
      { before: 'Absen murid ditulis di kertas, sisa pertemuan sering selisih.', after: 'Coach scan QR murid; pertemuan terpotong sekali, scan dobel tidak dihitung.' },
      { before: 'Orang tua tidak tahu perkembangan anaknya.', after: 'Catatan latihan dari coach tampil di halaman data siswa, seperti rapor.' },
    ],
    featTitle: 'Dibuat untuk alur les renang',
    feats: [
      { icon: 'qr', title: 'Daftar online + 2 QR', desc: 'QR absen yang bisa dicetak, dan QR data siswa untuk orang tua.', pro: true },
      { icon: 'user', title: 'Aplikasi Coach', desc: 'Murid, jadwal klub & private, absen diri, scan murid, dan gaji saya.', pro: true },
      { icon: 'notebook', title: 'Catatan latihan', desc: 'Coach menulis hasil latihan tiap sesi; orang tua membacanya.', pro: true },
      { icon: 'clock', title: 'Jadwal private', desc: 'Hari & jam tetap tiap minggu tampil di jadwal coach dan halaman orang tua.', pro: true },
    ],
    planTitle: 'Pro, Rp59.000/bulan',
    planNote: 'Daftar online, aplikasi coach, dan catatan latihan ada di paket Pro. Coba gratis 14 hari dulu.',
    faq: [
      'Apakah Loka Kasir bisa dipakai untuk les renang?',
      'Apakah ada masa percobaan gratis?',
      'Di perangkat apa saja App Kasir bisa dijalankan?',
    ],
  },
  'rental-ps': {
    slug: 'rental-ps',
    name: 'Rental PS & Biliar',
    short: 'rental PS & biliar',
    metaTitle: 'Aplikasi Rental PS & Biliar: Timer Meja, Paket Jam, QR Meja',
    metaDescription: 'Timer per meja, tarif per jam atau paket, promo jam malam otomatis, mulai & perpanjang lewat QR meja, bayar QRIS, plus pesan makanan ke meja. Kelola rental PS dan biliar dengan Loka Kasir.',
    h1: 'Aplikasi kasir untuk rental PS & biliar',
    sub: 'Setiap meja punya timer sendiri. Tagihan jam main dan makanan terhitung otomatis, pelanggan bisa mulai dan memperpanjang sewa dari QR di meja.',
    image: '/images/site/usaha-rental-ps.webp',
    imageAlt: 'Daftar Meja rental PS di Loka Kasir dengan timer dan tagihan tiap meja',
    screenshot: '/images/site/app-rental-ps.webp',
    screenshotAlt: 'Daftar Meja di tablet: meja berjalan, paket 3 jam, dan meja yang selesai tapi belum ditagih',
    painTitle: 'Jam main dicatat manual, meja lewat waktu tanpa ketahuan',
    pains: [
      { before: 'Jam mulai ditulis di buku, tagihan dihitung kira-kira saat pelanggan selesai.', after: 'Timer jalan per meja; tagihan per jam, paket, atau harga tetap terhitung sendiri.' },
      { before: 'Penjaga bolak-balik ke meja untuk menawarkan perpanjangan.', after: 'Pelanggan scan QR di meja untuk mulai, melihat sisa waktu, dan minta perpanjang; kasir tinggal terima.' },
      { before: 'Minuman dan camilan yang dipesan di meja sering lupa ditagih.', after: 'Pesanan makanan masuk ke meja yang sama dan ikut di satu tagihan.' },
    ],
    featTitle: 'Dibuat untuk alur rental PS & biliar',
    feats: [
      { icon: 'clock', title: 'Timer per meja', desc: 'Meter berjalan per jam atau paket jam; meja selesai & lewat waktu langsung kelihatan.', pro: true },
      { icon: 'qr', title: 'Mulai & perpanjang dari QR', desc: 'Pelanggan scan QR meja, bayar paket lewat QRIS, dan minta tambah waktu.', pro: true },
      { icon: 'wallet', title: 'Promo jam & hari', desc: 'Tarif malam atau akhir pekan berlaku otomatis; harga sesi terkunci saat mulai.', pro: true },
      { icon: 'chef', title: 'Pesan makanan ke meja', desc: 'Camilan dan minuman masuk ke Pesanan Dapur dan tagihan meja.', pro: true },
    ],
    planTitle: 'Pro, Rp59.000/bulan',
    planNote: 'Daftar Meja, timer, QR meja, dan promo jam ada di paket Pro. Coba gratis 14 hari dulu.',
    faq: [
      'Apakah Loka Kasir bisa dipakai untuk rental PS dan biliar?',
      'Apakah ada masa percobaan gratis?',
      'Di perangkat apa saja App Kasir bisa dijalankan?',
    ],
  },
  'rental-mobil': {
    slug: 'rental-mobil',
    name: 'Rental Mobil & Travel',
    short: 'rental mobil',
    metaTitle: 'Aplikasi Rental Mobil & Travel: Papan Unit, Serah Terima, Jaminan',
    metaDescription: 'Papan unit 7 hari, sewa dengan atau tanpa sopir, foto kondisi saat serah terima & kembali, jaminan, dan denda telat. Kelola rental mobil dengan Loka Kasir.',
    h1: 'Aplikasi untuk rental mobil & travel',
    sub: 'Lihat unit mana yang tersedia minggu ini, catat serah terima dengan foto, dan tagih denda telat serta biaya tambahan di nota yang sama.',
    image: '/images/site/usaha-rental-mobil.webp',
    imageAlt: 'Papan unit Rental Mobil di Loka Kasir dengan ketersediaan 7 hari',
    screenshot: '/images/site/app-rental-mobil.webp',
    screenshotAlt: 'Menu Rental Mobil di tablet: unit tersedia, tarif per hari, dan jadwal hari ini',
    painTitle: 'Jadwal unit bentrok, kondisi mobil diperdebatkan saat kembali',
    pains: [
      { before: 'Jadwal sewa dicatat di grup chat, unit yang sama terpesan dua kali.', after: 'Papan unit menampilkan ketersediaan 7 hari ke depan per mobil.' },
      { before: 'Lecet dan sisa BBM diperdebatkan saat mobil kembali.', after: 'Foto kondisi bodi, interior, dan dasbor saat berangkat dan kembali, untuk dibandingkan.' },
      { before: 'Jaminan dan denda telat dihitung manual.', after: 'Jaminan ditahan, denda telat per jam dengan toleransi, biaya tambahan masuk nota.' },
    ],
    featTitle: 'Dibuat untuk alur rental mobil',
    feats: [
      { icon: 'truck', title: 'Papan unit 7 hari', desc: 'Unit tersedia, disewa, atau telat — sekali lihat.' },
      { icon: 'user', title: 'Dengan atau tanpa sopir', desc: 'Tarif sopir per hari ikut masuk total sewa.' },
      { icon: 'receipt', title: 'Serah terima berfoto', desc: 'Foto kondisi saat berangkat dan kembali tersimpan di sewa itu.' },
      { icon: 'wallet', title: 'Jaminan & denda telat', desc: 'Jaminan dikembalikan atau dipotong, denda telat otomatis.' },
    ],
    planTitle: 'Coba gratis 14 hari, lalu Rp59.000/bulan',
    planNote: 'Semua fitur Pro terbuka selama 14 hari. Setelah itu pilih paket langganan untuk terus berjalan — data tetap aman.',
    faq: [
      'Bagaimana mengelola usaha rental mobil di Loka Kasir?',
      'Apakah ada masa percobaan gratis?',
      'Di perangkat apa saja App Kasir bisa dijalankan?',
    ],
  },
  laundry: {
    slug: 'laundry',
    name: 'Laundry',
    short: 'laundry',
    metaTitle: 'Aplikasi Kasir Laundry: Nota Kiloan, Antrean Cucian, Siap Diambil',
    metaDescription: 'Catat cucian kiloan dan satuan, berat, jumlah potong, parfum, dan estimasi selesai di nota. Pantau antrean Diterima, Diproses, Selesai sampai diambil. Kasir laundry Loka Kasir.',
    h1: 'Aplikasi kasir untuk laundry',
    sub: 'Setiap cucian masuk antrean dengan berat, jumlah potong, dan tanggal selesai. Yang sudah siap diambil langsung kelihatan, yang belum lunas juga.',
    image: '/images/site/usaha-laundry.webp',
    imageAlt: 'Antrean Pekerjaan laundry di Loka Kasir dengan berat, jumlah potong, dan parfum di tiap nota',
    screenshot: '/images/site/app-laundry.webp',
    screenshotAlt: 'Antrean cucian di tablet: status Diterima, Diproses, dan Selesai beserta estimasi selesai',
    painTitle: 'Cucian menumpuk, pelanggan datang tapi belum selesai',
    pains: [
      { before: 'Berat dan jumlah potong ditulis di nota kertas yang gampang hilang atau luntur.', after: 'Berat (kg), jumlah potong, parfum, dan estimasi selesai tersimpan di nota dan tercetak di struk.' },
      { before: 'Susah tahu cucian mana yang sudah dicuci, disetrika, atau siap diambil.', after: 'Antrean Pekerjaan memisahkan Diterima, Diproses, dan Selesai; cucian terlama tampil paling atas.' },
      { before: 'Pelanggan ambil cucian, ternyata belum bayar dan tidak ada yang ingat.', after: 'Setiap kartu menandai Lunas atau Belum lunas, jadi tagihan ditagih saat cucian diambil.' },
    ],
    featTitle: 'Dibuat untuk alur laundry',
    feats: [
      { icon: 'package', title: 'Kiloan & satuan', desc: 'Jual per kg, ons, atau satuan seperti bed cover dan jas.' },
      { icon: 'notebook', title: 'Detail cucian di nota', desc: 'Berat, jumlah potong, parfum, estimasi selesai, dan catatan noda.' },
      { icon: 'layers', title: 'Antrean cucian', desc: 'Diterima → Diproses → Siap diambil → Diambil, cari lewat nama atau nomor nota.' },
      { icon: 'wallet', title: 'Bayar di muka atau saat ambil', desc: 'Status lunas terlihat di setiap cucian dalam antrean.' },
    ],
    planTitle: 'Coba gratis 14 hari, lalu Rp59.000/bulan',
    planNote: 'Semua fitur terbuka selama 14 hari. Setelah itu pilih paket langganan untuk terus berjalan, data tetap aman.',
    faq: [
      'Apakah Loka Kasir bisa dipakai untuk usaha laundry?',
      'Apakah ada masa percobaan gratis?',
      'Di perangkat apa saja App Kasir bisa dijalankan?',
    ],
  },
  salon: {
    slug: 'salon',
    name: 'Salon & Barbershop',
    short: 'salon & barbershop',
    metaTitle: 'Aplikasi Kasir Salon & Barbershop: Jadwal Stylist, Komisi, Paket Treatment',
    metaDescription: 'Jadwal per stylist, catat siapa yang mengerjakan tiap layanan, hitung komisi karyawan otomatis, dan jual paket treatment berkali-kali. Kasir salon dan barbershop Loka Kasir.',
    h1: 'Aplikasi kasir untuk salon & barbershop',
    sub: 'Lihat jadwal setiap stylist dalam satu layar, catat siapa yang mengerjakan tiap layanan, dan komisinya terhitung sendiri di akhir bulan.',
    image: '/images/site/usaha-salon.webp',
    imageAlt: 'Jadwal Stylist di Loka Kasir dengan kolom per stylist dan janji pelanggan per 30 menit',
    screenshot: '/images/site/app-salon.webp',
    screenshotAlt: 'Jadwal Stylist di tablet: empat stylist dengan janji pelanggan hari ini',
    painTitle: 'Jadwal bentrok, komisi dihitung manual tiap akhir bulan',
    pains: [
      { before: 'Janji pelanggan dicatat di chat, dua pelanggan datang untuk stylist yang sama di jam yang sama.', after: 'Jadwal Stylist menampilkan kolom per stylist dan slot per 30 menit, slot terisi langsung kelihatan.' },
      { before: 'Komisi stylist direkap dari buku dan sering jadi perdebatan.', after: 'Pilih siapa yang mengerjakan di setiap layanan; laporan Komisi Karyawan menghitungnya otomatis.' },
      { before: 'Paket 10x creambath dicatat di kartu kertas yang sering lupa dibawa.', after: 'Paket treatment tersimpan atas nama pelanggan; sisa sesi berkurang saat dipakai di kasir.' },
    ],
    featTitle: 'Dibuat untuk alur salon & barbershop',
    feats: [
      { icon: 'clock', title: 'Jadwal per stylist', desc: 'Janji pelanggan per stylist dan jam, lengkap dengan layanan yang dipesan.' },
      { icon: 'user', title: 'Komisi karyawan', desc: 'Komisi diatur per layanan, terhitung dari siapa yang mengerjakan.' },
      { icon: 'layers', title: 'Paket treatment', desc: 'Jual paket berkali-kali, pelanggan memakai sesinya di kunjungan berikutnya.' },
      { icon: 'package', title: 'Layanan & produk', desc: 'Jual jasa potong, cat, atau smoothing bersama produk perawatan dalam satu nota.' },
    ],
    planTitle: 'Coba gratis 14 hari, lalu Rp59.000/bulan',
    planNote: 'Jadwal stylist, komisi, dan paket treatment terbuka selama 14 hari. Setelah itu pilih paket langganan, data tetap aman.',
    faq: [
      'Apakah Loka Kasir bisa dipakai untuk salon dan barbershop?',
      'Apakah ada masa percobaan gratis?',
      'Di perangkat apa saja App Kasir bisa dijalankan?',
    ],
  },
  bengkel: {
    slug: 'bengkel',
    name: 'Bengkel & Servis HP',
    short: 'bengkel & servis HP',
    metaTitle: 'Aplikasi Kasir Bengkel & Servis HP: Antrean Servis, Jasa & Sparepart',
    metaDescription: 'Catat plat nomor, kendaraan, kilometer, dan keluhan di nota servis. Jual jasa dan sparepart sekaligus, pantau antrean servis sampai siap diambil. Kasir bengkel dan konter servis HP Loka Kasir.',
    h1: 'Aplikasi kasir untuk bengkel & servis HP',
    sub: 'Setiap kendaraan atau HP yang masuk tercatat dengan keluhannya, jasa dan sparepart masuk satu nota, dan antrean servis terlihat dari diterima sampai diambil.',
    image: '/images/site/usaha-bengkel.webp',
    imageAlt: 'Antrean servis bengkel di Loka Kasir dengan plat nomor, kendaraan, kilometer, dan keluhan',
    screenshot: '/images/site/app-bengkel.webp',
    screenshotAlt: 'Antrean Pekerjaan bengkel di tablet: motor dan mobil dengan status Diterima, Diproses, dan Selesai',
    painTitle: 'Kendaraan antre tanpa catatan, sparepart lupa ditagih',
    pains: [
      { before: 'Plat nomor dan keluhan ditulis di kertas yang ditempel di kendaraan.', after: 'Plat nomor, merk/tipe, kilometer, dan keluhan tersimpan di nota servis dan bisa dicari.' },
      { before: 'Mekanik dan kasir tidak tahu kendaraan mana yang sudah selesai.', after: 'Antrean servis menampilkan Diterima, Diproses, dan Selesai; yang paling lama menunggu di urutan atas.' },
      { before: 'Oli dan sparepart yang dipakai lupa masuk tagihan.', after: 'Jasa dan sparepart masuk satu nota; harga jasa bisa diketik saat transaksi sesuai pekerjaan.' },
    ],
    featTitle: 'Dibuat untuk alur bengkel & servis',
    feats: [
      { icon: 'notebook', title: 'Data kendaraan & perangkat', desc: 'Plat nomor, kendaraan, kilometer, merk/tipe HP, dan keluhan di setiap nota.' },
      { icon: 'layers', title: 'Antrean servis', desc: 'Diterima → Diproses → Siap diambil → Diambil, cari lewat nama, nota, atau plat.' },
      { icon: 'package', title: 'Jasa & sparepart', desc: 'Stok sparepart terpotong otomatis, jasa bisa diberi harga saat dijual.' },
      { icon: 'receipt', title: 'Penawaran harga', desc: 'Kirim estimasi biaya dulu, ubah jadi transaksi saat pelanggan setuju.' },
    ],
    planTitle: 'Coba gratis 14 hari, lalu Rp59.000/bulan',
    planNote: 'Antrean servis, jasa & sparepart, dan penawaran harga terbuka selama 14 hari. Setelah itu pilih paket langganan, data tetap aman.',
    faq: [
      'Apakah Loka Kasir bisa dipakai untuk bengkel dan servis HP?',
      'Apakah ada masa percobaan gratis?',
      'Di perangkat apa saja App Kasir bisa dijalankan?',
    ],
  },
  lapangan: {
    slug: 'lapangan',
    name: 'Lapangan Olahraga',
    short: 'lapangan padel, futsal & badminton',
    metaTitle: 'Aplikasi Booking Lapangan Padel, Futsal & Badminton: Kalender, DP, Booking Online',
    metaDescription: 'Kalender per lapangan, tarif jam sibuk otomatis, DP, booking rutin mingguan, dan link booking online untuk pelanggan. Kelola lapangan padel, futsal, dan badminton dengan Loka Kasir.',
    h1: 'Aplikasi booking untuk lapangan padel, futsal & badminton',
    sub: 'Semua lapangan dan jamnya dalam satu kalender. Tarif jam sibuk terhitung sendiri, DP tercatat, dan pelanggan bisa booking sendiri lewat link.',
    image: '/images/site/usaha-lapangan.webp',
    imageAlt: 'Kalender Lapangan di Loka Kasir dengan kolom per lapangan dan booking per jam',
    screenshot: '/images/site/app-lapangan.webp',
    screenshotAlt: 'Kalender Lapangan padel di tablet: lima lapangan dengan booking pagi hari',
    painTitle: 'Jadwal lapangan di grup chat, booking bentrok dan DP tercecer',
    pains: [
      { before: 'Jadwal lapangan dicatat di chat, jam yang sama terisi dua kali.', after: 'Kalender Lapangan menampilkan kolom per lapangan dan slot per jam, slot kosong sekali lihat.' },
      { before: 'Tarif malam dan akhir pekan dihitung manual dan sering salah.', after: 'Tarif jam sibuk per jam dan hari berlaku otomatis saat booking dibuat.' },
      { before: 'Pelanggan tanya jadwal kosong lewat WhatsApp satu per satu.', after: 'Bagikan link booking online; pelanggan pilih lapangan dan jam sendiri, bisa ubah jadwal lewat link.' },
    ],
    featTitle: 'Dibuat untuk alur sewa lapangan',
    feats: [
      { icon: 'grid', title: 'Kalender per lapangan', desc: 'Padel, futsal, mini soccer, atau badminton dalam satu kalender harian.' },
      { icon: 'wallet', title: 'Tarif jam sibuk & DP', desc: 'Harga berbeda per jam dan hari, uang muka tercatat di booking.' },
      { icon: 'clock', title: 'Booking rutin', desc: 'Tim yang main tiap minggu dibuat sekali, jadwalnya terisi berulang.' },
      { icon: 'qr', title: 'Link booking online', desc: 'Pelanggan booking sendiri; booking online ditandai di kalender.', pro: true },
    ],
    planTitle: 'Coba gratis 14 hari, lalu Rp59.000/bulan',
    planNote: 'Kalender lapangan, tarif jam sibuk, dan link booking online terbuka selama 14 hari. Link booking online termasuk paket Pro.',
    faq: [
      'Apakah Loka Kasir bisa dipakai untuk sewa lapangan padel, futsal, dan badminton?',
      'Apakah ada masa percobaan gratis?',
      'Di perangkat apa saja App Kasir bisa dijalankan?',
    ],
  },
};

const common = {
  id: {
    crumbHome: 'Beranda',
    crumbSection: 'Jenis Usaha',
    primary: 'Coba Gratis 14 Hari',
    whatsapp: 'Chat WhatsApp',
    painEyebrow: 'Masalah yang sering terjadi',
    featEyebrow: 'Fitur unggulan',
    planLabel: 'Paket yang cocok',
    planCta: 'Lihat Harga',
    faqEyebrow: 'FAQ',
    faqTitle: 'Pertanyaan seputar',
    faqMore: 'Lihat semua FAQ',
    waMessage: (name: string) => `Halo tim Loka, saya punya usaha ${name.toLowerCase()} dan mau tanya tentang Loka Kasir.`,
  },
};

export const getBusinessPage = (slug: BusinessSlug, locale: Locale) => pick({ id }, locale)[slug];
export const getBusinessCommon = (locale: Locale) => pick(common, locale);
export const isBusinessSlug = (s: string): s is BusinessSlug => (BUSINESS_SLUGS as readonly string[]).includes(s);
