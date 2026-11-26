import {
  Atom3D,
  BadgeDefinition,
  Bond3D,
  BuilderLevel,
  DetectiveMission,
  GameQuizItem,
  MoleculeData,
  MoleculeId,
  QuizQuestion,
} from '../types';

export interface GuideStep {
  step: number;
  title: string;
  description: string;
  iconName:
    | 'home'
    | 'book-open'
    | 'target'
    | 'layers'
    | 'box'
    | 'gamepad'
    | 'clipboard'
    | 'bar-chart'
    | 'refresh';
}

export const GUIDE_STEPS: GuideStep[] = [
  {
    step: 1,
    title: 'Buka Halaman Utama Website',
    description:
      'Mulailah dari halaman Beranda untuk melihat ringkasan materi, dasbor menu pembelajaran, dan panel progres belajar pribadimu.',
    iconName: 'home',
  },
  {
    step: 2,
    title: 'Pelajari Panduan Penggunaan',
    description:
      'Pahami alur fitur di menu Panduan Penggunaan agar kamu dapat memanfaatkan setiap simulasi dan latihan secara maksimal.',
    iconName: 'book-open',
  },
  {
    step: 3,
    title: 'Baca Tujuan Pembelajaran',
    description:
      'Buka menu Tujuan Pembelajaran untuk mengetahui kompetensi dan indikator keberhasilan yang akan dicapai pada bab Hidrokarbon.',
    iconName: 'target',
  },
  {
    step: 4,
    title: 'Pelajari Materi Secara Berurutan',
    description:
      'Telusuri Materi 1 (Kekhasan Atom Karbon) lalu Materi 2 (Senyawa Alkana) secara bertahap lengkap dengan ilustrasi struktur dan contoh soal.',
    iconName: 'layers',
  },
  {
    step: 5,
    title: 'Amati Struktur di Virtual Bentuk Molekul',
    description:
      'Gunakan Virtual Molecule Lab untuk memutar, memperbesar, dan mengamati geometri tetrahedral 3D pada metana, etana, propana, dan butana.',
    iconName: 'box',
  },
  {
    step: 6,
    title: 'Mainkan Tiga Gim Interaktif',
    description:
      'Uji ketangkasan dan pemahamanmu melalui Molecule Quiz Challenge, Carbon Builder, dan Hydrocarbon Detective untuk meraih lencana.',
    iconName: 'gamepad',
  },
  {
    step: 7,
    title: 'Kerjakan Latihan Soal (10 Butir)',
    description:
      'Selesaikan 10 soal pilihan ganda evaluasi secara mandiri untuk mengukur penguasaan konsep kekhasan atom karbon dan tata nama alkana.',
    iconName: 'clipboard',
  },
  {
    step: 8,
    title: 'Periksa Hasil Evaluasi dan Pembahasan',
    description:
      'Analisis skor akhir, grafik capaian per topik, kategori hasil belajar, serta pelajari pembahasan lengkap setiap butir soal.',
    iconName: 'bar-chart',
  },
  {
    step: 9,
    title: 'Pelajari Kembali Bagian yang Belum Dikuasai',
    description:
      'Ikuti rekomendasi subbab dari hasil evaluasi dan gunakan Virtual Lab atau materi interaktif untuk memperkuat konsep yang masih keliru.',
    iconName: 'refresh',
  },
];

export interface LearningObjective {
  id: number;
  category: 'Kekhasan Atom Karbon' | 'Senyawa Alkana';
  title: string;
  description: string;
  indicator: string;
}

export const LEARNING_OBJECTIVES: LearningObjective[] = [
  {
    id: 1,
    category: 'Kekhasan Atom Karbon',
    title: 'Karakteristik dan Kekhasan Atom Karbon',
    description:
      'Menjelaskan karakteristik dan kekhasan atom karbon yang menjadikannya unsur utama penyusun jutaan senyawa organik.',
    indicator: 'Mampu menyebutkan alasan keistimewaan atom karbon dibanding unsur lain.',
  },
  {
    id: 2,
    category: 'Kekhasan Atom Karbon',
    title: 'Konfigurasi Elektron & Elektron Valensi Karbon',
    description:
      'Menjelaskan konfigurasi elektron atom karbon (Z = 6: 1s² 2s² 2p²) serta menentukan jumlah 4 elektron valensinya.',
    indicator: 'Mampu menuliskan konfigurasi elektron dan menggambar diagram Lewis karbon.',
  },
  {
    id: 3,
    category: 'Kekhasan Atom Karbon',
    title: 'Pembentukan Empat Ikatan Kovalen',
    description:
      'Menjelaskan kemampuan atom karbon mencapai kestabilan oktet dengan membentuk empat pasang elektron ikatan kovalen.',
    indicator: 'Mampu memodelkan empat tangan ikatan kovalen pada metana (CH₄).',
  },
  {
    id: 4,
    category: 'Kekhasan Atom Karbon',
    title: 'Pembentukan Rantai Karbon (Katenasi)',
    description:
      'Mengidentifikasi kemampuan atom karbon berikatan dengan sesama atom karbon membentuk rantai lurus, bercabang, dan siklik.',
    indicator: 'Mampu membedakan rantai terbuka lurus, bercabang, dan rantai tertutup.',
  },
  {
    id: 5,
    category: 'Kekhasan Atom Karbon',
    title: 'Jenis Ikatan Tunggal, Rangkap Dua, dan Rangkap Tiga',
    description:
      'Membedakan ikatan kovalen tunggal (C–C), rangkap dua (C=C), dan rangkap tiga (C≡C) serta posisi atom C primer, sekunder, tersier, dan kuartener.',
    indicator: 'Mampu mengklasifikasikan jenis ikatan dan kedudukan atom C pada rantai karbon.',
  },
  {
    id: 6,
    category: 'Senyawa Alkana',
    title: 'Pengertian dan Karakteristik Senyawa Alkana',
    description:
      'Menjelaskan pengertian alkana sebagai hidrokarbon alifatik jenuh berikatan kovalen tunggal beserta karakteristik dasarnya.',
    indicator: 'Mampu mengidentifikasi ciri khas hidrokarbon jenuh golongan alkana.',
  },
  {
    id: 7,
    category: 'Senyawa Alkana',
    title: 'Rumus Umum Senyawa Alkana',
    description:
      'Menuliskan dan menggunakan rumus umum alkana rantai terbuka CₙH₂ₙ₊₂ untuk menentukan jumlah atom H atau C.',
    indicator: 'Mampu menghitung rumus molekul alkana berdasarkan jumlah atom karbonnya.',
  },
  {
    id: 8,
    category: 'Senyawa Alkana',
    title: 'Struktur dan Rumus Molekul Alkana',
    description:
      'Mengidentifikasi rumus molekul dan menggambarkan rumus struktur terurai, termampatkan, maupun kerangka deret homolog alkana.',
    indicator: 'Mampu mengonversi rumus molekul menjadi struktur molekul yang valid.',
  },
  {
    id: 9,
    category: 'Senyawa Alkana',
    title: 'Tata Nama Senyawa Alkana (Aturan IUPAC)',
    description:
      'Menentukan nama senyawa alkana rantai lurus dan bercabang berdasarkan aturan tata nama sistematis IUPAC.',
    indicator: 'Mampu menentukan rantai utama, nomor cabang terkecil, dan nama IUPAC lengkap.',
  },
  {
    id: 10,
    category: 'Senyawa Alkana',
    title: 'Isomer dan Sifat-Sifat Senyawa Alkana',
    description:
      'Mengidentifikasi isomer rantai alkana serta menjelaskan sifat fisika, sifat kimia, dan kegunaan alkana dalam kehidupan sehari-hari.',
    indicator: 'Mampu menyusun isomer struktur butana/pentana dan menjelaskan tren titik didih.',
  },
];

