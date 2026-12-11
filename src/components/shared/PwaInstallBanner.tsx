'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { X } from 'lucide-react';
import { detectActiveUnit, type ActiveUnitType } from '@/components/shared/DynamicUnitThemeColorSync';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

const UNIT_INSTALL_CONFIG: Record<
  ActiveUnitType,
  {
    label: string;
    logo: string;
    bgColor: string;
    btnTextColor: string;
  }
> = {
  tk: {
    label: 'TK IT Afiyah',
    logo: '/images/tk-logo.png',
    bgColor: '#0C527D',
    btnTextColor: '#0C527D',
  },
  sd: {
    label: 'SDIT Al-Afiyah',
    logo: '/images/sd-logo.png',
    bgColor: '#004D40',
    btnTextColor: '#004D40',
  },
  smp: {
    label: 'SMP IT Al-Afiyah',
    logo: '/images/smp-logo.png',
    bgColor: '#0B2D72',
    btnTextColor: '#0B2D72',
  },
  yayasan: {
    label: 'Al-Afiyah YPIB',
    logo: '/images/ypib-logo.png',
    bgColor: '#064E3B',
    btnTextColor: '#064E3B',
  },
};

const DISMISS_DURATION_MS = 24 * 60 * 60 * 1000; // 24 jam

export default function PwaInstallBanner() {
  const pathname = usePathname() || '/';
  const searchParams = useSearchParams();
  const [unit, setUnit] = useState<ActiveUnitType>('yayasan');
  const [visible, setVisible] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showManualGuide, setShowManualGuide] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [installing, setInstalling] = useState(false);

  // Jangan tampilkan di dashboard admin agar tidak menutupi tombol simpan/tabel
  const isAdminRoute = pathname.startsWith('/admin');

  useEffect(() => {
    const detected = detectActiveUnit(pathname, searchParams);
    setUnit(detected);
  }, [pathname, searchParams]);

  useEffect(() => {
    if (typeof window === 'undefined' || isAdminRoute) return;

    // 1. Sudah terinstall sebagai PWA standalone -> jangan tampilkan
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (isStandalone) {
      setVisible(false);
      return;
    }

    // 2. Daftarkan minimal Service Worker agar Android/Chrome memicu native beforeinstallprompt
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
        // Abaikan jika browser membatasi SW (mis. incognito)
      });
    }

    // 3. Deteksi iOS Safari
    const ua = window.navigator.userAgent || '';
    const iosDevice = /iPad|iPhone|iPod/.test(ua) && !(window as Window & { MSStream?: unknown }).MSStream;
    setIsIos(iosDevice);

    // 4. Cek apakah user baru saja menutup banner untuk unit ini
    const activeUnit = detectActiveUnit(pathname, searchParams);
    const dismissKey = `pwa_install_dismissed_${activeUnit}`;
    let recentlyDismissed = false;
    try {
      const dismissedAt = localStorage.getItem(dismissKey);
      if (dismissedAt && Date.now() - Number(dismissedAt) < DISMISS_DURATION_MS) {
        recentlyDismissed = true;
      }
    } catch {}

    // 5. Tangkap native beforeinstallprompt
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      if (!recentlyDismissed) {
        setVisible(true);
      }
    };

    const handleAppInstalled = () => {
      setVisible(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    // Tampilkan banner lembut setelah 1.6 detik di mobile/desktop jika belum di-dismiss
    const timer = window.setTimeout(() => {
      if (!recentlyDismissed) {
        setVisible(true);
      }
    }, 1600);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [isAdminRoute, pathname, searchParams]);

  const handleDismiss = useCallback(() => {
    setVisible(false);
    setShowManualGuide(false);
    try {
      localStorage.setItem(`pwa_install_dismissed_${unit}`, String(Date.now()));
    } catch {}
  }, [unit]);

  const handleInstallClick = useCallback(async () => {
    if (deferredPrompt) {
      setInstalling(true);
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          setVisible(false);
        }
      } catch {
        setShowManualGuide(true);
      } finally {
        setInstalling(false);
        setDeferredPrompt(null);
      }
      return;
    }

    // Fallback ramah untuk iOS Safari / browser tanpa native prompt
    setShowManualGuide(true);
  }, [deferredPrompt]);

  if (!visible || isAdminRoute) return null;

  const cfg = UNIT_INSTALL_CONFIG[unit];

  return (
    <div
      role="dialog"
      aria-label={`Install aplikasi ${cfg.label}`}
      className="fixed bottom-4 left-3 right-3 sm:left-auto sm:right-5 sm:w-[370px] z-[70] animate-[fadeInUp_0.3s_ease-out]"
    >
      <div
        className="relative rounded-2xl p-4 shadow-[0_14px_38px_rgba(0,0,0,0.28)] border border-white/15 text-white"
        style={{ backgroundColor: cfg.bgColor }}
      >
        {/* Tombol Tutup (X) */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Tutup notifikasi install"
          className="absolute top-3 right-3 p-1 rounded-full text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Baris Atas: Logo Putih + Teks Ajakan */}
        <div className="flex items-center gap-3.5 pr-6">
          <div className="w-12 h-12 shrink-0 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-sm">
            <img
              src={cfg.logo}
              alt={`Logo ${cfg.label}`}
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-[13.5px] leading-snug font-semibold text-white">
            Install aplikasi {cfg.label} untuk akses lebih cepat &amp; mudah!
          </p>
        </div>

        {/* Panduan Singkat jika iOS / browser tidak mendukung auto-prompt */}
        {showManualGuide ? (
          <div className="mt-3.5 rounded-xl bg-white/12 border border-white/15 p-3 text-left text-[12px] leading-relaxed text-white/95">
            {isIos ? (
              <p>
                Di Safari iPhone/iPad: ketuk ikon <strong>Bagikan (Share)</strong> di bawah layar, lalu pilih{' '}
                <strong>Tambah ke Layar Utama</strong>.
              </p>
            ) : (
              <p>
                Ketuk ikon menu <strong>⋮</strong> di pojok kanan atas browser, lalu pilih{' '}
                <strong>Install aplikasi</strong> atau <strong>Tambahkan ke layar utama</strong>.
              </p>
            )}
            <button
              type="button"
              onClick={handleDismiss}
              className="mt-2.5 w-full bg-white hover:bg-slate-50 font-bold text-[13px] py-2 rounded-lg shadow-sm transition-colors cursor-pointer"
              style={{ color: cfg.btnTextColor }}
            >
              Oke, Mengerti
            </button>
          </div>
        ) : (
          /* Tombol Utama Putih Full-Width ("Install Sekarang") */
          <button
            type="button"
            onClick={handleInstallClick}
            disabled={installing}
            className="mt-3.5 w-full bg-white hover:bg-slate-50 active:scale-[0.99] disabled:opacity-80 font-bold text-[14px] py-2.5 rounded-xl shadow-sm transition-all cursor-pointer"
            style={{ color: cfg.btnTextColor }}
          >
            {installing ? 'Memproses...' : 'Install Sekarang'}
          </button>
        )}
      </div>
    </div>
  );
}
