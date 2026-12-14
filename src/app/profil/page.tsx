import React from 'react';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import { getSchoolUrl } from '@/lib/domain';
import { ArrowRight, ChevronRight, Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Profil Yayasan Pendidikan Imam Bonjol | Al-Afiyah Majalengka',
  description:
    'Profil resmi, visi misi, 7 karakter lulusan, perjalanan lembaga, dan satuan pendidikan di bawah naungan Yayasan Pendidikan Imam Bonjol Majalengka.',
};

const MILESTONES = [
  {
    year: 'Pendirian',
    title: 'Prakarsa Yayasan Pendidikan Imam Bonjol',
    desc: 'Yayasan Pendidikan Imam Bonjol (YPIB) didirikan di Majalengka dengan komitmen menghadirkan pendidikan Islam terpadu berbasis Al-Qur’an, keteladanan adab, dan wawasan keilmuan modern.',
  },
  {
    year: 'Usia Dini',
    title: 'Pengembangan TK IT Afiyah Majalengka',
    desc: 'Hadir mendampingi ananda usia 4–6 tahun melalui pendidikan Qurani, pembiasaan ibadah harian, Full Day School, kelas ber-AC, serta pembelajaran STEAM dan Nature Learning (Terakreditasi BAN-PDM, NPSN 69894316).',
  },
  {
    year: 'Jenjang Dasar',
    title: 'Pendirian SDIT Al-Afiyah Majalengka',
    desc: 'Menghadirkan pendidikan dasar ramah anak tanpa tes calistung di Lingkungan Giri Asih dengan pilar Smart Akhlak Fitrah, tahfidz Juz 30 mutqin, dan Outdoor Learning Greenhouse (Terakreditasi B Resmi).',
  },
  {
    year: 'Jenjang Menengah',
    title: 'Penguatan SMP IT Al-Afiyah Majalengka',
    desc: 'Melanjutkan pembinaan remaja muslim berprestasi melalui target tahfidz 3–5+ juz mutqin, Bahasa Arab aktif, Student Character Development, dan Mutaba’ah Digital (Terakreditasi A — SK BAN-PDM 2025).',
  },
];

const KARAKTER_LULUSAN = [
  {
    no: '01',
    title: 'Salimul Aqidah',
    sub: 'Aqidah yang Lurus',
    desc: 'Memahami tauhid dan keimanan berdasarkan Al-Qur’an dan Sunnah shahihah dalam kehidupan sehari-hari.',
  },
  {
    no: '02',
    title: 'Shahihul Ibadah',
    sub: 'Ibadah Sesuai Tuntunan',
    desc: 'Terbiasa menjaga shalat fardhu berjamaah, tilawah Al-Qur’an, zikir, doa harian, dan thaharah dengan benar.',
  },
  {
    no: '03',
    title: 'Matinul Khuluq',
    sub: 'Akhlak yang Kokoh',
    desc: 'Berbakti kepada orang tua, menghormati guru, jujur, disiplin, santun bertutur kata, dan peduli sesama.',
  },
  {
    no: '04',
    title: 'Qadirun ‘Alal Kasbi',
    sub: 'Mandiri & Bertanggung Jawab',
    desc: 'Terlatih mengurus kebutuhan diri sendiri, disiplin terhadap amanah, dan memiliki kecakapan hidup sejak dini.',
  },
  {
    no: '05',
    title: 'Mutsaqqoful Fikr',
    sub: 'Berwawasan Luas',
    desc: 'Cerdas dalam literasi, numerasi, sains, serta mampu berpikir kritis dan kreatif menghadapi perkembangan zaman.',
  },
  {
    no: '06',
    title: 'Qawiyyul Jismi',
    sub: 'Fisik Sehat & Tangguh',
    desc: 'Menjaga kesehatan, pola hidup bersih, serta aktif dalam kegiatan fisik dan olahraga ekstrakurikuler.',
  },
  {
    no: '07',
    title: 'Nafi’un Lighairihi',
    sub: 'Bermanfaat Bagi Sesama',
    desc: 'Memiliki empati sosial, gemar berbagi, bekerja sama dalam kebaikan, dan membawa manfaat bagi lingkungan.',
  },
];

