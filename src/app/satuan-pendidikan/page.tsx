import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import { getSchoolUrl } from '@/lib/domain';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Satuan Pendidikan Terpadu | TK IT, SDIT & SMP IT Al-Afiyah Majalengka',
  description:
    'Informasi resmi tiga satuan pendidikan di bawah Yayasan Pendidikan Imam Bonjol Majalengka: TK IT Afiyah, SDIT Al-Afiyah, dan SMP IT Al-Afiyah.',
};

const UNITS = [
  {
    id: 'tk',
    name: 'TK IT Afiyah Majalengka',
    slogan: 'Rahmah • Yaqin • Bertumbuh',
    badge: 'TERAKREDITASI BAN-PDM • NPSN 69894316',
    level: 'Pendidikan Anak Usia Dini (Usia 4–6 Tahun • Kelas A, B1 & B2)',
    accent: '#0C527D',
    image: '/images/tk-gedung.jpg',
    targetHafalan: 'Juz 30 sesuai kemampuan ananda, doa harian & hadis pendek',
    curriculum: 'Pendidikan Qurani & Diniyah, Full Day School, STEAM & Nature Learning',
    features: [
      'Pendidikan Qurani, pembiasaan zikir, doa harian & shalat berjamaah',
      'Full Day School dengan ruang kelas ber-AC yang aman & nyaman',
      'Rasio pendampingan ideal: Kelas A maks. 15 anak (3 ustadzah), B1 & B2 maks. 15 anak (2 ustadzah)',
      'Pembelajaran STEAM, Nature Learning, Experiential Learning & Outing Class',
      'Kemitraan aktif bersama orang tua dalam mendampingi tumbuh kembang ananda',
    ],
    webUrl: getSchoolUrl('tk'),
    spmbUrl: 'https://tkit.alafiyah.id/spmb/daftar',
    waUrl: 'https://wa.me/6282117835974',
  },
  {
    id: 'sd',
    name: 'SDIT Al-Afiyah Majalengka',
    slogan: 'Smart • Akhlak • Fitrah',
    badge: 'TERAKREDITASI B RESMI',
    level: 'Sekolah Dasar Islam Terpadu (Kelas 1–6 • Kuota 2 Rombel)',
    accent: '#004D40',
    image: '/images/sd-hero-greenhouse.jpg',
    targetHafalan: 'Tahfidz Juz 30 Mutqin & Iman Sebelum Al-Qur’an',
    curriculum: 'Kurikulum Nasional + Karakter Nabawiyah Smart Akhlak Fitrah',
    features: [
      'Ramah anak, berbasis fitrah, dan tanpa tes calistung',
      'Metode pendidikan karakter nabawiyah & pembiasaan shalat berjamaah',
      'Tahfidz Juz 30 mutqin dengan bimbingan harian terstruktur',
      'Outdoor Learning (Greenhouse & Agro-Sains) & Pelatihan Aqil-Baligh',
      'Ruang kelas ber-AC, masjid, dan 12+ ekstrakurikuler (memanah, taekwondo, futsal, renang, dll.)',
    ],
    webUrl: getSchoolUrl('sd'),
    spmbUrl: 'https://sdit.alafiyah.id/spmb/daftar',
    waUrl: 'https://wa.me/6281310139001',
  },
  {
    id: 'smp',
    name: 'SMP IT Al-Afiyah Majalengka',
    slogan: 'Be Smart & Religious',
    badge: 'TERAKREDITASI A • SK BAN-PDM 2025',
    level: 'Sekolah Menengah Pertama Islam Terpadu (Kelas 7–9)',
    accent: '#0B2D72',
    image: '/images/smp-halaqah-tahfidz-quran.jpg',
    targetHafalan: 'Target Tahfidz 3–5+ Juz Mutqin',
    curriculum: 'Kurikulum Nasional Terpadu + Tahfidz, Bahasa Arab Aktif & SCD',
    features: [
      'Terakreditasi A Resmi (SK No. 012/BAN-PDM/SK/2025)',
      'Target tahfidz 3–5+ juz mutqin dengan halaqah harian intensif',
      'Bahasa Arab aktif & pembinaan diniyah remaja muslim',
      'Student Character Development (SCD) & laporan Mutaba’ah Digital',
      'Futsal Development Program & Promo Gel. 1 diskon uang bangunan s.d. 70%',
    ],
    webUrl: getSchoolUrl('smp'),
    spmbUrl: 'https://smpit.alafiyah.id/spmb/daftar',
    waUrl: 'https://wa.me/6282249357893',
  },
];

