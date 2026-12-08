import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import TkGalleryClient from '@/components/tk/TkGalleryClient';
import { ChevronRight } from 'lucide-react';
import { TK_CONTACT } from '@/lib/tk-data';

export const metadata: Metadata = {
  title: 'Dokumentasi Kegiatan | TKIT Al-Afiyah Majalengka',
  description:
    'Galeri foto kegiatan ibadah, Full Day School, pembelajaran STEAM, Nature Learning, Experiential Learning, Outing Class, Parenting, dan keluarga besar TKIT Al-Afiyah Majalengka.',
};

export default function TkDokumentasiPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans">
      <Navbar schoolSlug="tk" schoolName="TKIT Al-Afiyah" transparentAtTop={false} />
      <main className="flex-1 pt-16 sm:pt-20">
        <section className="bg-[#0C4A6E] text-white py-8 sm:py-10 border-b-4 border-[#e5a93b]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1.5 text-xs text-sky-100/80 mb-1.5">
              <Link href="/tk" className="hover:text-[#e5a93b] transition-colors">
                Beranda TK IT
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#e5a93b]" />
              <span className="text-[#e5a93b] font-semibold">Dokumentasi Kegiatan</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Dokumentasi Kegiatan &amp; Galeri TKIT Al-Afiyah
            </h1>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <TkGalleryClient />
          </div>
        </section>
      </main>
      <Footer schoolSlug="tk" />
      <StickyMobileBar schoolSlug="tk" waPhone={TK_CONTACT.waPrimary} schoolName="TKIT Al-Afiyah" />
    </div>
  );
}
