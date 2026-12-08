'use client';

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import {
  TK_GALLERY_CATEGORIES,
  TK_GALLERY_ITEMS,
  TkGalleryItem,
} from '@/lib/tk-data';
import { useBackClose } from '@/components/shared/MobileBackNavigationGuard';

export default function TkGalleryClient() {
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [selectedItem, setSelectedItem] = useState<TkGalleryItem | null>(null);

  useBackClose(activeCategory !== 'Semua', () => setActiveCategory('Semua'), 'tk-doc-cat');
  useBackClose(Boolean(selectedItem), () => setSelectedItem(null), 'tk-doc-modal');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered =
    activeCategory === 'Semua'
      ? TK_GALLERY_ITEMS
      : TK_GALLERY_ITEMS.filter((i) => i.category === activeCategory);

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-8">
        {TK_GALLERY_CATEGORIES.map((cat) => {
          const count =
            cat === 'Semua'
              ? TK_GALLERY_ITEMS.length
              : TK_GALLERY_ITEMS.filter((i) => i.category === cat).length;
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-sm text-xs font-extrabold uppercase tracking-wider border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#073B5C] text-white border-[#073B5C]'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-[#073B5C] hover:text-[#073B5C]'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setSelectedItem(item)}
            className="group text-left border border-slate-200 rounded-sm overflow-hidden bg-white hover:border-[#0C527D] transition-colors flex flex-col cursor-pointer"
          >
            <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden">
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A6B16]">
                {item.category}
              </span>
              <h2 className="text-sm font-extrabold text-[#073B5C] mt-1 leading-snug">
                {item.title}
              </h2>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
            </div>
          </button>
        ))}
      </div>

      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 rounded-sm overflow-hidden border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Tutup foto"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[78vh] overflow-auto bg-black flex justify-center">
              <img
                src={selectedItem.src}
                alt={selectedItem.title}
                className="max-h-[78vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 bg-slate-900 text-white">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#F9C100]">
                {selectedItem.category}
              </p>
              <p className="text-sm sm:text-base font-bold mt-0.5">{selectedItem.title}</p>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">{selectedItem.desc}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
