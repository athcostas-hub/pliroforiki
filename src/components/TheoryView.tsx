import React from 'react';
import { Check, X } from 'lucide-react';
import type { UnitContent, UnitId } from '../types/aepp';
import { GlossaCodeViewer } from './GlossaCodeViewer';

interface TheoryViewProps {
  unit: UnitContent;
}

const SVG_CLASS = 'w-full max-w-[440px] h-auto block mx-auto';

const SchematicFlowchart: React.FC<{ unitId: UnitId }> = ({ unitId }) => {
  if (unitId === 'basics') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματική αναπαράσταση δομής προγράμματος ΓΛΩΣΣΑΣ και θέσεων μνήμης"
      >
        <text x="180" y="18" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11.5px] font-semibold">
          Τμήματα Προγράμματος ΓΛΩΣΣΑΣ
        </text>
        <rect x="12" y="28" width="336" height="32" rx="7" className="fill-sky-50 dark:fill-sky-950/50 stroke-sky-500 stroke-[1.6]" />
        <text x="180" y="44" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-mono font-bold">
          1. ΠΡΟΓΡΑΜΜΑ + ΣΤΑΘΕΡΕΣ + ΜΕΤΑΒΛΗΤΕΣ
        </text>

        <rect x="12" y="68" width="336" height="36" rx="7" className="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500 stroke-[1.6]" />
        <text x="180" y="86" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-mono font-bold">
          2. ΑΡΧΗ ... εντολές ... ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ
        </text>

        <text x="180" y="124" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11.5px] font-semibold">
          4 Τύποι Μεταβλητών (Κουτιά Μνήμης)
        </text>
        {[
          { lbl: 'ΑΚΕΡΑΙΕΣ', val: '42', x: 12 },
          { lbl: 'ΠΡΑΓΜ.', val: '3.14', x: 98 },
          { lbl: 'ΧΑΡΑΚΤ.', val: "'ΑΒ'", x: 184 },
          { lbl: 'ΛΟΓΙΚΕΣ', val: 'ΑΛΗΘΗΣ', x: 270 },
        ].map((cell) => (
          <g key={cell.lbl}>
            <rect
              x={cell.x}
              y="134"
              width="78"
              height="50"
              rx="7"
              className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.6]"
            />
            <text x={cell.x + 39} y="153" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-mono font-bold">
              {cell.val}
            </text>
            <text x={cell.x + 39} y="172" textAnchor="middle" dominantBaseline="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-semibold">
              {cell.lbl}
            </text>
          </g>
        ))}

        <rect x="12" y="196" width="336" height="48" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="180" y="213" textAnchor="middle" dominantBaseline="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-mono font-semibold">
          8 Συναρτήσεις: Α_Μ, Τ_Ρ, Α_Τ, ΗΜ, ΣΥΝ, ΕΦ, ΛΟΓ, Ε
        </text>
        <text x="180" y="231" textAnchor="middle" dominantBaseline="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-medium">
          Δεκαδική τελεία (.) · Συμβολοσειρές ('...') · Σχόλια (!)
        </text>
      </svg>
    );
  }

  if (unitId === 'sequence') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής δομής ακολουθίας"
      >
        <defs>
          <marker id="th-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="180" y1="68" x2="180" y2="102" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow)" />
        <line x1="180" y1="152" x2="180" y2="186" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow)" />

        <polygon points="82,20 290,20 278,68 70,68" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="180" y="44" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">
          ΔΙΑΒΑΣΕ (Είσοδος)
        </text>

        <rect x="66" y="104" width="228" height="48" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="180" y="128" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">
          Επεξεργασία (←)
        </text>

        <polygon points="82,188 290,188 278,236 70,236" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="180" y="212" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">
          ΓΡΑΨΕ (Έξοδος)
        </text>
      </svg>
    );
  }

  if (unitId === 'simple-if') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής απλής δομής επιλογής"
      >
        <defs>
          <marker id="th-arrow-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="156" y1="8" x2="156" y2="34" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-s)" />
        <polyline points="220,76 276,76 276,124" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-s)" />
        <polyline points="276,174 276,214 156,214 156,242" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-s)" />
        <polyline points="92,76 46,76 46,214 156,214" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        <text x="252" y="64" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
          ✓ Αληθής
        </text>
        <text x="68" y="64" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">
          ✕ Ψευδής
        </text>

        <polygon points="156,36 220,76 156,116 92,76" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="156" y="76" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
          συνθήκη
        </text>

        <rect x="212" y="126" width="128" height="48" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="276" y="150" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
          εντολές
        </text>
      </svg>
    );
  }

  if (unitId === 'compound-if') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής σύνθετης δομής επιλογής"
      >
        <defs>
          <marker id="th-arrow-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="180" y1="8" x2="180" y2="34" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-c)" />
        <polyline points="244,76 286,76 286,124" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-c)" />
        <polyline points="286,174 286,214 180,214 180,242" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-c)" />
        <polyline points="116,76 74,76 74,124" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-c)" />
        <polyline points="74,174 74,214 180,214" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        <text x="272" y="64" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
          ✓ Αληθής
        </text>
        <text x="88" y="64" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">
          ✕ Ψευδής
        </text>

        <polygon points="180,36 244,76 180,116 116,76" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="180" y="76" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
          συνθήκη
        </text>

        <rect x="224" y="126" width="124" height="48" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="286" y="150" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
          εντολές_Αληθής
        </text>

        <rect x="12" y="126" width="124" height="48" className="fill-rose-50/70 dark:fill-rose-950/30 stroke-rose-600 dark:stroke-rose-400 stroke-2" />
        <text x="74" y="150" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
          εντολές_Ψευδής
        </text>
      </svg>
    );
  }

  if (unitId === 'multi-if') {
    return (
      <svg
        viewBox="0 0 360 268"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής πολλαπλής δομής επιλογής"
      >
        <defs>
          <marker id="th-arrow-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="112" y1="4" x2="112" y2="20" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-m)" />
        <line x1="172" y1="50" x2="222" y2="50" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-m)" />
        <polyline points="334,50 348,50 348,244 112,244" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        <line x1="112" y1="78" x2="112" y2="100" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-m)" />
        <line x1="172" y1="130" x2="222" y2="130" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-m)" />
        <line x1="334" y1="130" x2="348" y2="130" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        <line x1="112" y1="158" x2="112" y2="180" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-m)" />
        <line x1="112" y1="224" x2="112" y2="260" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-m)" />

        <text x="197" y="41" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-bold">
          ✓ Αληθής
        </text>
        <text x="197" y="121" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-bold">
          ✓ Αληθής
        </text>
        <text x="72" y="92" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10.5px] font-bold">
          ✕ Ψευδής
        </text>
        <text x="72" y="172" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10.5px] font-bold">
          ✕ Ψευδής
        </text>

        <polygon points="112,22 172,50 112,78 52,50" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="112" y="50" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          συνθήκη_1
        </text>

        <rect x="224" y="30" width="110" height="40" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="279" y="50" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές_1
        </text>

        <polygon points="112,102 172,130 112,158 52,130" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="112" y="130" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          συνθήκη_2
        </text>

        <rect x="224" y="110" width="110" height="40" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="279" y="130" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές_2
        </text>

        <rect x="42" y="182" width="140" height="42" className="fill-rose-50/70 dark:fill-rose-950/30 stroke-rose-600 dark:stroke-rose-400 stroke-2" />
        <text x="112" y="203" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές_ν (ΑΛΛΙΩΣ)
        </text>
      </svg>
    );
  }

  if (unitId === 'nested-if') {
    return (
      <svg
        viewBox="0 0 360 268"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής εμφωλευμένης δομής επιλογής"
      >
        <defs>
          <marker id="th-arrow-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="140" y1="4" x2="140" y2="20" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-n)" />

        {/* Outer True -> Inner Diamond */}
        <polyline points="200,52 248,52 248,88" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-n)" />
        {/* Outer False -> Left Box */}
        <polyline points="80,52 50,52 50,122" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-n)" />
        <polyline points="50,164 50,236 174,236" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        {/* Inner True -> Right Box */}
        <polyline points="304,118 312,118 312,168" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-n)" />
        <polyline points="312,210 312,236 174,236" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        {/* Inner False -> Mid Box */}
        <polyline points="192,118 174,118 174,168" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-n)" />
        <line x1="174" y1="210" x2="174" y2="260" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-n)" />

        <text x="232" y="42" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-bold">
          ✓ Αληθής
        </text>
        <text x="64" y="42" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10.5px] font-bold">
          ✕ Ψευδής
        </text>
        <text x="315" y="108" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
          ✓
        </text>
        <text x="176" y="108" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">
          ✕
        </text>

        <polygon points="140,22 200,52 140,82 80,52" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="140" y="52" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          συνθήκη_1
        </text>

        <rect x="8" y="124" width="84" height="40" className="fill-rose-50/70 dark:fill-rose-950/30 stroke-rose-600 dark:stroke-rose-400 stroke-2" />
        <text x="50" y="144" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές_3
        </text>

        <polygon points="248,90 304,118 248,146 192,118" className="fill-sky-50/70 dark:fill-sky-950/40 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="248" y="118" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          συνθήκη_2
        </text>

        <rect x="132" y="170" width="84" height="40" className="fill-amber-50/70 dark:fill-amber-950/30 stroke-amber-500 stroke-2" />
        <text x="174" y="190" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές_2
        </text>

        <rect x="270" y="170" width="82" height="40" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="311" y="190" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές_1
        </text>
      </svg>
    );
  }

  if (unitId === 'while-loop') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής δομής επανάληψης ΟΣΟ"
      >
        <defs>
          <marker id="th-arrow-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="180" y1="6" x2="180" y2="34" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-w)" />
        <line x1="180" y1="112" x2="180" y2="140" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-w)" />
        <polyline points="180,186 180,208 56,208 56,20 176,20" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-w)" />
        <polyline points="244,74 304,74 304,226 180,226 180,248" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-w)" />

        <text x="218" y="128" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
          ✓ Αληθής
        </text>
        <text x="276" y="63" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">
          ✕ Ψευδής
        </text>

        <polygon points="180,36 244,74 180,112 116,74" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="180" y="74" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
          συνθήκη
        </text>

        <rect x="114" y="142" width="132" height="44" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="180" y="164" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
          εντολές σώματος
        </text>
      </svg>
    );
  }

  if (unitId === 'select-case') {
    return (
      <svg
        viewBox="0 0 360 268"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής δομής ΕΠΙΛΕΞΕ"
      >
        <defs>
          <marker id="th-arrow-sc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="112" y1="4" x2="112" y2="20" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-sc)" />
        <line x1="178" y1="50" x2="226" y2="50" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-sc)" />
        <polyline points="334,50 348,50 348,244 112,244" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        <line x1="112" y1="78" x2="112" y2="100" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-sc)" />
        <line x1="178" y1="130" x2="226" y2="130" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-sc)" />
        <line x1="334" y1="130" x2="348" y2="130" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        <line x1="112" y1="158" x2="112" y2="180" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-sc)" />
        <line x1="112" y1="224" x2="112" y2="260" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-sc)" />

        <text x="202" y="41" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-bold">
          ✓ Αληθής
        </text>
        <text x="202" y="121" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-bold">
          ✓ Αληθής
        </text>
        <text x="70" y="92" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10.5px] font-bold">
          ✕ Ψευδής
        </text>
        <text x="70" y="172" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10.5px] font-bold">
          ✕ Ψευδής
        </text>

        <polygon points="112,22 178,50 112,78 46,50" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="112" y="50" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-semibold">
          έκφ = τιμές_1
        </text>

        <rect x="228" y="30" width="106" height="40" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="281" y="50" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές_1
        </text>

        <polygon points="112,102 178,130 112,158 46,130" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="112" y="130" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-semibold">
          έκφ = τιμές_2
        </text>

        <rect x="228" y="110" width="106" height="40" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="281" y="130" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές_2
        </text>

        <rect x="42" y="182" width="140" height="42" className="fill-rose-50/70 dark:fill-rose-950/30 stroke-rose-600 dark:stroke-rose-400 stroke-2" />
        <text x="112" y="203" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές_αλλιώς
        </text>
      </svg>
    );
  }

  if (unitId === 'repeat-loop') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής δομής επανάληψης ΜΕΧΡΙΣ_ΟΤΟΥ"
      >
        <defs>
          <marker id="th-arrow-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="180" y1="6" x2="180" y2="38" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-r)" />
        <line x1="180" y1="84" x2="180" y2="116" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-r)" />
        <polyline points="116,156 56,156 56,22 176,22" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-r)" />
        <line x1="180" y1="194" x2="180" y2="246" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-r)" />

        <text x="84" y="145" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">
          ✕ Ψευδής
        </text>
        <text x="218" y="220" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
          ✓ Αληθής
        </text>

        <rect x="114" y="40" width="132" height="44" className="fill-sky-50/70 dark:fill-sky-950/30 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="180" y="62" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
          εντολές σώματος
        </text>

        <polygon points="180,118 244,156 180,194 116,156" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="180" y="156" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
          συνθήκη
        </text>
      </svg>
    );
  }

  if (unitId === 'for-loop') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής δομής επανάληψης ΓΙΑ"
      >
        <defs>
          <marker id="th-arrow-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="180" y1="2" x2="180" y2="14" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-f)" />
        <line x1="180" y1="44" x2="180" y2="60" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-f)" />
        <line x1="180" y1="122" x2="180" y2="140" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-f)" />
        <line x1="180" y1="174" x2="180" y2="186" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-f)" />
        <polyline points="180,218 180,232 52,232 52,53 176,53" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-f)" />
        <polyline points="246,92 310,92 310,242 180,242 180,253" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-f)" />

        <text x="228" y="132" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-bold">
          ✓ Εντός ορίων
        </text>
        <text x="282" y="82" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10.5px] font-bold">
          ✕ Λήξη
        </text>

        <rect x="122" y="16" width="116" height="28" className="fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600 stroke-2" />
        <text x="180" y="30" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-mono font-semibold">
          i ← αρχή
        </text>

        <polygon points="180,62 246,92 180,122 114,92" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="180" y="92" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          i εντός ορίων
        </text>

        <rect x="114" y="142" width="132" height="32" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="180" y="158" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές σώματος
        </text>

        <rect x="114" y="188" width="132" height="30" className="fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600 stroke-2" />
        <text x="180" y="203" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-mono font-semibold">
          i ← i + βήμα
        </text>
      </svg>
    );
  }

  if (unitId === 'array-bin-search') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματική αναπαράσταση δυαδικής αναζήτησης"
      >
        <text x="180" y="22" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11.5px] font-semibold">
          Ταξινομημένος πίνακας Α[7]
        </text>
        {[5, 12, 19, 27, 34, 48, 60].map((val, idx) => {
          const x = 21 + idx * 46;
          const isMid = idx === 3;
          const isDiscarded = idx < 3;
          return (
            <g key={val} opacity={isDiscarded ? 0.35 : 1}>
              <rect
                x={x}
                y="54"
                width="42"
                height="42"
                rx="7"
                className={
                  isMid
                    ? 'fill-sky-50 dark:fill-sky-950/60 stroke-sky-600 dark:stroke-sky-400 stroke-2'
                    : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.8]'
                }
              />
              <text x={x + 21} y="75" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-mono font-bold">
                {val}
              </text>
              <text x={x + 21} y="112" textAnchor="middle" className="fill-slate-400 dark:fill-slate-500 text-[10px] font-mono">
                [{idx + 1}]
              </text>
            </g>
          );
        })}
        <text x="180" y="44" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono font-bold">
          μέση = 4
        </text>
        <text x="226" y="132" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-mono font-bold">
          αρχή
        </text>
        <text x="318" y="132" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[11px] font-mono font-bold">
          τέλος
        </text>
        <rect x="18" y="152" width="324" height="76" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="180" y="179" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11.5px] font-mono font-semibold">
          μέση ← (αρχή + τέλος) DIV 2
        </text>
        <text x="180" y="206" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono font-semibold">
          Α[μέση] &lt; x → αρχή ← μέση + 1
        </text>
      </svg>
    );
  }

  if (unitId === 'array-bubble-sort') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματική αναπαράσταση ταξινόμησης φυσαλίδας"
      >
        <text x="180" y="22" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11.5px] font-semibold">
          Σύγκριση γειτονικών Α[j-1] &gt; Α[j]
        </text>
        {[14, 42, 19, 31, 55].map((val, idx) => {
          const x = 34 + idx * 60;
          const isSwap = idx === 1 || idx === 2;
          const isSorted = idx === 0;
          return (
            <g key={val}>
              <rect
                x={x}
                y="64"
                width="52"
                height="48"
                rx="7"
                className={
                  isSwap
                    ? 'fill-amber-50 dark:fill-amber-950/50 stroke-amber-500 stroke-2'
                    : isSorted
                      ? 'fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500 stroke-2'
                      : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.8]'
                }
              />
              <text x={x + 26} y="88" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[12.5px] font-mono font-bold">
                {val}
              </text>
              <text x={x + 26} y="128" textAnchor="middle" className="fill-slate-400 dark:fill-slate-500 text-[10.5px] font-mono">
                [{idx + 1}]
              </text>
            </g>
          );
        })}
        <path d="M 120 59 Q 150 34 180 59" fill="none" className="stroke-amber-500 stroke-2" />
        <text x="150" y="42" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">
          ⇄ 42 &gt; 19
        </text>
        <rect x="18" y="152" width="324" height="76" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="180" y="176" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-mono font-semibold">
          προσ ← Α[j-1] · Α[j-1] ← Α[j] · Α[j] ← προσ
        </text>
        <text x="180" y="206" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-semibold">
          Το μικρότερο στοιχείο «ανεβαίνει» στην αρχή (Α[1])
        </text>
      </svg>
    );
  }

  if (unitId === 'array-seq-search') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματική αναπαράσταση σειριακής αναζήτησης"
      >
        <text x="180" y="22" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11.5px] font-semibold">
          Σάρωση από τη θέση 1 έως να βρεθεί το x
        </text>
        {[14, 7, 23, 9, 41].map((val, idx) => {
          const x = 34 + idx * 60;
          const isMatch = idx === 2;
          const isChecked = idx < 2;
          return (
            <g key={val}>
              <rect
                x={x}
                y="64"
                width="52"
                height="48"
                rx="7"
                className={
                  isMatch
                    ? 'fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-600 dark:stroke-emerald-400 stroke-2'
                    : isChecked
                      ? 'fill-rose-50/70 dark:fill-rose-950/30 stroke-rose-400 dark:stroke-rose-600 stroke-[1.8]'
                      : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.8]'
                }
              />
              <text x={x + 26} y="88" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[12.5px] font-mono font-bold">
                {val}
              </text>
              <text x={x + 26} y="128" textAnchor="middle" className="fill-slate-400 dark:fill-slate-500 text-[10.5px] font-mono">
                [{idx + 1}]
              </text>
            </g>
          );
        })}
        <text x="60" y="52" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">✕</text>
        <text x="120" y="52" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">✕</text>
        <text x="180" y="52" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">✓ i=3</text>
        <rect x="18" y="152" width="324" height="76" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="180" y="178" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11px] font-mono font-semibold">
          ΟΣΟ i &lt;= Ν ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ
        </text>
        <text x="180" y="206" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-semibold">
          Όταν Α[i] = x → βρέθηκε ← ΑΛΗΘΗΣ
        </text>
      </svg>
    );
  }

  if (unitId === 'array-stack') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματική αναπαράσταση στοίβας LIFO"
      >
        <text x="180" y="20" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11.5px] font-semibold">
          Στοίβα ΣΤ[5] (LIFO: Last-In, First-Out)
        </text>
        <text x="106" y="42" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
          ↓ Push (Ώθηση)
        </text>
        <text x="254" y="42" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[11px] font-bold">
          ↑ Pop (Απώθηση)
        </text>
        <polyline
          points="118,52 118,216 242,216 242,52"
          fill="none"
          className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]"
        />
        {[
          { slot: 5, val: '—', empty: true },
          { slot: 4, val: '—', empty: true },
          { slot: 3, val: '35', isTop: true },
          { slot: 2, val: '20' },
          { slot: 1, val: '10' },
        ].map((item, idx) => {
          const y = 58 + idx * 31;
          return (
            <g key={item.slot}>
              <rect
                x="128"
                y={y}
                width="104"
                height="26"
                rx="6"
                className={
                  item.isTop
                    ? 'fill-sky-50 dark:fill-sky-950/60 stroke-sky-600 dark:stroke-sky-400 stroke-2'
                    : item.empty
                      ? 'fill-slate-100/60 dark:fill-slate-900/40 stroke-slate-300 dark:stroke-slate-700 stroke-1'
                      : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.6]'
                }
              />
              <text x="180" y={y + 13} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-mono font-bold">
                {item.val}
              </text>
              <text x="102" y={y + 13} textAnchor="end" dominantBaseline="middle" className="fill-slate-400 dark:fill-slate-500 text-[10.5px] font-mono">
                ΣΤ[{item.slot}]
              </text>
            </g>
          );
        })}
        <text x="254" y="133" dominantBaseline="middle" className="fill-sky-600 dark:fill-sky-400 text-[11.5px] font-mono font-bold">
          ← top = 3
        </text>
        <text x="180" y="238" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10.5px] font-mono font-medium">
          top ← top + 1 (Push) · top ← top - 1 (Pop)
        </text>
      </svg>
    );
  }

  if (unitId === 'array-queue') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματική αναπαράσταση ουράς FIFO"
      >
        <text x="180" y="20" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11.5px] font-semibold">
          Ουρά ΟΥ[5] (FIFO: First-In, First-Out)
        </text>
        <text x="80" y="44" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
          ← Dequeue
        </text>
        <text x="280" y="44" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-bold">
          Enqueue ←
        </text>
        {[
          { slot: 1, val: '—', active: false },
          { slot: 2, val: '20', active: true, label: 'front' },
          { slot: 3, val: '35', active: true },
          { slot: 4, val: '50', active: true, label: 'rear' },
          { slot: 5, val: '—', active: false },
        ].map((item, idx) => {
          const x = 34 + idx * 60;
          return (
            <g key={item.slot} opacity={item.active ? 1 : 0.45}>
              <rect
                x={x}
                y="58"
                width="52"
                height="44"
                rx="7"
                className={
                  item.label === 'front'
                    ? 'fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-600 dark:stroke-emerald-400 stroke-2'
                    : item.label === 'rear'
                      ? 'fill-sky-50 dark:fill-sky-950/50 stroke-sky-600 dark:stroke-sky-400 stroke-2'
                      : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.6]'
                }
              />
              <text x={x + 26} y="80" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-mono font-bold">
                {item.val}
              </text>
              <text x={x + 26} y="117" textAnchor="middle" className="fill-slate-400 dark:fill-slate-500 text-[10.5px] font-mono">
                [{item.slot}]
              </text>
              {item.label && (
                <text
                  x={x + 26}
                  y="134"
                  textAnchor="middle"
                  className={
                    item.label === 'front'
                      ? 'fill-emerald-600 dark:fill-emerald-400 text-[11px] font-mono font-bold'
                      : 'fill-sky-600 dark:fill-sky-400 text-[11px] font-mono font-bold'
                  }
                >
                  {item.label}
                </text>
              )}
            </g>
          );
        })}
        <rect x="14" y="154" width="160" height="82" rx="8" className="fill-white dark:fill-slate-900 stroke-sky-500/50 dark:stroke-sky-400/50 stroke-[1.5]" />
        <text x="94" y="174" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[10.5px] font-semibold">
          Enqueue (Εισαγωγή)
        </text>
        <text x="94" y="198" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11px] font-mono font-semibold">
          rear ← rear + 1
        </text>
        <text x="94" y="218" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11px] font-mono font-semibold">
          ΟΥ[rear] ← χ
        </text>
        <rect x="186" y="154" width="160" height="82" rx="8" className="fill-white dark:fill-slate-900 stroke-emerald-500/50 dark:stroke-emerald-400/50 stroke-[1.5]" />
        <text x="266" y="174" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-semibold">
          Dequeue (Εξαγωγή)
        </text>
        <text x="266" y="198" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-mono font-semibold">
          εξ ← ΟΥ[front]
        </text>
        <text x="266" y="218" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-mono font-semibold">
          front ← front + 1
        </text>
      </svg>
    );
  }

  if (unitId.startsWith('matrix-')) {
    const matrixFooterLines: [string, string?] =
      unitId === 'matrix-input'
        ? ['ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ · ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν', 'ΔΙΑΒΑΣΕ Α[i, j]']
        : unitId === 'matrix-sum'
          ? ['ΣΓ[i] ← ΣΓ[i] + Α[i, j]', 'Μηδενισμός αθροιστή στην αρχή κάθε γραμμής']
          : unitId === 'matrix-avg'
            ? ['ΜΟΓ[i] ← σ / Ν   |   ΜΟΣ[j] ← σ / Μ', 'Μέσος όρος ανά γραμμή (÷ Ν) ή στήλη (÷ Μ)']
            : unitId === 'matrix-max'
              ? ['ΜΧ[i] ← Α[i, 1]', 'ΑΝ Α[i, j] > ΜΧ[i] ΤΟΤΕ ΜΧ[i] ← Α[i, j]']
              : unitId === 'matrix-min'
                ? ['ΜΝ[i] ← Α[i, 1]', 'ΑΝ Α[i, j] < ΜΝ[i] ΤΟΤΕ ΜΝ[i] ← Α[i, j]']
                : unitId === 'matrix-row-swap'
                  ? ['temp ← Α[γ1, j] · Α[γ1, j] ← Α[γ2, j]', 'Α[γ2, j] ← temp  (για j = 1..Ν)']
                  : unitId === 'matrix-bubble-sort'
                    ? ['ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ · ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ Ν', 'ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1']
                    : ['ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ', 'ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν → επεξεργασία Α[i, j]'];

    const sampleMatrix = [
      [14, 29, 8],
      [35, 12, 41],
      [7, 23, 19],
    ];

    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματικό διάγραμμα δισδιάστατου πίνακα"
      >
        <text x="180" y="20" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11.5px] font-semibold">
          Δισδιάστατος Πίνακας Α[3, 3]
        </text>
        {[1, 2, 3].map((col, cIdx) => (
          <text
            key={col}
            x={128 + cIdx * 54}
            y="40"
            textAnchor="middle"
            className="fill-slate-400 dark:fill-slate-500 text-[10.5px] font-mono"
          >
            j={col}
          </text>
        ))}
        {sampleMatrix.map((row, rIdx) => (
          <g key={rIdx}>
            <text
              x="82"
              y={65 + rIdx * 40}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-400 dark:fill-slate-500 text-[10.5px] font-mono"
            >
              i={rIdx + 1}
            </text>
            {row.map((val, cIdx) => {
              const x = 104 + cIdx * 54;
              const y = 48 + rIdx * 40;
              const isRowSwapTarget = unitId === 'matrix-row-swap' && (rIdx === 0 || rIdx === 2);
              const isDiagHighlight = unitId === 'matrix-traversal' && rIdx === cIdx;
              const isBubbleActive = unitId === 'matrix-bubble-sort' && rIdx === 1 && (cIdx === 1 || cIdx === 2);
              const isMainHighlight =
                isDiagHighlight ||
                isBubbleActive ||
                (!isRowSwapTarget &&
                  unitId !== 'matrix-traversal' &&
                  unitId !== 'matrix-bubble-sort' &&
                  rIdx === 1 &&
                  cIdx === 1);

              return (
                <g key={cIdx}>
                  <rect
                    x={x}
                    y={y}
                    width="48"
                    height="34"
                    rx="7"
                    className={
                      isRowSwapTarget || isBubbleActive
                        ? 'fill-amber-50 dark:fill-amber-950/50 stroke-amber-500 stroke-2'
                        : isMainHighlight
                          ? 'fill-sky-50 dark:fill-sky-950/60 stroke-sky-600 dark:stroke-sky-400 stroke-2'
                          : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]'
                    }
                  />
                  <text
                    x={x + 24}
                    y={y + 17}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-slate-900 dark:fill-slate-100 text-[12px] font-mono font-bold"
                  >
                    {val}
                  </text>
                </g>
              );
            })}
          </g>
        ))}
        {unitId === 'matrix-row-swap' && (
          <path d="M 268 65 C 288 65, 288 145, 268 145" fill="none" className="stroke-amber-500 stroke-2" />
        )}
        <rect x="12" y="182" width="336" height="60" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="180" y="202" textAnchor="middle" dominantBaseline="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-mono font-semibold">
          {matrixFooterLines[0]}
        </text>
        {matrixFooterLines[1] && (
          <text x="180" y="224" textAnchor="middle" dominantBaseline="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-medium">
            {matrixFooterLines[1]}
          </text>
        )}
      </svg>
    );
  }

  if (unitId === 'sub-functions') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματική αναπαράσταση κλήσης Συνάρτησης"
      >
        <defs>
          <marker id="th-arrow-fn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-sky-500" />
          </marker>
          <marker id="th-arrow-fn-ret" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-emerald-500" />
          </marker>
        </defs>
        <text x="180" y="20" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11.5px] font-semibold">
          Κλήση Συνάρτησης (1 Τιμή Επιστροφής)
        </text>
        <rect x="12" y="44" width="142" height="104" rx="8" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="83" y="66" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">
          ΠΡΟΓΡΑΜΜΑ
        </text>
        <text x="83" y="96" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11.5px] font-mono font-semibold">
          αποτ ← Φ(x)
        </text>
        <text x="83" y="124" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
          Κλήση μέσα σε έκφραση
        </text>

        <rect x="206" y="44" width="142" height="104" rx="8" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="277" y="66" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-bold">
          ΣΥΝΑΡΤΗΣΗ Φ(π)
        </text>
        <text x="277" y="96" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11.5px] font-mono font-semibold">
          Φ ← έκφραση
        </text>
        <text x="277" y="124" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
          Εκχώρηση στο όνομα
        </text>

        <path d="M 156 78 L 202 78" fill="none" className="stroke-sky-500 stroke-2" markerEnd="url(#th-arrow-fn)" />
        <text x="180" y="68" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[10px] font-bold">
          τιμή x
        </text>

        <path d="M 202 116 L 156 116" fill="none" className="stroke-emerald-500 stroke-2" markerEnd="url(#th-arrow-fn-ret)" />
        <text x="180" y="134" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">
          1 τιμή
        </text>

        <rect x="12" y="170" width="336" height="68" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="180" y="194" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11px] font-mono font-semibold">
          ΣΥΝΑΡΤΗΣΗ όνομα(παρ): ΤΥΠΟΣ
        </text>
        <text x="180" y="218" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-mono font-semibold">
          όνομα ← τιμή  ·  ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ
        </text>
      </svg>
    );
  }

  if (unitId === 'sub-procedures') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματική αναπαράσταση κλήσης Διαδικασίας"
      >
        <defs>
          <marker id="th-arrow-pr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-amber-500" />
          </marker>
        </defs>
        <text x="180" y="20" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11.5px] font-semibold">
          Κλήση Διαδικασίας (0, 1 ή Πολλά Αποτελέσματα)
        </text>
        <rect x="12" y="44" width="142" height="104" rx="8" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="83" y="66" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">
          ΠΡΟΓΡΑΜΜΑ
        </text>
        <text x="83" y="96" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11px] font-mono font-semibold">
          ΚΑΛΕΣΕ Δ(α, β)
        </text>
        <text x="83" y="124" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
          Αυτόνομη εντολή
        </text>

        <rect x="206" y="44" width="142" height="104" rx="8" className="fill-amber-50/70 dark:fill-amber-950/30 stroke-amber-500 stroke-2" />
        <text x="277" y="66" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">
          ΔΙΑΔΙΚΑΣΙΑ Δ(x, y)
        </text>
        <text x="277" y="96" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11px] font-mono font-semibold">
          x ↔ α  ·  y ↔ β
        </text>
        <text x="277" y="124" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
          Επικοινωνία με αναφορά
        </text>

        <path d="M 156 82 L 202 82" fill="none" className="stroke-amber-500 stroke-2" markerEnd="url(#th-arrow-pr)" />
        <path d="M 202 110 L 156 110" fill="none" className="stroke-amber-500 stroke-2" markerEnd="url(#th-arrow-pr)" />
        <text x="180" y="132" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-bold">
          αναφορά
        </text>

        <rect x="12" y="170" width="336" height="68" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="180" y="194" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-mono font-semibold">
          ΔΙΑΔΙΚΑΣΙΑ όνομα(π1, π2, ...)
        </text>
        <text x="180" y="218" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10.5px] font-mono font-semibold">
          ΚΑΛΕΣΕ όνομα(ο1, ο2, ...) · ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ
        </text>
      </svg>
    );
  }

  if (unitId === 'ds-lists') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματική αναπαράσταση συνδεδεμένης λίστας"
      >
        <defs>
          <marker id="th-arrow-list" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-sky-500" />
          </marker>
        </defs>
        <text x="180" y="20" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11.5px] font-semibold">
          Συνδεδεμένη Λίστα (Κόμβος = Δεδομένα | Δείκτης)
        </text>
        <text x="55" y="54" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-bold">
          Κεφαλή ↓
        </text>
        {[45, 8, 67].map((val, idx) => {
          const x = 18 + idx * 100;
          return (
            <g key={val}>
              <rect x={x} y="66" width="72" height="44" rx="7" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-[1.8]" />
              <line x1={x + 46} y1="66" x2={x + 46} y2="110" className="stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
              <text x={x + 23} y="88" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">
                {val}
              </text>
              <text x={x + 59} y="88" textAnchor="middle" dominantBaseline="middle" className="fill-slate-400 text-[11px] font-bold">
                {idx === 2 ? '●' : '•'}
              </text>
              {idx < 2 && (
                <line x1={x + 72} y1="88" x2={x + 96} y2="88" className="stroke-sky-500 stroke-2" markerEnd="url(#th-arrow-list)" />
              )}
            </g>
          );
        })}
        <text x="326" y="88" textAnchor="middle" dominantBaseline="middle" className="fill-slate-400 text-[10.5px] font-semibold">
          Τέλος
        </text>
        <rect x="12" y="144" width="336" height="82" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="180" y="174" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">
          Διάσπαρτοι κόμβοι στη μνήμη συνδεδεμένοι με δείκτες
        </text>
        <text x="180" y="202" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-semibold">
          Διπλή Λίστα: Κεφαλή ↔ Κόμβοι ↔ Ουρά
        </text>
      </svg>
    );
  }

  if (unitId === 'ds-trees') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματική αναπαράσταση δυαδικού δένδρου"
      >
        <text x="180" y="18" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11.5px] font-semibold">
          Δυαδικό Δένδρο (Ρίζα · Κόμβοι · Φύλλα)
        </text>
        <line x1="180" y1="56" x2="110" y2="108" className="stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />
        <line x1="180" y1="56" x2="250" y2="108" className="stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />
        <line x1="110" y1="108" x2="74" y2="162" className="stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />
        <line x1="110" y1="108" x2="146" y2="162" className="stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />
        <line x1="250" y1="108" x2="286" y2="162" className="stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />

        {[
          { x: 180, y: 56, lbl: '50', root: true },
          { x: 110, y: 108, lbl: '30' },
          { x: 250, y: 108, lbl: '70' },
          { x: 74, y: 162, lbl: '20', leaf: true },
          { x: 146, y: 162, lbl: '40', leaf: true },
          { x: 286, y: 162, lbl: '80', leaf: true },
        ].map((n) => (
          <g key={n.lbl}>
            <circle
              cx={n.x}
              cy={n.y}
              r="18"
              className={
                n.root
                  ? 'fill-sky-50 dark:fill-sky-950/60 stroke-sky-600 dark:stroke-sky-400 stroke-2'
                  : n.leaf
                    ? 'fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500 stroke-[1.8]'
                    : 'fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]'
              }
            />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">
              {n.lbl}
            </text>
          </g>
        ))}
        <text x="210" y="56" dominantBaseline="middle" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-bold">
          ← Ρίζα
        </text>
        <text x="14" y="162" dominantBaseline="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-semibold">
          Φύλλα
        </text>
        <rect x="12" y="196" width="336" height="48" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="180" y="220" textAnchor="middle" dominantBaseline="middle" className="fill-slate-800 dark:fill-slate-200 text-[10px] font-semibold">
          1 γονέας ανά κόμβο (εκτός ρίζας) · ΔΔΑ: Αρ. &lt; Ρίζα &lt; Δεξ.
        </text>
      </svg>
    );
  }

  if (unitId === 'ds-graphs') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={SVG_CLASS}
        role="img"
        aria-label="Σχηματική αναπαράσταση γράφου"
      >
        <defs>
          <marker id="th-arrow-gr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-sky-500" />
          </marker>
        </defs>
        <text x="180" y="18" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11.5px] font-semibold">
          Γράφος: Κορυφές &amp; Ακμές (Χωρίς Ρίζα)
        </text>

        {/* Left: Undirected (Facebook) */}
        <text x="90" y="40" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-bold">
          Μη Κατευθυνόμενος
        </text>
        <line x1="54" y1="80" x2="126" y2="80" className="stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />
        <line x1="54" y1="80" x2="90" y2="146" className="stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />
        <line x1="126" y1="80" x2="90" y2="146" className="stroke-emerald-500 stroke-2" />
        {[
          { x: 54, y: 80, lbl: 'Α' },
          { x: 126, y: 80, lbl: 'Β' },
          { x: 90, y: 146, lbl: 'Γ' },
        ].map((n) => (
          <g key={`u-${n.lbl}`}>
            <circle cx={n.x} cy={n.y} r="16" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">
              {n.lbl}
            </text>
          </g>
        ))}

        {/* Divider */}
        <line x1="180" y1="42" x2="180" y2="170" className="stroke-slate-300 dark:stroke-slate-700 stroke-1" strokeDasharray="3 3" />

        {/* Right: Directed (Twitter / WWW) */}
        <text x="270" y="40" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[10.5px] font-bold">
          Κατευθυνόμενος
        </text>
        <line x1="250" y1="80" x2="288" y2="80" className="stroke-sky-500 stroke-[1.8]" markerEnd="url(#th-arrow-gr)" />
        <line x1="298" y1="94" x2="279" y2="130" className="stroke-sky-500 stroke-[1.8]" markerEnd="url(#th-arrow-gr)" />
        <line x1="262" y1="130" x2="243" y2="94" className="stroke-sky-500 stroke-[1.8]" markerEnd="url(#th-arrow-gr)" />
        {[
          { x: 234, y: 80, lbl: 'R' },
          { x: 306, y: 80, lbl: 'Q' },
          { x: 270, y: 146, lbl: 'Z' },
        ].map((n) => (
          <g key={`d-${n.lbl}`}>
            <circle cx={n.x} cy={n.y} r="16" className="fill-sky-50 dark:fill-sky-950/50 stroke-sky-500 stroke-[1.8]" />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">
              {n.lbl}
            </text>
          </g>
        ))}

        <rect x="12" y="190" width="336" height="52" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="180" y="216" textAnchor="middle" dominantBaseline="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">
          Facebook (Αμφίδρομο) · Twitter &amp; WWW (Μονόδρομο →)
        </text>
      </svg>
    );
  }

  // Schematic for array traversal / input / sum / avg / max / min
  const arrayFooterText =
    unitId === 'array-input'
      ? 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν → ΔΙΑΒΑΣΕ Α[i]'
      : unitId === 'array-sum'
        ? 'άθρ ← άθρ + Α[i]'
        : unitId === 'array-avg'
          ? 'ΜΟ ← άθρ / Ν'
          : unitId === 'array-max'
            ? 'max ← Α[1] · σύγκριση Α[i] > max'
            : unitId === 'array-min'
              ? 'min ← Α[1] · σύγκριση Α[i] < min'
              : 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν → επεξεργασία Α[i]';

  return (
    <svg
      viewBox="0 0 360 256"
      className={SVG_CLASS}
      role="img"
      aria-label="Σχηματικό διάγραμμα μονοδιάστατου πίνακα"
    >
      <text x="180" y="22" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11.5px] font-semibold">
        Μονοδιάστατος Πίνακας Α[5]
      </text>
      {[12, 28, 7, 35, 19].map((val, idx) => {
        const x = 34 + idx * 60;
        const isActive = idx === 2;
        return (
          <g key={val}>
            <rect
              x={x}
              y="62"
              width="52"
              height="48"
              rx="7"
              className={
                isActive
                  ? 'fill-sky-50 dark:fill-sky-950/60 stroke-sky-600 dark:stroke-sky-400 stroke-2'
                  : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.8]'
              }
            />
            <text x={x + 26} y="86" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[12.5px] font-mono font-bold">
              {val}
            </text>
            <text x={x + 26} y="126" textAnchor="middle" className="fill-slate-400 dark:fill-slate-500 text-[10.5px] font-mono">
              Α[{idx + 1}]
            </text>
          </g>
        );
      })}
      <text x="180" y="48" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono font-bold">
        δείκτης i = 3
      </text>
      <rect x="18" y="152" width="324" height="74" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
      <text x="180" y="189" textAnchor="middle" dominantBaseline="middle" className="fill-slate-800 dark:fill-slate-200 text-[11.5px] font-mono font-semibold">
        {arrayFooterText}
      </text>
    </svg>
  );
};

