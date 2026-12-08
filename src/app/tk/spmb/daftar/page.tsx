import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import TkRegistrationClient from './TkRegistrationClient';
import { Loader2 } from 'lucide-react';
import { TK_CONTACT } from '@/lib/tk-data';

export const metadata: Metadata = {
  title: 'Formulir Pendaftaran SPMB Online | TKIT Al-Afiyah Majalengka',
  description:
    'Formulir resmi pendaftaran awal calon murid baru TKIT Al-Afiyah Majalengka Tahun Ajaran 2026/2027. Pengisian ringkas, kelengkapan data F-PD Dapodik & berkas dapat menyusul.',
  icons: {
    icon: [{ url: '/images/tk-logo.png', type: 'image/png' }],
    shortcut: '/images/tk-logo.png',
    apple: '/images/tk-logo.png',
  },
};

export default function TkRegistrationPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans">
      <Navbar schoolSlug="tk" schoolName="TKIT Al-Afiyah" transparentAtTop={false} />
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
        schoolName="TKIT Al-Afiyah"
      />
    </div>
  );
}
