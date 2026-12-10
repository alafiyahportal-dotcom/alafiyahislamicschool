'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import CampusLocationMapSection from '@/components/landing/CampusLocationMapSection';
import TkNewsListClient from '@/components/tk/TkNewsListClient';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  X,
} from 'lucide-react';
import { useBackClose } from '@/components/shared/MobileBackNavigationGuard';
import {
  TK_CONTACT,
  TK_FASILITAS_PHOTOS,
  TK_FASILITAS_SUMMARY,
  TK_PROGRAM_KHAS,
  TK_RASIO_KELAS,
  TK_RASIO_NOTE,
  TK_GALLERY_ITEMS,
  getTkWaUrl,
} from '@/lib/tk-data';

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

const HERO_SLIDES = [
  {
    id: 'tk-hero-1',
    src: '/images/tk-gedung.jpg',
    alt: 'Gedung TK IT Afiyah Majalengka',
  },
  {
    id: 'tk-hero-2',
    src: '/images/tk-kegiatan/pembiasaan-sholat-dzuhur.jpg',
    alt: 'Pengenalan Pembiasaan Sholat Dzuhur TK IT Afiyah',
  },
  {
    id: 'tk-hero-3',
    src: '/images/tk-kegiatan/fun-cooking-yogya-1.jpg',
    alt: 'Outing Class Fun Cooking TK IT Afiyah Majalengka',
  },
  {
    id: 'tk-hero-4',
    src: '/images/tk-kegiatan/full-day-school.jpg',
    alt: 'Program Full Day School TK IT Afiyah Majalengka',
  },
];

function TkFeatureIllustration({
  type,
}: {
  type: 'school' | 'curriculum' | 'quran' | 'teachers';
}) {
  if (type === 'school') {
    return (
      <svg className="w-14 h-14 mx-auto" viewBox="0 0 64 64" fill="none">
        <path d="M8 22L32 12L56 22H8Z" fill="#F5B82E" />
        <rect x="10" y="22" width="44" height="30" rx="2" fill="#073B5C" />
        <path d="M22 26L32 18L42 26H22Z" fill="#F5B82E" />
        <rect x="25" y="28" width="3" height="16" fill="#E2E8F0" />
        <rect x="30.5" y="28" width="3" height="16" fill="#E2E8F0" />
        <rect x="36" y="28" width="3" height="16" fill="#E2E8F0" />
        <rect x="21" y="44" width="22" height="4" fill="#F5B82E" />
        <rect x="18" y="48" width="28" height="4" fill="#CBD5E1" />
      </svg>
    );
  }
  if (type === 'curriculum') {
    return (
      <svg className="w-14 h-14 mx-auto" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="20" r="9" fill="#38BDF8" />
        <path
          d="M26 16C28 14 33 15 35 18C37 21 34 25 30 25C27 25 25 20 26 16Z"
          fill="#073B5C"
        />
        <path
          d="M23 20A9 9 0 0 0 41 20"
          stroke="#073B5C"
          strokeWidth="2.5"
          fill="none"
        />
        <rect x="30.5" y="29" width="3" height="5" fill="#073B5C" />
        <rect x="25" y="33" width="14" height="2.5" rx="1" fill="#073B5C" />
        <rect x="16" y="36" width="32" height="7" rx="2" fill="#F5B82E" />
        <rect x="18" y="38" width="26" height="3" fill="#FFFFFF" />
        <rect x="14" y="45" width="36" height="7" rx="2" fill="#073B5C" />
        <rect x="16" y="47" width="30" height="3" fill="#FFFFFF" />
      </svg>
    );
  }
  if (type === 'quran') {
    return (
      <svg className="w-14 h-14 mx-auto" viewBox="0 0 64 64" fill="none">
        <circle
          cx="32"
          cy="18"
          r="9"
          fill="#F5B82E"
          stroke="#D97706"
          strokeWidth="2"
        />
        <path
          d="M32 13L33.6 16.4L37.3 16.9L34.6 19.5L35.3 23.2L32 21.4L28.7 23.2L29.4 19.5L26.7 16.9L30.4 16.4L32 13Z"
          fill="#FFFFFF"
        />
        <path
          d="M11 31C11 29.5 12.2 28.5 13.7 28.7L31 32V52L13.2 48.2C11.9 47.9 11 46.8 11 45.5V31Z"
          fill="#073B5C"
        />
        <path
          d="M53 31C53 29.5 51.8 28.5 50.3 28.7L33 32V52L50.8 48.2C52.1 47.9 53 46.8 53 45.5V31Z"
          fill="#0C527D"
        />
        <path
          d="M15 33.5L28 36V47.5L15 44.8V33.5Z"
          fill="#FFFFFF"
          fillOpacity="0.92"
        />
        <path
          d="M49 33.5L36 36V47.5L49 44.8V33.5Z"
          fill="#FFFFFF"
          fillOpacity="0.92"
        />
        <rect x="29.5" y="31.5" width="5" height="21.5" rx="1.5" fill="#F5B82E" />
      </svg>
    );
  }
  return (
    <svg className="w-14 h-14 mx-auto" viewBox="0 0 64 64" fill="none">
      <circle cx="19" cy="24" r="5.5" fill="#FDBA74" />
      <path d="M13 24C13 17.5 25 17.5 25 25V29H13V24Z" fill="#073B5C" />
      <circle cx="19" cy="24" r="3.6" fill="#FDBA74" />
      <path
        d="M10 48C10 40 14 36 19 36C24 36 28 40 28 48H10Z"
        fill="#0C527D"
      />
      <circle cx="45" cy="24" r="5.5" fill="#FDBA74" />
      <path d="M39 24C39 17.5 51 17.5 51 25V29H39V24Z" fill="#073B5C" />
      <circle cx="45" cy="24" r="3.6" fill="#FDBA74" />
      <path
        d="M36 48C36 40 40 36 45 36C50 36 54 40 54 48H36Z"
        fill="#0C527D"
      />
      <path d="M24 21C24 13 40 13 40 22V28H24V21Z" fill="#073B5C" />
      <circle cx="32" cy="21" r="4.6" fill="#FDBA74" />
      <path
        d="M20 50C20 40 25 34 32 34C39 34 44 40 44 50H20Z"
        fill="#F5B82E"
      />
      <path
        d="M28 34L32 43L36 34"
        stroke="#073B5C"
        strokeWidth="2.5"
        fill="none"
      />
    </svg>
  );
}

