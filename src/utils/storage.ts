import { ProgressState } from '../types';

const STORAGE_KEY = 'chemistry_explorer_progress_v1';

export const TOTAL_TRACKABLE_ACTIVITIES = 8;
// Trackable core activities:
// 1. panduan
// 2. tujuan
// 3. materi-1
// 4. materi-2
// 5. lab (explored >= 2 molecules or visited & interacted)
// 6. game-1
// 7. game-2
// 8. game-3
// 9. latihan -> wait let's define exact canonical IDs below!

export const CORE_ACTIVITY_IDS = [
  'panduan',
  'tujuan',
  'materi-1',
  'materi-2',
  'lab-eksplorasi',
  'gim-kuis',
  'gim-builder',
  'gim-detektif',
  'latihan-soal',
] as const;

export const DEFAULT_PROGRESS: ProgressState = {
  completedActivities: [],
  completedSubchapters: [],
  exploredMolecules: [],
  gameScores: {
    quizChallenge: 0,
    carbonBuilder: 0,
    detective: 0,
  },
  badges: [],
  quizBestScore: null,
  quizLastScore: null,
  quizLastSubmittedAnswers: null,
  studentName: '',
  darkMode: false,
  soundMuted: false,
};

export function loadProgress(): ProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      gameScores: {
        ...DEFAULT_PROGRESS.gameScores,
        ...(parsed.gameScores ?? {}),
      },
      completedActivities: Array.isArray(parsed.completedActivities)
        ? parsed.completedActivities
        : [],
      completedSubchapters: Array.isArray(parsed.completedSubchapters)
        ? parsed.completedSubchapters
        : [],
      exploredMolecules: Array.isArray(parsed.exploredMolecules)
        ? parsed.exploredMolecules
        : [],
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearProgressStorage(keepPreferences: {
  darkMode: boolean;
  soundMuted: boolean;
}): ProgressState {
  const next: ProgressState = {
    ...DEFAULT_PROGRESS,
    darkMode: keepPreferences.darkMode,
    soundMuted: keepPreferences.soundMuted,
  };
  saveProgress(next);
  return next;
}

export function calculateCompletionPercentage(state: ProgressState): number {
  const doneCount = CORE_ACTIVITY_IDS.filter((id) =>
    state.completedActivities.includes(id),
  ).length;
  return Math.round((doneCount / CORE_ACTIVITY_IDS.length) * 100);
}
