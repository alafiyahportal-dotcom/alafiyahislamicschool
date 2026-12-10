import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: '%s | TK IT Afiyah Majalengka',
    default: 'TK IT Afiyah Majalengka | Taman Kanak-Kanak Islam Terpadu Terakreditasi BAN-PDM',
  },
  description:
    'TK IT Afiyah Majalengka (NPSN 69894316) di bawah naungan Yayasan Pendidikan Imam Bonjol. Hadir menemani setiap perkembangan yang unik melalui keteladanan dan pembiasaan yang shohih.',
  icons: {
    icon: [
      { url: '/images/tk-logo.png', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/images/tk-logo.png',
    apple: '/images/tk-logo.png',
  },
  openGraph: {
    title: 'TK IT Afiyah Majalengka | Taman Kanak-Kanak Islam Terpadu',
    description:
      'Membentuk Generasi Islam Cerdas, Terampil, dan Berakhlak Mulia dengan Bermanhaj Salafush Sholeh. Terakreditasi BAN-PDM.',
    siteName: 'TK IT Afiyah Majalengka',
    locale: 'id_ID',
    type: 'website',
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
    'TK IT Afiyah Majalengka',
    'Taman Kanak-Kanak Islam Terpadu Al-Afiyah',
  ],
  description:
    'Taman Kanak-Kanak Islam Terpadu Al-Afiyah Majalengka (Terakreditasi BAN-PDM) di bawah Yayasan Pendidikan Imam Bonjol.',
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
