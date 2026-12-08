import React from 'react';
import TkLandingView, { SchoolData } from '@/components/tk/TkLandingView';
import { prisma } from '@/lib/prisma';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TKIT Al-Afiyah Majalengka | Taman Kanak-Kanak Islam Terpadu Terakreditasi BAN-PDM',
  description:
    'TKIT Al-Afiyah Majalengka (NPSN 69894516) di bawah naungan Yayasan Pendidikan Imam Bonjol. Hadir menemani setiap perkembangan yang unik melalui keteladanan dan pembiasaan yang shohih.',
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
    title: 'TKIT Al-Afiyah Majalengka | Taman Kanak-Kanak Islam Terpadu',
    description:
      'Membentuk Generasi Islam Cerdas, Terampil, dan Berakhlak Mulia dengan Bermanhaj Salafush Sholeh. Terakreditasi BAN-PDM.',
    siteName: 'TKIT Al-Afiyah Majalengka',
    locale: 'id_ID',
    type: 'website',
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
    name: 'TKIT Al-Afiyah Majalengka',
    badgeText: 'TKIT AL-AFIYAH MAJALENGKA • TERAKREDITASI BAN-PDM',
    tagline:
      'TKIT Al-Afiyah hadir menemani setiap perkembangan yang unik melalui keteladanan dan pembiasaan yang shohih.',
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
