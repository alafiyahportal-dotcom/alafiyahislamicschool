import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { TK_CONTACT, TK_IDENTITAS } from '@/lib/tk-data';

export const metadata: Metadata = {
  title: 'Profil Sekolah | TKIT Al-Afiyah Majalengka',
  description:
    'Profil resmi TKIT Al-Afiyah Majalengka (NPSN 69894516), Terakreditasi BAN-PDM, di bawah Yayasan Pendidikan Imam Bonjol (YPIB).',
};

export default function TkProfilPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans">
      <Navbar schoolSlug="tk" schoolName="TKIT Al-Afiyah" transparentAtTop={false} />
      <main className="flex-1 pt-16 sm:pt-20">
        {/* Header Editorial Matching SDIT & SMP IT */}
        <section className="bg-[#0C4A6E] text-white py-8 sm:py-10 border-b-4 border-[#e5a93b]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1.5 text-xs text-sky-100/80 mb-1.5">
              <Link href="/tk" className="hover:text-[#e5a93b] transition-colors">
                Beranda TK IT
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#e5a93b]" />
              <span className="text-[#e5a93b] font-semibold">Profil</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Profil TKIT Al-Afiyah Majalengka
            </h1>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* 1. Tentang & Identitas */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#073B5C]">
                  Tentang Sekolah
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  <strong>TKIT Al-Afiyah Majalengka</strong> adalah Taman Kanak-Kanak Islam Terpadu
                  yang telah <strong>Terakreditasi BAN-PDM</strong> (NPSN {TK_CONTACT.npsn}) di bawah
                  naungan <strong>Yayasan Pendidikan Imam Bonjol (YPIB) Majalengka</strong>. TK IT
                  Afiyah hadir menemani setiap perkembangan yang unik melalui keteladanan dan
                  pembiasaan yang shohih untuk membentuk generasi Islam yang cerdas, terampil, dan
                  berakhlak mulia dengan bermanhaj Salafush Sholeh.
                </p>

                <div className="border-t border-b border-slate-200 divide-y divide-slate-200 text-xs sm:text-sm mt-4">
                  {TK_IDENTITAS.map((item) => (
                    <div key={item.label} className="py-2.5 grid grid-cols-3 gap-2">
                      <span className="text-slate-500 font-medium">{item.label}</span>
                      <span className="col-span-2 font-bold text-slate-900">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-slate-100 border border-slate-200">
                  <img
                    src="/images/tk-gedung.jpg"
                    alt="Gedung TKIT Al-Afiyah Majalengka"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 bg-[#FAF6EC] border border-[#E5D5B2] rounded-sm space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/ypib-logo.png"
                      alt="Logo YPIB"
                      className="w-10 h-10 object-contain bg-white p-1 border border-[#E5D5B2] rounded-sm"
                    />
                    <img
                      src="/images/tk-logo.png"
                      alt="Logo TKIT Al-Afiyah"
                      className="w-10 h-10 object-contain bg-white p-1 border border-[#E5D5B2] rounded-sm"
                    />
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#073B5C]">
                        Yayasan Pendidikan Imam Bonjol
                      </p>
                      <p className="text-xs text-slate-600">Terakreditasi BAN-PDM</p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    &ldquo;TKIT Al-Afiyah hadir menemani setiap perkembangan yang unik melalui
                    keteladanan dan pembiasaan yang shohih.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Target Hafalan Ananda */}
            <div id="hafalan" className="pt-8 border-t border-slate-200 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#9A6B16]">
                Pendekatan Pendidikan Qurani
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#073B5C]">
                Target Hafalan Ananda
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-7 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  <p>
                    Di <strong>TKIT Al-Afiyah</strong> tidak ditetapkan target jumlah hafalan tertentu.
                    Ananda dibimbing untuk menghafal <strong>Al-Qur’an Juz 30</strong> sesuai dengan
                    kemampuan dan tahap perkembangan masing-masing. Selain itu, pembelajaran juga
                    mencakup hafalan <strong>doa-doa harian</strong> dan{' '}
                    <strong>hadis pendek</strong>.
                  </p>
                  <p>
                    Setiap ananda memiliki kemampuan dan proses menghafal yang berbeda. Kami
                    mengutamakan <strong>kecintaan terhadap Al-Qur’an</strong> serta pembiasaan
                    mengamalkan doa dan hadis dalam kehidupan sehari-hari.
                  </p>
                </div>
                <div className="md:col-span-5 aspect-[4/3] rounded-sm overflow-hidden border border-slate-200 bg-slate-100">
                  <img
                    src="/images/tk-kegiatan/pembiasaan-sholat-dzuhur.jpg"
                    alt="Pengenalan Pembiasaan Sholat Dzuhur TKIT Al-Afiyah"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Navigasi ke halaman terkait */}
            <div className="pt-8 border-t border-slate-200 flex flex-wrap gap-3">
              <Link
                href="/tk/program"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#073B5C] hover:bg-[#0C527D] text-white text-xs font-extrabold uppercase tracking-wider transition"
              >
                <span>Lihat 9 Program Khas</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tk/guru"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-white hover:bg-slate-50 text-[#073B5C] border border-slate-300 text-xs font-extrabold uppercase tracking-wider transition"
              >
                <span>Dewan Ustadzah &amp; Rasio Kelas</span>
              </Link>
              <Link
                href="/tk/spmb"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#FAF6EC] hover:bg-[#F4ECD8] text-[#073B5C] border border-[#E5D5B2] text-xs font-extrabold uppercase tracking-wider transition"
              >
                <span>Info Biaya &amp; SPMB</span>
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
