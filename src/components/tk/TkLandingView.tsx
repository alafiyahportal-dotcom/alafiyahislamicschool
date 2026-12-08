'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  FlaskConical,
  Heart,
  HeartHandshake,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import { useBackClose } from '@/components/shared/MobileBackNavigationGuard';

export interface TeacherData {
  id: string;
  name: string;
  role: string;
  specialization?: string | null;
  photoUrl?: string | null;
  bio?: string | null;
  order: number;
}

export interface NewsData {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage?: string | null;
  author: string;
  publishedAt: string | Date;
}

export interface SchoolData {
  slug: 'tk' | 'sd' | 'smp';
  name: string;
  badgeText: string;
  tagline: string;
  primaryColor: string;
  accentColor: string;
  registrationFee: number;
  waCenterPhone: string;
  address: string;
  heroHeadline?: string;
  heroSubheadline?: string;
  heroImage?: string;
  teachers?: TeacherData[];
  newsPosts?: NewsData[];
  achievements?: any[];
}

const TK_WA_PRIMARY = '6282117835974';
const TK_WA_PRIMARY_LABEL = '082 117 835 974';
const TK_WA_SECONDARY = '6289699356863';
const TK_WA_SECONDARY_LABEL = '089 699 356 863';
const TK_INSTAGRAM = 'tkit.afiyah';

const PROGRAM_KHAS = [
  {
    no: '01',
    title: 'Pendidikan Qurani dan Diniyah',
    desc: 'Pembiasaan ibadah, hafalan Juz 30 sesuai kemampuan ananda, doa harian, hadis pendek, zikir, dan salat berjamaah.',
    icon: BookOpen,
    accent: 'from-sky-500 to-blue-600',
    bg: 'bg-sky-50 text-sky-700 border-sky-100',
    image: '/images/tk-kegiatan/berdoa-orangtua.jpg',
  },
  {
    no: '02',
    title: 'Full Day School',
    desc: 'Pembelajaran dan pembiasaan sehari penuh yang mencakup kegiatan belajar, ibadah, makan, istirahat, bermain, serta pengembangan kemandirian.',
    icon: Clock,
    accent: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    image: '/images/tk-gedung.jpg',
  },
  {
    no: '03',
    title: 'Pembelajaran STEAM',
    desc: 'Eksplorasi Science, Technology, Engineering, Art, and Mathematics melalui kegiatan bermain, praktik, pengamatan, dan percobaan sederhana.',
    icon: FlaskConical,
    accent: 'from-indigo-500 to-sky-600',
    bg: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    image: '/images/tk-kegiatan/pembelajaran-steam.jpg',
  },
  {
    no: '04',
    title: 'Outing Class dan Field Trip',
    desc: 'Pembelajaran di luar sekolah melalui kunjungan edukatif, pengenalan alam, budaya, hewan, dan lingkungan sekitar.',
    icon: Compass,
    accent: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50 text-amber-700 border-amber-100',
    image: '/images/tk-kegiatan/fun-cooking-yogya-1.jpg',
  },
  {
    no: '05',
    title: 'Nature Learning (Pembelajaran Cinta Lingkungan)',
    desc: 'Mengenal alam, tanaman, hewan, manfaat lingkungan, serta membiasakan anak merawat dan menjaga lingkungan.',
    icon: Leaf,
    accent: 'from-green-500 to-emerald-600',
    bg: 'bg-green-50 text-green-700 border-green-100',
    image: '/images/tk-kegiatan/nature-learning.jpg',
  },
  {
    no: '06',
    title: 'Experiential Learning (Belajar melalui Pengamatan Langsung)',
    desc: 'Memberikan kesempatan kepada anak untuk belajar melalui praktik, eksplorasi, pengamatan, dan pengalaman nyata.',
    icon: Sun,
    accent: 'from-cyan-500 to-sky-600',
    bg: 'bg-cyan-50 text-cyan-700 border-cyan-100',
    image: '/images/tk-kegiatan/experiential-learning.jpg',
  },
  {
    no: '07',
    title: 'Penguatan Karakter & Kemandirian',
    desc: 'Pembiasaan adab, disiplin, tanggung jawab, berbagi, peduli, dan kemampuan mengurus kebutuhan diri sendiri.',
    icon: Heart,
    accent: 'from-rose-500 to-pink-600',
    bg: 'bg-rose-50 text-rose-700 border-rose-100',
    image: '/images/tk-kegiatan/outing-damkar.jpg',
  },
  {
    no: '08',
    title: 'Pengembangan Potensi & Keunikan Anak',
    desc: 'Menghargai perbedaan kemampuan, minat, bakat, dan tahap perkembangan setiap ananda.',
    icon: Sparkles,
    accent: 'from-violet-500 to-purple-600',
    bg: 'bg-violet-50 text-violet-700 border-violet-100',
    image: '/images/tk-kegiatan/hasil-bunga-barang-bekas.jpg',
  },
  {
    no: '09',
    title: 'Kemitraan dengan Orang Tua',
    desc: 'Membangun komunikasi dan kerja sama dengan ayah dan bunda dalam mendampingi tumbuh kembang ananda.',
    icon: HeartHandshake,
    accent: 'from-teal-500 to-emerald-600',
    bg: 'bg-teal-50 text-teal-700 border-teal-100',
    image: '/images/tk-kegiatan/kegiatan-parenting-masjid.jpg',
  },
];