export interface HomologRow {
  n: number;
  name: string;
  formula: string;
  condensed: string;
  boilingPointC: number;
  isomersCount: number;
}

export const ALKANE_HOMOLOG_SERIES: HomologRow[] = [
  { n: 1, name: 'Metana', formula: 'CH₄', condensed: 'CH₄', boilingPointC: -162, isomersCount: 1 },
  { n: 2, name: 'Etana', formula: 'C₂H₆', condensed: 'CH₃–CH₃', boilingPointC: -89, isomersCount: 1 },
  { n: 3, name: 'Propana', formula: 'C₃H₈', condensed: 'CH₃–CH₂–CH₃', boilingPointC: -42, isomersCount: 1 },
  { n: 4, name: 'Butana', formula: 'C₄H₁₀', condensed: 'CH₃–(CH₂)₂–CH₃', boilingPointC: 0, isomersCount: 2 },
  { n: 5, name: 'Pentana', formula: 'C₅H₁₂', condensed: 'CH₃–(CH₂)₃–CH₃', boilingPointC: 36, isomersCount: 3 },
  { n: 6, name: 'Heksana', formula: 'C₆H₁₄', condensed: 'CH₃–(CH₂)₄–CH₃', boilingPointC: 68, isomersCount: 5 },
  { n: 7, name: 'Heptana', formula: 'C₇H₁₆', condensed: 'CH₃–(CH₂)₅–CH₃', boilingPointC: 98, isomersCount: 9 },
  { n: 8, name: 'Oktana', formula: 'C₈H₁₈', condensed: 'CH₃–(CH₂)₆–CH₃', boilingPointC: 126, isomersCount: 18 },
  { n: 9, name: 'Nonana', formula: 'C₉H₂₀', condensed: 'CH₃–(CH₂)₇–CH₃', boilingPointC: 151, isomersCount: 35 },
  { n: 10, name: 'Dekana', formula: 'C₁₀H₂₂', condensed: 'CH₃–(CH₂)₈–CH₃', boilingPointC: 174, isomersCount: 75 },
];

export interface AlkylRow {
  name: string;
  formula: string;
  structure: string;
}

export const ALKYL_GROUPS: AlkylRow[] = [
  { name: 'Metil', formula: '–CH₃', structure: '–CH₃' },
  { name: 'Etil', formula: '–C₂H₅', structure: '–CH₂–CH₃' },
  { name: 'Propil', formula: '–C₃H₇', structure: '–CH₂–CH₂–CH₃' },
  { name: 'Isopropil', formula: '–C₃H₇', structure: '–CH(CH₃)₂' },
  { name: 'Butil', formula: '–C₄H₉', structure: '–CH₂–CH₂–CH₂–CH₃' },
  { name: 'Isobutil', formula: '–C₄H₉', structure: '–CH₂–CH(CH₃)₂' },
  { name: 'Sekunder butil (sek-butil)', formula: '–C₄H₉', structure: '–CH(CH₃)–CH₂–CH₃' },
  { name: 'Tersier butil (tert-butil)', formula: '–C₄H₉', structure: '–C(CH₃)₃' },
];

