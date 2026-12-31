import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import TkRegistrationClient from './TkRegistrationClient';
import { Loader2 } from 'lucide-react';
import { TK_CONTACT } from '@/lib/tk-data';

export const metadata: Metadata = {
  title: 'Formulir Pendaftaran SPMB 2027/2028 | TK IT Afiyah Majalengka',
  description:
    'Formulir resmi pendaftaran online calon murid baru TK IT Afiyah Majalengka Tahun Ajaran 2027/2028 (Januari–Juni 2027). Pengisian ringkas, kelengkapan berkas dapat menyusul.',
  icons: {
    icon: [{ url: '/images/tk-logo.png', type: 'image/png' }],
    shortcut: '/images/tk-logo.png',
    apple: '/images/tk-logo.png',
  },
  openGraph: {
    title: 'SPMB 2027/2028 TK IT Afiyah Majalengka | Daftar Online',
    description:
      'Rahmah • Yaqin • Bertumbuh. Pendaftaran Januari–Juni 2027 untuk usia 4–6 tahun. Full Day School, Kelas Ber-AC, Qurani & STEAM. Terakreditasi BAN-PDM.',
    url: 'https://tkit.alafiyah.id/spmb/daftar',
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
    title: 'SPMB 2027/2028 TK IT Afiyah Majalengka | Daftar Online',
    description:
      'Pendaftaran Januari–Juni 2027. Full Day School, Kelas Ber-AC, Qurani & STEAM.',
    images: ['https://tkit.alafiyah.id/images/og-tk-spmb-flyer-2027.jpg'],
  },
};

export default function TkRegistrationPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans">
      <Navbar schoolSlug="tk" schoolName="TK IT Afiyah" transparentAtTop={false} />
      <main className="flex-1 pt-16 sm:pt-20">
        <Suspense
          fallback={
            <div className="py-24 text-center">
              <Loader2 className="w-7 h-7 animate-spin mx-auto text-[#0C4A6E]" />
            </div>
          }
        >
          <TkRegistrationClient />
        </Suspense>
      </main>
      <Footer schoolSlug="tk" />
      <StickyMobileBar
        schoolSlug="tk"
        waPhone={TK_CONTACT.waPrimary}
        schoolName="TK IT Afiyah"
      />
    </div>
  );
}