const RASIO_KELAS = [
  {
    kelas: 'Kelas A',
    kapasitas: 'Maksimal 15 Ananda',
    pendamping: '3 Ustadzah',
    ratioBadge: '1 : 5',
    desc: 'Pendampingan ekstra hangat bagi ananda usia awal untuk membangun rasa aman, kemandirian, dan keceriaan belajar.',
    image: '/images/tk-kelas-a-formal.jpg',
    imageAlt: 'Foto Kelas A TK IT Afiyah Majalengka bersama 3 ustadzah',
  },
  {
    kelas: 'Kelas B1',
    kapasitas: 'Maksimal 15 Ananda',
    pendamping: '2 Ustadzah',
    ratioBadge: '1 : 7,5',
    desc: 'Fokus penguatan adab, kesiapan pra-membaca, numerasi ceria, serta pembiasaan ibadah dan hafalan harian.',
    image: '/images/tk-kelas-b1-formal.jpg',
    imageAlt: 'Foto Kelas B1 TK IT Afiyah Majalengka bersama 2 ustadzah',
  },
  {
    kelas: 'Kelas B2',
    kapasitas: 'Maksimal 15 Ananda',
    pendamping: '2 Ustadzah',
    ratioBadge: '1 : 7,5',
    desc: 'Eksplorasi STEAM, proyek kreatif, kemandirian, dan kesiapan matang menuju jenjang Sekolah Dasar Islam Terpadu.',
    image: '/images/tk-kelas-b2-formal.jpg',
    imageAlt: 'Foto Kelas B2 TK IT Afiyah Majalengka bersama 2 ustadzah',
  },
];

const BIAYA_AWAL_MASUK = [
  { label: 'Pendaftaran', amount: 'Rp 200.000' },
  { label: 'SPP Bulan Juli', amount: 'Rp 300.000' },
  { label: 'Infak Gedung', amount: 'Rp 500.000' },
  { label: 'Infak Sapras', amount: 'Rp 200.000' },
  { label: 'Alat Tulis & Perlengkapan', amount: 'Rp 135.500' },
  { label: 'Buku Paket Penunjang', amount: 'Rp 333.000' },
  { label: 'Kasur', amount: 'Rp 225.000' },
  { label: 'Seragam Putri / Seragam Putra', amount: 'Rp 670.000 / Rp 540.000' },
];

const SYARAT_PENDAFTARAN = [
  'Fotokopi Akta Kelahiran (2 lembar)',
  'Fotokopi Kartu Keluarga (2 lembar)',
  'Pas Photo 3×4 (2 lembar)',
  'Usia 4–6 Tahun',
  'Membayar Uang Pendaftaran',
];

const GALLERY_CATEGORIES = [
  'Semua',
  'Ibadah & Adab',
  'STEAM & Alam',
  'Outing & Field Trip',
  'Parenting & Orang Tua',
  'Kelas & Sekolah',
] as const;