// Helper to build exact 3D tetrahedral geometry in zig-zag staggered alkane conformation
function buildAlkaneGeometry(carbonCount: number): {
  atoms: Atom3D[];
  bonds: Bond3D[];
} {
  const atoms: Atom3D[] = [];
  const bonds: Bond3D[] = [];

  if (carbonCount === 1) {
    // Methane centered at origin, exact tetrahedral vertices
    const d = 1.12;
    const invSqrt3 = 1 / Math.sqrt(3);
    atoms.push({ id: 'C1', element: 'C', position: [0, 0, 0], label: 'C1' });
    const dirs: [number, number, number][] = [
      [invSqrt3, invSqrt3, invSqrt3],
      [invSqrt3, -invSqrt3, -invSqrt3],
      [-invSqrt3, invSqrt3, -invSqrt3],
      [-invSqrt3, -invSqrt3, invSqrt3],
    ];
    dirs.forEach((dir, idx) => {
      const hid = `H${idx + 1}`;
      atoms.push({
        id: hid,
        element: 'H',
        position: [dir[0] * d, dir[1] * d, dir[2] * d],
        label: hid,
      });
      bonds.push({ from: 'C1', to: hid, order: 1 });
    });
    return { atoms, bonds };
  }

  // Zig-zag carbon backbone in XY plane with tetrahedral bond angle 109.47 deg
  const ccLen = 1.54;
  const chLen = 1.09;
  const halfAngle = (109.4712 * Math.PI) / 360; // ~54.7356 deg
  const dx = ccLen * Math.sin(halfAngle);
  const dy = ccLen * Math.cos(halfAngle);

  const carbonPositions: [number, number, number][] = [];
  for (let i = 0; i < carbonCount; i++) {
    const x = (i - (carbonCount - 1) / 2) * dx;
    const y = (i % 2 === 0 ? -0.5 : 0.5) * dy;
    carbonPositions.push([x, y, 0]);
  }

  carbonPositions.forEach((pos, i) => {
    atoms.push({
      id: `C${i + 1}`,
      element: 'C',
      position: pos,
      label: `C${i + 1}`,
    });
    if (i > 0) {
      bonds.push({ from: `C${i}`, to: `C${i + 1}`, order: 1 });
    }
  });

  // Add hydrogens to preserve tetrahedral geometry at each carbon
  let hIndex = 1;
  const sinT = Math.sin((54.7356 * Math.PI) / 180);
  const cosT = Math.cos((54.7356 * Math.PI) / 180);

  for (let i = 0; i < carbonCount; i++) {
    const [cx, cy, cz] = carbonPositions[i];
    const isEven = i % 2 === 0;
    // Direction pointing away from the zig-zag bend in Y
    const ySign = isEven ? -1 : 1;

    // Every carbon in a chain has two out-of-plane hydrogens (+/- Z) tilted along ySign
    const zOffset = chLen * sinT;
    const yOut = chLen * cosT * 0.72 * ySign;

    const hA: [number, number, number] = [cx, cy + yOut, cz + zOffset];
    const hB: [number, number, number] = [cx, cy + yOut, cz - zOffset];

    const addH = (pos: [number, number, number]) => {
      const hid = `H${hIndex++}`;
      atoms.push({ id: hid, element: 'H', position: pos, label: hid });
      bonds.push({ from: `C${i + 1}`, to: hid, order: 1 });
    };

    addH(hA);
    addH(hB);

    // Terminal carbons get a third H continuing the tetrahedral zig-zag
    if (i === 0) {
      addH([cx - chLen * Math.sin(halfAngle), cy - chLen * Math.cos(halfAngle) * ySign, cz]);
    }
    if (i === carbonCount - 1) {
      addH([cx + chLen * Math.sin(halfAngle), cy - chLen * Math.cos(halfAngle) * ySign, cz]);
    }
  }

  return { atoms, bonds };
}

const methaneGeo = buildAlkaneGeometry(1);
const ethaneGeo = buildAlkaneGeometry(2);
const propaneGeo = buildAlkaneGeometry(3);
const butaneGeo = buildAlkaneGeometry(4);

export const MOLECULES_3D: Record<MoleculeId, MoleculeData> = {
  metana: {
    id: 'metana',
    name: 'Metana',
    iupacName: 'Metana',
    formula: 'CH₄',
    condensedFormula: 'CH₄',
    carbonCount: 1,
    hydrogenCount: 4,
    ccBonds: 0,
    chBonds: 4,
    geometry: 'Tetrahedral',
    bondAngle: '109,5°',
    boilingPoint: '-162 °C',
    stateAtRoomTemp: 'Gas tidak berwarna',
    description:
      'Metana adalah senyawa alkana paling sederhana yang tersusun dari 1 atom karbon di pusat yang berikatan kovalen tunggal dengan 4 atom hidrogen membentuk geometri tetrahedral simetris.',
    dailyUse: 'Komponen utama gas alam dan biogas sebagai bahan bakar rumah tangga serta industri.',
    atoms: methaneGeo.atoms,
    bonds: methaneGeo.bonds,
  },
  etana: {
    id: 'etana',
    name: 'Etana',
    iupacName: 'Etana',
    formula: 'C₂H₆',
    condensedFormula: 'CH₃–CH₃',
    carbonCount: 2,
    hydrogenCount: 6,
    ccBonds: 1,
    chBonds: 6,
    geometry: 'Tetrahedral pada setiap atom C',
    bondAngle: '109,5°',
    boilingPoint: '-89 °C',
    stateAtRoomTemp: 'Gas tidak berwarna',
    description:
      'Etana memiliki 2 atom karbon yang dihubungkan oleh satu ikatan kovalen tunggal (C–C). Setiap atom karbon mengikat 3 atom hidrogen dalam susunan tetrahedral saling berselang (staggered).',
    dailyUse: 'Bahan baku penting dalam industri petrokimia untuk memproduksi etena (etilena) dan plastik polietilena.',
    atoms: ethaneGeo.atoms,
    bonds: ethaneGeo.bonds,
  },
  propana: {
    id: 'propana',
    name: 'Propana',
    iupacName: 'Propana',
    formula: 'C₃H₈',
    condensedFormula: 'CH₃–CH₂–CH₃',
    carbonCount: 3,
    hydrogenCount: 8,
    ccBonds: 2,
    chBonds: 8,
    geometry: 'Tetrahedral berantai zig-zag',
    bondAngle: '109,5°',
    boilingPoint: '-42 °C',
    stateAtRoomTemp: 'Gas (mudah dicairkan di bawah tekanan)',
    description:
      'Propana tersusun atas rantai 3 atom karbon yang membentuk sudut zig-zag sekitar 109,5°. Terdapat dua atom C primer di ujung rantai dan satu atom C sekunder di tengah.',
    dailyUse: 'Campuran utama bahan bakar LPG (Liquefied Petroleum Gas) untuk memasak dan pemanas.',
    atoms: propaneGeo.atoms,
    bonds: propaneGeo.bonds,
  },
  butana: {
    id: 'butana',
    name: 'Butana',
    iupacName: 'n-Butana (Butana)',
    formula: 'C₄H₁₀',
    condensedFormula: 'CH₃–CH₂–CH₂–CH₃',
    carbonCount: 4,
    hydrogenCount: 10,
    ccBonds: 3,
    chBonds: 10,
    geometry: 'Tetrahedral berantai zig-zag (4 karbon)',
    bondAngle: '109,5°',
    boilingPoint: '0 °C',
    stateAtRoomTemp: 'Gas pada suhu ruang (mudah cair)',
    description:
      'Butana merupakan alkana suku keempat yang mulai memiliki isomer struktur (n-butana rantai lurus dan 2-metilpropana rantai bercabang). Rantai lurusnya memiliki 2 atom C primer dan 2 atom C sekunder.',
    dailyUse: 'Digunakan dalam korek api gas, bahan bakar kompor portabel, dan campuran LPG bersama propana.',
    atoms: butaneGeo.atoms,
    bonds: butaneGeo.bonds,
  },
};