const COMPARISON_ROWS = [
  {
    label: 'Jenjang & Usia',
    tk: 'TK A, B1 & B2 (Usia 4–6 Tahun)',
    sd: 'Kelas 1–6 (Usia 6+ Tahun)',
    smp: 'Kelas 7–9 (Lulusan SD/MI)',
  },
  {
    label: 'Status Akreditasi',
    tk: 'Terakreditasi BAN-PDM (NPSN 69894316)',
    sd: 'Terakreditasi B Resmi',
    smp: 'Terakreditasi A (SK BAN-PDM 2025)',
  },
  {
    label: 'Program Qurani',
    tk: 'Juz 30 sesuai kemampuan, doa & hadis',
    sd: 'Tahfidz Juz 30 Mutqin & Iman Sebelum Qur’an',
    smp: 'Target Tahfidz 3–5+ Juz Mutqin',
  },
  {
    label: 'Ciri Khas Utama',
    tk: 'Full Day, Kelas Ber-AC, STEAM & Nature',
    sd: 'Tanpa Tes Calistung, Greenhouse & Aqil-Baligh',
    smp: 'Bahasa Arab Aktif, SCD & Mutaba’ah Digital',
  },
  {
    label: 'Portal Web Resmi',
    tk: 'tkit.alafiyah.id',
    sd: 'sdit.alafiyah.id',
    smp: 'smpit.alafiyah.id',
  },
];

export default function SatuanPendidikanPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans overflow-x-clip">
      <Navbar />

      <main className="flex-1 pt-16 sm:pt-20">
        {/* Editorial Page Header */}
        <section className="bg-[#064E3B] text-white py-10 sm:py-14 border-b-4 border-[#e5a93b]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex items-center gap-1.5 text-xs text-emerald-100/80 mb-2">
              <Link href="/" className="hover:text-[#F5B82E] transition-colors">
                Beranda
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white font-semibold">Satuan Pendidikan</span>
            </div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F5B82E]">
              Yayasan Pendidikan Imam Bonjol Majalengka
            </p>
            <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-white max-w-3xl leading-tight">
              Satuan Pendidikan Terpadu Al-Afiyah
            </h1>
            <p className="mt-3 text-sm sm:text-base text-emerald-100/90 max-w-2xl leading-relaxed">
              Tiga jenjang pendidikan berkesinambungan dari usia dini hingga sekolah menengah
              pertama dengan standar mutu akreditasi resmi BAN-PDM.
            </p>
          </div>
        </section>

        {/* Detail 3 Satuan Pendidikan */}
        <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
            {UNITS.map((unit) => (
              <article
                key={unit.id}
                className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 bg-white overflow-hidden shadow-sm"
              >
                <div className="lg:col-span-5 relative min-h-[260px] bg-slate-100">
                  <img
                    src={unit.image}
                    alt={unit.name}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute bottom-0 left-0 right-0 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white"
                    style={{ backgroundColor: unit.accent }}
                  >
                    {unit.badge}
                  </div>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <p
                      className="text-xs font-extrabold uppercase tracking-[0.14em]"
                      style={{ color: unit.accent }}
                    >
                      {unit.slogan}
                    </p>
                    <h2 className="mt-1 text-2xl font-extrabold text-slate-900">{unit.name}</h2>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-slate-500">
                      {unit.level}
                    </p>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 bg-[#FAF6EC]/70 border border-[#E5D5B2] text-xs">
                      <div>
                        <span className="font-extrabold uppercase tracking-wider text-[#9A6B16] block">
                          Pembinaan Qurani
                        </span>
                        <span className="text-slate-800 font-medium mt-0.5 block">
                          {unit.targetHafalan}
                        </span>
                      </div>
                      <div>
                        <span className="font-extrabold uppercase tracking-wider text-[#9A6B16] block">
                          Kurikulum &amp; Program
                        </span>
                        <span className="text-slate-800 font-medium mt-0.5 block">
                          {unit.curriculum}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2 text-sm text-slate-700">
                      {unit.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: unit.accent }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap gap-2.5">
                    <a
                      href={unit.webUrl}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:opacity-90"
                      style={{ backgroundColor: unit.accent }}
                    >
                      Buka Website Resmi
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={unit.spmbUrl}
                      className="inline-flex items-center px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider border border-slate-300 text-slate-800 hover:bg-slate-50"
                    >
                      Daftar SPMB Online
                    </a>
                    <a
                      href={unit.waUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 underline underline-offset-4"
                    >
                      Konsultasi WA
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Tabel Perbandingan Ringkas */}
        <section className="py-14 sm:py-20 bg-[#FAF6EC]/60 border-b border-[#E5D5B2]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="mb-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6B16]">
                Ringkasan Jenjang
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#064E3B]">
                Perbandingan Program Antar Unit
              </h2>
            </div>

            <div className="overflow-x-auto bg-white border border-[#E5D5B2]">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#064E3B] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-4 font-extrabold">Aspek</th>
                    <th className="py-3.5 px-4 font-extrabold">TK IT Afiyah</th>
                    <th className="py-3.5 px-4 font-extrabold">SDIT Al-Afiyah</th>
                    <th className="py-3.5 px-4 font-extrabold">SMP IT Al-Afiyah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.label} className="hover:bg-[#FAF6EC]/40">
                      <td className="py-3.5 px-4 font-bold text-[#064E3B] whitespace-nowrap">
                        {row.label}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">{row.tk}</td>
                      <td className="py-3.5 px-4 text-slate-700">{row.sd}</td>
                      <td className="py-3.5 px-4 text-slate-700">{row.smp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <StickyMobileBar />
    </div>
  );
}