export const TheoryView: React.FC<TheoryViewProps> = ({ unit }) => {
  const isDsUnit = unit.id.startsWith('ds-');

  return (
    <div className="space-y-3 min-w-0">
      {/* Section 1: General Syntax / Core Concepts + Aligned Schematic Panel */}
      <section className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-4 min-w-0">
        <div className="pb-2.5 border-b border-slate-200 dark:border-slate-700/70">
          <h2 className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-950 dark:text-white leading-snug">
            {unit.syntaxTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-6 min-w-0 flex flex-col justify-between gap-3">
            {isDsUnit ? (
              <ul className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-950/60 p-4 space-y-2.5 min-w-0">
                {unit.syntaxCode
                  .split('\n')
                  .map((line) => line.trim())
                  .filter(Boolean)
                  .map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-600 dark:bg-sky-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
              </ul>
            ) : (
              <div className="flex-1 flex flex-col [&>div]:flex-1 [&>div]:flex [&>div]:flex-col [&>div]:justify-center">
                <GlossaCodeViewer lines={unit.syntaxCode.split('\n')} maxFontPx={14} />
              </div>
            )}
            <p className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {unit.syntaxDescription}
            </p>
          </div>

          <div className="lg:col-span-6 min-w-0 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/85 dark:bg-slate-950/65 p-4 flex flex-col">
            <div className="text-[13px] font-semibold tracking-tight text-slate-700 dark:text-slate-300 text-center pb-2.5 mb-3 border-b border-slate-200 dark:border-slate-800">
              {isDsUnit
                ? 'Σχηματική Αναπαράσταση Δομής'
                : unit.id === 'basics'
                  ? 'Δομή Προγράμματος & Μνήμη'
                  : unit.id.startsWith('sub-')
                    ? 'Σχηματική Αναπαράσταση Κλήσης'
                    : unit.id.startsWith('array-') || unit.id.startsWith('matrix-')
                      ? 'Σχηματική Αναπαράσταση Πίνακα'
                      : 'Σχηματικό Διάγραμμα Ροής'}
            </div>
            <div className="flex-1 flex items-center justify-center min-h-[240px] sm:min-h-[260px]">
              <SchematicFlowchart unitId={unit.id} />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 (+ Optional Extra Reference Tables) */}
      {[unit.secondaryTheory, ...(unit.extraTables ?? [])].map((table, tableIdx) => (
        <section
          key={`${table.title}-${tableIdx}`}
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3.5 min-w-0"
        >
          <div className="pb-2.5 border-b border-slate-200 dark:border-slate-700/70">
            <h2 className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-950 dark:text-white leading-snug">
              {table.title}
            </h2>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-300 dark:border-slate-700">
            <table className="w-full table-auto text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 text-[13px]">
                  {table.headers.map((header) => (
                    <th
                      key={header}
                      className="px-3 sm:px-4 py-2.5 border-b border-slate-300 dark:border-slate-700 font-semibold tracking-tight break-words"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700/70 text-slate-700 dark:text-slate-300">
                {table.rows.map((row, rowIdx) => (
                  <tr
                    key={rowIdx}
                    className="odd:bg-white even:bg-slate-50/55 dark:odd:bg-slate-900 dark:even:bg-slate-950/40 hover:bg-sky-50/45 dark:hover:bg-sky-950/20 transition-colors"
                  >
                    {row.cells.map((cell, cellIdx) => {
                      const isMono = row.monoColumns?.includes(cellIdx);
                      const cellClasses =
                        cellIdx === 0
                          ? isMono
                            ? 'font-mono text-[13.5px] font-semibold text-sky-700 dark:text-sky-300'
                            : 'text-sm font-semibold text-slate-900 dark:text-slate-100'
                          : isMono
                            ? 'font-mono text-[13.5px] font-medium text-sky-700 dark:text-sky-300'
                            : 'text-sm';
                      return (
                        <td
                          key={cellIdx}
                          className={`px-3 sm:px-4 py-2.5 align-top leading-relaxed whitespace-pre-line break-words ${cellClasses}`}
                        >
                          {cell}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      {/* Final Section: Panhellenic Exam Traps */}
      <section className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-4 min-w-0">
        <div className="pb-2.5 border-b border-slate-200 dark:border-slate-700/70">
          <h2 className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-950 dark:text-white leading-snug">
            {isDsUnit
              ? `${3 + (unit.extraTables?.length ?? 0)}. Συχνές Παρανοήσεις & Κρίσιμα Σημεία`
              : `${3 + (unit.extraTables?.length ?? 0)}. Οι ${unit.traps.length} Κλασικές Παγίδες Πανελλαδικών Εξετάσεων`}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-1">
            {isDsUnit
              ? 'Βασικά σημεία προσοχής και συνήθεις παρανοήσεις στις δομές δεδομένων.'
              : 'Συχνά συντακτικά και λογικά λάθη που κοστίζουν μονάδες στη ΓΛΩΣΣΑ.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-stretch">
          {unit.traps.map((trap) => (
            <article
              key={trap.title}
              className="min-w-0 h-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/75 dark:bg-slate-950/55 p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <h3 className="font-display text-[15px] font-bold text-slate-950 dark:text-white leading-snug">
                  {trap.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {trap.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5 items-stretch pt-1">
                <div className="min-w-0 h-full flex flex-col rounded-lg border border-rose-300/90 dark:border-rose-800/75 bg-rose-50/85 dark:bg-rose-950/30 p-3">
                  <div className="flex items-center gap-1.5 text-[13px] font-bold text-rose-700 dark:text-rose-300 pb-1.5 mb-2 border-b border-rose-200/90 dark:border-rose-800/50">
                    <X className="w-3.5 h-3.5 shrink-0" />
                    <span>{trap.badLabel ?? 'Λάθος'}</span>
                  </div>
                  {isDsUnit ? (
                    <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed break-words">
                      {trap.badCode}
                    </p>
                  ) : (
                    <pre className="font-mono text-[13px] text-slate-900 dark:text-slate-100 whitespace-pre-wrap break-words leading-relaxed">
                      {trap.badCode}
                    </pre>
                  )}
                </div>

                <div className="min-w-0 h-full flex flex-col rounded-lg border border-emerald-300/90 dark:border-emerald-800/75 bg-emerald-50/85 dark:bg-emerald-950/30 p-3">
                  <div className="flex items-center gap-1.5 text-[13px] font-bold text-emerald-700 dark:text-emerald-300 pb-1.5 mb-2 border-b border-emerald-200/90 dark:border-emerald-800/50">
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>{trap.goodLabel ?? 'Σωστό'}</span>
                  </div>
                  {isDsUnit ? (
                    <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed break-words">
                      {trap.goodCode}
                    </p>
                  ) : (
                    <pre className="font-mono text-[13px] text-slate-900 dark:text-slate-100 whitespace-pre-wrap break-words leading-relaxed">
                      {trap.goodCode}
                    </pre>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
