import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  RotateCcw,
  User,
  XCircle,
} from 'lucide-react';
import { LATIHAN_QUESTIONS } from '../data/curriculum';
import { MenuId, ProgressState } from '../types';
import { playSound } from '../utils/sound';
import { MoleculeSVG } from './MoleculeSVG';

interface QuizPageProps {
  progress: ProgressState;
  onSaveQuizResult: (
    score: number,
    answers: (number | null)[],
    studentName: string,
  ) => void;
  onNavigate: (menu: MenuId) => void;
}

export const QuizPage: React.FC<QuizPageProps> = ({
  progress,
  onSaveQuizResult,
  onNavigate,
}) => {
  const total = LATIHAN_QUESTIONS.length; // 10
  const [studentName, setStudentName] = useState(progress.studentName || '');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [draftAnswers, setDraftAnswers] = useState<(number | null)[]>(
    () => Array(total).fill(null),
  );
  const [submittedFlags, setSubmittedFlags] = useState<boolean[]>(
    () => Array(total).fill(false),
  );
  const [showResults, setShowResults] = useState(false);

  const q = LATIHAN_QUESTIONS[currentIdx];
  const isLocked = submittedFlags[currentIdx];
  const chosenOption = draftAnswers[currentIdx];
  const submittedCount = submittedFlags.filter(Boolean).length;
  const allSubmitted = submittedCount === total;

  const handleSelectOption = (optIdx: number) => {
    if (isLocked) return;
    setDraftAnswers((prev) => {
      const next = [...prev];
      next[currentIdx] = optIdx;
      return next;
    });
  };

  const handleSubmitCurrent = () => {
    if (chosenOption === null || isLocked) return;
    const isCorrect = chosenOption === q.correctIndex;
    playSound(isCorrect ? 'correct' : 'wrong', progress.soundMuted);

    const nextSubmitted = [...submittedFlags];
    nextSubmitted[currentIdx] = true;
    setSubmittedFlags(nextSubmitted);

    // If all 10 are now locked, record result immediately too
    if (nextSubmitted.every(Boolean)) {
      const finalScore = LATIHAN_QUESTIONS.reduce(
        (acc, item, idx) =>
          acc + (draftAnswers[idx] === item.correctIndex ? 10 : 0),
        0,
      );
      onSaveQuizResult(finalScore, draftAnswers, studentName);
    }
  };

  const handleFinishAndViewResults = () => {
    const finalScore = LATIHAN_QUESTIONS.reduce(
      (acc, item, idx) =>
        acc + (draftAnswers[idx] === item.correctIndex ? 10 : 0),
      0,
    );
    onSaveQuizResult(finalScore, draftAnswers, studentName);
    setShowResults(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setDraftAnswers(Array(total).fill(null));
    setSubmittedFlags(Array(total).fill(false));
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Evaluation calculations
  const correctCount = LATIHAN_QUESTIONS.reduce(
    (acc, item, idx) =>
      acc + (submittedFlags[idx] && draftAnswers[idx] === item.correctIndex ? 1 : 0),
    0,
  );
  const wrongCount = total - correctCount;
  const finalScore = correctCount * 10;

  const carbonCorrect = LATIHAN_QUESTIONS.slice(0, 5).filter(
    (item, idx) => draftAnswers[idx] === item.correctIndex,
  ).length;
  const alkaneCorrect = LATIHAN_QUESTIONS.slice(5, 10).filter(
    (item, idx) => draftAnswers[idx + 5] === item.correctIndex,
  ).length;

  const category =
    finalScore >= 90
      ? { label: 'Sangat Baik', color: 'text-emerald-700 dark:text-emerald-400', bg: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800' }
      : finalScore >= 80
        ? { label: 'Baik', color: 'text-sky-700 dark:text-cyan-400', bg: 'bg-sky-50 border-sky-200 dark:bg-sky-950/40 dark:border-sky-800' }
        : finalScore >= 70
          ? { label: 'Cukup', color: 'text-amber-700 dark:text-amber-400', bg: 'bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:border-amber-800' }
          : { label: 'Perlu Belajar Kembali', color: 'text-rose-700 dark:text-rose-400', bg: 'bg-rose-50 border-rose-200 dark:bg-rose-950/40 dark:border-rose-800' };

  const missedSubchapters = Array.from(
    new Set(
      LATIHAN_QUESTIONS.filter(
        (item, idx) => draftAnswers[idx] !== item.correctIndex,
      ).map((item) => item.recommendedSubchapter),
    ),
  );

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </button>

        {progress.quizBestScore !== null && (
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Nilai Terbaik Tersimpan:{' '}
            <strong className="font-mono text-emerald-700 dark:text-emerald-400 tabular-nums">
              {progress.quizBestScore}/100
            </strong>
          </span>
        )}
      </div>

      {/* Header Banner */}
      <div className="rounded-3xl border border-sky-900/15 bg-gradient-to-r from-sky-900 via-sky-800 to-teal-800 p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <ClipboardCheck className="h-4 w-4" />
              <span>Menu 6 · Latihan Soal Evaluasi (10 Butir)</span>
            </div>
            <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Evaluasi Pemahaman Hidrokarbon
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-sky-100">
              Soal 1–5 menguji materi Kekhasan Atom Karbon, dan Soal 6–10 menguji Senyawa Alkana. Setiap jawaban benar bernilai 10 poin (maksimal 100).
            </p>
          </div>

          {/* Optional Student Name Input */}
          <div className="w-full md:w-72">
            <label
              htmlFor="student-name-input"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-cyan-200"
            >
              <User className="h-3.5 w-3.5" />
              <span>Nama Peserta Didik (Opsional)</span>
            </label>
            <input
              id="student-name-input"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Contoh: Aulia Rahman (XI IPA)"
              className="w-full rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-sm text-white placeholder-sky-200/70 focus:border-cyan-300 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* EVALUATION RESULTS VIEW */}
      {showResults ? (
        <div className="space-y-8">
          {/* Score Summary Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-cyan-400">
                  <Award className="h-4 w-4" />
                  <span>Laporan Hasil Evaluasi Pembelajaran</span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                  {studentName.trim() ? `Hasil Evaluasi: ${studentName.trim()}` : 'Hasil Evaluasi Latihan Soal'}
                </h2>
                <div className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-bold ${category.bg} ${category.color}`}>
                  Kategori Capaian: {category.label}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Nilai Akhir</div>
                  <div className="mt-1 font-mono text-3xl font-extrabold text-sky-900 dark:text-cyan-400 tabular-nums">
                    {finalScore}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Benar</div>
                  <div className="mt-1 font-mono text-3xl font-extrabold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    {correctCount}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Salah</div>
                  <div className="mt-1 font-mono text-3xl font-extrabold text-rose-600 dark:text-rose-400 tabular-nums">
                    {wrongCount}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Ketuntasan</div>
                  <div className="mt-1 font-mono text-3xl font-extrabold text-teal-700 dark:text-teal-400 tabular-nums">
                    100%
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Chart of Evaluation Results */}
            <div className="mt-8 grid gap-6 border-t border-slate-200 pt-6 dark:border-slate-800 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/50">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                  <BarChart3 className="h-4 w-4 text-sky-700 dark:text-cyan-400" />
                  <span>Grafik Capaian per Topik Materi</span>
                </div>
                <div className="mt-4 space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Kekhasan Atom Karbon (Soal 1–5)</span>
                      <span className="font-mono tabular-nums">{carbonCorrect * 20}% ({carbonCorrect}/5)</span>
                    </div>
                    <div className="mt-1.5 h-3.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-sky-600 transition-all duration-500"
                        style={{ width: `${(carbonCorrect / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Senyawa Alkana (Soal 6–10)</span>
                      <span className="font-mono tabular-nums">{alkaneCorrect * 20}% ({alkaneCorrect}/5)</span>
                    </div>
                    <div className="mt-1.5 h-3.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-teal-500 transition-all duration-500"
                        style={{ width: `${(alkaneCorrect / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Skor Total Evaluasi</span>
                      <span className="font-mono tabular-nums">{finalScore}/100</span>
                    </div>
                    <div className="mt-1.5 h-3.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                        style={{ width: `${finalScore}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Study Recommendations */}
              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/50">
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Rekomendasi Tindak Lanjut Belajar
                  </h3>
                  {missedSubchapters.length === 0 ? (
                    <p className="mt-2 text-sm text-emerald-700 dark:text-emerald-400">
                      Sempurna! Kamu menjawab seluruh 10 soal dengan benar. Kamu sudah menguasai kompetensi Kekhasan Atom Karbon dan Senyawa Alkana kelas XI.
                    </p>
                  ) : (
                    <div className="mt-2 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                      <p>Pelajari kembali subbab berikut untuk memperkuat bagian yang masih keliru:</p>
                      <ul className="space-y-1 font-semibold text-sky-900 dark:text-cyan-300">
                        {missedSubchapters.map((sub) => (
                          <li key={sub}>• {sub}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-teal-700 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Ulangi Latihan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('materi')}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Pelajari Ulang Materi</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Full Review & Pembahasan */}
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Pembahasan Lengkap 10 Soal
            </h3>
            {LATIHAN_QUESTIONS.map((item, idx) => {
              const userPick = draftAnswers[idx];
              const isCorrect = userPick === item.correctIndex;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-sky-800 dark:text-cyan-400">
                      Soal {item.id} · {item.topic}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-bold ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" /> Benar (+10 poin)
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" /> Salah (0 poin)
                        </>
                      )}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    {item.question}
                  </p>
                  <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                      <span className="text-slate-500">Jawaban Kamu: </span>
                      <strong className={isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                        {userPick !== null
                          ? `${String.fromCharCode(65 + userPick)}. ${item.options[userPick]}`
                          : 'Tidak dijawab'}
                      </strong>
                    </div>
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2.5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                      <span className="text-slate-600 dark:text-slate-300">Kunci Jawaban: </span>
                      <strong className="text-emerald-800 dark:text-emerald-300">
                        {String.fromCharCode(65 + item.correctIndex)}. {item.options[item.correctIndex]}
                      </strong>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <strong>Pembahasan:</strong> {item.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* ONE-QUESTION-AT-A-TIME QUIZ WORKSPACE */
        <div className="space-y-5">
          {/* Progress Bar & Question Number Strip */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
              <span className="text-slate-700 dark:text-slate-200 tabular-nums">
                Soal {currentIdx + 1} dari {total} · Terkirim: {submittedCount}/{total}
              </span>
              <span className="text-teal-700 dark:text-cyan-400">{q.topic}</span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-600 to-teal-500 transition-all duration-300"
                style={{ width: `${(submittedCount / total) * 100}%` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {LATIHAN_QUESTIONS.map((item, idx) => {
                const locked = submittedFlags[idx];
                const correct = locked && draftAnswers[idx] === item.correctIndex;
                const active = idx === currentIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-8 w-8 rounded-lg font-mono text-xs font-bold transition cursor-pointer ${
                      active
                        ? 'ring-2 ring-cyan-500 bg-sky-900 text-white dark:bg-cyan-500 dark:text-slate-950'
                        : locked
                          ? correct
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {item.id}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Question Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
              <span className="text-sky-700 dark:text-cyan-400">
                {q.topic} · {q.subtopic}
              </span>
              {isLocked && (
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Lock className="h-3.5 w-3.5" /> Jawaban Terkunci
                </span>
              )}
            </div>

            <h2 className="mt-3 font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white leading-snug">
              {q.id}. {q.question}
            </h2>

            {q.svgType && (
              <div className="mt-4 max-w-xl">
                <MoleculeSVG type={q.svgType} hideLabels />
              </div>
            )}

            <div className="mt-5 grid gap-3">
              {q.options.map((opt, optIdx) => {
                const isSelected = chosenOption === optIdx;
                const isCorrectOpt = optIdx === q.correctIndex;

                let cardStyle =
                  'border-slate-200 bg-slate-50 text-slate-800 hover:border-cyan-400 hover:bg-sky-50/50 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200';
                if (!isLocked && isSelected) {
                  cardStyle =
                    'border-sky-600 bg-sky-50 text-sky-950 ring-2 ring-sky-500/20 dark:border-cyan-400 dark:bg-sky-950/60 dark:text-white';
                } else if (isLocked) {
                  if (isCorrectOpt) {
                    cardStyle =
                      'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200';
                  } else if (isSelected) {
                    cardStyle =
                      'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                  } else {
                    cardStyle =
                      'border-slate-200 bg-slate-50 opacity-60 dark:border-slate-800 dark:bg-slate-950';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={isLocked}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm font-medium transition ${
                      isLocked ? 'cursor-default' : 'cursor-pointer'
                    } ${cardStyle}`}
                  >
                    <span>
                      <strong className="mr-2.5 font-mono">
                        {String.fromCharCode(65 + optIdx)}.
                      </strong>
                      {opt}
                    </span>
                    {isLocked && isCorrectOpt && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                    {isLocked && isSelected && !isCorrectOpt && (
                      <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Submit / Feedback Box */}
            {!isLocked ? (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Pilih salah satu jawaban (A–D), lalu tekan tombol Kirim Jawaban.
                </span>
                <button
                  type="button"
                  disabled={chosenOption === null}
                  onClick={handleSubmitCurrent}
                  className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition ${
                    chosenOption === null
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed dark:bg-slate-800 dark:text-slate-600'
                      : 'bg-teal-600 text-white hover:bg-teal-700 cursor-pointer'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Kirim Jawaban</span>
                </button>
              </div>
            ) : (
              <div
                className={`mt-6 rounded-2xl border p-4 text-sm ${
                  chosenOption === q.correctIndex
                    ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-100'
                    : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-100'
                }`}
              >
                <div className="font-bold">
                  {chosenOption === q.correctIndex
                    ? 'Jawaban Kamu Benar! (+10 poin)'
                    : `Jawaban Belum Tepat. Kunci jawaban yang benar adalah ${String.fromCharCode(65 + q.correctIndex)}.`}
                </div>
                <p className="mt-1 text-xs sm:text-sm opacity-90">{q.explanation}</p>
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
                  currentIdx === 0
                    ? 'border-slate-100 text-slate-300 cursor-not-allowed dark:border-slate-800 dark:text-slate-700'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Soal Sebelumnya</span>
              </button>

              <div className="flex items-center gap-2.5">
                {currentIdx < total - 1 && (
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((i) => Math.min(total - 1, i + 1))}
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-sky-800 dark:bg-cyan-500 dark:text-slate-950 cursor-pointer"
                  >
                    <span>Soal Berikutnya</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}

                {allSubmitted && (
                  <button
                    type="button"
                    onClick={handleFinishAndViewResults}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 cursor-pointer"
                  >
                    <BarChart3 className="h-4 w-4" />
                    <span>Lihat Hasil Evaluasi</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