const GALLERY_ITEMS = [
  {
    src: '/images/tk-kegiatan/berdoa-orangtua.jpg',
    title: 'Berdoa untuk Kedua Orang Tua',
    category: 'Ibadah & Adab',
    desc: 'Pembiasaan adab dan doa harian ananda memohonkan kebaikan untuk kedua orang tua selepas salat berjamaah.',
  },
  {
    src: '/images/tk-kegiatan/pembelajaran-steam.jpg',
    title: 'Pembelajaran STEAM',
    category: 'STEAM & Alam',
    desc: 'Eksplorasi Science, Technology, Engineering, Art, and Mathematics melalui proyek merancang dan merakit keranjang bertingkat bersama ustadzah.',
  },
  {
    src: '/images/tk-kegiatan/nature-learning.jpg',
    title: 'Nature Learning (Pembelajaran Cinta Lingkungan)',
    category: 'STEAM & Alam',
    desc: 'Mengenal bagian akar dan tanaman melalui layar pintar, pengamatan tanaman langsung, melukis pohon, dan praktik merawat tanaman.',
  },
  {
    src: '/images/tk-kegiatan/experiential-learning.jpg',
    title: 'Experiential Learning (Belajar melalui Pengamatan Langsung)',
    category: 'STEAM & Alam',
    desc: 'Belajar melalui praktik nyata: mengenal kuman/bakteri, membiasakan cuci tangan pakai sabun, menjaga kebersihan kelas, menyapu, dan mengepel.',
  },
  {
    src: '/images/tk-kegiatan/menonton-tanaman-bunga.jpg',
    title: 'Menonton & Mengenal Manfaat Tanaman Bunga',
    category: 'STEAM & Alam',
    desc: 'Pembelajaran interaktif menggunakan layar pintar untuk mengenal berbagai jenis dan manfaat tanaman bunga.',
  },
  {
    src: '/images/tk-kegiatan/melihat-macam-bunga.jpg',
    title: 'Melihat Macam-Macam Bunga',
    category: 'STEAM & Alam',
    desc: 'Eksplorasi langsung bersama ustadzah mengamati warna, bentuk, dan aroma aneka bunga asli di dalam kelas.',
  },
  {
    src: '/images/tk-kegiatan/proses-membuat-bunga.jpg',
    title: 'Proses Cara Membuat Bunga',
    category: 'STEAM & Alam',
    desc: 'Ustadzah membimbing ananda langkah demi langkah berkreasi membuat kerajinan bunga untuk melatih motorik halus.',
  },
  {
    src: '/images/tk-kegiatan/hasil-bunga-barang-bekas.jpg',
    title: 'Hasil Membuat Bunga dari Barang Bekas',
    category: 'STEAM & Alam',
    desc: 'Kebanggaan ananda memamerkan karya bunga dari bahan daur ulang sebagai wujud pembelajaran STEAM & cinta lingkungan.',
  },
  {
    src: '/images/tk-kegiatan/fun-cooking-yogya-1.jpg',
    title: 'Outing Class: Fun Cooking di Yogya Grand Majalengka',
    category: 'Outing & Field Trip',
    desc: 'Pengalaman langsung menghias donat dan mengenal dunia kuliner dalam kegiatan Fun Cooking bersama para ustadzah.',
  },
  {
    src: '/images/tk-kegiatan/fun-cooking-yogya-2.jpg',
    title: 'Keceriaan Menghias Donat — Fun Cooking',
    category: 'Outing & Field Trip',
    desc: 'Ananda antusias menunjukkan donat hasil kreasi sendiri bersama kakak pendamping dari Yogya Grand Majalengka.',
  },
  {
    src: '/images/tk-kegiatan/fun-cooking-yogya-3.jpg',
    title: 'Kebersamaan Keluarga Besar Fun Cooking',
    category: 'Outing & Field Trip',
    desc: 'Foto bersama seluruh ananda, dewan ustadzah, dan tim penyelenggara Fun Cooking Yogya Grand Majalengka.',
  },
  {
    src: '/images/tk-kegiatan/outing-yogya-depan.jpg',
    title: 'Foto Bersama Outing Class',
    category: 'Outing & Field Trip',
    desc: 'Keceriaan seluruh ananda TK IT Afiyah dan dewan ustadzah saat kegiatan pembelajaran luar sekolah.',
  },
  {
    src: '/images/tk-kegiatan/outing-bpbd.jpg',
    title: 'Field Trip Edukatif ke BPBD Majalengka',
    category: 'Outing & Field Trip',
    desc: 'Kunjungan edukatif ke Kantor BPBD Kabupaten Majalengka untuk mengenal kesiapsiagaan dan profesi penanggulangan bencana.',
  },
  {
    src: '/images/tk-kegiatan/outing-damkar.jpg',
    title: 'Edukasi Pemadam Kebakaran (Damkar)',
    category: 'Outing & Field Trip',
    desc: 'Petugas Damkar mengenalkan perlengkapan keselamatan, helm, APAR, dan cara tanggap darurat secara ramah anak.',
  },
  {
    src: '/images/tk-kegiatan/outing-bbppi-perikanan.jpg',
    title: 'Field Trip ke UPTD BBPPI Babakan Jawa',
    category: 'Outing & Field Trip',
    desc: 'Mengenal budidaya ikan dan ekosistem perairan secara langsung di Balai Benih Pengembangan Perikanan Ikan (BBPPI).',
  },
  {
    src: '/images/tk-kegiatan/fieldtrip-satwa.jpg',
    title: 'Field Trip & Pengenalan Satwa Alam',
    category: 'Outing & Field Trip',
    desc: 'Pembelajaran cinta lingkungan (Nature Learning) dengan mengenal aneka satwa dan habitatnya di ruang terbuka.',
  },
  {
    src: '/images/tk-kegiatan/kunjungan-perpustakaan.jpg',
    title: 'Kunjungan Edukatif & Literasi Perpustakaan',
    category: 'Outing & Field Trip',
    desc: 'Menumbuhkan minat baca dan kecintaan pada buku sejak usia dini melalui kunjungan ke ruang literasi & perpustakaan.',
  },
  {
    src: '/images/tk-kegiatan/kegiatan-parenting-masjid.jpg',
    title: 'Kegiatan Parenting & Sharing Session di Masjid',
    category: 'Parenting & Orang Tua',
    desc: 'Program Parenting dan Sharing Session bersama narasumber, dewan ustadzah, dan wali murid untuk menyelaraskan pengasuhan Islami.',
  },
  {
    src: '/images/tk-kegiatan/parenting-orangtua.jpg',
    title: 'Pertemuan & Kemitraan Orang Tua Murid',
    category: 'Parenting & Orang Tua',
    desc: 'Silaturahmi dan rapat awal tahun bersama ayah bunda guna membangun komunikasi erat dalam mendampingi tumbuh kembang ananda.',
  },
  {
    src: '/images/tk-kegiatan/dewan-ustadzah.jpg',
    title: 'Dewan Ustadzah TK IT Afiyah Majalengka',
    category: 'Kelas & Sekolah',
    desc: 'Jajaran pendidik dan pembimbing TK IT Afiyah Majalengka yang mendampingi ananda dengan penuh keteladanan dan kasih sayang.',
  },
  {
    src: '/images/tk-gedung.jpg',
    title: 'Gedung & Area Bermain TK IT Afiyah',
    category: 'Kelas & Sekolah',
    desc: 'Area sekolah yang nyaman, aman, bebas asap rokok, dan ramah anak di Jl. Gerakan Koperasi, Majalengka Wetan.',
  },
  {
    src: '/images/tk-kelas-a-formal.jpg',
    title: 'Keluarga Besar Kelas A (Formal)',
    category: 'Kelas & Sekolah',
    desc: 'Ananda Kelas A bersama 3 ustadzah pendamping Tahun Periode 2026/2027.',
  },
  {
    src: '/images/tk-kelas-a-ceria.jpg',
    title: 'Keceriaan Ananda Kelas A',
    category: 'Kelas & Sekolah',
    desc: 'Momen ceria penuh kehangatan ananda Kelas A bersama para ustadzah.',
  },
  {
    src: '/images/tk-kelas-b1-formal.jpg',
    title: 'Keluarga Besar Kelas B1 (Formal)',
    category: 'Kelas & Sekolah',
    desc: 'Ananda Kelas B1 bersama 2 ustadzah pendamping Tahun Periode 2026/2027.',
  },
  {
    src: '/images/tk-kelas-b1-ceria.jpg',
    title: 'Keceriaan Ananda Kelas B1',
    category: 'Kelas & Sekolah',
    desc: 'Semangat dan ekspresi ceria ananda Kelas B1 TK IT Afiyah Majalengka.',
  },
  {
    src: '/images/tk-kelas-b2-formal.jpg',
    title: 'Keluarga Besar Kelas B2 (Formal)',
    category: 'Kelas & Sekolah',
    desc: 'Ananda Kelas B2 bersama 2 ustadzah pendamping Tahun Periode 2026/2027.',
  },
  {
    src: '/images/tk-kelas-b2-ceria.jpg',
    title: 'Keceriaan Ananda Kelas B2',
    category: 'Kelas & Sekolah',
    desc: 'Kebersamaan hangat ananda Kelas B2 TK IT Afiyah Majalengka.',
  },
];

