import { pick, type Locale } from '@/data/localized';

/**
 * Copy beranda desain 2026.
 *
 * Baru tersedia dalam bahasa Indonesia. Bahasa lain jatuh ke versi ini lewat
 * `pick`, sampai copy aslinya ditulis untuk tiap pasar.
 */
const id = {
  hero: {
    titleA: 'Aplikasi kasir untuk',
    titleB: 'jualan sehari-hari.',
    desc: 'Layani pembeli dan cetak struk dari HP, tablet, atau PC yang sudah Anda punya. Pantau penjualan tiap outlet lewat Web Admin.',
    primary: 'Coba Gratis 14 Hari',
    secondary: 'Coba demo kasir',
    trialNote: 'Gratis sejak transaksi pertama. Setelah 14 hari, pilih paket.',
    pricing: 'Lihat harga',
    devicesLabel: 'Download aplikasi',
    devices: [
      { key: 'play', label: 'Android' },
      { key: 'ios', label: 'iPhone/iPad' },
      { key: 'windows', label: 'Windows' },
    ],
    productsLabel: 'Produk lain dari Loka Kasir',
    benefits: [
      { icon: 'offline', title: 'Jualan saat offline', desc: 'Transaksi tunai tetap tersimpan. Data tersinkron saat internet kembali.' },
      { icon: 'stok', title: 'Stok ikut terpotong', desc: 'Setiap penjualan mengurangi stok di outlet tempat barang terjual.' },
      { icon: 'kas', title: 'Cocokkan kas per shift', desc: 'Bandingkan uang di laci dengan catatan kasir untuk melihat selisihnya.' },
    ],
  },
  // Angka di slip sama dengan tangkapan layar Tutup Kasir (`app-tutupkasir.webp`).
  kas: {
    title: 'Uang di laci kurang Rp20.000. Kurangnya di mana?',
    desc: 'Saat tutup kasir, Loka menjumlahkan modal awal, penjualan tunai, serta kas masuk dan keluar. Kasir memasukkan uang yang dihitung, dan selisihnya langsung tercatat di shift itu.',
    slip: {
      title: 'Tutup Kasir',
      shift: 'Rina Putri, Shift Pagi',
      rows: [
        { label: 'Modal awal', value: 'Rp500.000' },
        { label: 'Transaksi tunai', value: 'Rp1.320.000' },
        { label: 'Kas masuk', value: 'Rp100.000' },
        { label: 'Kas keluar', value: '-Rp75.000' },
      ],
      expected: { label: 'Kas diharapkan', value: 'Rp1.845.000' },
      counted: { label: 'Uang di laci', value: 'Rp1.825.000' },
      diff: { label: 'Kurang', value: 'Rp20.000' },
      note: 'Contoh dengan data toko demo',
    },
    gap: '20?',
    moreTitle: 'Pertanyaan lain yang bisa Anda cek sendiri',
    questions: [
      { q: 'Ramai terus, tapi untungnya berapa?', a: 'Isi modal atau resep tiap produk. Laporan menampilkan laba per produk, jadi kelihatan menu mana yang untungnya tipis.', visual: 'profit' },
      { q: 'Siapa saja yang masih punya bon?', a: 'Buku Bon merekap utang per pelanggan, lengkap dengan batas bon dan pengingat lewat WhatsApp.', visual: 'debts' },
      { q: 'Kasir mana yang paling sering batal nota?', a: 'Radar Kebocoran membandingkan batal nota, refund, diskon manual, dan selisih kas antar kasir.', visual: 'radar' },
      { q: 'Cabang sebelah laku berapa hari ini?', a: 'Buka Web Admin dari browser. Penjualan tiap outlet bisa dipantau dari sana.', visual: 'branch' },
    ],
    link: 'Lihat semua fitur kasir',
    // Angka contoh; istilahnya sama dengan di aplikasi (Laba kotor, Sisa bon, Radar Kebocoran).
    answers: {
      note: 'Angka di atas adalah contoh.',
      profit: {
        margin: 'Margin',
        thin: 'tipis',
        items: [
          { name: 'Kopi susu', profit: 'Rp10.800', margin: 60, thin: false },
          { name: 'Nasi goreng', profit: 'Rp11.500', margin: 46, thin: false },
          { name: 'Mie ayam', profit: 'Rp3.000', margin: 15, thin: true },
        ],
      },
      debts: {
        label: 'Sisa bon',
        total: 'Rp297.000',
        remind: 'Ingatkan via WhatsApp',
        items: [
          { name: 'Bu Yanti', bills: '3 nota', amount: 'Rp185.000' },
          { name: 'Pak Rudi', bills: '1 nota', amount: 'Rp72.000' },
          { name: 'Mbak Sari', bills: '1 nota', amount: 'Rp40.000' },
        ],
      },
      radar: {
        unit: 'batal',
        finding: 'Dimas sering membatalkan nota. Cek notanya, lalu tanyakan baik-baik.',
        items: [
          { name: 'Rina', voids: 2, high: false },
          { name: 'Dimas', voids: 9, high: true },
          { name: 'Ayu', voids: 1, high: false },
        ],
      },
      branch: { outlet: 'Cabang Pasar Baru', label: 'Penjualan hari ini', total: 'Rp3.158.000', count: '57 transaksi', hours: [30, 48, 62, 78, 100, 84, 58, 66, 74, 40] },
    },
  },
  sehari: {
    title: 'Satu hari di toko yang pakai Loka',
    video: { play: 'Putar', pause: 'Jeda' },
    // Layar asli toko demo "Kedai Senja" tanpa status bar; jamnya digambar di halaman.
    // `mark` = bagian yang ditandai (persen dari gambar). `shift` = di ponsel gambarnya
    // digeser melewati judul layar supaya bagian yang ditandai tidak terpotong.
    steps: [
      { time: '07.00', title: 'Buka kasir, catat modal awal', desc: 'Kasir masuk dengan PIN 4 angka, memilih shift, lalu mengisi uang modal di laci. Transaksi berikutnya tercatat ke shift itu.', image: '/images/site/sehari/buka-kasir.webp', alt: 'Beranda aplikasi dengan status Kasir Sedang Buka dan modal awal Rp500.000', video: undefined, shift: false, mark: { x: 5.6, y: 23.5, w: 44.6, h: 3.6 } },
      { time: '12.00', title: 'Pesanan makan siang masuk ke dapur', desc: 'Pesanan dari meja muncul di layar dapur. Kasir dan pelayan melihat mana yang menunggu, dimasak, dan siap diantar.', image: '/images/site/sehari/dapur.webp', alt: 'Layar Pesanan Dapur dengan pesanan yang masuk, dimasak, dan siap saji', video: '/videos/dapur.mp4', shift: false, mark: undefined },
      { time: '15.00', title: 'Cek stok sebelum pembeli yang bertanya', desc: 'Stok berkurang setiap ada penjualan, dengan peringatan saat mulai menipis. Sisa donat tinggal tiga, kelihatan langsung di daftar.', image: '/images/site/sehari/stok.webp', alt: 'Daftar menu dengan harga dan stok, Donat Gula tersisa 3', video: undefined, shift: true, mark: { x: 2.8, y: 61.7, w: 94.4, h: 9.0 } },
      { time: '21.00', title: 'Pemilik melihat jam ramai dari rumah', desc: 'Rekap 30 hari menunjukkan jam paling ramai dan paling sepi untuk mengatur jadwal karyawan. Tiap Senin pukul 08.00 WIB, Rapor Toko datang membawa nilai dan saran.', image: '/images/site/sehari/jam-ramai.webp', alt: 'Layar Jam Ramai dengan jumlah pesanan per jam, paling ramai pukul 13.00', video: undefined, shift: false, mark: { x: 5.1, y: 39.7, w: 89.8, h: 3.3 } },
    ],
  },
  mulai: {
    titleA: 'Semua fitur kasir, kurang dari',
    titleB: 'sehari',
    desc: 'per bulan untuk paket Pro. Sudah termasuk PPN dan outlet pertama.',
    items: ['Tidak ada biaya setup, per transaksi, atau per karyawan', 'Transaksi dan jumlah karyawan tanpa batas', 'Bayar tahunan cukup seharga 10 bulan'],
    note: 'Harga per hari dihitung dari 30 hari. Outlet tambahan Rp49.000 per bulan, add-on Akuntansi Rp29.000 per bulan.',
    primary: 'Coba Gratis 14 Hari',
    pricing: 'Lihat rincian harga',
    stepsTitle: 'Dibantu sampai transaksi pertama berhasil',
    steps: [
      { title: 'Daftar dan pasang aplikasi', desc: 'Pakai HP, tablet, atau PC yang sudah ada di toko.' },
      { title: 'Isi produk, harga, dan stok awal', desc: 'Belum sempat? Tim kami bantu mengisinya lewat WhatsApp.' },
      { title: 'Layani pembeli pertama', desc: 'Masa gratis 14 hari baru dihitung dari transaksi ini.' },
    ],
    help: 'Minta dibantu lewat WhatsApp',
    helpMessage: 'Halo tim Loka, saya mau dibantu setup Loka Kasir untuk toko saya.',
  },
  pasang: {
    title: 'Pasang di perangkat yang sudah ada di toko',
    desc: 'Satu akun untuk semuanya. Kasir di tablet, pelayan di HP, dan pemilik di laptop melihat data yang sama.',
    imageAlt: 'Loka Kasir di terminal kasir, mesin kasir genggam, dan tablet, dengan printer struk di sampingnya',
    devices: {
      play: 'HP dan tablet Android 8 ke atas',
      ios: 'iPhone dan iPad, iOS 15 ke atas',
      windows: 'PC dan laptop Windows 10 (1809) atau 11',
      apk: 'Mesin POS atau Android tanpa Play Store',
    },
    owner: 'Pemilik bisa memantau dari browser, tanpa memasang apa pun.',
    ownerLink: 'Lihat Web Admin',
  },
  faq: {
    title: 'Yang sering ditanyakan sebelum mulai',
    more: 'Lihat semua pertanyaan',
    // Harus sama persis dengan `question` di `data/faq/id.ts`.
    questions: [
      'Bagaimana jika koneksi internet terputus saat transaksi?',
      'Apakah bisa mencetak struk ke printer thermal?',
      'Di perangkat apa saja App Kasir bisa dijalankan?',
      'Apakah tim Loka Kasir bisa membantu setup?',
      'Apakah ada masa percobaan gratis?',
      'Bagaimana keamanan data bisnis saya?',
    ],
  },
  demo: {
    label: 'Demo kasir',
    hint: 'Ketuk menu, lalu Bayar. Ini hanya demo.',
    hintAuto: 'Contoh transaksi sedang berjalan.',
    stop: 'Hentikan',
    shop: 'Kedai Loka',
    open: 'Shift dibuka',
    order: 'Pesanan',
    items: 'item',
    empty: 'Ketuk menu untuk memulai pesanan.',
    add: 'Tambah',
    remove: 'Kurangi',
    total: 'Total',
    pay: 'Bayar',
    paid: 'Pembayaran selesai',
    paidShort: 'Lunas',
    again: 'Transaksi baru',
    thanks: 'Terima kasih!',
    cash: 'Tunai',
    products: [
      { id: 'kopi', name: 'Kopi susu', price: 18000, image: '/images/site/menu/es-kopi-susu.webp' },
      { id: 'jeruk', name: 'Es jeruk', price: 10000, image: '/images/site/menu/es-jeruk.webp' },
      { id: 'teh', name: 'Lemon tea', price: 8000, image: '/images/site/menu/es-teh-lemon.webp' },
      { id: 'mie', name: 'Mie ayam', price: 20000, image: '/images/site/menu/mie-ayam-bakso.webp' },
      { id: 'nasi', name: 'Nasi goreng', price: 25000, image: '/images/site/menu/nasi-goreng.webp' },
      { id: 'pisang', name: 'Pisang keju', price: 12000, image: '/images/site/menu/pisang-goreng.webp' },
    ],
  },
  business: {
    title: 'Pilih kasir sesuai jenis usaha Anda',
    more: 'Lihat semua fitur kasir',
    items: [
      { slug: 'kafe', title: 'Kafe & Kedai Kopi', desc: 'Atur ukuran minuman, tambahan topping, dan pesanan QR dari meja.', image: '/images/site/foto-kafe.webp' },
      { slug: 'resto', title: 'Rumah Makan & Resto', desc: 'Lihat meja yang terisi dan teruskan pesanan ke layar dapur.', image: '/images/site/foto-resto.webp' },
      { slug: 'toko', title: 'Toko & Kelontong', desc: 'Stok berkurang otomatis dan ada peringatan saat stok menipis.', image: '/images/site/foto-toko.webp' },
      { slug: 'warung', title: 'Warung & Usaha Kecil', desc: 'Catat belanja dan bon pelanggan dari HP Android.', image: '/images/site/foto-warung.webp' },
      { slug: 'gym', title: 'Gym & Fitness', desc: 'Paket member, check-in QR, kelas, dan honor coach.', image: '/images/site/foto-gym.webp' },
      { slug: 'renang', title: 'Les Renang', desc: 'Daftar online, aplikasi coach, dan catatan latihan untuk orang tua.', image: '/images/site/foto-renang.webp' },
      { slug: 'rental-ps', title: 'Rental PS & Biliar', desc: 'Timer per meja, paket jam, dan perpanjang sewa lewat QR meja.', image: '/images/site/foto-rental-ps.webp' },
      { slug: 'rental-mobil', title: 'Rental Mobil & Travel', desc: 'Papan unit, serah terima berfoto, jaminan, dan denda telat.', image: '/images/site/foto-rental-mobil.webp' },
      { slug: 'laundry', title: 'Laundry', desc: 'Nota kiloan, detail cucian, dan antrean sampai siap diambil.', image: '/images/site/foto-laundry.webp' },
      { slug: 'salon', title: 'Salon & Barbershop', desc: 'Jadwal per stylist, komisi karyawan, dan paket treatment.', image: '/images/site/foto-salon.webp' },
      { slug: 'bengkel', title: 'Bengkel & Servis HP', desc: 'Data kendaraan, antrean servis, jasa dan sparepart satu nota.', image: '/images/site/foto-bengkel.webp' },
      { slug: 'lapangan', title: 'Lapangan Olahraga', desc: 'Kalender per lapangan, tarif jam sibuk, DP, dan booking online.', image: '/images/site/foto-lapangan.webp' },
    ],
  },
};

export type HomeCopy = typeof id;
export const getHomeCopy = (locale: Locale): HomeCopy => pick<HomeCopy>({ id }, locale);