export const GAME_QUIZ_BANK: GameQuizItem[] = [
  {
    id: 1,
    question: 'Berapakah nomor atom dan jumlah elektron valensi yang dimiliki oleh atom karbon (C)?',
    options: [
      'Nomor atom 6, elektron valensi 4',
      'Nomor atom 4, elektron valensi 6',
      'Nomor atom 6, elektron valensi 2',
      'Nomor atom 8, elektron valensi 4',
    ],
    correctIndex: 0,
    explanation:
      'Atom karbon memiliki nomor atom Z = 6 dengan konfigurasi 1s² 2s² 2p² (kulit 2, 4), sehingga elektron valensinya berjumlah 4.',
  },
  {
    id: 2,
    question: 'Mengapa atom karbon mampu membentuk tepat 4 ikatan kovalen dengan atom lain?',
    options: [
      'Karena memiliki 4 kulit elektron utama',
      'Karena membutuhkan 4 elektron tambahan untuk mencapai oktet stabil',
      'Karena karbon bersifat logam reaktif',
      'Karena jari-jari atom karbon sangat besar',
    ],
    correctIndex: 1,
    explanation:
      'Dengan 4 elektron valensi, karbon memerlukan 4 elektron lagi melalui pemakaian bersama pasangan elektron (4 ikatan kovalen) agar kulit terluarnya terisi 8 elektron (oktet).',
  },
  {
    id: 3,
    question: 'Rumus umum senyawa alkana rantai terbuka adalah ...',
    options: ['CₙH₂ₙ', 'CₙH₂ₙ₋₂', 'CₙH₂ₙ₊₂', 'CₙHₙ₊₂'],
    correctIndex: 2,
    explanation: 'Alkana merupakan hidrokarbon alifatik jenuh dengan rumus umum CₙH₂ₙ₊₂.',
  },
  {
    id: 4,
    question: 'Senyawa alkana dengan rumus molekul C₃H₈ memiliki nama IUPAC ...',
    options: ['Metana', 'Etana', 'Propana', 'Butana'],
    correctIndex: 2,
    explanation: 'Untuk n = 3 pada deret homolog alkana (C₃H₈), namanya adalah propana.',
  },
  {
    id: 5,
    question: 'Jika suatu senyawa alkana memiliki 6 atom karbon, berapakah jumlah atom hidrogennya?',
    options: ['10 atom H', '12 atom H', '14 atom H', '16 atom H'],
    correctIndex: 2,
    explanation: 'Menggunakan CₙH₂ₙ₊₂ untuk n = 6, maka H = 2(6) + 2 = 14 (heksana, C₆H₁₄).',
  },
  {
    id: 6,
    question: 'Kemampuan atom karbon berikatan dengan sesama atom karbon membentuk rantai panjang disebut ...',
    options: ['Isomerisasi', 'Katenasi', 'Sublimasi', 'Ionisasi'],
    correctIndex: 1,
    explanation:
      'Katenasi adalah kemampuan unik atom karbon untuk saling berikatan kovalen dengan atom karbon lain membentuk rantai lurus, bercabang, hingga cincin siklik.',
  },
  {
    id: 7,
    question: 'Bentuk geometri molekul metana (CH₄) dan besar sudut ikatan H–C–H adalah ...',
    options: [
      'Linear, 180°',
      'Trigonal planar, 120°',
      'Tetrahedral, 109,5°',
      'Oktahedral, 90°',
    ],
    correctIndex: 2,
    explanation: 'Empat pasangan elektron ikatan di sekitar atom karbon pusat tolak-menolak simetris membentuk geometri tetrahedral bersudut 109,5°.',
  },
  {
    id: 8,
    question: 'Berikut ini yang merupakan rumus molekul dari oktana adalah ...',
    options: ['C₆H₁₄', 'C₇H₁₆', 'C₈H₁₈', 'C₉H₂₀'],
    correctIndex: 2,
    explanation: 'Oktana berarti n = 8, sehingga rumus molekulnya adalah C₈H₂(8)+2 = C₈H₁₈.',
  },
  {
    id: 9,
    question: 'Atom karbon yang berikatan langsung dengan tiga atom karbon lainnya disebut atom C ...',
    options: ['Primer', 'Sekunder', 'Tersier', 'Kuartener'],
    correctIndex: 2,
    explanation:
      'Klasifikasi atom C: primer (mengikat 1 C lain), sekunder (2 C lain), tersier (3 C lain), dan kuartener (4 C lain).',
  },
  {
    id: 10,
    question: 'Berapakah jumlah isomer struktur yang dimiliki oleh senyawa butana (C₄H₁₀)?',
    options: ['1 isomer', '2 isomer', '3 isomer', '4 isomer'],
    correctIndex: 1,
    explanation:
      'C₄H₁₀ memiliki 2 isomer rantai, yaitu n-butana (rantai lurus) dan 2-metilpropana (isobutana, bercabang).',
  },
];

