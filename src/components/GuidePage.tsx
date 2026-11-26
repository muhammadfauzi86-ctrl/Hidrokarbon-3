import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Box,
  CheckCircle2,
  ClipboardCheck,
  Gamepad2,
  Home,
  Layers,
  RefreshCw,
  Target,
} from 'lucide-react';
import { GUIDE_STEPS } from '../data/curriculum';
import { MenuId } from '../types';

interface GuidePageProps {
  isCompleted: boolean;
  onCompleteGuide: () => void;
  onNavigate: (menu: MenuId) => void;
}

function renderStepIcon(name: (typeof GUIDE_STEPS)[number]['iconName']) {
  const cls = 'h-5 w-5';
  switch (name) {
    case 'home':
      return <Home className={cls} />;
    case 'book-open':
      return <BookOpen className={cls} />;
    case 'target':
      return <Target className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'box':
      return <Box className={cls} />;
    case 'gamepad':
      return <Gamepad2 className={cls} />;
    case 'clipboard':
      return <ClipboardCheck className={cls} />;
    case 'bar-chart':
      return <BarChart3 className={cls} />;
    case 'refresh':
      return <RefreshCw className={cls} />;
  }
}

export const GuidePage: React.FC<GuidePageProps> = ({
  isCompleted,
  onCompleteGuide,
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
            Panduan Telah Dibaca
          </span>
        )}
      </div>

      {/* Header card */}
      <div className="rounded-3xl border border-sky-900/15 bg-gradient-to-r from-sky-900 via-sky-800 to-teal-800 p-6 text-white shadow-lg sm:p-8">
        <div className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
          Menu 1 · Panduan Penggunaan Website
        </div>
        <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
          Cara Belajar Menggunakan CHEMISTRY EXPLORER
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-sky-100 sm:text-base">
          Ikuti 9 langkah terstruktur berikut agar kamu memahami materi Kekhasan Atom Karbon dan Senyawa Alkana secara menyeluruh serta memperoleh hasil evaluasi terbaik.
        </p>
      </div>

      {/* 9 Steps grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GUIDE_STEPS.map((item) => (
          <div
            key={item.step}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-cyan-400 dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-cyan-300">
                  {renderStepIcon(item.iconName)}
                </div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-cyan-400 tabular-nums">
                  Langkah {item.step}
                </span>
              </div>
              <h2 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-teal-200 bg-teal-50/70 p-6 sm:flex-row dark:border-teal-900/60 dark:bg-teal-950/30">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Siap Menjelajahi Tujuan Pembelajaran?
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Klik tombol di samping untuk mencatat langkah ini sebagai selesai dan melanjutkan ke Tujuan Pembelajaran.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onCompleteGuide();
            onNavigate('tujuan');
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-700 shrink-0 cursor-pointer"
        >
          <span>Saya Mengerti, Mulai Belajar</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
