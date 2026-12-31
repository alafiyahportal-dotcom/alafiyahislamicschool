import React from 'react';
import TkLandingView, { SchoolData } from '@/components/tk/TkLandingView';
import { prisma } from '@/lib/prisma';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TK IT Afiyah Majalengka | Taman Kanak-Kanak Islam Terpadu Terakreditasi BAN-PDM',
  description:
    'TK IT Afiyah Majalengka (NPSN 69894316) di bawah naungan Yayasan Pendidikan Imam Bonjol. Rahmah • Yaqin • Bertumbuh — Full Day School, Kelas Ber-AC, Pendidikan Qurani & STEAM.',
  manifest: '/tk-manifest.json',
  icons: {
    icon: [
      { url: '/icons/tk-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/images/tk-logo.png', type: 'image/png' },
    ],
    shortcut: '/icons/tk-192.png',
    apple: '/icons/tk-192.png',
  },
  openGraph: {
    title: 'TK IT Afiyah Majalengka | Taman Kanak-Kanak Islam Terpadu',
    description:
      'Rahmah • Yaqin • Bertumbuh. Terakreditasi BAN-PDM (NPSN 69894316). Full Day School, Kelas Ber-AC, Pendidikan Qurani & STEAM.',
    url: 'https://tkit.alafiyah.id',
    siteName: 'TK IT Afiyah Majalengka',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: 'https://tkit.alafiyah.id/images/og-tk-spmb-flyer-2027.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'SPMB 2027/2028 TK IT Afiyah Majalengka — Terakreditasi BAN-PDM',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TK IT Afiyah Majalengka | SPMB TA 2027/2028',
    description:
      'Rahmah • Yaqin • Bertumbuh. Terakreditasi BAN-PDM (NPSN 69894316). Daftar online di tkit.alafiyah.id/spmb/daftar.',
    images: ['https://tkit.alafiyah.id/images/og-tk-spmb-flyer-2027.jpg'],
  },
};

export const revalidate = 60;

export default async function TkLandingPage() {
  let dbSchool = null;
  let achievements: any[] = [];
  try {
    const [schoolData, achList] = await Promise.all([
      prisma.school.findUnique({
        where: { slug: 'tk' },
        include: {
          teachers: {
            where: { isActive: true },
            orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
          },
          newsPosts: {
            where: { isPublished: true },
            orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
            take: 3,
          },
        },
      }),
      prisma.studentAchievement.findMany({
        where: { school: { slug: 'tk' } },
        orderBy: { createdAt: 'desc' },
      }),
    ]);
    dbSchool = schoolData;
    achievements = achList;
  } catch (err) {
    console.error('Error fetching TK school data, falling back to static content:', err);
  }

  const schoolData: SchoolData = {
    slug: 'tk',
    name: 'TK IT Afiyah Majalengka',
    badgeText: 'TK IT AFIYAH MAJALENGKA • TERAKREDITASI BAN-PDM',
    tagline:
      'TK IT Afiyah hadir menemani setiap perkembangan yang unik melalui keteladanan dan pembiasaan yang shohih.',
    primaryColor: '#0C527D',
    accentColor: '#FBBF24',
    registrationFee: 200000,
    waCenterPhone: '6282117835974',
    address: 'Jl. Gerakan Koperasi, Majalengka Wetan, Kec. Majalengka, Kab. Majalengka',
    heroImage: '/images/tk-gedung.jpg',
    teachers: dbSchool?.teachers || [],
    newsPosts: dbSchool?.newsPosts || [],
    achievements,
  };

  return <TkLandingView school={schoolData} />;
}
