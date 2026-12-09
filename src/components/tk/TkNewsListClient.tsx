'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { parseNewsMedia } from '@/lib/news-media';

export interface TkNewsItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  author: string | null;
  publishedAt: string;
}

export default function TkNewsListClient({ posts }: { posts: TkNewsItem[] }) {
  const [selectedPost, setSelectedPost] = useState<TkNewsItem | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const openPost = (post: TkNewsItem) => {
    setSelectedPost(post);
    setSlideIdx(0);
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => {
          const parsed = parseNewsMedia(post.content, post.coverImage);
          const thumb =
            parsed.allMedia.find((m) => m.type === 'image')?.url ||
            post.coverImage ||
            '/images/tk-gedung.jpg';

          return (
            <article
              key={post.id}
              onClick={() => openPost(post)}
              className="group border border-slate-200 rounded-sm overflow-hidden bg-white flex flex-col cursor-pointer hover:border-[#0C527D] transition-colors"
            >
              <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumb}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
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
                <h2 className="text-base font-extrabold text-[#073B5C] mt-1 mb-2 leading-snug group-hover:text-[#0C527D]">
                  {post.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1 line-clamp-3">
                  {post.excerpt || parsed.cleanContent}
                </p>
                <span className="mt-3 text-xs font-extrabold uppercase tracking-wider text-[#0C527D]">
                  Baca Selengkapnya →
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Modal Baca Artikel Lengkap */}
      {selectedPost && (() => {
        const parsed = parseNewsMedia(selectedPost.content, selectedPost.coverImage);
        const slides =
          parsed.allMedia.length > 0
            ? parsed.allMedia
            : [{ type: 'image' as const, url: selectedPost.coverImage || '/images/tk-gedung.jpg' }];
        const currentSlide = slides[slideIdx] || slides[0];

        return (
          <div
            onClick={() => setSelectedPost(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-white rounded-sm overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col"
            >
              <div className="px-5 py-3.5 bg-[#0C4A6E] text-white border-b-4 border-[#e5a93b] flex items-center justify-between gap-3 shrink-0">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#F9C100] truncate">
                  {selectedPost.category} •{' '}
                  {new Date(selectedPost.publishedAt).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  aria-label="Tutup artikel"
                  className="p-1 text-white/80 hover:text-white cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto flex-1">
                <div className="relative bg-slate-950 aspect-[16/10] flex items-center justify-center">
                  {currentSlide.type === 'video' ? (
                    <video
                      src={currentSlide.url}
                      controls
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={currentSlide.url}
                      alt={selectedPost.title}
                      className="w-full h-full object-contain"
                    />
                  )}

                  {slides.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)
                        }
                        aria-label="Slide sebelumnya"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSlideIdx((prev) => (prev + 1) % slides.length)}
                        aria-label="Slide berikutnya"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-xs bg-black/70 text-white text-[11px] font-bold">
                        {slideIdx + 1} / {slides.length}
                      </span>
                    </>
                  )}
                </div>

                <div className="p-6 space-y-4">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#073B5C] leading-snug">
                    {selectedPost.title}
                  </h2>
                  {selectedPost.author && (
                    <p className="text-xs text-slate-500">
                      Ditulis oleh <strong className="text-slate-700">{selectedPost.author}</strong>
                    </p>
                  )}
                  <div className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line border-t border-slate-200 pt-4">
                    {parsed.cleanContent}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </>
  );
}
