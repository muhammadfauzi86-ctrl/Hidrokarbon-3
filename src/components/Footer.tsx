import React from 'react';
import { Atom, RotateCcw } from 'lucide-react';
import { MenuId } from '../types';

interface FooterProps {
  onNavigate: (menu: MenuId) => void;
  onRequestReset: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onRequestReset }) => {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-900 text-cyan-300 dark:bg-sky-950">
              <Atom className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                CHEMISTRY EXPLORER
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Media Pembelajaran Interaktif Kimia Kelas XI SMA/MA — Materi Hidrokarbon (Kekhasan Atom Karbon & Senyawa Alkana)
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Pengembang: <span className="font-semibold text-slate-700 dark:text-slate-200">Muhammad Iskandar Fauzi</span> · Tahun 2026
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
            <button
              type="button"
              onClick={() => onNavigate('panduan')}
              className="text-slate-600 hover:text-sky-700 dark:text-slate-400 dark:hover:text-cyan-400 cursor-pointer"
            >
              Panduan
            </button>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <button
              type="button"
              onClick={() => onNavigate('materi')}
              className="text-slate-600 hover:text-sky-700 dark:text-slate-400 dark:hover:text-cyan-400 cursor-pointer"
            >
              Materi
            </button>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <button
              type="button"
              onClick={() => onNavigate('lab')}
              className="text-slate-600 hover:text-sky-700 dark:text-slate-400 dark:hover:text-cyan-400 cursor-pointer"
            >
              Virtual Lab 3D
            </button>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <button
              type="button"
              onClick={() => onNavigate('referensi')}
              className="text-slate-600 hover:text-sky-700 dark:text-slate-400 dark:hover:text-cyan-400 cursor-pointer"
            >
              Referensi
            </button>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Progres</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
