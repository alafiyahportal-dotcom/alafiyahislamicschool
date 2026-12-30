'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

interface EdukaStatCardsProps {
  stats: {
    totalStudents: number;
    totalRevenue: number;
    totalVerified: number;
    totalAffiliates: number;
  };
  totalTeachers?: number;
  targetQuota?: number;
  schoolSlug?: 'tk' | 'sd' | 'smp' | 'foundation';
}

export default function EdukaStatCards({
  stats,
  totalTeachers = 0,
  targetQuota = 175,
  schoolSlug = 'foundation',
}: EdukaStatCardsProps) {
  const quotaFilledPercentage = Math.min(
    100,
    Math.round(((stats.totalStudents || 0) / Math.max(1, targetQuota)) * 100)
  );

  const formatRupiah = (val: number) => {
    if (val >= 1000000000) {
      return `Rp ${(val / 1000000000).toFixed(1)} M`;
    }
    if (val >= 1000000) {
      return `Rp ${(val / 1000000).toFixed(1)} Jt`;
    }
    if (val >= 1000) {
      return `Rp ${Math.round(val / 1000)} Rb`;
    }
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const isFoundation = schoolSlug === 'foundation';
  const unitLabel =
    schoolSlug === 'sd'
      ? 'SDIT'
      : schoolSlug === 'smp'
      ? 'SMP IT'
      : schoolSlug === 'tk'
      ? 'TK IT'
      : 'YAYASAN';

  const card1Color =
    schoolSlug === 'smp' ? '#0B2D72' : schoolSlug === 'tk' ? '#0C4A6E' : '#004D40';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* CARD 1: TOTAL PENDAFTAR (Solid Unit Primary) */}
      <div
        className="group rounded-2xl p-5 text-white shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[126px]"
        style={{ backgroundColor: card1Color }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-white/80">
            {isFoundation ? 'Total Pendaftar SPMB' : `Total Pendaftar ${unitLabel}`}
          </span>
        </div>
        <div className="mt-4 flex items-end justify-between gap-2">
          <div className="text-3xl font-extrabold tracking-tight tabular-nums leading-none">
            {stats.totalStudents || 0}
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-bold text-white whitespace-nowrap">
            <span>
              {schoolSlug === 'tk'
                ? `${stats.totalVerified || 0} Verif`
                : `${stats.totalAffiliates || 0} Mitra`}
            </span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* CARD 2: KAS MASUK SPMB (Warm Amber/Ochre) */}
      <div className="group rounded-2xl p-5 text-white shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[126px] bg-[#C97A10]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-white/85">
            {isFoundation ? 'Total Kas SPMB' : `Kas Masuk ${unitLabel}`}
          </span>
        </div>
        <div className="mt-4 flex items-end justify-between gap-2">
          <div className="text-2xl sm:text-[26px] font-extrabold tracking-tight tabular-nums leading-none truncate">
            {formatRupiah(stats.totalRevenue || 0)}
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 text-[11px] font-bold text-white whitespace-nowrap">
            <span>{stats.totalVerified || 0} Lunas</span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* CARD 3: TENAGA PENDIDIK / VERIFIKASI (Fresh Emerald) */}
      <div className="group rounded-2xl p-5 text-white shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[126px] bg-[#15803D]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-white/85">
            {isFoundation ? 'Dewan Guru & Staf' : `Pendidik ${unitLabel}`}
          </span>
        </div>
        <div className="mt-4 flex items-end justify-between gap-2">
          <div className="text-3xl font-extrabold tracking-tight tabular-nums leading-none">
            {totalTeachers}
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 text-[11px] font-bold text-white whitespace-nowrap">
            <span>Aktif</span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* CARD 4: KUOTA TERISI (Deep Charcoal) */}
      <div className="group rounded-2xl p-5 text-white shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[126px] bg-[#1E293B]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-white/80">
            {isFoundation ? 'Kuota Terisi' : `Kuota ${unitLabel}`}
          </span>
        </div>
        <div className="mt-4 flex items-end justify-between gap-2">
          <div className="text-3xl font-extrabold tracking-tight tabular-nums leading-none">
            {quotaFilledPercentage}%
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-bold text-white whitespace-nowrap">
            <span>
              {stats.totalStudents || 0}/{targetQuota} Kursi
            </span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </div>
  );
}
