// Single source of truth for official TKIT Al-Afiyah Majalengka data & media assets

export const TK_CONTACT = {
  schoolName: 'TKIT Al-Afiyah Majalengka',
  fullName: 'Taman Kanak-Kanak Islam Terpadu Al-Afiyah Majalengka',
  slogan: 'Rahmah Yaqin Bertumbuh',
  foundation: 'Yayasan Pendidikan Imam Bonjol (YPIB) Majalengka',
  npsn: '69894516',
  accreditation: 'Terakreditasi BAN-PDM',
  address: 'Jl. Gerakan Koperasi, Majalengka Wetan, Kec. Majalengka, Kab. Majalengka, Jawa Barat 45411',
  waPrimary: '6282117835974',
  waPrimaryLabel: '082 117 835 974',
  waSecondary: '6289699356863',
  waSecondaryLabel: '089 699 356 863',
  instagram: 'tkit.afiyah',
  instagramUrl: 'https://instagram.com/tkit.afiyah',
  email: 'tkit@alafiyah.id',
  spmbPeriod: 'Januari s.d. Juni 2026',
  academicYear: '2026/2027',
};

export function getTkWaUrl(phone: string = TK_CONTACT.waPrimary, customText?: string): string {
  const text =
    customText ||
    "Assalamu'alaikum Ustadzah Panitia SPMB TKIT Al-Afiyah Majalengka, saya ingin bertanya mengenai informasi pendaftaran murid baru Tahun Ajaran 2026/2027.";
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export const TK_IDENTITAS = [
  { label: 'Nama Sekolah', value: 'TKIT Al-Afiyah Majalengka' },
  { label: 'NPSN', value: '69894516' },
  { label: 'Status Akreditasi', value: 'Terakreditasi BAN-PDM' },
  { label: 'Yayasan Penyelenggara', value: 'Yayasan Pendidikan Imam Bonjol (YPIB) Majalengka' },
  { label: 'Usia Peserta Didik', value: '4–6 Tahun (Kelas A, Kelas B1, dan Kelas B2)' },
  { label: 'Sistem Pembelajaran', value: 'Full Day School • Pendidikan Qurani, STEAM, Nature & Experiential Learning' },
  { label: 'Alamat Sekolah', value: 'Jl. Gerakan Koperasi, Majalengka Wetan, Kec. Majalengka, Kab. Majalengka' },
  { label: 'Telepon / WhatsApp', value: '082 117 835 974 / 089 699 356 863' },
  { label: 'Instagram Resmi', value: '@tkit.afiyah' },
];

export const TK_RASIO_KELAS = [
  {
    kelas: 'Kelas A',
    kapasitas: 'Maksimal 15 ananda',
    pendamping: '3 ustadzah',
    image: '/images/tk-kelas-a-formal.jpg',
    imageAlt: 'Foto Kelas A TKIT Al-Afiyah Majalengka bersama 3 ustadzah',
    desc: 'Pendampingan intensif oleh 3 ustadzah untuk menumbuhkan rasa aman, kemandirian awal, dan pembiasaan ibadah harian.',
  },
  {
    kelas: 'Kelas B1',
    kapasitas: 'Maksimal 15 ananda',
    pendamping: '2 ustadzah',
    image: '/images/tk-kelas-b1-formal.jpg',
    imageAlt: 'Foto Kelas B1 TKIT Al-Afiyah Majalengka bersama 2 ustadzah',
    desc: 'Penguatan adab, hafalan Juz 30 sesuai tahap perkembangan, doa harian, hadis pendek, serta kesiapan literasi dan numerasi.',
  },
  {
    kelas: 'Kelas B2',
    kapasitas: 'Maksimal 15 ananda',
    pendamping: '2 ustadzah',
    image: '/images/tk-kelas-b2-formal.jpg',
    imageAlt: 'Foto Kelas B2 TKIT Al-Afiyah Majalengka bersama 2 ustadzah',
    desc: 'Eksplorasi STEAM, proyek kreatif, pembiasaan kemandirian, dan kesiapan melanjutkan ke jenjang Sekolah Dasar.',
  },
];

export const TK_RASIO_NOTE =
  'Khusus Kelas B, apabila jumlah ananda mencapai 20 anak, jumlah pendamping ditambah menjadi 3 ustadzah untuk menjaga optimalisasi pendampingan dan kenyamanan belajar ananda.';

export const TK_PROGRAM_KHAS = [
  {
    no: '01',
    title: 'Pendidikan Qurani dan Diniyah',
    desc: 'Pembiasaan ibadah, hafalan Juz 30 sesuai kemampuan ananda, doa harian, hadis pendek, zikir, dan salat berjamaah.',
    image: '/images/tk-kegiatan/pembiasaan-sholat-dzuhur.jpg',
  },
  {
    no: '02',
    title: 'Full Day School',
    desc: 'Pembelajaran dan pembiasaan sehari penuh yang mencakup kegiatan belajar, ibadah, makan, istirahat, bermain, serta pengembangan kemandirian.',
    image: '/images/tk-kegiatan/full-day-school.jpg',
  },
  {
    no: '03',
    title: 'Pembelajaran STEAM',
    desc: 'Eksplorasi Science, Technology, Engineering, Art, and Mathematics melalui kegiatan bermain, praktik, pengamatan, dan percobaan sederhana.',
    image: '/images/tk-kegiatan/pembelajaran-steam.jpg',
  },
  {
    no: '04',
    title: 'Outing Class dan Field Trip',
    desc: 'Pembelajaran di luar sekolah melalui kunjungan edukatif, pengenalan alam, budaya, hewan, dan lingkungan sekitar.',
    image: '/images/tk-kegiatan/fun-cooking-yogya-1.jpg',
  },
  {
    no: '05',
    title: 'Nature Learning (Pembelajaran Cinta Lingkungan)',
    desc: 'Mengenal alam, tanaman, hewan, manfaat lingkungan, serta membiasakan anak merawat dan menjaga lingkungan.',
    image: '/images/tk-kegiatan/nature-learning.jpg',
  },
  {
    no: '06',
    title: 'Experiential Learning (Belajar melalui Pengalaman Langsung)',
    desc: 'Memberikan kesempatan kepada anak untuk belajar melalui praktik, eksplorasi, pengamatan, dan pengalaman nyata.',
    image: '/images/tk-kegiatan/experiential-learning.jpg',
  },
  {
    no: '07',
    title: 'Penguatan Karakter dan Kemandirian',
    desc: 'Pembiasaan adab, disiplin, tanggung jawab, berbagi, peduli, dan kemampuan mengurus kebutuhan diri sendiri.',
    image: '/images/tk-kegiatan/berdoa-orangtua.jpg',
  },
  {
    no: '08',
    title: 'Pengembangan Potensi dan Keunikan Anak',
    desc: 'Menghargai perbedaan kemampuan, minat, bakat, dan tahap perkembangan setiap ananda.',
    image: '/images/tk-kegiatan/hasil-bunga-barang-bekas.jpg',
  },
  {
    no: '09',
    title: 'Kemitraan dengan Orang Tua',
    desc: 'Membangun komunikasi dan kerja sama dengan ayah dan bunda dalam mendampingi tumbuh kembang ananda.',
    image: '/images/tk-kegiatan/kegiatan-parenting-masjid.jpg',
  },
];

export const TK_BIAYA_AWAL_MASUK = [
  { label: 'Pendaftaran', amount: 'Rp 200.000' },
  { label: 'SPP Bulan Juli', amount: 'Rp 300.000' },
  { label: 'Infak Gedung', amount: 'Rp 500.000' },
  { label: 'Infak Sapras', amount: 'Rp 200.000' },
  { label: 'Alat Tulis & Perlengkapan', amount: 'Rp 135.500' },
  { label: 'Buku Paket Penunjang', amount: 'Rp 333.000' },
  { label: 'Kasur', amount: 'Rp 225.000' },
  { label: 'Seragam Putri', amount: 'Rp 670.000' },
  { label: 'Seragam Putra', amount: 'Rp 540.000' },
];

export const TK_SYARAT_PENDAFTARAN = [
  'Fotokopi Akta Kelahiran (2 lembar)',
  'Fotokopi Kartu Keluarga (2 lembar)',
  'Pas Photo 3×4 (2 lembar)',
  'Usia 4–6 Tahun',
  'Membayar Uang Pendaftaran',
];

export const TK_FASILITAS_SUMMARY = [
  {
    label: 'Ruang Kelas Ber-AC',
    value: '3 Ruang Kelas (Kelas A, Kelas B1, dan Kelas B2)',
    desc: 'Seluruh ruang kelas dilengkapi pendingin udara (AC) agar ananda belajar, beribadah, dan beristirahat dengan sejuk dan nyaman.',
  },
  {
    label: 'Kamar Mandi Terpisah',
    value: '2 Ikhwan, 2 Akhwat, dan 1 Kamar Mandi Luar',
    desc: 'Kamar mandi bersih dan terpisah antara putra dan putri, ditambah 1 kamar mandi luar untuk kemudahan aktivitas.',
  },
  {
    label: 'Tempat Wudhu & Cuci Tangan',
    value: 'Area Wudhu Khusus & Wastafel Anak',
    desc: 'Dilengkapi tempat wudhu dan tempat cuci tangan dengan sabun untuk membiasakan adab bersuci dan kebersihan harian.',
  },
  {
    label: 'Area Bermain & Gerak',
    value: 'Luas, Aman, dan Nyaman untuk Anak Bebas Bergerak',
    desc: 'Halaman dalam beratap dan berpagar aman dengan permainan perosotan, panjatan, serta layar interaktif untuk eksplorasi anak.',
  },
];

export const TK_FASILITAS_PHOTOS = [
  {
    src: '/images/tk-fasilitas/ruang-kelas-ac.jpg',
    title: 'Akses 3 Ruang Kelas Ber-AC (Kelas A, B1, B2) & Layar Interaktif',
    desc: 'Ruang utama yang luas, sejuk ber-AC, dilengkapi smart TV interaktif serta akses langsung menuju Kelas A, B1, dan B2.',
  },
  {
    src: '/images/tk-fasilitas/area-bermain-luas.jpg',
    title: 'Area Bermain Luas, Aman & Nyaman',
    desc: 'Area dalam beratap dan berpagar yang lapang sehingga anak-anak bebas bergerak, bermain, dan beraktivitas dengan aman.',
  },
  {
    src: '/images/tk-fasilitas/playground.jpg',
    title: 'Wahana Panjatan & Perosotan Ramah Anak',
    desc: 'Sarana bermain motorik kasar yang aman dan terpantau langsung oleh para ustadzah.',
  },
  {
    src: '/images/tk-fasilitas/selasar-kelas.jpg',
    title: 'Selasar Dalam & Sudut Bermain Perosotan',
    desc: 'Selasar kelas yang bersih, rapi, dan sejuk untuk aktivitas bermain sekaligus perpindahan antar ruang belajar.',
  },
  {
    src: '/images/tk-fasilitas/teras-rak-sepatu.jpg',
    title: 'Teras Sekolah, Rak Sepatu & Pembiasaan Rapi',
    desc: 'Area masuk kelas dengan rak sepatu tersendiri untuk melatih kemandirian dan kerapian ananda sejak tiba di sekolah.',
  },
  {
    src: '/images/tk-fasilitas/kamar-mandi-ikhwan.jpg',
    title: 'Kamar Mandi & Tempat Wudhu Ikhwan (2 Bilik)',
    desc: '2 bilik kamar mandi khusus ikhwan (putra) dilengkapi deretan keran tempat wudhu yang bersih dan nyaman untuk pembiasaan ibadah harian.',
  },
  {
    src: '/images/tk-fasilitas/kamar-mandi-akhwat.jpg',
    title: 'Kamar Mandi Akhwat (2 Bilik Terpisah)',
    desc: '2 bilik kamar mandi khusus akhwat (putri) yang terpisah, bersih, dan terjaga kenyamanannya bagi ananda.',
  },
  {
    src: '/images/tk-fasilitas/tempat-wudhu-km.jpg',
    title: 'Tempat Wudhu & Kamar Mandi Luar (1 Bilik)',
    desc: 'Dilengkapi 1 kamar mandi luar beserta tempat wudhu tambahan yang mudah diakses saat ananda beraktivitas di area bermain.',
  },
  {
    src: '/images/tk-fasilitas/cuci-tangan.jpg',
    title: 'Tempat Cuci Tangan Anak',
    desc: 'Deretan wastafel cuci tangan setinggi anak yang dilengkapi sabun untuk menjaga kebersihan sebelum makan dan selepas bermain.',
  },
];

export const TK_GALLERY_CATEGORIES = [
  'Semua',
  'Ibadah & Full Day',
  'STEAM & Alam',
  'Outing & Field Trip',
  'Parenting & Orang Tua',
  'Fasilitas & Ruangan',
  'Kelas & Sekolah',
] as const;

export interface TkGalleryItem {
  src: string;
  title: string;
  category: (typeof TK_GALLERY_CATEGORIES)[number];
  desc: string;
}

export const TK_GALLERY_ITEMS: TkGalleryItem[] = [
  {
    src: '/images/tk-kegiatan/pembiasaan-sholat-dzuhur.jpg',
    title: 'Pengenalan Pembiasaan Sholat Dzuhur',
    category: 'Ibadah & Full Day',
    desc: 'Pembiasaan sholat dzuhur berjamaah di kelas untuk menanamkan kecintaan ibadah sejak usia dini.',
  },
  {
    src: '/images/tk-kegiatan/berdoa-orangtua.jpg',
    title: 'Berdoa untuk Kedua Orang Tua',
    category: 'Ibadah & Full Day',
    desc: 'Pembiasaan mengangkat tangan dan membaca doa untuk kedua orang tua setiap hari di sekolah.',
  },
  {
    src: '/images/tk-kegiatan/full-day-school.jpg',
    title: 'Full Day School',
    category: 'Ibadah & Full Day',
    desc: 'Kegiatan istirahat siang yang nyaman di ruang kelas bersama pendampingan ustadzah dalam program Full Day School.',
  },
  {
    src: '/images/tk-kegiatan/pembelajaran-steam.jpg',
    title: 'Pembelajaran STEAM',
    category: 'STEAM & Alam',
    desc: 'Eksplorasi Science, Technology, Engineering, Art, and Mathematics melalui proyek merancang dan merakit bersama ustadzah.',
  },
  {
    src: '/images/tk-kegiatan/nature-learning.jpg',
    title: 'Nature Learning (Pembelajaran Cinta Lingkungan)',
    category: 'STEAM & Alam',
    desc: 'Mengenal bagian akar dan tanaman, pengamatan langsung, melukis pohon, serta praktik merawat tanaman.',
  },
  {
    src: '/images/tk-kegiatan/experiential-learning.jpg',
    title: 'Experiential Learning (Belajar melalui Pengamatan Langsung)',
    category: 'STEAM & Alam',
    desc: 'Belajar melalui praktik nyata: mengenal kebersihan tangan, mencuci tangan pakai sabun, dan merawat kebersihan kelas.',
  },
  {
    src: '/images/tk-kegiatan/menonton-tanaman-bunga.jpg',
    title: 'Menonton Tanaman Bunga',
    category: 'STEAM & Alam',
    desc: 'Mengenal manfaat dan ragam tanaman bunga melalui tayangan edukatif di layar kelas.',
  },
  {
    src: '/images/tk-kegiatan/melihat-macam-bunga.jpg',
    title: 'Melihat Macam-Macam Bunga',
    category: 'STEAM & Alam',
    desc: 'Mengamati warna, bentuk, dan jenis bunga asli secara langsung bersama ustadzah.',
  },
  {
    src: '/images/tk-kegiatan/proses-membuat-bunga.jpg',
    title: 'Proses Cara Membuat Bunga',
    category: 'STEAM & Alam',
    desc: 'Ustadzah memperagakan langkah membuat kerajinan bunga sebelum ananda berkreasi secara mandiri.',
  },
  {
    src: '/images/tk-kegiatan/hasil-bunga-barang-bekas.jpg',
    title: 'Hasil Membuat Bunga dari Barang Bekas',
    category: 'STEAM & Alam',
    desc: 'Hasil karya bunga buatan ananda dari bahan daur ulang sebagai pembiasaan kreatif dan peduli lingkungan.',
  },
  {
    src: '/images/tk-kegiatan/fun-cooking-yogya-1.jpg',
    title: 'Outing Class: Fun Cooking di Yogya Grand Majalengka',
    category: 'Outing & Field Trip',
    desc: 'Kegiatan Fun Cooking menghias donat untuk melatih motorik, kemandirian, dan pengalaman belajar di luar kelas.',
  },
  {
    src: '/images/tk-kegiatan/fun-cooking-yogya-2.jpg',
    title: 'Keceriaan Menghias Donat — Fun Cooking',
    category: 'Outing & Field Trip',
    desc: 'Ananda menunjukkan hasil donat kreasi sendiri bersama tim pendamping Yogya Grand Majalengka.',
  },
  {
    src: '/images/tk-kegiatan/fun-cooking-yogya-3.jpg',
    title: 'Kebersamaan Keluarga Besar Fun Cooking',
    category: 'Outing & Field Trip',
    desc: 'Foto bersama seluruh ananda, dewan ustadzah, dan tim penyelenggara Fun Cooking.',
  },
  {
    src: '/images/tk-kegiatan/outing-yogya-depan.jpg',
    title: 'Foto Bersama Outing Class',
    category: 'Outing & Field Trip',
    desc: 'Kebersamaan seluruh ananda TKIT Al-Afiyah dan para ustadzah pada agenda kunjungan edukatif.',
  },
  {
    src: '/images/tk-kegiatan/outing-bpbd.jpg',
    title: 'Field Trip ke BPBD Majalengka',
    category: 'Outing & Field Trip',
    desc: 'Kunjungan edukatif ke Kantor BPBD Kabupaten Majalengka mengenal kesiapsiagaan bencana.',
  },
  {
    src: '/images/tk-kegiatan/outing-damkar.jpg',
    title: 'Edukasi Pemadam Kebakaran (Damkar)',
    category: 'Outing & Field Trip',
    desc: 'Pengenalan peralatan keselamatan dan profesi pemadam kebakaran bersama petugas Damkar.',
  },
  {
    src: '/images/tk-kegiatan/outing-bbppi-perikanan.jpg',
    title: 'Field Trip ke UPTD BBPPI Babakan Jawa',
    category: 'Outing & Field Trip',
    desc: 'Kunjungan pengenalan perikanan dan lingkungan air di UPTD BBPPI Babakan Jawa.',
  },
  {
    src: '/images/tk-kegiatan/fieldtrip-satwa.jpg',
    title: 'Field Trip & Pengenalan Satwa Alam',
    category: 'Outing & Field Trip',
    desc: 'Pengenalan aneka satwa dan alam terbuka bersama dewan ustadzah.',
  },
  {
    src: '/images/tk-kegiatan/kunjungan-perpustakaan.jpg',
    title: 'Kunjungan Edukatif & Literasi Perpustakaan',
    category: 'Outing & Field Trip',
    desc: 'Menumbuhkan minat membaca sejak usia dini melalui kunjungan ke ruang literasi perpustakaan.',
  },
  {
    src: '/images/tk-kegiatan/kegiatan-parenting-masjid.jpg',
    title: 'Kegiatan Parenting di Masjid',
    category: 'Parenting & Orang Tua',
    desc: 'Sharing session dan kegiatan parenting bersama narasumber, dewan ustadzah, dan orang tua murid.',
  },
  {
    src: '/images/tk-kegiatan/parenting-orangtua.jpg',
    title: 'Pertemuan & Kemitraan Orang Tua Murid',
    category: 'Parenting & Orang Tua',
    desc: 'Rapat awal tahun dan koordinasi antara sekolah dengan ayah bunda dalam mendampingi ananda.',
  },
  {
    src: '/images/tk-fasilitas/ruang-kelas-ac.jpg',
    title: 'Ruang Utama & 3 Kelas Ber-AC (Kelas A, B1, B2)',
    category: 'Fasilitas & Ruangan',
    desc: 'Seluruh ruang kelas ber-AC dilengkapi layar pintar interaktif serta akses luas dan nyaman.',
  },
  {
    src: '/images/tk-fasilitas/area-bermain-luas.jpg',
    title: 'Area Bermain Luas & Aman (Anak Bebas Bergerak)',
    category: 'Fasilitas & Ruangan',
    desc: 'Ruang bermain dalam yang lapang, beratap, dan berpagar aman sehingga ananda bebas bergerak.',
  },
  {
    src: '/images/tk-fasilitas/playground.jpg',
    title: 'Wahana Panjatan & Perosotan Anak',
    category: 'Fasilitas & Ruangan',
    desc: 'Permainan motorik kasar ramah anak di area dalam sekolah yang teduh dan terpantau.',
  },
  {
    src: '/images/tk-fasilitas/selasar-kelas.jpg',
    title: 'Selasar Kelas & Perosotan Dalam',
    category: 'Fasilitas & Ruangan',
    desc: 'Selasar bersih dan nyaman yang menghubungkan ruang Kelas A, B1, dan B2.',
  },
  {
    src: '/images/tk-fasilitas/teras-rak-sepatu.jpg',
    title: 'Teras Depan & Rak Sepatu Anak',
    category: 'Fasilitas & Ruangan',
    desc: 'Pembiasaan kerapian dan kemandirian ananda menata alas kaki sebelum memasuki area kelas.',
  },
  {
    src: '/images/tk-fasilitas/kamar-mandi-ikhwan.jpg',
    title: 'Kamar Mandi & Tempat Wudhu Ikhwan (2 Bilik)',
    category: 'Fasilitas & Ruangan',
    desc: '2 bilik kamar mandi khusus ikhwan dilengkapi deretan keran tempat wudhu untuk pembiasaan ibadah harian.',
  },
  {
    src: '/images/tk-fasilitas/kamar-mandi-akhwat.jpg',
    title: 'Kamar Mandi Akhwat (2 Bilik Terpisah)',
    category: 'Fasilitas & Ruangan',
    desc: '2 bilik kamar mandi khusus akhwat yang bersih dan terpisah untuk kenyamanan ananda.',
  },
  {
    src: '/images/tk-fasilitas/tempat-wudhu-km.jpg',
    title: 'Tempat Wudhu & Kamar Mandi Luar (1 Bilik)',
    category: 'Fasilitas & Ruangan',
    desc: 'Kamar mandi luar serta tempat wudhu tambahan yang mudah diakses dari area bermain anak.',
  },
  {
    src: '/images/tk-fasilitas/cuci-tangan.jpg',
    title: 'Tempat Cuci Tangan (Wastafel Anak)',
    category: 'Fasilitas & Ruangan',
    desc: 'Wastafel cuci tangan dengan sabun agar ananda terbiasa hidup bersih dan sehat setiap hari.',
  },
  {
    src: '/images/tk-kegiatan/dewan-ustadzah.jpg',
    title: 'Dewan Ustadzah TKIT Al-Afiyah Majalengka',
    category: 'Kelas & Sekolah',
    desc: 'Jajaran ustadzah dan pendidik TKIT Al-Afiyah Majalengka Tahun Periode 2026/2027.',
  },
  {
    src: '/images/tk-gedung.jpg',
    title: 'Gedung TKIT Al-Afiyah Majalengka',
    category: 'Kelas & Sekolah',
    desc: 'Lingkungan sekolah TKIT Al-Afiyah Majalengka di Jl. Gerakan Koperasi, Majalengka Wetan.',
  },
  {
    src: '/images/tk-kelas-a-formal.jpg',
    title: 'Kelas A (Formal)',
    category: 'Kelas & Sekolah',
    desc: 'Ananda Kelas A bersama 3 ustadzah pendamping Tahun Periode 2026/2027.',
  },
  {
    src: '/images/tk-kelas-a-ceria.jpg',
    title: 'Kelas A (Ceria)',
    category: 'Kelas & Sekolah',
    desc: 'Keceriaan ananda Kelas A TKIT Al-Afiyah Majalengka.',
  },
  {
    src: '/images/tk-kelas-b1-formal.jpg',
    title: 'Kelas B1 (Formal)',
    category: 'Kelas & Sekolah',
    desc: 'Ananda Kelas B1 bersama 2 ustadzah pendamping Tahun Periode 2026/2027.',
  },
  {
    src: '/images/tk-kelas-b1-ceria.jpg',
    title: 'Kelas B1 (Ceria)',
    category: 'Kelas & Sekolah',
    desc: 'Keceriaan ananda Kelas B1 TKIT Al-Afiyah Majalengka.',
  },
  {
    src: '/images/tk-kelas-b2-formal.jpg',
    title: 'Kelas B2 (Formal)',
    category: 'Kelas & Sekolah',
    desc: 'Ananda Kelas B2 bersama 2 ustadzah pendamping Tahun Periode 2026/2027.',
  },
  {
    src: '/images/tk-kelas-b2-ceria.jpg',
    title: 'Kelas B2 (Ceria)',
    category: 'Kelas & Sekolah',
    desc: 'Keceriaan ananda Kelas B2 TKIT Al-Afiyah Majalengka.',
  },
];
