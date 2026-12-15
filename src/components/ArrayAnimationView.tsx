import React from 'react';
import { ArrowDownToLine, ArrowLeftRight, ArrowUpFromLine, Check, Layers, Search, X } from 'lucide-react';
import type { ArrayCellStatus, ArrayPointer, ArrayVisItem, ArrayVisState } from '../types/aepp';

interface ArrayAnimationViewProps {
  arrayState?: ArrayVisState;
  variant?: 'panel' | 'compact';
  title?: string;
}

const WIDTH_CLASSES: Record<number, string> = {
  1: 'w-full',
  2: 'w-1/2',
  3: 'w-1/3',
  4: 'w-1/4',
  5: 'w-1/5',
  6: 'w-1/6',
  7: 'w-[14.285714%]',
  8: 'w-1/8',
  9: 'w-[11.111111%]',
  10: 'w-[10%]',
  11: 'w-[9.090909%]',
  12: 'w-1/12',
  13: 'w-[7.692308%]',
  14: 'w-[7.142857%]',
  15: 'w-[6.666667%]',
  16: 'w-[6.25%]',
};

const SLOT_TRANSLATE_X = [
  'translate-x-0',
  'translate-x-[100%]',
  'translate-x-[200%]',
  'translate-x-[300%]',
  'translate-x-[400%]',
  'translate-x-[500%]',
  'translate-x-[600%]',
  'translate-x-[700%]',
  'translate-x-[800%]',
  'translate-x-[900%]',
  'translate-x-[1000%]',
  'translate-x-[1100%]',
  'translate-x-[1200%]',
  'translate-x-[1300%]',
  'translate-x-[1400%]',
  'translate-x-[1500%]',
];

const STACK_TRANSLATE_Y = ['translate-y-0', 'translate-y-7', 'translate-y-14'];

const BAR_HEIGHT_CLASSES = [
  'h-5',
  'h-7',
  'h-9',
  'h-11',
  'h-14',
  'h-16',
  'h-20',
  'h-24',
  'h-28',
  'h-32',
];

function getCellStyles(status: ArrayCellStatus = 'default') {
  switch (status) {
    case 'active':
      return {
        box: 'border-sky-500 bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-100 ring-2 ring-sky-500/25',
        bar: 'bg-sky-500 dark:bg-sky-400',
        tag: 'text-sky-700 dark:text-sky-300',
      };
    case 'compare':
      return {
        box: 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 ring-2 ring-amber-500/25',
        bar: 'bg-amber-500 dark:bg-amber-400',
        tag: 'text-amber-700 dark:text-amber-300',
      };
    case 'swap':
      return {
        box: 'border-amber-600 bg-amber-100 dark:bg-amber-900/50 text-amber-950 dark:text-amber-50 ring-2 ring-amber-500/40 scale-[1.03]',
        bar: 'bg-amber-600 dark:bg-amber-400',
        tag: 'text-amber-800 dark:text-amber-200',
      };
    case 'found':
    case 'sorted':
      return {
        box: 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/45 text-emerald-950 dark:text-emerald-100 ring-2 ring-emerald-500/25',
        bar: 'bg-emerald-500 dark:bg-emerald-400',
        tag: 'text-emerald-700 dark:text-emerald-300',
      };
    case 'discarded':
      return {
        box: 'border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/50 text-slate-400 dark:text-slate-600 opacity-45',
        bar: 'bg-slate-300 dark:bg-slate-700 opacity-40',
        tag: 'text-slate-400 dark:text-slate-600',
      };
    default:
      return {
        box: 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100',
        bar: 'bg-slate-400/80 dark:bg-slate-600',
        tag: 'text-slate-500 dark:text-slate-400',
      };
  }
}

