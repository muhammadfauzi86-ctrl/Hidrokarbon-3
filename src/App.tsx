import React, { useCallback, useEffect, useState } from 'react';
import { Award, CheckCircle2, Info, RotateCcw, X } from 'lucide-react';
import { Footer } from './components/Footer';
import { GamesPage } from './components/GamesPage';
import { GuidePage } from './components/GuidePage';
import { Homepage } from './components/Homepage';
import { MaterialPage } from './components/MaterialPage';
import { Navbar } from './components/Navbar';
import { ObjectivesPage } from './components/ObjectivesPage';
import { QuizPage } from './components/QuizPage';
import { ReferencesPage } from './components/ReferencesPage';
import { VirtualLabPage } from './components/VirtualLabPage';
import { BADGE_DEFINITIONS } from './data/curriculum';
import { MenuId, MoleculeId, ProgressState, ToastMessage } from './types';
import { playSound } from './utils/sound';
import {
  calculateCompletionPercentage,
  clearProgressStorage,
  loadProgress,
  saveProgress,
} from './utils/storage';

export function App() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [activeMenu, setActiveMenu] = useState<MenuId>('beranda');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  // Sync Tailwind dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (progress.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.darkMode]);

  // Persist progress state
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const pushToast = useCallback(
    (title: string, description?: string, variant: ToastMessage['variant'] = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    [],
  );

  const awardBadgesIfNeeded = useCallback(
    (nextState: ProgressState): ProgressState => {
      const earned = new Set(nextState.badges);
      const newlyUnlocked: string[] = [];

      const unlock = (badgeId: string) => {
        if (!earned.has(badgeId)) {
          earned.add(badgeId);
          newlyUnlocked.push(badgeId);
        }
      };

      if (
        nextState.completedActivities.includes('panduan') ||
        nextState.completedActivities.includes('tujuan')
      ) {
        unlock('penjelajah-awal');
      }
      if (nextState.completedActivities.includes('materi-1')) {
        unlock('ahli-karbon');
      }
      if (nextState.completedActivities.includes('materi-2')) {
        unlock('master-alkana');
      }
      if (nextState.exploredMolecules.length >= 4) {
        unlock('pengamat-3d');
      }
      if (
        nextState.completedActivities.includes('gim-kuis') &&
        nextState.completedActivities.includes('gim-builder') &&
        nextState.completedActivities.includes('gim-detektif')
      ) {
        unlock('juara-gim');
      }
      if (nextState.quizBestScore !== null && nextState.quizBestScore >= 80) {
        unlock('evaluator-unggul');
      }

      if (newlyUnlocked.length > 0) {
        playSound('badge', nextState.soundMuted);
        newlyUnlocked.forEach((bId) => {
          const def = BADGE_DEFINITIONS.find((b) => b.id === bId);
          if (def) {
            pushToast(`Lencana Terbuka: ${def.title}`, def.description, 'badge');
          }
        });
      }

      return { ...nextState, badges: Array.from(earned) };
    },
    [pushToast],
  );

  const handleNavigate = useCallback(
    (menu: MenuId) => {
      playSound('click', progress.soundMuted);
      setActiveMenu(menu);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [progress.soundMuted],
  );

  const markActivityCompleted = useCallback(
    (activityId: string, toastTitle?: string) => {
      setProgress((prev) => {
        const alreadyDone = prev.completedActivities.includes(activityId);
        const completedActivities = alreadyDone
          ? prev.completedActivities
          : [...prev.completedActivities, activityId];
        if (!alreadyDone) {
          playSound('complete', prev.soundMuted);
          if (toastTitle) {
            pushToast(toastTitle, 'Progres pembelajaranmu telah diperbarui.', 'success');
          }
        }
        return awardBadgesIfNeeded({ ...prev, completedActivities });
      });
    },
    [awardBadgesIfNeeded, pushToast],
  );

  const handleExploreMolecule = useCallback(
    (molId: MoleculeId) => {
      setProgress((prev) => {
        const already = prev.exploredMolecules.includes(molId);
        const exploredMolecules = already
          ? prev.exploredMolecules
          : [...prev.exploredMolecules, molId];
        const completedActivities =
          exploredMolecules.length >= 2 &&
          !prev.completedActivities.includes('lab-eksplorasi')
            ? [...prev.completedActivities, 'lab-eksplorasi']
            : prev.completedActivities;

        if (
          !prev.completedActivities.includes('lab-eksplorasi') &&
          completedActivities.includes('lab-eksplorasi')
        ) {
          playSound('complete', prev.soundMuted);
          pushToast(
            'Eksplorasi Virtual Lab Aktif!',
            'Amati keempat molekul 3D untuk meraih lencana Pengamat Molekul 3D.',
            'info',
          );
        }
        return awardBadgesIfNeeded({
          ...prev,
          exploredMolecules,
          completedActivities,
        });
      });
    },
    [awardBadgesIfNeeded, pushToast],
  );

  const handleCompleteGame = useCallback(
    (gameId: 'gim-kuis' | 'gim-builder' | 'gim-detektif', score: number) => {
      setProgress((prev) => {
        const completedActivities = prev.completedActivities.includes(gameId)
          ? prev.completedActivities
          : [...prev.completedActivities, gameId];

        const gameScores = {
          quizChallenge:
            gameId === 'gim-kuis'
              ? Math.max(prev.gameScores.quizChallenge, score)
              : prev.gameScores.quizChallenge,
          carbonBuilder:
            gameId === 'gim-builder'
              ? Math.max(prev.gameScores.carbonBuilder, score)
              : prev.gameScores.carbonBuilder,
          detective:
            gameId === 'gim-detektif'
              ? Math.max(prev.gameScores.detective, score)
              : prev.gameScores.detective,
        };

        playSound('complete', prev.soundMuted);
        pushToast('Aktivitas Gim Selesai!', `Skor yang diperoleh: ${score} poin.`, 'success');

        return awardBadgesIfNeeded({
          ...prev,
          completedActivities,
          gameScores,
        });
      });
    },
    [awardBadgesIfNeeded, pushToast],
  );

  const handleSaveQuizResult = useCallback(
    (score: number, answers: (number | null)[], studentName: string) => {
      setProgress((prev) => {
        const completedActivities = prev.completedActivities.includes('latihan-soal')
          ? prev.completedActivities
          : [...prev.completedActivities, 'latihan-soal'];
        const quizBestScore =
          prev.quizBestScore === null ? score : Math.max(prev.quizBestScore, score);
        playSound('complete', prev.soundMuted);
        pushToast(
          'Evaluasi Latihan Soal Selesai!',
          `Nilai akhirmu: ${score}/100.`,
          'success',
        );
        return awardBadgesIfNeeded({
          ...prev,
          completedActivities,
          quizBestScore,
          quizLastScore: score,
          quizLastSubmittedAnswers: answers,
          studentName,
        });
      });
    },
    [awardBadgesIfNeeded, pushToast],
  );

  const handleConfirmReset = () => {
    const resetState = clearProgressStorage({
      darkMode: progress.darkMode,
      soundMuted: progress.soundMuted,
    });
    setProgress(resetState);
    setResetModalOpen(false);
    setActiveMenu('beranda');
    pushToast('Progres Belajar Direset', 'Semua catatan aktivitas & nilai telah dikosongkan.', 'info');
  };

  const completionPct = calculateCompletionPercentage(progress);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 lab-grid-bg dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        activeMenu={activeMenu}
        onNavigate={handleNavigate}
        darkMode={progress.darkMode}
        onToggleDarkMode={() =>
          setProgress((p) => ({ ...p, darkMode: !p.darkMode }))
        }
        soundMuted={progress.soundMuted}
        onToggleSound={() =>
          setProgress((p) => ({ ...p, soundMuted: !p.soundMuted }))
        }
        onRequestReset={() => setResetModalOpen(true)}
        completionPct={completionPct}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        {activeMenu === 'beranda' && (
          <Homepage progress={progress} onNavigate={handleNavigate} />
        )}
        {activeMenu === 'panduan' && (
          <GuidePage
            isCompleted={progress.completedActivities.includes('panduan')}
            onCompleteGuide={() =>
              markActivityCompleted('panduan', 'Panduan Penggunaan Selesai!')
            }
            onNavigate={handleNavigate}
          />
        )}
        {activeMenu === 'tujuan' && (
          <ObjectivesPage
            isCompleted={progress.completedActivities.includes('tujuan')}
            onCompleteObjectives={() =>
              markActivityCompleted('tujuan', 'Tujuan Pembelajaran Selesai!')
            }
            onNavigate={handleNavigate}
          />
        )}
        {activeMenu === 'materi' && (
          <MaterialPage
            progress={progress}
            onCompleteMateri={(id) =>
              markActivityCompleted(
                id,
                id === 'materi-1'
                  ? 'Materi 1: Kekhasan Atom Karbon Selesai!'
                  : 'Materi 2: Senyawa Alkana Selesai!',
              )
            }
            onNavigate={handleNavigate}
          />
        )}
        {activeMenu === 'lab' && (
          <VirtualLabPage
            progress={progress}
            onExploreMolecule={handleExploreMolecule}
            onNavigate={handleNavigate}
          />
        )}
        {activeMenu === 'gim' && (
          <GamesPage
            progress={progress}
            onCompleteGame={handleCompleteGame}
            onNavigate={handleNavigate}
          />
        )}
        {activeMenu === 'latihan' && (
          <QuizPage
            progress={progress}
            onSaveQuizResult={handleSaveQuizResult}
            onNavigate={handleNavigate}
          />
        )}
        {activeMenu === 'referensi' && (
          <ReferencesPage onNavigate={handleNavigate} />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onRequestReset={() => setResetModalOpen(true)}
      />

      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-50 flex max-w-sm flex-col gap-2.5"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                toast.variant === 'badge'
                  ? 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-300'
                  : toast.variant === 'info'
                    ? 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-cyan-300'
                    : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
              }`}
            >
              {toast.variant === 'badge' ? (
                <Award className="h-4 w-4" />
              ) : toast.variant === 'info' ? (
                <Info className="h-4 w-4" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
            </div>
            <div className="flex-1 text-xs">
              <div className="font-display font-bold text-slate-900 dark:text-white">
                {toast.title}
              </div>
              {toast.description && (
                <div className="mt-0.5 text-slate-600 dark:text-slate-300">
                  {toast.description}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
              aria-label="Tutup Notifikasi"
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Reset Confirmation Modal */}
      {resetModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-400">
                <RotateCcw className="h-5 w-5" />
              </div>
              <h2
                id="reset-modal-title"
                className="font-display text-lg font-bold text-slate-900 dark:text-white"
              >
                Reset Progres Pembelajaran?
              </h2>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Tindakan ini akan menghapus seluruh status materi selesai, molekul tereksplorasi, skor gim, lencana, dan nilai latihan soal yang tersimpan di perangkatmu.
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setResetModalOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-700 cursor-pointer"
              >
                Ya, Reset Progres
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
