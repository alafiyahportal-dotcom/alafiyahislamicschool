'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import {
  Search,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertCircle,
  MessageCircle,
  Loader2,
  Copy,
  Check,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import { TK_CONTACT } from '@/lib/tk-data';

interface SearchResultItem {
  id: string;
  registrationNo: string;
  studentName: string;
  nik: string;
  gender: string;
  schoolName: string;
  schoolSlug: string;
  schoolBadge: string;
  status: string;
  isPaid: boolean;
  totalDocs: number;
  validDocs: number;
  parentName: string;
  createdAt: string;
}

function CheckStatusTkContent() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<SearchResultItem[] | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleSearch = async (e?: React.FormEvent, customQuery?: string) => {
    if (e) e.preventDefault();
    const searchQuery = (customQuery !== undefined ? customQuery : query).trim();

    if (!searchQuery || searchQuery.length < 3) {
      setErrorMessage('Masukkan minimal 3 karakter (Nomor Registrasi / Nama Murid).');
      return;
    }

    setIsLoading(true);
    setErrorMessage('');
    setHasSearched(true);

    try {
      const res = await fetch('/api/ppdb/check-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: searchQuery,
          school: 'tk',
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        setErrorMessage(json.error || 'Gagal mencari data pendaftaran.');
        setResults([]);
      } else {
        setResults(json.data || []);
      }
    } catch {
      setErrorMessage('Terjadi gangguan jaringan saat menghubungi server.');
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans">
      <Navbar schoolSlug="tk" schoolName="TKIT Al-Afiyah" transparentAtTop={false} />

      <main className="flex-1 pt-16 sm:pt-20">
        {/* Header */}
        <section className="bg-[#0C4A6E] text-white py-8 sm:py-10 border-b-4 border-[#e5a93b]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <nav
                className="flex items-center gap-1.5 text-xs text-sky-100/80 mb-1.5 flex-wrap"
                aria-label="Breadcrumb"
              >
                <Link href="/tk" className="hover:text-[#e5a93b] transition-colors">
                  Beranda TKIT
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-[#e5a93b]" />
                <Link href="/tk/spmb" className="hover:text-[#e5a93b] transition-colors">
                  SPMB
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-[#e5a93b]" />
                <span className="text-[#e5a93b] font-semibold">Cek Status</span>
              </nav>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Cek Status Pendaftaran SPMB TKIT Al-Afiyah
              </h1>
            </div>

            <Link
              href="/tk/spmb/daftar"
              className="px-4 py-2 rounded-xs bg-[#e5a93b] hover:bg-[#d4962a] text-slate-950 text-xs font-extrabold self-start sm:self-auto shrink-0 transition-colors"
            >
              Isi Formulir Baru
            </Link>
          </div>
        </section>

        {/* Search & Results */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
          <div className="p-5 sm:p-6 rounded-sm bg-[#FAF6EC] border border-[#E5D5B2] space-y-3">
            <form onSubmit={(e) => handleSearch(e)} className="space-y-3">
              <label className="text-xs font-extrabold text-[#073B5C] uppercase tracking-wider block">
                Cari Nomor Registrasi / Nama Calon Murid
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Contoh: REG-TK-2026-1234 atau nama ananda"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xs bg-white border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-[#0C4A6E]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-2.5 rounded-xs bg-[#0C4A6E] hover:bg-[#073B5C] text-white font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-70 shrink-0"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Mencari...</span>
                    </>
                  ) : (
                    <>
                      <span>Cari Data</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>

              {errorMessage && (
                <div className="p-2.5 rounded-xs bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}
            </form>
          </div>

          {hasSearched && results && results.length > 0 && (
            <div className="space-y-4">
              {results.map((item) => {
                const isAccepted = item.status === 'ACCEPTED';
                const isRejected = item.status === 'REJECTED';

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-sm border border-slate-200 p-5 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-extrabold text-[#073B5C] bg-slate-100 px-2.5 py-0.5 rounded-xs">
                            {item.registrationNo}
                          </span>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(item.registrationNo, item.id)}
                            className="text-slate-400 hover:text-[#0C4A6E] cursor-pointer"
                            title="Salin"
                          >
                            {copiedId === item.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                        <h3 className="text-lg font-extrabold text-[#073B5C] mt-1">
                          {item.studentName}
                        </h3>
                        <p className="text-xs text-slate-500">
                          Wali: <strong className="text-slate-700">{item.parentName || '-'}</strong>
                        </p>
                      </div>

                      <div>
                        {isAccepted ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xs text-xs font-bold bg-emerald-100 text-emerald-800">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>DITERIMA</span>
                          </span>
                        ) : isRejected ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xs text-xs font-bold bg-rose-100 text-rose-800">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>BELUM DITERIMA</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xs text-xs font-bold bg-amber-100 text-amber-800">
                            <Clock className="w-3.5 h-3.5" />
                            <span>PROSES VERIFIKASI</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                      <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xs">
                        <span className="text-slate-500 block text-[11px]">Biaya Pendaftaran</span>
                        <strong className={item.isPaid ? 'text-emerald-700' : 'text-amber-700'}>
                          {item.isPaid ? 'Lunas (Rp 200.000)' : 'Menunggu Konfirmasi'}
                        </strong>
                      </div>
                      <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xs">
                        <span className="text-slate-500 block text-[11px]">Berkas</span>
                        <strong className="text-slate-800">
                          {item.validDocs}/{item.totalDocs || 3} Terverifikasi
                        </strong>
                      </div>
                      <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xs col-span-2 sm:col-span-1">
                        <span className="text-slate-500 block text-[11px]">Tanggal Daftar</span>
                        <strong className="text-slate-800">
                          {new Date(item.createdAt).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </strong>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <Link
                        href={`/portal/ppdb/${item.registrationNo}`}
                        className="px-4 py-2 rounded-xs bg-[#073B5C] hover:bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[#e5a93b]" />
                        <span>Buka Portal Murid</span>
                      </Link>
                      <a
                        href={`https://wa.me/${TK_CONTACT.waPrimary}?text=${encodeURIComponent(
                          `Assalamu'alaikum Ustadzah Panitia SPMB TKIT Al-Afiyah, saya ingin menanyakan status pendaftaran No Registrasi ${item.registrationNo}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xs bg-white hover:bg-slate-50 text-[#073B5C] border border-slate-300 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Tanya via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {hasSearched && results && results.length === 0 && !errorMessage && (
            <div className="p-6 rounded-sm bg-slate-50 border border-slate-200 text-center space-y-2">
              <p className="text-sm font-bold text-slate-800">
                Data pendaftaran tidak ditemukan.
              </p>
              <p className="text-xs text-slate-600">
                Pastikan Nomor Registrasi atau nama calon murid sudah sesuai, atau hubungi Ustadzah
                Panitia SPMB di {TK_CONTACT.waPrimaryLabel}.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer schoolSlug="tk" />
      <StickyMobileBar
        schoolSlug="tk"
        waPhone={TK_CONTACT.waPrimary}
        schoolName="TKIT Al-Afiyah"
      />
    </div>
  );
}

export default function TkCheckStatusPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white">
          <Loader2 className="w-7 h-7 animate-spin text-[#0C4A6E]" />
        </div>
      }
    >
      <CheckStatusTkContent />
    </Suspense>
  );
}
