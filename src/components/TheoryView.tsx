import React from 'react';
import { Check, X } from 'lucide-react';
import type { UnitContent, UnitId } from '../types/aepp';
import { GlossaCodeViewer } from './GlossaCodeViewer';

interface TheoryViewProps {
  unit: UnitContent;
}

const SchematicFlowchart: React.FC<{ unitId: UnitId }> = ({ unitId }) => {
  if (unitId === 'basics') {
    return (
      <svg
        viewBox="0 0 300 228"
        className="w-full max-w-[290px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματική αναπαράσταση δομής προγράμματος ΓΛΩΣΣΑΣ και θέσεων μνήμης"
      >
        <text x="150" y="16" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-semibold">
          Τμήματα Προγράμματος ΓΛΩΣΣΑΣ
        </text>
        <rect x="20" y="24" width="260" height="28" rx="6" className="fill-sky-50 dark:fill-sky-950/50 stroke-sky-500 stroke-[1.6]" />
        <text x="150" y="38" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-mono font-bold">
          1. ΠΡΟΓΡΑΜΜΑ + ΣΤΑΘΕΡΕΣ + ΜΕΤΑΒΛΗΤΕΣ
        </text>

        <rect x="20" y="58" width="260" height="34" rx="6" className="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500 stroke-[1.6]" />
        <text x="150" y="75" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-mono font-bold">
          2. ΑΡΧΗ ... εντολές ... ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ
        </text>

        <text x="150" y="110" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-semibold">
          4 Τύποι Μεταβλητών (Κουτιά Μνήμης)
        </text>
        {[
          { lbl: 'ΑΚΕΡΑΙΕΣ', val: '42', x: 20 },
          { lbl: 'ΠΡΑΓΜ.', val: '3.14', x: 87 },
          { lbl: 'ΧΑΡΑΚΤ.', val: "'ΑΒ'", x: 154 },
          { lbl: 'ΛΟΓΙΚΕΣ', val: 'ΑΛΗΘΗΣ', x: 221 },
        ].map((cell) => (
          <g key={cell.lbl}>
            <rect
              x={cell.x}
              y="120"
              width="59"
              height="44"
              rx="6"
              className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.6]"
            />
            <text x={cell.x + 29.5} y="138" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-mono font-bold">
              {cell.val}
            </text>
            <text x={cell.x + 29.5} y="154" textAnchor="middle" dominantBaseline="middle" className="fill-slate-500 dark:fill-slate-400 text-[8px] font-semibold">
              {cell.lbl}
            </text>
          </g>
        ))}

        <rect x="20" y="176" width="260" height="40" rx="7" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="150" y="191" textAnchor="middle" dominantBaseline="middle" className="fill-slate-800 dark:fill-slate-200 text-[9.5px] font-mono font-semibold">
          8 Συναρτήσεις: Α_Μ, Τ_Ρ, Α_Τ, ΗΜ, ΣΥΝ, ΕΦ, ΛΟΓ, Ε
        </text>
        <text x="150" y="206" textAnchor="middle" dominantBaseline="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">
          Δεκαδική τελεία (.) · Συμβολοσειρές ('...') · Σχόλια (!)
        </text>
      </svg>
    );
  }

  if (unitId === 'sequence') {
    return (
      <svg
        viewBox="0 0 260 220"
        className="w-full max-w-[260px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής δομής ακολουθίας"
      >
        <defs>
          <marker id="th-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="130" y1="54" x2="130" y2="82" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow)" />
        <line x1="130" y1="122" x2="130" y2="150" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow)" />

        <polygon points="62,16 210,16 198,54 50,54" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="130" y="35" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          ΔΙΑΒΑΣΕ (Είσοδος)
        </text>

        <rect x="46" y="82" width="168" height="40" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="130" y="102" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          Επεξεργασία (←)
        </text>

        <polygon points="62,150 210,150 198,188 50,188" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="130" y="169" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          ΓΡΑΨΕ (Έξοδος)
        </text>
      </svg>
    );
  }

  if (unitId === 'simple-if') {
    return (
      <svg
        viewBox="0 0 280 220"
        className="w-full max-w-[280px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής απλής δομής επιλογής"
      >
        <defs>
          <marker id="th-arrow-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="125" y1="10" x2="125" y2="34" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-s)" />
        <polyline points="175,68 220,68 220,108" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-s)" />
        <polyline points="220,152 220,184 125,184 125,204" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-s)" />
        <polyline points="75,68 38,68 38,184 125,184" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        <text x="198" y="58" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-bold">
          ✓ Αληθής
        </text>
        <text x="55" y="58" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10.5px] font-bold">
          ✕ Ψευδής
        </text>

        <polygon points="125,34 175,68 125,102 75,68" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="125" y="68" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          συνθήκη
        </text>

        <rect x="170" y="108" width="100" height="44" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="220" y="130" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές
        </text>
      </svg>
    );
  }

  if (unitId === 'compound-if') {
    return (
      <svg
        viewBox="0 0 300 220"
        className="w-full max-w-[300px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής σύνθετης δομής επιλογής"
      >
        <defs>
          <marker id="th-arrow-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="150" y1="10" x2="150" y2="34" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-c)" />
        <polyline points="200,68 242,68 242,108" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-c)" />
        <polyline points="242,152 242,184 150,184 150,204" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-c)" />
        <polyline points="100,68 58,68 58,108" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-c)" />
        <polyline points="58,152 58,184 150,184" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        <text x="220" y="58" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-bold">
          ✓ Αληθής
        </text>
        <text x="80" y="58" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10.5px] font-bold">
          ✕ Ψευδής
        </text>

        <polygon points="150,34 200,68 150,102 100,68" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="150" y="68" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          συνθήκη
        </text>

        <rect x="192" y="108" width="100" height="44" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="242" y="130" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές_Αληθής
        </text>

        <rect x="8" y="108" width="100" height="44" className="fill-rose-50/70 dark:fill-rose-950/30 stroke-rose-600 dark:stroke-rose-400 stroke-2" />
        <text x="58" y="130" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές_Ψευδής
        </text>
      </svg>
    );
  }

  if (unitId === 'multi-if') {
    return (
      <svg
        viewBox="0 0 320 265"
        className="w-full max-w-[300px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής πολλαπλής δομής επιλογής"
      >
        <defs>
          <marker id="th-arrow-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="95" y1="6" x2="95" y2="22" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-m)" />
        <line x1="145" y1="48" x2="188" y2="48" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-m)" />
        <polyline points="286,48 306,48 306,242 95,242" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        <line x1="95" y1="74" x2="95" y2="98" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-m)" />
        <line x1="145" y1="126" x2="188" y2="126" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-m)" />
        <line x1="286" y1="126" x2="306" y2="126" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        <line x1="95" y1="152" x2="95" y2="176" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-m)" />
        <line x1="95" y1="218" x2="95" y2="256" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-m)" />

        <text x="166" y="40" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9.5px] font-bold">
          ✓ Αληθής
        </text>
        <text x="166" y="118" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9.5px] font-bold">
          ✓ Αληθής
        </text>
        <text x="64" y="88" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[9.5px] font-bold">
          ✕ Ψευδής
        </text>
        <text x="64" y="166" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[9.5px] font-bold">
          ✕ Ψευδής
        </text>

        <polygon points="95,22 145,48 95,74 45,48" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="95" y="48" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-semibold">
          συνθήκη_1
        </text>

        <rect x="190" y="30" width="96" height="36" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="238" y="48" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-semibold">
          εντολές_1
        </text>

        <polygon points="95,100 145,126 95,152 45,126" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="95" y="126" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-semibold">
          συνθήκη_2
        </text>

        <rect x="190" y="108" width="96" height="36" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="238" y="126" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-semibold">
          εντολές_2
        </text>

        <rect x="37" y="178" width="116" height="40" className="fill-rose-50/70 dark:fill-rose-950/30 stroke-rose-600 dark:stroke-rose-400 stroke-2" />
        <text x="95" y="198" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-semibold">
          εντολές_ν (ΑΛΛΙΩΣ)
        </text>
      </svg>
    );
  }

  if (unitId === 'nested-if') {
    return (
      <svg
        viewBox="0 0 320 260"
        className="w-full max-w-[300px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής εμφωλευμένης δομής επιλογής"
      >
        <defs>
          <marker id="th-arrow-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="126" y1="6" x2="126" y2="24" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-n)" />

        {/* Outer True -> Inner Diamond */}
        <polyline points="178,52 222,52 222,86" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-n)" />
        {/* Outer False -> Left Box */}
        <polyline points="74,52 46,52 46,118" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-n)" />
        <polyline points="46,158 46,226 160,226" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        {/* Inner True -> Right Box */}
        <polyline points="268,114 282,114 282,162" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-n)" />
        <polyline points="282,200 282,226 160,226" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        {/* Inner False -> Mid Box */}
        <polyline points="176,114 156,114 156,162" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-n)" />
        <line x1="156" y1="200" x2="156" y2="250" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-n)" />

        <text x="200" y="44" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9.5px] font-bold">
          ✓ Αληθής
        </text>
        <text x="58" y="44" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[9.5px] font-bold">
          ✕ Ψευδής
        </text>
        <text x="284" y="106" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-bold">
          ✓
        </text>
        <text x="160" y="106" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[9px] font-bold">
          ✕
        </text>

        <polygon points="126,24 178,52 126,80 74,52" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="126" y="52" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">
          συνθήκη_1
        </text>

        <rect x="8" y="120" width="76" height="38" className="fill-rose-50/70 dark:fill-rose-950/30 stroke-rose-600 dark:stroke-rose-400 stroke-2" />
        <text x="46" y="139" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">
          εντολές_3
        </text>

        <polygon points="222,88 268,114 222,140 176,114" className="fill-sky-50/70 dark:fill-sky-950/40 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="222" y="114" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[9.5px] font-semibold">
          συνθήκη_2
        </text>

        <rect x="118" y="164" width="76" height="36" className="fill-amber-50/70 dark:fill-amber-950/30 stroke-amber-500 stroke-2" />
        <text x="156" y="182" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">
          εντολές_2
        </text>

        <rect x="242" y="164" width="72" height="36" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="278" y="182" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">
          εντολές_1
        </text>
      </svg>
    );
  }

  if (unitId === 'while-loop') {
    return (
      <svg
        viewBox="0 0 300 242"
        className="w-full max-w-[290px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής δομής επανάληψης ΟΣΟ"
      >
        <defs>
          <marker id="th-arrow-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="150" y1="6" x2="150" y2="34" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-w)" />
        <line x1="150" y1="100" x2="150" y2="128" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-w)" />
        <polyline points="150,172 150,196 42,196 42,20 146,20" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-w)" />
        <polyline points="205,68 258,68 258,214 150,214 150,234" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-w)" />

        <text x="182" y="116" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-bold">
          ✓ Αληθής
        </text>
        <text x="232" y="58" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10.5px] font-bold">
          ✕ Ψευδής
        </text>

        <polygon points="150,34 205,68 150,102 95,68" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="150" y="68" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          συνθήκη
        </text>

        <rect x="95" y="130" width="110" height="42" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="150" y="151" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές σώματος
        </text>
      </svg>
    );
  }

  if (unitId === 'select-case') {
    return (
      <svg
        viewBox="0 0 320 265"
        className="w-full max-w-[300px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής δομής ΕΠΙΛΕΞΕ"
      >
        <defs>
          <marker id="th-arrow-sc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="95" y1="6" x2="95" y2="22" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-sc)" />
        <line x1="150" y1="48" x2="188" y2="48" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-sc)" />
        <polyline points="286,48 306,48 306,242 95,242" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        <line x1="95" y1="74" x2="95" y2="98" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-sc)" />
        <line x1="150" y1="126" x2="188" y2="126" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-sc)" />
        <line x1="286" y1="126" x2="306" y2="126" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" />

        <line x1="95" y1="152" x2="95" y2="176" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-sc)" />
        <line x1="95" y1="218" x2="95" y2="256" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-sc)" />

        <text x="169" y="40" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9.5px] font-bold">
          ✓ Αληθής
        </text>
        <text x="169" y="118" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9.5px] font-bold">
          ✓ Αληθής
        </text>
        <text x="61" y="88" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[9.5px] font-bold">
          ✕ Ψευδής
        </text>
        <text x="61" y="166" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[9.5px] font-bold">
          ✕ Ψευδής
        </text>

        <polygon points="95,22 150,48 95,74 40,48" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="95" y="48" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[9.5px] font-semibold">
          έκφ = τιμές_1
        </text>

        <rect x="190" y="30" width="96" height="36" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="238" y="48" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-semibold">
          εντολές_1
        </text>

        <polygon points="95,100 150,126 95,152 40,126" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="95" y="126" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[9.5px] font-semibold">
          έκφ = τιμές_2
        </text>

        <rect x="190" y="108" width="96" height="36" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="238" y="126" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-semibold">
          εντολές_2
        </text>

        <rect x="33" y="178" width="124" height="40" className="fill-rose-50/70 dark:fill-rose-950/30 stroke-rose-600 dark:stroke-rose-400 stroke-2" />
        <text x="95" y="198" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">
          εντολές_αλλιώς
        </text>
      </svg>
    );
  }

  if (unitId === 'repeat-loop') {
    return (
      <svg
        viewBox="0 0 300 242"
        className="w-full max-w-[290px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής δομής επανάληψης ΜΕΧΡΙΣ_ΟΤΟΥ"
      >
        <defs>
          <marker id="th-arrow-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="150" y1="6" x2="150" y2="38" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-r)" />
        <line x1="150" y1="82" x2="150" y2="112" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-r)" />
        <polyline points="95,148 42,148 42,22 146,22" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-r)" />
        <line x1="150" y1="184" x2="150" y2="232" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-r)" />

        <text x="68" y="138" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10.5px] font-bold">
          ✕ Ψευδής
        </text>
        <text x="184" y="206" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-bold">
          ✓ Αληθής
        </text>

        <rect x="95" y="40" width="110" height="42" className="fill-sky-50/70 dark:fill-sky-950/30 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="150" y="61" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          εντολές σώματος
        </text>

        <polygon points="150,114 205,148 150,182 95,148" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="150" y="148" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          συνθήκη
        </text>
      </svg>
    );
  }

  if (unitId === 'for-loop') {
    return (
      <svg
        viewBox="0 0 300 242"
        className="w-full max-w-[290px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματικό διάγραμμα ροής δομής επανάληψης ΓΙΑ"
      >
        <defs>
          <marker id="th-arrow-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>
        <line x1="150" y1="6" x2="150" y2="26" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-f)" />
        <line x1="150" y1="88" x2="150" y2="112" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-f)" />
        <line x1="150" y1="150" x2="150" y2="170" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-f)" />
        <polyline points="150,204 150,218 38,218 38,16 146,16" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-f)" />
        <polyline points="205,58 260,58 260,228 150,228 150,238" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-2" markerEnd="url(#th-arrow-f)" />

        <text x="180" y="102" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">
          ✓ Εντός ορίων
        </text>
        <text x="233" y="48" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10px] font-bold">
          ✕ Λήξη
        </text>

        <polygon points="150,28 205,58 150,88 95,58" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="150" y="58" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-semibold">
          i εντός ορίων
        </text>

        <rect x="95" y="114" width="110" height="36" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="150" y="132" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-semibold">
          εντολές σώματος
        </text>

        <rect x="95" y="170" width="110" height="32" className="fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600 stroke-2" />
        <text x="150" y="186" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">
          i ← i + βήμα
        </text>
      </svg>
    );
  }

  if (unitId === 'array-bin-search') {
    return (
      <svg
        viewBox="0 0 300 220"
        className="w-full max-w-[290px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματική αναπαράσταση δυαδικής αναζήτησης"
      >
        <text x="150" y="20" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-semibold">
          Ταξινομημένος πίνακας Α[7]
        </text>
        {[5, 12, 19, 27, 34, 48, 60].map((val, idx) => {
          const x = 18 + idx * 38;
          const isMid = idx === 3;
          const isDiscarded = idx < 3;
          return (
            <g key={val} opacity={isDiscarded ? 0.35 : 1}>
              <rect
                x={x}
                y="46"
                width="34"
                height="36"
                rx="6"
                className={
                  isMid
                    ? 'fill-sky-50 dark:fill-sky-950/60 stroke-sky-600 dark:stroke-sky-400 stroke-2'
                    : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.8]'
                }
              />
              <text x={x + 17} y="64" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-mono font-bold">
                {val}
              </text>
              <text x={x + 17} y="96" textAnchor="middle" className="fill-slate-400 dark:fill-slate-500 text-[9.5px] font-mono">
                [{idx + 1}]
              </text>
            </g>
          );
        })}
        <text x="149" y="38" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[10px] font-mono font-bold">
          μέση = 4
        </text>
        <text x="187" y="114" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-mono font-bold">
          αρχή
        </text>
        <text x="263" y="114" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[10px] font-mono font-bold">
          τέλος
        </text>
        <rect x="26" y="134" width="248" height="62" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="150" y="156" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">
          μέση ← (αρχή + τέλος) DIV 2
        </text>
        <text x="150" y="177" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">
          Α[μέση] &lt; x → αρχή ← μέση + 1
        </text>
      </svg>
    );
  }

  if (unitId === 'array-bubble-sort') {
    return (
      <svg
        viewBox="0 0 300 220"
        className="w-full max-w-[290px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματική αναπαράσταση ταξινόμησης φυσαλίδας"
      >
        <text x="150" y="20" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-semibold">
          Σύγκριση γειτονικών Α[j-1] &gt; Α[j]
        </text>
        {[14, 42, 19, 31, 55].map((val, idx) => {
          const x = 32 + idx * 48;
          const isSwap = idx === 1 || idx === 2;
          const isSorted = idx === 4;
          return (
            <g key={val}>
              <rect
                x={x}
                y="54"
                width="42"
                height="42"
                rx="7"
                className={
                  isSwap
                    ? 'fill-amber-50 dark:fill-amber-950/50 stroke-amber-500 stroke-2'
                    : isSorted
                      ? 'fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500 stroke-2'
                      : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.8]'
                }
              />
              <text x={x + 21} y="75" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-mono font-bold">
                {val}
              </text>
              <text x={x + 21} y="110" textAnchor="middle" className="fill-slate-400 dark:fill-slate-500 text-[9.5px] font-mono">
                [{idx + 1}]
              </text>
            </g>
          );
        })}
        <path d="M 101 50 Q 125 28 149 50" fill="none" className="stroke-amber-500 stroke-2" />
        <text x="125" y="34" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10.5px] font-bold">
          ⇄ 42 &gt; 19
        </text>
        <rect x="26" y="132" width="248" height="66" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="150" y="153" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-mono">
          προσ ← Α[j-1] : Α[j-1] ← Α[j]
        </text>
        <text x="150" y="174" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-semibold">
          Το μεγαλύτερο στοιχείο «ανεβαίνει» στο τέλος
        </text>
      </svg>
    );
  }

  if (unitId === 'array-seq-search') {
    return (
      <svg
        viewBox="0 0 300 220"
        className="w-full max-w-[290px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματική αναπαράσταση σειριακής αναζήτησης"
      >
        <text x="150" y="20" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-semibold">
          Σάρωση από τη θέση 1 έως να βρεθεί το x
        </text>
        {[14, 7, 23, 9, 41].map((val, idx) => {
          const x = 32 + idx * 48;
          const isMatch = idx === 2;
          const isChecked = idx < 2;
          return (
            <g key={val}>
              <rect
                x={x}
                y="56"
                width="42"
                height="42"
                rx="7"
                className={
                  isMatch
                    ? 'fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-600 dark:stroke-emerald-400 stroke-2'
                    : isChecked
                      ? 'fill-rose-50/70 dark:fill-rose-950/30 stroke-rose-400 dark:stroke-rose-600 stroke-[1.8]'
                      : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.8]'
                }
              />
              <text x={x + 21} y="77" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-mono font-bold">
                {val}
              </text>
              <text x={x + 21} y="112" textAnchor="middle" className="fill-slate-400 dark:fill-slate-500 text-[9.5px] font-mono">
                [{idx + 1}]
              </text>
            </g>
          );
        })}
        <text x="53" y="45" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10px] font-bold">✕</text>
        <text x="101" y="45" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10px] font-bold">✕</text>
        <text x="149" y="45" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-bold">✓ i=3</text>
        <rect x="26" y="134" width="248" height="62" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="150" y="156" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-mono">
          ΟΣΟ i &lt;= Ν ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ
        </text>
        <text x="150" y="177" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-semibold">
          Όταν Α[i] = x → βρέθηκε ← ΑΛΗΘΗΣ
        </text>
      </svg>
    );
  }

  if (unitId === 'array-stack') {
    return (
      <svg
        viewBox="0 0 300 220"
        className="w-full max-w-[290px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματική αναπαράσταση στοίβας LIFO"
      >
        <text x="150" y="18" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-semibold">
          Στοίβα ΣΤ[5] (LIFO: Last-In, First-Out)
        </text>
        <text x="90" y="37" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">
          ↓ Push (Ώθηση)
        </text>
        <text x="206" y="37" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[10px] font-bold">
          ↑ Pop (Απώθηση)
        </text>
        <polyline
          points="95,46 95,182 205,182 205,46"
          fill="none"
          className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]"
        />
        {[
          { slot: 4, val: '—', empty: true },
          { slot: 3, val: '35', isTop: true },
          { slot: 2, val: '20' },
          { slot: 1, val: '10' },
        ].map((item, idx) => {
          const y = 52 + idx * 31;
          return (
            <g key={item.slot}>
              <rect
                x="104"
                y={y}
                width="92"
                height="26"
                rx="5"
                className={
                  item.isTop
                    ? 'fill-sky-50 dark:fill-sky-950/60 stroke-sky-600 dark:stroke-sky-400 stroke-2'
                    : item.empty
                      ? 'fill-slate-100/60 dark:fill-slate-900/40 stroke-slate-300 dark:stroke-slate-700 stroke-1'
                      : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.6]'
                }
              />
              <text x="150" y={y + 13} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-mono font-bold">
                {item.val}
              </text>
              <text x="76" y={y + 13} textAnchor="end" dominantBaseline="middle" className="fill-slate-400 dark:fill-slate-500 text-[9.5px] font-mono">
                ΣΤ[{item.slot}]
              </text>
            </g>
          );
        })}
        <text x="220" y="96" className="fill-sky-600 dark:fill-sky-400 text-[10.5px] font-mono font-bold">
          ← top = 3
        </text>
        <text x="150" y="205" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px] font-mono">
          top ← top + 1 (Push) · top ← top - 1 (Pop)
        </text>
      </svg>
    );
  }

  if (unitId === 'array-queue') {
    return (
      <svg
        viewBox="0 0 300 220"
        className="w-full max-w-[290px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματική αναπαράσταση ουράς FIFO"
      >
        <text x="150" y="18" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-semibold">
          Ουρά ΟΥ[5] (FIFO: First-In, First-Out)
        </text>
        <text x="64" y="42" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9.5px] font-bold">
          ← Dequeue
        </text>
        <text x="236" y="42" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[9.5px] font-bold">
          Enqueue ←
        </text>
        {[
          { slot: 1, val: '—', active: false },
          { slot: 2, val: '20', active: true, label: 'front' },
          { slot: 3, val: '35', active: true },
          { slot: 4, val: '50', active: true, label: 'rear' },
          { slot: 5, val: '—', active: false },
        ].map((item, idx) => {
          const x = 32 + idx * 48;
          return (
            <g key={item.slot} opacity={item.active ? 1 : 0.45}>
              <rect
                x={x}
                y="62"
                width="42"
                height="40"
                rx="6"
                className={
                  item.label === 'front'
                    ? 'fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-600 dark:stroke-emerald-400 stroke-2'
                    : item.label === 'rear'
                      ? 'fill-sky-50 dark:fill-sky-950/50 stroke-sky-600 dark:stroke-sky-400 stroke-2'
                      : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.6]'
                }
              />
              <text x={x + 21} y="82" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-mono font-bold">
                {item.val}
              </text>
              <text x={x + 21} y="116" textAnchor="middle" className="fill-slate-400 dark:fill-slate-500 text-[9.5px] font-mono">
                [{item.slot}]
              </text>
              {item.label && (
                <text
                  x={x + 21}
                  y="132"
                  textAnchor="middle"
                  className={
                    item.label === 'front'
                      ? 'fill-emerald-600 dark:fill-emerald-400 text-[9.5px] font-mono font-bold'
                      : 'fill-sky-600 dark:fill-sky-400 text-[9.5px] font-mono font-bold'
                  }
                >
                  {item.label}
                </text>
              )}
            </g>
          );
        })}
        <rect x="16" y="146" width="128" height="58" rx="8" className="fill-white dark:fill-slate-900 stroke-sky-500/50 dark:stroke-sky-400/50 stroke-[1.4]" />
        <text x="80" y="160" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[8.5px] font-semibold">
          Enqueue (Εισαγωγή)
        </text>
        <text x="80" y="176" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[9px] font-mono font-semibold">
          rear ← rear + 1
        </text>
        <text x="80" y="191" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[9px] font-mono font-semibold">
          ΟΥ[rear] ← χ
        </text>
        <rect x="156" y="146" width="128" height="58" rx="8" className="fill-white dark:fill-slate-900 stroke-emerald-500/50 dark:stroke-emerald-400/50 stroke-[1.4]" />
        <text x="220" y="160" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[8.5px] font-semibold">
          Dequeue (Εξαγωγή)
        </text>
        <text x="220" y="176" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-mono font-semibold">
          εξ ← ΟΥ[front]
        </text>
        <text x="220" y="191" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-mono font-semibold">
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
                    ? ['ΓΙΑ κ = 1..Μ · ΓΙΑ i = 2..Ν · ΓΙΑ j = Ν..i', 'Σύγκριση & αντιμετάθεση γειτονικών']
                    : ['ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ', 'ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν → επεξεργασία Α[i, j]'];

    const sampleMatrix = [
      [14, 29, 8],
      [35, 12, 41],
      [7, 23, 19],
    ];

    return (
      <svg
        viewBox="0 0 300 220"
        className="w-full max-w-[310px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματικό διάγραμμα δισδιάστατου πίνακα"
      >
        <text x="150" y="18" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-semibold">
          Δισδιάστατος Πίνακας Α[3, 3]
        </text>
        {[1, 2, 3].map((col, cIdx) => (
          <text
            key={col}
            x={96 + cIdx * 42}
            y="36"
            textAnchor="middle"
            className="fill-slate-400 dark:fill-slate-500 text-[9.5px] font-mono"
          >
            j={col}
          </text>
        ))}
        {sampleMatrix.map((row, rIdx) => (
          <g key={rIdx}>
            <text
              x="58"
              y={58 + rIdx * 34}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-400 dark:fill-slate-500 text-[9.5px] font-mono"
            >
              i={rIdx + 1}
            </text>
            {row.map((val, cIdx) => {
              const x = 77 + cIdx * 42;
              const y = 43 + rIdx * 34;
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
                    width="38"
                    height="30"
                    rx="6"
                    className={
                      isRowSwapTarget || isBubbleActive
                        ? 'fill-amber-50 dark:fill-amber-950/50 stroke-amber-500 stroke-2'
                        : isMainHighlight
                          ? 'fill-sky-50 dark:fill-sky-950/60 stroke-sky-600 dark:stroke-sky-400 stroke-2'
                          : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]'
                    }
                  />
                  <text
                    x={x + 19}
                    y={y + 15}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-slate-900 dark:fill-slate-100 text-[11px] font-mono font-bold"
                  >
                    {val}
                  </text>
                </g>
              );
            })}
          </g>
        ))}
        {unitId === 'matrix-row-swap' && (
          <path d="M 212 58 C 228 58, 228 126, 212 126" fill="none" className="stroke-amber-500 stroke-2" />
        )}
        <rect x="12" y="156" width="276" height="48" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="150" y="173" textAnchor="middle" dominantBaseline="middle" className="fill-slate-800 dark:fill-slate-200 text-[9.2px] font-mono font-semibold">
          {matrixFooterLines[0]}
        </text>
        {matrixFooterLines[1] && (
          <text x="150" y="190" textAnchor="middle" dominantBaseline="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.8px] font-medium">
            {matrixFooterLines[1]}
          </text>
        )}
      </svg>
    );
  }

  if (unitId === 'sub-functions') {
    return (
      <svg
        viewBox="0 0 300 220"
        className="w-full max-w-[290px] h-auto block mx-auto"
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
        <text x="150" y="18" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-semibold">
          Κλήση Συνάρτησης (1 Τιμή Επιστροφής)
        </text>
        <rect x="14" y="42" width="118" height="90" rx="8" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="73" y="60" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold">
          ΠΡΟΓΡΑΜΜΑ
        </text>
        <text x="73" y="84" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10px] font-mono">
          αποτ ← Φ(x)
        </text>
        <text x="73" y="108" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px]">
          Κλήση μέσα σε έκφραση
        </text>

        <rect x="168" y="42" width="118" height="90" rx="8" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-600 dark:stroke-emerald-400 stroke-2" />
        <text x="227" y="60" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold">
          ΣΥΝΑΡΤΗΣΗ Φ(π)
        </text>
        <text x="227" y="84" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10px] font-mono">
          Φ ← έκφραση
        </text>
        <text x="227" y="108" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px]">
          Εκχώρηση στο όνομα
        </text>

        <path d="M 134 70 L 164 70" fill="none" className="stroke-sky-500 stroke-2" markerEnd="url(#th-arrow-fn)" />
        <text x="150" y="62" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[9px] font-bold">
          τιμή x
        </text>

        <path d="M 164 106 L 134 106" fill="none" className="stroke-emerald-500 stroke-2" markerEnd="url(#th-arrow-fn-ret)" />
        <text x="150" y="122" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-bold">
          1 τιμή
        </text>

        <rect x="18" y="152" width="264" height="50" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="150" y="171" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[9.5px] font-mono font-semibold">
          ΣΥΝΑΡΤΗΣΗ όνομα(παρ): ΤΥΠΟΣ
        </text>
        <text x="150" y="189" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9.5px] font-mono">
          όνομα ← τιμή  ·  ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ
        </text>
      </svg>
    );
  }

  if (unitId === 'sub-procedures') {
    return (
      <svg
        viewBox="0 0 300 220"
        className="w-full max-w-[290px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματική αναπαράσταση κλήσης Διαδικασίας"
      >
        <defs>
          <marker id="th-arrow-pr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-amber-500" />
          </marker>
        </defs>
        <text x="150" y="18" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-semibold">
          Κλήση Διαδικασίας (0, 1 ή Πολλά Αποτελέσματα)
        </text>
        <rect x="14" y="42" width="118" height="90" rx="8" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-2" />
        <text x="73" y="60" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold">
          ΠΡΟΓΡΑΜΜΑ
        </text>
        <text x="73" y="84" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[9.5px] font-mono">
          ΚΑΛΕΣΕ Δ(α, β)
        </text>
        <text x="73" y="108" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px]">
          Αυτόνομη εντολή
        </text>

        <rect x="168" y="42" width="118" height="90" rx="8" className="fill-amber-50/70 dark:fill-amber-950/30 stroke-amber-500 stroke-2" />
        <text x="227" y="60" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-bold">
          ΔΙΑΔΙΚΑΣΙΑ Δ(x, y)
        </text>
        <text x="227" y="84" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[9.5px] font-mono">
          x ↔ α  ·  y ↔ β
        </text>
        <text x="227" y="108" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px]">
          Επικοινωνία με αναφορά
        </text>

        <path d="M 134 74 L 164 74" fill="none" className="stroke-amber-500 stroke-2" markerEnd="url(#th-arrow-pr)" />
        <path d="M 164 98 L 134 98" fill="none" className="stroke-amber-500 stroke-2" markerEnd="url(#th-arrow-pr)" />
        <text x="150" y="116" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9px] font-bold">
          αναφορά
        </text>

        <rect x="10" y="152" width="280" height="50" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="150" y="171" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[9.2px] font-mono font-semibold">
          ΔΙΑΔΙΚΑΣΙΑ όνομα(π1, π2, ...)
        </text>
        <text x="150" y="189" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[8.8px] font-mono">
          ΚΑΛΕΣΕ όνομα(ο1, ο2, ...) · ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ
        </text>
      </svg>
    );
  }

  if (unitId === 'ds-lists') {
    return (
      <svg
        viewBox="0 0 300 220"
        className="w-full max-w-[290px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματική αναπαράσταση συνδεδεμένης λίστας"
      >
        <defs>
          <marker id="th-arrow-list" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-sky-500" />
          </marker>
        </defs>
        <text x="150" y="18" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-semibold">
          Συνδεδεμένη Λίστα (Κόμβος = Δεδομένα | Δείκτης)
        </text>
        <text x="48" y="48" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[10px] font-bold">
          Κεφαλή ↓
        </text>
        {[45, 8, 67].map((val, idx) => {
          const x = 18 + idx * 84;
          return (
            <g key={val}>
              <rect x={x} y="58" width="60" height="36" rx="6" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-sky-400 stroke-[1.8]" />
              <line x1={x + 38} y1="58" x2={x + 38} y2="94" className="stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
              <text x={x + 19} y="76" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">
                {val}
              </text>
              <text x={x + 49} y="76" textAnchor="middle" dominantBaseline="middle" className="fill-slate-400 text-[10px] font-bold">
                {idx === 2 ? '●' : '•'}
              </text>
              {idx < 2 && (
                <line x1={x + 60} y1="76" x2={x + 82} y2="76" className="stroke-sky-500 stroke-2" markerEnd="url(#th-arrow-list)" />
              )}
            </g>
          );
        })}
        <text x="276" y="76" textAnchor="middle" dominantBaseline="middle" className="fill-slate-400 text-[9.5px] font-semibold">
          Τέλος
        </text>
        <rect x="12" y="126" width="276" height="66" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="150" y="149" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[9.3px] font-semibold">
          Διάσπαρτοι κόμβοι στη μνήμη συνδεδεμένοι με δείκτες
        </text>
        <text x="150" y="171" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9.5px] font-semibold">
          Διπλή Λίστα: Κεφαλή ↔ Κόμβοι ↔ Ουρά
        </text>
      </svg>
    );
  }

  if (unitId === 'ds-trees') {
    return (
      <svg
        viewBox="0 0 300 220"
        className="w-full max-w-[290px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματική αναπαράσταση δυαδικού δένδρου"
      >
        <text x="150" y="16" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-semibold">
          Δυαδικό Δένδρο (Ρίζα · Κόμβοι · Φύλλα)
        </text>
        <line x1="150" y1="48" x2="92" y2="92" className="stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />
        <line x1="150" y1="48" x2="208" y2="92" className="stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />
        <line x1="92" y1="92" x2="60" y2="140" className="stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />
        <line x1="92" y1="92" x2="124" y2="140" className="stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />
        <line x1="208" y1="92" x2="240" y2="140" className="stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />

        {[
          { x: 150, y: 48, lbl: '50', root: true },
          { x: 92, y: 92, lbl: '30' },
          { x: 208, y: 92, lbl: '70' },
          { x: 60, y: 140, lbl: '20', leaf: true },
          { x: 124, y: 140, lbl: '40', leaf: true },
          { x: 240, y: 140, lbl: '80', leaf: true },
        ].map((n) => (
          <g key={n.lbl}>
            <circle
              cx={n.x}
              cy={n.y}
              r="16"
              className={
                n.root
                  ? 'fill-sky-50 dark:fill-sky-950/60 stroke-sky-600 dark:stroke-sky-400 stroke-2'
                  : n.leaf
                    ? 'fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500 stroke-[1.8]'
                    : 'fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]'
              }
            />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-bold">
              {n.lbl}
            </text>
          </g>
        ))}
        <text x="195" y="48" dominantBaseline="middle" className="fill-sky-600 dark:fill-sky-400 text-[9.5px] font-bold">
          ← Ρίζα
        </text>
        <text x="14" y="140" dominantBaseline="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-semibold">
          Φύλλα
        </text>
        <rect x="12" y="168" width="276" height="42" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="150" y="189" textAnchor="middle" dominantBaseline="middle" className="fill-slate-800 dark:fill-slate-200 text-[9.3px] font-semibold">
          1 γονέας ανά κόμβο · ΔΔΑ: Αριστερά &lt; Ρίζα &lt; Δεξιά
        </text>
      </svg>
    );
  }

  if (unitId === 'ds-graphs') {
    return (
      <svg
        viewBox="0 0 300 220"
        className="w-full max-w-[290px] h-auto block mx-auto"
        role="img"
        aria-label="Σχηματική αναπαράσταση γράφου"
      >
        <defs>
          <marker id="th-arrow-gr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-sky-500" />
          </marker>
        </defs>
        <text x="150" y="16" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-semibold">
          Γράφος: Κορυφές &amp; Ακμές (Χωρίς Ρίζα)
        </text>

        {/* Left: Undirected (Facebook) */}
        <text x="76" y="34" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-bold">
          Μη Κατευθυνόμενος
        </text>
        <line x1="46" y1="68" x2="106" y2="68" className="stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />
        <line x1="46" y1="68" x2="76" y2="124" className="stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />
        <line x1="106" y1="68" x2="76" y2="124" className="stroke-emerald-500 stroke-2" />
        {[
          { x: 46, y: 68, lbl: 'A' },
          { x: 106, y: 68, lbl: 'B' },
          { x: 76, y: 124, lbl: 'Γ' },
        ].map((n) => (
          <g key={`u-${n.lbl}`}>
            <circle cx={n.x} cy={n.y} r="14" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]" />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-bold">
              {n.lbl}
            </text>
          </g>
        ))}

        {/* Divider */}
        <line x1="150" y1="36" x2="150" y2="144" className="stroke-slate-300 dark:stroke-slate-700 stroke-1" strokeDasharray="3 3" />

        {/* Right: Directed (Twitter / WWW) */}
        <text x="224" y="34" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[9px] font-bold">
          Κατευθυνόμενος
        </text>
        <line x1="208" y1="68" x2="239" y2="68" className="stroke-sky-500 stroke-[1.8]" markerEnd="url(#th-arrow-gr)" />
        <line x1="247" y1="81" x2="231" y2="110" className="stroke-sky-500 stroke-[1.8]" markerEnd="url(#th-arrow-gr)" />
        <line x1="217" y1="110" x2="201" y2="81" className="stroke-sky-500 stroke-[1.8]" markerEnd="url(#th-arrow-gr)" />
        {[
          { x: 194, y: 68, lbl: 'R' },
          { x: 254, y: 68, lbl: 'Q' },
          { x: 224, y: 124, lbl: 'Z' },
        ].map((n) => (
          <g key={`d-${n.lbl}`}>
            <circle cx={n.x} cy={n.y} r="14" className="fill-sky-50 dark:fill-sky-950/50 stroke-sky-500 stroke-[1.8]" />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-bold">
              {n.lbl}
            </text>
          </g>
        ))}

        <rect x="12" y="164" width="276" height="44" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
        <text x="150" y="186" textAnchor="middle" dominantBaseline="middle" className="fill-slate-800 dark:fill-slate-200 text-[9.1px] font-semibold">
          Facebook (Αμφίδρομο) · Twitter &amp; WWW (Μονόδρομο →)
        </text>
      </svg>
    );
  }

  // Schematic for array traversal / input / sum / avg / max / min
  const arrayFooterText =
    unitId === 'array-input'
      ? 'ΔΙΑΒΑΣΕ Α[i] για i ← 1 έως Ν'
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
      viewBox="0 0 300 220"
      className="w-full max-w-[290px] h-auto block mx-auto"
      role="img"
      aria-label="Σχηματικό διάγραμμα μονοδιάστατου πίνακα"
    >
      <text x="150" y="20" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-semibold">
        Μονοδιάστατος Πίνακας Α[5]
      </text>
      {[12, 28, 7, 35, 19].map((val, idx) => {
        const x = 32 + idx * 48;
        const isActive = idx === 2;
        return (
          <g key={val}>
            <rect
              x={x}
              y="54"
              width="42"
              height="42"
              rx="7"
              className={
                isActive
                  ? 'fill-sky-50 dark:fill-sky-950/60 stroke-sky-600 dark:stroke-sky-400 stroke-2'
                  : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.8]'
              }
            />
            <text x={x + 21} y="75" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-mono font-bold">
              {val}
            </text>
            <text x={x + 21} y="110" textAnchor="middle" className="fill-slate-400 dark:fill-slate-500 text-[9.5px] font-mono">
              Α[{idx + 1}]
            </text>
          </g>
        );
      })}
      <text x="149" y="42" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[10.5px] font-mono font-bold">
        δείκτης i = 3
      </text>
      <rect x="20" y="134" width="260" height="58" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5]" />
      <text x="150" y="164" textAnchor="middle" dominantBaseline="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-mono font-semibold">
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

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-stretch">
          <div className="md:col-span-7 min-w-0 flex flex-col justify-between gap-3">
            {isDsUnit ? (
              <ul className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-950/60 p-4 space-y-2.5 min-w-0">
                {unit.syntaxCode
                  .split('\n')
                  .map((line) => line.trim())
                  .filter(Boolean)
                  .map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[13.5px] sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200"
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
                <GlossaCodeViewer lines={unit.syntaxCode.split('\n')} />
              </div>
            )}
            <p className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 px-3.5 py-2.5 text-[13.5px] sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {unit.syntaxDescription}
            </p>
          </div>

          <div className="md:col-span-5 min-w-0 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/85 dark:bg-slate-950/65 p-4 flex flex-col">
            <div className="text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-400 text-center pb-2 mb-2 border-b border-slate-200 dark:border-slate-800">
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
            <div className="flex-1 flex items-center justify-center">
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
            <table className="w-full table-auto text-left text-[13px] sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 text-xs sm:text-[13px]">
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
                            ? 'font-mono text-[12.5px] sm:text-[13px] font-semibold text-sky-700 dark:text-sky-300'
                            : 'font-semibold text-slate-900 dark:text-slate-100'
                          : isMono
                            ? 'font-mono text-[12.5px] sm:text-[13px] font-medium text-sky-700 dark:text-sky-300'
                            : 'text-[13px] sm:text-sm';
                      return (
                        <td
                          key={cellIdx}
                          className={`px-3 sm:px-4 py-2.5 align-top leading-relaxed break-words ${cellClasses}`}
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
          <p className="text-[13.5px] sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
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
                <h3 className="font-display text-[15px] sm:text-base font-bold text-slate-950 dark:text-white leading-snug">
                  {trap.title}
                </h3>
                <p className="text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {trap.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5 items-stretch pt-1">
                <div className="min-w-0 h-full flex flex-col rounded-lg border border-rose-300/90 dark:border-rose-800/75 bg-rose-50/85 dark:bg-rose-950/30 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-300 pb-1.5 mb-2 border-b border-rose-200/90 dark:border-rose-800/50">
                    <X className="w-3.5 h-3.5 shrink-0" />
                    <span>{trap.badLabel ?? 'Λάθος'}</span>
                  </div>
                  {isDsUnit ? (
                    <p className="text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed break-words">
                      {trap.badCode}
                    </p>
                  ) : (
                    <pre className="font-mono text-[12.5px] text-slate-900 dark:text-slate-100 whitespace-pre-wrap break-words leading-relaxed">
                      {trap.badCode}
                    </pre>
                  )}
                </div>

                <div className="min-w-0 h-full flex flex-col rounded-lg border border-emerald-300/90 dark:border-emerald-800/75 bg-emerald-50/85 dark:bg-emerald-950/30 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 pb-1.5 mb-2 border-b border-emerald-200/90 dark:border-emerald-800/50">
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>{trap.goodLabel ?? 'Σωστό'}</span>
                  </div>
                  {isDsUnit ? (
                    <p className="text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed break-words">
                      {trap.goodCode}
                    </p>
                  ) : (
                    <pre className="font-mono text-[12.5px] text-slate-900 dark:text-slate-100 whitespace-pre-wrap break-words leading-relaxed">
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