const HERO_SLIDES = [
  {
    src: '/images/tk-gedung.jpg',
    label: 'Gedung',
    caption: 'TK IT Afiyah Majalengka • NPSN 69894516',
  },
  {
    src: '/images/tk-kegiatan/fun-cooking-yogya-1.jpg',
    label: 'Outing Class',
    caption: 'Outing Class: Fun Cooking di Yogya Grand Majalengka',
  },
  {
    src: '/images/tk-kegiatan/berdoa-orangtua.jpg',
    label: 'Ibadah',
    caption: 'Pembiasaan Adab & Berdoa untuk Kedua Orang Tua',
  },
  {
    src: '/images/tk-kegiatan/dewan-ustadzah.jpg',
    label: 'Ustadzah',
    caption: 'Dewan Ustadzah TK IT Afiyah Majalengka',
  },
];

const InstagramIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function TkLandingView({ school }: { school: SchoolData }) {
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);
  const [galleryCategory, setGalleryCategory] = useState<string>('Semua');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string; desc?: string } | null>(null);

  useBackClose(galleryCategory !== 'Semua', () => setGalleryCategory('Semua'), 'tk-gallery-cat');
  useBackClose(Boolean(lightboxImage), () => setLightboxImage(null), 'tk-lightbox');

  const filteredGallery =
    galleryCategory === 'Semua'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryCategory);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const waMessage = encodeURIComponent(
    "Assalamu'alaikum Ustadzah Panitia SPMB TK IT Afiyah Majalengka, saya ingin bertanya mengenai informasi pendaftaran murid baru Tahun Ajaran 2026/2027."
  );
  const waPrimaryUrl = `https://wa.me/${TK_WA_PRIMARY}?text=${waMessage}`;
  const waSecondaryUrl = `https://wa.me/${TK_WA_SECONDARY}?text=${waMessage}`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-sky-200 selection:text-sky-950">
      <Navbar
        schoolSlug="tk"
        schoolName="TK IT Afiyah"
      />

      {/* ─── 1. HERO SECTION ─────────────────────────────────────────────────── */}
      <section
        id="beranda"
        className="relative overflow-hidden bg-gradient-to-br from-[#073B5C] via-[#0C527D] to-[#0E7490] text-white pt-28 pb-16 sm:pt-32 sm:pb-24"
      >
        {/* Soft decorative radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sky-300/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-emerald-300/15 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              {/* Dual Logo Pill: YPIB + TK IT Afiyah */}
              <div className="inline-flex flex-wrap items-center gap-3 bg-white/12 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-2.5 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-sm shrink-0">
                    <img
                      src="/images/ypib-logo.png"
                      alt="Logo Yayasan Pendidikan Imam Bonjol (YPIB)"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-sm shrink-0">
                    <img
                      src="/images/tk-logo.png"
                      alt="Logo TK IT Afiyah Majalengka"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <div className="h-7 w-px bg-white/25 hidden sm:block" />
                <div className="text-left">
                  <p className="text-[11px] uppercase tracking-wider font-bold text-amber-200 leading-tight">
                    Yayasan Pendidikan Imam Bonjol
                  </p>
                  <p className="text-xs font-semibold text-white/95 leading-tight mt-0.5">
                    Terakreditasi BAN-PDM • NPSN 69894516
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
                  TK IT Afiyah{' '}
                  <span className="text-amber-300">Majalengka</span>
                </h1>
                <p className="text-base sm:text-lg text-sky-50/95 leading-relaxed max-w-2xl">
                  TK IT Afiyah hadir menemani setiap perkembangan yang unik melalui
                  keteladanan dan pembiasaan yang shohih.
                </p>
                <p className="text-sm sm:text-base text-sky-100/90 font-medium border-l-4 border-amber-300 pl-4 py-0.5 max-w-xl">
                  Membentuk Generasi Islam Cerdas, Terampil, dan Berakhlak Mulia
                  dengan Bermanhaj Salafush Sholeh.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#spmb"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-amber-950/20 transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  Info Biaya & SPMB 2026/2027
                </a>
                <a
                  href={waPrimaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold text-sm sm:text-base backdrop-blur-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  Tanya via WhatsApp
                </a>
              </div>

              {/* Quick Trust Facts */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
                {[
                  { label: 'Akreditasi', value: 'BAN-PDM', sub: 'Resmi Terakreditasi' },
                  { label: 'Rasio Kelas A', value: '15 : 3', sub: '3 Ustadzah / Kelas' },
                  { label: 'Sistem Belajar', value: 'Full Day', sub: 'STEAM & Nature' },
                  { label: 'Tahfidz & Adab', value: 'Juz 30', sub: 'Doa & Hadis Pendek' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm px-3.5 py-3"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-sky-200 font-semibold">
                      {item.label}
                    </p>
                    <p className="text-lg font-extrabold text-white mt-0.5 leading-tight">
                      {item.value}
                    </p>
                    <p className="text-[11px] text-sky-100/80 mt-0.5">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Showcase */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white/10 border border-white/20 p-3 backdrop-blur-md shadow-2xl">
                <div
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-900 cursor-pointer group"
                  onClick={() =>
                    setLightboxImage({
                      src: HERO_SLIDES[activeHeroIdx].src,
                      title: HERO_SLIDES[activeHeroIdx].caption,
                    })
                  }
                >
                  <img
                    src={HERO_SLIDES[activeHeroIdx].src}
                    alt={HERO_SLIDES[activeHeroIdx].caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-4">
                    <p className="text-xs sm:text-sm font-semibold text-white">
                      {HERO_SLIDES[activeHeroIdx].caption}
                    </p>
                  </div>
                  <div className="absolute top-3 right-3 rounded-full bg-black/50 p-2 text-white opacity-80 group-hover:opacity-100 transition">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                {/* Slide Selector */}
                <div className="grid grid-cols-4 gap-2 mt-3">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.label}
                      type="button"
                      onClick={() => setActiveHeroIdx(idx)}
                      className={`px-2 py-2 rounded-xl text-xs font-semibold transition-all ${
                        activeHeroIdx === idx
                          ? 'bg-amber-400 text-slate-950 shadow-sm'
                          : 'bg-white/10 text-sky-100 hover:bg-white/20'
                      }`}
                    >
                      {slide.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. TENTANG & TARGET HAFALAN ANANDA ─────────────────────────────── */}
      <section id="tentang" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Status & Identitas */}
            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-sky-50 to-emerald-50/70 border border-sky-100 p-7 sm:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  Terakreditasi BAN-PDM
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                  Menemani Tumbuh Kembang Ananda dengan Keteladanan
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  TK IT Afiyah Majalengka (NPSN <span className="font-semibold text-slate-800">69894516</span>)
                  berada di bawah naungan <span className="font-semibold text-slate-800">Yayasan Pendidikan Imam Bonjol (YPIB)</span>.
                  Kami mengintegrasikan nilai-nilai Islam dengan pembelajaran yang
                  menyenangkan, bermakna, dan berorientasi pada tahap perkembangan unik setiap anak.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-sky-200/70 flex items-center gap-3">
                <img
                  src="/images/ypib-logo.png"
                  alt="Logo YPIB"
                  className="w-11 h-11 object-contain bg-white rounded-xl p-1.5 border border-sky-100 shadow-sm"
                />
                <img
                  src="/images/tk-logo.png"
                  alt="Logo TK IT Afiyah"
                  className="w-11 h-11 object-contain bg-white rounded-xl p-1.5 border border-sky-100 shadow-sm"
                />
                <div>
                  <p className="text-xs font-bold text-slate-900">YPIB × TK IT Afiyah Majalengka</p>
                  <p className="text-xs text-slate-600">Jl. Gerakan Koperasi, Majalengka Wetan</p>
                </div>
              </div>
            </div>

            {/* Target Hafalan Ananda */}
            <div
              id="hafalan"
              className="lg:col-span-7 rounded-3xl bg-slate-900 text-white p-7 sm:p-9 relative overflow-hidden flex flex-col justify-between"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-sky-500/20 blur-3xl"
              />
              <div className="relative space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  <BookOpen className="w-4 h-4" />
                  Target Hafalan Ananda
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  Menumbuhkan Cinta Al-Qur’an Tanpa Beban, Sesuai Tahap Perkembangan
                </h2>
                <div className="space-y-4 text-slate-200 text-sm sm:text-base leading-relaxed">
                  <p>
                    Di <strong className="text-white">TK IT Afiyah</strong> tidak ditetapkan target jumlah hafalan tertentu.
                    Ananda dibimbing untuk menghafal <strong className="text-amber-300">Al-Qur’an Juz 30</strong> sesuai dengan
                    kemampuan dan tahap perkembangan masing-masing. Selain itu, pembelajaran juga
                    mencakup hafalan <strong className="text-white">doa-doa harian</strong> dan <strong className="text-white">hadis pendek</strong>.
                  </p>
                  <p>
                    Setiap ananda memiliki kemampuan dan proses menghafal yang berbeda. Kami
                    mengutamakan <strong className="text-sky-300">kecintaan terhadap Al-Qur’an</strong> serta
                    pembiasaan mengamalkan doa dan hadis dalam kehidupan sehari-hari.
                  </p>
                </div>
              </div>

              <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-3 mt-7 pt-6 border-t border-white/10">
                {[
                  { title: 'Al-Qur’an Juz 30', desc: 'Sesuai ritme & kesiapan anak' },
                  { title: 'Doa-Doa Harian', desc: 'Dibiasakan dalam keseharian' },
                  { title: 'Hadis Pendek', desc: 'Ditanamkan menjadi akhlak nyata' },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl bg-white/8 border border-white/10 p-3.5">
                    <p className="text-sm font-bold text-amber-300">{item.title}</p>
                    <p className="text-xs text-slate-300 mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. RASIO ANAK DAN USTADZAH ─────────────────────────────────────── */}
      <section id="rasio" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
              <Users className="w-3.5 h-3.5" />
              Pendampingan Optimal
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3">
              Rasio Anak dan Ustadzah
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Jumlah rombongan belajar dijaga tetap ideal agar setiap ananda mendapatkan perhatian,
              kasih sayang, dan bimbingan yang maksimal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RASIO_KELAS.map((item) => (
              <div
                key={item.kelas}
                className="rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col"
              >
                <div
                  className="relative aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer group"
                  onClick={() =>
                    setLightboxImage({
                      src: item.image,
                      title: `${item.kelas} — ${item.kapasitas} (${item.pendamping})`,
                      desc: item.desc,
                    })
                  }
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-sky-600 text-white text-xs font-bold shadow">
                    {item.kelas}
                  </div>
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 text-slate-800 text-xs font-bold shadow">
                    Rasio {item.ratioBadge}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-sky-50 text-sky-800 text-xs font-bold border border-sky-100">
                      <Users className="w-3.5 h-3.5" />
                      {item.kapasitas}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-100">
                      <Award className="w-3.5 h-3.5" />
                      {item.pendamping}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Catatan Khusus Kelas B */}
          <div className="mt-8 rounded-2xl bg-amber-50 border border-amber-200/90 p-5 sm:p-6 flex items-start gap-3.5 max-w-4xl mx-auto">
            <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-950 leading-relaxed">
              <strong>Catatan Khusus Kelas B:</strong> Apabila jumlah ananda mencapai{' '}
              <strong>20 anak</strong>, jumlah pendamping otomatis ditambah menjadi{' '}
              <strong>3 ustadzah</strong> untuk menjaga optimalisasi pendampingan dan kenyamanan
              belajar ananda.
            </p>
          </div>

          {/* Dewan Ustadzah Spotlight */}
          <div className="mt-10 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <div
                className="relative overflow-hidden rounded-2xl bg-slate-100 cursor-pointer group border border-slate-200"
                onClick={() =>
                  setLightboxImage({
                    src: '/images/tk-kegiatan/dewan-ustadzah.jpg',
                    title: 'Dewan Ustadzah TK IT Afiyah Majalengka',
                    desc: 'Jajaran pendidik dan pembimbing TK IT Afiyah Majalengka yang mendampingi ananda dengan keteladanan dan kasih sayang.',
                  })
                }
              >
                <img
                  src="/images/tk-kegiatan/dewan-ustadzah.jpg"
                  alt="Dewan Ustadzah TK IT Afiyah Majalengka"
                  className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/75 text-white text-xs font-semibold backdrop-blur-sm">
                  <ZoomIn className="w-3.5 h-3.5" />
                  Perbesar
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                Dewan Pendidik
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                Didampingi Langsung oleh Para Ustadzah yang Sabar & Berdedikasi
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Setiap kelas dibimbing oleh tim ustadzah yang hangat, sabar, dan berkomitmen menanamkan
                keteladanan adab, pembiasaan ibadah harian, serta mendampingi potensi unik masing-masing
                ananda sepanjang hari di sekolah.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {['Keteladanan Adab', 'Ramah & Sabar', 'Kemitraan Orang Tua', 'Pendampingan Full Day'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-xl bg-sky-50 text-sky-800 border border-sky-100 text-xs font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. 9 PROGRAM KHAS TK IT AFIYAH ─────────────────────────────────── */}
      <section id="programs" className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Kurikulum & Pembiasaan
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3">
              9 Program Khas TK IT Afiyah
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Mengintegrasikan nilai-nilai Islam dengan pembelajaran yang menyenangkan, bermakna,
              dan berorientasi pada perkembangan anak.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROGRAM_KHAS.map((prog) => {
              const Icon = prog.icon;
              return (
                <div
                  key={prog.no}
                  className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden hover:border-sky-300 hover:shadow-md transition-all flex flex-col"
                >
                  {prog.image && (
                    <div
                      className="relative aspect-[16/10] bg-slate-100 overflow-hidden cursor-pointer group"
                      onClick={() =>
                        setLightboxImage({
                          src: prog.image,
                          title: `Program ${prog.no} — ${prog.title}`,
                          desc: prog.desc,
                        })
                      }
                    >
                      <img
                        src={prog.image}
                        alt={prog.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span
                        className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold border shadow-sm backdrop-blur-sm ${prog.bg}`}
                      >
                        Program {prog.no}
                      </span>
                    </div>
                  )}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-2.5">
                      <div
                        className={`w-9 h-9 rounded-xl bg-gradient-to-br ${prog.accent} text-white flex items-center justify-center shadow-sm shrink-0`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        {prog.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed flex-1">{prog.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 5. SPMB, SYARAT & RINCIAN BIAYA AWAL MASUK ─────────────────────── */}
      <section
        id="spmb"
        className="py-16 sm:py-20 bg-gradient-to-b from-sky-50/70 to-white border-t border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5" />
              Sistem Penerimaan Murid Baru
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3">
              Informasi Biaya & Syarat SPMB
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Penerimaan Murid Baru mulai bulan <strong>Januari s.d. Juni 2026</strong> untuk usia
              4–6 tahun. Transparan dan ramah bagi ayah bunda.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Biaya + Syarat */}
            <div className="lg:col-span-7 space-y-6">
              {/* Rincian Biaya */}
              <div className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-gradient-to-r from-[#073B5C] to-[#0E7490] px-6 py-4 text-white flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold">Biaya Awal Masuk TK IT Afiyah</h3>
                    <p className="text-xs text-sky-100">Tahun Pelajaran 2026/2027</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
                    Resmi Brosur
                  </span>
                </div>

                <div className="divide-y divide-slate-100 px-6">
                  {BIAYA_AWAL_MASUK.map((row) => (
                    <div
                      key={row.label}
                      className="py-3.5 flex items-center justify-between gap-4 text-sm"
                    >
                      <span className="text-slate-700 font-medium">{row.label}</span>
                      <span className="font-bold text-slate-900 whitespace-nowrap">
                        {row.amount}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Total Putri & Putra */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-6 bg-slate-50 border-t border-slate-100">
                  <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-4">
                    <p className="text-xs uppercase tracking-wider text-emerald-100 font-semibold">
                      Total Biaya Putri
                    </p>
                    <p className="text-2xl font-extrabold mt-0.5">Rp 2.563.500</p>
                  </div>
                  <div className="rounded-2xl bg-gradient-to-r from-sky-600 to-blue-600 text-white p-4">
                    <p className="text-xs uppercase tracking-wider text-sky-100 font-semibold">
                      Total Biaya Putra
                    </p>
                    <p className="text-2xl font-extrabold mt-0.5">Rp 2.433.500</p>
                  </div>
                </div>
              </div>

              {/* Syarat Pendaftaran */}
              <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6">
                <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  Syarat Pendaftaran (Januari s.d. Juni 2026)
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SYARAT_PENDAFTARAN.map((syarat) => (
                    <li
                      key={syarat}
                      className="flex items-start gap-2.5 text-sm text-slate-700 bg-slate-50 rounded-xl px-3.5 py-2.5 border border-slate-100"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      <span>{syarat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={waPrimaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Daftar / Tanya via WA ({TK_WA_PRIMARY_LABEL})
                  </a>
                  <a
                    href={waSecondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-sm transition"
                  >
                    <Phone className="w-4 h-4 text-sky-600" />
                    WA 2 ({TK_WA_SECONDARY_LABEL})
                  </a>
                </div>
              </div>
            </div>

            {/* Brosur Resmi */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-4">
                <div
                  className="relative overflow-hidden rounded-2xl bg-slate-100 cursor-pointer group"
                  onClick={() =>
                    setLightboxImage({
                      src: '/images/tk-brosur-spmb.jpg',
                      title: 'Brosur Resmi SPMB TK IT Afiyah Majalengka',
                    })
                  }
                >
                  <img
                    src="/images/tk-brosur-spmb.jpg"
                    alt="Brosur Resmi SPMB TK IT Afiyah Majalengka"
                    className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/75 text-white text-xs font-semibold backdrop-blur-sm">
                    <ZoomIn className="w-3.5 h-3.5" />
                    Perbesar Brosur
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-600">
                    Brosur Resmi TK IT Afiyah Majalengka
                  </p>
                  <a
                    href="/images/tk-brosur-spmb.jpg"
                    download="Brosur-SPMB-TK-IT-Afiyah-Majalengka.jpg"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Unduh
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. GALERI KEGIATAN, KELAS & LINGKUNGAN SEKOLAH ─────────────────── */}
      <section id="galeri" className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
              Dokumentasi Resmi
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3">
              Dokumentasi Kegiatan & Galeri Sekolah
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Potret keseharian ibadah, pembelajaran STEAM, outing class, kegiatan parenting, hingga
              keluarga besar TK IT Afiyah Majalengka.
            </p>
          </div>

          {/* Filter Kategori */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-9">
            {GALLERY_CATEGORIES.map((cat) => {
              const count =
                cat === 'Semua'
                  ? GALLERY_ITEMS.length
                  : GALLERY_ITEMS.filter((i) => i.category === cat).length;
              const isActive = galleryCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all border ${
                    isActive
                      ? 'bg-sky-700 text-white border-sky-700 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-sky-300 hover:bg-sky-50'
                  }`}
                >
                  {cat}{' '}
                  <span className={`ml-1 text-[11px] ${isActive ? 'text-sky-200' : 'text-slate-400'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGallery.map((item) => (
              <div
                key={item.src}
                onClick={() => setLightboxImage(item)}
                className="group rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/80 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[11px] font-semibold backdrop-blur-sm">
                    {item.category}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">{item.title}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. KONTAK & LOKASI RESMI ───────────────────────────────────────── */}
      <section
        id="kontak"
        className="py-16 sm:py-20 bg-gradient-to-br from-[#073B5C] via-[#0C527D] to-[#0E7490] text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white/10 border border-white/20 backdrop-blur-md p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white p-1.5 shadow-sm">
                  <img
                    src="/images/ypib-logo.png"
                    alt="Logo YPIB"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="w-12 h-12 rounded-xl bg-white p-1.5 shadow-sm">
                  <img
                    src="/images/tk-logo.png"
                    alt="Logo TK IT Afiyah Majalengka"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    Yayasan Pendidikan Imam Bonjol
                  </p>
                  <h2 className="text-xl sm:text-2xl font-extrabold">
                    TK IT Afiyah Majalengka
                  </h2>
                </div>
              </div>

              <p className="text-sm sm:text-base text-sky-100 leading-relaxed max-w-2xl">
                Silakan hubungi Ustadzah Panitia SPMB untuk informasi kuota kelas, jadwal kunjungan
                sekolah, atau pendaftaran ananda.
              </p>

              <div className="space-y-2.5 text-sm text-sky-50 pt-1">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-1" />
                  <span>Jl. Gerakan Koperasi, Majalengka Wetan, Kec. Majalengka, Kab. Majalengka</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>{TK_WA_PRIMARY_LABEL} • {TK_WA_SECONDARY_LABEL}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <InstagramIcon className="w-4 h-4 text-amber-300 shrink-0" />
                  <a
                    href={`https://instagram.com/${TK_INSTAGRAM}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-amber-300 transition"
                  >
                    @{TK_INSTAGRAM}
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href={waPrimaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg transition"
              >
                <MessageCircle className="w-5 h-5" />
                Chat WhatsApp 1 ({TK_WA_PRIMARY_LABEL})
              </a>
              <a
                href={waSecondaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm transition"
              >
                <MessageCircle className="w-4 h-4" />
                Chat WhatsApp 2 ({TK_WA_SECONDARY_LABEL})
              </a>
              <a
                href={`https://instagram.com/${TK_INSTAGRAM}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-slate-950/35 hover:bg-slate-950/50 border border-white/15 text-sky-100 font-semibold text-sm transition"
              >
                <InstagramIcon className="w-4 h-4" />
                Ikuti Instagram @{TK_INSTAGRAM}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer schoolSlug="tk" />
      <StickyMobileBar schoolSlug="tk" waPhone={TK_WA_PRIMARY} schoolName="TK IT Afiyah" />

      {/* ─── LIGHTBOX MODAL ─────────────────────────────────────────────────── */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Tutup pratinjau"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[80vh] overflow-auto flex items-center justify-center bg-black">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-h-[80vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 bg-slate-900 text-white">
              <p className="font-bold text-sm sm:text-base">{lightboxImage.title}</p>
              {lightboxImage.desc && (
                <p className="text-xs sm:text-sm text-slate-300 mt-1">{lightboxImage.desc}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
