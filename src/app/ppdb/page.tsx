'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import {
  ArrowRight,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Check,
  Phone,
  X,
} from 'lucide-react';

const SPMB_UNITS = [
  {
    id: 'tk',
    name: 'TK IT Afiyah Majalengka',
    period: 'TA 2026 / 2027 • Januari – Juni 2026',
    badge: 'TERAKREDITASI BAN-PDM • NPSN 69894316',
    accent: '#0C527D',
    brochure: '/images/tk-brosur-spmb.jpg?v=4',
    regFee: 'Rp 200.000',
    totalInfo: 'Putra Rp 2.433.500 | Putri Rp 2.563.500',
    highlights: [
      'Usia 4–6 Tahun (Kelas A, B1 & B2)',
      'Full Day School & Ruang Kelas Ber-AC',
      'Rasio ideal 15 anak (2–3 ustadzah)',
      'Pendidikan Qurani, STEAM & Nature Learning',
    ],
    daftarHref: 'https://tkit.alafiyah.id/spmb/daftar',
    infoHref: 'https://tkit.alafiyah.id/spmb',
    statusHref: 'https://tkit.alafiyah.id/spmb/cek-status',
    waHref:
      'https://wa.me/6282117835974?text=Assalamu%27alaikum%20Admin%20TK%20IT%20Afiyah,%20saya%20ingin%20konsultasi%20SPMB%202026/2027',
    waLabel: '0821-1783-5974',
  },
  {
    id: 'sd',
    name: 'SDIT Al-Afiyah Majalengka',
    period: 'TA 2027 / 2028 • 3 Gelombang (Okt 2026 – Jun 2027)',
    badge: 'TERAKREDITASI B RESMI • KUOTA 2 ROMBEL',
    accent: '#004D40',
    brochure: '/images/sd-spmb-brosur.jpg',
    regFee: 'Rp 250.000 (Gel. 1)',
    totalInfo: 'Putra Rp 8.180.000 | Putri Rp 8.430.000',
    highlights: [
      'Ramah anak, fitrah & tanpa tes calistung',
      'Tahfidz Juz 30 Mutqin & Karakter Nabawiyah',
      'Outdoor Learning Greenhouse & 12+ Ekskul',
      'Usia mencapai 6 tahun pada bulan Juli',
    ],
    daftarHref: 'https://sdit.alafiyah.id/spmb/daftar',
    infoHref: 'https://sdit.alafiyah.id/spmb',
    statusHref: 'https://sdit.alafiyah.id/spmb/cek-status',
    waHref:
      'https://wa.me/6281310139001?text=Assalamu%27alaikum%20Panitia%20SPMB%20SDIT%20Al-Afiyah,%20saya%20ingin%20konsultasi%20pendaftaran',
    waLabel: '0813-1013-9001',
  },
  {
    id: 'smp',
    name: 'SMP IT Al-Afiyah Majalengka',
    period: 'TA 2027 / 2028 • Gel. 1 (Okt 2026 – Feb 2027)',
    badge: 'TERAKREDITASI A • SK BAN-PDM 2025',
    accent: '#0B2D72',
    brochure: '/images/smp-spmb-poster.png',
    regFee: 'Promo Gel. 1 Aktif',
    totalInfo: 'FREE 70% Uang Bangunan (Alumni SDIT) / 50% (Umum)',
    highlights: [
      'Target Tahfidz 3–5+ Juz Mutqin',
      'Bahasa Arab Aktif & Pembinaan Diniyah',
      'Student Character Development & Mutaba’ah Digital',
      'Futsal Development Program & Ekskul Berprestasi',
    ],
    daftarHref: 'https://smpit.alafiyah.id/spmb/daftar',
    infoHref: 'https://smpit.alafiyah.id/spmb',
    statusHref: 'https://smpit.alafiyah.id/spmb/cek-status',
    waHref:
      'https://wa.me/6282249357893?text=Assalamu%27alaikum%20Panitia%20SPMB%20SMP%20IT%20Al-Afiyah,%20saya%20ingin%20konsultasi%20pendaftaran',
    waLabel: '0822-4935-7893',
  },
];

const STEPS = [
  {
    no: '01',
    title: 'Pilih Jenjang & Isi Formulir Online',
    desc: 'Orang tua memilih unit (TK IT, SDIT, atau SMP IT) dan mengisi formulir pendaftaran awal secara online melalui portal resmi masing-masing unit.',
  },
  {
    no: '02',
    title: 'Konfirmasi Panitia & Kelengkapan Berkas',
    desc: 'Simpan nomor registrasi yang terbit otomatis, lalu lengkapi berkas administrasi (Akta Lahir, Kartu Keluarga, Pas Foto) secara bertahap sesuai arahan panitia.',
  },
  {
    no: '03',
    title: 'Observasi Ramah Anak & Silaturahim',
    desc: 'Calon murid dan orang tua mengikuti jadwal observasi ramah anak (tanpa tes calistung untuk TK & SD) serta silaturahim bersama pihak sekolah.',
  },
  {
    no: '04',
    title: 'Pengumuman & Daftar Ulang',
    desc: 'Pantau status pendaftaran kapan saja lewat menu Cek Status, lalu selesaikan proses daftar ulang dan pengukuran seragam resmi.',
  },
];