export const BUILDER_LEVELS: BuilderLevel[] = [
  {
    id: 1,
    title: 'Level 1: Bangun Molekul Metana',
    targetName: 'Metana',
    targetFormula: 'CH₄',
    requiredC: 1,
    requiredH: 4,
    hint: 'Tambahkan 1 atom Karbon (C), lalu lengkapi dengan 4 atom Hidrogen (H) hingga seluruh 4 tangan ikatan C terisi penuh.',
    description:
      'Susun alkana paling sederhana dengan 1 atom karbon sebagai inti tetrahedral.',
    presetLayout: 'ch4',
  },
  {
    id: 2,
    title: 'Level 2: Bangun Molekul Etana',
    targetName: 'Etana',
    targetFormula: 'C₂H₆',
    requiredC: 2,
    requiredH: 6,
    hint: 'Hubungkan 2 atom Karbon (C–C) dengan 1 ikatan tunggal, kemudian pasangkan masing-masing 3 atom Hidrogen pada setiap karbon.',
    description:
      'Bentuk rantai dua atom karbon yang saling berikatan kovalen tunggal.',
    presetLayout: 'c2h6',
  },
  {
    id: 3,
    title: 'Level 3: Bangun Molekul Propana',
    targetName: 'Propana',
    targetFormula: 'C₃H₈',
    requiredC: 3,
    requiredH: 8,
    hint: 'Rangkai 3 atom C secara berurutan (C1–C2–C3). Atom C ujung membutuhkan 3 H, sedangkan atom C tengah membutuhkan 2 H.',
    description:
      'Bentuk rantai tiga karbon yang digunakan dalam bahan bakar LPG.',
    presetLayout: 'c3h8',
  },
  {
    id: 4,
    title: 'Level 4: Bangun Molekul n-Butana',
    targetName: 'n-Butana',
    targetFormula: 'C₄H₁₀',
    requiredC: 4,
    requiredH: 10,
    hint: 'Rangkai 4 atom C lurus berurutan. Pastikan total terdapat 3 ikatan C–C dan 10 ikatan C–H.',
    description:
      'Susun alkana rantai lurus dengan 4 atom karbon dan 10 atom hidrogen.',
    presetLayout: 'c4h10',
  },
  {
    id: 5,
    title: 'Level 5: Tantangan Cabang — 2-Metilpropana',
    targetName: '2-Metilpropana (Isobutana)',
    targetFormula: 'C₄H₁₀',
    requiredC: 4,
    requiredH: 10,
    hint: 'Buat rantai utama 3 atom C (C1–C2–C3), lalu hubungkan atom C ke-4 sebagai cabang pada atom C tengah (C2). Lengkapi seluruh sisa valensi dengan 10 atom H.',
    description:
      'Buktikan konsep isomer rantai dengan membangun isomer bercabang dari C₄H₁₀!',
    presetLayout: 'isobutane',
  },
];

export const DETECTIVE_MISSIONS: DetectiveMission[] = [
  {
    id: 1,
    difficulty: 'Mudah',
    points: 100,
    title: 'Kasus #1: Gas Alam Rumah Tangga',
    clues: [
      'Senyawa ini termasuk hidrokarbon jenuh golongan alkana rantai terbuka.',
      'Di dalam molekulnya, tidak ada ikatan antar atom karbon (C–C = 0).',
      'Seluruh 4 elektron valensi atom karbon pusat mengikat atom hidrogen dalam geometri tetrahedral.',
    ],
    question: 'Identitas senyawa yang dimaksud dalam berkas investigasi adalah ...',
    options: ['Metana (CH₄)', 'Etana (C₂H₆)', 'Propana (C₃H₈)', 'Butana (C₄H₁₀)'],
    correctIndex: 0,
    explanation:
      'Hanya metana (CH₄) yang memiliki 1 atom C tanpa ikatan C–C dan mengikat 4 atom H secara tetrahedral.',
  },
  {
    id: 2,
    difficulty: 'Mudah',
    points: 100,
    title: 'Kasus #2: Bahan Bakar Tabung Biru',
    clues: [
      'Senyawa ini tergolong alkana suku ketiga dengan titik didih -42 °C.',
      'Di dalam molekulnya terdapat tepat 2 atom C primer dan 1 atom C sekunder.',
      'Berdasarkan rumus CₙH₂ₙ₊₂, senyawa ini memiliki total 8 atom hidrogen.',
    ],
    question: 'Apakah nama senyawa alkana yang sedang diselidiki?',
    options: ['Etana (C₂H₆)', 'Propana (C₃H₈)', 'Butana (C₄H₁₀)', 'Pentana (C₅H₁₂)'],
    correctIndex: 1,
    explanation:
      'Propana (C₃H₈) memiliki 3 atom karbon (2 primer di ujung + 1 sekunder di tengah) dan 2(3)+2 = 8 atom H.',
    svgType: 'alkane-propana',
  },
  {
    id: 3,
    difficulty: 'Sedang',
    points: 150,
    title: 'Kasus #3: Misteri Dua Struktur Berbeda',
    clues: [
      'Senyawa ini merupakan alkana yang memiliki 4 atom karbon dan 10 atom hidrogen.',
      'Pada struktur yang diamati, terdapat 3 atom C primer dan 1 atom C tersier.',
      'Rantai utamanya hanya terdiri dari 3 atom karbon dengan satu cabang metil pada atom C nomor 2.',
    ],
    question: 'Nama IUPAC yang tepat untuk struktur bercabang tersebut adalah ...',
    options: ['n-Butana', '2-Metilpropana', '2-Metilbutana', '2,2-Dimetilpropana'],
    correctIndex: 1,
    explanation:
      'Rantai utama 3 karbon (propana) dengan cabang metil (–CH₃) di C2 menghasilkan nama 2-metilpropana, yang merupakan isomer rantai dari butana.',
    svgType: 'alkane-isomer-c4h10',
  },
  {
    id: 4,
    difficulty: 'Sedang',
    points: 150,
    title: 'Kasus #4: Pelarut Berkarbon Lima',
    clues: [
      'Senyawa ini memiliki rumus molekul C₅H₁₂ dan berwujud cair pada suhu kamar (titik didih ~28 °C).',
      'Rantai induk terpanjangnya terdiri atas 4 atom karbon.',
      'Terdapat 1 gugus cabang metil terikat pada posisi atom karbon bernomor paling kecil yaitu nomor 2.',
    ],
    question: 'Identifikasi nama IUPAC senyawa tersebut!',
    options: ['n-Pentana', '2-Metilbutana', '3-Metilbutana', '2,2-Dimetilpropana'],
    correctIndex: 1,
    explanation:
      'Rantai utama 4 C (butana) dengan cabang metil pada C nomor 2 (penomoran dari ujung terdekat cabang) adalah 2-metilbutana.',
    svgType: 'alkane-2-metilbutana',
  },
  {
    id: 5,
    difficulty: 'Sulit',
    points: 200,
    title: 'Kasus #5: Jejak Atom Karbon Kuartener',
    clues: [
      'Molekul alkana ini merupakan salah satu dari tiga isomer senyawa C₅H₁₂.',
      'Di bagian pusat molekul terdapat satu atom karbon kuartener yang mengikat 4 gugus metil sekaligus.',
      'Rantai utamanya hanya memiliki 3 atom karbon dengan dua cabang metil pada atom karbon nomor 2.',
    ],
    question: 'Manakah nama IUPAC yang paling tepat untuk senyawa ini?',
    options: [
      '2-Metilbutana',
      '2,2-Dimetilbutana',
      '2,2-Dimetilpropana',
      'Tetrametilmetana',
    ],
    correctIndex: 2,
    explanation:
      'Dalam tata nama IUPAC, rantai terpanjang berjumlah 3 atom C (propana) dengan dua substituen metil di C nomor 2 sehingga dinamai 2,2-dimetilpropana.',
    svgType: 'alkane-2-2-dimetilpropana',
  },
  {
    id: 6,
    difficulty: 'Sulit',
    points: 200,
    title: 'Kasus #6: Investigasi Rantai Bercabang Majemuk',
    clues: [
      'Struktur hidrokarbon jenuh ini memiliki total 8 atom karbon dan rumus molekul C₈H₁₈.',
      'Rantai terpanjangnya berupa rantai pentana (5 atom karbon).',
      'Terdapat tiga cabang metil: dua terikat pada atom C nomor 2 dan satu terikat pada atom C nomor 3.',
    ],
    question: 'Tentukan nama IUPAC yang benar sesuai kaidah tata nama alkana!',
    options: [
      '2,3,3-Trimetilpentana',
      '2,2,3-Trimetilpentana',
      '3,4,4-Trimetilpentana',
      '2,2-Dimetil-3-etilbutana',
    ],
    correctIndex: 1,
    explanation:
      'Penomoran dari ujung yang memberikan nomor cabang terkecil menghasilkan posisi cabang 2,2,3 (lebih kecil daripada 3,4,4). Dengan tiga cabang metil pada rantai pentana, namanya 2,2,3-trimetilpentana.',
  },
];

