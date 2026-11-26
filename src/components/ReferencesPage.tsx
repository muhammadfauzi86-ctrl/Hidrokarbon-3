import React from 'react';
import { ArrowLeft, BookOpen, ExternalLink, FileText, Library } from 'lucide-react';
import { REFERENCES_LIST } from '../data/curriculum';
import { MenuId } from '../types';

interface ReferencesPageProps {
  onNavigate: (menu: MenuId) => void;
}

export const ReferencesPage: React.FC<ReferencesPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>

      {/* Header */}
      <div className="rounded-3xl border border-sky-900/15 bg-gradient-to-r from-sky-900 via-sky-800 to-teal-800 p-6 text-white shadow-lg sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
          <Library className="h-4 w-4" />
          <span>Menu 7 · Daftar Referensi Terverifikasi</span>
        </div>
        <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
          Referensi & Sumber Belajar Kimia
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-sky-100 sm:text-base">
          Seluruh materi, deret homolog, aturan penamaan IUPAC, dan konsep hidrokarbon pada website ini bersumber dari buku teks resmi Kurikulum Merdeka serta standar internasional kimia organik.
        </p>
      </div>

      {/* Reference List */}
      <div className="grid gap-4 md:grid-cols-2">
        {REFERENCES_LIST.map((ref) => (
          <div
            key={ref.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-cyan-400 dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="text-teal-700 dark:text-cyan-400">{ref.category}</span>
                <span className="font-mono text-slate-500 dark:text-slate-400">{ref.year}</span>
              </div>
              <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                {ref.title}
              </h2>
              <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                {ref.authorOrOrg}
              </p>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {ref.details}
              </p>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-50 px-4 py-2 text-xs font-bold text-sky-800 transition hover:bg-sky-100 dark:bg-sky-950/60 dark:text-cyan-300 dark:hover:bg-sky-900/60"
              >
                {ref.isLocalAsset ? (
                  <>
                    <FileText className="h-4 w-4" />
                    <span>Buka Buku PDF (Bab IV Hidrokarbon)</span>
                  </>
                ) : (
                  <>
                    <BookOpen className="h-4 w-4" />
                    <span>Kunjungi Sumber Resmi</span>
                  </>
                )}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
