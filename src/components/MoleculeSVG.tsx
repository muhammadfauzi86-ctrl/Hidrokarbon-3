import React from 'react';

export type DiagramType =
  | 'bohr-carbon'
  | 'valence-orbital'
  | 'lewis-methane'
  | 'methane-model'
  | 'carbon-chains'
  | 'bond-orders'
  | 'carbon-types'
  | 'alkane-propana'
  | 'alkane-2-metilbutana'
  | 'alkane-2-2-3-trimetilpentana'
  | 'alkane-4-etil-2-3-dimetilheksana'
  | 'alkane-isomer-c4h10'
  | 'alkane-2-2-dimetilpropana';

interface MoleculeSVGProps {
  type: DiagramType;
  hideLabels?: boolean;
  className?: string;
}

export const MoleculeSVG: React.FC<MoleculeSVGProps> = ({
  type,
  hideLabels = false,
  className = '',
}) => {
  switch (type) {
    case 'bohr-carbon':
      return (
        <svg
          viewBox="0 0 360 250"
          className={`w-full h-auto ${className}`}
          role="img"
          aria-label="Diagram Model Atom Bohr Karbon (Z = 6)"
        >
          <rect
            x="4"
            y="4"
            width="352"
            height="242"
            rx="16"
            className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          {/* Shells */}
          <circle
            cx="135"
            cy="125"
            r="46"
            fill="none"
            className="stroke-sky-500/70 dark:stroke-sky-400/70"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />
          <circle
            cx="135"
            cy="125"
            r="84"
            fill="none"
            className="stroke-teal-500 dark:stroke-teal-400"
            strokeWidth="2.2"
          />
          {/* Nucleus */}
          <circle cx="135" cy="125" r="22" className="fill-slate-800 dark:fill-slate-700" />
          <text
            x="135"
            y="122"
            textAnchor="middle"
            className="fill-white text-[10px] font-bold font-mono"
          >
            6p⁺
          </text>
          <text
            x="135"
            y="135"
            textAnchor="middle"
            className="fill-cyan-300 text-[10px] font-bold font-mono"
          >
            6n⁰
          </text>

          {/* Inner K shell (2 electrons) */}
          <circle cx="135" cy="79" r="5.5" className="fill-sky-500" />
          <circle cx="135" cy="171" r="5.5" className="fill-sky-500" />

          {/* Outer L shell (4 valence electrons) */}
          <circle cx="135" cy="41" r="6.5" className="fill-teal-500 stroke-white dark:stroke-slate-900" strokeWidth="1.5" />
          <circle cx="219" cy="125" r="6.5" className="fill-teal-500 stroke-white dark:stroke-slate-900" strokeWidth="1.5" />
          <circle cx="135" cy="209" r="6.5" className="fill-teal-500 stroke-white dark:stroke-slate-900" strokeWidth="1.5" />
          <circle cx="51" cy="125" r="6.5" className="fill-teal-500 stroke-white dark:stroke-slate-900" strokeWidth="1.5" />

          {/* Legend */}
          <text x="242" y="54" className="fill-slate-800 dark:fill-slate-100 text-[13px] font-bold font-display">
            Atom Karbon (₆C)
          </text>
          <text x="242" y="76" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-mono">
            Kulit K (n=1): 2 e⁻
          </text>
          <text x="242" y="96" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-bold font-mono">
            Kulit L (n=2): 4 e⁻
          </text>
          <rect x="242" y="114" width="10" height="10" rx="5" className="fill-teal-500" />
          <text x="258" y="123" className="fill-slate-700 dark:fill-slate-300 text-[11px]">
            4 Elektron Valensi
          </text>
          <rect x="242" y="136" width="10" height="10" rx="5" className="fill-sky-500" />
          <text x="258" y="145" className="fill-slate-700 dark:fill-slate-300 text-[11px]">
            2 Elektron Inti
          </text>
          <text x="242" y="176" className="fill-slate-500 dark:fill-slate-400 text-[10.5px]">
            Konfigurasi:
          </text>
          <text x="242" y="194" className="fill-slate-900 dark:fill-white text-[12px] font-bold font-mono">
            1s² 2s² 2p²
          </text>
        </svg>
      );

    case 'valence-orbital':
      return (
        <svg
          viewBox="0 0 420 210"
          className={`w-full h-auto ${className}`}
          role="img"
          aria-label="Diagram Orbital Elektron Valensi Atom Karbon"
        >
          <rect
            x="4"
            y="4"
            width="412"
            height="202"
            rx="16"
            className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <text x="24" y="34" className="fill-slate-800 dark:fill-slate-100 text-[13px] font-bold">
            Keadaan Dasar (1s² 2s² 2p²)
          </text>
          {/* 1s box */}
          <rect x="24" y="48" width="36" height="32" rx="6" className="fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
          <text x="42" y="69" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[14px] font-bold">↑↓</text>
          <text x="42" y="96" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono">1s²</text>

          {/* 2s box */}
          <rect x="78" y="48" width="36" height="32" rx="6" className="fill-teal-50 stroke-teal-500 dark:fill-teal-950/50 dark:stroke-teal-400" strokeWidth="1.5" />
          <text x="96" y="69" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[14px] font-bold">↑↓</text>
          <text x="96" y="96" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-mono font-bold">2s²</text>

          {/* 2p boxes */}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={132 + i * 38}
                y="48"
                width="36"
                height="32"
                rx="6"
                className="fill-teal-50 stroke-teal-500 dark:fill-teal-950/50 dark:stroke-teal-400"
                strokeWidth="1.5"
              />
              {i < 2 && (
                <text
                  x={150 + i * 38}
                  y="69"
                  textAnchor="middle"
                  className="fill-teal-700 dark:fill-teal-300 text-[14px] font-bold"
                >
                  ↑
                </text>
              )}
            </g>
          ))}
          <text x="188" y="96" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-mono font-bold">
            2p²
          </text>

          {/* Arrow to excited state */}
          <text x="275" y="67" className="fill-slate-600 dark:fill-slate-300 text-[11.5px] font-semibold">
            4 e⁻ valensi (2s + 2p)
          </text>

          {/* Excited / Covalent bonding state */}
          <text x="24" y="130" className="fill-slate-800 dark:fill-slate-100 text-[13px] font-bold">
            Siap Berikatan Kovalen (4 Elektron Tidak Berpasangan)
          </text>
          <rect x="24" y="142" width="36" height="32" rx="6" className="fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
          <text x="42" y="163" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[14px] font-bold">↑↓</text>
          <text x="42" y="190" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono">1s²</text>

          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x={78 + i * 44}
                y="142"
                width="38"
                height="32"
                rx="6"
                className="fill-cyan-50 stroke-cyan-600 dark:fill-cyan-950/60 dark:stroke-cyan-400"
                strokeWidth="1.8"
              />
              <text
                x={97 + i * 44}
                y="163"
                textAnchor="middle"
                className="fill-cyan-700 dark:fill-cyan-300 text-[14px] font-bold"
              >
                ↑
              </text>
            </g>
          ))}
          <text x="260" y="162" className="fill-cyan-700 dark:fill-cyan-300 text-[12px] font-bold">
            → 4 Ikatan Kovalen (Oktet)
          </text>
        </svg>
      );

    case 'lewis-methane':
      return (
        <svg
          viewBox="0 0 380 230"
          className={`w-full h-auto ${className}`}
          role="img"
          aria-label="Struktur Lewis Molekul Metana CH4"
        >
          <rect
            x="4"
            y="4"
            width="372"
            height="222"
            rx="16"
            className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          {/* Lewis dots structure on left */}
          <text x="105" y="30" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[12px] font-bold">
            Struktur Lewis CH₄
          </text>
          <text x="105" y="124" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[22px] font-bold font-mono">
            C
          </text>
          <text x="105" y="58" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[18px] font-bold font-mono">
            H
          </text>
          <text x="105" y="190" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[18px] font-bold font-mono">
            H
          </text>
          <text x="38" y="124" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[18px] font-bold font-mono">
            H
          </text>
          <text x="172" y="124" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[18px] font-bold font-mono">
            H
          </text>

          {/* Electron pairs (Carbon dot teal, Hydrogen cross/dot sky) */}
          {/* Top */}
          <circle cx="99" cy="79" r="3.5" className="fill-teal-500" />
          <circle cx="111" cy="79" r="3.5" className="fill-sky-500" />
          {/* Bottom */}
          <circle cx="99" cy="153" r="3.5" className="fill-teal-500" />
          <circle cx="111" cy="153" r="3.5" className="fill-sky-500" />
          {/* Left */}
          <circle cx="71" cy="111" r="3.5" className="fill-sky-500" />
          <circle cx="71" cy="123" r="3.5" className="fill-teal-500" />
          {/* Right */}
          <circle cx="139" cy="111" r="3.5" className="fill-teal-500" />
          <circle cx="139" cy="123" r="3.5" className="fill-sky-500" />

          {/* Divider arrow */}
          <path d="M204 116 L232 116" className="stroke-slate-400" strokeWidth="2" />
          <polygon points="232,111 242,116 232,121" className="fill-slate-400" />

          {/* Structural formula on right */}
          <text x="305" y="30" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[12px] font-bold">
            Rumus Bangun (4 Ikatan)
          </text>
          <line x1="305" y1="68" x2="305" y2="96" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
          <line x1="305" y1="138" x2="305" y2="166" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
          <line x1="258" y1="117" x2="287" y2="117" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
          <line x1="323" y1="117" x2="352" y2="117" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />

          <text x="305" y="124" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[22px] font-bold font-mono">
            C
          </text>
          <text x="305" y="58" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[18px] font-bold font-mono">
            H
          </text>
          <text x="305" y="188" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[18px] font-bold font-mono">
            H
          </text>
          <text x="246" y="124" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[18px] font-bold font-mono">
            H
          </text>
          <text x="362" y="124" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[18px] font-bold font-mono">
            H
          </text>
        </svg>
      );

    case 'methane-model':
      return (
        <svg
          viewBox="0 0 340 220"
          className={`w-full h-auto ${className}`}
          role="img"
          aria-label="Model Molekul Tetrahedral Metana"
        >
          <rect
            x="4"
            y="4"
            width="332"
            height="212"
            rx="16"
            className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          {/* Bonds */}
          <line x1="150" y1="114" x2="150" y2="42" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="5" strokeLinecap="round" />
          <line x1="150" y1="114" x2="78" y2="152" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="5" strokeLinecap="round" />
          <line x1="150" y1="114" x2="215" y2="162" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="7" strokeLinecap="round" />
          <line
            x1="150"
            y1="114"
            x2="212"
            y2="82"
            className="stroke-slate-400 dark:stroke-slate-500"
            strokeWidth="3.5"
            strokeDasharray="4 4"
          />

          {/* Angle arc */}
          <path
            d="M150 76 A38 38 0 0 0 116 132"
            fill="none"
            className="stroke-cyan-600 dark:stroke-cyan-400"
            strokeWidth="1.8"
          />
          <text x="90" y="96" className="fill-cyan-700 dark:fill-cyan-300 text-[11px] font-bold font-mono">
            109,5°
          </text>

          {/* Atoms */}
          <circle cx="212" cy="82" r="13" className="fill-white stroke-slate-400" strokeWidth="2" />
          <text x="212" y="86" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">H</text>

          <circle cx="150" cy="114" r="24" className="fill-slate-800 stroke-slate-600 dark:fill-slate-700" strokeWidth="2" />
          <text x="150" y="120" textAnchor="middle" className="fill-white text-[16px] font-bold font-mono">C</text>

          <circle cx="150" cy="42" r="15" className="fill-white stroke-slate-400" strokeWidth="2" />
          <text x="150" y="47" textAnchor="middle" className="fill-slate-800 text-[12px] font-bold">H</text>

          <circle cx="78" cy="152" r="15" className="fill-white stroke-slate-400" strokeWidth="2" />
          <text x="78" y="157" textAnchor="middle" className="fill-slate-800 text-[12px] font-bold">H</text>

          <circle cx="215" cy="162" r="16" className="fill-white stroke-slate-500" strokeWidth="2" />
          <text x="215" y="167" textAnchor="middle" className="fill-slate-800 text-[12px] font-bold">H</text>

          <text x="252" y="55" className="fill-slate-800 dark:fill-slate-100 text-[12.5px] font-bold">
            Tetrahedral
          </text>
          <text x="252" y="75" className="fill-slate-600 dark:fill-slate-300 text-[11px]">
            Sudut: 109,5°
          </text>
          <text x="252" y="93" className="fill-slate-600 dark:fill-slate-300 text-[11px]">
            Rumus: CH₄
          </text>
        </svg>
      );

    case 'carbon-chains':
      return (
        <svg
          viewBox="0 0 540 200"
          className={`w-full h-auto ${className}`}
          role="img"
          aria-label="Contoh Rantai Karbon Lurus, Bercabang, dan Siklik"
        >
          <rect
            x="4"
            y="4"
            width="532"
            height="192"
            rx="16"
            className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          {/* Straight */}
          <text x="95" y="32" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[12.5px] font-bold">
            1. Rantai Lurus
          </text>
          <line x1="36" y1="95" x2="154" y2="95" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="3" />
          {[36, 75, 115, 154].map((x, idx) => (
            <g key={idx}>
              <circle cx={x} cy="95" r="13" className="fill-slate-800 dark:fill-slate-700" />
              <text x={x} y="99" textAnchor="middle" className="fill-white text-[11px] font-bold font-mono">C</text>
            </g>
          ))}
          <text x="95" y="160" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-mono">
            C–C–C–C (n-butana)
          </text>

          {/* Divider */}
          <line x1="184" y1="24" x2="184" y2="176" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.5" />

          {/* Branched */}
          <text x="275" y="32" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[12.5px] font-bold">
            2. Rantai Bercabang
          </text>
          <line x1="215" y1="82" x2="335" y2="82" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="3" />
          <line x1="275" y1="82" x2="275" y2="128" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="3" />
          {[215, 275, 335].map((x, idx) => (
            <g key={idx}>
              <circle cx={x} cy="82" r="13" className="fill-slate-800 dark:fill-slate-700" />
              <text x={x} y="86" textAnchor="middle" className="fill-white text-[11px] font-bold font-mono">C</text>
            </g>
          ))}
          <circle cx="275" cy="128" r="13" className="fill-teal-600" />
          <text x="275" y="132" textAnchor="middle" className="fill-white text-[11px] font-bold font-mono">C</text>
          <text x="275" y="164" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-mono">
            2-metilpropana
          </text>

          {/* Divider */}
          <line x1="366" y1="24" x2="366" y2="176" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.5" />

          {/* Cyclic */}
          <text x="452" y="32" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[12.5px] font-bold">
            3. Rantai Siklik (Tertutup)
          </text>
          <rect
            x="422"
            y="62"
            width="60"
            height="60"
            fill="none"
            className="stroke-slate-700 dark:stroke-slate-300"
            strokeWidth="3"
          />
          {[
            [422, 62],
            [482, 62],
            [482, 122],
            [422, 122],
          ].map(([x, y], idx) => (
            <g key={idx}>
              <circle cx={x} cy={y} r="12" className="fill-indigo-700" />
              <text x={x} y={y + 4} textAnchor="middle" className="fill-white text-[11px] font-bold font-mono">C</text>
            </g>
          ))}
          <text x="452" y="164" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-mono">
            Siklobutana (cincin)
          </text>
        </svg>
      );

    case 'bond-orders':
      return (
        <svg
          viewBox="0 0 540 165"
          className={`w-full h-auto ${className}`}
          role="img"
          aria-label="Jenis Ikatan Tunggal, Rangkap Dua, dan Rangkap Tiga"
        >
          <rect
            x="4"
            y="4"
            width="532"
            height="157"
            rx="16"
            className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          {/* Single */}
          <text x="95" y="32" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
            Ikatan Tunggal (Alkana)
          </text>
          <line x1="65" y1="80" x2="125" y2="80" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="3.5" />
          <circle cx="58" cy="80" r="14" className="fill-slate-800" />
          <circle cx="132" cy="80" r="14" className="fill-slate-800" />
          <text x="58" y="84" textAnchor="middle" className="fill-white text-[12px] font-bold font-mono">C</text>
          <text x="132" y="84" textAnchor="middle" className="fill-white text-[12px] font-bold font-mono">C</text>
          <text x="95" y="124" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px]">
            1 pasang e⁻ (C–C) · Jenuh
          </text>

          <line x1="184" y1="22" x2="184" y2="142" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.5" />

          {/* Double */}
          <text x="275" y="32" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
            Ikatan Rangkap Dua (Alkena)
          </text>
          <line x1="245" y1="75" x2="305" y2="75" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="3" />
          <line x1="245" y1="85" x2="305" y2="85" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="3" />
          <circle cx="238" cy="80" r="14" className="fill-slate-800" />
          <circle cx="312" cy="80" r="14" className="fill-slate-800" />
          <text x="238" y="84" textAnchor="middle" className="fill-white text-[12px] font-bold font-mono">C</text>
          <text x="312" y="84" textAnchor="middle" className="fill-white text-[12px] font-bold font-mono">C</text>
          <text x="275" y="124" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px]">
            2 pasang e⁻ (C=C) · Tak Jenuh
          </text>

          <line x1="366" y1="22" x2="366" y2="142" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.5" />

          {/* Triple */}
          <text x="452" y="32" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
            Ikatan Rangkap Tiga (Alkuna)
          </text>
          <line x1="422" y1="72" x2="482" y2="72" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.5" />
          <line x1="422" y1="80" x2="482" y2="80" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.5" />
          <line x1="422" y1="88" x2="482" y2="88" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.5" />
          <circle cx="415" cy="80" r="14" className="fill-slate-800" />
          <circle cx="489" cy="80" r="14" className="fill-slate-800" />
          <text x="415" y="84" textAnchor="middle" className="fill-white text-[12px] font-bold font-mono">C</text>
          <text x="489" y="84" textAnchor="middle" className="fill-white text-[12px] font-bold font-mono">C</text>
          <text x="452" y="124" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px]">
            3 pasang e⁻ (C≡C) · Tak Jenuh
          </text>
        </svg>
      );

    case 'carbon-types':
      // 2,2,4-trimetilpentana: CH3 - C(CH3)2 - CH2 - CH(CH3) - CH3
      return (
        <svg
          viewBox="0 0 520 230"
          className={`w-full h-auto ${className}`}
          role="img"
          aria-label="Struktur 2,2,4-trimetilpentana untuk identifikasi atom karbon primer, sekunder, tersier, dan kuartener"
        >
          <rect
            x="4"
            y="4"
            width="512"
            height="222"
            rx="16"
            className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          {/* Horizontal backbone bonds */}
          <line x1="78" y1="115" x2="442" y2="115" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="2.5" />
          {/* Vertical branch bonds at C2 (x=162) up & down, and C4 (x=352) down */}
          <line x1="162" y1="54" x2="162" y2="176" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="2.5" />
          <line x1="352" y1="115" x2="352" y2="176" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="2.5" />

          {/* Nodes */}
          {[
            { x: 64, y: 115, text: 'CH₃', tag: '1°', color: 'fill-sky-600' },
            { x: 162, y: 115, text: 'C', tag: '4°', color: 'fill-rose-600' },
            { x: 162, y: 46, text: 'CH₃', tag: '1°', color: 'fill-sky-600' },
            { x: 162, y: 184, text: 'CH₃', tag: '1°', color: 'fill-sky-600' },
            { x: 258, y: 115, text: 'CH₂', tag: '2°', color: 'fill-teal-600' },
            { x: 352, y: 115, text: 'CH', tag: '3°', color: 'fill-amber-600' },
            { x: 352, y: 184, text: 'CH₃', tag: '1°', color: 'fill-sky-600' },
            { x: 448, y: 115, text: 'CH₃', tag: '1°', color: 'fill-sky-600' },
          ].map((node, i) => (
            <g key={i}>
              <rect
                x={node.x - 24}
                y={node.y - 16}
                width="48"
                height="32"
                rx="8"
                className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600"
                strokeWidth="1.5"
              />
              <text
                x={node.x}
                y={node.y + 5}
                textAnchor="middle"
                className="fill-slate-900 dark:fill-slate-100 text-[13px] font-bold font-mono"
              >
                {node.text}
              </text>
              {!hideLabels && (
                <>
                  <circle cx={node.x + 22} cy={node.y - 14} r="10" className={node.color} />
                  <text
                    x={node.x + 22}
                    y={node.y - 10}
                    textAnchor="middle"
                    className="fill-white text-[9.5px] font-bold font-mono"
                  >
                    {node.tag}
                  </text>
                </>
              )}
            </g>
          ))}

          {!hideLabels && (
            <text x="260" y="216" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px]">
              1° = Primer (5) · 2° = Sekunder (1) · 3° = Tersier (1) · 4° = Kuartener (1)
            </text>
          )}
        </svg>
      );

    case 'alkane-propana':
      return (
        <svg viewBox="0 0 380 130" className={`w-full h-auto ${className}`} role="img" aria-label="Struktur Propana CH3-CH2-CH3">
          <rect x="4" y="4" width="372" height="122" rx="14" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
          <line x1="90" y1="66" x2="290" y2="66" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="2.5" />
          {[
            { x: 85, label: 'CH₃' },
            { x: 190, label: 'CH₂' },
            { x: 295, label: 'CH₃' },
          ].map((item, idx) => (
            <g key={idx}>
              <rect x={item.x - 28} y="48" width="56" height="36" rx="8" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
              <text x={item.x} y="71" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[14px] font-bold font-mono">{item.label}</text>
            </g>
          ))}
        </svg>
      );

    case 'alkane-isomer-c4h10':
      return (
        <svg viewBox="0 0 540 190" className={`w-full h-auto ${className}`} role="img" aria-label="Isomer C4H10: n-Butana dan 2-Metilpropana">
          <rect x="4" y="4" width="532" height="182" rx="16" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
          {/* Left: n-Butana */}
          <text x="142" y="30" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[12px] font-bold">
            Struktur A (Lurus)
          </text>
          <line x1="48" y1="90" x2="236" y2="90" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="2.5" />
          {[
            { x: 46, t: 'CH₃' },
            { x: 110, t: 'CH₂' },
            { x: 174, t: 'CH₂' },
            { x: 238, t: 'CH₃' },
          ].map((n, i) => (
            <g key={i}>
              <rect x={n.x - 23} y="74" width="46" height="32" rx="7" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
              <text x={n.x} y="95" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-bold font-mono">{n.t}</text>
            </g>
          ))}
          {!hideLabels && (
            <text x="142" y="156" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px]">
              n-Butana (titik didih -0,5 °C)
            </text>
          )}

          <line x1="286" y1="22" x2="286" y2="168" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.5" />

          {/* Right: 2-metilpropana */}
          <text x="410" y="30" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[12px] font-bold">
            Struktur B (Bercabang)
          </text>
          <line x1="340" y1="74" x2="480" y2="74" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="2.5" />
          <line x1="410" y1="74" x2="410" y2="128" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2.5" />
          {[
            { x: 340, y: 74, t: 'CH₃' },
            { x: 410, y: 74, t: 'CH' },
            { x: 480, y: 74, t: 'CH₃' },
            { x: 410, y: 132, t: 'CH₃' },
          ].map((n, i) => (
            <g key={i}>
              <rect x={n.x - 23} y={n.y - 16} width="46" height="32" rx="7" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
              <text x={n.x} y={n.y + 5} textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-bold font-mono">{n.t}</text>
            </g>
          ))}
          {!hideLabels && (
            <text x="410" y="168" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px]">
              2-Metilpropana (titik didih -11,7 °C)
            </text>
          )}
        </svg>
      );

    case 'alkane-2-metilbutana':
      return (
        <svg viewBox="0 0 420 170" className={`w-full h-auto ${className}`} role="img" aria-label="Struktur 2-Metilbutana">
          <rect x="4" y="4" width="412" height="162" rx="14" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
          <line x1="65" y1="58" x2="355" y2="58" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="2.5" />
          <line x1="160" y1="58" x2="160" y2="122" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2.5" />
          {[
            { x: 65, y: 58, t: 'CH₃' },
            { x: 160, y: 58, t: 'CH' },
            { x: 258, y: 58, t: 'CH₂' },
            { x: 355, y: 58, t: 'CH₃' },
            { x: 160, y: 124, t: 'CH₃' },
          ].map((n, i) => (
            <g key={i}>
              <rect x={n.x - 25} y={n.y - 16} width="50" height="32" rx="8" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
              <text x={n.x} y={n.y + 5} textAnchor="middle" className="fill-slate-900 dark:fill-white text-[13px] font-bold font-mono">{n.t}</text>
            </g>
          ))}
        </svg>
      );

    case 'alkane-2-2-dimetilpropana':
      return (
        <svg viewBox="0 0 360 190" className={`w-full h-auto ${className}`} role="img" aria-label="Struktur 2,2-Dimetilpropana">
          <rect x="4" y="4" width="352" height="182" rx="14" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
          <line x1="80" y1="95" x2="280" y2="95" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="2.5" />
          <line x1="180" y1="36" x2="180" y2="154" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2.5" />
          {[
            { x: 80, y: 95, t: 'CH₃' },
            { x: 180, y: 95, t: 'C' },
            { x: 280, y: 95, t: 'CH₃' },
            { x: 180, y: 36, t: 'CH₃' },
            { x: 180, y: 154, t: 'CH₃' },
          ].map((n, i) => (
            <g key={i}>
              <rect x={n.x - 24} y={n.y - 15} width="48" height="30" rx="8" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
              <text x={n.x} y={n.y + 5} textAnchor="middle" className="fill-slate-900 dark:fill-white text-[13px] font-bold font-mono">{n.t}</text>
            </g>
          ))}
        </svg>
      );

    case 'alkane-2-2-3-trimetilpentana':
      return (
        <svg viewBox="0 0 500 205" className={`w-full h-auto ${className}`} role="img" aria-label="Struktur 2,2,3-trimetilpentana">
          <rect x="4" y="4" width="492" height="197" rx="16" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
          <line x1="60" y1="104" x2="440" y2="104" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="2.5" />
          <line x1="155" y1="42" x2="155" y2="166" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2.5" />
          <line x1="250" y1="104" x2="250" y2="166" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2.5" />
          {[
            { x: 60, y: 104, t: 'CH₃' },
            { x: 155, y: 104, t: 'C' },
            { x: 155, y: 40, t: 'CH₃' },
            { x: 155, y: 168, t: 'CH₃' },
            { x: 250, y: 104, t: 'CH' },
            { x: 250, y: 168, t: 'CH₃' },
            { x: 345, y: 104, t: 'CH₂' },
            { x: 440, y: 104, t: 'CH₃' },
          ].map((n, i) => (
            <g key={i}>
              <rect x={n.x - 24} y={n.y - 16} width="48" height="32" rx="8" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
              <text x={n.x} y={n.y + 5} textAnchor="middle" className="fill-slate-900 dark:fill-white text-[13px] font-bold font-mono">{n.t}</text>
            </g>
          ))}
        </svg>
      );

    case 'alkane-4-etil-2-3-dimetilheksana':
      return (
        <svg viewBox="0 0 560 205" className={`w-full h-auto ${className}`} role="img" aria-label="Struktur 4-etil-2,3-dimetilheksana">
          <rect x="4" y="4" width="552" height="197" rx="16" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
          <line x1="55" y1="74" x2="505" y2="74" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="2.5" />
          {/* C2 methyl down */}
          <line x1="145" y1="74" x2="145" y2="146" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2.5" />
          {/* C3 methyl down */}
          <line x1="235" y1="74" x2="235" y2="146" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2.5" />
          {/* C4 ethyl down */}
          <line x1="325" y1="74" x2="325" y2="146" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.5" />
          {[
            { x: 55, y: 74, t: 'CH₃', num: '1' },
            { x: 145, y: 74, t: 'CH', num: '2' },
            { x: 145, y: 150, t: 'CH₃' },
            { x: 235, y: 74, t: 'CH', num: '3' },
            { x: 235, y: 150, t: 'CH₃' },
            { x: 325, y: 74, t: 'CH', num: '4' },
            { x: 325, y: 150, t: 'C₂H₅' },
            { x: 415, y: 74, t: 'CH₂', num: '5' },
            { x: 505, y: 74, t: 'CH₃', num: '6' },
          ].map((n, i) => (
            <g key={i}>
              <rect x={n.x - 24} y={n.y - 16} width="48" height="32" rx="8" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
              <text x={n.x} y={n.y + 5} textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12.5px] font-bold font-mono">{n.t}</text>
              {n.num && (
                <text x={n.x} y={n.y - 24} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10.5px] font-bold font-mono">
                  {n.num}
                </text>
              )}
            </g>
          ))}
        </svg>
      );
  }
};
