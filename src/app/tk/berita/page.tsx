import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import { prisma } from '@/lib/prisma';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { TK_CONTACT, TK_GALLERY_ITEMS } from '@/lib/tk-data';

export const metadata: Metadata = {
  title: 'Berita & Kegiatan | TKIT Al-Afiyah Majalengka',
  description:
    'Berita, pengumuman, dan dokumentasi kegiatan terbaru TKIT Al-Afiyah Majalengka.',
};

export const revalidate = 60;

export default async function TkBeritaPage() {
  let posts: Array<{
    id: string;
    title: string;
    slug: string;
    category: string;
    excerpt: string;
    coverImage: string | null;
    publishedAt: Date;
  }> = [];

  try {
    posts = await prisma.newsPost.findMany({
      where: {
        isPublished: true,
        school: { slug: 'tk' },
      },
      select: {
        id: true,
        title: true,
        slug: true,
        category: true,
        excerpt: true,
        coverImage: true,
        publishedAt: true,
      },
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
      take: 12,
    });
  } catch (err) {
    console.error('Error loading TK news posts:', err);
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans">
      <Navbar schoolSlug="tk" schoolName="TKIT Al-Afiyah" transparentAtTop={false} />
      <main className="flex-1 pt-16 sm:pt-20">
        <section className="bg-[#0C4A6E] text-white py-8 sm:py-10 border-b-4 border-[#e5a93b]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1.5 text-xs text-sky-100/80 mb-1.5">
              <Link href="/tk" className="hover:text-[#e5a93b] transition-colors">
                Beranda TK IT
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#e5a93b]" />
              <span className="text-[#e5a93b] font-semibold">Berita &amp; Kegiatan</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Berita &amp; Kegiatan TKIT Al-Afiyah Majalengka
            </h1>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {posts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <article
                    key={post.id}
                    className="border border-slate-200 rounded-sm overflow-hidden bg-white flex flex-col"
                  >
                    <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                      <img
                        src={post.coverImage || '/images/tk-gedung.jpg'}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A6B16]">
                        {post.category} •{' '}
                        {new Date(post.publishedAt).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </p>
                      <h2 className="text-base font-extrabold text-[#073B5C] mt-1 mb-2 leading-snug">
                        {post.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                        {post.excerpt}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="space-y-8">
                <div className="p-5 bg-[#FAF6EC] border border-[#E5D5B2] rounded-sm">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Dokumentasi kegiatan terbaru TKIT Al-Afiyah Majalengka tersedia pada galeri di
                    bawah ini. Pengumuman dan artikel berkala juga dapat diikuti melalui Instagram
                    resmi{' '}
                    <a
                      href={TK_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#0C527D] underline"
                    >
                      @{TK_CONTACT.instagram}
                    </a>
                    .
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {TK_GALLERY_ITEMS.slice(0, 9).map((item) => (
                    <div
                      key={item.src}
                      className="border border-slate-200 rounded-sm overflow-hidden bg-white flex flex-col"
                    >
                      <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                        <img
                          src={item.src}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A6B16]">
                          {item.category}
                        </p>
                        <h2 className="text-sm font-extrabold text-[#073B5C] mt-1 leading-snug">
                          {item.title}
                        </h2>
                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <Link
                    href="/tk/dokumentasi"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#073B5C] hover:bg-[#0C527D] text-white text-xs font-extrabold uppercase tracking-wider transition"
                  >
                    <span>Lihat Semua Dokumentasi ({TK_GALLERY_ITEMS.length} Foto)</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer schoolSlug="tk" />
      <StickyMobileBar schoolSlug="tk" waPhone={TK_CONTACT.waPrimary} schoolName="TKIT Al-Afiyah" />
    </div>
  );
}
