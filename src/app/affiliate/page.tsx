'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Check,
  Copy,
  Eye,
  EyeOff,
  Loader2,
  X,
} from 'lucide-react';
import { DEFAULT_AFFILIATE_CONTENT, AffiliateCMSData } from '@/types/affiliate-cms';
import { INDONESIA_BANKS } from '@/lib/constants/banks';

function formatRupiah(value: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

const PERSONA_TABS = {
  wali: {
    label: 'Wali Murid',
    title: 'Wali Murid & Keluarga Besar Al-Afiyah',
    description:
      'Pengalaman nyata putra-putri Anda belajar di SDIT & SMP IT Al-Afiyah adalah rekomendasi paling tulus bagi sesama orang tua.',
    benefit:
      'Komisi dapat dicairkan langsung ke rekening bank orang tua atau dimanfaatkan untuk membantu kebutuhan pendidikan ananda.',
    template:
      "Assalamu'alaikum Ayah/Bunda, bagi yang sedang mencari sekolah Islam terpadu di Majalengka dengan bimbingan tahfidz dan karakter islami, SPMB SDIT & SMP IT Al-Afiyah sudah dibuka. Info & pendaftaran resmi: https://alafiyah.id/ref/KODE-ANDA",
  },
  guru: {
    label: 'Guru & Asatidz',
    title: 'Dewan Guru, Asatidz & Tenaga Pendidik',
    description:
      'Bantu peserta didik melanjutkan pendidikan ke jenjang SDIT maupun SMP IT Al-Afiyah yang terarah dan terjaga pembinaannya.',
    benefit:
      'Setiap rekomendasi yang valid tercatat otomatis di dashboard pribadi secara transparan.',
    template:
      "Bismillah. Untuk wali murid yang mencari kelanjutan sekolah Islam terpadu (SDIT & SMP IT Al-Afiyah Majalengka) dengan kurikulum unggul, tahfidz, dan adab harian, pendaftaran online tersedia di: https://alafiyah.id/ref/KODE-ANDA",
  },
  alumni: {
    label: 'Alumni',
    title: 'Alumni & Pelajar Al-Afiyah',
    description:
      'Jadilah jembatan kebaikan untuk adik kelas, saudara, dan tetangga yang ingin merasakan lingkungan belajar di Al-Afiyah.',
    benefit:
      'Bisa dikerjakan fleksibel dari mana saja tanpa modal dan tanpa mengganggu waktu belajar atau kuliah.',
    template:
      'Assalamu’alaikum! Buat yang sedang mencari SDIT atau SMP IT di Majalengka dengan pembinaan tahfidz dan adab yang kuat, saya rekomendasikan Al-Afiyah. Daftar resminya di sini: https://alafiyah.id/ref/KODE-ANDA',
  },
  relawan: {
    label: 'Simpatisan & Umum',
    title: 'Penggiat Dakwah, Majelis & Masyarakat Umum',
    description:
      'Terbuka untuk siapa saja yang ingin ikut menyebarkan informasi pendidikan Islam terpadu di Majalengka dan sekitarnya.',
    benefit:
      'Pendaftaran 100% gratis, langsung mendapatkan link rujukan pribadi, dan pencairan transparan ke rekening bank.',
    template:
      "Assalamu'alaikum wr. wb. Telah dibuka SPMB SDIT & SMP IT Al-Afiyah Majalengka. Informasi lengkap dan formulir pendaftaran online dapat diakses melalui tautan resmi berikut: https://alafiyah.id/ref/KODE-ANDA",
  },
} as const;

type PersonaKey = keyof typeof PERSONA_TABS;

const FAQ_ITEMS = [
  {
    q: 'Apakah pendaftaran Program Affiliate Al-Afiyah dikenakan biaya?',
    a: 'Tidak. Pendaftaran 100% gratis tanpa biaya pendaftaran, tanpa target minimal, dan tanpa potongan tersembunyi.',
  },
  {
    q: 'Unit sekolah mana saja yang termasuk dalam Program Affiliate?',
    a: 'Program Affiliate resmi berlaku untuk pendaftaran calon murid baru di unit SDIT Al-Afiyah dan SMP IT Al-Afiyah Majalengka.',
  },
  {
    q: 'Kapan komisi dihitung dan dapat dicairkan?',
    a: 'Komisi tahap pertama tercatat saat calon murid menyelesaikan biaya formulir, dan komisi tahap kedua tercatat saat daftar ulang diselesaikan. Pencairan dapat diajukan langsung dari Dashboard Affiliate ke rekening bank Anda.',
  },
  {
    q: 'Bagaimana cara memastikan pendaftar tercatat dari rekomendasi saya?',
    a: 'Bagikan tautan rujukan pribadi Anda (contoh: https://alafiyah.id/ref/KODE-ANDA). Sistem otomatis menyimpan kode rujukan saat calon wali murid membuka tautan tersebut dan mengisi formulir SPMB.',
  },
];

export default function AffiliatePublicPage() {
  const router = useRouter();
  const [schoolSlug, setSchoolSlug] = useState<'sd' | 'smp' | null>(null);
  const [cmsContent, setCmsContent] = useState<Required<AffiliateCMSData>>(DEFAULT_AFFILIATE_CONTENT);

  // Calculator state (SDIT & SMP IT only)
  const [calcUnit, setCalcUnit] = useState<'sd' | 'smp'>('sd');
  const [calcStudents, setCalcStudents] = useState<number>(5);

  // Persona & FAQ state
  const [activePersona, setActivePersona] = useState<PersonaKey>('wali');
  const [copiedTemplate, setCopiedTemplate] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Registration modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPersonaRole, setSelectedPersonaRole] = useState<PersonaKey | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    referralCode: '',
    bankName: '',
    bankAccountNumber: '',
    bankAccountHolder: '',
  });
  const [isCustomBank, setIsCustomBank] = useState(false);
  const [customBankName, setCustomBankName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showBankDetails, setShowBankDetails] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const s = params.get('school') || params.get('unit');
      if (s === 'smp') {
        setSchoolSlug('smp');
        setCalcUnit('smp');
      } else if (s === 'sd') {
        setSchoolSlug('sd');
        setCalcUnit('sd');
      }
    }
    document.title = 'Program Affiliate Resmi | Al-Afiyah Majalengka';
  }, []);

  useEffect(() => {
    fetch('/api/affiliate/content')
      .then((r) => r.json())
      .then((res) => {
        if (res.success && res.content) {
          setCmsContent((prev) => ({ ...prev, ...res.content }));
        }
      })
      .catch(() => {});
  }, []);

  const isSmp = schoolSlug === 'smp';
  const primaryBg = isSmp ? 'bg-[#030164]' : 'bg-[#00594f]';
  const primaryDarkBg = isSmp ? 'bg-[#02014a]' : 'bg-[#003831]';
  const primaryHoverBg = isSmp ? 'hover:bg-[#090580]' : 'hover:bg-[#003831]';
  const primaryText = isSmp ? 'text-[#030164]' : 'text-[#003831]';
  const accentText = isSmp ? 'text-[#030164]' : 'text-[#00594f]';
  const goldBorder = isSmp ? 'border-[#ffd51e]' : 'border-[#e5a93b]';
  const goldBg = isSmp ? 'bg-[#ffd51e] hover:bg-amber-300' : 'bg-[#e5a93b] hover:bg-[#f2b84b]';

  const sdFormFee = cmsContent.commissionFormSd ?? cmsContent.commissionFormFee ?? 50000;
  const sdReRegFee = cmsContent.commissionReRegSd ?? 100000;
  const smpFormFee = cmsContent.commissionFormSmp ?? 50000;
  const smpReRegFee = cmsContent.commissionReRegSmp ?? 100000;

  const activeFormFee = calcUnit === 'smp' ? smpFormFee : sdFormFee;
  const activeReRegFee = calcUnit === 'smp' ? smpReRegFee : sdReRegFee;
  const formTotal = calcStudents * activeFormFee;
  const reRegTotal = calcStudents * activeReRegFee;
  const grandTotal = formTotal + reRegTotal;

  const currentPersona = PERSONA_TABS[activePersona];

  const openRegisterModal = (role?: PersonaKey) => {
    if (role) setSelectedPersonaRole(role);
    setErrorMessage('');
    setSuccessMessage('');
    setIsModalOpen(true);
  };

  const handleCopyTemplate = () => {
    navigator.clipboard.writeText(currentPersona.template);
    setCopiedTemplate(true);
    setTimeout(() => setCopiedTemplate(false), 2000);
  };

  const handleRegisterAffiliate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    if (formData.password && formData.password.length < 6) {
      setErrorMessage('Kata sandi minimal terdiri dari 6 karakter.');
      setIsLoading(false);
      return;
    }
    if (formData.password && formData.password !== formData.confirmPassword) {
      setErrorMessage('Konfirmasi kata sandi tidak cocok.');
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/affiliate/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password || 'password123',
          referralCode: formData.referralCode || undefined,
          bankName: isCustomBank
            ? customBankName.trim() || 'Bank Lainnya'
            : formData.bankName.trim() || 'Pilihan Bank Lainnya',
          bankAccountNumber: formData.bankAccountNumber || '-',
          bankAccountHolder: formData.bankAccountHolder || formData.fullName,
          personaRole: selectedPersonaRole || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || 'Gagal mendaftarkan akun Affiliate Al-Afiyah.');
        setIsLoading(false);
        return;
      }

      try {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch {
        // ignore
      }

      setSuccessMessage('Pendaftaran berhasil. Mengalihkan ke Dashboard Affiliate...');
      setTimeout(() => {
        router.push(data.redirectUrl || '/affiliate/dashboard');
      }, 1200);
    } catch {
      setErrorMessage('Terjadi kendala koneksi internet. Silakan coba kembali.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans antialiased">
      <Navbar schoolSlug={schoolSlug || undefined} transparentAtTop={false} />

      <main className="flex-1 pt-16 sm:pt-20">
        {/* 1. HERO HEADER (MATCHING SDIT & SMP IT EDITORIAL STYLE) */}
        <section className={`${primaryBg} text-white border-b-4 ${goldBorder}`}>
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <nav
                className="flex items-center gap-1.5 text-xs text-white/75 flex-wrap"
                aria-label="Breadcrumb"
              >
                <Link
                  href={schoolSlug ? `/${schoolSlug}` : '/'}
                  className="hover:text-[#e5a93b] transition-colors"
                >
                  {isSmp ? 'Beranda SMP IT' : schoolSlug === 'sd' ? 'Beranda SDIT' : 'Beranda'}
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-[#e5a93b]" />
                <span className="text-[#e5a93b] font-semibold">Program Affiliate</span>
              </nav>

              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#e5a93b]">
                Program Rujukan Resmi SDIT &amp; SMP IT Al-Afiyah
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight text-white">
                {cmsContent.heroHeadline} {cmsContent.heroHighlight}
              </h1>

              <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl">
                Ajak keluarga, kerabat, dan lingkungan sekitar bergabung di SDIT atau SMP IT
                Al-Afiyah Majalengka. Setiap pendaftaran valid melalui tautan pribadi Anda
                memperoleh apresiasi komisi transparan hingga{' '}
                <strong className="text-white">{formatRupiah(sdFormFee + sdReRegFee)}</strong> per
                murid.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openRegisterModal()}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-sm ${goldBg} text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer`}
                >
                  <span>Daftar Affiliate Gratis</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <span>Masuk Dashboard</span>
                </Link>
                <Link
                  href="/affiliate/panduan"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-sm text-white/90 hover:text-[#e5a93b] font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <span>Panduan</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-white/20 rounded-sm overflow-hidden bg-white/5">
                <div className="aspect-[4/3] bg-slate-900 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cmsContent.heroPhoto1 || '/images/sd-activity-halaqah-tahfidz.jpg'}
                    alt="Kegiatan Pembelajaran Al-Afiyah Majalengka"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 grid grid-cols-2 divide-x divide-white/15 text-center">
                  <div className="pr-3">
                    <p className="text-[11px] uppercase tracking-wider text-white/75 font-bold">
                      Komisi SDIT
                    </p>
                    <p className="text-lg font-extrabold text-[#e5a93b] mt-0.5">
                      {formatRupiah(sdFormFee + sdReRegFee)}
                    </p>
                  </div>
                  <div className="pl-3">
                    <p className="text-[11px] uppercase tracking-wider text-white/75 font-bold">
                      Komisi SMP IT
                    </p>
                    <p className="text-lg font-extrabold text-[#e5a93b] mt-0.5">
                      {formatRupiah(smpFormFee + smpReRegFee)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. 4-COLUMN HIGHLIGHT STRIP (MATCHING SDIT & SMP IT) */}
        <section className="max-w-6xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 bg-[#FAF6EC] border-b sm:border-x border-[#E5D5B2]">
            {[
              { label: 'BIAYA DAFTAR', title: '100% GRATIS\nTANPA MODAL' },
              { label: 'UNIT BERLAKU', title: 'SDIT & SMP IT\nAL-AFIYAH' },
              { label: 'KOMISI TOTAL', title: `${formatRupiah(sdFormFee + sdReRegFee)}\nPER MURID` },
              { label: 'PENCAIRAN', title: 'TRANSFER BANK\nTRANSPARAN' },
            ].map((item, idx) => (
              <div
                key={item.label}
                className={`px-4 py-6 sm:px-6 sm:py-7 text-center border-[#E5D5B2] ${
                  idx % 2 === 0 ? 'border-r' : 'lg:border-r'
                } ${idx < 2 ? 'border-b lg:border-b-0' : ''} ${
                  idx === 3 ? 'lg:border-r-0' : ''
                }`}
              >
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A6B16]">
                  {item.label}
                </p>
                <div className="w-8 h-[2px] bg-[#e5a93b] mx-auto my-2" />
                <p
                  className={`text-xs sm:text-sm font-extrabold uppercase whitespace-pre-line leading-snug ${primaryText}`}
                >
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. SKEMA KOMISI & SIMULASI */}
        <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Kiri: Skema 2 Tahap */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className={`text-xs font-extrabold uppercase tracking-[0.14em] ${accentText}`}>
                  Skema Apresiasi
                </p>
                <h2 className={`text-2xl sm:text-3xl font-extrabold mt-1 ${primaryText}`}>
                  Komisi Transparan dalam 2 Tahap
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Setiap pendaftar yang masuk melalui link rujukan Anda tercatat otomatis di
                  dashboard secara real-time untuk unit SDIT dan SMP IT Al-Afiyah.
                </p>
              </div>

              <div className="border-t border-b border-slate-200 divide-y divide-slate-200">
                <div className="py-4 flex items-start justify-between gap-4">
                  <div>
                    <p className={`text-sm font-extrabold ${primaryText}`}>
                      Tahap 1 — Pembelian Formulir SPMB
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Diterima saat calon murid menyelesaikan biaya pendaftaran awal (SDIT / SMP IT).
                    </p>
                  </div>
                  <span className={`text-base font-extrabold whitespace-nowrap ${accentText}`}>
                    {formatRupiah(activeFormFee)}
                  </span>
                </div>

                <div className="py-4 flex items-start justify-between gap-4">
                  <div>
                    <p className={`text-sm font-extrabold ${primaryText}`}>
                      Tahap 2 — Daftar Ulang Murid Baru
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Diterima saat calon murid dinyatakan diterima dan menyelesaikan daftar ulang.
                    </p>
                  </div>
                  <span className={`text-base font-extrabold whitespace-nowrap ${accentText}`}>
                    {formatRupiah(activeReRegFee)}
                  </span>
                </div>

                <div className="py-4 flex items-center justify-between gap-4 bg-[#FAF6EC] px-4 -mx-4 sm:mx-0 sm:px-4">
                  <span className={`text-xs font-extrabold uppercase tracking-wider ${primaryText}`}>
                    Total Apresiasi per Murid
                  </span>
                  <span className={`text-lg font-extrabold ${primaryText}`}>
                    {formatRupiah(activeFormFee + activeReRegFee)}
                  </span>
                </div>
              </div>
            </div>

            {/* Kanan: Simulasi Komisi */}
            <div className="lg:col-span-6 p-6 sm:p-7 rounded-sm bg-[#FAF6EC] border border-[#E5D5B2] space-y-5">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#9A6B16]">
                  Simulasi Perhitungan
                </p>
                <h3 className={`text-xl font-extrabold mt-0.5 ${primaryText}`}>
                  Hitung Estimasi Komisi Anda
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setCalcUnit('sd')}
                  className={`py-2.5 px-3 rounded-xs text-xs font-extrabold uppercase tracking-wider border transition-colors cursor-pointer ${
                    calcUnit === 'sd'
                      ? `${primaryBg} text-white border-transparent`
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  SDIT Al-Afiyah
                </button>
                <button
                  type="button"
                  onClick={() => setCalcUnit('smp')}
                  className={`py-2.5 px-3 rounded-xs text-xs font-extrabold uppercase tracking-wider border transition-colors cursor-pointer ${
                    calcUnit === 'smp'
                      ? `${primaryBg} text-white border-transparent`
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  SMP IT Al-Afiyah
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">Jumlah Calon Murid Direkomendasikan</span>
                  <strong className={`text-base font-extrabold ${primaryText}`}>
                    {calcStudents} Murid
                  </strong>
                </div>
                <input
                  type="range"
                  min={1}
                  max={25}
                  value={calcStudents}
                  onChange={(e) => setCalcStudents(Number(e.target.value))}
                  className="w-full accent-[#00594f] cursor-pointer"
                  aria-label="Jumlah calon murid"
                />
                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>1 Murid</span>
                  <span>10 Murid</span>
                  <span>25 Murid</span>
                </div>
              </div>

              <div className="p-4 rounded-sm bg-white border border-[#E5D5B2] space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Tahap Formulir ({calcStudents} × {formatRupiah(activeFormFee)})</span>
                  <strong className="text-slate-900">{formatRupiah(formTotal)}</strong>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Tahap Daftar Ulang ({calcStudents} × {formatRupiah(activeReRegFee)})</span>
                  <strong className="text-slate-900">{formatRupiah(reRegTotal)}</strong>
                </div>
                <div className="pt-2.5 mt-2 border-t border-slate-200 flex items-baseline justify-between">
                  <span className={`font-extrabold uppercase tracking-wider ${primaryText}`}>
                    Total Estimasi
                  </span>
                  <span className={`text-2xl font-extrabold ${accentText}`}>
                    {formatRupiah(grandTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openRegisterModal()}
                className={`w-full py-3 rounded-xs ${primaryBg} ${primaryHoverBg} text-white font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer`}
              >
                <span>Daftar Sekarang &amp; Dapatkan Link</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 4. CARA KERJA (3 LANGKAH RINGKAS) */}
        <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-10">
              <p className={`text-xs font-extrabold uppercase tracking-[0.14em] ${accentText}`}>
                Alur Sederhana
              </p>
              <h2 className={`text-2xl sm:text-3xl font-extrabold mt-1 ${primaryText}`}>
                Cara Kerja Program Affiliate Al-Afiyah
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  no: '01',
                  title: 'Daftar Akun Gratis',
                  desc: 'Isi data singkat untuk mengaktifkan akun affiliate. Tautan rujukan pribadi Anda langsung aktif saat itu juga.',
                },
                {
                  no: '02',
                  title: 'Bagikan Link Rujukan',
                  desc: 'Sebarkan tautan resmi melalui WhatsApp, grup keluarga, atau media sosial kepada calon orang tua murid SDIT & SMP IT.',
                },
                {
                  no: '03',
                  title: 'Pantau & Cairkan Komisi',
                  desc: 'Pantau status pendaftar di Dashboard Affiliate dan ajukan pencairan komisi langsung ke rekening bank Anda.',
                },
              ].map((step) => (
                <div
                  key={step.no}
                  className="p-6 bg-white border border-slate-200 rounded-sm space-y-2.5"
                >
                  <span className="text-xs font-extrabold tracking-widest text-[#9A6B16]">
                    LANGKAH {step.no}
                  </span>
                  <h3 className={`text-lg font-extrabold ${primaryText}`}>{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SIAPA YANG BISA BERGABUNG + CONTOH PESAN WA */}
        <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="max-w-2xl">
              <p className={`text-xs font-extrabold uppercase tracking-[0.14em] ${accentText}`}>
                Terbuka untuk Semua
              </p>
              <h2 className={`text-2xl sm:text-3xl font-extrabold mt-1 ${primaryText}`}>
                Siapa Saja yang Dapat Bergabung?
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(Object.keys(PERSONA_TABS) as PersonaKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActivePersona(key)}
                  className={`px-4 py-2 rounded-xs text-xs font-extrabold uppercase tracking-wider border transition-colors cursor-pointer ${
                    activePersona === key
                      ? `${primaryBg} text-white border-transparent`
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {PERSONA_TABS[key].label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6 p-6 rounded-sm bg-[#FAF6EC] border border-[#E5D5B2] space-y-3">
                <h3 className={`text-lg font-extrabold ${primaryText}`}>{currentPersona.title}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {currentPersona.description}
                </p>
                <p className="text-sm text-slate-700 leading-relaxed pt-2 border-t border-[#E5D5B2]">
                  {currentPersona.benefit}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => openRegisterModal(activePersona)}
                    className={`px-5 py-2.5 rounded-xs ${primaryBg} ${primaryHoverBg} text-white font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer`}
                  >
                    Daftar Sebagai {currentPersona.label}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 p-6 rounded-sm bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                    Contoh Pesan WhatsApp Siap Pakai
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyTemplate}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xs bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    {copiedTemplate ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Teks</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed bg-white p-4 rounded-xs border border-slate-200">
                  {currentPersona.template}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. FAQ RINGKAS */}
        <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
            <div>
              <p className={`text-xs font-extrabold uppercase tracking-[0.14em] ${accentText}`}>
                Tanya Jawab
              </p>
              <h2 className={`text-2xl sm:text-3xl font-extrabold mt-1 ${primaryText}`}>
                Pertanyaan yang Sering Diajukan
              </h2>
            </div>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200 bg-white">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className={`text-sm font-bold ${primaryText}`}>{item.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. BANNER AJAKAN BAWAH (MATCHING SDIT & SMP IT) */}
        <section className={`py-12 ${primaryDarkBg} text-white border-t-4 ${goldBorder}`}>
          <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left max-w-2xl">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#e5a93b]">
                Program Affiliate Al-Afiyah Majalengka
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                {cmsContent.ctaHeadline}
              </h3>
              <p className="text-xs sm:text-sm text-white/85">{cmsContent.ctaSubheadline}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openRegisterModal()}
                className={`px-6 py-3 rounded-sm ${goldBg} text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2 cursor-pointer`}
              >
                <span>Daftar Affiliate Gratis</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/login"
                className="px-5 py-3 rounded-sm bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Login Dashboard
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer schoolSlug={schoolSlug || undefined} />

      {/* MODAL PENDAFTARAN AFFILIATE */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-md bg-white rounded-sm border border-slate-200 shadow-2xl overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`${primaryBg} text-white px-6 py-4 border-b-4 ${goldBorder} flex items-center justify-between`}
            >
              <div>
                <h3 className="text-base font-extrabold">Daftar Affiliate Al-Afiyah</h3>
                <p className="text-xs text-white/80">Gratis • Akun langsung aktif</p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Tutup formulir"
                className="p-1 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterAffiliate} className="p-6 space-y-4">
              {errorMessage && (
                <div className="p-3 rounded-xs bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {errorMessage}
                </div>
              )}
              {successMessage && (
                <div className="p-3 rounded-xs bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                  {successMessage}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Lengkap <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData((p) => ({ ...p, fullName: e.target.value }))}
                  placeholder="Nama lengkap Anda"
                  className="w-full px-3.5 py-2.5 rounded-xs border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email Aktif <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    placeholder="nama@email.com"
                    className="w-full px-3.5 py-2.5 rounded-xs border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nomor WhatsApp <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="0812xxxxxxxx"
                    className="w-full px-3.5 py-2.5 rounded-xs border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kata Sandi <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={formData.password}
                      onChange={(e) => setFormData((p) => ({ ...p, password: e.target.value }))}
                      placeholder="Min. 6 karakter"
                      className="w-full pl-3.5 pr-9 py-2.5 rounded-xs border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-slate-900"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute inset-y-0 right-0 pr-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Ulangi Sandi <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={formData.confirmPassword}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, confirmPassword: e.target.value }))
                      }
                      placeholder="Ulangi sandi"
                      className="w-full pl-3.5 pr-9 py-2.5 rounded-xs border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-slate-900"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((v) => !v)}
                      className="absolute inset-y-0 right-0 pr-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowBankDetails((v) => !v)}
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>
                    {showBankDetails ? 'Sembunyikan' : 'Isi'} Data Rekening Pencairan (Opsional,
                    bisa menyusul)
                  </span>
                  {showBankDetails ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>

                {showBankDetails && (
                  <div className="mt-3 p-3.5 rounded-xs bg-slate-50 border border-slate-200 space-y-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Nama Bank / E-Wallet
                      </label>
                      <select
                        value={isCustomBank ? '__OTHER__' : formData.bankName}
                        onChange={(e) => {
                          if (e.target.value === '__OTHER__') {
                            setIsCustomBank(true);
                            setFormData((p) => ({ ...p, bankName: '' }));
                          } else {
                            setIsCustomBank(false);
                            setFormData((p) => ({ ...p, bankName: e.target.value }));
                          }
                        }}
                        className="w-full px-3 py-2 rounded-xs border border-slate-300 bg-white text-xs focus:outline-none"
                      >
                        <option value="">-- Pilih Bank --</option>
                        {INDONESIA_BANKS.map((bank) => (
                          <option key={bank} value={bank}>
                            {bank}
                          </option>
                        ))}
                        <option value="__OTHER__">Bank / E-Wallet Lainnya</option>
                      </select>
                      {isCustomBank && (
                        <input
                          type="text"
                          value={customBankName}
                          onChange={(e) => setCustomBankName(e.target.value)}
                          placeholder="Tulis nama bank"
                          className="mt-2 w-full px-3 py-2 rounded-xs border border-slate-300 bg-white text-xs"
                        />
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={formData.bankAccountNumber}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, bankAccountNumber: e.target.value }))
                        }
                        placeholder="No. Rekening"
                        className="px-3 py-2 rounded-xs border border-slate-300 bg-white text-xs"
                      />
                      <input
                        type="text"
                        value={formData.bankAccountHolder}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, bankAccountHolder: e.target.value }))
                        }
                        placeholder="Atas Nama"
                        className="px-3 py-2 rounded-xs border border-slate-300 bg-white text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-3 rounded-xs ${primaryBg} ${primaryHoverBg} text-white font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70`}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Mendaftarkan...</span>
                  </>
                ) : (
                  <span>Aktifkan Akun Affiliate</span>
                )}
              </button>

              <p className="text-center text-xs text-slate-500">
                Sudah punya akun?{' '}
                <Link href="/login" className={`font-bold hover:underline ${accentText}`}>
                  Masuk di sini
                </Link>
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