// EXACTLY 10 MULTIPLE CHOICE QUESTIONS (4 options A-D)
// #1-5: Kekhasan Atom Karbon
// #6-10: Senyawa Alkana
export const LATIHAN_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Kekhasan Atom Karbon',
    subtopic: 'Konfigurasi Elektron & Elektron Valensi',
    question:
      'Atom karbon memiliki nomor atom 6 (₆C). Konfigurasi elektron dan jumlah elektron valensi atom karbon yang tepat adalah ...',
    svgType: 'bohr-carbon',
    options: [
      '1s² 2s² 2p² dengan 4 elektron valensi',
      '1s² 2s² 2p⁴ dengan 6 elektron valensi',
      '1s² 2s² 2p² dengan 2 elektron valensi',
      '1s² 2s¹ 2p³ dengan 3 elektron valensi',
    ],
    correctIndex: 0,
    explanation:
      'Dengan 6 elektron, pengisian subkulit atom karbon adalah 1s² 2s² 2p² (kulit K = 2, kulit L = 4). Elektron pada kulit terluar (2s² 2p²) berjumlah 4 elektron valensi.',
    recommendedSubchapter: 'Materi 1 — Konfigurasi Elektron & Elektron Valensi Karbon',
  },
  {
    id: 2,
    topic: 'Kekhasan Atom Karbon',
    subtopic: 'Kemampuan Membentuk 4 Ikatan Kovalen',
    question:
      'Mengapa atom karbon sangat khas dan mampu membentuk 4 ikatan kovalen yang kuat dengan atom lain maupun sesama atom karbon?',
    svgType: 'lewis-methane',
    options: [
      'Karena karbon memiliki jari-jari atom yang sangat besar dan mudah melepas 4 elektron membentuk ion C⁴⁺',
      'Karena karbon memiliki 4 elektron valensi dan jari-jari atom relatif kecil sehingga dapat berikatan kovalen stabil mencapai oktet',
      'Karena karbon memiliki 6 elektron valensi yang semuanya membentuk ikatan ionik',
      'Karena karbon hanya dapat membentuk ikatan rangkap dengan atom hidrogen',
    ],
    correctIndex: 1,
    explanation:
      'Atom karbon berada pada periode 2 golongan IVA sehingga kulit terluarnya dekat dengan inti (jari-jari kecil) dan memiliki 4 elektron valensi yang dipakai bersama membentuk 4 ikatan kovalen kuat.',
    recommendedSubchapter: 'Materi 1 — Kekhasan Atom Karbon & Ikatan Kovalen',
  },
  {
    id: 3,
    topic: 'Kekhasan Atom Karbon',
    subtopic: 'Rantai Karbon (Katenasi)',
    question:
      'Kemampuan atom karbon berikatan dengan sesama atom karbon membentuk rantai lurus, bercabang, hingga rantai tertutup (cincin) disebut ...',
    options: [
      'Polimerisasi',
      'Katenasi',
      'Hibridisasi',
      'Elektrolisis',
    ],
    correctIndex: 1,
    explanation:
      'Katenasi adalah kemampuan atom karbon untuk saling berikatan kovalen dengan atom karbon lainnya sehingga menghasilkan variasi kerangka rantai lurus, bercabang, dan siklik.',
    recommendedSubchapter: 'Materi 1 — Pembentukan Rantai Karbon (Katenasi)',
  },
  {
    id: 4,
    topic: 'Kekhasan Atom Karbon',
    subtopic: 'Jenis Ikatan Karbon',
    question:
      'Pernyataan yang benar mengenai perbedaan ikatan tunggal, ikatan rangkap dua, dan ikatan rangkap tiga antar atom karbon adalah ...',
    options: [
      'Ikatan tunggal menggunakan 2 pasang elektron, sedangkan rangkap dua menggunakan 1 pasang elektron',
      'Ikatan tunggal (C–C) terbentuk dari pemakaian bersama 1 pasang elektron, rangkap dua (C=C) 2 pasang elektron, dan rangkap tiga (C≡C) 3 pasang elektron',
      'Hanya ikatan rangkap tiga yang termasuk ikatan kovalen, sedangkan ikatan tunggal termasuk ikatan ion',
      'Atom karbon pada senyawa berikatan rangkap dua memiliki total 5 tangan ikatan kovalen',
    ],
    correctIndex: 1,
    explanation:
      'Jumlah garis ikatan menunjukkan banyaknya pasangan elektron yang dipakai bersama: tunggal = 1 pasang (2 elektron), rangkap dua = 2 pasang (4 elektron), dan rangkap tiga = 3 pasang (6 elektron), sementara total ikatan tiap atom C tetap 4.',
    recommendedSubchapter: 'Materi 1 — Ikatan Tunggal, Rangkap Dua, dan Rangkap Tiga',
  },
  {
    id: 5,
    topic: 'Kekhasan Atom Karbon',
    subtopic: 'Posisi Atom C Primer, Sekunder, Tersier, Kuartener',
    question:
      'Perhatikan struktur rantai karbon berikut! Pada struktur 2,2,4-trimetilpentana di bawah ini, berapakah jumlah atom karbon primer (1°), sekunder (2°), tersier (3°), dan kuartener (4°) secara berturut-turut?',
    svgType: 'carbon-types',
    options: [
      '5 primer, 1 sekunder, 1 tersier, 1 kuartener',
      '4 primer, 2 sekunder, 1 tersier, 1 kuartener',
      '5 primer, 2 sekunder, 0 tersier, 1 kuartener',
      '3 primer, 2 sekunder, 2 tersier, 1 kuartener',
    ],
    correctIndex: 0,
    explanation:
      'Pada 2,2,4-trimetilpentana (C₈H₁₈): kelima gugus –CH₃ ujung masing-masing mengikat 1 C lain (5 C primer); atom C3 (–CH₂–) mengikat 2 C lain (1 C sekunder); atom C4 (–CH–) mengikat 3 C lain (1 C tersier); dan atom C2 yang diapit empat atom C lain adalah 1 C kuartener.',
    recommendedSubchapter: 'Materi 1 — Kedudukan Atom Karbon (1°, 2°, 3°, 4°)',
  },
  {
    id: 6,
    topic: 'Senyawa Alkana',
    subtopic: 'Rumus Umum Senyawa Alkana',
    question:
      'Suatu senyawa hidrokarbon alifatik jenuh (alkana) memiliki 7 atom karbon di dalam molekulnya. Rumus molekul dan nama senyawa tersebut adalah ...',
    options: [
      'C₇H₁₄ — Heptana',
      'C₇H₁₆ — Heptana',
      'C₇H₁₆ — Heksana',
      'C₇H₁₂ — Heptana',
    ],
    correctIndex: 1,
    explanation:
      'Berdasarkan rumus umum alkana CₙH₂ₙ₊₂, untuk n = 7 jumlah atom H = 2(7) + 2 = 16 sehingga rumusnya C₇H₁₆ dan diberi nama heptana.',
    recommendedSubchapter: 'Materi 2 — Rumus Umum & Deret Homolog Alkana',
  },
  {
    id: 7,
    topic: 'Senyawa Alkana',
    subtopic: 'Deret Homolog Alkana',
    question:
      'Dalam deret homolog alkana (CH₄, C₂H₆, C₃H₈, C₄H₁₀, ...), selisih gugus antar dua anggota yang berurutan selalu tetap, yaitu sebesar ...',
    options: [
      '–CH–',
      '–CH₂–',
      '–CH₃',
      '–C₂H₄–',
    ],
    correctIndex: 1,
    explanation:
      'Setiap anggota berurutan pada deret homolog alkana selalu bertambah 1 atom C dan 2 atom H, yaitu gugus metilena (–CH₂–).',
    recommendedSubchapter: 'Materi 2 — Deret Homolog Alkana',
  },
  {
    id: 8,
    topic: 'Senyawa Alkana',
    subtopic: 'Isomer Rantai Alkana',
    question:
      'Perhatikan kedua gambar struktur berikut! Mengapa n-butana dan 2-metilpropana disebut sebagai pasangan isomer rantai?',
    svgType: 'alkane-isomer-c4h10',
    options: [
      'Keduanya memiliki rumus struktur identik tetapi berbeda jumlah elektron valensinya',
      'Keduanya memiliki rumus molekul sama (C₄H₁₀) tetapi susunan kerangka rantai karbonnya berbeda',
      'Keduanya memiliki rumus molekul berbeda namun titik didihnya selalu sama persis',
      'Salah satu memiliki ikatan rangkap dua sedangkan yang lain berikatan tunggal',
    ],
    correctIndex: 1,
    explanation:
      'Isomer rantai terjadi pada senyawa dengan rumus molekul sama (keduanya C₄H₁₀), tetapi penataan kerangka karbonnya berbeda (lurus vs bercabang) sehingga memiliki sifat fisika berbeda.',
    recommendedSubchapter: 'Materi 2 — Isomer Rantai Alkana',
  },
  {
    id: 9,
    topic: 'Senyawa Alkana',
    subtopic: 'Tata Nama IUPAC Alkana Bercabang',
    question:
      'Perhatikan gambar struktur senyawa alkana bercabang berikut ini! Nama IUPAC yang tepat untuk senyawa tersebut adalah ...',
    svgType: 'alkane-2-2-3-trimetilpentana',
    options: [
      '3,4,4-trimetilpentana',
      '2,2,3-trimetilpentana',
      '2,3-dimetil-2-etilbutana',
      '2,2-dimetilheksana',
    ],
    correctIndex: 1,
    explanation:
      'Rantai karbon terpanjang terdiri dari 5 atom C (pentana). Penomoran dari kiri memberikan posisi cabang terkecil (2,2,3) dibandingkan dari kanan (3,4,4). Ketiga cabang berupa metil sehingga namanya 2,2,3-trimetilpentana.',
    recommendedSubchapter: 'Materi 2 — Tata Nama Alkana Berdasarkan IUPAC',
  },
  {
    id: 10,
    topic: 'Senyawa Alkana',
    subtopic: 'Sifat Fisika dan Kimia Alkana',
    question:
      'Manakah pernyataan yang paling tepat mengenai sifat fisika dan sifat kimia senyawa alkana?',
    options: [
      'Alkana mudah larut dalam air karena bersifat polar dan titik didihnya menurun seiring bertambahnya massa molekul',
      'Pada isomer alkana, semakin banyak cabang membuat titik didih meningkat tajam',
      'Alkana bersifat nonpolar sehingga sukar larut dalam air, titik didih meningkat dengan bertambahnya panjang rantai C, dan mudah mengalami reaksi pembakaran serta substitusi',
      'Semua senyawa alkana C₁ sampai C₁₀ berwujud gas pada suhu ruangan (25 °C)',
    ],
    correctIndex: 2,
    explanation:
      'Alkana bersifat nonpolar (tidak larut dalam air), gaya London meningkat seiring bertambahnya jumlah atom C (titik didih naik; C₁–C₄ gas, C₅–C₁₇ cair), serta dapat mengalami reaksi pembakaran dan substitusi dengan halogen.',
    recommendedSubchapter: 'Materi 2 — Sifat Fisika, Sifat Kimia & Kegunaan Alkana',
  },
];

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'penjelajah-awal',
    title: 'Penjelajah Awal',
    description: 'Menyelesaikan Panduan atau Tujuan Pembelajaran.',
    color: 'cyan',
  },
  {
    id: 'ahli-karbon',
    title: 'Ahli Atom Karbon',
    description: 'Menuntaskan Materi 1: Kekhasan Atom Karbon.',
    color: 'indigo',
  },
  {
    id: 'master-alkana',
    title: 'Master Tata Nama Alkana',
    description: 'Menuntaskan Materi 2: Senyawa Alkana & IUPAC.',
    color: 'emerald',
  },
  {
    id: 'pengamat-3d',
    title: 'Pengamat Molekul 3D',
    description: 'Mengeksplorasi seluruh 4 molekul di Virtual Molecule Lab.',
    color: 'cyan',
  },
  {
    id: 'juara-gim',
    title: 'Juara Gim Laboratorium',
    description: 'Menyelesaikan ketiga gim interaktif hidrokarbon.',
    color: 'amber',
  },
  {
    id: 'evaluator-unggul',
    title: 'Evaluator Unggul',
    description: 'Meraih nilai ≥ 80 pada Latihan Soal Hidrokarbon.',
    color: 'emerald',
  },
];

