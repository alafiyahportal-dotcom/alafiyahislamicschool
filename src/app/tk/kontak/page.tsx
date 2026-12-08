import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import { ChevronRight } from 'lucide-react';
import { TK_CONTACT, getTkWaUrl } from '@/lib/tk-data';

export const metadata: Metadata = {
  title: 'Kontak & Lokasi | TKIT Al-Afiyah Majalengka',
  description:
    'Alamat resmi, nomor WhatsApp panitia SPMB, dan Instagram TKIT Al-Afiyah Majalengka di Jl. Gerakan Koperasi, Majalengka Wetan.',
};

export default function TkKontakPage() {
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
              <span className="text-[#e5a93b] font-semibold">Kontak &amp; Lokasi</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Kontak &amp; Lokasi TKIT Al-Afiyah Majalengka
            </h1>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <img
                  src="/images/ypib-logo.png"
                  alt="Logo YPIB"
                  className="w-11 h-11 object-contain border border-slate-200 p-1 rounded-sm"
                />
                <img
                  src="/images/tk-logo.png"
                  alt="Logo TKIT Al-Afiyah Majalengka"
                  className="w-11 h-11 object-contain border border-slate-200 p-1 rounded-sm"
                />
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#9A6B16]">
                    {TK_CONTACT.foundation}
                  </p>
                  <h2 className="text-xl font-extrabold text-[#073B5C]">
                    {TK_CONTACT.schoolName}
                  </h2>
                </div>
              </div>

              <div className="border-t border-b border-slate-200 divide-y divide-slate-200 text-sm">
                <div className="py-3.5 grid grid-cols-3 gap-3">
                  <span className="text-slate-500 font-medium">Alamat</span>
                  <span className="col-span-2 font-bold text-slate-900">{TK_CONTACT.address}</span>
                </div>
                <div className="py-3.5 grid grid-cols-3 gap-3">
                  <span className="text-slate-500 font-medium">WhatsApp 1</span>
                  <a
                    href={getTkWaUrl(TK_CONTACT.waPrimary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="col-span-2 font-bold text-[#0C527D] hover:underline"
                  >
                    {TK_CONTACT.waPrimaryLabel}
                  </a>
                </div>
                <div className="py-3.5 grid grid-cols-3 gap-3">
                  <span className="text-slate-500 font-medium">WhatsApp 2</span>
                  <a
                    href={getTkWaUrl(TK_CONTACT.waSecondary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="col-span-2 font-bold text-[#0C527D] hover:underline"
                  >
                    {TK_CONTACT.waSecondaryLabel}
                  </a>
                </div>
                <div className="py-3.5 grid grid-cols-3 gap-3">
                  <span className="text-slate-500 font-medium">Instagram</span>
                  <a
                    href={TK_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="col-span-2 font-bold text-[#0C527D] hover:underline"
                  >
                    @{TK_CONTACT.instagram}
                  </a>
                </div>
                <div className="py-3.5 grid grid-cols-3 gap-3">
                  <span className="text-slate-500 font-medium">NPSN / Akreditasi</span>
                  <span className="col-span-2 font-bold text-slate-900">
                    {TK_CONTACT.npsn} • {TK_CONTACT.accreditation}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={getTkWaUrl(TK_CONTACT.waPrimary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-5 py-3 rounded-sm bg-[#073B5C] hover:bg-[#0C527D] text-white text-xs font-extrabold uppercase tracking-wider transition"
                >
                  Hubungi WhatsApp 1
                </a>
                <a
                  href={getTkWaUrl(TK_CONTACT.waSecondary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-5 py-3 rounded-sm bg-white hover:bg-slate-50 text-[#073B5C] border border-[#073B5C] text-xs font-extrabold uppercase tracking-wider transition"
                >
                  Hubungi WhatsApp 2
                </a>
                <a
                  href={TK_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-5 py-3 rounded-sm bg-[#FAF6EC] hover:bg-[#F4ECD8] text-[#073B5C] border border-[#E5D5B2] text-xs font-extrabold uppercase tracking-wider transition"
                >
                  Buka Instagram @{TK_CONTACT.instagram}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="aspect-[4/3] border border-slate-200 rounded-sm overflow-hidden bg-slate-100">
                <img
                  src="/images/tk-gedung.jpg"
                  alt="Gedung TKIT Al-Afiyah Majalengka"
                  className="w-full h-full object-cover"
                />
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=TK+IT+Afiyah+Jalan+Gerakan+Koperasi+Majalengka"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-5 py-3 rounded-sm bg-[#e5a93b] hover:bg-[#d4962a] text-slate-950 text-xs font-extrabold uppercase tracking-wider transition"
              >
                Buka Lokasi di Google Maps
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer schoolSlug="tk" />
      <StickyMobileBar schoolSlug="tk" waPhone={TK_CONTACT.waPrimary} schoolName="TKIT Al-Afiyah" />
    </div>
  );
}
