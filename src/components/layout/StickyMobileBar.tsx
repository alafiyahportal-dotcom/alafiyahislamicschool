'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, MessageCircle, Search } from 'lucide-react';
import { getStoredReferralCode } from '@/lib/referral';

interface StickyMobileBarProps {
  schoolSlug?: string;
  waPhone?: string;
  schoolName?: string;
}

export default function StickyMobileBar({
  schoolSlug,
  waPhone: customWaPhone,
  schoolName: customSchoolName,
}: StickyMobileBarProps) {
  const waPhone = customWaPhone || (schoolSlug === 'smp' ? '6282249357893' : '6281223344552');
  const schoolName = customSchoolName || (schoolSlug === 'smp' ? 'SMP IT Al-Afiyah' : 'Al-Afiyah');
  const [refCode, setRefCode] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setRefCode(getStoredReferralCode());

    const handleScroll = () => {
      // Hanya tampilkan jika user sudah scroll ke bawah (melewati banner atas ~180px)
      setIsVisible(window.scrollY > 180);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  let targetHref = schoolSlug === 'sd'
    ? '/sd/spmb/daftar'
    : schoolSlug === 'smp'
    ? '/smp/spmb/daftar'
    : schoolSlug === 'tk'
    ? '/tk/spmb/daftar'
    : (schoolSlug ? `/ppdb/daftar?school=${schoolSlug}` : '/ppdb/daftar');
  if (refCode && schoolSlug !== 'tk') {
    targetHref += `${targetHref.includes('?') ? '&' : '?'}ref=${encodeURIComponent(refCode)}`;
  }

  const waHref = `https://wa.me/${waPhone}?text=${encodeURIComponent(
    schoolSlug === 'tk'
      ? "Assalamu'alaikum Ustadzah Panitia SPMB TKIT Al-Afiyah Majalengka, saya ingin bertanya mengenai pendaftaran murid baru 2026/2027."
      : `Assalamu'alaikum Admin ${schoolName}, saya ingin konsultasi mengenai pendaftaran murid baru SPMB 2027/2028.`
  )}`;

  const btnLabel = schoolSlug === 'sd'
    ? 'Daftar SPMB SDIT'
    : schoolSlug === 'tk'
    ? 'Daftar SPMB TKIT'
    : schoolSlug === 'smp'
    ? 'Daftar SPMB SMP IT'
    : 'Daftar SPMB Online';

  const lacakHref = schoolSlug === 'sd'
    ? '/sd/spmb/cek-status'
    : schoolSlug === 'smp'
    ? '/smp/spmb/cek-status'
    : schoolSlug === 'tk'
    ? '/tk/spmb/cek-status'
    : (schoolSlug ? `/ppdb/cek-status?school=${schoolSlug}` : '/ppdb/cek-status');

  return (
    <div className={`fixed bottom-0 inset-x-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t ${
      schoolSlug === 'smp' ? 'border-[#030164]/20' : 'border-[#D4EBE7]'
    } px-3 py-2 shadow-2xl flex items-center space-x-2 max-w-full overflow-hidden transition-all duration-300 ease-out ${
      isVisible ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-full opacity-0 pointer-events-none'
    }`}>
      <a
        href={waHref}
        target="_blank"
        rel="noreferrer"
        className={`w-10 h-10 flex flex-col items-center justify-center rounded-xl transition-colors flex-shrink-0 ${
          schoolSlug === 'smp'
            ? 'bg-blue-50 text-[#030164] border border-[#030164]/20 hover:bg-blue-100'
            : schoolSlug === 'sd'
            ? 'bg-emerald-50 text-[#064e3b] border border-[#064e3b]/20 hover:bg-emerald-100'
            : 'bg-softwater-light text-softwater border border-softwater/30 hover:bg-[#D4EBE7]'
        }`}
        aria-label="Konsultasi WhatsApp"
        title="WhatsApp CS"
      >
        <MessageCircle className="w-4 h-4" />
        <span className={`text-[9px] font-bold leading-none mt-0.5 ${
          schoolSlug === 'smp' ? 'text-[#030164]' : schoolSlug === 'sd' ? 'text-[#064e3b]' : 'text-softwater'
        }`}>Tanya</span>
      </a>

      {schoolSlug !== 'tk' && (
        <Link
          href={lacakHref}
          className={`w-10 h-10 flex flex-col items-center justify-center rounded-xl transition-colors flex-shrink-0 ${
            schoolSlug === 'sd'
              ? 'bg-emerald-50 text-[#064e3b] border border-[#064e3b]/20 hover:bg-emerald-100'
              : schoolSlug === 'smp'
              ? 'bg-amber-50 text-slate-800 border border-amber-200 hover:bg-amber-100'
              : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
          }`}
          aria-label="Cek Status Pendaftaran SPMB"
          title="Lacak Pendaftaran SPMB"
        >
          <Search className={`w-4 h-4 ${schoolSlug === 'sd' ? 'text-[#064e3b]' : schoolSlug === 'smp' ? 'text-amber-600' : 'text-softwater'}`} />
          <span className={`text-[9px] font-bold ${schoolSlug === 'sd' ? 'text-[#064e3b]' : schoolSlug === 'smp' ? 'text-slate-800' : 'text-softwater-dark'} leading-none mt-0.5`}>Lacak</span>
        </Link>
      )}
      
      <Link
        href={targetHref}
        className={`group relative overflow-hidden min-w-0 flex-1 py-2.5 px-3 rounded-full ${
          schoolSlug === 'sd'
            ? 'bg-gradient-to-r from-[#064e3b] to-[#047857] hover:from-[#047857] hover:to-[#00A651] shadow-[#064e3b]/30 text-white'
            : schoolSlug === 'smp'
            ? 'bg-[#030164] hover:bg-[#02004d] text-white border border-[#ffd51e]/40 shadow-[#030164]/40'
            : schoolSlug === 'tk'
            ? 'bg-[#0C4A6E] hover:bg-[#073B5C] text-white border border-[#e5a93b]/40 shadow-[#0C4A6E]/30'
            : 'bg-gradient-to-r from-softwater-dark to-softwater text-white'
        } text-xs font-bold text-center shadow-md flex items-center justify-center space-x-1.5 transition-all active:scale-95`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full animate-cta-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />
        <span className="relative z-10 truncate">{btnLabel}</span>
        <ArrowRight className={`relative z-10 w-3.5 h-3.5 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1 animate-cta-arrow ${schoolSlug === 'smp' ? 'text-[#ffd51e]' : 'text-amber-300'}`} />
      </Link>
    </div>
  );
}

