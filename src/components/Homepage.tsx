import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Box,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FlaskConical,
  Gamepad2,
  Library,
  Sparkles,
  Target,
} from 'lucide-react';
import { BADGE_DEFINITIONS, MOLECULES_3D } from '../data/curriculum';
import { MenuId, MoleculeId, ProgressState } from '../types';
import { CORE_ACTIVITY_IDS, calculateCompletionPercentage } from '../utils/storage';
import { Molecule3DViewer } from './Molecule3DViewer';

interface HomepageProps {
  progress: ProgressState;
  onNavigate: (menu: MenuId) => void;
}

const DASHBOARD_MENUS: {
  id: MenuId;
  activityKey?: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  accent: string;
}[] = [
  {
    id: 'panduan',
    activityKey: 'panduan',
    title: 'Panduan Penggunaan',
    subtitle: 'Menu 1 · Alur Belajar',
    description: 'Pelajari langkah-langkah penggunaan fitur interaktif agar belajarmu terarah.',
    icon: <Compass className="h-5 w-5" />,
    accent: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
  },
  {
    id: 'tujuan',
    activityKey: 'tujuan',
    title: 'Tujuan Pembelajaran',
    subtitle: 'Menu 2 · 10 Kompetensi',
    description: 'Pahami target kompetensi dan indikator keberhasilan bab Hidrokarbon kelas XI.',
    icon: <Target className="h-5 w-5" />,
    accent: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300',
  },
  {
    id: 'materi',
    activityKey: 'materi-1',
    title: 'Materi Pembelajaran',
    subtitle: 'Menu 3 · 2 Bab Utama',
    description: 'Kekhasan Atom Karbon & Senyawa Alkana lengkap dengan diagram struktur dan contoh IUPAC.',
    icon: <BookOpen className="h-5 w-5" />,
    accent: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300',
  },
  {
    id: 'lab',
    activityKey: 'lab-eksplorasi',
    title: 'Virtual Bentuk Molekul',
    subtitle: 'Menu 4 · Lab 3D Interaktif',
    description: 'Putar dan amati geometri tetrahedral 3D metana, etana, propana, dan butana.',
    icon: <Box className="h-5 w-5" />,
    accent: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
  },
  {
    id: 'gim',
    activityKey: 'gim-kuis',
    title: 'Gim Interaktif',
    subtitle: 'Menu 5 · 3 Gim Kimia',
    description: 'Mainkan Molecule Quiz Challenge, Carbon Builder, dan Hydrocarbon Detective.',
    icon: <Gamepad2 className="h-5 w-5" />,
    accent: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  },
  {
    id: 'latihan',
    activityKey: 'latihan-soal',
    title: 'Latihan Soal',
    subtitle: 'Menu 6 · 10 Soal Evaluasi',
    description: 'Uji penguasaan materi melalui 10 soal pilihan ganda dengan pembahasan lengkap.',
    icon: <ClipboardCheck className="h-5 w-5" />,
    accent: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  },
  {
    id: 'referensi',
    title: 'Referensi',
    subtitle: 'Menu 7 · Pustaka Resmi',
    description: 'Akses buku teks resmi Kemendikbudristek, standar IUPAC, dan sumber daring terpercaya.',
    icon: <Library className="h-5 w-5" />,
    accent: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  },
];

const HERO_MOLECULES: MoleculeId[] = ['metana', 'etana', 'propana', 'butana'];

