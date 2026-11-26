import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Box,
  CheckCircle2,
  Compass,
  Gamepad2,
} from 'lucide-react';
import { MOLECULES_3D } from '../data/curriculum';
import { MenuId, MoleculeId, ProgressState } from '../types';
import { Molecule3DViewer } from './Molecule3DViewer';

interface VirtualLabPageProps {
  progress: ProgressState;
  onExploreMolecule: (molId: MoleculeId) => void;
  onNavigate: (menu: MenuId) => void;
}

const LAB_ORDER: MoleculeId[] = ['metana', 'etana', 'propana', 'butana'];

export const VirtualLabPage: React.FC<VirtualLabPageProps> = ({
  progress,
  onExploreMolecule,
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<MoleculeId>('metana');
  const molecule = MOLECULES_3D[selectedId];

  useEffect(() => {
    onExploreMolecule(selectedId);
  }, [selectedId, onExploreMolecule]);

  const handleExploreNext = () => {
    const idx = LAB_ORDER.indexOf(selectedId);
    const next = LAB_ORDER[(idx + 1) % LAB_ORDER.length];
    setSelectedId(next);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Top navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-cyan-300">
          <Compass className="h-4 w-4" />
          <span className="tabular-nums">
            Molekul Tereksplorasi: {progress.exploredMolecules.length} / {LAB_ORDER.length}
          </span>
        </div>
      </div>

      {/* Header */}
      <div className="rounded-3xl border border-sky-900/15 bg-gradient-to-r from-slate-900 via-sky-950 to-teal-900 p-6 text-white shadow-lg sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
          <Box className="h-4 w-4" />
          <span>Menu 4 · Virtual Molecule Lab (3D Interaktif)</span>
        </div>
        <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
          VIRTUAL MOLECULE LAB
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-200 sm:text-base">
          Amati susunan ruang atom karbon (hitam) dan atom hidrogen (putih) beserta ikatan kovalennya dalam geometri tetrahedral 109,5°. Putar 360° dan perbesar model molekul untuk membandingkan keempat alkana pertama.
        </p>

        {/* Molecule Selector */}
        <div className="mt-5 flex flex-wrap gap-2.5">
          {LAB_ORDER.map((id) => {
            const m = MOLECULES_3D[id];
            const active = selectedId === id;
            const explored = progress.exploredMolecules.includes(id);
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedId(id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition cursor-pointer ${
                  active
                    ? 'bg-cyan-400 text-slate-950 shadow-md'
                    : 'border border-white/20 bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <span>{m.name}</span>
                <span className="font-mono text-xs opacity-80">({m.formula})</span>
                {explored && (
                  <CheckCircle2
                    className={`h-4 w-4 ${active ? 'text-slate-900' : 'text-emerald-300'}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-zone lab stage + info panel */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Molecule3DViewer molecule={molecule} darkMode={progress.darkMode} />
        </div>

        {/* Info Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-cyan-400">
                  Informasi Molekul
                </div>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                  {molecule.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Nama IUPAC: <strong className="text-slate-700 dark:text-slate-200">{molecule.iupacName}</strong>
                </p>
              </div>
              <div className="rounded-xl bg-sky-900 px-3.5 py-2 font-mono text-lg font-bold text-cyan-300 dark:bg-slate-800">
                {molecule.formula}
              </div>
            </div>

            {/* Key Stats Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="text-xs text-slate-500 dark:text-slate-400">Rumus Struktur</div>
                <div className="mt-1 font-mono font-bold text-slate-900 dark:text-white">
                  {molecule.condensedFormula}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="text-xs text-slate-500 dark:text-slate-400">Geometri Atom C</div>
                <div className="mt-1 font-bold text-teal-700 dark:text-cyan-300">
                  {molecule.geometry} ({molecule.bondAngle})
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="text-xs text-slate-500 dark:text-slate-400">Komposisi Atom</div>
                <div className="mt-1 font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                  {molecule.carbonCount} Atom C · {molecule.hydrogenCount} Atom H
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="text-xs text-slate-500 dark:text-slate-400">Jumlah Ikatan Kovalen</div>
                <div className="mt-1 font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                  {molecule.ccBonds} C–C · {molecule.chBonds} C–H
                </div>
              </div>
            </div>

            {/* Physical & Explanation */}
            <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <div className="flex items-center justify-between text-xs border-b border-slate-100 pb-2 dark:border-slate-800">
                <span>Wujud (25 °C): <strong>{molecule.stateAtRoomTemp}</strong></span>
                <span className="font-mono">Titik Didih: <strong>{molecule.boilingPoint}</strong></span>
              </div>
              <p>{molecule.description}</p>
              <div className="rounded-xl border border-cyan-200 bg-cyan-50/70 p-3 text-xs text-slate-700 dark:border-cyan-900/50 dark:bg-cyan-950/30 dark:text-slate-200">
                <span className="font-bold text-sky-900 dark:text-cyan-300">Aplikasi Sehari-hari: </span>
                {molecule.dailyUse}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={handleExploreNext}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-sky-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 cursor-pointer"
            >
              <Atom className="h-4 w-4" />
              <span>Eksplorasi Molekul Lain</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gim')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-teal-600 px-4 py-3 text-sm font-bold text-teal-700 transition hover:bg-teal-50 dark:border-teal-400 dark:text-teal-300 dark:hover:bg-teal-950/40 cursor-pointer"
            >
              <Gamepad2 className="h-4 w-4" />
              <span>Main Gim</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
