import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Eraser,
  FlaskConical,
  Gamepad2,
  HelpCircle,
  Play,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Trophy,
  Wrench,
  XCircle,
} from 'lucide-react';
import {
  BUILDER_LEVELS,
  DETECTIVE_MISSIONS,
  GAME_QUIZ_BANK,
} from '../data/curriculum';
import { MenuId, ProgressState } from '../types';
import { playSound } from '../utils/sound';
import { MoleculeSVG } from './MoleculeSVG';

interface GamesPageProps {
  progress: ProgressState;
  onCompleteGame: (
    gameId: 'gim-kuis' | 'gim-builder' | 'gim-detektif',
    score: number,
  ) => void;
  onNavigate: (menu: MenuId) => void;
}

type ActiveGame = 'hub' | 'quiz' | 'builder' | 'detective';

export const GamesPage: React.FC<GamesPageProps> = ({
  progress,
  onCompleteGame,
  onNavigate,
}) => {
  const [activeGame, setActiveGame] = useState<ActiveGame>('hub');

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              activeGame === 'hub' ? onNavigate('beranda') : setActiveGame('hub')
            }
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{activeGame === 'hub' ? 'Kembali ke Beranda' : 'Kembali ke Daftar Gim'}</span>
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <span>
            Skor Terbaik Kuis:{' '}
            <strong className="font-mono text-sky-700 dark:text-cyan-400 tabular-nums">
              {progress.gameScores.quizChallenge}
            </strong>
          </span>
          <span>·</span>
          <span>
            Builder:{' '}
            <strong className="font-mono text-teal-700 dark:text-teal-400 tabular-nums">
              {progress.gameScores.carbonBuilder}
            </strong>
          </span>
          <span>·</span>
          <span>
            Detektif:{' '}
            <strong className="font-mono text-amber-600 dark:text-amber-400 tabular-nums">
              {progress.gameScores.detective}
            </strong>
          </span>
        </div>
      </div>

      {activeGame === 'hub' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-sky-900/15 bg-gradient-to-r from-sky-900 via-teal-900 to-slate-900 p-6 text-white shadow-lg sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <Gamepad2 className="h-4 w-4" />
              <span>Menu 5 · Arena Gim Interaktif Kimia</span>
            </div>
            <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Belajar Sambil Bermain di Laboratorium Hidrokarbon
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-sky-100 sm:text-base">
              Selesaikan ketiga gim di bawah ini untuk menguji kecepatan konsep, merangkai ikatan kovalen atom karbon, dan memecahkan kasus misteri hidrokarbon!
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Card Game 1 */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-cyan-300">
                    <Clock className="h-6 w-6" />
                  </div>
                  {progress.completedActivities.includes('gim-kuis') && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Selesai
                    </span>
                  )}
                </div>
                <div className="mt-4 text-xs font-semibold uppercase text-sky-700 dark:text-cyan-400">
                  Gim 1 · Kuis Cepat
                </div>
                <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                  Molecule Quiz Challenge
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Jawab 10 pertanyaan kilat tentang elektron valensi karbon, rumus umum alkana, dan nama IUPAC dengan mode pengatur waktu opsional.
                </p>
              </div>
              <div className="mt-6 space-y-3">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Skor Tertinggi: <strong className="font-mono text-slate-900 dark:text-white">{progress.gameScores.quizChallenge} pts</strong>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGame('quiz')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-sky-800 dark:bg-cyan-500 dark:text-slate-950 cursor-pointer"
                >
                  <Play className="h-4 w-4" />
                  <span>Mainkan Sekarang</span>
                </button>
              </div>
            </div>

            {/* Card Game 2 */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                    <Wrench className="h-6 w-6" />
                  </div>
                  {progress.completedActivities.includes('gim-builder') && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Selesai
                    </span>
                  )}
                </div>
                <div className="mt-4 text-xs font-semibold uppercase text-teal-700 dark:text-teal-400">
                  Gim 2 · Rakit Molekul
                </div>
                <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                  Carbon Builder
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Susun atom C dan H di meja laboratorium dan hubungkan ikatannya secara akurat (setiap C = 4 ikatan, H = 1 ikatan) dalam 5 level!
                </p>
              </div>
              <div className="mt-6 space-y-3">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Skor Tertinggi: <strong className="font-mono text-slate-900 dark:text-white">{progress.gameScores.carbonBuilder} pts</strong>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGame('builder')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-700 cursor-pointer"
                >
                  <Play className="h-4 w-4" />
                  <span>Mulai Merakit</span>
                </button>
              </div>
            </div>

            {/* Card Game 3 */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                    <Search className="h-6 w-6" />
                  </div>
                  {progress.completedActivities.includes('gim-detektif') && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Selesai
                    </span>
                  )}
                </div>
                <div className="mt-4 text-xs font-semibold uppercase text-amber-700 dark:text-amber-400">
                  Gim 3 · Misi Deduksi
                </div>
                <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                  Hydrocarbon Detective
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Pecahkan 6 kasus misteri senyawa alkana berdasarkan petunjuk bertahap dari level Mudah, Sedang, hingga Sulit.
                </p>
              </div>
              <div className="mt-6 space-y-3">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Skor Tertinggi: <strong className="font-mono text-slate-900 dark:text-white">{progress.gameScores.detective} pts</strong>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGame('detective')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-amber-700 cursor-pointer"
                >
                  <Play className="h-4 w-4" />
                  <span>Pecahkan Kasus</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeGame === 'quiz' && (
        <MoleculeQuizGame
          soundMuted={progress.soundMuted}
          onFinish={(score) => onCompleteGame('gim-kuis', score)}
          onBack={() => setActiveGame('hub')}
        />
      )}

      {activeGame === 'builder' && (
        <CarbonBuilderGame
          soundMuted={progress.soundMuted}
          onFinish={(score) => onCompleteGame('gim-builder', score)}
          onBack={() => setActiveGame('hub')}
        />
      )}

      {activeGame === 'detective' && (
        <HydrocarbonDetectiveGame
          soundMuted={progress.soundMuted}
          onFinish={(score) => onCompleteGame('gim-detektif', score)}
          onBack={() => setActiveGame('hub')}
        />
      )}
    </div>
  );
};