function getPointerBadgeClass(tone: ArrayPointer['tone'] = 'sky') {
  switch (tone) {
    case 'emerald':
      return 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950';
    case 'amber':
      return 'bg-amber-500 text-slate-950 dark:bg-amber-400 dark:text-slate-950';
    case 'rose':
      return 'bg-rose-600 text-white dark:bg-rose-500 dark:text-white';
    default:
      return 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950';
  }
}

function getBarHeightClass(items: ArrayVisItem[], value: number | string) {
  const nums = items
    .map((it) => (typeof it.value === 'number' ? it.value : Number(it.value)))
    .filter((v) => !Number.isNaN(v));
  const cur = typeof value === 'number' ? value : Number(value);
  if (nums.length === 0 || Number.isNaN(cur)) {
    return BAR_HEIGHT_CLASSES[4];
  }
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  if (max === min) return BAR_HEIGHT_CLASSES[5];
  const ratio = (cur - min) / (max - min);
  const idx = Math.max(0, Math.min(BAR_HEIGHT_CLASSES.length - 1, Math.round(ratio * (BAR_HEIGHT_CLASSES.length - 1))));
  return BAR_HEIGHT_CLASSES[idx];
}

export const ArrayAnimationView: React.FC<ArrayAnimationViewProps> = ({
  arrayState,
  variant = 'panel',
  title = 'Οπτικοποίηση Πίνακα (ΓΛΩΣΣΑ)',
}) => {
  if (!arrayState) {
    return null;
  }

  const {
    arrayName,
    items,
    secondaryArrayName,
    secondaryItems,
    extraArrays,
    circularInfo,
    pointers = [],
    comparePair,
    swapped,
    target,
    statusText,
    mode = 'traversal',
    stats = [],
  } = arrayState;

  const count = Math.max(1, items.length);
  const widthCls = WIDTH_CLASSES[count] ?? 'w-1/5';

  // Compact inline view inside the Code/Variables column for traversal/input/sum/avg/max/min
  if (variant === 'compact') {
    return (
      <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-700/70 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Μονοδιάστατος Πίνακας {arrayName}[{count}]
          </span>
          {statusText && (
            <span className="text-xs font-mono text-sky-700 dark:text-sky-300">
              {statusText}
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="grid grid-flow-col auto-cols-fr gap-1.5">
            {items.map((item, idx) => {
              const slotIndex = idx + 1;
              const styles = getCellStyles(item.status);
              const matchedPointers = pointers.filter((p) => p.index === slotIndex);
              return (
                <div key={item.id} className="flex flex-col items-center gap-1 min-w-0">
                  <div className="min-h-[18px] flex flex-wrap items-center justify-center gap-1">
                    {matchedPointers.map((p) => (
                      <span
                        key={p.label}
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold leading-none ${getPointerBadgeClass(
                          p.tone
                        )}`}
                      >
                        {p.label}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`w-full rounded-lg border px-1.5 py-1.5 text-center font-mono text-xs sm:text-sm font-semibold tabular-nums transition-all duration-200 motion-reduce:transition-none ${styles.box}`}
                  >
                    {item.value}
                  </div>
                  <span className={`text-[11px] font-mono tabular-nums ${styles.tag}`}>
                    [{slotIndex}]
                  </span>
                </div>
              );
            })}
          </div>

          {secondaryItems && secondaryArrayName && (
            <div className="grid grid-flow-col auto-cols-fr gap-1.5 pt-1">
              {secondaryItems.map((item, idx) => {
                const slotIndex = idx + 1;
                const styles = getCellStyles(item.status);
                return (
                  <div key={item.id} className="flex flex-col items-center gap-0.5 min-w-0">
                    <div
                      className={`w-full rounded-lg border px-1.5 py-1 text-center font-mono text-xs font-semibold tabular-nums transition-all duration-200 motion-reduce:transition-none ${styles.box}`}
                    >
                      {item.value}
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 tabular-nums">
                      {secondaryArrayName}[{slotIndex}]
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Full right-hand animated stage for Sequential Search, Binary Search, Bubble Sort
  const maxStack = Math.max(
    1,
    ...items.map((_, idx) => pointers.filter((p) => p.index === idx + 1).length)
  );
  const pointerAreaHeight =
    maxStack >= 3 ? 'h-20' : maxStack === 2 ? 'h-14' : 'h-8';

  const hasFound = items.some((i) => i.status === 'found');
  const statusBannerStyle = hasFound
    ? 'border-emerald-300 dark:border-emerald-800/70 bg-emerald-50/90 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-200'
    : swapped
      ? 'border-amber-300 dark:border-amber-800/70 bg-amber-50/90 dark:bg-amber-950/35 text-amber-900 dark:text-amber-200'
      : mode === 'bin-search' || mode === 'seq-search'
        ? 'border-sky-200 dark:border-sky-900/70 bg-sky-50/80 dark:bg-sky-950/30 text-sky-900 dark:text-sky-200'
        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200';

  return (
    <div className="flex-1 flex flex-col gap-1.5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {title}
        </h2>
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
          <span>
            {arrayName}[{count}]
          </span>
          {target !== undefined && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-sky-700 dark:text-sky-300">
                Στόχος: {target}
              </span>
            </>
          )}
          {stats.map((st) => (
            <React.Fragment key={st.label}>
              <span aria-hidden="true">·</span>
              <span>
                {st.label}: <strong className="text-slate-700 dark:text-slate-200">{st.value}</strong>
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Interactive Array Animation Canvas */}
      <div className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 p-3 sm:p-4 flex flex-col justify-between gap-3 min-w-0">
        {/* Live Semantic Status Banner */}
        <div
          className={`rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm font-medium flex items-center gap-2 transition-colors duration-200 ${statusBannerStyle}`}
        >
          {hasFound ? (
            <Check className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          ) : swapped ? (
            <ArrowLeftRight className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
          ) : mode === 'seq-search' || mode === 'bin-search' ? (
            <Search className="w-4 h-4 shrink-0 text-sky-600 dark:text-sky-400" />
          ) : mode === 'stack' ? (
            <Layers className="w-4 h-4 shrink-0 text-sky-600 dark:text-sky-400" />
          ) : mode === 'queue' ? (
            <ArrowLeftRight className="w-4 h-4 shrink-0 text-sky-600 dark:text-sky-400" />
          ) : (
            <ArrowLeftRight className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
          )}
          <span>{statusText ?? 'Αναμονή εκτέλεσης βήματος.'}</span>
        </div>

        {/* Vertical LIFO Stack Vessel alongside Array View */}
        {mode === 'stack' && (
          <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/90 p-3 sm:p-3.5 flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-2">
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                  <ArrowDownToLine className="w-3.5 h-3.5" />
                  Push (Ώθηση)
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                  <ArrowUpFromLine className="w-3.5 h-3.5" />
                  Pop (Απώθηση)
                </span>
              </div>
              <div className="w-44 border-x-2 border-b-2 border-slate-400 dark:border-slate-600 rounded-b-xl px-2.5 pt-2 pb-2.5 flex flex-col gap-1.5 bg-slate-50/70 dark:bg-slate-950/50">
                {[...items].reverse().map((item, revIdx) => {
                  const slot = items.length - revIdx;
                  const topPtr = pointers.find((p) => p.label === 'top')?.index ?? 0;
                  const isTop = topPtr === slot;
                  const styles = getCellStyles(item.status);
                  return (
                    <div key={item.id} className="relative flex items-center gap-2">
                      <span className="w-7 text-right font-mono text-[11px] text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
                        [{slot}]
                      </span>
                      <div
                        className={`flex-1 h-8 rounded-md border-2 flex items-center justify-center font-mono text-sm font-bold tabular-nums transition-all duration-200 ${styles.box}`}
                      >
                        {item.value}
                      </div>
                      <span
                        className={`w-11 text-left font-mono text-[10px] font-bold shrink-0 ${
                          isTop
                            ? 'text-sky-600 dark:text-sky-400'
                            : 'text-transparent select-none'
                        }`}
                      >
                        ← top
                      </span>
                    </div>
                  );
                })}
              </div>
              {(pointers.find((p) => p.label === 'top')?.index ?? 0) === 0 && (
                <span className="mt-1.5 text-[11px] font-mono font-semibold text-rose-600 dark:text-rose-400">
                  top = 0 (Άδεια στοίβα)
                </span>
              )}
            </div>

            <div className="max-w-[230px] text-xs text-slate-600 dark:text-slate-300 space-y-1.5 text-center sm:text-left">
              <div className="font-bold text-slate-800 dark:text-slate-100">
                Κανόνας LIFO (Last-In, First-Out)
              </div>
              <p className="leading-relaxed">
                Όλες οι προσθήκες (Push) και εξαγωγές (Pop) εκτελούνται μόνο στην κορυφή <span className="font-mono font-semibold text-sky-600 dark:text-sky-400">top</span> του πίνακα <span className="font-mono">{arrayName}[{count}]</span>.
              </p>
            </div>
          </div>
        )}

        {/* Queue FIFO Entrance/Exit Banner */}
        {mode === 'queue' && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/90 px-3.5 py-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
              <ArrowUpFromLine className="w-3.5 h-3.5 -rotate-90" />
              Εξαγωγή Dequeue (από front)
            </span>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {circularInfo ? 'Κυκλική Ουρά (MOD Ν)' : 'Αρχή FIFO: Πρώτος μέσα → Πρώτος έξω'}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sky-700 dark:text-sky-300">
              Εισαγωγή Enqueue (στο rear)
              <ArrowDownToLine className="w-3.5 h-3.5 rotate-90" />
            </span>
          </div>
        )}

        {/* Circular Queue Ring Diagram (when circularInfo is provided) */}
        {mode === 'queue' && circularInfo && (
          <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/90 p-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <svg
              viewBox="0 0 210 210"
              className="w-44 h-44 shrink-0"
              role="img"
              aria-label={`Κυκλική ουρά ${circularInfo.capacity} θέσεων`}
            >
              <circle
                cx="105"
                cy="105"
                r="72"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="4 4"
                className="text-slate-300 dark:text-slate-700"
              />
              {/* Wrap-around arc indicator between slot N and slot 1 */}
              {circularInfo.wrapped && (
                <path
                  d="M 60 44 A 74 74 0 0 1 112 31"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              )}
              {items.map((item, idx) => {
                const slot = idx + 1;
                const angle = ((idx / Math.max(1, circularInfo.capacity)) * Math.PI * 2) - Math.PI / 2;
                const cx = 105 + Math.cos(angle) * 72;
                const cy = 105 + Math.sin(angle) * 72;
                const isFront = circularInfo.front === slot;
                const isRear = circularInfo.rear === slot;
                const isEmpty = item.value === '—' || item.status === 'discarded';
                const fillCls =
                  item.status === 'found'
                    ? 'fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950 dark:stroke-emerald-400'
                    : item.status === 'compare'
                      ? 'fill-amber-100 stroke-amber-500 dark:fill-amber-950 dark:stroke-amber-400'
                      : isEmpty
                        ? 'fill-slate-100 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
                        : 'fill-sky-100 stroke-sky-500 dark:fill-sky-950 dark:stroke-sky-400';

                return (
                  <g key={item.id}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r="20"
                      strokeWidth={isFront || isRear ? '2.5' : '1.5'}
                      className={fillCls}
                    />
                    <text
                      x={cx}
                      y={cy - 1}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className={`font-mono text-[11px] font-bold ${
                        isEmpty ? 'fill-slate-400 dark:fill-slate-600' : 'fill-slate-900 dark:fill-slate-100'
                      }`}
                    >
                      {item.value}
                    </text>
                    <text
                      x={cx}
                      y={cy + 12}
                      textAnchor="middle"
                      className="font-mono text-[8px] fill-slate-500 dark:fill-slate-400"
                    >
                      [{slot}]
                    </text>
                    {isFront && (
                      <text
                        x={cx}
                        y={cy - 25}
                        textAnchor="middle"
                        className="font-mono text-[9px] font-bold fill-emerald-600 dark:fill-emerald-400"
                      >
                        F
                      </text>
                    )}
                    {isRear && (
                      <text
                        x={cx + (isFront ? 14 : 0)}
                        y={cy + (isFront ? -25 : 29)}
                        textAnchor="middle"
                        className="font-mono text-[9px] font-bold fill-sky-600 dark:fill-sky-400"
                      >
                        R
                      </text>
                    )}
                  </g>
                );
              })}
              <text
                x="105"
                y="99"
                textAnchor="middle"
                className="font-mono text-[11px] font-bold fill-slate-700 dark:fill-slate-200"
              >
                πλ = {circularInfo.count}/{circularInfo.capacity}
              </text>
              <text
                x="105"
                y="115"
                textAnchor="middle"
                className="font-mono text-[9.5px] fill-slate-500 dark:fill-slate-400"
              >
                F={circularInfo.front} · R={circularInfo.rear}
              </text>
            </svg>

            <div className="max-w-[240px] space-y-2 text-xs text-slate-600 dark:text-slate-300 text-center sm:text-left">
              <div className="font-bold text-slate-800 dark:text-slate-100">
                Ανακύκλωση Δεικτών με MOD {circularInfo.capacity}
              </div>
              <p className="leading-relaxed">
                Όταν ο δείκτης φτάσει στη θέση <span className="font-mono font-semibold">{circularInfo.capacity}</span>, επιστρέφει κυκλικά στη θέση <span className="font-mono font-semibold">1</span> μέσω της πράξης <span className="font-mono font-semibold text-sky-700 dark:text-sky-300">(δείκτης MOD {circularInfo.capacity}) + 1</span>.
              </p>
              {circularInfo.formula && (
                <div className="rounded-md border border-sky-200 dark:border-sky-800 bg-sky-50/80 dark:bg-sky-950/40 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-sky-800 dark:text-sky-200">
                  {circularInfo.formula}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Extra Source Arrays (e.g. Sorted Merge Α[N] + Β[M] -> Γ[N+M]) */}
        {extraArrays && extraArrays.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2 border-b border-slate-200 dark:border-slate-700/70">
            {extraArrays.map((extra) => (
              <div
                key={extra.name}
                className="rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/90 p-2.5 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-slate-700 dark:text-slate-200">
                    Πίνακας {extra.name}[{extra.items.length}]
                  </span>
                  {extra.pointer && (
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${getPointerBadgeClass(
                        extra.pointer.tone
                      )}`}
                    >
                      {extra.pointer.label}={extra.pointer.index}
                    </span>
                  )}
                </div>
                <div className="grid grid-flow-col auto-cols-fr gap-1.5">
                  {extra.items.map((it, idx) => {
                    const slot = idx + 1;
                    const styles = getCellStyles(it.status);
                    const isPtr = extra.pointer?.index === slot;
                    return (
                      <div key={it.id} className="flex flex-col items-center gap-0.5 min-w-0">
                        <div
                          className={`w-full h-9 rounded-lg border-2 flex items-center justify-center font-mono text-xs sm:text-sm font-bold tabular-nums transition-all duration-200 ${styles.box}`}
                        >
                          {it.value}
                        </div>
                        <span
                          className={`text-[10px] font-mono tabular-nums ${
                            isPtr ? 'font-bold text-sky-600 dark:text-sky-400' : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {extra.name}[{slot}]
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Main Sliding Stage */}
        <div className="my-auto space-y-2.5 w-full min-w-0 pb-1">
          <div className="w-full min-w-0">
            {/* Sliding Pointers Row */}
            {pointers.length > 0 && (
              <div className={`relative w-full ${pointerAreaHeight} mb-1`}>
                {pointers.map((pointer, pIdx) => {
                  const clampedIdx = Math.max(1, Math.min(count, pointer.index));
                  const slotIdx = clampedIdx - 1;
                  const stackRank = pointers
                    .slice(0, pIdx)
                    .filter((other) => Math.max(1, Math.min(count, other.index)) === clampedIdx)
                    .length;
                  const xCls = SLOT_TRANSLATE_X[slotIdx] ?? 'translate-x-0';
                  const yCls = STACK_TRANSLATE_Y[Math.min(2, stackRank)] ?? 'translate-y-0';

                  return (
                    <div
                      key={pointer.label}
                      className={`absolute left-0 top-0 ${widthCls} px-0.5 sm:px-1 flex justify-center transition-transform duration-300 ease-out motion-reduce:transition-none ${xCls} ${yCls}`}
                    >
                      <span
                        className={`inline-flex items-center gap-1 px-1 sm:px-2 py-0.5 rounded-md ${
                          count >= 8 ? 'text-[9.5px] sm:text-[11px]' : 'text-[10.5px] sm:text-[11px]'
                        } font-mono font-bold whitespace-nowrap shadow-xs ${getPointerBadgeClass(
                          pointer.tone
                        )}`}
                      >
                        {pointer.label}={pointer.index}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Bubble Sort Height Bars (Smoothly gliding by item.id!) */}
            {mode === 'bubble-sort' && !extraArrays?.length && (
              <div className="relative w-full h-36 mb-2">
                {items.map((item, idx) => {
                  const styles = getCellStyles(item.status);
                  const xCls = SLOT_TRANSLATE_X[idx] ?? 'translate-x-0';
                  const barHeight = getBarHeightClass(items, item.value);
                  return (
                    <div
                      key={item.id}
                      className={`absolute left-0 bottom-0 ${widthCls} px-0.5 sm:px-1.5 flex flex-col items-center justify-end transition-transform duration-300 ease-out motion-reduce:transition-none ${xCls}`}
                    >
                      <div
                        className={`w-full max-w-[54px] rounded-t-lg transition-all duration-300 motion-reduce:transition-none ${barHeight} ${styles.bar}`}
                      />
                    </div>
                  );
                })}
              </div>
            )}

            {/* Primary Array Tiles Track (Keyed by item.id for smooth horizontal swaps!) */}
            <div className="relative w-full h-[56px] sm:h-[64px]">
              {items.map((item, idx) => {
                const styles = getCellStyles(item.status);
                const xCls = SLOT_TRANSLATE_X[idx] ?? 'translate-x-0';
                const statusBadge =
                  item.status === 'found'
                    ? '✓'
                    : item.status === 'sorted'
                      ? '✓'
                      : item.status === 'swap'
                        ? '⇄'
                        : item.status === 'discarded'
                          ? '✕'
                          : null;

                return (
                  <div
                    key={item.id}
                    className={`absolute left-0 top-0 ${widthCls} ${
                      count >= 8 ? 'px-0.5 sm:px-1' : 'px-1 sm:px-1.5'
                    } transition-transform duration-300 ease-out motion-reduce:transition-none ${xCls}`}
                  >
                    <div
                      className={`relative h-[52px] sm:h-[60px] rounded-xl border-2 flex flex-col items-center justify-center font-mono font-bold ${
                        count >= 8 ? 'text-xs sm:text-base' : 'text-sm sm:text-lg'
                      } tabular-nums transition-all duration-200 motion-reduce:transition-none ${styles.box}`}
                    >
                      <span>{item.value}</span>
                      {statusBadge && (
                        <span
                          className={`hidden sm:inline absolute top-1 right-1.5 text-[10px] font-bold leading-none ${styles.tag}`}
                          aria-hidden="true"
                        >
                          {statusBadge}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Static 1-based Index Guides (Α[1] .. Α[N]) */}
            <div className="grid grid-flow-col auto-cols-fr w-full mt-1">
              {items.map((_, idx) => {
                const slot = idx + 1;
                const inPair =
                  comparePair && (comparePair[0] === slot || comparePair[1] === slot);
                return (
                  <div
                    key={slot}
                    className={`text-center font-mono ${
                      count >= 8 ? 'text-[9.5px] sm:text-[11px]' : 'text-[10.5px] sm:text-xs'
                    } tabular-nums truncate ${
                      inPair
                        ? 'font-bold text-amber-700 dark:text-amber-300'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {arrayName}[{slot}]
                  </div>
                );
              })}
            </div>

            {/* Secondary Parallel Array Track (e.g. parallel code/grades/prices) */}
            {secondaryItems && secondaryArrayName && (
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700/70">
                <div className="relative w-full h-[48px] sm:h-[52px]">
                  {secondaryItems.map((item, idx) => {
                    const styles = getCellStyles(item.status);
                    const xCls = SLOT_TRANSLATE_X[idx] ?? 'translate-x-0';
                    return (
                      <div
                        key={item.id}
                        className={`absolute left-0 top-0 ${widthCls} ${
                          count >= 8 ? 'px-0.5 sm:px-1' : 'px-1 sm:px-1.5'
                        } transition-transform duration-300 ease-out motion-reduce:transition-none ${xCls}`}
                      >
                        <div
                          className={`h-[44px] sm:h-[48px] rounded-xl border-2 flex items-center justify-center font-mono font-semibold ${
                            count >= 8 ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
                          } tabular-nums transition-all duration-200 motion-reduce:transition-none ${styles.box}`}
                        >
                          {item.value}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="grid grid-flow-col auto-cols-fr w-full mt-1">
                  {secondaryItems.map((_, idx) => (
                    <div
                      key={idx}
                      className="text-center font-mono text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 tabular-nums truncate"
                    >
                      {secondaryArrayName}[{idx + 1}]
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Visual Swap / Comparison Footnote */}
        {comparePair && (
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-300">
            {swapped ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-300">
                <ArrowLeftRight className="w-3.5 h-3.5" />
                Αντιμετάθεση θέσεων [{comparePair[0]}] ⇄ [{comparePair[1]}]
              </span>
            ) : (
              <span>
                Σύγκριση θέσεων [{comparePair[0]}] και [{comparePair[1]}] (χωρίς αλλαγή)
              </span>
            )}
          </div>
        )}
      </div>

      {/* Explicit Semantic Legend (Color + Text/Glyph) */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" aria-hidden="true" />
          {mode === 'stack' || mode === 'queue' ? 'Ενεργό στοιχείο / Δείκτης' : 'Ενεργός δείκτης'}
        </span>
        {mode === 'bubble-sort' ? (
          <>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" aria-hidden="true" />
              Σύγκριση / Αντιμετάθεση (⇄)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" aria-hidden="true" />
              Ταξινομημένο (✓)
            </span>
          </>
        ) : mode === 'stack' || mode === 'queue' ? (
          <>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" aria-hidden="true" />
              Εισαγωγή (✓)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" aria-hidden="true" />
              Εξαγωγή / Σύγκριση
            </span>
            <span className="inline-flex items-center gap-1">
              <X className="w-3 h-3 text-slate-400" aria-hidden="true" />
              Κενή / Αποδεσμευμένη θέση
            </span>
          </>
        ) : (
          <>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" aria-hidden="true" />
              Βρέθηκε (✓)
            </span>
            <span className="inline-flex items-center gap-1">
              <X className="w-3 h-3 text-slate-400" aria-hidden="true" />
              Απορρίφθηκε
            </span>
          </>
        )}
      </div>
    </div>
  );
};
