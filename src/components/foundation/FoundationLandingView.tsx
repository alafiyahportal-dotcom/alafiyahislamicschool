'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import CampusLocationMapSection from '@/components/landing/CampusLocationMapSection';
import { getSchoolUrl } from '@/lib/domain';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  Calendar,
} from 'lucide-react';

export interface FoundationNewsItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  coverImage: string | null;
  category: string;
  publishedAt: string | Date | null;
  schoolName?: string;
}

interface FoundationLandingViewProps {
  latestNews?: FoundationNewsItem[];
}

const HERO_SLIDES = [
  {
    id: 'ypib-hero-1',
    src: '/images/sd-field-study-banner.jpg',
    alt: 'Kegiatan Outdoor Learning Murid SDIT Al-Afiyah Majalengka',
  },
  {
    id: 'ypib-hero-2',
    src: '/images/smp-halaqah-tahfidz-quran.jpg',
    alt: 'Halaqah Tahfidz Al-Qur’an Santri SMP IT Al-Afiyah Majalengka',
  },
  {
    id: 'ypib-hero-3',
    src: '/images/tk-kegiatan/fieldtrip-satwa.jpg',
    alt: 'Outing Class dan Field Trip Ananda TK IT Afiyah Majalengka',
  },
  {
    id: 'ypib-hero-4',
    src: '/images/smp-santri-wisuda-bersama.jpg',
    alt: 'Wisuda dan Pembinaan Karakter SMP IT Al-Afiyah Majalengka',
  },
];

