import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { TK_CONTACT, TK_PROGRAM_KHAS } from '@/lib/tk-data';

export const metadata: Metadata = {
  title: 'Program Khas | TKIT Al-Afiyah Majalengka',
  description:
    '9 Program Khas TKIT Al-Afiyah Majalengka: Pendidikan Qurani & Diniyah, Full Day School, STEAM, Outing Class, Nature Learning, Experiential Learning, Karakter, Potensi Anak, dan Kemitraan Orang Tua.',
};

export default function TkProgramPage() {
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
              <span className="text-[#e5a93b] font-semibold">Program Khas</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Program Khas TKIT Al-Afiyah Majalengka
            </h1>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
              TKIT Al-Afiyah memiliki program pendidikan yang mengintegrasikan nilai-nilai Islam
              dengan pembelajaran yang menyenangkan, bermakna, dan berorientasi pada perkembangan
              anak. Berikut 9 program khas TKIT Al-Afiyah Majalengka:
            </p>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {TK_PROGRAM_KHAS.map((prog) => (
                <div
                  key={prog.no}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                >
                  <div className="md:col-span-5 aspect-[16/10] bg-slate-100 border border-slate-200 rounded-sm overflow-hidden">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-7 space-y-2">
                    <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#9A6B16]">
                      Program {prog.no}
                    </p>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#073B5C] leading-snug">
                      {prog.title}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {prog.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/tk/dokumentasi"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#073B5C] hover:bg-[#0C527D] text-white text-xs font-extrabold uppercase tracking-wider transition"
              >
                <span>Lihat Galeri Kegiatan Lengkap</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tk/spmb"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#FAF6EC] hover:bg-[#F4ECD8] text-[#073B5C] border border-[#E5D5B2] text-xs font-extrabold uppercase tracking-wider transition"
              >
                <span>Informasi Biaya &amp; SPMB</span>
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
