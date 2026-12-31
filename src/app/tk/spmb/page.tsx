import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import { ChevronRight, Download } from 'lucide-react';
import {
  TK_BIAYA_AWAL_MASUK,
  TK_CONTACT,
  TK_SYARAT_PENDAFTARAN,
  getTkWaUrl,
} from '@/lib/tk-data';

export const metadata: Metadata = {
  title: 'Informasi & Biaya SPMB 2027/2028 | TK IT Afiyah Majalengka',
  description:
    'Sistem Penerimaan Murid Baru (SPMB) TK IT Afiyah Majalengka Tahun Ajaran 2027/2028 (Januari–Juni 2027): syarat pendaftaran, rincian biaya awal masuk Putra & Putri, dan brosur resmi.',
  openGraph: {
    title: 'SPMB 2027/2028 TK IT Afiyah Majalengka | Pendaftaran Dibuka',
    description:
      'Rahmah • Yaqin • Bertumbuh. Pendaftaran Januari–Juni 2027 untuk usia 4–6 tahun. Full Day School, Kelas Ber-AC, Qurani & STEAM. Terakreditasi BAN-PDM.',
    url: 'https://tkit.alafiyah.id/spmb',
    siteName: 'TK IT Afiyah Majalengka',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: 'https://tkit.alafiyah.id/images/og-tk-spmb-flyer-2027.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Flyer SPMB 2027/2028 TK IT Afiyah Majalengka',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SPMB 2027/2028 TK IT Afiyah Majalengka',
    description:
      'Pendaftaran Januari–Juni 2027. Full Day School, Kelas Ber-AC, Qurani & STEAM.',
    images: ['https://tkit.alafiyah.id/images/og-tk-spmb-flyer-2027.jpg'],
  },
};

export default function TkSpmbPage() {
  const waPrimaryUrl = getTkWaUrl(TK_CONTACT.waPrimary);
  const waSecondaryUrl = getTkWaUrl(TK_CONTACT.waSecondary);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans">
      <Navbar schoolSlug="tk" schoolName="TK IT Afiyah" transparentAtTop={false} />
      <main className="flex-1 pt-16 sm:pt-20">
        <section className="bg-[#0C4A6E] text-white py-8 sm:py-10 border-b-4 border-[#e5a93b]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-sky-100/80 mb-1.5">
                <Link href="/tk" className="hover:text-[#e5a93b] transition-colors">
                  Beranda TKIT
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-[#e5a93b]" />
                <span className="text-[#e5a93b] font-semibold">SPMB &amp; Biaya</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                SPMB TK IT Afiyah Majalengka ({TK_CONTACT.academicYear})
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                href="/tk/spmb/daftar"
                className="px-4 py-2.5 rounded-xs bg-[#e5a93b] hover:bg-[#d4962a] text-slate-950 text-xs font-extrabold uppercase tracking-wider transition-colors"
              >
                Isi Formulir Online
              </Link>
              <Link
                href="/tk/spmb/cek-status"
                className="px-4 py-2.5 rounded-xs bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold transition-colors"
              >
                Cek Status
              </Link>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Kiri: Biaya & Syarat */}
            <div className="lg:col-span-7 space-y-10">
              {/* Jadwal & Ringkasan */}
              <div className="p-5 bg-[#FAF6EC] border border-[#E5D5B2] rounded-sm space-y-1.5">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#9A6B16]">
                  Periode Pendaftaran
                </p>
                <p className="text-base sm:text-lg font-extrabold text-[#073B5C]">
                  Sistem Penerimaan Murid Baru: {TK_CONTACT.spmbPeriod}
                </p>
                <p className="text-xs sm:text-sm text-slate-700">
                  Diperuntukkan bagi calon peserta didik usia 4–6 tahun (Kelas A, B1, dan B2).
                </p>
              </div>

              {/* Tabel Biaya Awal Masuk */}
              <div className="space-y-4">
                <h2 className="text-xl font-extrabold text-[#073B5C]">
                  Rincian Biaya Awal Masuk
                </h2>
                <div className="border-t border-b border-slate-200 divide-y divide-slate-200 text-sm">
                  {TK_BIAYA_AWAL_MASUK.map((row) => (
                    <div key={row.label} className="py-3 flex items-center justify-between gap-4">
                      <span className="text-slate-600">{row.label}</span>
                      <span className="font-bold text-slate-900 whitespace-nowrap">
                        {row.amount}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-[#073B5C] text-white rounded-sm">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#F9C100]">
                      Total Biaya Putri
                    </p>
                    <p className="text-2xl font-extrabold mt-0.5">Rp 2.563.500</p>
                  </div>
                  <div className="p-4 bg-[#0C527D] text-white rounded-sm">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#F9C100]">
                      Total Biaya Putra
                    </p>
                    <p className="text-2xl font-extrabold mt-0.5">Rp 2.433.500</p>
                  </div>
                </div>
              </div>

              {/* Syarat Pendaftaran */}
              <div id="syarat" className="pt-6 border-t border-slate-200 space-y-4">
                <h2 className="text-xl font-extrabold text-[#073B5C]">Syarat Pendaftaran</h2>
                <ol className="list-decimal list-inside space-y-2 text-sm sm:text-base text-slate-700">
                  {TK_SYARAT_PENDAFTARAN.map((item) => (
                    <li key={item} className="font-medium">
                      {item}
                    </li>
                  ))}
                </ol>

                <div className="pt-4 flex flex-wrap gap-3">
                  <Link
                    href="/tk/spmb/daftar"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-sm bg-[#0C4A6E] hover:bg-[#073B5C] text-white text-xs font-extrabold uppercase tracking-wider transition"
                  >
                    Isi Formulir Pendaftaran Online
                  </Link>
                  <a
                    href={waPrimaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-sm bg-white hover:bg-slate-50 text-[#073B5C] border border-[#073B5C] text-xs font-extrabold uppercase tracking-wider transition"
                  >
                    Tanya via WA ({TK_CONTACT.waPrimaryLabel})
                  </a>
                  <a
                    href={waSecondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-sm bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-bold uppercase tracking-wider transition"
                  >
                    WhatsApp 2 ({TK_CONTACT.waSecondaryLabel})
                  </a>
                </div>
              </div>
            </div>

            {/* Kanan: Brosur Resmi */}
            <div id="brosur" className="lg:col-span-5 space-y-3">
              <div className="border border-slate-200 rounded-sm p-2 bg-white">
                <img
                  src="/images/tk-brosur-spmb.jpg?v=5"
                  alt="Brosur Resmi SPMB TK IT Afiyah Majalengka"
                  className="w-full h-auto object-contain"
                />
              </div>
              <a
                href="/images/tk-brosur-spmb.jpg?v=5"
                download="Brosur-SPMB-TKIT-Al-Afiyah-Majalengka.jpg"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-[#e5a93b] hover:bg-[#d4962a] text-slate-950 text-xs font-extrabold uppercase tracking-wider transition"
              >
                <Download className="w-4 h-4" />
                <span>Unduh Brosur Resmi (JPG)</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer schoolSlug="tk" />
      <StickyMobileBar schoolSlug="tk" waPhone={TK_CONTACT.waPrimary} schoolName="TK IT Afiyah" />
    </div>
  );
}