function FoundationFeatureIllustration({
  type,
}: {
  type: 'campus' | 'accreditation' | 'quran' | 'teachers';
}) {
  if (type === 'campus') {
    return (
      <svg className="w-14 h-14 mx-auto" viewBox="0 0 64 64" fill="none">
        <path d="M8 22L32 12L56 22H8Z" fill="#F5B82E" />
        <rect x="10" y="22" width="44" height="30" rx="2" fill="#064E3B" />
        <path d="M22 26L32 18L42 26H22Z" fill="#F5B82E" />
        <rect x="25" y="28" width="3" height="16" fill="#E2E8F0" />
        <rect x="30.5" y="28" width="3" height="16" fill="#E2E8F0" />
        <rect x="36" y="28" width="3" height="16" fill="#E2E8F0" />
        <rect x="21" y="44" width="22" height="4" fill="#F5B82E" />
        <rect x="18" y="48" width="28" height="4" fill="#CBD5E1" />
      </svg>
    );
  }
  if (type === 'accreditation') {
    return (
      <svg className="w-14 h-14 mx-auto" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="20" r="9" fill="#38BDF8" />
        <path
          d="M26 16C28 14 33 15 35 18C37 21 34 25 30 25C27 25 25 20 26 16Z"
          fill="#064E3B"
        />
        <path
          d="M23 20A9 9 0 0 0 41 20"
          stroke="#064E3B"
          strokeWidth="2.5"
          fill="none"
        />
        <rect x="30.5" y="29" width="3" height="5" fill="#064E3B" />
        <rect x="25" y="33" width="14" height="2.5" rx="1" fill="#064E3B" />
        <rect x="16" y="36" width="32" height="7" rx="2" fill="#F5B82E" />
        <rect x="18" y="38" width="26" height="3" fill="#FFFFFF" />
        <rect x="14" y="45" width="36" height="7" rx="2" fill="#064E3B" />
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
          d="M28 18L30.8 20.8L36.5 15"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 31C11 29.5 12.2 28.5 13.7 28.7L31 32V52L13.2 48.2C11.9 47.9 11 46.8 11 45.5V31Z"
          fill="#064E3B"
        />
        <path
          d="M53 31C53 29.5 51.8 28.5 50.3 28.7L33 32V52L50.8 48.2C52.1 47.9 53 46.8 53 45.5V31Z"
          fill="#0D5C54"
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
      <path d="M14 22C14 18 24 18 24 22" fill="#042F26" />
      <path
        d="M10 48C10 40 14 36 19 36C24 36 28 40 28 48H10Z"
        fill="#064E3B"
      />
      <circle cx="45" cy="24" r="5.5" fill="#FDBA74" />
      <path d="M39 24C39 18 51 18 51 25" fill="#042F26" />
      <path
        d="M36 48C36 40 40 36 45 36C50 36 54 40 54 48H36Z"
        fill="#064E3B"
      />
      <circle cx="32" cy="20" r="6.5" fill="#FDBA74" />
      <path d="M26 18C26 13 38 13 38 18" fill="#042F26" />
      <path
        d="M20 50C20 40 25 34 32 34C39 34 44 40 44 50H20Z"
        fill="#F5B82E"
      />
      <path
        d="M28 34L32 43L36 34"
        stroke="#042F26"
        strokeWidth="2.5"
        fill="none"
      />
    </svg>
  );
}

const FEATURE_STRIP = [
  {
    title: '3 JENJANG TERPADU\nTK IT • SDIT • SMP IT',
    href: '#satuan-pendidikan',
    iconType: 'campus' as const,
  },
  {
    title: 'TERAKREDITASI RESMI\nBAN-PDM KEMENDIKBUD',
    href: '/profil',
    iconType: 'accreditation' as const,
  },
  {
    title: 'PENDIDIKAN QURANI &\nKARAKTER NABAWIYAH',
    href: '/ppdb',
    iconType: 'quran' as const,
  },
  {
    title: 'LINGKUNGAN ASRI &\nPENDIDIK BERDEDIKASI',
    href: '/kontak',
    iconType: 'teachers' as const,
  },
];

const EDUCATION_UNITS = [
  {
    slug: 'tk' as const,
    name: 'TK IT Afiyah',
    subtitle: 'Rahmah • Yaqin • Bertumbuh',
    badge: 'TERAKREDITASI BAN-PDM • NPSN 69894316',
    accent: '#0C527D',
    image: '/images/tk-gedung.jpg',
    description:
      'Menemani setiap perkembangan unik ananda usia 4–6 tahun melalui keteladanan, pembiasaan ibadah harian, Full Day School, dan eksplorasi belajar yang menyenangkan.',
    points: [
      'Pendidikan Qurani, hafalan Juz 30 & doa harian',
      'Full Day School, ruang kelas ber-AC & rasio ideal',
      'STEAM, Nature Learning & Outing Class rutin',
    ],
    webUrl: getSchoolUrl('tk'),
    spmbUrl: 'https://tkit.alafiyah.id/spmb/daftar',
  },
  {
    slug: 'sd' as const,
    name: 'SDIT Al-Afiyah',
    subtitle: 'Smart • Akhlak • Fitrah',
    badge: 'TERAKREDITASI B RESMI',
    accent: '#004D40',
    image: '/images/sd-hero-greenhouse.jpg',
    description:
      'Pendidikan dasar ramah anak dan fitrah tanpa tes calistung, menanamkan iman sebelum Al-Qur’an, tahfidz Juz 30 mutqin, serta pembelajaran outdoor berbasis agro-sains.',
    points: [
      'Ramah anak, fitrah & tanpa tes calistung',
      'Tahfidz Juz 30 mutqin & karakter nabawiyah',
      'Greenhouse Agro-Sains & 12+ ekstrakurikuler',
    ],
    webUrl: getSchoolUrl('sd'),
    spmbUrl: 'https://sdit.alafiyah.id/spmb/daftar',
  },
  {
    slug: 'smp' as const,
    name: 'SMP IT Al-Afiyah',
    subtitle: 'Be Smart & Religious',
    badge: 'TERAKREDITASI A • SK BAN-PDM 2025',
    accent: '#0B2D72',
    image: '/images/smp-halaqah-tahfidz-quran.jpg',
    description:
      'Sekolah menengah pertama Islam terpadu terakreditasi A yang membina kemandirian remaja muslim melalui tahfidz 3–5+ juz, Bahasa Arab aktif, dan penguatan karakter.',
    points: [
      'Target tahfidz 3–5+ juz mutqin & Bahasa Arab aktif',
      'Student Character Development & Mutaba’ah Digital',
      'Promo Gel. 1: Free Uang Bangunan s.d. 70%',
    ],
    webUrl: getSchoolUrl('smp'),
    spmbUrl: 'https://smpit.alafiyah.id/spmb/daftar',
  },
];

const CROSS_UNIT_GALLERY = [
  {
    src: '/images/tk-kegiatan/fun-cooking-yogya-1.jpg',
    title: 'Outing Class & Fun Cooking',
    unit: 'TK IT Afiyah',
  },
  {
    src: '/images/sd-activity-shalat-berjamaah.jpg',
    title: 'Pembiasaan Shalat Berjamaah',
    unit: 'SDIT Al-Afiyah',
  },
  {
    src: '/images/smp-haflah-aula.jpg',
    title: 'Haflah & Apresiasi Santri',
    unit: 'SMP IT Al-Afiyah',
  },
  {
    src: '/images/tk-kegiatan/pembelajaran-steam.jpg',
    title: 'Eksplorasi Pembelajaran STEAM',
    unit: 'TK IT Afiyah',
  },
  {
    src: '/images/sd-futsal-champion.jpg',
    title: 'Prestasi Ekstrakurikuler Olahraga',
    unit: 'SDIT Al-Afiyah',
  },
  {
    src: '/images/smp-outing-1.jpg',
    title: 'Outdoor Learning & Leadership',
    unit: 'SMP IT Al-Afiyah',
  },
];

const FOUNDATION_TESTIMONIALS = [
  {
    unit: 'Wali Murid TK IT Afiyah',
    name: 'Orang Tua Ananda Kelas A',
    quote:
      'Alhamdulillah ananda selalu bersemangat berangkat ke sekolah. Pembiasaan doa harian, adab makan, dan shalat berjamaah terbawa rapi sampai di rumah dengan penuh keceriaan.',
  },
  {
    unit: 'Wali Murid SDIT Al-Afiyah',
    name: 'Orang Tua Siswa SDIT',
    quote:
      'Konsep pendidikan ramah anak tanpa tekanan calistung membuat anak kami nyaman belajar. Hafalan Juz 30 meningkat bertahap seiring akhlak dan kemandiriannya.',
  },
  {
    unit: 'Wali Murid SMP IT Al-Afiyah',
    name: 'Orang Tua Santri SMP IT',
    quote:
      'Bimbingan tahfidz, kedisiplinan ibadah, dan laporan Mutaba’ah Digital sangat membantu kami memantau perkembangan akademik sekaligus karakter anak selama masa remaja.',
  },
];

export default function FoundationLandingView({
  latestNews = [],
}: FoundationLandingViewProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    unit: string;
  } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans overflow-x-clip w-full max-w-full">
      <Navbar />

      {/* =====================================================================
          1. FULL-BLEED EDITORIAL HERO SLIDER (100% REAL PHOTOS FROM 3 UNITS)
      ===================================================================== */}
      <section className="relative w-full h-[calc(100svh-64px)] min-h-[580px] sm:h-[780px] bg-[#042F26] overflow-hidden mt-16 sm:mt-0">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#042F26]/82 via-[#042F26]/65 to-[#042F26]/88" />
          </div>
        ))}

        {/* Hero Foreground Content */}
        <div className="relative z-20 h-full max-w-5xl mx-auto px-6 sm:px-8 flex flex-col items-center justify-center text-center pb-10 sm:pb-24 pt-6 sm:pt-20">
          {/* Logo Lockup matching Header (transparent logo, Arabic title + YPIB, no Majalengka • Jawa Barat) */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 mb-4 sm:mb-6">
            <img
              src="/images/ypib-logo.png"
              alt="Logo Yayasan Pendidikan Imam Bonjol"
              className="w-10 h-10 sm:w-14 sm:h-14 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
            />
            <div className="text-left leading-tight">
              <p
                dir="rtl"
                className="text-sm sm:text-xl font-bold text-white tracking-normal drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]"
              >
                معهد العافية الإسلامي
              </p>
              <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] text-[#F5B82E] mt-0.5">
                Yayasan Pendidikan Imam Bonjol
              </p>
            </div>
          </div>

          <h1 className="text-[24px] sm:text-5xl lg:text-[54px] font-extrabold uppercase tracking-tight text-white leading-[1.18] sm:leading-[1.12] drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
            Ekosistem Pendidikan
            <span className="block text-[#F5B82E] mt-1">Al-Afiyah Majalengka</span>
          </h1>

          <p className="mt-3.5 sm:mt-5 text-[13px] sm:text-base lg:text-[17px] text-white/95 max-w-[320px] sm:max-w-2xl leading-relaxed font-medium drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
            Menaungi <strong className="text-white">TK IT Afiyah</strong>,{' '}
            <strong className="text-white">SDIT Al-Afiyah</strong>, dan{' '}
            <strong className="text-white">SMP IT Al-Afiyah</strong> — memadukan pendidikan Qurani,
            karakter nabawiyah, dan sains modern.
          </p>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 w-full max-w-[260px] sm:max-w-none sm:w-auto">
            <Link
              href="/ppdb"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 bg-[#e5a93b] hover:bg-[#d69828] text-[#042F26] font-extrabold text-[11px] sm:text-sm uppercase tracking-wider transition-colors shadow-lg"
            >
              Pendaftaran SPMB Online
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#satuan-pendidikan"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/45 font-bold text-[11px] sm:text-sm uppercase tracking-wider transition-colors"
            >
              Lihat Satuan Pendidikan
            </a>
          </div>
        </div>

        {/* Desktop Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Slide Sebelumnya"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/35 hover:bg-[#064E3B] text-white border border-white/20 items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Slide Selanjutnya"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/35 hover:bg-[#064E3B] text-white border border-white/20 items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Indicators */}
        <div className="hidden sm:flex absolute bottom-24 left-1/2 -translate-x-1/2 z-30 items-center gap-2.5">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Pilih gambar ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeSlide
                  ? 'w-8 bg-[#F5B82E]'
                  : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* =====================================================================
          2. OVERLAPPING 4-COLUMN HIGHLIGHT STRIP (EXACT MATCH SDIT & TKIT)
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
                <FoundationFeatureIllustration type={box.iconType} />
              </div>
              <h2 className="text-[11px] sm:text-[13px] font-extrabold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#064E3B] group-hover:text-[#0D5C54] leading-snug sm:leading-relaxed whitespace-pre-line">
                {box.title}
              </h2>
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================================
          3. SATUAN PENDIDIKAN (TK IT AFIYAH • SDIT AL-AFIYAH • SMP IT AL-AFIYAH)
      ===================================================================== */}
      <section
        id="satuan-pendidikan"
        className="py-16 sm:py-24 bg-white border-b border-slate-200 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10 sm:mb-14">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6B16]">
              Satuan Pendidikan Naungan YPIB
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#064E3B] leading-tight">
              Tiga Jenjang Pendidikan Islam Terpadu Berkesinambungan
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Pilih jenjang yang sesuai dengan tahap tumbuh kembang ananda. Setiap unit memiliki
              portal informasi dan pendaftaran SPMB online masing-masing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {EDUCATION_UNITS.map((unit) => (
              <article
                key={unit.slug}
                className="flex flex-col bg-white border border-slate-200 hover:border-slate-300 transition-colors overflow-hidden shadow-sm"
              >
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <img
                    src={unit.image}
                    alt={unit.name}
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    className="absolute bottom-0 left-0 right-0 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white"
                    style={{ backgroundColor: unit.accent }}
                  >
                    {unit.badge}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-extrabold text-slate-900">
                    {unit.name}
                  </h3>
                  <p
                    className="text-xs font-bold uppercase tracking-[0.12em] mt-1"
                    style={{ color: unit.accent }}
                  >
                    {unit.subtitle}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {unit.description}
                  </p>

                  <ul className="mt-4 mb-6 pt-4 border-t border-slate-100 space-y-2 text-xs sm:text-[13px] text-slate-700">
                    {unit.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <Check
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: unit.accent }}
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={unit.webUrl}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-opacity hover:opacity-90 whitespace-nowrap"
                      style={{ backgroundColor: unit.accent }}
                    >
                      Website {unit.name.split(' ')[0]}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={unit.spmbUrl}
                      className="flex-1 inline-flex items-center justify-center px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
                    >
                      Daftar SPMB
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. PROFIL SINGKAT YAYASAN (REAL 2x2 PHOTO GRID FROM ALL 3 UNITS)
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#FAF6EC]/60 border-b border-[#E5D5B2]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="aspect-[4/3] overflow-hidden border border-[#E5D5B2] bg-white">
              <img
                src="/images/tk-kegiatan/pembiasaan-sholat-dzuhur.jpg"
                alt="Pembiasaan Shalat Berjamaah TK IT Afiyah"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden border border-[#E5D5B2] bg-white">
              <img
                src="/images/sd-activity-halaqah-tahfidz.jpg"
                alt="Halaqah Tahfidz SDIT Al-Afiyah"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden border border-[#E5D5B2] bg-white">
              <img
                src="/images/smp-masjid-pusat-halaqah.jpg"
                alt="Masjid Pusat Halaqah SMP IT Al-Afiyah"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden border border-[#E5D5B2] bg-white">
              <img
                src="/images/sd-seedling-care.jpg"
                alt="Pembelajaran Greenhouse SDIT Al-Afiyah"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6B16]">
              Tentang Yayasan Pendidikan Imam Bonjol
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#064E3B] leading-tight">
              Mendidik dengan Keteladanan, Adab, dan Sinergi Bersama Orang Tua
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              Yayasan Pendidikan Imam Bonjol (YPIB) Majalengka hadir menghadirkan lingkungan
              belajar Islam terpadu yang terukur, hangat, dan selaras dengan fitrah perkembangan
              anak. Mulai dari pengenalan iman dan pembiasaan adab di tingkat TK, penguatan
              fondasi tahfidz dan literasi di SD, hingga kemandirian remaja berprestasi di SMP.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#E5D5B2]">
              <div>
                <h3 className="text-sm font-extrabold text-[#064E3B]">
                  Kurikulum Terintegrasi
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Sinergi kurikulum nasional dengan pembinaan Al-Qur’an, diniyah, dan karakter
                  nabawiyah.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[#064E3B]">
                  Kemitraan Orang Tua
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Komunikasi aktif bersama ayah dan bunda melalui parenting, mutaba’ah, dan evaluasi
                  berkala.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/profil"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#064E3B] hover:bg-[#04392B] text-white font-extrabold text-xs uppercase tracking-wider transition-colors"
              >
                Profil Lengkap Yayasan
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/satuan-pendidikan"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#064E3B] text-[#064E3B] hover:bg-[#064E3B]/5 font-extrabold text-xs uppercase tracking-wider transition-colors"
              >
                Bandingkan Jenjang
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. DEEP FOREST EMERALD INSTITUTIONAL STATS BAND
      ===================================================================== */}
      <section className="bg-[#064E3B] text-white border-b-4 border-[#e5a93b]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
          <div className="lg:border-r lg:border-white/15 lg:pr-6">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#F5B82E]">3 Unit</div>
            <p className="mt-1 text-xs sm:text-sm text-emerald-100/90 font-medium">
              TK IT, SDIT &amp; SMP IT Terpadu
            </p>
          </div>
          <div className="lg:border-r lg:border-white/15 lg:pr-6">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#F5B82E]">BAN-PDM</div>
            <p className="mt-1 text-xs sm:text-sm text-emerald-100/90 font-medium">
              Seluruh Unit Terakreditasi Resmi
            </p>
          </div>
          <div className="lg:border-r lg:border-white/15 lg:pr-6">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#F5B82E]">Juz 30 – 5+</div>
            <p className="mt-1 text-xs sm:text-sm text-emerald-100/90 font-medium">
              Pembinaan Tahfidz Berjenjang
            </p>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#F5B82E]">Terpadu</div>
            <p className="mt-1 text-xs sm:text-sm text-emerald-100/90 font-medium">
              Kawasan Kampus Majalengka Wetan
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. GALERI KEGIATAN LINTAS 3 UNIT (100% REAL PHOTOS)
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6B16]">
                Dokumentasi Nyata Lintas Jenjang
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#064E3B]">
                Aktivitas Belajar di TK IT, SDIT &amp; SMP IT
              </h2>
            </div>
            <Link
              href="/satuan-pendidikan"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#064E3B] hover:text-[#9A6B16] transition-colors"
            >
              Jelajahi Tiap Unit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CROSS_UNIT_GALLERY.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxImage(item)}
                className="group text-left bg-white border border-slate-200 overflow-hidden hover:border-[#064E3B] transition-colors cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={item.src}
                    alt={`${item.title} — ${item.unit}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="px-4 py-3.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#9A6B16]">
                    {item.unit}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 group-hover:text-[#064E3B]">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. BERITA & INFORMASI TERKINI (LIVE FROM DATABASE)
      ===================================================================== */}
      {latestNews.length > 0 && (
        <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6B16]">
                  Kabar Sekolah &amp; Yayasan
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#064E3B]">
                  Berita &amp; Pengumuman Terbaru
                </h2>
              </div>
              <Link
                href="/berita"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#064E3B] hover:text-[#9A6B16] transition-colors"
              >
                Semua Berita
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestNews.slice(0, 3).map((post) => (
                <Link
                  key={post.id}
                  href={`/berita`}
                  className="group bg-white border border-slate-200 hover:border-[#064E3B] transition-colors flex flex-col overflow-hidden"
                >
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                    <img
                      src={post.coverImage || '/images/sd-field-study-banner.jpg'}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-[11px] font-bold text-[#9A6B16] uppercase tracking-wider">
                      <span>{post.schoolName || post.category}</span>
                    </div>
                    <h3 className="mt-2 text-base font-extrabold text-slate-900 group-hover:text-[#064E3B] line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    )}
                    {post.publishedAt && (
                      <div className="mt-auto pt-4 flex items-center gap-1.5 text-[11px] text-slate-500">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>
                          {new Date(post.publishedAt).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          8. TESTIMONI WALI MURID LINTAS UNIT (CLEAN EDITORIAL, ZERO AI STARS)
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-[#FAF6EC]/70 border-b border-[#E5D5B2]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6B16]">
              Testimoni Orang Tua
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#064E3B]">
              Kepercayaan Ayah &amp; Bunda di Setiap Jenjang
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FOUNDATION_TESTIMONIALS.map((t) => (
              <div
                key={t.unit}
                className="bg-white border border-[#E5D5B2] p-6 flex flex-col justify-between"
              >
                <p className="text-sm text-slate-700 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E3B]">
                    {t.unit}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{t.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. LOKASI KAMPUS TERPADU
      ===================================================================== */}
      <CampusLocationMapSection unitSlug="foundation" />

      {/* =====================================================================
          10. CLEAN BOTTOM CTA BANNER
      ===================================================================== */}
      <section className="bg-[#064E3B] text-white border-t-4 border-[#e5a93b]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-16 text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F5B82E]">
            Sistem Penerimaan Murid Baru (SPMB)
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white leading-tight">
            Siap Bergabung Bersama Ekosistem Pendidikan Al-Afiyah?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-emerald-100/90 max-w-2xl mx-auto leading-relaxed">
            Daftarkan ananda secara online atau konsultasikan pilihan jenjang TK IT, SDIT, dan
            SMP IT langsung bersama tim panitia SPMB kami.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/ppdb"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#e5a93b] hover:bg-[#d69828] text-[#042F26] font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-colors"
            >
              Portal SPMB Terpadu
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/kontak"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/40 hover:bg-white/10 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors"
            >
              Hubungi Panitia
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <StickyMobileBar />

      {/* Lightbox Modal untuk Galeri */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[80] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Tutup foto"
              className="absolute top-3 right-3 z-10 w-9 h-9 bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.title}
              className="w-full max-h-[78vh] object-contain bg-slate-950"
            />
            <div className="px-5 py-3.5 bg-white border-t border-slate-200">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#9A6B16]">
                {lightboxImage.unit}
              </p>
              <p className="text-sm font-bold text-slate-900">{lightboxImage.title}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
