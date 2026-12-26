import React from 'react';
import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import FoundationLandingView, {
  type FoundationNewsItem,
} from '@/components/foundation/FoundationLandingView';

export const metadata: Metadata = {
  title: 'Yayasan Pendidikan Imam Bonjol Majalengka | Ekosistem Pendidikan Terpadu Al-Afiyah',
  description:
    'Lembaga pendidikan Islam terpadu resmi menaungi TK IT Afiyah, SDIT Al-Afiyah, dan SMP IT Al-Afiyah Majalengka. Memadukan pendidikan Qurani, karakter nabawiyah, dan sains modern.',
  openGraph: {
    title: 'Yayasan Pendidikan Imam Bonjol Majalengka | Ekosistem Pendidikan Terpadu Al-Afiyah',
    description:
      'Menaungi TK IT Afiyah, SDIT Al-Afiyah, dan SMP IT Al-Afiyah Majalengka. Seluruh satuan pendidikan terakreditasi resmi BAN-PDM.',
    siteName: 'Al-Afiyah Islamic School',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: 'https://www.alafiyah.id/images/og-yayasan-1200x630.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Ekosistem Pendidikan Terpadu Al-Afiyah Majalengka — YPIB',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yayasan Pendidikan Imam Bonjol Majalengka | Al-Afiyah',
    description:
      'Ekosistem pendidikan Islam terpadu menaungi TK IT Afiyah, SDIT Al-Afiyah, dan SMP IT Al-Afiyah Majalengka.',
    images: ['https://www.alafiyah.id/images/og-yayasan-1200x630.jpg'],
  },
};

export const revalidate = 60;

export default async function HomePage() {
  let latestNews: FoundationNewsItem[] = [];
  try {
    const posts = await prisma.newsPost.findMany({
      where: { isPublished: true },
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
      take: 3,
      include: {
        school: {
          select: { name: true },
        },
      },
    });
    latestNews = posts.map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      coverImage: p.coverImage,
      category: p.category,
      publishedAt: p.publishedAt ? p.publishedAt.toISOString() : p.createdAt.toISOString(),
      schoolName: p.school?.name || 'YPIB Al-Afiyah',
    }));
  } catch (err) {
    console.error('Error fetching foundation latest news:', err);
  }

  return <FoundationLandingView latestNews={latestNews} />;
}
