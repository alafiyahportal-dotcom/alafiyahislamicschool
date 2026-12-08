import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { TK_CONTACT, TK_RASIO_KELAS, TK_RASIO_NOTE } from '@/lib/tk-data';

export const metadata: Metadata = {
  title: 'Dewan Ustadzah & Rasio Kelas | TKIT Al-Afiyah Majalengka',
  description:
    'Dewan Ustadzah dan rasio pendampingan Kelas A, Kelas B1, serta Kelas B2 di TKIT Al-Afiyah Majalengka.',
};

export default function TkGuruPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans">
      <Navbar schoolSlug="tk" schoolName="TKIT Al-Afiyah" transparentAtTop={false} />
      <main className="flex-1 pt-16 sm:pt-20">
        <section className="bg-[#0C4A6E] text-white py-8 sm:py-10 border-b-4 border-[#e5a93b]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1.5 text-xs text-sky-100/80 mb-1.5">
              <Link href="/tk" className="hover:text-[#e5a93b] transition-colors">
                Beranda TK IT
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#e5a93b]" />
              <span className="text-[#e5a93b] font-semibold">Dewan Ustadzah &amp; Rasio Kelas</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Dewan Ustadzah &amp; Rasio Pendampingan
            </h1>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Foto Resmi Dewan Ustadzah */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 border border-slate-200 rounded-sm overflow-hidden bg-slate-100">
                <img
                  src="/images/tk-kegiatan/dewan-ustadzah.jpg"
                  alt="Dewan Ustadzah TKIT Al-Afiyah Majalengka"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#9A6B16]">
                  Dewan Pendidik TKIT Al-Afiyah
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#073B5C] leading-snug">
                  Pendampingan Hangat melalui Keteladanan dan Pembiasaan
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Seluruh kelas di TKIT Al-Afiyah Majalengka didampingi langsung oleh jajaran ustadzah
                  yang berdedikasi dalam menanamkan adab, pembiasaan ibadah harian, kemandirian,
                  serta menjalin komunikasi aktif dengan ayah dan bunda.
                </p>
              </div>
            </div>

            {/* Rasio Anak & Ustadzah */}
            <div className="pt-8 border-t border-slate-200 space-y-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#9A6B16]">
                  Rombongan Belajar
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#073B5C] mt-1">
                  Rasio Anak dan Ustadzah
                </h2>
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
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="text-lg font-extrabold text-[#073B5C]">{item.kelas}</h3>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#9A6B16] mt-1 pb-3 mb-3 border-b border-slate-200">
                        {item.kapasitas} • {item.pendamping}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 bg-[#FAF6EC] border border-[#E5D5B2] rounded-sm text-sm text-slate-700 leading-relaxed">
                <strong className="text-[#073B5C]">Catatan:</strong> {TK_RASIO_NOTE}
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/tk/spmb"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#073B5C] hover:bg-[#0C527D] text-white text-xs font-extrabold uppercase tracking-wider transition"
              >
                <span>Informasi Biaya &amp; SPMB</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tk/kontak"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-white hover:bg-slate-50 text-[#073B5C] border border-slate-300 text-xs font-extrabold uppercase tracking-wider transition"
              >
                <span>Hubungi Sekolah</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer schoolSlug="tk" />
      <StickyMobileBar schoolSlug="tk" waPhone={TK_CONTACT.waPrimary} schoolName="TKIT Al-Afiyah" />
    </div>
  );
}
