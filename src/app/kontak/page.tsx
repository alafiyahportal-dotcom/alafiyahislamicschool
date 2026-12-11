import React from 'react';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import ContactFormClient from '@/components/contact/ContactFormClient';
import CampusLocationMapSection from '@/components/landing/CampusLocationMapSection';
import { Phone, MapPin, Clock, ChevronRight, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Kontak & Sekretariat Al-Afiyah | Yayasan Pendidikan Imam Bonjol',
  description:
    'Alamat resmi, nomor WhatsApp layanan SPMB TK IT Afiyah, SDIT Al-Afiyah, dan SMP IT Al-Afiyah Majalengka serta peta lokasi kampus terpadu.',
};

const UNIT_CONTACTS = [
  {
    unit: 'TK IT Afiyah Majalengka',
    badge: 'NPSN 69894316 • Terakreditasi BAN-PDM',
    accent: '#0C527D',
    phoneDisplay: '0821-1783-5974 / 0896-9935-6863',
    waHref:
      'https://wa.me/6282117835974?text=Assalamu%27alaikum%20Admin%20TK%20IT%20Afiyah,%20saya%20ingin%20konsultasi%20SPMB%202026/2027',
    desc: 'Konsultasi pendaftaran kelas A, B1 & B2, program Full Day School, dan jadwal kunjungan sekolah.',
    address: 'Jl. Gerakan Koperasi, Majalengka Wetan, Kec. Majalengka',
  },
  {
    unit: 'SDIT Al-Afiyah Majalengka',
    badge: 'Terakreditasi B Resmi',
    accent: '#004D40',
    phoneDisplay: '0813-1013-9001',
    waHref:
      'https://wa.me/6281310139001?text=Assalamu%27alaikum%20Panitia%20SPMB%20SDIT%20Al-Afiyah,%20saya%20ingin%20konsultasi%20pendaftaran',
    desc: 'Konsultasi kurikulum Smart Akhlak Fitrah, jadwal observasi tanpa tes calistung, dan pendaftaran SPMB.',
    address: 'Lingk. Giri Asih, Jl. Gerakan Koperasi, Majalengka Wetan',
  },
  {
    unit: 'SMP IT Al-Afiyah Majalengka',
    badge: 'Terakreditasi A • SK BAN-PDM 2025',
    accent: '#0B2D72',
    phoneDisplay: '0822-4935-7893',
    waHref:
      'https://wa.me/6282249357893?text=Assalamu%27alaikum%20Panitia%20SPMB%20SMP%20IT%20Al-Afiyah,%20saya%20ingin%20konsultasi%20pendaftaran',
    desc: 'Konsultasi program tahfidz 3–5+ juz, Bahasa Arab aktif, dan promo diskon uang bangunan Gelombang 1.',
    address: 'Jl. Gerakan Koperasi No. 110, Majalengka Wetan, Kab. Majalengka',
  },
];

export default async function KontakPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; unit?: string }>;
}) {
  const params = await searchParams;
  const schoolSlug = (params.school || params.unit || '').toLowerCase();

  if (schoolSlug === 'sd') redirect('/sd/kontak');
  if (schoolSlug === 'tk') redirect('/tk/kontak');
  if (schoolSlug === 'smp') redirect('/smp/kontak');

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
              <span className="text-white font-semibold">Kontak &amp; Sekretariat</span>
            </div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F5B82E]">
              Layanan Informasi &amp; SPMB
            </p>
            <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-white max-w-3xl leading-tight">
              Hubungi Sekretariat &amp; Panitia Unit Al-Afiyah
            </h1>
            <p className="mt-3 text-sm sm:text-base text-emerald-100/90 max-w-2xl leading-relaxed">
              Silakan hubungi langsung nomor WhatsApp resmi masing-masing satuan pendidikan atau
              kunjungi kompleks kampus kami di Majalengka Wetan.
            </p>
          </div>
        </section>

        {/* 3 Kartu Kontak Resmi Tiap Unit */}
        <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {UNIT_CONTACTS.map((c) => (
                <div
                  key={c.unit}
                  className="bg-white border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="px-5 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white"
                      style={{ backgroundColor: c.accent }}
                    >
                      {c.badge}
                    </div>
                    <div className="p-6">
                      <h2 className="text-lg font-extrabold text-slate-900">{c.unit}</h2>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{c.desc}</p>
                      <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs sm:text-sm text-slate-700">
                        <div className="flex items-start gap-2">
                          <Phone
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: c.accent }}
                          />
                          <span className="font-bold">{c.phoneDisplay}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: c.accent }}
                          />
                          <span>{c.address}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <a
                      href={c.waHref}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:opacity-90"
                      style={{ backgroundColor: c.accent }}
                    >
                      Chat WhatsApp Resmi
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Jam Operasional & Formulir Pesan */}
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 bg-[#FAF6EC] border border-[#E5D5B2] p-6 sm:p-8 space-y-5">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6B16]">
                    Sekretariat Yayasan
                  </p>
                  <h2 className="mt-1.5 text-xl font-extrabold text-[#064E3B]">
                    Jam Layanan &amp; Kunjungan Kampus
                  </h2>
                </div>
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-slate-900">Senin – Jumat</p>
                      <p className="text-xs sm:text-sm text-slate-600">07.30 – 15.00 WIB</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-slate-900">Sabtu (Layanan SPMB)</p>
                      <p className="text-xs sm:text-sm text-slate-600">08.00 – 12.00 WIB</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-slate-900">Alamat Kompleks Pendidikan</p>
                      <p className="text-xs sm:text-sm text-slate-600">
                        Jl. Gerakan Koperasi, Majalengka Wetan, Kec. Majalengka, Kab. Majalengka,
                        Jawa Barat 45411
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6B16]">
                  Kirim Pesan Langsung
                </p>
                <h2 className="mt-1.5 text-xl font-extrabold text-[#064E3B] mb-5">
                  Formulir Pertanyaan &amp; Konsultasi
                </h2>
                <ContactFormClient />
              </div>
            </div>
          </div>
        </section>

        {/* Peta Lokasi Kampus */}
        <CampusLocationMapSection unitSlug="foundation" />
      </main>

      <Footer />
      <StickyMobileBar />
    </div>
  );
}
