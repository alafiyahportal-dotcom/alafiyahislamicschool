import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import { ChevronRight, ArrowRight } from 'lucide-react';
import {
  TK_CONTACT,
  TK_FASILITAS_PHOTOS,
  TK_FASILITAS_SUMMARY,
} from '@/lib/tk-data';

export const metadata: Metadata = {
  title: 'Sarana & Fasilitas | TKIT Al-Afiyah Majalengka',
  description:
    'Fasilitas TKIT Al-Afiyah Majalengka: 3 ruang kelas ber-AC (Kelas A, B1, B2), 2 kamar mandi ikhwan, 2 akhwat, 1 kamar mandi luar, tempat wudhu, tempat cuci tangan, serta area bermain luas aman dan nyaman.',
};

export default function TkFasilitasPage() {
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
              <span className="text-[#e5a93b] font-semibold">Sarana &amp; Fasilitas</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Sarana &amp; Fasilitas TKIT Al-Afiyah Majalengka
            </h1>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Ringkasan Fasilitas */}
            <div className="space-y-4">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                Lingkungan belajar di <strong>TKIT Al-Afiyah Majalengka</strong> dirancang aman,
                bersih, sejuk, dan lapang sehingga ananda bebas bergerak serta nyaman menjalani
                pembelajaran sehari penuh.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {TK_FASILITAS_SUMMARY.map((item) => (
                  <div
                    key={item.label}
                    className="p-5 bg-[#FAF6EC] border border-[#E5D5B2] rounded-sm space-y-1.5"
                  >
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#9A6B16]">
                      {item.label}
                    </p>
                    <h2 className="text-base font-extrabold text-[#073B5C]">{item.value}</h2>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Galeri Foto Fasilitas */}
            <div className="pt-8 border-t border-slate-200 space-y-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#9A6B16]">
                  Dokumentasi Ruangan &amp; Area Sekolah
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#073B5C] mt-1">
                  Foto Fasilitas TKIT Al-Afiyah
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {TK_FASILITAS_PHOTOS.map((photo) => (
                  <div
                    key={photo.src}
                    className="border border-slate-200 rounded-sm overflow-hidden bg-white flex flex-col"
                  >
                    <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-extrabold text-[#073B5C] leading-snug">
                        {photo.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                        {photo.desc}
                      </p>
                    </div>
                  </div>
                ))}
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
                <span>Jadwalkan Kunjungan Sekolah</span>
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