const FAQS = [
  {
    q: 'Apakah pendaftaran bisa dilakukan sepenuhnya secara online?',
    a: 'Ya. Formulir pendaftaran awal TK IT Afiyah, SDIT Al-Afiyah, dan SMP IT Al-Afiyah dapat diisi langsung secara online dari rumah. Kelengkapan berkas fisik dapat menyusul saat jadwal kunjungan atau daftar ulang.',
  },
  {
    q: 'Apakah SDIT Al-Afiyah menerapkan tes calistung saat masuk?',
    a: 'Tidak. SDIT Al-Afiyah menerapkan konsep pendidikan ramah anak dan berbasis fitrah tanpa tes calistung (baca, tulis, hitung). Observasi dilakukan untuk mengenal kesiapan belajar ananda.',
  },
  {
    q: 'Apakah ada promo khusus di SMP IT Al-Afiyah untuk Gelombang 1?',
    a: 'Ya. Pada Gelombang 1 (Oktober 2026 – Februari 2027), tersedia promo FREE 70% Uang Bangunan khusus alumni SDIT Al-Afiyah dan FREE 50% Uang Bangunan untuk pendaftar umum.',
  },
  {
    q: 'Bagaimana cara mengecek status pendaftaran setelah mendaftar?',
    a: 'Setelah mengisi formulir online, Ayah & Bunda akan menerima Nomor Registrasi. Gunakan nomor tersebut pada halaman Cek Status di masing-masing portal unit.',
  },
];

export default function PPDBHubPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [previewBrochure, setPreviewBrochure] = useState<{
    src: string;
    name: string;
  } | null>(null);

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
              <span className="text-white font-semibold">SPMB Terpadu</span>
            </div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F5B82E]">
              Sistem Penerimaan Murid Baru (SPMB)
            </p>
            <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-white max-w-3xl leading-tight">
              Portal Pendaftaran Murid Baru Al-Afiyah Majalengka
            </h1>
            <p className="mt-3 text-sm sm:text-base text-emerald-100/90 max-w-2xl leading-relaxed">
              Pilih jenjang satuan pendidikan di bawah ini untuk melihat brosur resmi, rincian
              biaya, serta mengisi formulir pendaftaran online secara langsung.
            </p>
          </div>
        </section>

        {/* 3 Kartu SPMB Unit (TK, SD, SMP) */}
        <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
              {SPMB_UNITS.map((unit) => (
                <article
                  key={unit.id}
                  className="bg-white border border-slate-200 flex flex-col overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewBrochure({ src: unit.brochure, name: unit.name })
                    }
                    className="relative aspect-[4/5] bg-slate-100 overflow-hidden text-left group cursor-pointer"
                  >
                    <img
                      src={unit.brochure}
                      alt={`Brosur SPMB ${unit.name}`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div
                      className="absolute bottom-0 left-0 right-0 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white flex items-center justify-between"
                      style={{ backgroundColor: unit.accent }}
                    >
                      <span>{unit.badge}</span>
                      <span className="underline">Perbesar</span>
                    </div>
                  </button>

                  <div className="p-6 flex-1 flex flex-col">
                    <p
                      className="text-[11px] font-extrabold uppercase tracking-wider"
                      style={{ color: unit.accent }}
                    >
                      {unit.period}
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                      {unit.name}
                    </h2>

                    <div className="mt-3 p-3 bg-[#FAF6EC] border border-[#E5D5B2] text-xs space-y-1">
                      <p className="text-slate-600">
                        Biaya Pendaftaran:{' '}
                        <strong className="text-slate-900">{unit.regFee}</strong>
                      </p>
                      <p className="text-slate-800 font-bold">{unit.totalInfo}</p>
                    </div>

                    <ul className="mt-4 space-y-2 text-xs sm:text-[13px] text-slate-700">
                      {unit.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <Check
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: unit.accent }}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                      <a
                        href={unit.daftarHref}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:opacity-90"
                        style={{ backgroundColor: unit.accent }}
                      >
                        Daftar Online {unit.name.split(' ')[0]}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={unit.infoHref}
                          className="inline-flex items-center justify-center px-3 py-2 text-[11px] font-bold uppercase tracking-wider border border-slate-300 text-slate-800 hover:bg-slate-50"
                        >
                          Info &amp; Biaya
                        </a>
                        <a
                          href={unit.statusHref}
                          className="inline-flex items-center justify-center px-3 py-2 text-[11px] font-bold uppercase tracking-wider border border-slate-300 text-slate-800 hover:bg-slate-50"
                        >
                          Cek Status
                        </a>
                      </div>
                      <a
                        href={unit.waHref}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 pt-1.5 text-xs font-bold text-slate-600 hover:text-slate-900"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>WA Panitia: {unit.waLabel}</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4 Langkah Alur Pendaftaran */}
        <section className="py-14 sm:py-20 bg-[#FAF6EC]/70 border-b border-[#E5D5B2]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6B16]">
                Alur Pendaftaran
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#064E3B]">
                4 Langkah Mudah Mendaftar di Al-Afiyah
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {STEPS.map((s) => (
                <div key={s.no} className="bg-white border border-[#E5D5B2] p-6">
                  <span className="text-2xl font-extrabold text-[#9A6B16]">{s.no}</span>
                  <h3 className="mt-2 text-base font-extrabold text-[#064E3B] leading-snug">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Ringkas */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <div className="mb-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6B16]">
                Pertanyaan Umum
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#064E3B]">
                Hal yang Sering Ditanyakan Orang Tua
              </h2>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200">
              {FAQS.map((item, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div key={item.q} className="bg-white">
                    <button
                      type="button"
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-slate-900">
                        {item.q}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#064E3B] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <StickyMobileBar />

      {/* Lightbox Brosur */}
      {previewBrochure && (
        <div
          className="fixed inset-0 z-[80] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setPreviewBrochure(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewBrochure(null)}
              aria-label="Tutup brosur"
              className="absolute top-3 right-3 z-10 w-9 h-9 bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={previewBrochure.src}
              alt={previewBrochure.name}
              className="w-full max-h-[85vh] object-contain bg-slate-950"
            />
          </div>
        </div>
      )}
    </div>
  );
}