export interface ReferenceItem {
  id: number;
  category: 'Buku Teks Resmi' | 'Standar Internasional' | 'Sumber Daring Kimia';
  title: string;
  authorOrOrg: string;
  year: string;
  details: string;
  url: string;
  isLocalAsset?: boolean;
}

export const REFERENCES_LIST: ReferenceItem[] = [
  {
    id: 1,
    category: 'Buku Teks Resmi',
    title: 'Kimia untuk SMA/MA Kelas XI (Bab IV: Hidrokarbon)',
    authorOrOrg: 'Munasprianto Ramli, Nanda Saridewi, Tiktik Mustika Budhi, Aang Suhendar — Kemendikbudristek',
    year: '2022',
    details:
      'Buku Siswa Kurikulum Merdeka resmi (ISBN 978-602-427-923-3). Membahas kekhasan atom karbon, klasifikasi hidrokarbon, deret homolog alkana, gugus alkil, aturan tata nama IUPAC, isomer struktur, serta sifat fisika dan kimia alkana.',
    url: '/assets/aistudio/Kimia-BS-KLS-XI_a1b62b12.pdf',
    isLocalAsset: true,
  },
  {
    id: 2,
    category: 'Buku Teks Resmi',
    title: 'Sistem Informasi Perbukuan Indonesia (SIBI) — Kemendikbudristek',
    authorOrOrg: 'Pusat Perbukuan, Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi',
    year: '2022',
    details:
      'Portal resmi penyedia buku teks elektronik Kurikulum Merdeka mata pelajaran Kimia SMA/MA Kelas XI.',
    url: 'https://buku.kemdikbud.go.id',
  },
  {
    id: 3,
    category: 'Standar Internasional',
    title: 'IUPAC Nomenclature of Organic Chemistry (Blue Book)',
    authorOrOrg: 'International Union of Pure and Applied Chemistry (IUPAC)',
    year: '2013',
    details:
      'Panduan internasional resmi mengenai penamaan sistematis senyawa organik termasuk rantai alkana, gugus alkil, penomoran cabang, dan penulisan awalan pengganda.',
    url: 'https://iupac.qmul.ac.uk/BlueBook/',
  },
  {
    id: 4,
    category: 'Sumber Daring Kimia',
    title: 'LibreTexts Chemistry — Alkanes and Alkane Isomers',
    authorOrOrg: 'LibreTexts Organic Chemistry (UC Davis)',
    year: '2024',
    details:
      'Referensi terbuka kimia organik mengenai struktur tetrahedral karbon, sifat fisik deret homolog alkana, dan isomerisme struktur hidrokarbon.',
    url: 'https://chem.libretexts.org/Bookshelves/Organic_Chemistry',
  },
  {
    id: 5,
    category: 'Sumber Daring Kimia',
    title: 'PubChem — Open Chemistry Database',
    authorOrOrg: 'National Center for Biotechnology Information (NCBI)',
    year: '2024',
    details:
      'Basis data struktur 3D molekul kimia terverifikasi untuk penelusuran data metana, etana, propana, dan butana.',
    url: 'https://pubchem.ncbi.nlm.nih.gov/',
  },
];
