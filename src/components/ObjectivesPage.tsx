import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Target } from 'lucide-react';
import { LEARNING_OBJECTIVES } from '../data/curriculum';
import { MenuId } from '../types';

interface ObjectivesPageProps {
  isCompleted: boolean;
  onCompleteObjectives: () => void;
  onNavigate: (menu: MenuId) => void;
}

export const ObjectivesPage: React.FC<ObjectivesPageProps> = ({
  isCompleted,
  onCompleteObjectives,
  onNavigate,
}) => {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </button>

        {isCompleted && (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            Tujuan Pembelajaran Dipahami
          </span>
        )}
      </div>

      {/* Header + Target Illustration */}
      <div className="grid items-center gap-6 rounded-3xl border border-slate-200 bg-gradient-to-br from-sky-900 via-sky-950 to-slate-900 p-6 text-white shadow-lg sm:p-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <Target className="h-4 w-4" />
            <span>Menu 2 · Tujuan Pembelajaran & Indikator Keberhasilan</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
            Target Kompetensi Bab Hidrokarbon (Kelas XI SMA/MA)
          </h1>
          <p className="text-sm text-slate-200 sm:text-base leading-relaxed">
            Setelah mengikuti pembelajaran menggunakan media interaktif ini, peserta didik diharapkan mampu menguasai 10 kompetensi inti mengenai kekhasan atom karbon dan senyawa alkana berikut indikator keberhasilannya.
          </p>
        </div>

        <div className="flex justify-center lg:col-span-4">
          <svg
            viewBox="0 0 220 170"
            className="h-40 w-auto"
            role="img"
            aria-label="Ilustrasi Target Pembelajaran Kimia"
          >
            <circle cx="110" cy="85" r="68" fill="none" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="6 4" opacity="0.55" />
            <circle cx="110" cy="85" r="48" fill="none" stroke="#2dd4bf" strokeWidth="2.5" opacity="0.8" />
            <circle cx="110" cy="85" r="28" fill="#0f172a" stroke="#22d3ee" strokeWidth="2.5" />
            <text x="110" y="90" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800" fontFamily="monospace">
              C₆H₁₄
            </text>
            <circle cx="158" cy="40" r="9" fill="#22d3ee" />
            <circle cx="52" cy="112" r="7" fill="#38bdf8" />
            <circle cx="166" cy="122" r="7" fill="#2dd4bf" />
          </svg>
        </div>
      </div>

      {/* 10 Objectives */}
      <div className="grid gap-4 md:grid-cols-2">
        {LEARNING_OBJECTIVES.map((obj) => (
          <div
            key={obj.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span
                  className={
                    obj.category === 'Kekhasan Atom Karbon'
                      ? 'text-sky-700 dark:text-sky-400'
                      : 'text-teal-700 dark:text-teal-400'
                  }
                >
                  {obj.category}
                </span>
                <span className="font-mono text-slate-400 tabular-nums">
                  Kompetensi #{obj.id}
                </span>
              </div>

              <h2 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                {obj.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {obj.description}
              </p>
            </div>

            <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                Indikator Keberhasilan:{' '}
              </span>
              {obj.indicator}
            </div>
          </div>
        ))}
      </div>

      {/* Next CTA */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-sky-200 bg-sky-50/80 p-6 sm:flex-row dark:border-sky-900/60 dark:bg-sky-950/30">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Mulai Pelajari Materi Hidrokarbon
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Lanjutkan ke Materi 1 (Kekhasan Atom Karbon) dan Materi 2 (Senyawa Alkana).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onCompleteObjectives();
            onNavigate('materi');
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-sky-900 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-sky-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 shrink-0 cursor-pointer"
        >
          <span>Lanjut ke Materi</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
