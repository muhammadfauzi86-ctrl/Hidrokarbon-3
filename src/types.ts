export type MenuId =
  | 'beranda'
  | 'panduan'
  | 'tujuan'
  | 'materi'
  | 'lab'
  | 'gim'
  | 'latihan'
  | 'referensi';

export type MoleculeId = 'metana' | 'etana' | 'propana' | 'butana';

export interface Atom3D {
  id: string;
  element: 'C' | 'H';
  position: [number, number, number];
  label?: string;
}

export interface Bond3D {
  from: string;
  to: string;
  order: 1 | 2 | 3;
}

export interface MoleculeData {
  id: MoleculeId;
  name: string;
  iupacName: string;
  formula: string;
  condensedFormula: string;
  carbonCount: number;
  hydrogenCount: number;
  ccBonds: number;
  chBonds: number;
  geometry: string;
  bondAngle: string;
  boilingPoint: string;
  stateAtRoomTemp: string;
  description: string;
  dailyUse: string;
  atoms: Atom3D[];
  bonds: Bond3D[];
}

export interface QuizQuestion {
  id: number;
  topic: 'Kekhasan Atom Karbon' | 'Senyawa Alkana';
  subtopic: string;
  question: string;
  svgType?:
    | 'bohr-carbon'
    | 'lewis-methane'
    | 'carbon-types'
    | 'alkane-2-metilbutana'
    | 'alkane-2-2-3-trimetilpentana'
    | 'alkane-4-etil-2-3-dimetilheksana'
    | 'alkane-isomer-c4h10';
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  recommendedSubchapter: string;
}

export interface GameQuizItem {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface BuilderLevel {
  id: number;
  title: string;
  targetName: string;
  targetFormula: string;
  requiredC: number;
  requiredH: number;
  hint: string;
  description: string;
  presetLayout: 'ch4' | 'c2h6' | 'c3h8' | 'c4h10' | 'isobutane';
}

export interface DetectiveMission {
  id: number;
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
  points: number;
  title: string;
  clues: string[];
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  svgType?:
    | 'alkane-propana'
    | 'alkane-2-metilbutana'
    | 'alkane-isomer-c4h10'
    | 'alkane-2-2-dimetilpropana'
    | 'carbon-types';
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  color: 'cyan' | 'emerald' | 'amber' | 'indigo';
}

export interface ProgressState {
  completedActivities: string[];
  completedSubchapters: string[];
  exploredMolecules: MoleculeId[];
  gameScores: {
    quizChallenge: number;
    carbonBuilder: number;
    detective: number;
  };
  badges: string[];
  quizBestScore: number | null;
  quizLastScore: number | null;
  quizLastSubmittedAnswers: (number | null)[] | null;
  studentName: string;
  darkMode: boolean;
  soundMuted: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'info' | 'badge';
}
