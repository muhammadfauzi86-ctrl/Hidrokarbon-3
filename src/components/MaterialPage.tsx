import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Box,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Layers,
  Lightbulb,
  List,
} from 'lucide-react';
import { ALKANE_HOMOLOG_SERIES, ALKYL_GROUPS } from '../data/curriculum';
import { MenuId, ProgressState } from '../types';
import { MoleculeSVG } from './MoleculeSVG';

interface MaterialPageProps {
  progress: ProgressState;
  onCompleteMateri: (materiId: 'materi-1' | 'materi-2') => void;
  onNavigate: (menu: MenuId) => void;
}

type MaterialView = 'overview' | 'materi-1' | 'materi-2';

export const MaterialPage: React.FC<MaterialPageProps> = ({
  progress,
  onCompleteMateri,
  onNavigate,
}) => {
  const [view, setView] = useState<MaterialView>('materi-1');
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    'm1-1': true,
    'm1-2': true,
    'm1-3': false,
    'm1-4': false,
    'm1-5': false,
    'm2-1': true,
    'm2-2': true,
    'm2-3': false,
    'm2-4': false,
    'm2-5': false,
    'm2-6': false,
  });
  const [reflectionAnswers, setReflectionAnswers] = useState<Record<string, number>>({});

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const m1Done = progress.completedActivities.includes('materi-1');
  const m2Done = progress.completedActivities.includes('materi-2');

  return (
    <div className="space-y-8 pb-12">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </button>

        {/* Subchapter switcher tabs */}
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setView('overview')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              view === 'overview'
                ? 'bg-sky-900 text-white dark:bg-cyan-500 dark:text-slate-950'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <List className="h-3.5 w-3.5" />
            <span>Daftar Materi</span>
          </button>
          <button
            type="button"
            onClick={() => setView('materi-1')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              view === 'materi-1'
                ? 'bg-sky-900 text-white dark:bg-cyan-500 dark:text-slate-950'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <span>Materi 1: Atom Karbon</span>
            {m1Done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
          </button>
          <button
            type="button"
            onClick={() => setView('materi-2')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              view === 'materi-2'
                ? 'bg-sky-900 text-white dark:bg-cyan-500 dark:text-slate-950'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <span>Materi 2: Senyawa Alkana</span>
            {m2Done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
          </button>
        </div>
      </div>

      {/* OVERVIEW LIST */}
      {view === 'overview' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-sky-900/15 bg-gradient-to-r from-sky-900 via-sky-800 to-teal-800 p-6 text-white shadow-lg sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <Layers className="h-4 w-4" />
              <span>Menu 3 · Daftar Materi Pembelajaran</span>
            </div>
            <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Peta Konsep Hidrokarbon Kelas XI
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-sky-100 sm:text-base">
              Pelajari dua subbab inti secara berurutan agar pemahamanmu mengenai struktur, tata nama, isomer, dan sifat alkana terbentuk secara kuat.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase text-sky-700 dark:text-cyan-400">
                    Subbab 1
                  </span>
                  {m1Done && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Selesai
                    </span>
                  )}
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                  Kekhasan Atom Karbon
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  <li>• Nomor atom Z = 6, konfigurasi 1s² 2s² 2p², 4 elektron valensi</li>
                  <li>• Kemampuan membentuk 4 ikatan kovalen & katenasi</li>
                  <li>• Rantai lurus, bercabang, siklik & jenis ikatan (tunggal, rangkap 2, rangkap 3)</li>
                  <li>• Kedudukan atom C primer (1°), sekunder (2°), tersier (3°), kuartener (4°)</li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setView('materi-1')}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-sky-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-800 dark:bg-cyan-500 dark:text-slate-950 cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                <span>Buka Materi 1</span>
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase text-teal-700 dark:text-teal-400">
                    Subbab 2
                  </span>
                  {m2Done && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Selesai
                    </span>
                  )}
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                  Senyawa Alkana
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  <li>• Pengertian hidrokarbon jenuh & rumus umum CₙH₂ₙ₊₂</li>
                  <li>• Tabel deret homolog Metana (CH₄) sampai Dekana (C₁₀H₂₂)</li>
                  <li>• Gugus alkil & aturan tata nama sistematis IUPAC</li>
                  <li>• Isomer rantai, sifat fisika-kimia, & kegunaan sehari-hari</li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setView('materi-2')}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-700 cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                <span>Buka Materi 2</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MATERI 1: KEKHASAN ATOM KARBON */}
      {view === 'materi-1' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-sky-900/15 bg-gradient-to-r from-sky-900 via-sky-800 to-teal-800 p-6 text-white shadow-lg sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Materi 1 · Hidrokarbon Kelas XI
              </span>
              {m1Done && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" /> Sudah Ditandai Selesai
                </span>
              )}
            </div>
            <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Kekhasan Atom Karbon
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-sky-100 sm:text-base">
              Mengapa jutaan senyawa organik di alam dan makhluk hidup berpusat pada unsur karbon? Rahasianya terletak pada struktur elektron dan kemampuan ikatan unik yang dimiliki atom karbon.
            </p>
          </div>

          {/* Accordion 1.1: Pengertian, Z=6, Konfigurasi & 4 Elektron Valensi */}
          <AccordionCard
            id="m1-1"
            number="1.1"
            title="Unsur Karbon, Nomor Atom (Z = 6), Konfigurasi Elektron, dan 4 Elektron Valensi"
            open={!!openAccordions['m1-1']}
            onToggle={() => toggleAccordion('m1-1')}
          >
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed lg:col-span-6">
                <p>
                  <strong>Karbon (lambang: C)</strong> adalah unsur nonlogam yang berada pada <strong>golongan IVA (14)</strong> dan <strong>periode 2</strong> dalam tabel periodik unsur. Atom karbon merupakan kerangka dasar dari senyawa hidrokarbon (senyawa yang tersusun hanya dari atom karbon dan hidrogen).
                </p>
                <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-4 dark:border-sky-900/60 dark:bg-sky-950/40">
                  <div className="font-semibold text-sky-900 dark:text-cyan-300">
                    Identitas Atom Karbon (₆C)
                  </div>
                  <ul className="mt-2 space-y-1 font-mono text-xs sm:text-sm">
                    <li>• Nomor Atom (Z) = 6 (6 proton, 6 elektron)</li>
                    <li>• Konfigurasi Subkulit: <strong>1s² 2s² 2p²</strong></li>
                    <li>• Konfigurasi Kulit (Bohr): K = 2, L = 4</li>
                    <li>• Elektron Valensi = <strong>4 elektron</strong></li>
                  </ul>
                </div>
                <p>
                  Karena berada di periode ke-2, atom karbon hanya memiliki 2 kulit elektron sehingga <strong>jari-jari atomnya relatif kecil</strong>. Hal ini menyebabkan gaya tarik inti terhadap elektron ikatan cukup kuat dan menghasilkan ikatan kovalen yang sangat stabil.
                </p>
              </div>
              <div className="space-y-4 lg:col-span-6">
                <MoleculeSVG type="bohr-carbon" />
              </div>
            </div>

            <div className="mt-6 grid items-center gap-6 border-t border-slate-200 pt-6 dark:border-slate-800 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <MoleculeSVG type="valence-orbital" />
              </div>
              <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300 lg:col-span-5">
                <h4 className="font-display font-bold text-slate-900 dark:text-white">
                  Diagram Elektron Valensi & Oktet
                </h4>
                <p>
                  Untuk mencapai susunan oktet stabil (8 elektron pada kulit terluar seperti gas mulia Neon), atom karbon tidak melepas atau menangkap 4 elektron membentuk ion C⁴⁺ atau C⁴⁻ karena membutuhkan energi sangat besar.
                </p>
                <p>
                  Sebagai gantinya, atom karbon memanfaatkan keempat elektron valensinya untuk <strong>berbagi pasangan elektron</strong> membentuk <strong>4 ikatan kovalen</strong>.
                </p>
              </div>
            </div>
          </AccordionCard>

          {/* Accordion 1.2: 4 Ikatan Kovalen & Struktur Lewis + Model Metana */}
          <AccordionCard
            id="m1-2"
            number="1.2"
            title="Kemampuan Membentuk Empat Ikatan Kovalen & Model Molekul Metana"
            open={!!openAccordions['m1-2']}
            onToggle={() => toggleAccordion('m1-2')}
          >
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Setiap satu atom karbon dapat berikatan kovalen dengan maksimal 4 atom lain (misalnya 4 atom hidrogen pada molekul <strong>metana, CH₄</strong>). Dalam ruang tiga dimensi, keempat pasangan elektron ikatan di sekitar atom karbon saling tolak-menolak sejauh mungkin membentuk geometri <strong>tetrahedral</strong> dengan sudut ikatan <strong>109,5°</strong>.
            </p>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <MoleculeSVG type="lewis-methane" />
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Gambar 1.3 Struktur Lewis dan rumus bangun metana (CH₄) yang memperlihatkan pemakaian bersama 4 pasang elektron.
                </p>
              </div>
              <div className="space-y-2">
                <MoleculeSVG type="methane-model" />
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Gambar 1.4 Model 3D perspektif molekul metana berbentuk tetrahedral dengan sudut ikatan 109,5°.
                </p>
              </div>
            </div>
          </AccordionCard>

          {/* Accordion 1.3: Katenasi & Bentuk Rantai Karbon */}
          <AccordionCard
            id="m1-3"
            number="1.3"
            title="Katenasi: Kemampuan Membentuk Rantai Lurus, Bercabang, dan Siklik"
            open={!!openAccordions['m1-3']}
            onToggle={() => toggleAccordion('m1-3')}
          >
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong>Katenasi</strong> adalah keistimewaan atom karbon untuk berikatan kovalen secara langsung dengan sesama atom karbon membentuk rantai yang panjang dan beraneka bentuk:
            </p>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3 text-sm">
              <li className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="font-bold text-sky-800 dark:text-cyan-300">1. Rantai Lurus (Alifatik)</div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Atom karbon terhubung berderet tanpa cabang dari ujung ke ujung, misalnya n-butana.
                </p>
              </li>
              <li className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="font-bold text-teal-800 dark:text-teal-300">2. Rantai Bercabang</div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Terdapat satu atau lebih atom karbon yang terikat sebagai gugus cabang pada rantai utama.
                </p>
              </li>
              <li className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="font-bold text-indigo-800 dark:text-indigo-300">3. Struktur Siklik (Tertutup)</div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Ujung rantai karbon saling bertemu membentuk cincin tertutup, contohnya siklobutana atau benzena.
                </p>
              </li>
            </ul>
            <div className="mt-5">
              <MoleculeSVG type="carbon-chains" />
            </div>
          </AccordionCard>

          {/* Accordion 1.4: Ikatan Tunggal, Rangkap Dua, Rangkap Tiga & Jenis Atom Karbon */}
          <AccordionCard
            id="m1-4"
            number="1.4"
            title="Ikatan Tunggal, Rangkap Dua, Rangkap Tiga & Posisi Atom Karbon (1°, 2°, 3°, 4°)"
            open={!!openAccordions['m1-4']}
            onToggle={() => toggleAccordion('m1-4')}
          >
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
              <p>
                Antara dua atom karbon dapat terbentuk tiga variasi ikatan kovalen bergantung pada banyaknya pasangan elektron yang dipakai bersama:
              </p>
              <MoleculeSVG type="bond-orders" />

              <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Klasifikasi Kedudukan Atom Karbon pada Rantai
                </h4>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Berdasarkan jumlah atom C lain yang diikat secara langsung, atom karbon dalam rantai dibedakan menjadi empat jenis:
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-xs">
                  <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-900/50 dark:bg-sky-950/30">
                    <div className="font-bold text-sky-900 dark:text-sky-300">C Primer (1°)</div>
                    <p className="mt-1">Mengikat langsung <strong>1 atom C</strong> lain (biasanya gugus –CH₃).</p>
                  </div>
                  <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3 dark:border-teal-900/50 dark:bg-teal-950/30">
                    <div className="font-bold text-teal-900 dark:text-teal-300">C Sekunder (2°)</div>
                    <p className="mt-1">Mengikat langsung <strong>2 atom C</strong> lain (biasanya gugus –CH₂–).</p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/50 dark:bg-amber-950/30">
                    <div className="font-bold text-amber-900 dark:text-amber-300">C Tersier (3°)</div>
                    <p className="mt-1">Mengikat langsung <strong>3 atom C</strong> lain (biasanya gugus –CH–).</p>
                  </div>
                  <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/50 dark:bg-rose-950/30">
                    <div className="font-bold text-rose-900 dark:text-rose-300">C Kuartener (4°)</div>
                    <p className="mt-1">Mengikat langsung <strong>4 atom C</strong> lain (atom –C– tanpa H).</p>
                  </div>
                </div>
                <div className="mt-4">
                  <MoleculeSVG type="carbon-types" />
                </div>
              </div>
            </div>
          </AccordionCard>

          {/* Accordion 1.5: Contoh Sehari-hari, Contoh Soal, Ringkasan & Refleksi */}
          <AccordionCard
            id="m1-5"
            number="1.5"
            title="Senyawa Karbon Sehari-hari, Contoh Soal & Refleksi Singkat"
            open={!!openAccordions['m1-5']}
            onToggle={() => toggleAccordion('m1-5')}
          >
            <div className="space-y-5 text-sm text-slate-700 dark:text-slate-300">
              <div>
                <h4 className="font-display font-bold text-slate-900 dark:text-white">
                  Contoh Senyawa Karbon dalam Kehidupan Sehari-hari
                </h4>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-3 text-xs">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                    <div className="font-bold text-slate-900 dark:text-white">Energi & Bahan Bakar</div>
                    <p className="mt-1">Gas metana (CH₄) pada biogas/gas alam, propana & butana pada LPG, serta oktana pada bensin kendaraan.</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                    <div className="font-bold text-slate-900 dark:text-white">Biomolekul Tubuh</div>
                    <p className="mt-1">Karbohidrat (glukosa C₆H₁₂O₆), protein, lemak, vitamin, dan asam nukleat DNA.</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                    <div className="font-bold text-slate-900 dark:text-white">Material & Polimer</div>
                    <p className="mt-1">Plastik polietilena, serat kain poliester, karet sintetis, serta bahan aktif obat-obatan.</p>
                  </div>
                </div>
              </div>

              {/* Contoh Soal */}
              <div className="rounded-2xl border border-cyan-200 bg-cyan-50/60 p-4 dark:border-cyan-900/50 dark:bg-cyan-950/30">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-sky-900 dark:text-cyan-300">
                  <Lightbulb className="h-4 w-4" />
                  <span>Contoh Soal & Pembahasan</span>
                </div>
                <p className="mt-2 font-medium text-slate-800 dark:text-slate-200">
                  Soal: Berapa jumlah atom H yang harus melengkapi atom karbon yang sudah mengikat 2 atom karbon lain dengan ikatan tunggal?
                </p>
                <p className="mt-1.5 text-slate-700 dark:text-slate-300">
                  <strong>Pembahasan:</strong> Setiap atom C selalu memiliki total 4 ikatan kovalen. Jika sudah digunakan 2 ikatan untuk mengikat dua atom C lain, tersisa 4 − 2 = <strong>2 ikatan untuk mengikat 2 atom H</strong> (berupa gugus –CH₂–, disebut C sekunder).
                </p>
              </div>

              {/* Refleksi Interaktif */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                  <HelpCircle className="h-4 w-4 text-teal-600" />
                  <span>Cek Pemahaman Cepat (Refleksi Materi 1)</span>
                </div>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  Manakah alasan utama atom karbon dapat membentuk jutaan jenis senyawa?
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {[
                    'Memiliki 4 elektron valensi dan mampu berkatenasi (membentuk rantai C–C)',
                    'Bersifat logam reaktif yang mudah membentuk ikatan ion',
                  ].map((opt, idx) => {
                    const picked = reflectionAnswers['m1'];
                    const isPicked = picked === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setReflectionAnswers((p) => ({ ...p, m1: idx }))}
                        className={`rounded-xl border p-3 text-left text-xs font-medium transition cursor-pointer ${
                          isPicked
                            ? idx === 0
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                              : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                            : 'border-slate-200 bg-white hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-900'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {reflectionAnswers['m1'] !== undefined && (
                  <p className="mt-2.5 text-xs font-medium text-teal-700 dark:text-cyan-300">
                    {reflectionAnswers['m1'] === 0
                      ? 'Tepat sekali! 4 elektron valensi + kemampuan katenasi membuat atom karbon sangat fleksibel membentuk beragam rantai dan ikatan.'
                      : 'Belum tepat. Karbon adalah nonlogam yang berikatan kovalen, bukan ionik. Coba pilih jawaban lainnya!'}
                  </p>
                )}
              </div>
            </div>
          </AccordionCard>

          {/* Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setView('overview')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              <List className="h-4 w-4" />
              <span>Kembali ke Daftar Materi</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onCompleteMateri('materi-1')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
                  m1Done
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{m1Done ? 'Materi 1 Selesai' : 'Tandai Materi 1 Selesai'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onCompleteMateri('materi-1');
                  setView('materi-2');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-sky-800 dark:bg-cyan-500 dark:text-slate-950 cursor-pointer"
              >
                <span>Materi Selanjutnya (Alkana)</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MATERI 2: SENYAWA ALKANA */}
      {view === 'materi-2' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-teal-900/15 bg-gradient-to-r from-teal-900 via-sky-900 to-slate-900 p-6 text-white shadow-lg sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Materi 2 · Hidrokarbon Jenuh
              </span>
              {m2Done && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" /> Sudah Ditandai Selesai
                </span>
              )}
            </div>
            <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Senyawa Alkana
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-sky-100 sm:text-base">
              Pelajari pengertian alkana, rumus umum, tabel deret homolog C₁–C₁₀, aturan penamaan IUPAC bercabang, isomer rantai, sifat fisika dan kimia, serta pemanfaatannya dalam kehidupan.
            </p>
          </div>

          {/* 2.1 Pengertian, Karakteristik & Rumus Umum */}
          <AccordionCard
            id="m2-1"
            number="2.1"
            title="Pengertian, Karakteristik & Rumus Umum Alkana (CₙH₂ₙ₊₂)"
            open={!!openAccordions['m2-1']}
            onToggle={() => toggleAccordion('m2-1')}
          >
            <div className="grid gap-6 md:grid-cols-12">
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed md:col-span-7">
                <p>
                  <strong>Alkana</strong> adalah senyawa hidrokarbon alifatik (rantai terbuka) <strong>jenuh</strong> karena seluruh ikatan antar atom karbonnya merupakan <strong>ikatan kovalen tunggal (C–C)</strong>. Alkana sering disebut juga golongan <em>parafin</em> (bahasa Latin: <em>parum affinis</em> = afinitas kecil) karena sifatnya yang relatif kurang reaktif pada suhu ruang.
                </p>
                <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 dark:border-teal-900/60 dark:bg-teal-950/40">
                  <div className="text-xs font-semibold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                    Rumus Umum Alkana Rantai Terbuka
                  </div>
                  <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                    CₙH₂ₙ₊₂
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    dengan <strong>n</strong> = jumlah atom karbon (1, 2, 3, ...). Contoh: jika n = 4, jumlah atom H = 2(4) + 2 = 10 sehingga rumusnya <strong>C₄H₁₀</strong>.
                  </p>
                </div>
              </div>
              <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300 md:col-span-5">
                <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  Karakteristik Utama Alkana
                </div>
                <ul className="space-y-1.5">
                  <li>• Semua ikatan berupa ikatan tunggal σ (sigma) yang stabil.</li>
                  <li>• Geometri di sekitar tiap atom C bersifat tetrahedral (109,5°).</li>
                  <li>• Nama setiap anggota berakhiran <strong>“-ana”</strong>.</li>
                  <li>• Antar suku berurutan memiliki selisih tetap satu gugus <strong>–CH₂–</strong> (deret homolog).</li>
                </ul>
              </div>
            </div>
          </AccordionCard>

          {/* 2.2 Tabel Deret Homolog Alkana */}
          <AccordionCard
            id="m2-2"
            number="2.2"
            title="Tabel Deret Homolog Alkana (Metana s.d. Dekana) & Rumus Struktur"
            open={!!openAccordions['m2-2']}
            onToggle={() => toggleAccordion('m2-2')}
          >
            <p className="mb-4 text-sm text-slate-700 dark:text-slate-300">
              <strong>Deret homolog</strong> adalah kelompok senyawa karbon dengan rumus umum sama, sifat kimia mirip, dan massa molekul bertambah secara teratur (selisih –CH₂–). Berikut 10 suku pertama alkana:
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-sky-900 text-white dark:bg-slate-800">
                  <tr>
                    <th className="px-4 py-3 font-semibold">n</th>
                    <th className="px-4 py-3 font-semibold">Nama Alkana</th>
                    <th className="px-4 py-3 font-semibold">Rumus Molekul</th>
                    <th className="px-4 py-3 font-semibold">Rumus Struktur Termampatkan</th>
                    <th className="px-4 py-3 font-semibold text-right">Titik Didih (°C)</th>
                    <th className="px-4 py-3 font-semibold text-right">Jml Isomer</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
                  {ALKANE_HOMOLOG_SERIES.map((row) => (
                    <tr
                      key={row.n}
                      className="transition hover:bg-sky-50/60 dark:hover:bg-slate-800/60"
                    >
                      <td className="px-4 py-2.5 font-mono font-semibold tabular-nums">{row.n}</td>
                      <td className="px-4 py-2.5 font-bold text-slate-900 dark:text-white">{row.name}</td>
                      <td className="px-4 py-2.5 font-mono text-sky-800 dark:text-cyan-300 font-semibold">{row.formula}</td>
                      <td className="px-4 py-2.5 font-mono text-slate-600 dark:text-slate-300">{row.condensed}</td>
                      <td className="px-4 py-2.5 font-mono text-right tabular-nums">{row.boilingPointC}</td>
                      <td className="px-4 py-2.5 font-mono text-right tabular-nums">{row.isomersCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AccordionCard>

          {/* 2.3 Gugus Alkil & Tata Nama IUPAC */}
          <AccordionCard
            id="m2-3"
            number="2.3"
            title="Gugus Alkil & Aturan Tata Nama Alkana Menurut IUPAC"
            open={!!openAccordions['m2-3']}
            onToggle={() => toggleAccordion('m2-3')}
          >
            <div className="space-y-5 text-sm text-slate-700 dark:text-slate-300">
              <p>
                Jika satu atom H dilepaskan dari alkana, terbentuk <strong>gugus alkil (–CₙH₂ₙ₊₁)</strong> yang berperan sebagai cabang. Penamaannya mengganti akhiran <em>-ana</em> menjadi <strong>“-il”</strong>.
              </p>

              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {ALKYL_GROUPS.map((alk) => (
                  <div
                    key={alk.name}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <div className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                      {alk.name}
                    </div>
                    <div className="mt-1 font-mono text-xs text-teal-700 dark:text-cyan-300">
                      {alk.structure}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5 dark:border-sky-900/50 dark:bg-sky-950/30">
                <h4 className="font-display text-base font-bold text-sky-900 dark:text-cyan-300">
                  Langkah-Langkah Penamaan IUPAC Alkana Bercabang
                </h4>
                <ol className="mt-3 space-y-2 text-sm list-decimal pl-5">
                  <li>
                    <strong>Tentukan rantai utama:</strong> Pilih rantai atom karbon terpanjang yang bersambung secara berurutan (tidak harus lurus mendatar). Jika ada dua pilihan sama panjang, pilih rantai dengan jumlah cabang terbanyak.
                  </li>
                  <li>
                    <strong>Beri nomor atom karbon rantai utama:</strong> Mulai penomoran dari ujung yang paling dekat dengan posisi cabang agar cabang mendapat <strong>nomor terkecil</strong>.
                  </li>
                  <li>
                    <strong>Identifikasi cabang alkil:</strong> Jika terdapat beberapa cabang sejenis, gunakan awalan Yunani: <strong>di-</strong> (2), <strong>tri-</strong> (3), <strong>tetra-</strong> (4), <strong>penta-</strong> (5).
                  </li>
                  <li>
                    <strong>Urutkan cabang berbeda sesuai abjad (alfabet):</strong> Misalnya <em>etil</em> ditulis lebih dahulu daripada <em>metil</em> (awalan di-, tri- tidak memengaruhi urutan abjad, kecuali <em>iso</em>).
                  </li>
                  <li>
                    <strong>Format penulisan:</strong> Nomor cabang – Nama cabang + Nama rantai utama. Gunakan <strong>koma (,)</strong> antar angka dan <strong>tanda hubung (-)</strong> antara angka dengan huruf.
                  </li>
                </ol>
              </div>

              {/* Contoh Penamaan */}
              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <div className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm">
                    Contoh A: 2,2,3-trimetilpentana
                  </div>
                  <MoleculeSVG type="alkane-2-2-3-trimetilpentana" />
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Rantai utama = 5 C (pentana). Penomoran dari kiri menempatkan tiga cabang metil di C2, C2, dan C3 (lebih kecil dibanding 3,4,4 dari kanan).
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm">
                    Contoh B: 4-etil-2,3-dimetilheksana
                  </div>
                  <MoleculeSVG type="alkane-4-etil-2-3-dimetilheksana" />
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Rantai utama = 6 C (heksana). Cabang etil (huruf E) ditulis sebelum dimetil (huruf M): 4-etil-2,3-dimetilheksana.
                  </p>
                </div>
              </div>
            </div>
          </AccordionCard>

          {/* 2.4 Isomer Rantai Alkana */}
          <AccordionCard
            id="m2-4"
            number="2.4"
            title="Isomer Rantai pada Senyawa Alkana"
            open={!!openAccordions['m2-4']}
            onToggle={() => toggleAccordion('m2-4')}
          >
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
              <p>
                <strong>Isomer</strong> adalah senyawa-senyawa yang memiliki <strong>rumus molekul sama</strong> tetapi <strong>rumus struktur berbeda</strong>. Pada alkana, keisomeran dimulai sejak suku ke-4 yaitu butana (C₄H₁₀) dan dikenal sebagai <strong>isomer rantai (kerangka)</strong>.
              </p>
              <MoleculeSVG type="alkane-isomer-c4h10" />
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60">
                <strong>Catatan Pentana (C₅H₁₂):</strong> Pentana memiliki 3 isomer rantai, yaitu <strong>n-pentana</strong> (rantai lurus 5 C), <strong>2-metilbutana</strong> (rantai utama 4 C + 1 cabang metil), dan <strong>2,2-dimetilpropana</strong> (rantai utama 3 C + 2 cabang metil).
              </div>
            </div>
          </AccordionCard>

          {/* 2.5 Sifat Fisika, Sifat Kimia & Kegunaan */}
          <AccordionCard
            id="m2-5"
            number="2.5"
            title="Sifat Fisika, Sifat Kimia & Kegunaan Alkana dalam Kehidupan"
            open={!!openAccordions['m2-5']}
            onToggle={() => toggleAccordion('m2-5')}
          >
            <div className="grid gap-5 md:grid-cols-2 text-sm text-slate-700 dark:text-slate-300">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <h4 className="font-display font-bold text-sky-900 dark:text-cyan-300">
                  Sifat Fisika Alkana
                </h4>
                <ul className="mt-2.5 space-y-2 text-xs sm:text-sm">
                  <li>• <strong>Kepolaran:</strong> Bersifat nonpolar, sukar larut dalam air, tetapi larut dalam pelarut nonpolar (seperti CCl₄ atau benzena).</li>
                  <li>• <strong>Wujud pada suhu kamar (25 °C):</strong> C₁–C₄ berwujud gas, C₅–C₁₇ berwujud cair, dan ≥ C₁₈ berwujud padat.</li>
                  <li>• <strong>Titik didih & titik leleh:</strong> Semakin panjang rantai C, massa molekul meningkat dan gaya London menguat sehingga titik didih naik.</li>
                  <li>• <strong>Pengaruh cabang:</strong> Pada jumlah atom C yang sama (isomer), semakin banyak cabang bentuk molekul lebih membulat sehingga luas permukaan kontak berkurang dan titik didih <strong>lebih rendah</strong>.</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <h4 className="font-display font-bold text-teal-900 dark:text-teal-300">
                  Sifat Kimia (Reaksi Penting)
                </h4>
                <ul className="mt-2.5 space-y-2 text-xs sm:text-sm">
                  <li>
                    • <strong>Pembakaran Sempurna (O₂ berlebih):</strong> Menghasilkan gas CO₂, uap air, dan energi kalor besar.
                    <div className="mt-1 font-mono text-xs text-slate-900 dark:text-white">
                      CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g) + kalor
                    </div>
                  </li>
                  <li>
                    • <strong>Pembakaran Tak Sempurna (O₂ terbatas):</strong> Menghasilkan gas beracun CO atau jelaga karbon (C).
                  </li>
                  <li>
                    • <strong>Reaksi Substitusi (Halogenasi):</strong> Atom H digantikan oleh atom halogen (Cl₂ / Br₂) dengan bantuan sinar UV.
                    <div className="mt-1 font-mono text-xs text-slate-900 dark:text-white">
                      CH₄ + Cl₂ —(UV)→ CH₃Cl + HCl
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/40">
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Kegunaan Alkana dalam Kehidupan Sehari-hari
              </h4>
              <div className="mt-2.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs text-slate-600 dark:text-slate-300">
                <div><strong>Metana (CH₄):</strong> Gas alam & biogas untuk pembangkit listrik dan kompor gas.</div>
                <div><strong>Propana & Butana:</strong> Bahan bakar utama tabung gas LPG dan korek api gas.</div>
                <div><strong>Oktana (C₈H₁₈):</strong> Fraksi utama bensin sebagai acuan bilangan oktan kendaraan bermotor.</div>
                <div><strong>Parafin & Aspal (C₂₀+):</strong> Lilin, vaselin kosmetik, pelumas, dan pengeras jalan raya.</div>
              </div>
            </div>
          </AccordionCard>

          {/* 2.6 Contoh Soal, Ringkasan & Refleksi */}
          <AccordionCard
            id="m2-6"
            number="2.6"
            title="Contoh Soal IUPAC, Ringkasan Bab & Refleksi Pemahaman"
            open={!!openAccordions['m2-6']}
            onToggle={() => toggleAccordion('m2-6')}
          >
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
              <div className="rounded-2xl border border-cyan-200 bg-cyan-50/60 p-4 dark:border-cyan-900/50 dark:bg-cyan-950/30">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-sky-900 dark:text-cyan-300">
                  <Lightbulb className="h-4 w-4" />
                  <span>Contoh Soal Penamaan & Rumus Molekul</span>
                </div>
                <p className="mt-2 font-medium text-slate-800 dark:text-slate-200">
                  Soal: Tentukan rumus molekul total dari senyawa 2-metilbutana dan golongan apakah senyawa tersebut?
                </p>
                <p className="mt-1.5">
                  <strong>Pembahasan:</strong> Butana = 4 atom C, metil = 1 atom C, sehingga total atom C = 4 + 1 = 5. Karena termasuk alkana jenuh (CₙH₂ₙ₊₂), jumlah H = 2(5) + 2 = 12. Jadi rumus molekulnya <strong>C₅H₁₂</strong> (berisomer dengan n-pentana).
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                  <HelpCircle className="h-4 w-4 text-teal-600" />
                  <span>Cek Pemahaman Cepat (Refleksi Materi 2)</span>
                </div>
                <p className="mt-2 text-sm">
                  Di antara pasangan senyawa berikut, manakah yang memiliki titik didih lebih tinggi?
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {[
                    'n-Butana (rantai lurus C₄H₁₀)',
                    '2-Metilpropana (rantai bercabang C₄H₁₀)',
                  ].map((opt, idx) => {
                    const picked = reflectionAnswers['m2'];
                    const isPicked = picked === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setReflectionAnswers((p) => ({ ...p, m2: idx }))}
                        className={`rounded-xl border p-3 text-left text-xs font-medium transition cursor-pointer ${
                          isPicked
                            ? idx === 0
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                              : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                            : 'border-slate-200 bg-white hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-900'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {reflectionAnswers['m2'] !== undefined && (
                  <p className="mt-2.5 text-xs font-medium text-teal-700 dark:text-cyan-300">
                    {reflectionAnswers['m2'] === 0
                      ? 'Benar! Rantai lurus n-butana memiliki bidang kontak antarmolekul lebih luas sehingga gaya London lebih kuat dan titik didihnya lebih tinggi (-0,5 °C vs -11,7 °C).'
                      : 'Kurang tepat. Rantai bercabang membuat molekul lebih ringkas sehingga gaya London melemah dan titik didihnya lebih rendah.'}
                  </p>
                )}
              </div>
            </div>
          </AccordionCard>

          {/* Subchapter Navigation Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setView('materi-1');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Materi Sebelumnya</span>
              </button>
              <button
                type="button"
                onClick={() => setView('overview')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                <List className="h-4 w-4" />
                <span>Daftar Materi</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onCompleteMateri('materi-2')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
                  m2Done
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{m2Done ? 'Materi 2 Selesai' : 'Tandai Materi 2 Selesai'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onCompleteMateri('materi-2');
                  onNavigate('lab');
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-teal-700 cursor-pointer"
              >
                <Box className="h-4 w-4" />
                <span>Lanjut ke Virtual Bentuk Molekul</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface AccordionCardProps {
  id: string;
  number: string;
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

const AccordionCard: React.FC<AccordionCardProps> = ({
  number,
  title,
  open,
  onToggle,
  children,
}) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 min-w-[2.5rem] items-center justify-center rounded-lg bg-sky-100 px-2 font-mono text-xs font-bold text-sky-900 dark:bg-sky-950 dark:text-cyan-300">
            {number}
          </span>
          <span className="font-display text-base font-bold text-slate-900 dark:text-white">
            {title}
          </span>
        </div>
        {open ? (
          <ChevronUp className="h-5 w-5 shrink-0 text-slate-500" />
        ) : (
          <ChevronDown className="h-5 w-5 shrink-0 text-slate-500" />
        )}
      </button>
      {open && (
        <div className="border-t border-slate-100 px-5 py-5 dark:border-slate-800">
          {children}
        </div>
      )}
    </div>
  );
};