// ============================================================================
// GAME 1: MOLECULE QUIZ CHALLENGE
// ============================================================================
const MoleculeQuizGame: React.FC<{
  soundMuted: boolean;
  onFinish: (score: number) => void;
  onBack: () => void;
}> = ({ soundMuted, onFinish, onBack }) => {
  const [started, setStarted] = useState(false);
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [finished, setFinished] = useState(false);

  const item = GAME_QUIZ_BANK[currentIdx];

  useEffect(() => {
    if (!started || finished || !timerEnabled || selectedOpt !== null) return;
    if (timeLeft <= 0) {
      // Time out counts as unanswered (-1)
      setSelectedOpt(-1);
      setStreak(0);
      playSound('wrong', soundMuted);
      return;
    }
    const id = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [started, finished, timerEnabled, selectedOpt, timeLeft, soundMuted]);

  const handleAnswer = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === item.correctIndex) {
      const timeBonus = timerEnabled ? timeLeft * 2 : 10;
      const pts = 100 + timeBonus + streak * 10;
      setScore((s) => s + pts);
      setStreak((st) => st + 1);
      setCorrectCount((c) => c + 1);
      playSound('correct', soundMuted);
    } else {
      setStreak(0);
      playSound('wrong', soundMuted);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= GAME_QUIZ_BANK.length) {
      setFinished(true);
      onFinish(score);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedOpt(null);
      setTimeLeft(15);
    }
  };

  const resetGame = () => {
    setStarted(true);
    setCurrentIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setStreak(0);
    setCorrectCount(0);
    setTimeLeft(15);
    setFinished(false);
  };

  if (!started) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-cyan-300">
          <Clock className="h-8 w-8" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          Molecule Quiz Challenge
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Uji refleks dan ketepatan konsep hidrokarbonmu dalam 10 pertanyaan beruntun. Jawaban benar berturut-turut memberikan bonus kombo!
        </p>

        <div className="mt-6 flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <input
            id="timer-toggle"
            type="checkbox"
            checked={timerEnabled}
            onChange={(e) => setTimerEnabled(e.target.checked)}
            className="h-4 w-4 accent-teal-600 cursor-pointer"
          />
          <label htmlFor="timer-toggle" className="text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer">
            Aktifkan Timer 15 detik per soal (Bonus skor kecepatan)
          </label>
        </div>

        <button
          type="button"
          onClick={resetGame}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sky-900 px-8 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-sky-800 dark:bg-cyan-500 dark:text-slate-950 cursor-pointer"
        >
          <Play className="h-4 w-4" />
          <span>Mulai Tantangan</span>
        </button>
      </div>
    );
  }

  if (finished) {
    const msg =
      correctCount >= 8
        ? 'Luar biasa! Penguasaan konsep dasar karbon dan alkana kamu sangat tajam!'
        : correctCount >= 6
          ? 'Bagus! Pertahankan kecepatan dan ketelitianmu dalam mengenali rumus alkana.'
          : 'Tetap semangat! Pelajari kembali Materi 1 & 2 lalu coba tantangan ini lagi.';

    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-300">
          <Trophy className="h-8 w-8" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          Tantangan Selesai!
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-xs text-slate-500 dark:text-slate-400">Skor Akhir</div>
            <div className="mt-1 font-mono text-3xl font-extrabold text-sky-900 dark:text-cyan-400 tabular-nums">
              {score}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-xs text-slate-500 dark:text-slate-400">Jawaban Benar</div>
            <div className="mt-1 font-mono text-3xl font-extrabold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {correctCount}/{GAME_QUIZ_BANK.length}
            </div>
          </div>
        </div>
        <p className="mt-4 text-sm font-medium text-slate-700 dark:text-slate-200">{msg}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Main Lagi</span>
          </button>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <span>Kembali ke Daftar Gim</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <span className="font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums">
          Pertanyaan {currentIdx + 1} / {GAME_QUIZ_BANK.length}
        </span>
        <div className="flex items-center gap-4 text-xs font-bold">
          {timerEnabled && (
            <span
              className={`inline-flex items-center gap-1 font-mono tabular-nums ${
                timeLeft <= 5 ? 'text-rose-600 dark:text-rose-400' : 'text-sky-700 dark:text-cyan-300'
              }`}
            >
              <Clock className="h-4 w-4" />
              {timeLeft}d
            </span>
          )}
          <span className="text-amber-600 dark:text-amber-400 tabular-nums">
            Kombo: {streak}x
          </span>
          <span className="font-mono text-teal-700 dark:text-emerald-400 tabular-nums">
            Skor: {score}
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
          {item.question}
        </h3>

        <div className="mt-5 grid gap-3">
          {item.options.map((opt, idx) => {
            const isChosen = selectedOpt === idx;
            const isRight = idx === item.correctIndex;
            let cls =
              'border-slate-200 bg-slate-50 text-slate-800 hover:border-cyan-400 hover:bg-sky-50/50 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200';
            if (selectedOpt !== null) {
              if (isRight) {
                cls =
                  'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200';
              } else if (isChosen) {
                cls =
                  'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
              } else {
                cls = 'border-slate-200 bg-slate-50 opacity-60 dark:border-slate-800 dark:bg-slate-950';
              }
            }
            return (
              <button
                key={idx}
                type="button"
                disabled={selectedOpt !== null}
                onClick={() => handleAnswer(idx)}
                className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm font-medium transition ${
                  selectedOpt === null ? 'cursor-pointer' : 'cursor-default'
                } ${cls}`}
              >
                <span>
                  <strong className="mr-2 font-mono">{String.fromCharCode(65 + idx)}.</strong>
                  {opt}
                </span>
                {selectedOpt !== null && isRight && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                )}
                {selectedOpt !== null && isChosen && !isRight && (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                )}
              </button>
            );
          })}
        </div>

        {selectedOpt !== null && (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">
                {selectedOpt === item.correctIndex
                  ? 'Benar! '
                  : selectedOpt === -1
                    ? 'Waktu Habis! '
                    : 'Kurang Tepat! '}
              </strong>
              {item.explanation}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-900 px-6 py-2.5 text-sm font-bold text-white hover:bg-sky-800 dark:bg-cyan-500 dark:text-slate-950 cursor-pointer"
              >
                <span>
                  {currentIdx + 1 >= GAME_QUIZ_BANK.length
                    ? 'Lihat Hasil Akhir'
                    : 'Pertanyaan Berikutnya →'}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// GAME 2: CARBON BUILDER (Interactive Drag-and-Drop & Tap-to-Bond Molecule Lab)
// ============================================================================
interface PlacedAtom {
  id: string;
  element: 'C' | 'H';
  x: number;
  y: number;
}

interface PlacedBond {
  a: string;
  b: string;
}

const CarbonBuilderGame: React.FC<{
  soundMuted: boolean;
  onFinish: (score: number) => void;
  onBack: () => void;
}> = ({ soundMuted, onFinish, onBack }) => {
  const [levelIdx, setLevelIdx] = useState(0);
  const [atoms, setAtoms] = useState<PlacedAtom[]>([]);
  const [bonds, setBonds] = useState<PlacedBond[]>([]);
  const [selectedAtomId, setSelectedAtomId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);
  const [finishedAll, setFinishedAll] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const nextIdRef = useRef(1);

  const level = BUILDER_LEVELS[levelIdx];

  const bondCounts = useMemo(() => {
    const map = new Map<string, number>();
    atoms.forEach((a) => map.set(a.id, 0));
    bonds.forEach((b) => {
      map.set(b.a, (map.get(b.a) ?? 0) + 1);
      map.set(b.b, (map.get(b.b) ?? 0) + 1);
    });
    return map;
  }, [atoms, bonds]);

  const clearBoard = () => {
    setAtoms([]);
    setBonds([]);
    setSelectedAtomId(null);
    setFeedback(null);
    setShowHint(false);
  };

  const addAtomAt = (element: 'C' | 'H', x?: number, y?: number) => {
    const idx = atoms.length;
    const defaultX = 110 + ((idx % 6) * 85) + (element === 'H' ? 20 : 0);
    const defaultY = 95 + Math.floor(idx / 6) * 85;
    const newAtom: PlacedAtom = {
      id: `${element}-${nextIdRef.current++}`,
      element,
      x: Math.min(540, Math.max(45, x ?? defaultX)),
      y: Math.min(310, Math.max(45, y ?? defaultY)),
    };
    setAtoms((prev) => [...prev, newAtom]);
    setFeedback(null);
    playSound('click', soundMuted);
  };

  const removeAtom = (id: string) => {
    setAtoms((prev) => prev.filter((a) => a.id !== id));
    setBonds((prev) => prev.filter((b) => b.a !== id && b.b !== id));
    if (selectedAtomId === id) setSelectedAtomId(null);
    setFeedback(null);
  };

  const toggleBond = (id1: string, id2: string) => {
    if (id1 === id2) return;
    const exists = bonds.some(
      (b) => (b.a === id1 && b.b === id2) || (b.a === id2 && b.b === id1),
    );
    if (exists) {
      setBonds((prev) =>
        prev.filter((b) => !((b.a === id1 && b.b === id2) || (b.a === id2 && b.b === id1))),
      );
    } else {
      setBonds((prev) => [...prev, { a: id1, b: id2 }]);
    }
    setFeedback(null);
    playSound('click', soundMuted);
  };

  const handleAtomClick = (id: string) => {
    if (selectedAtomId === null) {
      setSelectedAtomId(id);
      return;
    }
    if (selectedAtomId === id) {
      setSelectedAtomId(null);
      return;
    }
    toggleBond(selectedAtomId, id);
    setSelectedAtomId(null);
  };

  const getSvgCoords = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 280, y: 170 };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 600,
      y: ((clientY - rect.top) / rect.height) * 360,
    };
  };

  const handleValidate = () => {
    const cAtoms = atoms.filter((a) => a.element === 'C');
    const hAtoms = atoms.filter((a) => a.element === 'H');

    if (cAtoms.length !== level.requiredC || hAtoms.length !== level.requiredH) {
      playSound('wrong', soundMuted);
      setFeedback({
        ok: false,
        msg: `Jumlah atom belum sesuai target ${level.targetName} (${level.targetFormula}). Dibutuhkan ${level.requiredC} atom C dan ${level.requiredH} atom H (saat ini: ${cAtoms.length} C, ${hAtoms.length} H).`,
      });
      return;
    }

    // Check valences
    const invalidC = cAtoms.filter((c) => (bondCounts.get(c.id) ?? 0) !== 4);
    const invalidH = hAtoms.filter((h) => (bondCounts.get(h.id) ?? 0) !== 1);
    if (invalidC.length > 0 || invalidH.length > 0) {
      playSound('wrong', soundMuted);
      setFeedback({
        ok: false,
        msg: `Periksa jumlah tangan ikatan! Setiap atom Karbon (C) wajib memiliki tepat 4 ikatan, dan setiap Hidrogen (H) wajib memiliki tepat 1 ikatan.`,
      });
      return;
    }

    // Check connected graph via BFS
    const adj = new Map<string, string[]>();
    atoms.forEach((a) => adj.set(a.id, []));
    bonds.forEach((b) => {
      adj.get(b.a)?.push(b.b);
      adj.get(b.b)?.push(b.a);
    });
    const visited = new Set<string>();
    const queue = [atoms[0].id];
    visited.add(atoms[0].id);
    while (queue.length > 0) {
      const curr = queue.shift()!;
      for (const nxt of adj.get(curr) ?? []) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          queue.push(nxt);
        }
      }
    }
    if (visited.size !== atoms.length) {
      playSound('wrong', soundMuted);
      setFeedback({
        ok: false,
        msg: 'Semua atom harus saling terhubung dalam satu kesatuan molekul!',
      });
      return;
    }

    // Topology check for C4H10 isomers (n-Butana vs 2-Metilpropana)
    if (level.presetLayout === 'c4h10' || level.presetLayout === 'isobutane') {
      const cIdSet = new Set(cAtoms.map((c) => c.id));
      const maxCCDegree = Math.max(
        ...cAtoms.map(
          (c) => (adj.get(c.id) ?? []).filter((n) => cIdSet.has(n)).length,
        ),
      );
      if (level.presetLayout === 'c4h10' && maxCCDegree > 2) {
        playSound('wrong', soundMuted);
        setFeedback({
          ok: false,
          msg: 'Struktur yang kamu buat bercabang (2-metilpropana). Untuk level ini, buat rantai lurus n-butana (setiap C maksimal mengikat 2 C lain).',
        });
        return;
      }
      if (level.presetLayout === 'isobutane' && maxCCDegree < 3) {
        playSound('wrong', soundMuted);
        setFeedback({
          ok: false,
          msg: 'Struktur yang kamu buat masih rantai lurus! Untuk 2-metilpropana, pastikan ada satu atom C pusat yang mengikat 3 atom C sekaligus.',
        });
        return;
      }
    }

    // Valid!
    playSound('correct', soundMuted);
    const earned = showHint ? 120 : 180;
    const isNewLevel = !completedLevels.includes(level.id);
    if (isNewLevel) {
      setTotalScore((s) => s + earned);
      setCompletedLevels((prev) => [...prev, level.id]);
    }
    setFeedback({
      ok: true,
      msg: `Hebat! Molekul ${level.targetName} (${level.targetFormula}) berhasil dirakit dengan ikatan kovalen yang benar (+${isNewLevel ? earned : 0} poin).`,
    });
  };

  const handleQuickScaffold = () => {
    // Helpful auto-place carbon backbone only? No, let user build! Actually let's keep it genuine: user places atoms, and can drag/tap freely.
    // Wait: let's add a "Auto-Lengkapi H?" No, building IS the game! Let's keep manual + clear instructions.
    setShowHint((v) => !v);
  };

  const handleNextLevel = () => {
    if (levelIdx + 1 >= BUILDER_LEVELS.length) {
      setFinishedAll(true);
      onFinish(totalScore);
    } else {
      setLevelIdx((i) => i + 1);
      clearBoard();
    }
  };

  if (finishedAll) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300">
          <Award className="h-8 w-8" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          Semua Level Carbon Builder Tuntas!
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Kamu berhasil merakit seluruh molekul dari Metana hingga isomer bercabang 2-Metilpropana dengan aturan oktet 4 ikatan karbon yang tepat.
        </p>
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="text-xs text-slate-500">Total Skor Builder</div>
          <div className="font-mono text-3xl font-extrabold text-teal-700 dark:text-cyan-400 tabular-nums">
            {totalScore} pts
          </div>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setLevelIdx(0);
              setTotalScore(0);
              setCompletedLevels([]);
              setFinishedAll(false);
              clearBoard();
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Ulangi dari Level 1</span>
          </button>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <span>Kembali ke Daftar Gim</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Level & Score Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-cyan-400">
            {level.title}
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">{level.description}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-sky-50 px-3.5 py-2 text-xs font-bold text-sky-900 dark:bg-sky-950 dark:text-cyan-300">
            Target: <span className="font-mono">{level.targetFormula}</span> ({level.requiredC}C, {level.requiredH}H)
          </div>
          <div className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
            Skor: {totalScore}
          </div>
        </div>
      </div>

      {/* Main Builder Workbench */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left Palette & Controls */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Palet Atom & Instruksi
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong>Cara bermain:</strong> Klik tombol atau seret atom ke papan rakit. Klik dua atom secara bergantian untuk membuat atau melepas ikatan kovalen. Seret atom di papan untuk merapikan posisi.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', 'C')}
              onClick={() => addAtomAt('C')}
              className="flex flex-col items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-900 p-3.5 text-white transition hover:bg-slate-800 cursor-pointer"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 font-mono text-base font-extrabold ring-2 ring-cyan-400">
                C
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold">
                <Plus className="h-3.5 w-3.5" /> Atom Karbon
              </span>
              <span className="text-[11px] text-cyan-300">Wajib 4 ikatan</span>
            </button>

            <button
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', 'H')}
              onClick={() => addAtomAt('H')}
              className="flex flex-col items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-100 p-3.5 text-slate-900 transition hover:bg-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 cursor-pointer"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white font-mono text-base font-extrabold text-slate-900 ring-2 ring-slate-400">
                H
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold">
                <Plus className="h-3.5 w-3.5" /> Atom Hidrogen
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-300">Wajib 1 ikatan</span>
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
            <div className="flex justify-between">
              <span>Atom di Papan:</span>
              <span className="font-mono font-bold tabular-nums">
                {atoms.filter((a) => a.element === 'C').length} C · {atoms.filter((a) => a.element === 'H').length} H
              </span>
            </div>
            <div className="mt-1 flex justify-between">
              <span>Total Ikatan:</span>
              <span className="font-mono font-bold tabular-nums">{bonds.length}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleValidate}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-teal-700 cursor-pointer"
            >
              <FlaskConical className="h-4 w-4" />
              <span>Periksa Molekul</span>
            </button>
            <button
              type="button"
              onClick={clearBoard}
              title="Bersihkan Papan"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <Eraser className="h-4 w-4" />
              <span>Reset</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleQuickScaffold}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:underline dark:text-cyan-400 cursor-pointer"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{showHint ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk?'}</span>
          </button>

          {showHint && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200">
              {level.hint}
            </div>
          )}
        </div>

        {/* Right Interactive SVG Canvas */}
        <div className="flex flex-col space-y-3 lg:col-span-8">
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const el = e.dataTransfer.getData('text/plain');
              if (el === 'C' || el === 'H') {
                const pt = getSvgCoords(e.clientX, e.clientY);
                addAtomAt(el, pt.x, pt.y);
              }
            }}
            className="relative overflow-hidden rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-950"
          >
            <svg
              ref={svgRef}
              viewBox="0 0 600 360"
              className="h-72 w-full sm:h-96 select-none touch-none"
              onPointerMove={(e) => {
                if (!draggingId) return;
                const pt = getSvgCoords(e.clientX, e.clientY);
                setAtoms((prev) =>
                  prev.map((a) =>
                    a.id === draggingId
                      ? {
                          ...a,
                          x: Math.min(565, Math.max(35, pt.x)),
                          y: Math.min(325, Math.max(35, pt.y)),
                        }
                      : a,
                  ),
                );
              }}
              onPointerUp={() => setDraggingId(null)}
              onPointerLeave={() => setDraggingId(null)}
            >
              {/* Subtle grid */}
              <defs>
                <pattern id="builderGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <circle cx="15" cy="15" r="1" className="fill-slate-300 dark:fill-slate-800" />
                </pattern>
              </defs>
              <rect width="600" height="360" fill="url(#builderGrid)" />

              {atoms.length === 0 && (
                <text
                  x="300"
                  y="180"
                  textAnchor="middle"
                  className="fill-slate-400 dark:fill-slate-600 text-sm font-medium"
                >
                  Tambahkan atom Karbon (C) dan Hidrogen (H) dari panel kiri
                </text>
              )}

              {/* Bonds */}
              {bonds.map((bond, i) => {
                const a1 = atoms.find((a) => a.id === bond.a);
                const a2 = atoms.find((a) => a.id === bond.b);
                if (!a1 || !a2) return null;
                return (
                  <g
                    key={i}
                    onClick={() => toggleBond(bond.a, bond.b)}
                    className="cursor-pointer group"
                  >
                    <line
                      x1={a1.x}
                      y1={a1.y}
                      x2={a2.x}
                      y2={a2.y}
                      stroke="transparent"
                      strokeWidth="16"
                    />
                    <line
                      x1={a1.x}
                      y1={a1.y}
                      x2={a2.x}
                      y2={a2.y}
                      className="stroke-slate-600 group-hover:stroke-rose-500 dark:stroke-slate-300"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}

              {/* Atoms */}
              {atoms.map((atom) => {
                const count = bondCounts.get(atom.id) ?? 0;
                const targetValence = atom.element === 'C' ? 4 : 1;
                const isSelected = selectedAtomId === atom.id;
                const statusColor =
                  count === targetValence
                    ? '#10b981'
                    : count > targetValence
                      ? '#ef4444'
                      : '#f59e0b';
                const r = atom.element === 'C' ? 23 : 17;

                return (
                  <g
                    key={atom.id}
                    transform={`translate(${atom.x}, ${atom.y})`}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      setDraggingId(atom.id);
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAtomClick(atom.id);
                    }}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle r={r + 6} fill="none" stroke="#22d3ee" strokeWidth="3" strokeDasharray="4 3" />
                    )}
                    <circle
                      r={r}
                      fill={atom.element === 'C' ? '#1e293b' : '#ffffff'}
                      stroke={statusColor}
                      strokeWidth="3"
                    />
                    <text
                      y="5"
                      textAnchor="middle"
                      fontSize={atom.element === 'C' ? '14' : '12'}
                      fontWeight="800"
                      fill={atom.element === 'C' ? '#ffffff' : '#0f172a'}
                    >
                      {atom.element}
                    </text>
                    {/* Valence counter badge */}
                    <circle cx={r - 2} cy={-r + 2} r="8" fill={statusColor} />
                    <text
                      x={r - 2}
                      y={-r + 5.5}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="#ffffff"
                    >
                      {count}
                    </text>
                    {/* Delete tiny button on double-click / context or dedicated X? Let's put small delete icon on bottom-right when selected! */}
                    {isSelected && (
                      <g
                        transform={`translate(${r + 4}, ${r - 4})`}
                        onClick={(e) => {
                          e.stopPropagation();
                          removeAtom(atom.id);
                        }}
                      >
                        <circle r="9" fill="#ef4444" />
                        <text y="3.5" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
                          ×
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-2 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              <span>
                {selectedAtomId
                  ? 'Atom terpilih! Klik atom lain untuk menyambung ikatan, atau klik tanda × untuk menghapus.'
                  : 'Klik atom untuk memilih & menyambung ikatan · Klik garis ikatan untuk memutus.'}
              </span>
              {selectedAtomId && (
                <button
                  type="button"
                  onClick={() => removeAtom(selectedAtomId)}
                  className="inline-flex items-center gap-1 font-semibold text-rose-600 hover:underline cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Hapus Atom Terpilih
                </button>
              )}
            </div>
          </div>

          {feedback && (
            <div
              className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 text-sm ${
                feedback.ok
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {feedback.ok ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                )}
                <span>{feedback.msg}</span>
              </div>
              {feedback.ok && (
                <button
                  type="button"
                  onClick={handleNextLevel}
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 shrink-0 cursor-pointer"
                >
                  {levelIdx + 1 >= BUILDER_LEVELS.length ? 'Selesaikan Gim' : 'Level Berikutnya →'}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// GAME 3: HYDROCARBON DETECTIVE
// ============================================================================
const HydrocarbonDetectiveGame: React.FC<{
  soundMuted: boolean;
  onFinish: (score: number) => void;
  onBack: () => void;
}> = ({ soundMuted, onFinish, onBack }) => {
  const [missionIdx, setMissionIdx] = useState(0);
  const [revealedClues, setRevealedClues] = useState(1);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const mission = DETECTIVE_MISSIONS[missionIdx];

  const handleGuess = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === mission.correctIndex) {
      // Bonus for fewer clues opened
      const bonus = (mission.clues.length - revealedClues) * 30;
      setScore((s) => s + mission.points + bonus);
      setSolvedCount((c) => c + 1);
      playSound('correct', soundMuted);
    } else {
      playSound('wrong', soundMuted);
    }
  };

  const handleNextMission = () => {
    if (missionIdx + 1 >= DETECTIVE_MISSIONS.length) {
      setFinished(true);
      onFinish(score);
    } else {
      setMissionIdx((i) => i + 1);
      setRevealedClues(1);
      setSelectedOpt(null);
    }
  };

  if (finished) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
          <Sparkles className="h-8 w-8" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          Investigasi Detektif Selesai!
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Kamu berhasil memecahkan <strong>{solvedCount}</strong> dari <strong>{DETECTIVE_MISSIONS.length}</strong> kasus senyawa hidrokarbon.
        </p>
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="text-xs text-slate-500">Total Skor Detektif</div>
          <div className="font-mono text-3xl font-extrabold text-amber-600 dark:text-amber-400 tabular-nums">
            {score} pts
          </div>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMissionIdx(0);
              setRevealedClues(1);
              setSelectedOpt(null);
              setScore(0);
              setSolvedCount(0);
              setFinished(false);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-6 py-3 text-sm font-bold text-white hover:bg-amber-700 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Main Lagi</span>
          </button>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <span>Kembali ke Daftar Gim</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums">
            Misi {missionIdx + 1} / {DETECTIVE_MISSIONS.length}
          </span>
          <span
            className={`text-xs font-bold uppercase ${
              mission.difficulty === 'Mudah'
                ? 'text-emerald-700 dark:text-emerald-400'
                : mission.difficulty === 'Sedang'
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            Level {mission.difficulty}
          </span>
        </div>
        <span className="font-mono text-sm font-bold text-amber-600 dark:text-amber-400 tabular-nums">
          Skor: {score}
        </span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          {mission.title}
        </h3>

        <div className="mt-4 space-y-2.5">
          {mission.clues.slice(0, revealedClues).map((clue, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-sm text-slate-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-slate-200"
            >
              <strong className="font-mono text-xs uppercase text-amber-700 dark:text-amber-400">
                Petunjuk {idx + 1}:{' '}
              </strong>
              {clue}
            </div>
          ))}
        </div>

        {revealedClues < mission.clues.length && selectedOpt === null && (
          <button
            type="button"
            onClick={() => setRevealedClues((c) => c + 1)}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline dark:text-cyan-400 cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Buka Petunjuk Berikutnya ({revealedClues}/{mission.clues.length})</span>
          </button>
        )}

        {mission.svgType && selectedOpt !== null && (
          <div className="mt-4">
            <MoleculeSVG type={mission.svgType} />
          </div>
        )}

        <p className="mt-5 font-display text-base font-bold text-slate-900 dark:text-white">
          {mission.question}
        </p>

        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {mission.options.map((opt, idx) => {
            const isChosen = selectedOpt === idx;
            const isRight = idx === mission.correctIndex;
            let cls =
              'border-slate-200 bg-slate-50 text-slate-800 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200';
            if (selectedOpt !== null) {
              if (isRight) {
                cls =
                  'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200';
              } else if (isChosen) {
                cls =
                  'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
              }
            }
            return (
              <button
                key={idx}
                type="button"
                disabled={selectedOpt !== null}
                onClick={() => handleGuess(idx)}
                className={`rounded-xl border p-3.5 text-left text-sm font-semibold transition ${
                  selectedOpt === null ? 'cursor-pointer' : 'cursor-default'
                } ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selectedOpt !== null && (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">
                {selectedOpt === mission.correctIndex ? 'Kasus Terpecahkan! ' : 'Tebakan Meleset! '}
              </strong>
              {mission.explanation}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNextMission}
                className="rounded-xl bg-amber-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-amber-700 cursor-pointer"
              >
                {missionIdx + 1 >= DETECTIVE_MISSIONS.length
                  ? 'Lihat Hasil Investigasi'
                  : 'Kasus Berikutnya →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
