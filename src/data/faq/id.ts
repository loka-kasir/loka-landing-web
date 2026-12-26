import { IFAQ } from "@/types";
import { siteDetails } from "../siteDetails";

export const faqsId: IFAQ[] = [

  // ─── Memulai ────────────────────────────────────────────────────────────────

  {
    category: "Memulai",
    question: "Bagaimana cara mendaftar dan memulai menggunakan Loka Kasir?",
    answer:
      `Pendaftaran bisa dilakukan lewat dua jalur, dan hasilnya sama — akun yang sama bisa dipakai di mana pun:
• Lewat browser — buka ${siteDetails.dashboardUrl}/register dari laptop atau HP, tanpa memasang apa pun
• Lewat aplikasi — pasang dulu dari Google Play (Android), App Store (iPhone/iPad), atau Microsoft Store (Windows), lalu daftar di dalamnya

Isinya sama: data akun Owner, jenis bisnis Anda (FNB, Retail, atau Jasa), dan outlet pertama. Kode verifikasi dikirim ke email. Setelah itu Anda mendapat 14 hari pertama gratis dengan akses penuh — tanpa komitmen.

Urutan setup yang direkomendasikan:
1. Daftar akun dan buat outlet pertama
2. Tambah karyawan dan atur hak akses
3. Buat kategori dan tambah produk
4. Pasang aplikasi kasir di perangkat toko, lalu konfigurasikan terminalnya
5. Lakukan transaksi percobaan

Pengelolaan lanjutan (laporan, inventori, multi-outlet) bisa diakses lewat Web Admin di ${siteDetails.dashboardUrl} menggunakan akun yang sama.`,
  },
  {
    category: "Memulai",
    question: "Apa saja yang perlu disiapkan sebelum mulai beroperasi?",
    answer:
      `Sebelum kasir pertama kali transaksi, pastikan hal-hal ini sudah beres:

• Outlet sudah dibuat dan dikonfigurasi
• Terminal kasir sudah terdaftar dan terikat ke perangkat
• Minimal satu produk sudah ditambahkan dengan harga jual
• Karyawan dengan role KASIR sudah terdaftar
• Metode pembayaran yang diterima sudah diaktifkan (tunai, QRIS, dll.)

Untuk bisnis FNB: tambahkan juga data meja dan aktifkan Kitchen Display System (KDS) jika ada dapur.`,
  },
  {
    category: "Memulai",
    question: "Apakah ada masa percobaan gratis?",
    answer:
      `Ya! Setiap akun baru mendapat 14 hari gratis dengan akses penuh ke semua fitur Pro — tanpa batas transaksi, multi-outlet sampai 5 cabang, dan tanpa komitmen. Masa 14 hari dihitung sejak transaksi pertama, bukan sejak mendaftar.

Loka Kasir tidak punya paket gratis. Setelah masa trial habis, pilih paket langganan untuk terus berjualan:
• Pro — Rp 59.000/bulan atau Rp 590.000/tahun — semua fitur kasir, Analitik, Absensi, Supplier, PO, HPP, Smart Pricing, Profitabilitas, dan Loyalty. Outlet pertama termasuk.
• Add-on Akuntansi — Rp 29.000/bulan atau Rp 290.000/tahun, opsional di atas Pro: Neraca, Laba Rugi, Jurnal, dan Buku Besar otomatis dari transaksi. Biaya ini sudah mencakup server cloud, penyimpanan dan backup data, sinkronisasi, keamanan, pemeliharaan, serta pembaruan fitur.

Kalau belum berlangganan saat trial habis, akun ditutup sampai kamu berlangganan. Produk, pelanggan, riwayat transaksi, dan laporan tetap tersimpan dan bisa kamu unduh. Begitu langganan aktif, semuanya langsung terbuka lagi. Tanggal dan jam berakhirnya tertulis di menu Langganan.`,
  },
  {
    category: "Memulai",
    question: "Apa bedanya App Kasir dan Web Admin Loka Kasir?",
    answer:
      `App Kasir (mobile Android) adalah alat operasional harian untuk kasir di toko — proses order, terima pembayaran, buka/tutup shift, dan tampilkan antrian dapur (KDS). Kasir menggunakan PIN, bukan email.

Web Admin (browser) adalah pusat kendali untuk Owner, Manager, dan Admin — pantau laporan real-time, atur produk & harga, kelola karyawan, analisis HPP, dan konfigurasi sistem. Keduanya terhubung secara real-time melalui satu backend yang sama.`,
  },
  {
    category: "Memulai",
    question: "Jenis bisnis apa saja yang cocok menggunakan Loka Kasir?",
    answer:
      `Loka Kasir dirancang fleksibel untuk berbagai jenis bisnis:

• Restoran & Kafe — manajemen meja, KDS dapur, Dine-in/Take Away/Delivery
• Warung & Toko Kelontong — transaksi cepat, stok sederhana
• Retail & Fashion — variasi produk (ukuran, warna), multi-outlet
• Bakery & Minuman — BOM/resep untuk kalkulasi HPP bahan
• Bengkel & Jasa — layanan dengan komponen bahan
• Gym & Fitness — paket member, check-in QR, kelas grup, honor coach
• Les Renang — daftar online, aplikasi coach, catatan latihan untuk orang tua
• Rental PS & Biliar — timer per meja, paket jam, QR meja, promo jam malam
• Rental Mobil & Travel — papan unit, serah terima berfoto, jaminan, denda telat
• Laundry — nota kiloan, berat & jumlah potong, antrean cucian sampai diambil
• Salon & Barbershop — jadwal per stylist, komisi karyawan, paket treatment
• Bengkel & Servis HP — data kendaraan/perangkat, antrean servis, jasa & sparepart
• Lapangan Padel, Futsal & Badminton — kalender per lapangan, tarif jam sibuk, DP, booking online

Jenis bisnis menentukan alur order: Retail menggunakan INSTANT_SALE (bayar → selesai), FNB menggunakan PREPARED_ORDER (ada status dapur: PENDING → PREPARING → READY → SERVED).`,
  },

  {
    category: "Memulai",
    question: "Apakah tim Loka Kasir bisa membantu setup?",
    answer:
      `Bisa. Tim kami membantu setup secara online lewat WhatsApp, didampingi sampai transaksi pertama berhasil — dari kota mana pun.

Yang bisa kami bantu:
• Pendaftaran akun Owner dan pembuatan outlet pertama
• Input produk, kategori, harga jual, dan stok awal
• Pendaftaran karyawan beserta role dan PIN
• Pemasangan aplikasi kasir di HP/tablet/PC dan pairing printer thermal
• Pengaturan metode pembayaran, format struk, serta meja & KDS untuk FNB

Hubungi admin lewat WhatsApp untuk mulai.`,
  },

  // ─── Operasi Harian ─────────────────────────────────────────────────────────

  {
    category: "Operasi Harian",
    question: "Bagaimana Loka Kasir membantu gym mengelola member?",
    answer:
      `Jual paket member (harian, bulanan, kuota kunjungan) dari kasir; masa aktif dan sisa kunjungan terhitung otomatis.

• Check-in member dengan scan QR kartu atau QR di pintu masuk
• Cuti member, tambah hari, dan riwayat paket tercatat
• Kelas grup terjadwal dengan kuota, plus coach/personal trainer per member
• Rekap coach dan honor per sesi atau per kelas
• Halaman member online untuk cek masa aktif dan perpanjang sendiri lewat QRIS`,
  },
  {
    category: "Operasi Harian",
    question: "Apakah Loka Kasir bisa dipakai untuk les renang?",
    answer:
      `Bisa. Ada istilah Murid dan alur khusus les renang:

• Daftar online: orang tua mengisi data siswa, memilih paket dan coach, lalu bayar QRIS atau transfer bank
• Setelah daftar, orang tua dapat 2 QR: QR absen (bisa dicetak) dan QR data siswa (paket, coach, absensi, jadwal, catatan latihan)
• Aplikasi Coach: daftar murid, jadwal kelas klub & private, absen diri sendiri, scan QR murid, catatan hasil latihan tiap sesi, laporan kerja, dan slip gaji
• Jadwal private mingguan per murid tampil di jadwal coach dan halaman orang tua`,
  },
  {
    category: "Operasi Harian",
    question: "Apakah Loka Kasir bisa dipakai untuk rental PS dan biliar?",
    answer:
      `Bisa. Pilih bidang usaha Rental PS atau Biliar, lalu semua meja dijalankan dari Daftar Meja:

• Timer per meja dengan tarif per jam, paket jam, atau harga tetap
• Meja berjalan, selesai tapi belum ditagih, dan lewat waktu terlihat dalam tampilan kotak atau daftar
• Pelanggan scan QR di meja untuk mulai sewa, melihat sisa atau lama waktu, membayar paket lewat QRIS, dan minta perpanjang; kasir tinggal menerima atau menolak
• Promo berdasarkan jam dan hari (misalnya tarif malam) berlaku otomatis, harga sesi terkunci saat mulai
• Makanan dan minuman yang dipesan ke meja masuk ke Pesanan Dapur dan tagihan meja yang sama
• Opsi meja gratis hari ini dan bayar pakai saldo member dari QR

Daftar Meja untuk rental tersedia di masa percobaan dan paket Pro.`,
  },
  {
    category: "Operasi Harian",
    question: "Apakah Loka Kasir bisa dipakai untuk usaha laundry?",
    answer:
      `Bisa. Pilih bidang usaha Laundry, lalu setiap cucian dicatat di kasir dan masuk ke Antrean Pekerjaan:

• Jual layanan per kg, ons, gram, atau satuan (misalnya bed cover, jas, sepatu)
• Isi berat (kg), jumlah potong, parfum, dan estimasi selesai di nota; semuanya tercetak di struk
• Catatan per cucian, misalnya noda di kerah atau minta dilipat
• Antrean cucian dengan status Diterima → Diproses → Siap diambil → Diambil, cucian terlama tampil di atas
• Cari cucian lewat nama pelanggan, nomor nota, atau catatan
• Tanda Lunas atau Belum lunas di setiap cucian, jadi bisa bayar di muka atau saat diambil

Semua fitur bisa dicoba gratis 14 hari.`,
  },
  {
    category: "Operasi Harian",
    question: "Apakah Loka Kasir bisa dipakai untuk salon dan barbershop?",
    answer:
      `Bisa. Pilih bidang usaha Salon & Barbershop, lalu:

• Jadwal Stylist menampilkan kolom per stylist dengan slot waktu; janji pelanggan bisa memuat layanan yang dipesan
• Di kasir, pilih siapa yang mengerjakan setiap layanan
• Komisi diatur per layanan atau produk, lalu dihitung di laporan Komisi Karyawan; stylist bisa melihat Komisi Saya
• Jual paket treatment (misalnya 10x creambath); sisa sesi tersimpan atas nama pelanggan dan berkurang saat dipakai
• Jual jasa dan produk perawatan dalam satu nota

Semua fitur bisa dicoba gratis 14 hari.`,
  },
  {
    category: "Operasi Harian",
    question: "Apakah Loka Kasir bisa dipakai untuk bengkel dan servis HP?",
    answer:
      `Bisa. Pilih bidang usaha Bengkel Kendaraan atau Konter & Servis HP, lalu setiap servis dicatat di kasir dan masuk ke Antrean Pekerjaan:

• Bengkel: isi plat nomor, merk/tipe kendaraan, kilometer, dan keluhan di nota
• Servis HP: isi merk/tipe HP dan catatan kerusakan
• Jasa dan sparepart dijual dalam satu nota; stok sparepart terpotong otomatis
• Harga jasa bisa diketik saat transaksi, sesuai pekerjaan yang dilakukan
• Antrean servis dengan status Diterima → Diproses → Siap diambil → Diambil, bisa dicari lewat nama, nomor nota, atau plat
• Penawaran harga (estimasi biaya) bisa dibuat dulu, lalu diubah jadi transaksi

Semua fitur bisa dicoba gratis 14 hari.`,
  },
  {
    category: "Operasi Harian",
    question: "Apakah Loka Kasir bisa dipakai untuk sewa lapangan padel, futsal, dan badminton?",
    answer:
      `Bisa. Pilih bidang usaha Lapangan Padel, Mini Soccer / Futsal, atau Lapangan Badminton, lalu kelola semua lapangan dari Kalender Lapangan:

• Kolom per lapangan dan slot per jam; jam buka dan durasi slot diatur per lapangan
• Tarif dasar per jam, plus tarif jam sibuk berdasarkan jam dan hari yang berlaku otomatis
• Catat uang muka (DP) dan catatan di setiap booking
• Booking rutin untuk tim yang main tiap minggu
• Pindah jadwal booking dan kirim konfirmasinya lewat WhatsApp
• Link booking online: pelanggan memilih lapangan dan jam sendiri, booking ditandai Online di kalender, dan pelanggan bisa mengubah atau membatalkan lewat link (pembatalan hanya untuk booking tanpa DP)

Link booking online tersedia di masa percobaan dan paket Pro.`,
  },
  {
    category: "Operasi Harian",
    question: "Bagaimana mengelola usaha rental mobil di Loka Kasir?",
    answer:
      `Menu Rental Mobil menampilkan papan unit dengan ketersediaan 7 hari ke depan:

• Sewa harian per unit, dengan atau tanpa sopir (tarif sopir per hari otomatis)
• Serah terima dan pengembalian dengan foto kondisi: bodi, interior, dan dasbor (KM & BBM)
• Jaminan ditahan lalu dikembalikan atau dipotong untuk tagihan
• Denda telat per jam dengan toleransi, plus biaya tambahan (BBM, tol, cuci) di nota yang sama
• Jadwal ambil & kembali hari ini, serta unit yang sedang disewa atau telat`,
  },
  {
    category: "Operasi Harian",
    question: "Bagaimana alur transaksi di App Kasir sehari-hari?",
    answer:
      `Alur operasi harian kasir:

1. Buka Shift — input saldo kas awal, pilih terminal
2. Proses Transaksi — pilih produk → tentukan qty → terapkan diskon jika ada
3. Pilih Metode Bayar — sesuai metode yang diaktifkan pemilik bisnis (tunai, QRIS, kartu, transfer)
4. Konfirmasi Pembayaran — sistem hitung kembalian otomatis
5. Struk — cetak atau kirim via WhatsApp/email
6. Tutup Shift — input saldo kas akhir, lihat ringkasan shift

Seluruh proses biasanya selesai dalam 30–60 detik per transaksi.`,
  },
  {
    category: "Operasi Harian",
    question: "Apa yang dimaksud dengan Shift dan mengapa kasir wajib membuka shift?",
    answer:
      `Shift adalah sesi kerja kasir yang mencatat semua transaksi selama periode tertentu. Kasir wajib membuka shift sebelum transaksi agar:

• Setiap transaksi tercatat ke shift yang benar
• Laporan harian bisa direkap per shift (kasir A vs kasir B)
• Saldo kas bisa dicocokkan (uang masuk vs yang seharusnya)
• Owner bisa tahu kapan toko buka dan tutup

Saat tutup shift, kasir menghitung kas fisik. Sistem otomatis menghitung selisih lebih/kurang dan merekap total penjualan per metode bayar.`,
  },
  {
    category: "Operasi Harian",
    question: "Apakah kasir perlu login email setiap hari?",
    answer:
      `Tidak. Setelah perangkat terikat ke terminal kasir, kasir hanya perlu memasukkan PIN 4-digit untuk membuka sesi setiap hari. Lebih cepat, lebih aman, dan mengurangi kesalahan login di jam operasional sibuk.

PIN per karyawan bisa diatur oleh Owner atau Manager dari Web Admin.`,
  },
  {
    category: "Operasi Harian",
    question: "Bagaimana alur order untuk restoran dan kafe (FNB)?",
    answer:
      `Alur FNB dengan Kitchen Display System (KDS):

1. Kasir/Waiter pilih meja → tambah item menu → simpan order
2. Notifikasi otomatis masuk ke layar KDS di dapur
3. Koki terima order (status: PENDING)
4. Koki mulai masak (status: PREPARING)
5. Masakan siap (status: READY_TO_SERVE)
6. Waiter antar ke meja (status: SERVED)
7. Kasir proses pembayaran → transaksi COMPLETED

Status setiap item bisa dipantau real-time oleh kasir dan waiter dari App Kasir, tanpa harus bolak-balik ke dapur.`,
  },
  {
    category: "Operasi Harian",
    question: "Metode pembayaran apa saja yang didukung?",
    answer:
      `Loka Kasir mendukung berbagai metode pembayaran — tunai, QRIS, kartu debit/kredit, maupun transfer bank. Metode mana yang tersedia di kasir sepenuhnya ditentukan oleh pemilik bisnis melalui pengaturan di Web Admin.

Setiap transaksi menggunakan satu metode pembayaran. Split bill dan pembayaran multi-metode dalam satu transaksi tidak didukung.`,
  },
  {
    category: "Operasi Harian",
    question: "Bagaimana cara memberikan diskon ke pelanggan?",
    answer:
      `Ada tiga cara memberikan diskon:

• Diskon otomatis — dibuat di Web Admin, berlaku otomatis untuk produk/kategori tertentu atau seluruh transaksi, bisa dibatasi periode waktu
• Diskon manual — kasir input nominal atau persentase langsung di transaksi
• Diskon supervisor — untuk diskon besar yang butuh otorisasi, Manager/Supervisor bisa approve dengan PIN mereka tanpa kasir perlu logout

Diskon dapat dikombinasikan dalam satu transaksi.`,
  },
  {
    category: "Operasi Harian",
    question: "Bagaimana jika koneksi internet terputus saat transaksi?",
    answer:
      `App Kasir berjalan dengan mode offline otomatis. Saat internet terputus, transaksi tetap bisa diproses dan tersimpan di perangkat. Saat koneksi kembali, semua data langsung tersinkronisasi ke server dan laporan di Web Admin otomatis diperbarui.

Catatan: mode offline tidak mendukung pembayaran non-tunai yang memerlukan verifikasi online (QRIS, kartu).`,
  },
  {
    category: "Operasi Harian",
    question: "Bagaimana cara melakukan refund atau pembatalan transaksi?",
    answer:
      `• Pembatalan (Cancel) — bisa dilakukan sebelum transaksi dibayar. Stok produk dikembalikan otomatis.
• Refund — dilakukan setelah transaksi lunas. Status transaksi berubah menjadi "refunded", stok dikembalikan, dan tercatat di laporan sebagai pengembalian.

Kedua aksi ini memerlukan izin yang bisa dikonfigurasi per role. Secara default hanya Kasir ke atas yang bisa cancel, sedangkan Refund butuh otorisasi Manager.`,
  },
  {
    category: "Operasi Harian",
    question: "Apakah bisa mencetak struk ke printer thermal?",
    answer:
      `Ya. Struk dicetak otomatis setelah pembayaran selesai, atau bisa manual. Ukuran kertas (58 mm atau 80 mm) dan isi struk diatur di Pengaturan → Struk.

Cara cek printer Anda cocok:
• HP/tablet Android — printer thermal Bluetooth yang mendukung perintah ESC/POS (hampir semua printer struk 58/80 mm di pasaran). Pasangkan dulu di pengaturan Bluetooth HP, lalu pilih di Pengaturan → Printer Struk dan tekan Tes Cetak.
• PC Windows — printer apa pun yang sudah terpasang di Windows (USB maupun jaringan), asal driver-nya sudah diinstal.
• Scanner barcode USB langsung bisa dipakai di Windows, seperti keyboard.

Belum yakin? Kirim merek dan tipe printer Anda lewat WhatsApp, tim kami bantu cek sebelum Anda membeli.`,
  },

  // ─── Produk & Inventori ──────────────────────────────────────────────────────

  {
    category: "Produk & Inventori",
    question: "Bisakah satu produk punya level pedas, topping, dan pilihan panas/dingin?",
    answer:
      `Bisa, lewat Grup Ekstra. Buat grupnya sekali (misalnya Level, Topping, atau Panas/Dingin), lalu pasang ke banyak produk sekaligus.

• Atur aturan pilihnya: pilih satu, boleh beberapa, maksimal sekian, atau wajib dipilih
• Grup wajib yang belum dipilih ditandai merah di Kasir, dan tombol Tambah menyebut grup yang masih kosong, sehingga tidak ada pesanan tanpa level
• Tiap ekstra punya tombol −/+ sendiri, misalnya Snack ×3 + Telur ×1 dalam satu porsi
• Produk boleh tanpa harga sendiri ("harga dari ekstra"), cocok untuk seblak prasmanan atau minuman yang harganya ditentukan pilihan
• Modal per ekstra bisa diisi, sehingga laba tetap akurat
• Struk, PDF, WhatsApp, dan tiket dapur menulis ekstra satu per satu beserta jumlah dan harganya`,
  },
  {
    category: "Produk & Inventori",
    question: "Bagaimana cara menambah produk ke dalam sistem?",
    answer:
      `Ada dua cara menambah produk:

1. Manual — dari menu Produk di Web Admin, isi nama, kategori, harga modal, harga jual, dan opsi stok. Bisa tambah variasi (ukuran/warna/rasa) per produk.

2. Import CSV — untuk bisnis dengan banyak produk, download template CSV dari tombol "Import CSV", isi data, lalu upload sekaligus. Sistem akan buat kategori baru otomatis jika belum ada.

Setelah produk dibuat, stok awal per outlet bisa langsung diisi.`,
  },
  {
    category: "Produk & Inventori",
    question: "Apa itu variasi produk dan bagaimana cara menggunakannya?",
    answer:
      `Variasi produk adalah pilihan berbeda dari satu produk yang sama — misalnya Kopi Susu ukuran S, M, L, atau Kaos dengan berbagai warna dan ukuran. Setiap variasi punya harga dan stok tersendiri.

Cara setup:
1. Buat atribut variasi (contoh: "Ukuran" dengan opsi S, M, L)
2. Di form produk, aktifkan "Punya Variasi"
3. Harga dan stok diisi per kombinasi variasi

Di App Kasir, kasir memilih variasi langsung saat menambah item ke keranjang.`,
  },
  {
    category: "Produk & Inventori",
    question: "Bagaimana cara memantau stok yang hampir habis?",
    answer:
      `Ada dua lapisan pemantauan stok menipis:

Produk jadi (semua paket):
Setiap produk memiliki batas stok minimum yang bisa diatur per outlet. Ketika stok turun di bawah batas tersebut, muncul indikator peringatan di halaman Stok Saat Ini.

Bahan Baku (paket Pro):
Setiap bahan baku memiliki field "Stok Minimum (Alert)". Ketika stok bahan turun di bawah angka tersebut, muncul banner peringatan berwarna oranye di bagian atas halaman Bahan Baku — menampilkan daftar bahan yang perlu segera direstok beserta stok saat ini vs minimum yang ditetapkan.`,
  },
  {
    category: "Produk & Inventori",
    question: "Apa itu Bundle dan bagaimana cara membuatnya?",
    answer:
      `Bundle adalah paket yang menggabungkan beberapa produk menjadi satu harga spesial — misalnya "Paket Hemat" berisi Nasi + Lauk + Minuman dengan harga diskon dibanding beli satuan.

Cara membuat: di menu Library → Bundle, pilih produk-produk yang masuk bundle, tentukan harga bundle. Saat bundle terjual, stok masing-masing komponen produk akan berkurang sesuai komposisinya.`,
  },
  {
    category: "Produk & Inventori",
    question: "Bagaimana cara transfer stok antar outlet atau cabang?",
    answer:
      `Dari menu Transfer Stok di Web Admin:

1. Buat permintaan transfer — pilih outlet asal, outlet tujuan, produk, dan jumlah
2. Status: PENDING (menunggu konfirmasi)
3. Outlet tujuan approve transfer → status: APPROVED
4. Selesaikan transfer → status: COMPLETED
5. Stok outlet asal berkurang, stok outlet tujuan bertambah
6. Semua pergerakan tercatat di Riwayat Stok

Transfer butuh izin khusus (inventory.transfer) yang dapat dikonfigurasi per role.`,
  },

  // ─── HPP & Bahan Baku ────────────────────────────────────────────────────────

  {
    category: "HPP & Bahan Baku",
    question: "Apa itu HPP dan mengapa penting untuk bisnis saya?",
    answer:
      `HPP (Harga Pokok Penjualan) adalah total biaya bahan yang diperlukan untuk membuat satu produk. Mengetahui HPP secara akurat membantu Anda:

• Menentukan harga jual yang tidak merugi
• Mengetahui margin keuntungan riil per produk
• Mengidentifikasi produk mana yang paling menguntungkan
• Membuat keputusan bisnis berbasis data, bukan perkiraan

Tanpa HPP yang tepat, Anda mungkin menjual produk dengan harga yang terlihat menguntungkan padahal sebenarnya merugi setelah memperhitungkan biaya bahan dan overhead.`,
  },
  {
    category: "HPP & Bahan Baku",
    question: "Bagaimana cara mengelola bahan baku dan menghitung HPP otomatis?",
    answer:
      `Alur lengkap HPP di Loka Kasir:

1. Daftarkan Bahan Baku — nama, satuan (kg/liter/butir)
2. Stok Masuk — input jumlah dan harga beli per satuan
   → HPP rata-rata dihitung otomatis dengan metode Moving Average
3. Buat Resep/BOM di produk — tambahkan bahan baku dan jumlah per porsi
   → HPP Dasar produk terhitung real-time dari avg HPP × jumlah bahan
4. Atur OPEX — biaya tetap bulanan ÷ target penjualan = overhead per item
5. Rekomendasi Harga — saran harga jual otomatis: HPP + overhead + margin target`,
  },
  {
    category: "HPP & Bahan Baku",
    question: "Apa itu metode Moving Average untuk HPP?",
    answer:
      `Moving Average adalah cara menghitung HPP rata-rata yang mempertimbangkan seluruh riwayat pembelian, bukan hanya harga terakhir.

Rumusnya:
HPP Baru = (Stok Lama × HPP Lama + Jumlah Masuk × Harga Beli) ÷ (Stok Lama + Jumlah Masuk)

Contoh:
• Stok: 10 kg, HPP: Rp 12.000/kg
• Beli baru: 20 kg × Rp 14.000/kg
• HPP Baru: (10×12.000 + 20×14.000) ÷ 30 = Rp 13.333/kg

Dengan cara ini, naik-turunnya harga bahan baku tidak langsung memukul margin Anda secara ekstrem.`,
  },
  {
    category: "HPP & Bahan Baku",
    question: "Bagaimana cara membuat resep produk (BOM)?",
    answer:
      `BOM (Bill of Materials) adalah daftar bahan baku beserta jumlahnya untuk membuat satu porsi/unit produk.

Cara membuat:
1. Buka halaman edit produk di Web Admin
2. Pilih tab "Resep"
3. Cari bahan baku di kolom pencarian
4. Atur jumlah yang dibutuhkan per porsi
5. Klik Simpan Resep

Sistem langsung menampilkan HPP Dasar (total biaya bahan) secara real-time. Saat produk tersebut terjual, stok bahan baku berkurang otomatis sesuai resep.`,
  },
  {
    category: "HPP & Bahan Baku",
    question: "Apakah stok bahan baku berkurang otomatis saat ada transaksi?",
    answer:
      `Ya. Setiap kali produk dengan resep (BOM) terjual dan transaksi dibayar lunas, sistem otomatis mengurangi stok setiap bahan baku sesuai jumlah di resep × qty produk yang terjual.

Proses ini berjalan di background (asynchronous) sehingga tidak memperlambat proses pembayaran. Jika karena alasan tertentu pengurangan gagal, Owner akan mendapat notifikasi untuk rekonsiliasi manual.`,
  },
  {
    category: "HPP & Bahan Baku",
    question: "Apa itu OPEX dan bagaimana pengaruhnya ke rekomendasi harga?",
    answer:
      `OPEX (Operational Expenditure) adalah biaya tetap bulanan bisnis yang tidak langsung terkait produksi, seperti sewa tempat, gaji admin, listrik, dan internet.

Pengaturan OPEX di menu Pengaturan Keuangan:
• Total Biaya Tetap Bulanan — contoh: Rp 5.000.000
• Target Volume Penjualan — contoh: 500 item/bulan
• → Overhead per item = Rp 5.000.000 ÷ 500 = Rp 10.000

Rekomendasi harga jual = (HPP Bahan + Overhead) × (1 + Margin%)
Contoh: (Rp 20.000 + Rp 10.000) × 1,30 = Rp 39.000 → dibulatkan ke Rp 39.000`,
  },
  {
    category: "HPP & Bahan Baku",
    question: "Bagaimana cara mencatat bahan baku yang terbuang/rusak (waste)?",
    answer:
      `Di halaman Bahan Baku, klik ikon Flame (🔥) di baris bahan yang ingin dicatat waste-nya. Isi jumlah yang terbuang dan catatan alasan (contoh: kadaluarsa, tumpah).

Sistem akan:
• Mengurangi stok bahan sesuai jumlah waste
• Mencatat movement tipe WASTE di riwayat (berbeda dari stok keluar biasa)
• Mempertahankan HPP rata-rata (waste tidak mengubah avg_cost)

Catatan waste penting untuk akurasi HPP dan analisis kebocoran biaya operasional.`,
  },
  {
    category: "HPP & Bahan Baku",
    question: "Apa itu Purchase Order dan bagaimana cara menggunakannya?",
    answer:
      `Purchase Order (PO) adalah dokumen pembelian resmi ke supplier untuk bahan baku. Alurnya:

1. Tambah Supplier — nama, kontak, telepon, email
2. Buat PO — nomor PO, pilih supplier, tambah item (bahan + qty + harga)
3. Status berubah: draft → ordered (saat dikonfirmasi ke supplier)
4. Terima Barang — saat barang datang, isi qty yang diterima dan harga final
   → Stok bahan baku otomatis bertambah
   → HPP Moving Average otomatis dihitung ulang
5. Status: partial_received (sebagian) atau received (semua diterima)

PO membantu melacak riwayat pembelian, harga dari supplier berbeda, dan rekonsiliasi stok.`,
  },

  // ─── Loyalty & Pelanggan ────────────────────────────────────────────────────

  {
    category: "Loyalty & Pelanggan",
    question: "Apakah Loka Kasir punya program loyalty poin untuk pelanggan?",
    answer:
      `Ya, tersedia di paket Pro. Program Loyalty memungkinkan pelanggan mengumpulkan poin dari setiap transaksi dan menukarnya sebagai diskon di kunjungan berikutnya.

Cara kerja:
• Owner mengatur konfigurasi: berapa poin per Rp 1.000 yang dibelanjakan, nilai tukar poin (1 poin = Rp X), dan minimum poin untuk redeem
• Poin terakumulasi otomatis (atau bisa ditambah manual oleh kasir/manager)
• Saat redeem, kasir menukar poin menjadi potongan harga
• Semua riwayat poin per pelanggan tercatat di Web Admin (tambah, redeem, saldo)

Contoh: 1 poin per Rp 1.000 belanja, 1 poin = Rp 100. Pelanggan belanja Rp 50.000 → dapat 50 poin → bisa ditukar Rp 5.000 diskon.`,
  },
  {
    category: "Loyalty & Pelanggan",
    question: "Apakah database pelanggan tersedia di semua paket?",
    answer:
      `Ya. Database pelanggan (nama, telepon, email, alamat) tersedia di paket Pro — bulanan maupun tahunan — dan sudah bisa dipakai selama masa trial 14 hari.

Di paket Pro, setiap pelanggan juga memiliki saldo poin loyalty yang bisa dipantau dan dikelola langsung dari Web Admin.`,
  },

  {
    category: "Loyalty & Pelanggan",
    question: "Apakah pelanggan bisa menyimpan saldo (deposit) di toko?",
    answer:
      `Bisa, di paket Pro. Pelanggan menitipkan uang sebagai saldo, lalu memakainya untuk belanja berikutnya.

• Isi saldo lewat tunai, transfer, atau QRIS. Isi saldo tunai otomatis masuk laci kasir di shift yang sedang buka.
• Saat pelanggan bersaldo dipilih di layar bayar, muncul ajakan "Saldo bisa dipakai". Saldo boleh dipakai semua, setengah, atau nominal tertentu, sisanya dibayar tunai atau transfer. Saldo tidak pernah terpilih otomatis.
• Sisa saldo tercetak di struk.
• Pelanggan bisa cek saldo & poin sendiri lewat link WhatsApp atau QR di kartu member, yang bisa ditampilkan, disimpan sebagai gambar, atau dicetak.
• Pemilik mendapat laporan saldo pelanggan: total saldo yang dititipkan dan yang sudah dipakai.`,
  },

  // ─── Laporan & Analitik ──────────────────────────────────────────────────────

  {
    category: "Laporan & Analitik",
    question: "Apa itu Rapor Toko dan Radar Kebocoran?",
    answer:
      `Keduanya bagian dari Wawasan Pemilik di paket Pro, tersedia sejak aplikasi versi 1.46.

Rapor Toko memberi nilai 0–100 (A sampai E) dari lima pilar: penjualan, untung, menu, pelanggan, dan kontrol. Rapor baru dikirim tiap Senin pukul 08.00 WIB, lengkap dengan saran yang diurutkan dari perkiraan rupiah terbesar, misalnya:
• Barang laris yang stoknya habis
• Menu yang naik daun atau turun tajam
• Produk yang sering dibeli bersama, siap dijadikan paket
• Hari dan jam yang sepi
• Potongan harga yang terlalu besar dibanding omzet

Radar Kebocoran membandingkan batal nota, refund, diskon manual, dan selisih kas tiap kasir dengan rekan-rekannya, sehingga pola yang janggal cepat terlihat. Ada juga Rapor Kasir untuk menilai tiap kasir, dan Lab Harga untuk melihat dampak perubahan harga ke penjualan.

Bila nota dalam periode itu masih di bawah 50, rapor memberi catatan bahwa data masih tipis, dan saran pola (jam sepi, paket, diskon) baru keluar setelah datanya cukup.`,
  },
  {
    category: "Laporan & Analitik",
    question: "Apakah Loka Kasir bisa membantu menghitung pajak UMKM (PPh Final 0,5%)?",
    answer:
      `Bisa, lewat Pojok Pajak di paket Pro (khusus pemilik). Pojok Pajak menghitung PPh Final 0,5% per bulan dari omzet yang tercatat di Loka, dan Anda bisa menambahkan omzet dari luar Loka.

• Untuk wajib pajak orang pribadi, Rp500 juta pertama dalam setahun tidak dikenai pajak, dihitung kumulatif
• Berlaku untuk omzet sampai Rp4,8 miliar setahun
• Pengingat setor dikirim tiap tanggal 10, karena batas setor adalah tanggal 15 bulan berikutnya
• Masa yang sudah disetor bisa ditandai lengkap dengan NTPN

Pojok Pajak adalah alat bantu hitung, bukan nasihat pajak. Untuk kondisi khusus, tetap konsultasikan dengan konsultan pajak atau kantor pajak setempat.`,
  },

  {
    category: "Laporan & Analitik",
    question: "Laporan apa saja yang tersedia di Loka Kasir?",
    answer:
      `Semua laporan berikut tersedia di paket Pro, dan sudah bisa dicoba selama masa trial 14 hari:

• Riwayat transaksi 30 hari — cari, filter, dan lihat detail setiap transaksi
• Laporan Keuangan Shift — rekap kas per shift: kas awal, penjualan, refund, selisih kas, breakdown per metode bayar
• Export CSV — laporan transaksi dan keuangan shift bisa diunduh sebagai spreadsheet
• Analitik Lanjutan — peak hours, performa produk terlaris, perbandingan antar outlet, tren pendapatan mingguan/bulanan
• Riwayat Pergerakan Stok — semua mutasi stok: masuk, keluar, penyesuaian, waste, transfer antar outlet
• Laporan Profitabilitas HPP — per produk: Revenue, COGS, Gross Profit, Margin %
• Net Profit & Net Margin — setelah dikurangi biaya overhead (OPEX)`,
  },
  {
    category: "Laporan & Analitik",
    question: "Apa itu Laporan Profitabilitas HPP?",
    answer:
      `Laporan Profitabilitas HPP menunjukkan seberapa menguntungkan setiap produk Anda setelah memperhitungkan biaya nyata (bukan sekadar omzet).

Setiap produk ditampilkan dengan:
• Terjual — jumlah unit yang terjual dalam periode
• Revenue — total pendapatan kotor
• Total COGS — (HPP bahan + overhead/item) × jumlah terjual
• Gross Profit — Revenue dikurangi Total COGS
• Margin % — persentase keuntungan kotor

Produk ditandai berdasarkan margin: hijau (≥30%), kuning (15–30%), merah (<15%). Tersedia untuk periode 7, 30, atau 90 hari terakhir.

Catatan: laporan ini hanya akurat untuk produk yang sudah memiliki resep/BOM.`,
  },
  {
    category: "Laporan & Analitik",
    question: "Apakah laporan bisa difilter per outlet atau cabang?",
    answer:
      `Ya. Semua laporan di Web Admin mendukung filter per outlet. Pilih outlet dari dropdown di header — laporan langsung diperbarui menampilkan data outlet yang dipilih.

Untuk tampilan keseluruhan bisnis (semua outlet digabung), pilih "Semua Outlet".`,
  },
  {
    category: "Laporan & Analitik",
    question: "Bisakah laporan diekspor ke Excel atau PDF?",
    answer:
      `Ya, laporan dapat diekspor dalam format CSV langsung dari halaman laporan (tersedia di paket Pro). CSV dapat dibuka di Microsoft Excel, Google Sheets, atau aplikasi spreadsheet lainnya.

Untuk paket Pro, tersedia tambahan Export Jurnal Akuntansi dalam format double-entry (debit/kredit) yang kompatibel dengan software akuntansi seperti Accurate atau Buku Warung — memudahkan rekonsiliasi keuangan bulanan.

Fitur ekspor PDF sedang dalam pengembangan.`,
  },

  // ─── Karyawan & Hak Akses ───────────────────────────────────────────────────

  {
    category: "Karyawan & Hak Akses",
    question: "Apa saja peran (role) yang tersedia dan apa bedanya?",
    answer:
      `Loka Kasir memiliki 6 peran bawaan:

• OWNER — akses penuh ke semua fitur, termasuk RBAC dan laporan keuangan
• ADMIN — sama seperti Manager, bisa akses Web Admin lengkap
• MANAGER — akses penuh kecuali mengubah hak akses (RBAC)
• KASIR — hanya App Kasir: buka shift, transaksi, bayar. Tidak bisa lihat laporan keuangan
• WAREHOUSE — inventori lengkap (bahan baku, PO, supplier) tanpa akses POS dan laporan keuangan
• WAITERS — buat order dan kelola meja di FNB, tidak bisa proses pembayaran

Setiap peran punya default izin yang bisa dikustomisasi per bisnis.`,
  },
  {
    category: "Karyawan & Hak Akses",
    question: "Bagaimana cara mengatur hak akses secara granular per karyawan?",
    answer:
      `Di menu Pengaturan → Pengaturan Hak Akses (RBAC), Owner dapat mengaktifkan atau menonaktifkan izin spesifik per role untuk bisnis mereka.

Contoh kustomisasi:
• Izinkan KASIR melihat ringkasan shift miliknya sendiri
• Nonaktifkan kemampuan MANAGER melihat laporan keuangan lengkap
• Izinkan WAREHOUSE membuat Purchase Order tapi tidak bisa hapus supplier
• Aktifkan Supervisor Override hanya untuk MANAGER ke atas

Perubahan berlaku secara instan — tidak perlu restart atau re-login.`,
  },
  {
    category: "Karyawan & Hak Akses",
    question: "Bagaimana cara menambah karyawan baru?",
    answer:
      `Dari Web Admin → menu Karyawan:
1. Klik "Tambah Karyawan"
2. Isi nama, email, nomor telepon, dan pilih role
3. Assign ke satu atau beberapa outlet
4. Karyawan menerima email undangan dan set password

Karyawan dengan role KASIR tidak perlu email setiap hari — mereka cukup gunakan PIN setelah perangkat terikat ke terminal.`,
  },
  {
    category: "Karyawan & Hak Akses",
    question: "Apa itu Supervisor Override dan kapan digunakan?",
    answer:
      `Supervisor Override memungkinkan Manager atau Supervisor mengotorisasi aksi tertentu — seperti void transaksi atau pemberian diskon besar — langsung di perangkat kasir, tanpa kasir harus logout.

Caranya: kasir meminta otorisasi di layar → Supervisor input PIN mereka → aksi disetujui dan tercatat atas nama siapa yang mengotorisasi.

Fitur ini mencegah kasir memiliki akses berlebihan sekaligus tidak mengganggu antrian pelanggan.`,
  },

  // ─── Teknis & Langganan ─────────────────────────────────────────────────────

  {
    category: "Teknis & Langganan",
    question: "Berapa banyak outlet dan pengguna yang bisa ditambahkan?",
    answer:
      `Tergantung paket yang dipilih:

• Trial 14 hari pertama — akses Pro penuh, sampai 5 outlet
• Pro — multi-outlet tanpa batas; outlet pertama sudah termasuk harga paket, outlet tambahan dikenakan Rp 49.000/outlet/bulan

Untuk jumlah karyawan (user), semua paket tidak membatasi jumlah karyawan yang bisa didaftarkan. Pindah antara paket bulanan dan tahunan bisa dilakukan kapan saja tanpa kehilangan data.`,
  },
  {
    category: "Teknis & Langganan",
    question: "Apakah ada biaya tambahan di luar harga langganan?",
    answer:
      `Tidak ada biaya tersembunyi. Harga langganan sudah mencakup semua fitur sesuai paket, update rutin, dan bantuan teknis.

Satu-satunya biaya tambahan yang mungkin berlaku adalah outlet tambahan pada paket Pro: Rp 49.000/outlet/bulan untuk outlet ke-2 dan seterusnya. Tidak ada biaya setup, biaya per transaksi, atau biaya per karyawan.`,
  },
  {
    category: "Teknis & Langganan",
    question: "Di perangkat apa saja App Kasir bisa dijalankan?",
    answer:
      `App Kasir bisa diunduh gratis untuk tiga platform, lewat tombol "Download Aplikasi" di situs ini:
- Android (smartphone & tablet) — dari Google Play Store
- iPhone & iPad (iOS/iPadOS 15 ke atas) — dari App Store
- Windows 10/11 (PC & laptop) — dari Microsoft Store

Web Admin dapat diakses dari browser apa pun (Chrome, Safari, Firefox, Edge) di PC, laptop, atau tablet.

Untuk performa terbaik di App Kasir, disarankan menggunakan perangkat Android 8+ dengan RAM minimal 3 GB, iPhone/iPad dengan iOS 15 ke atas, atau PC/laptop Windows 10 versi 1809 ke atas.

Versi Windows-nya ringan: file unduhannya hanya sekitar 30 MB dan pemakaian RAM-nya sekitar 200 MB saat dipakai, jadi PC atau laptop lama dengan RAM 2 GB pun masih nyaman.`,
  },
  {
    category: "Teknis & Langganan",
    question: "Bagaimana keamanan data bisnis saya?",
    answer:
      `Data Anda dilindungi dengan:
• Enkripsi data dalam transit (HTTPS/TLS)
• Token JWT dengan masa berlaku terbatas untuk setiap sesi
• Autentikasi berbasis role — setiap pengguna hanya bisa mengakses data sesuai izinnya
• PIN kasir tidak disimpan sebagai plain text
• Backup data otomatis berkala

Kami tidak menjual atau berbagi data bisnis Anda kepada pihak ketiga.`,
  },
  {
    category: "Teknis & Langganan",
    question: "Bisakah saya meminta fitur baru yang belum ada di Loka Kasir?",
    answer:
      `Bisa, dan siapa pun boleh — tidak harus pelanggan berbayar. Kalau ada alur kerja di bisnis Anda yang belum terakomodasi (laporan tertentu, format struk, integrasi perangkat, dan lainnya), kirimkan usulannya lewat WhatsApp admin, Instagram @lokakasir.id, atau email help@lokakasir.id.

Sertakan nama bisnis, jenis bisnis, fitur yang dibutuhkan, dan alasan kenapa dibutuhkan — makin jelas konteksnya, makin mudah kami nilai.

Setiap usulan kami tinjau. Fitur yang paling banyak dibutuhkan dikerjakan lebih dulu dan dirilis sebagai update gratis untuk semua pengguna. Kalau kebutuhannya sangat spesifik untuk bisnis Anda, bisa kami diskusikan sebagai penyesuaian terpisah.`,
  },
  {
    category: "Teknis & Langganan",
    question: "Apakah Loka Kasir bisa diajak kerjasama?",
    answer:
      `Ya, kami terbuka untuk kerjasama dengan berbagai skala dan jenis bisnis — minimarket, supermarket, kafe, restoran, retail, grosir, hingga bisnis jasa.

Bentuk kerjasama yang bisa dibicarakan:
• Penyesuaian sistem mengikuti alur operasional bisnis Anda
• Penerapan multi-outlet untuk jaringan toko atau franchise
• Kemitraan reseller dan mitra pemasangan di daerah

Hubungi admin via WhatsApp dengan menyertakan nama bisnis, jenis bisnis, jumlah outlet, kota, dan bentuk kerjasama yang diinginkan.`,
  },
  {
    category: "Teknis & Langganan",
    question: "Bagaimana cara mendapatkan bantuan atau melaporkan masalah?",
    answer:
      `Ada beberapa cara menghubungi tim support kami:

• Email: help@lokakasir.id (respons dalam 1x24 jam kerja)
• Instagram: @lokakasir.id untuk update fitur dan tips penggunaan

Untuk pertanyaan umum, baca dokumentasi ini atau FAQ di atas. Untuk masalah teknis spesifik yang butuh penanganan cepat, hubungi via email dengan menyertakan nama bisnis dan deskripsi masalah.`,
  },
];
