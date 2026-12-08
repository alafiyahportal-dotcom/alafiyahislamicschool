'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  ChevronRight,
  Check,
  MessageCircle,
  Loader2,
  ExternalLink,
  Upload,
  FileText,
  CheckCircle2,
} from 'lucide-react';
import { compressImageClient, convertHeicIfNeeded } from '@/lib/image-compress';
import IslamicToast from '@/components/common/IslamicToast';
import { TK_CONTACT } from '@/lib/tk-data';

type TkDocKey = 'AKTA' | 'KK' | 'FOTO';

const TK_REQUIRED_DOCS_LIST: {
  key: TkDocKey;
  title: string;
  subtitle: string;
}[] = [
  {
    key: 'AKTA',
    title: 'FC Akta Kelahiran',
    subtitle: 'Bisa disusulkan',
  },
  {
    key: 'KK',
    title: 'FC Kartu Keluarga (KK)',
    subtitle: 'Bisa disusulkan',
  },
  {
    key: 'FOTO',
    title: 'Pas Foto 3x4 Ananda',
    subtitle: 'Berwarna (Bisa disusulkan)',
  },
];

export default function TkRegistrationClient() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedBank, setCopiedBank] = useState(false);
  const [deferDocsLater, setDeferDocsLater] = useState(false);
  const [uploadingDocType, setUploadingDocType] = useState<TkDocKey | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<
    Partial<Record<TkDocKey, { fileName: string; fileUrl: string; size: number }>>
  >({});

  const [regResult, setRegResult] = useState<{
    registrationNo: string;
    studentName: string;
    bankName?: string;
    bankAccountNumber?: string;
    bankAccountHolder?: string;
    waCenterPhone?: string;
  } | null>(null);

  const [toast, setToast] = useState<{
    isOpen: boolean;
    type: 'success' | 'error' | 'info';
    title?: string;
    message: string;
  }>({
    isOpen: false,
    type: 'success',
    message: '',
  });

  const [formData, setFormData] = useState({
    studentName: '',
    gender: 'L' as 'L' | 'P',
    classGroup: 'KELAS_A' as 'KELAS_A' | 'KELAS_B',
    dob: '',
    parentName: '',
    parentPhone: '',
    address: '',
  });

  const bankNumber = regResult?.bankAccountNumber?.trim() || '';
  const bankName = regResult?.bankName?.trim() || '';
  const bankHolder = regResult?.bankAccountHolder?.trim() || 'TKIT Al-Afiyah Majalengka';
  const panitiaWa = regResult?.waCenterPhone?.replace(/[^0-9]/g, '') || TK_CONTACT.waPrimary;

  const handleCopyBank = () => {
    if (!bankNumber) return;
    navigator.clipboard.writeText(bankNumber);
    setCopiedBank(true);
    setTimeout(() => setCopiedBank(false), 2000);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, docType: TkDocKey) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingDocType(docType);
    setErrorMessage('');

    try {
      let processedFile = await convertHeicIfNeeded(file);
      if (processedFile.type.startsWith('image/')) {
        try {
          const compressed = await compressImageClient(processedFile, 1600, 1600, 0.84);
          processedFile = compressed.file;
        } catch {
          // fallback to original image
        }
      }
      const body = new FormData();
      body.append('file', processedFile);
      body.append('docType', docType);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body,
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUploadedFiles((prev) => ({
          ...prev,
          [docType]: {
            fileName: file.name || data.fileName,
            fileUrl: data.fileUrl,
            size: data.fileSize || file.size,
          },
        }));
        setDeferDocsLater(false);
      } else {
        setErrorMessage(data.error || 'Gagal mengunggah berkas.');
      }
    } catch {
      setErrorMessage('Terjadi gangguan jaringan saat mengunggah berkas.');
    } finally {
      setUploadingDocType(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    if (!formData.studentName.trim()) {
      setErrorMessage('Nama lengkap ananda wajib diisi.');
      setIsLoading(false);
      return;
    }
    if (!formData.parentName.trim()) {
      setErrorMessage('Nama orang tua / wali wajib diisi.');
      setIsLoading(false);
      return;
    }
    if (!formData.parentPhone.trim()) {
      setErrorMessage('Nomor WhatsApp orang tua / wali wajib diisi.');
      setIsLoading(false);
      return;
    }
    if (!formData.address.trim()) {
      setErrorMessage('Alamat tempat tinggal wajib diisi.');
      setIsLoading(false);
      return;
    }

    const fallbackNik = `3210${Math.floor(100000000000 + Math.random() * 900000000000)}`;

    const uploadedDocsPayload = TK_REQUIRED_DOCS_LIST.map((item) => {
      const uploaded = uploadedFiles[item.key];
      return {
        docType: item.key,
        fileName: uploaded?.fileName || `Belum Diunggah (${item.title})`,
        fileUrl: uploaded?.fileUrl || 'DEFERRED',
      };
    });

    const classLabel =
      formData.classGroup === 'KELAS_A'
        ? 'Kelas A (Usia 4-5 Tahun)'
        : 'Kelas B (Usia 5-6 Tahun)';

    try {
      const res = await fetch('/api/ppdb/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schoolSlug: 'tk',
          studentName: formData.studentName.trim(),
          nik: fallbackNik,
          gender: formData.gender,
          pob: 'Majalengka',
          dob: formData.dob || '2021-07-01',
          address: formData.address.trim(),
          schoolSpecificData: {
            admissionTrack: 'REGULER',
            classGroup: formData.classGroup,
            classLabel,
            programInterest: 'TKIT Al-Afiyah Full Day School',
            dapodikFpdStatus: 'Menyusul saat daftar ulang',
            docsDeferred: deferDocsLater ? 'Disusulkan Nanti' : 'Sebagian/Lengkap Diunggah',
          },
          parentData: {
            fatherName: formData.parentName.trim(),
            fatherPhone: formData.parentPhone.trim(),
            motherPhone: formData.parentPhone.trim(),
            phone: formData.parentPhone.trim(),
          },
          uploadedDocs: uploadedDocsPayload,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Gagal mengirim formulir pendaftaran.');
      }

      const generatedRegNo =
        data.registration?.registrationNo || data.registrationNo || 'REG-TK-2026-OK';

      setIsSuccess(true);
      setRegResult({
        registrationNo: generatedRegNo,
        studentName: formData.studentName.trim(),
        bankName: data.payment?.bankName || '',
        bankAccountNumber: data.payment?.bankAccountNumber || '',
        bankAccountHolder: data.payment?.bankAccountHolder || 'TKIT Al-Afiyah Majalengka',
        waCenterPhone: data.payment?.waCenterPhone || TK_CONTACT.waPrimary,
      });

      setToast({
        isOpen: true,
        type: 'success',
        title: 'Alhamdulillah',
        message: `Pendaftaran ananda ${formData.studentName} berhasil tersimpan.`,
      });

      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch (err: unknown) {
      const error = err as Error;
      const errText = error?.message || 'Terjadi kendala saat mengirim data.';
      setErrorMessage(errText);
      setToast({
        isOpen: true,
        type: 'error',
        title: 'Pendaftaran Belum Berhasil',
        message: errText,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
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
              <span className="text-[#e5a93b] font-semibold">Formulir</span>
            </nav>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Formulir Pendaftaran SPMB TKIT Al-Afiyah
            </h1>
          </div>

          <Link
            href="/tk/spmb/cek-status"
            className="px-4 py-2 rounded-xs bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold self-start sm:self-auto shrink-0 transition-colors"
          >
            Cek Status Pendaftaran
          </Link>
        </div>
      </section>

      {/* Container Formulir */}
      <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
        {isSuccess && regResult ? (
          <div className="p-6 sm:p-8 rounded-sm bg-white border border-slate-200 border-t-4 border-t-[#0C4A6E] shadow-xs text-center space-y-5">
            <div className="w-11 h-11 rounded-full bg-sky-100 text-[#0C4A6E] flex items-center justify-center mx-auto">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-extrabold text-[#0C4A6E] uppercase tracking-wider">
                Pendaftaran Berhasil
              </span>
              <h2 className="text-xl font-extrabold text-[#073B5C]">
                Data Calon Murid Tersimpan
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Ananda <strong>{regResult.studentName}</strong> telah terdaftar di TKIT Al-Afiyah
                Majalengka.
              </p>
            </div>

            <div className="p-4 rounded-sm bg-[#FAF6EC] border border-[#E5D5B2] max-w-xs mx-auto text-center space-y-1">
              <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block">
                Nomor Registrasi
              </span>
              <div className="text-lg font-mono font-extrabold text-[#073B5C]">
                {regResult.registrationNo}
              </div>
            </div>

            <div className="p-4 rounded-sm bg-slate-50 border border-slate-200 max-w-sm mx-auto text-left space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Biaya Pendaftaran:</span>
                <span className="text-xs font-extrabold text-[#0C4A6E]">Rp 200.000</span>
              </div>

              {bankNumber ? (
                <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                  <div>
                    <p className="text-xs font-mono font-bold text-slate-900">
                      {bankName} {bankNumber}
                    </p>
                    <p className="text-[11px] text-slate-500">a.n {bankHolder}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyBank}
                    className="px-2.5 py-1 rounded-xs bg-white border border-slate-300 text-xs font-bold text-[#073B5C] hover:bg-slate-100 cursor-pointer"
                  >
                    {copiedBank ? 'Tersalin' : 'Salin'}
                  </button>
                </div>
              ) : (
                <p className="text-[11px] text-slate-600 pt-2 border-t border-slate-200 leading-relaxed">
                  Silakan konfirmasi pendaftaran &amp; pembayaran melalui WhatsApp Ustadzah Panitia
                  SPMB. Kelengkapan data F-PD Dapodik dapat menyusul saat daftar ulang.
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
              <a
                href={`https://wa.me/${panitiaWa}?text=${encodeURIComponent(
                  `Assalamu'alaikum Ustadzah Panitia SPMB TKIT Al-Afiyah, saya sudah mendaftar dengan No Registrasi ${regResult.registrationNo} atas nama ananda ${regResult.studentName}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xs bg-[#0C4A6E] hover:bg-[#073B5C] text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Konfirmasi WhatsApp</span>
              </a>

              <Link
                href={`/portal/ppdb/${regResult.registrationNo}`}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xs bg-[#073B5C] hover:bg-slate-900 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#e5a93b]" />
                <span>Buka Portal Murid</span>
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="p-5 sm:p-7 rounded-sm bg-white border border-slate-200 space-y-6"
          >
            {errorMessage && (
              <div className="p-3 rounded-xs bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                {errorMessage}
              </div>
            )}

            {/* Info Singkat */}
            <div className="p-3.5 rounded-sm bg-[#FAF6EC] border border-[#E5D5B2] flex items-center justify-between gap-3 text-xs">
              <div>
                <strong className="text-[#073B5C] font-extrabold block">
                  SPMB TKIT Al-Afiyah ({TK_CONTACT.academicYear})
                </strong>
                <span className="text-slate-600 text-[11px]">
                  Pengisian awal ringkas. Data F-PD Dapodik &amp; berkas dapat menyusul.
                </span>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[10px] text-slate-500 block">Pendaftaran</span>
                <strong className="text-[#0C4A6E] font-extrabold">Rp 200.000</strong>
              </div>
            </div>

            {/* 1. Data Calon Murid */}
            <div className="space-y-3.5">
              <h2 className="text-xs font-extrabold text-[#073B5C] uppercase tracking-wider border-b border-slate-200 pb-1.5">
                1. Data Calon Murid
              </h2>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Nama Lengkap Ananda <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.studentName}
                  onChange={(e) => setFormData((p) => ({ ...p, studentName: e.target.value }))}
                  placeholder="Nama lengkap sesuai Akta Kelahiran"
                  className="w-full px-3.5 py-2.5 rounded-xs border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-[#0C4A6E]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  Jenis Kelamin <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFormData((p) => ({ ...p, gender: 'L' }))}
                    className={`py-2.5 px-3 rounded-xs text-xs font-bold border transition-colors cursor-pointer text-center ${
                      formData.gender === 'L'
                        ? 'bg-[#0C4A6E] text-white border-[#0C4A6E]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Laki-laki (Ikhwan)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData((p) => ({ ...p, gender: 'P' }))}
                    className={`py-2.5 px-3 rounded-xs text-xs font-bold border transition-colors cursor-pointer text-center ${
                      formData.gender === 'P'
                        ? 'bg-[#0C4A6E] text-white border-[#0C4A6E]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Perempuan (Akhwat)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Pilihan Kelas <span className="text-rose-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, classGroup: 'KELAS_A' }))}
                      className={`py-2.5 px-2 rounded-xs text-xs font-bold border transition-colors cursor-pointer text-center ${
                        formData.classGroup === 'KELAS_A'
                          ? 'bg-[#0C4A6E] text-white border-[#0C4A6E]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      Kelas A (4–5 th)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, classGroup: 'KELAS_B' }))}
                      className={`py-2.5 px-2 rounded-xs text-xs font-bold border transition-colors cursor-pointer text-center ${
                        formData.classGroup === 'KELAS_B'
                          ? 'bg-[#0C4A6E] text-white border-[#0C4A6E]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      Kelas B (5–6 th)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Tanggal Lahir <span className="text-slate-400 font-normal">(Opsional)</span>
                  </label>
                  <input
                    type="date"
                    value={formData.dob}
                    onChange={(e) => setFormData((p) => ({ ...p, dob: e.target.value }))}
                    className="w-full px-3.5 py-2 rounded-xs border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-[#0C4A6E]"
                  />
                </div>
              </div>
            </div>

            {/* 2. Data Orang Tua */}
            <div className="space-y-3.5">
              <h2 className="text-xs font-extrabold text-[#073B5C] uppercase tracking-wider border-b border-slate-200 pb-1.5">
                2. Data Orang Tua / Wali
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Nama Orang Tua / Wali <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.parentName}
                    onChange={(e) => setFormData((p) => ({ ...p, parentName: e.target.value }))}
                    placeholder="Nama Ayah / Ibu"
                    className="w-full px-3.5 py-2.5 rounded-xs border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-[#0C4A6E]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Nomor WhatsApp <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.parentPhone}
                    onChange={(e) => setFormData((p) => ({ ...p, parentPhone: e.target.value }))}
                    placeholder="0812xxxxxxxx"
                    className="w-full px-3.5 py-2.5 rounded-xs border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-[#0C4A6E]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Alamat Tempat Tinggal <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData((p) => ({ ...p, address: e.target.value }))}
                  placeholder="Alamat singkat (Desa/Kelurahan, Kecamatan)"
                  className="w-full px-3.5 py-2.5 rounded-xs border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-[#0C4A6E]"
                />
              </div>
            </div>

            {/* 3. Berkas Persyaratan */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                <h2 className="text-xs font-extrabold text-[#073B5C] uppercase tracking-wider">
                  3. Berkas Persyaratan (Opsional)
                </h2>
                <button
                  type="button"
                  onClick={() => setDeferDocsLater((prev) => !prev)}
                  className={`px-2.5 py-1 rounded-xs text-[11px] font-bold border transition-colors cursor-pointer inline-flex items-center gap-1 ${
                    deferDocsLater
                      ? 'bg-[#0C4A6E] text-white border-[#0C4A6E]'
                      : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{deferDocsLater ? 'Disusulkan Nanti' : 'Susulkan Nanti'}</span>
                </button>
              </div>

              {!deferDocsLater && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TK_REQUIRED_DOCS_LIST.map((doc) => {
                    const uploaded = uploadedFiles[doc.key];
                    const isUploading = uploadingDocType === doc.key;
                    const inputId = `tk-doc-${doc.key.toLowerCase()}`;

                    return (
                      <div
                        key={doc.key}
                        className={`p-2.5 rounded-xs border flex items-center justify-between gap-2 ${
                          uploaded
                            ? 'border-[#0C4A6E] bg-sky-50/40'
                            : 'border-slate-200 bg-slate-50/60'
                        }`}
                      >
                        <input
                          type="file"
                          id={inputId}
                          accept=".pdf,.jpg,.jpeg,.png,.webp,.heic,.heif,image/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e, doc.key)}
                        />
                        <div className="min-w-0 flex items-center gap-2">
                          <div className="w-7 h-7 rounded-xs bg-white border border-slate-200 flex items-center justify-center shrink-0">
                            {isUploading ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0C4A6E]" />
                            ) : uploaded ? (
                              <Check className="w-3.5 h-3.5 text-[#0C4A6E]" />
                            ) : (
                              <FileText className="w-3.5 h-3.5 text-slate-500" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-800 truncate">{doc.title}</p>
                            <p className="text-[10px] text-slate-500 truncate">
                              {uploaded ? uploaded.fileName : doc.subtitle}
                            </p>
                          </div>
                        </div>

                        <label
                          htmlFor={inputId}
                          className="px-2 py-1 rounded-xs bg-white border border-slate-300 hover:bg-slate-100 text-[11px] font-bold text-[#073B5C] shrink-0 cursor-pointer inline-flex items-center gap-1"
                        >
                          <Upload className="w-3 h-3" />
                          <span>{uploaded ? 'Ganti' : 'Pilih'}</span>
                        </label>
                      </div>
                    );
                  })}
                </div>
              )}

              <p className="text-[11px] text-slate-500 leading-relaxed">
                Kelengkapan Formulir Peserta Didik (F-PD Dapodik) seperti NIK, No. Akta, Data
                Periodik, dan rincian data orang tua dapat dilengkapi menyusul saat daftar ulang.
              </p>
            </div>

            {/* Info Biaya Pendaftaran */}
            <div className="p-3.5 rounded-xs bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">
                  Biaya Pendaftaran Awal
                </span>
                <strong className="text-slate-900">
                  Rp 200.000 — Konfirmasi ke Panitia SPMB ({TK_CONTACT.waPrimaryLabel})
                </strong>
              </div>
              <Link
                href="/tk/spmb"
                className="text-[11px] font-bold text-[#0C4A6E] hover:underline shrink-0"
              >
                Lihat Rincian Biaya
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xs bg-[#0C4A6E] hover:bg-[#073B5C] text-white font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Menyimpan...</span>
                </>
              ) : (
                <>
                  <span>Kirim Formulir Pendaftaran</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>

      <IslamicToast
        isOpen={toast.isOpen}
        onClose={() => setToast((prev) => ({ ...prev, isOpen: false }))}
        type={toast.type}
        title={toast.title}
        message={toast.message}
      />
    </div>
  );
}