export const Homepage: React.FC<HomepageProps> = ({ progress, onNavigate }) => {
  const [heroMolecule, setHeroMolecule] = useState<MoleculeId>('metana');
  const completionPct = calculateCompletionPercentage(progress);
  const completedCount = CORE_ACTIVITY_IDS.filter((id) =>
    progress.completedActivities.includes(id),
  ).length;

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-sky-900/15 bg-gradient-to-br from-slate-900 via-sky-950 to-teal-950 p-6 text-white shadow-xl sm:p-10 lg:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <FlaskConical className="h-4 w-4" />
              <span>Media Pembelajaran Interaktif · Kimia SMA/MA Kelas XI</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.12]">
              Jelajahi Dunia Hidrokarbon!
            </h1>

            <p className="max-w-xl text-base text-slate-200 sm:text-lg leading-relaxed">
              Belajar Kimia Lebih Mudah, Interaktif, dan Menyenangkan. Pahami kekhasan atom karbon, struktur 3D tetrahedral, tata nama IUPAC alkana, dan uji kemampuanmu secara langsung.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('panduan')}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-md transition hover:bg-cyan-300 cursor-pointer"
              >
                <span>Mulai Pembelajaran</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('materi')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20 cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                <span>Jelajahi Materi</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-5 text-xs sm:text-sm">
              <div>
                <div className="font-mono text-lg font-bold text-cyan-300 tabular-nums">4 Model</div>
                <div className="text-slate-300">Molekul 3D Interaktif</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-teal-300 tabular-nums">3 Gim</div>
                <div className="text-slate-300">Tantangan Laboratorium</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-sky-300 tabular-nums">10 Soal</div>
                <div className="text-slate-300">Evaluasi & Pembahasan</div>
              </div>
            </div>
          </div>

          {/* Interactive 3D Molecular Preview */}
          <div className="space-y-3 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Pratinjau Molekul 3D Alkana
              </span>
              <div className="flex flex-wrap gap-1.5">
                {HERO_MOLECULES.map((mId) => {
                  const m = MOLECULES_3D[mId];
                  const active = heroMolecule === mId;
                  return (
                    <button
                      key={mId}
                      type="button"
                      onClick={() => setHeroMolecule(mId)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? 'bg-cyan-400 text-slate-950 shadow-sm'
                          : 'bg-white/10 text-slate-200 hover:bg-white/20'
                      }`}
                    >
                      {m.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <Molecule3DViewer
              molecule={MOLECULES_3D[heroMolecule]}
              compact
              darkMode={progress.darkMode}
            />

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-slate-200">
              <span>
                Rumus: <strong className="font-mono text-white">{MOLECULES_3D[heroMolecule].condensedFormula}</strong> · Geometri: <strong className="text-cyan-300">{MOLECULES_3D[heroMolecule].geometry}</strong>
              </span>
              <button
                type="button"
                onClick={() => onNavigate('lab')}
                className="font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer shrink-0 ml-2"
              >
                Buka Lab Penuh →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Progress Pembelajaran Summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-cyan-400">
              <Sparkles className="h-4 w-4" />
              <span>Progres Pembelajaran Kamu</span>
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Pantau Capaian Materi, Gim, dan Latihan Soal
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Setiap aktivitas yang kamu selesaikan otomatis tersimpan di perangkatmu.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:w-auto lg:min-w-[460px]">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Penyelesaian Materi & Fitur
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-mono text-2xl font-bold text-sky-900 dark:text-cyan-400 tabular-nums">
                  {completionPct}%
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  ({completedCount}/{CORE_ACTIVITY_IDS.length} aktivitas)
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-600 to-teal-500 transition-all duration-500"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Nilai Latihan Soal
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {progress.quizBestScore !== null ? progress.quizBestScore : '—'}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">/ 100</span>
              </div>
              <div className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                {progress.quizBestScore === null
                  ? 'Belum mengerjakan evaluasi'
                  : progress.quizBestScore >= 80
                    ? 'Kategori Sangat Baik / Baik'
                    : 'Dapat diulang kapan saja'}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Lencana Terkumpul
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-mono text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                  {progress.badges.length}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  / {BADGE_DEFINITIONS.length} lencana
                </span>
              </div>
              <div className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                Raih semua lencana eksplorasi!
              </div>
            </div>
          </div>
        </div>

        {/* Badge shelf */}
        {progress.badges.length > 0 && (
          <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
            <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Lencana Pencapaian Aktif
            </div>
            <div className="flex flex-wrap gap-2.5">
              {BADGE_DEFINITIONS.filter((b) => progress.badges.includes(b.id)).map((badge) => (
                <div
                  key={badge.id}
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-1.5 text-xs font-semibold text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200"
                >
                  <Award className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <span>{badge.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Learning Dashboard */}
      <section className="space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Dasbor Pembelajaran Interaktif
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Pilih menu pembelajaran di bawah ini untuk memulai eksplorasi kimia hidrokarbon.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {DASHBOARD_MENUS.map((menu) => {
            const isDone =
              menu.activityKey &&
              (menu.id === 'materi'
                ? progress.completedActivities.includes('materi-1') &&
                  progress.completedActivities.includes('materi-2')
                : menu.id === 'gim'
                  ? progress.completedActivities.includes('gim-kuis') &&
                    progress.completedActivities.includes('gim-builder') &&
                    progress.completedActivities.includes('gim-detektif')
                  : progress.completedActivities.includes(menu.activityKey));

            return (
              <button
                key={menu.id}
                type="button"
                onClick={() => onNavigate(menu.id)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-500 cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${menu.accent}`}>
                      {menu.icon}
                    </div>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" />
                        Selesai
                      </span>
                    )}
                  </div>
                  <div className="mt-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {menu.subtitle}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-900 group-hover:text-sky-800 dark:text-white dark:group-hover:text-cyan-300">
                    {menu.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {menu.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-sky-700 group-hover:text-teal-600 dark:text-cyan-400">
                  <span>Buka Menu</span>
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