const FEATURE_STRIP = [
  {
    title: 'TERAKREDITASI BAN-PDM &\nKELAS BER-AC NYAMAN',
    href: '/tk/profil',
    iconType: 'school' as const,
  },
  {
    title: '9 PROGRAM KHAS, STEAM &\nNATURE LEARNING',
    href: '/tk/program',
    iconType: 'curriculum' as const,
  },
  {
    title: 'PENDIDIKAN QURANI,\nHAFALAN JUZ 30 & FULL DAY',
    href: '/tk/program',
    iconType: 'quran' as const,
  },
  {
    title: 'RASIO PENDAMPINGAN IDEAL\n& DEWAN USTADZAH',
    href: '/tk/guru',
    iconType: 'teachers' as const,
  },
];

const HIGHLIGHT_GALLERY = TK_GALLERY_ITEMS.slice(0, 6);

const TK_TESTIMONIALS = [
  {
    name: 'Wali Murid Kelas A',
    role: 'Orang Tua Ananda TK IT Afiyah',
    quote:
      'Alhamdulillah ananda sangat senang berangkat sekolah setiap hari. Pembiasaan doa harian, adab makan, dan sholat berjamaah terbawa sampai di rumah tanpa merasa dipaksa.',
  },
  {
    name: 'Wali Murid Kelas B1',
    role: 'Orang Tua Ananda TK IT Afiyah',
    quote:
      'Kami tenang menitipkan anak di program Full Day School karena rasio ustadzah sangat ideal, kelas ber-AC nyaman, dan komunikasi dengan orang tua selalu terjaga dengan baik.',
  },
  {
    name: 'Wali Murid Kelas B2',
    role: 'Orang Tua Ananda TK IT Afiyah',
    quote:
      'Pendekatan belajar melalui praktik langsung, STEAM, dan kegiatan alam membuat anak lebih mandiri dan percaya diri. Hafalan Juz 30 dibimbing sesuai kemampuan masing-masing anak.',
  },
];

