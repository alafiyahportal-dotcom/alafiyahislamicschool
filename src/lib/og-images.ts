/**
 * Social share (Open Graph) images per unit.
 * Keep each file < 300 KB and 1200x630 — WhatsApp silently drops larger images
 * and falls back to twitter:image, which leaks another unit's photo.
 */
export const SMP_OG_IMAGE = {
  url: 'https://smpit.alafiyah.id/images/smp-og-brosur-spmb.jpg',
  width: 800,
  height: 1000,
  alt: 'Brosur SPMB SMP IT Al-Afiyah Majalengka T.A. 2027/2028 — Terakreditasi A',
};

export const SD_OG_IMAGE = {
  url: 'https://sdit.alafiyah.id/images/sd-og-brosur-spmb.jpg',
  width: 800,
  height: 1133,
  alt: 'Brosur SPMB SDIT Al-Afiyah Majalengka T.A. 2027/2028 — Smart Akhlak Fitrah',
};
