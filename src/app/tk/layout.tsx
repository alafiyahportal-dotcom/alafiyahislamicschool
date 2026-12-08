import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: '%s | TKIT Al-Afiyah Majalengka',
    default: 'TKIT Al-Afiyah Majalengka | Taman Kanak-Kanak Islam Terpadu Terakreditasi BAN-PDM',
  },
  description:
    'TKIT Al-Afiyah Majalengka (NPSN 69894516) di bawah naungan Yayasan Pendidikan Imam Bonjol. Hadir menemani setiap perkembangan yang unik melalui keteladanan dan pembiasaan yang shohih.',
  icons: {
    icon: [
      { url: '/images/tk-logo.png', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/images/tk-logo.png',
    apple: '/images/tk-logo.png',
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

const tkWebSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://tkit.alafiyah.id/#website',
  url: 'https://tkit.alafiyah.id/',
  name: 'TKIT Al-Afiyah Majalengka',
  alternateName: [
    'TK IT Al-Afiyah Majalengka',
    'TKIT Al-Afiyah',
    'TKIT Al-Afiyah Majalengka',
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