export default async function ProfilPage({
  searchParams,
}: {
  searchParams?: Promise<{ school?: string; unit?: string }>;
}) {
  const params = await searchParams;
  if (params?.school === 'sd' || params?.unit === 'sd') {
    redirect('/sd/profil');
  }
  if (params?.school === 'tk' || params?.unit === 'tk') {
    redirect('/tk/profil');
  }
  if (params?.school === 'smp' || params?.unit === 'smp') {
    redirect('/smp/profil');
  }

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
              <span className="text-white font-semibold">Profil Yayasan</span>
            </div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F5B82E]">
              Yayasan Pendidikan Imam Bonjol Majalengka
            </p>
            <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-white max-w-3xl leading-tight">
              Ekosistem Pendidikan Islam Terpadu Al-Afiyah
            </h1>
            <p className="mt-3 text-sm sm:text-base text-emerald-100/90 max-w-2xl leading-relaxed">
              Menaungi tiga jenjang pendidikan berkesinambungan — TK IT Afiyah, SDIT Al-Afiyah,
              dan SMP IT Al-Afiyah — yang seluruhnya terakreditasi resmi BAN-PDM di Majalengka.
            </p>
          </div>
        </section>

        {/* Pengantar & Foto Asli 3 Unit */}
        <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6B16]">
                Tentang Kami
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#064E3B] leading-tight">
                Menyatukan Pendidikan Qurani, Keteladanan Adab, dan Mutu Akademik
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                Yayasan Pendidikan Imam Bonjol (YPIB) Majalengka berkomitmen membangun ekosistem
                pendidikan Islam terpadu yang ramah anak, terstruktur, dan bermitra erat bersama
                orang tua. Setiap jenjang dirancang agar ananda bertumbuh sesuai fitrah dan tahap
                perkembangannya.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
                  <span>
                    <strong>TK IT Afiyah</strong> — Terakreditasi BAN-PDM (NPSN 69894316) •{' '}
                    <em>Rahmah • Yaqin • Bertumbuh</em>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
                  <span>
                    <strong>SDIT Al-Afiyah</strong> — Terakreditasi B Resmi •{' '}
                    <em>Smart • Akhlak • Fitrah</em>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
                  <span>
                    <strong>SMP IT Al-Afiyah</strong> — Terakreditasi A (SK BAN-PDM 2025) •{' '}
                    <em>Be Smart &amp; Religious</em>
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
              <div className="aspect-[4/3] overflow-hidden border border-slate-200">
                <img
                  src="/images/tk-gedung.jpg"
                  alt="Gedung TK IT Afiyah Majalengka"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden border border-slate-200">
                <img
                  src="/images/sd-hero-greenhouse.jpg"
                  alt="Outdoor Learning SDIT Al-Afiyah"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden border border-slate-200">
                <img
                  src="/images/smp-halaqah-tahfidz-quran.jpg"
                  alt="Halaqah Tahfidz SMP IT Al-Afiyah"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden border border-slate-200">
                <img
                  src="/images/tk-kegiatan/fieldtrip-satwa.jpg"
                  alt="Field Trip TK IT Afiyah"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Visi & Misi */}
        <section className="py-14 sm:py-20 bg-[#FAF6EC]/70 border-b border-[#E5D5B2]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-[#064E3B] text-white p-7 sm:p-9 border-t-4 border-[#e5a93b]">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F5B82E]">
                Visi Yayasan
              </p>
              <h2 className="mt-3 text-xl sm:text-2xl font-extrabold leading-snug text-white">
                Terwujudnya Generasi Muslim yang Berakidah Lurus, Cinta Al-Qur’an, Berakhlak
                Mulia, Cerdas, dan Mandiri.
              </h2>
              <p className="mt-4 text-sm text-emerald-100/90 leading-relaxed">
                Seluruh program di TK IT, SDIT, dan SMP IT disusun berkesinambungan agar proses
                pendidikan anak terjaga dari usia dini hingga jenjang menengah.
              </p>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#E5D5B2] p-7 sm:p-9">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6B16]">
                Misi Pendidikan YPIB
              </p>
              <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-[#064E3B]">
                Langkah Nyata Pembinaan Generasi
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-slate-700 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
                  <span>
                    Menyelenggarakan pendidikan Islam terpadu yang mengintegrasikan kurikulum
                    nasional dengan pembinaan tahfidz, diniyah, dan akhlak nabawiyah.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
                  <span>
                    Menciptakan lingkungan sekolah yang aman, nyaman, ramah anak, dan kondusif
                    untuk eksplorasi potensi akademik maupun non-akademik.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
                  <span>
                    Mengembangkan kompetensi pendidik yang berdedikasi, beradab, dan menjadi teladan
                    harian bagi peserta didik.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
                  <span>
                    Membangun kemitraan strategis dengan orang tua melalui komunikasi terbuka,
                    kegiatan parenting, dan pendampingan tumbuh kembang anak.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 7 Karakter Lulusan */}
        <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6B16]">
                Standar Pembinaan Karakter
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#064E3B]">
                7 Karakter Lulusan Al-Afiyah
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {KARAKTER_LULUSAN.map((item) => (
                <div
                  key={item.no}
                  className="bg-white border border-slate-200 p-6 hover:border-[#064E3B] transition-colors"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-[#9A6B16]">
                      Pilar {item.no}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">{item.sub}</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#064E3B]">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Perjalanan & Ekosistem 3 Jenjang */}
        <section className="py-14 sm:py-20 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6B16]">
                Tahapan &amp; Pengembangan
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#064E3B]">
                Perjalanan Ekosistem Pendidikan YPIB
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MILESTONES.map((m) => (
                <div key={m.title} className="bg-white border border-slate-200 p-6">
                  <span className="inline-block px-2.5 py-1 bg-[#FAF6EC] border border-[#E5D5B2] text-[11px] font-extrabold uppercase tracking-wider text-[#9A6B16]">
                    {m.year}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold text-[#064E3B]">{m.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={getSchoolUrl('tk')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#0C527D] text-white text-xs font-extrabold uppercase tracking-wider hover:opacity-90"
              >
                Website TK IT Afiyah <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={getSchoolUrl('sd')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#004D40] text-white text-xs font-extrabold uppercase tracking-wider hover:opacity-90"
              >
                Website SDIT Al-Afiyah <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={getSchoolUrl('smp')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B2D72] text-white text-xs font-extrabold uppercase tracking-wider hover:opacity-90"
              >
                Website SMP IT Al-Afiyah <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <StickyMobileBar />
    </div>
  );
}
