'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Loader2,
  Eye,
  EyeOff,
  AlertCircle,
  User,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { extractSubdomain } from '@/lib/domain';
import { applyPwaIdentityToDocument } from '@/components/shared/DynamicUnitThemeColorSync';
import IslamicToast from '@/components/common/IslamicToast';

type UnitKey = 'yayasan' | 'sd' | 'smp' | 'tk';

interface UnitTheme {
  key: UnitKey;
  name: string;
  adminTitle: string;
  subtitle: string;
  copyrightName: string;
  logo: string;
  primaryColor: string;
  homeUrl: string;
}

const UNIT_THEMES: Record<UnitKey, UnitTheme> = {
  sd: {
    key: 'sd',
    name: 'SDIT Al-Afiyah',
    adminTitle: 'SDIT Al-Afiyah Admin',
    subtitle: 'Silakan masuk untuk mengelola SPMB, Mitra, & Konten Website',
    copyrightName: 'SDIT Al-Afiyah',
    logo: '/images/sd-logo.png',
    primaryColor: '#004D40',
    homeUrl: '/sd',
  },
  smp: {
    key: 'smp',
    name: 'SMP IT Al-Afiyah',
    adminTitle: 'SMP IT Al-Afiyah Admin',
    subtitle: 'Silakan masuk untuk mengelola SPMB, Mitra, & Konten Website',
    copyrightName: 'SMP IT Al-Afiyah',
    logo: '/images/smp-logo.png',
    primaryColor: '#0B2D72',
    homeUrl: '/smp',
  },
  tk: {
    key: 'tk',
    name: 'TK IT Afiyah',
    adminTitle: 'TK IT Afiyah Admin',
    subtitle: 'Silakan masuk untuk mengelola SPMB & Konten Website',
    copyrightName: 'TK IT Afiyah',
    logo: '/images/tk-logo.png',
    primaryColor: '#0C4A6E',
    homeUrl: '/tk',
  },
  yayasan: {
    key: 'yayasan',
    name: 'Yayasan Pendidikan Imam Bonjol',
    adminTitle: 'Yayasan Al-Afiyah Admin',
    subtitle: 'Silakan masuk untuk mengelola Ekosistem Unit, SPMB, & Konten Website',
    copyrightName: 'Yayasan Pendidikan Imam Bonjol (YPIB) Majalengka',
    logo: '/images/ypib-logo.png',
    primaryColor: '#064E3B',
    homeUrl: '/',
  },
};

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [toast, setToast] = useState<{
    isOpen: boolean;
    type: 'success' | 'error' | 'info';
    title?: string;
    message: string;
  }>({
    isOpen: false,
    type: 'success',
    message: '',
  });

  const [activeUnit, setActiveUnit] = useState<UnitKey>('sd');
  const [isSubdomainHost, setIsSubdomainHost] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const paramUnit = (params.get('unit') || params.get('school')) as UnitKey | null;
      const sub = extractSubdomain(window.location.host) as UnitKey | null;
      const stored = localStorage.getItem('alafiyah_active_unit') as UnitKey | null;

      if (sub) setIsSubdomainHost(true);

      let resolved: UnitKey = 'yayasan';
      if (paramUnit && ['sd', 'smp', 'tk', 'yayasan'].includes(paramUnit)) {
        resolved = paramUnit;
      } else if (sub && ['sd', 'smp', 'tk'].includes(sub)) {
        resolved = sub;
      } else if (stored && ['sd', 'smp', 'tk', 'yayasan'].includes(stored)) {
        resolved = stored;
      }

      setActiveUnit(resolved);
      applyPwaIdentityToDocument(resolved, '/login');
    }
  }, []);

  const currentTheme = UNIT_THEMES[activeUnit] || UNIT_THEMES.yayasan;
  const effectiveHomeUrl = isSubdomainHost ? '/' : currentTheme.homeUrl;

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = `Login | ${currentTheme.adminTitle}`;
    applyPwaIdentityToDocument(activeUnit, '/login');

    try {
      localStorage.setItem('alafiyah_active_unit', activeUnit);
      document.cookie = `alafiyah_active_unit=${activeUnit}; path=/; max-age=2592000; SameSite=Lax`;
    } catch {}
  }, [activeUnit, currentTheme]);

  const handleLogin = async (targetEmail = email, targetPass = password) => {
    setIsLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: targetEmail,
          password: targetPass,
          unit: activeUnit,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        const errorText = data.error || 'ID atau kata sandi tidak valid';
        setErrorMsg(errorText);
        setToast({
          isOpen: true,
          type: 'error',
          title: 'Login Belum Berhasil',
          message: errorText,
        });
        setIsLoading(false);
        return;
      }

      setIsLoading(false);
      setIsRedirecting(true);
      try {
        sessionStorage.setItem('alafiyah_pwa_splash_seen', '1');
      } catch {}

      const params = new URLSearchParams(window.location.search);
      const callbackUrl = params.get('callbackUrl');
      const targetUrl =
        callbackUrl && callbackUrl.startsWith('/') && !callbackUrl.startsWith('/login')
          ? callbackUrl
          : data.redirectUrl || '/admin/sd/dashboard';

      window.location.href = targetUrl;
    } catch {
      const netError = 'Gangguan jaringan, periksa koneksi Anda.';
      setErrorMsg(netError);
      setIsLoading(false);
      setIsRedirecting(false);
    }
  };

  return (
    <div className="h-[100dvh] overflow-hidden overscroll-none sm:h-auto sm:min-h-screen sm:overflow-visible bg-[#F3F5F8] flex flex-col justify-between py-5 sm:py-10 px-4 sm:px-6 font-sans antialiased text-slate-800">
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-[400px] sm:max-w-[420px] mx-auto">
        {/* Top Unit Logo Badge + Title + Subtitle (Clean Minimalist Executive Style) */}
        <div className="text-center mb-4 sm:mb-7">
          <div
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full mx-auto flex items-center justify-center shadow-md"
            style={{ backgroundColor: currentTheme.primaryColor }}
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white p-1.5 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentTheme.logo}
                alt={currentTheme.name}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <h1 className="mt-3 sm:mt-4 text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {currentTheme.adminTitle}
          </h1>
          <p className="mt-1 text-[11px] sm:text-[13px] text-slate-500 font-medium px-2">
            {currentTheme.subtitle}
          </p>
        </div>

        {/* Clean White Login Card */}
        <div className="w-full bg-white rounded-2xl border border-slate-200/80 shadow-[0_8px_30px_rgba(15,23,42,0.06)] p-5 sm:p-8">
          {errorMsg && (
            <div
              className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-center gap-2"
              role="alert"
            >
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin();
            }}
            className="space-y-4"
          >
            <div>
              <label
                htmlFor="email"
                className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                ID / Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="email"
                  type="text"
                  required
                  autoComplete="username"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Masukkan ID Admin atau Email"
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl bg-white border border-slate-300/90 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-800 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan Password"
                  className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl bg-white border border-slate-300/90 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-800 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label={showPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || isRedirecting}
              className="mt-2 w-full py-3 px-4 rounded-xl text-white font-bold text-sm shadow-sm transition-opacity hover:opacity-95 disabled:opacity-70 flex items-center justify-center gap-2 cursor-pointer"
              style={{ backgroundColor: currentTheme.primaryColor }}
            >
              {isLoading || isRedirecting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Memproses...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Masuk Dashboard</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 text-center">
            <Link
              href={effectiveHomeUrl}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Beranda Website</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Clean Copyright Footer */}
      <footer className="max-w-sm mx-auto w-full pt-3 sm:pt-8 text-center space-y-0.5 sm:space-y-1 text-[11px] text-slate-500">
        <p className="font-semibold text-slate-600">
          © 2026 {currentTheme.copyrightName}
        </p>
        <p className="text-slate-400">
          Designed &amp; Developed by{' '}
          <a
            href="https://modulasystems.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-slate-700 hover:underline"
          >
            modulasystems.com
          </a>
        </p>
      </footer>

      <IslamicToast
        isOpen={toast.isOpen}
        onClose={() => setToast((prev) => ({ ...prev, isOpen: false }))}
        type={toast.type}
        title={toast.title}
        message={toast.message}
        unit={activeUnit}
      />
    </div>
  );
}
