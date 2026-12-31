import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://tkit.alafiyah.id'),
  title: {
    template: '%s | TK IT Afiyah Majalengka',
    default: 'TK IT Afiyah Majalengka | Taman Kanak-Kanak Islam Terpadu Terakreditasi BAN-PDM',
  },
  description:
    'TK IT Afiyah Majalengka (NPSN 69894316) di bawah naungan Yayasan Pendidikan Imam Bonjol. Rahmah • Yaqin • Bertumbuh — Full Day School, Kelas Ber-AC, Pendidikan Qurani & STEAM.',
  authors: [{ name: 'TK IT Afiyah Majalengka' }],
  keywords: [
    'TK IT Afiyah',
    'TK IT Afiyah Majalengka',
    'SPMB TK IT Afiyah',
    'Taman Kanak-Kanak Islam Terpadu Majalengka',
    'TK Islam Majalengka',
    'Yayasan Pendidikan Imam Bonjol',
    'Full Day School TK Majalengka',
  ],
  alternates: {
    canonical: 'https://tkit.alafiyah.id',
  },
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

const tkWebSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://tkit.alafiyah.id/#website',
  url: 'https://tkit.alafiyah.id/',
  name: 'TK IT Afiyah Majalengka',
  alternateName: [
    'TK IT Afiyah Majalengka',
    'TK IT Afiyah',
    'Taman Kanak-Kanak Islam Terpadu Afiyah',
  ],
  description:
    'Taman Kanak-Kanak Islam Terpadu Afiyah Majalengka (Terakreditasi BAN-PDM, NPSN 69894316) di bawah Yayasan Pendidikan Imam Bonjol.',
  inLanguage: 'id-ID',
};

export default function TkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tkWebSiteSchema) }}
      />
      {children}
    </>
  );
}