export default function TkLandingView({ school }: { school: SchoolData }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isBrosurOpen, setIsBrosurOpen] = useState(false);

  useBackClose(isBrosurOpen, () => setIsBrosurOpen(false), 'tk-brosur-modal');

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsBrosurOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const waUrl = getTkWaUrl();

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans">
      <Navbar schoolSlug="tk" schoolName="TK IT Afiyah" transparentAtTop={true} />

      {/* =====================================================================
          1. FULL-BLEED HERO SLIDER (FULL LAYAR HP SAAT AWAL BUKA)
      ===================================================================== */}
      <section className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#073B5C]">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-[#052940]/80 to-slate-950/88" />
          </div>
        ))}

        <div className="relative z-20 max-w-3xl mx-auto px-5 sm:px-8 pt-20 pb-20 sm:pb-32 text-center text-white">
          <div className="flex flex-col items-center space-y-4 sm:space-y-5">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-[1.1] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
              TK IT AFIYAH MAJALENGKA
            </h1>

            <p className="text-sm sm:text-lg font-extrabold uppercase tracking-[0.28em] text-[#F9C100] drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
              Rahmah Yaqin Bertumbuh
            </p>

            <p className="text-[15px] sm:text-lg text-white font-medium leading-relaxed max-w-2xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
              TK IT Afiyah hadir menemani setiap perkembangan yang unik melalui keteladanan dan
              pembiasaan yang shohih. Membentuk Generasi Islam Cerdas, Terampil, dan Berakhlak Mulia
              dengan Bermanhaj Salafush Sholeh.
            </p>

            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                href="/tk/spmb/daftar"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm bg-[#e5a93b] hover:bg-[#f2b84b] text-slate-950 font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 shadow-lg"
              >
                <span>DAFTAR SPMB ONLINE</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setIsBrosurOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-slate-950/55 hover:bg-slate-950/75 text-white border border-white/50 font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 backdrop-blur-xs cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#F9C100]" />
                <span>BROSUR RESMI</span>
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={prevSlide}
          aria-label="Gambar Sebelumnya"
          className="hidden sm:flex absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/35 hover:bg-[#0C527D] text-white border border-white/20 items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Gambar Selanjutnya"
          className="hidden sm:flex absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/35 hover:bg-[#0C527D] text-white border border-white/20 items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <div className="hidden sm:flex absolute bottom-6 sm:bottom-24 left-1/2 -translate-x-1/2 z-30 items-center gap-2.5">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Pilih gambar ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeSlide
                  ? 'w-8 bg-[#F9C100]'
                  : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* =====================================================================
          2. 4-COLUMN HIGHLIGHT STRIP (MATCHING SDIT & SMP IT)
      ===================================================================== */}
      <section className="relative z-30 mt-0 sm:-mt-20 max-w-6xl mx-auto px-0 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 bg-[#FAF6EC] shadow-xl border-y sm:border border-[#E5D5B2]">
          {FEATURE_STRIP.map((box, idx) => (
            <Link
              key={box.title}
              href={box.href}
              className={`group px-3.5 py-6 sm:px-6 sm:py-10 flex flex-col items-center justify-center text-center gap-3 sm:gap-4 hover:bg-[#F4ECD8] transition-colors duration-200 border-[#E5D5B2] ${
                idx % 2 === 0 ? 'border-r' : 'lg:border-r'
              } ${idx < 2 ? 'border-b lg:border-b-0' : ''} ${
                idx === 3 ? 'lg:border-r-0' : ''
              }`}
            >
              <div className="group-hover:-translate-y-1 transition-transform duration-200 scale-90 sm:scale-100">
                <TkFeatureIllustration type={box.iconType} />
              </div>
              <h2 className="text-[11px] sm:text-[13px] font-extrabold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#073B5C] group-hover:text-[#0C527D] leading-snug sm:leading-relaxed whitespace-pre-line">
                {box.title}
              </h2>
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================================
          2B. FLYER RESMI & RINGKASAN SPMB (LANGSUNG DI BAGIAN AWAL)
      ===================================================================== */}
      <section className="pt-12 pb-14 sm:pt-20 sm:pb-20 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => setIsBrosurOpen(true)}
              className="block w-full border border-slate-200 bg-white p-2 rounded-sm shadow-sm hover:shadow-md transition cursor-pointer text-left"
            >
              <img
                src="/images/tk-brosur-spmb.jpg?v=4"
                alt="Flyer Resmi SPMB TK IT Afiyah Majalengka 2026/2027"
                className="w-full h-auto object-contain"
              />
              <p className="text-[11px] font-bold uppercase tracking-wider text-center text-[#0C527D] py-2">
                Klik untuk Memperbesar Flyer Resmi
              </p>
            </button>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#9A6B16]">
              Sistem Penerimaan Murid Baru • {TK_CONTACT.spmbPeriod}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#073B5C] leading-tight">
              Informasi Biaya Awal Masuk &amp; Pendaftaran TK IT Afiyah
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Pendaftaran dibuka untuk ananda usia 4–6 tahun (Kelas A, B1, dan B2). Total biaya
              awal masuk <strong>Putra Rp 2.433.500</strong> dan <strong>Putri Rp 2.563.500</strong>{' '}
              (sudah termasuk pendaftaran, SPP Juli, infak gedung &amp; sapras, perlengkapan, buku
              paket, kasur, dan seragam).
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/tk/spmb/daftar"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#0C4A6E] hover:bg-[#073B5C] text-white font-extrabold text-xs uppercase tracking-wider transition-colors"
              >
                <span>Isi Formulir Online</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tk/spmb"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-white hover:bg-slate-50 text-[#073B5C] border border-[#073B5C] font-extrabold text-xs uppercase tracking-wider transition-colors"
              >
                <span>Rincian Biaya &amp; Syarat</span>
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-bold text-xs uppercase tracking-wider transition-colors"
              >
                <span>WA ({TK_CONTACT.waPrimaryLabel})</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. PARALLAX FILOSOFI & TARGET HAFALAN ANANDA
      ===================================================================== */}
      <section
        className="relative w-full py-16 sm:py-24 bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: "url('/images/tk-gedung.jpg')" }}
      >
        <div className="absolute inset-0 bg-[#073B5C]/90" />

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-8 text-white">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F9C100]">
                Target Hafalan Ananda
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                Mengutamakan Kecintaan Al-Qur’an Sesuai Tahap Perkembangan
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-white/90">
                Di TK IT Afiyah tidak ditetapkan target jumlah hafalan tertentu. Ananda dibimbing
                untuk menghafal Al-Qur’an Juz 30 sesuai dengan kemampuan dan tahap perkembangan
                masing-masing. Selain itu, pembelajaran juga mencakup hafalan doa-doa harian dan
                hadis pendek.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-white/85">
                Setiap ananda memiliki kemampuan dan proses menghafal yang berbeda. Kami mengutamakan
                kecintaan terhadap Al-Qur’an serta pembiasaan mengamalkan doa dan hadis dalam
                kehidupan sehari-hari.
              </p>
              <div className="pt-2">
                <Link
                  href="/tk/profil"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#e5a93b] hover:bg-[#d4962a] text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-colors"
                >
                  <span>Baca Profil Lengkap</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/10 border border-white/20 p-6 rounded-sm space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-white/15">
                <img
                  src="/images/ypib-logo.png"
                  alt="Logo YPIB"
                  className="w-10 h-10 object-contain bg-white rounded-sm p-1"
                />
                <img
                  src="/images/tk-logo.png"
                  alt="Logo TK IT Afiyah"
                  className="w-10 h-10 object-contain bg-white rounded-sm p-1"
                />
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#F9C100]">
                    Identitas Resmi
                  </p>
                  <p className="text-sm font-bold text-white">TK IT Afiyah Majalengka</p>
                </div>
              </div>
              <dl className="divide-y divide-white/15 text-xs sm:text-sm">
                <div className="py-2 flex justify-between gap-3">
                  <dt className="text-sky-100/80">Akreditasi</dt>
                  <dd className="font-bold text-right">Terakreditasi BAN-PDM</dd>
                </div>
                <div className="py-2 flex justify-between gap-3">
                  <dt className="text-sky-100/80">NPSN</dt>
                  <dd className="font-bold text-right">{TK_CONTACT.npsn}</dd>
                </div>
                <div className="py-2 flex justify-between gap-3">
                  <dt className="text-sky-100/80">Lokasi</dt>
                  <dd className="font-bold text-right">Jl. Gerakan Koperasi</dd>
                </div>
                <div className="py-2 flex justify-between gap-3">
                  <dt className="text-sky-100/80">SPMB</dt>
                  <dd className="font-bold text-right">{TK_CONTACT.spmbPeriod}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. RASIO ANAK & USTADZAH (RINGKAS + LINK KE /tk/guru)
      ===================================================================== */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0C527D]">
                Pendampingan Kelas
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#073B5C] mt-1">
                Rasio Anak dan Ustadzah
              </h2>
            </div>
            <Link
              href="/tk/guru"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0C527D] hover:text-[#073B5C]"
            >
              <span>Lihat Dewan Ustadzah</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TK_RASIO_KELAS.map((item) => (
              <div
                key={item.kelas}
                className="border border-slate-200 rounded-sm overflow-hidden bg-white flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-2 pb-3 mb-3 border-b border-slate-200">
                    <h3 className="text-lg font-extrabold text-[#073B5C]">{item.kelas}</h3>
                    <span className="text-xs font-bold text-[#9A6B16] uppercase">
                      {item.kapasitas} • {item.pendamping}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 sm:p-5 bg-[#FAF6EC] border border-[#E5D5B2] rounded-sm text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#073B5C]">Catatan:</strong> {TK_RASIO_NOTE}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. 9 PROGRAM KHAS TK IT AFIYAH (EDITORIAL PHOTO GRID)
      ===================================================================== */}
      <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0C527D]">
                Kurikulum &amp; Pembiasaan
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#073B5C] mt-1">
                Program Khas TK IT Afiyah
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Mengintegrasikan nilai-nilai Islam dengan pembelajaran yang menyenangkan, bermakna,
                dan berorientasi pada perkembangan anak.
              </p>
            </div>
            <Link
              href="/tk/program"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0C527D] hover:text-[#073B5C] shrink-0"
            >
              <span>Halaman Program Lengkap</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TK_PROGRAM_KHAS.map((prog) => (
              <div
                key={prog.no}
                className="bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#9A6B16]">
                    {prog.no}
                  </p>
                  <h3 className="text-base font-extrabold text-[#073B5C] mt-1 mb-2 leading-snug">
                    {prog.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{prog.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5B. SARANA & FASILITAS RUANGAN (RINGKAS + LINK KE /tk/fasilitas)
      ===================================================================== */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0C527D]">
                Lingkungan Belajar Aman &amp; Nyaman
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#073B5C] mt-1">
                Sarana &amp; Fasilitas TK IT Afiyah
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Ruangan ber-AC yang sejuk serta area bermain yang luas dan aman agar anak bebas
                bergerak.
              </p>
            </div>
            <Link
              href="/tk/fasilitas"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0C527D] hover:text-[#073B5C] shrink-0"
            >
              <span>Lihat Semua Fasilitas</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 border-t border-b border-slate-200 divide-y divide-slate-200">
              {TK_FASILITAS_SUMMARY.map((f) => (
                <div key={f.label} className="py-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A6B16]">
                    {f.label}
                  </p>
                  <p className="text-sm sm:text-base font-extrabold text-[#073B5C] mt-0.5">
                    {f.value}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              {TK_FASILITAS_PHOTOS.slice(0, 4).map((photo) => (
                <Link
                  key={photo.src}
                  href="/tk/fasilitas"
                  className="group border border-slate-200 rounded-sm overflow-hidden bg-white flex flex-col"
                >
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-extrabold text-[#073B5C] leading-snug">
                      {photo.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. DOKUMENTASI KEGIATAN TERBARU (LINK KE /tk/dokumentasi)
      ===================================================================== */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0C527D]">
                Galeri Kegiatan
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#073B5C] mt-1">
                Dokumentasi Pembelajaran &amp; Kegiatan
              </h2>
            </div>
            <Link
              href="/tk/dokumentasi"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0C527D] hover:text-[#073B5C]"
            >
              <span>Lihat Semua ({TK_GALLERY_ITEMS.length} Foto)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HIGHLIGHT_GALLERY.map((item) => (
              <Link
                key={item.src}
                href="/tk/dokumentasi"
                className="group border border-slate-200 rounded-sm overflow-hidden bg-white flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A6B16]">
                    {item.category}
                  </p>
                  <h3 className="text-sm font-extrabold text-[#073B5C] mt-1 leading-snug">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6B. BERITA & KEGIATAN TERBARU (SINKRON LANGSUNG DARI ADMIN CMS)
      ===================================================================== */}
      {school.newsPosts && school.newsPosts.length > 0 && (
        <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0C527D]">
                  Kabar Sekolah
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#073B5C] mt-1">
                  Berita &amp; Pengumuman Terbaru
                </h2>
              </div>
              <Link
                href="/tk/berita"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0C527D] hover:text-[#073B5C]"
              >
                <span>Lihat Semua Berita</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <TkNewsListClient
              posts={school.newsPosts.slice(0, 6).map((p) => ({
                id: p.id,
                title: p.title,
                slug: p.slug,
                category: p.category || 'Kegiatan',
                excerpt: p.excerpt || '',
                content: p.content || '',
                coverImage: p.coverImage || null,
                author: p.author || null,
                publishedAt:
                  typeof p.publishedAt === 'string'
                    ? p.publishedAt
                    : new Date(p.publishedAt).toISOString(),
              }))}
            />
          </div>
        </section>
      )}

      {/* =====================================================================
          8. TESTIMONI WALI MURID
      ===================================================================== */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0C527D]">
              Suara Orang Tua
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#073B5C] mt-1">
              Testimoni Wali Murid TK IT Afiyah
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TK_TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="p-6 bg-[#FAF6EC] border border-[#E5D5B2] rounded-sm flex flex-col justify-between gap-5"
              >
                <blockquote className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="pt-4 border-t border-[#E5D5B2]">
                  <p className="text-sm font-extrabold text-[#073B5C]">{item.name}</p>
                  <p className="text-xs text-[#9A6B16] font-semibold mt-0.5">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. LOKASI SEKOLAH (BERDAMPINGAN DENGAN SDIT AL-AFIYAH)
      ===================================================================== */}
      <CampusLocationMapSection unitSlug="tk" />

      {/* =====================================================================
          10. BANNER AJAKAN PENDAFTARAN SPMB (BAWAH)
      ===================================================================== */}
      <section className="py-12 bg-[#073B5C] text-white border-t-4 border-[#e5a93b]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left max-w-2xl">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#F9C100]">
              SPMB TK IT Afiyah Majalengka • {TK_CONTACT.spmbPeriod}
            </p>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
              Mari Dampingi Tumbuh Kembang Ananda Bersama TK IT Afiyah
            </h3>
            <p className="text-xs sm:text-sm text-sky-100/90">
              Pendaftaran awal mudah dan ringkas secara online. Kelengkapan berkas &amp; data F-PD
              Dapodik dapat menyusul saat daftar ulang.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/tk/spmb/daftar"
              className="px-6 py-3 rounded-sm bg-[#e5a93b] hover:bg-[#f2b84b] text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2"
            >
              <span>Daftar SPMB Online</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-sm bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Tanya via WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer schoolSlug="tk" />
      <StickyMobileBar schoolSlug="tk" waPhone={TK_CONTACT.waPrimary} schoolName="TK IT Afiyah" />

      {/* Modal Brosur Resmi */}
      {isBrosurOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4"
          onClick={() => setIsBrosurOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full bg-slate-900 rounded-sm overflow-hidden border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsBrosurOpen(false)}
              aria-label="Tutup brosur"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[82vh] overflow-auto bg-black flex justify-center">
              <img
                src="/images/tk-brosur-spmb.jpg?v=4"
                alt="Brosur Resmi SPMB TK IT Afiyah Majalengka"
                className="max-h-[82vh] w-auto object-contain"
              />
            </div>
            <div className="p-3 bg-slate-900 flex items-center justify-between text-white text-xs">
              <span className="font-bold">Brosur Resmi SPMB TK IT Afiyah Majalengka</span>
              <a
                href="/images/tk-brosur-spmb.jpg?v=4"
                download="Brosur-SPMB-TKIT-Al-Afiyah-Majalengka.jpg"
                className="px-3 py-1.5 bg-[#e5a93b] text-slate-950 font-bold rounded-sm"
              >
                Unduh Brosur
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
