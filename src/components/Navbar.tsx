import React, { useState } from 'react';
import {
  Atom,
  BookOpen,
  Box,
  ClipboardCheck,
  Compass,
  Gamepad2,
  Home,
  Library,
  Menu,
  Moon,
  RotateCcw,
  Sun,
  Target,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { MenuId } from '../types';

interface NavbarProps {
  activeMenu: MenuId;
  onNavigate: (menu: MenuId) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  soundMuted: boolean;
  onToggleSound: () => void;
  onRequestReset: () => void;
  completionPct: number;
}

const NAV_ITEMS: { id: MenuId; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { id: 'beranda', label: 'Beranda', shortLabel: 'Beranda', icon: <Home className="h-4 w-4" /> },
  { id: 'panduan', label: 'Panduan', shortLabel: 'Panduan', icon: <Compass className="h-4 w-4" /> },
  { id: 'tujuan', label: 'Tujuan', shortLabel: 'Tujuan', icon: <Target className="h-4 w-4" /> },
  { id: 'materi', label: 'Materi', shortLabel: 'Materi', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'lab', label: 'Virtual Lab', shortLabel: 'Lab 3D', icon: <Box className="h-4 w-4" /> },
  { id: 'gim', label: 'Gim Interaktif', shortLabel: 'Gim', icon: <Gamepad2 className="h-4 w-4" /> },
  { id: 'latihan', label: 'Latihan Soal', shortLabel: 'Latihan', icon: <ClipboardCheck className="h-4 w-4" /> },
  { id: 'referensi', label: 'Referensi', shortLabel: 'Referensi', icon: <Library className="h-4 w-4" /> },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeMenu,
  onNavigate,
  darkMode,
  onToggleDarkMode,
  soundMuted,
  onToggleSound,
  onRequestReset,
  completionPct,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id: MenuId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand */}
        <button
          type="button"
          onClick={() => handleSelect('beranda')}
          className="flex items-center gap-2.5 text-left cursor-pointer group shrink-0"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-900 via-sky-700 to-teal-500 text-white shadow-sm transition group-hover:scale-105">
            <Atom className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-sm sm:text-base font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
              CHEMISTRY EXPLORER
            </div>
            <div className="text-[11px] font-medium text-sky-700 dark:text-cyan-400 whitespace-nowrap">
              Hidrokarbon · Kimia XI
            </div>
          </div>
        </button>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-1 overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeMenu === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs xl:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? 'bg-sky-900 text-white shadow-sm dark:bg-cyan-500 dark:text-slate-950'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Actions & Utility Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            title={soundMuted ? 'Aktifkan Efek Suara' : 'Bisukan Efek Suara'}
            aria-label={soundMuted ? 'Aktifkan Efek Suara' : 'Bisukan Efek Suara'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
          >
            {soundMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
            aria-label={darkMode ? 'Mode Terang' : 'Mode Gelap'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onRequestReset}
            title="Reset Progres Belajar"
            aria-label="Reset Progres Belajar"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-rose-800 dark:hover:bg-rose-950/40 dark:hover:text-rose-400 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => handleSelect(activeMenu === 'beranda' ? 'materi' : 'beranda')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-teal-700 whitespace-nowrap cursor-pointer"
          >
            {activeMenu === 'beranda' ? 'Mulai Belajar' : 'Beranda'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Buka Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="mb-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Progres Belajar</span>
            <span className="font-mono font-semibold text-teal-600 dark:text-cyan-400 tabular-nums">
              {completionPct}% Selesai
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeMenu === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition cursor-pointer ${
                    isActive
                      ? 'bg-sky-900 text-white dark:bg-cyan-500 dark:text-slate-950'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestReset();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Progres</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelect('materi')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Mulai Belajar
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
