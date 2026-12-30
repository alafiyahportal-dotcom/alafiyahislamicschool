'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useBackClose } from '@/components/shared/MobileBackNavigationGuard';
import {
  LayoutDashboard,
  Users,
  FileEdit,
  Share2,
  Building2,
  LogOut,
  ChevronDown,
  ExternalLink,
  School,
  Wallet,
  ClipboardCheck,
  MessageSquare,
  UserCheck,
  Newspaper,
  Settings,
  BarChart3,
  Radio,
  Shirt,
  GraduationCap,
  HelpCircle,
  FolderArchive,
  Award,
  X,
  CalendarDays,
  BookMarked,
  ScrollText
} from 'lucide-react';

interface AdminSidebarProps {
  currentRole?: string;
  userName?: string;
  schoolSlug?: 'tk' | 'sd' | 'smp' | 'foundation';
  schoolName?: string;
}

export default function AdminSidebar({
  currentRole = 'SUPERADMIN',
  userName = 'Administrator',
  schoolSlug: initialSchoolSlug = 'foundation',
  schoolName = 'Yayasan Pendidikan Imam Bonjol'
}: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useBackClose(isMobileOpen, () => setIsMobileOpen(false), 'admin-mobile-sidebar');

  // Auto-detect schoolSlug from route pathname to ensure 100% accurate branding
  const schoolSlug = (() => {
    if (pathname.startsWith('/admin/smp')) return 'smp';
    if (pathname.startsWith('/admin/sd')) return 'sd';
    if (pathname.startsWith('/admin/tk')) return 'tk';
    return initialSchoolSlug;
  })();

  useEffect(() => {
    const handleToggle = () => setIsMobileOpen((prev) => !prev);
    const handleClose = () => setIsMobileOpen(false);

    window.addEventListener('toggle-admin-sidebar', handleToggle);
    window.addEventListener('close-admin-sidebar', handleClose);
    return () => {
      window.removeEventListener('toggle-admin-sidebar', handleToggle);
      window.removeEventListener('close-admin-sidebar', handleClose);
    };
  }, []);

  // Close mobile sidebar on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  // Dynamically synchronize browser tab title & favicon based on active unit
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const unitTitle =
        schoolSlug === 'sd'
          ? 'Admin SDIT Al-Afiyah'
          : schoolSlug === 'tk'
          ? 'Admin TK IT Afiyah'
          : schoolSlug === 'smp'
          ? 'Admin SMP IT Al-Afiyah'
          : 'Super Admin | Yayasan Pendidikan Imam Bonjol';

      let pageContext = '';
      if (pathname.includes('/cms')) pageContext = 'Editor Konten CMS';
      else if (pathname.includes('/ppdb')) pageContext = 'Pendaftar SPMB';
      else if (pathname.includes('/students')) pageContext = 'Buku Induk Murid';
      else if (pathname.includes('/achievements')) pageContext = 'Prestasi Murid';
      else if (pathname.includes('/re-registration')) pageContext = 'Daftar Ulang & Seragam';
      else if (pathname.includes('/analytics')) pageContext = 'Analitik & Corong';
      else if (pathname.includes('/finance')) pageContext = 'Kas & Tagihan';
      else if (pathname.includes('/teachers')) pageContext = 'Dewan Guru';
      else if (pathname.includes('/news')) pageContext = 'Berita & Kegiatan';
      else if (pathname.includes('/broadcast')) pageContext = 'WhatsApp Broadcast';
      else if (pathname.includes('/attendance')) pageContext = 'Presensi Murid';
      else if (pathname.includes('/grades')) pageContext = 'Nilai & Rapor';
      else if (pathname.includes('/tahfidz')) pageContext = "Mutaba'ah Tahfidz";
      else if (pathname.includes('/settings')) pageContext = 'Pengaturan Unit';
      else if (pathname.includes('/dashboard')) pageContext = 'Dashboard';

      document.title = pageContext ? `${pageContext} | ${unitTitle}` : `${unitTitle} Majalengka`;

      const iconHref =
        schoolSlug === 'smp'
          ? '/images/smp-logo.png?v=2'
          : schoolSlug === 'sd'
          ? '/images/sd-logo.png?v=2'
          : schoolSlug === 'tk'
          ? '/images/tk-logo.png?v=2'
          : '/images/ypib-logo.png?v=2';
      const iconLinks = document.querySelectorAll<HTMLLinkElement>("link[rel*='icon']");
      if (iconLinks.length === 0) {
        const newLink = document.createElement('link');
        newLink.rel = 'icon';
        newLink.href = iconHref;
        document.getElementsByTagName('head')[0].appendChild(newLink);
      } else {
        iconLinks.forEach((l) => {
          l.href = iconHref;
        });
      }
    }
  }, [schoolSlug, pathname]);

  // Lock body scroll on mobile when drawer is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/session', { method: 'DELETE' });
    } catch {
      // fallback
    }
    document.cookie = 'alafiyah_session=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    document.cookie = 'alafiyah_session=; Path=/; Domain=.alafiyah.id; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    window.location.href = `/login?unit=${schoolSlug === 'foundation' ? 'yayasan' : schoolSlug}`;
  };

  const isFoundation = schoolSlug === 'foundation';

  // Define nav items strictly scoped to role & tenant - prioritized by operational access
  const navItems = [
    {
      name: 'Dashboard',
      href: schoolSlug === 'foundation' ? '/admin/foundation' : `/admin/${schoolSlug}/dashboard`,
      icon: LayoutDashboard,
      active: pathname === '/admin/foundation' || pathname === `/admin/${schoolSlug}/dashboard`
    },
    {
      name: 'Pendaftar SPMB',
      href: schoolSlug === 'foundation' ? '/admin/foundation#pendaftar' : `/admin/${schoolSlug}/ppdb`,
      icon: ClipboardCheck,
      active: pathname.includes('/ppdb') || (schoolSlug === 'foundation' && pathname === '/admin/foundation'),
      badge: 'Baru'
    },
    {
      name: 'Kas & Tagihan',
      href: schoolSlug === 'foundation' ? '/admin/foundation/finance' : `/admin/${schoolSlug}/finance`,
      icon: Wallet,
      active: pathname.endsWith('/finance')
    },
    ...(schoolSlug !== 'tk'
      ? [
          {
            name: 'Affiliate Al-Afiyah',
            href: schoolSlug === 'foundation' ? '/admin/foundation/affiliates' : `/admin/${schoolSlug}/affiliates`,
            icon: Share2,
            active: pathname.includes('/affiliate')
          }
        ]
      : []),
    {
      name: 'Editor Konten CMS',
      href: schoolSlug === 'foundation' ? '/admin/foundation/cms' : `/admin/${schoolSlug}/cms`,
      icon: FileEdit,
      active: pathname.endsWith('/cms')
    },
    {
      name: 'Buku Induk Murid',
      href: schoolSlug === 'foundation' ? '/admin/foundation/students' : `/admin/${schoolSlug}/students`,
      icon: GraduationCap,
      active: pathname.endsWith('/students'),
      sectionLabel: 'Akademik & Siswa'
    },
    {
      name: 'Daftar Ulang & Seragam',
      href: schoolSlug === 'foundation' ? '/admin/foundation/re-registration' : `/admin/${schoolSlug}/re-registration`,
      icon: Shirt,
      active: pathname.endsWith('/re-registration')
    },
    {
      name: 'Dewan Guru',
      href: schoolSlug === 'foundation' ? '/admin/foundation/users' : `/admin/${schoolSlug}/teachers`,
      icon: UserCheck,
      active: pathname.endsWith('/teachers') || (schoolSlug === 'foundation' && pathname.endsWith('/users'))
    },
    {
      name: 'Prestasi Murid',
      href: schoolSlug === 'foundation' ? '/admin/foundation/achievements' : `/admin/${schoolSlug}/achievements`,
      icon: Award,
      active: pathname.endsWith('/achievements')
    },
    {
      name: 'Kabar & Artikel Blog',
      href: schoolSlug === 'foundation' ? '/admin/foundation/cms' : `/admin/${schoolSlug}/news`,
      icon: Newspaper,
      active: pathname.endsWith('/news'),
      sectionLabel: 'Komunikasi & Publikasi'
    },
    {
      name: 'Pusat WhatsApp & Log',
      href: schoolSlug === 'foundation' ? '/admin/foundation/broadcast' : `/admin/${schoolSlug}/broadcast`,
      icon: Radio,
      active: pathname.endsWith('/broadcast') || pathname.endsWith('/notifications')
    },
    // SIAKAD Features (Presensi, Nilai & Rapor, Tahfidz) disembunyikan sementara sesuai instruksi.
    ...((!isFoundation && false)
      ? [
          {
            name: 'Presensi Murid',
            href: `/admin/${schoolSlug}/attendance`,
            icon: CalendarDays,
            active: pathname.endsWith('/attendance'),
            sectionLabel: 'SIAKAD — Akademik'
          },
          {
            name: 'Nilai & Rapor',
            href: `/admin/${schoolSlug}/grades`,
            icon: BookMarked,
            active: pathname.endsWith('/grades')
          },
          {
            name: 'Mutaba\'ah Tahfidz',
            href: `/admin/${schoolSlug}/tahfidz`,
            icon: ScrollText,
            active: pathname.endsWith('/tahfidz')
          }
        ]
      : []),
    {
      name: 'Analitik & Corong',
      href: schoolSlug === 'foundation' ? '/admin/foundation/analytics' : `/admin/${schoolSlug}/analytics`,
      icon: BarChart3,
      active: pathname.endsWith('/analytics'),
      sectionLabel: 'Sistem & Pengaturan'
    },
    {
      name: isFoundation ? 'Pengaturan Yayasan' : 'Pengaturan Unit',
      href: schoolSlug === 'foundation' ? '/admin/foundation/settings' : `/admin/${schoolSlug}/settings`,
      icon: Settings,
      active: pathname.endsWith('/settings')
    }
  ];

  // Dynamic color palette per school unit — Solid Executive Sidebar matching Reference
  const isSmp = schoolSlug === 'smp';
  const isTk = schoolSlug === 'tk';

  const sidebarTheme = isSmp
    ? {
        sidebarBg: '#0B2D72',
        activeText: 'text-[#0B2D72] font-bold',
        activeIcon: 'text-[#0B2D72]',
        accentText: 'text-[#ffd51e]',
        badgeClass: 'bg-[#ffd51e] text-[#0B2D72]',
      }
    : isTk
    ? {
        sidebarBg: '#0C4A6E',
        activeText: 'text-[#0C4A6E] font-bold',
        activeIcon: 'text-[#0C4A6E]',
        accentText: 'text-[#F5B82E]',
        badgeClass: 'bg-[#F5B82E] text-[#0C4A6E]',
      }
    : {
        sidebarBg: '#004D40',
        activeText: 'text-[#004D40] font-bold',
        activeIcon: 'text-[#004D40]',
        accentText: 'text-[#F5B82E]',
        badgeClass: 'bg-[#F5B82E] text-[#004D40]',
      };

  const unitLogoSrc =
    schoolSlug === 'smp'
      ? '/images/smp-logo.png'
      : schoolSlug === 'sd'
      ? '/images/sd-logo.png'
      : schoolSlug === 'tk'
      ? '/images/tk-logo.png'
      : '/images/ypib-logo.png';

  const unitDisplayName =
    schoolSlug === 'tk'
      ? 'TK IT Afiyah'
      : schoolSlug === 'sd'
      ? 'SDIT Al-Afiyah'
      : schoolSlug === 'smp'
      ? 'SMP IT Al-Afiyah'
      : 'Yayasan Al-Afiyah';

  const renderSidebarContent = (isMobileDrawer: boolean) => (
    <div
      className="flex flex-col h-full justify-between min-h-0 text-white"
      style={{ backgroundColor: sidebarTheme.sidebarBg }}
    >
      <div className="flex flex-col flex-1 min-h-0">
        {/* Centered Unit Brand Header (Matching Reference Video) */}
        <div className="relative flex-shrink-0 pt-6 pb-5 px-5 text-center border-b border-white/10">
          {isMobileDrawer && (
            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              aria-label="Tutup Navigasi"
              className="absolute top-3.5 right-3.5 p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          <div className="w-14 h-14 rounded-full bg-white p-2 shadow-md mx-auto flex items-center justify-center">
            <img
              src={unitLogoSrc}
              alt={`Logo ${unitDisplayName}`}
              className="w-full h-full object-contain"
            />
          </div>

          <h2 className="mt-3 text-base font-extrabold text-white tracking-tight truncate">
            {unitDisplayName}
          </h2>
          <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mt-0.5 ${sidebarTheme.accentText}`}>
            Panel Admin
          </p>
        </div>

        {/* Optional Superadmin Switcher */}
        {isFoundation && currentRole === 'SUPERADMIN' && (
          <div className="flex-shrink-0 px-4 py-3 border-b border-white/10">
            <div className="relative">
              <select
                value={schoolSlug}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === 'foundation') router.push('/admin/foundation');
                  else router.push(`/admin/${val}/dashboard`);
                  if (isMobileDrawer) setIsMobileOpen(false);
                }}
                aria-label="Pilih Unit Sekolah"
                className="w-full text-xs font-semibold text-white bg-white/10 border border-white/20 rounded-xl px-3 py-2 pr-8 appearance-none focus:outline-none focus:bg-white/15 cursor-pointer"
              >
                <option value="foundation" className="text-slate-900">Yayasan Pusat</option>
                <option value="tk" className="text-slate-900">TK IT Afiyah</option>
                <option value="sd" className="text-slate-900">SDIT Al-Afiyah</option>
                <option value="smp" className="text-slate-900">SMP IT Al-Afiyah</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-white/75 absolute right-2.5 top-2.5 pointer-events-none" />
            </div>
          </div>
        )}

        {/* Navigation Items (Scrollable Middle Section — White Active Pill) */}
        <nav className="p-3.5 space-y-1 flex-1 min-h-0 overflow-y-auto overscroll-contain">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <React.Fragment key={item.name}>
                {'sectionLabel' in item && item.sectionLabel && (
                  <div className="pt-3.5 pb-1 px-3 flex items-center gap-2">
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-white/45 whitespace-nowrap">
                      {item.sectionLabel}
                    </span>
                    <div className="flex-1 h-px bg-white/10" />
                  </div>
                )}
                <Link
                  href={item.href}
                  prefetch={false}
                  onClick={() => {
                    if (isMobileDrawer) setIsMobileOpen(false);
                  }}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] transition-all ${
                    item.active
                      ? `bg-white shadow-sm ${sidebarTheme.activeText}`
                      : 'text-white/85 font-medium hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3 truncate">
                    <Icon
                      className={`w-4 h-4 flex-shrink-0 ${
                        item.active ? sidebarTheme.activeIcon : 'text-white/75'
                      }`}
                    />
                    <span className="truncate">{item.name}</span>
                  </div>

                  {'badge' in item && item.badge && (
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold flex-shrink-0 ${sidebarTheme.badgeClass}`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section: Clean Keluar / Logout */}
      <div className="flex-shrink-0 p-3.5 border-t border-white/10">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          <span>Keluar / Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. Desktop Fixed/Sticky Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col justify-between flex-shrink-0 h-screen sticky top-0 self-start z-30 select-none overflow-hidden shadow-md">
        {renderSidebarContent(false)}
      </aside>

      {/* 2. Mobile & Tablet Slide-Out Drawer */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] shadow-2xl flex flex-col justify-between select-none lg:hidden transform transition-transform duration-300 ease-in-out overflow-hidden ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Navigasi Menu Mobile"
      >
        {renderSidebarContent(true)}
      </aside>
    </>
  );
}
