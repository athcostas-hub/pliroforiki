import React from 'react';
import { ArrowLeftRight, ArrowUpDown, Check, Grid3X3 } from 'lucide-react';
import type { ArrayCellStatus, MatrixVisState } from '../types/aepp';

interface MatrixGridViewProps {
  matrixState?: MatrixVisState;
  title?: string;
}

const GRID_COLS_CLASS: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
};

function getMatrixCellClasses(status: ArrayCellStatus = 'default', isPatternHint = false) {
  switch (status) {
    case 'active':
      return {
        box: 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-sky-950 dark:text-sky-100 ring-2 ring-sky-500/30',
        tag: 'text-sky-700 dark:text-sky-300',
        glyph: null,
      };
    case 'compare':
      return {
        box: 'border-amber-500 bg-amber-50 dark:bg-amber-950/50 text-amber-950 dark:text-amber-100 ring-2 ring-amber-500/30',
        tag: 'text-amber-700 dark:text-amber-300',
        glyph: '?',
      };
    case 'swap':
      return {
        box: 'border-amber-600 bg-amber-100 dark:bg-amber-900/55 text-amber-950 dark:text-amber-50 ring-2 ring-amber-500/45 scale-[1.03]',
        tag: 'text-amber-800 dark:text-amber-200',
        glyph: '⇄',
      };
    case 'found':
    case 'sorted':
      return {
        box: 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 ring-2 ring-emerald-500/30',
        tag: 'text-emerald-700 dark:text-emerald-300',
        glyph: '✓',
      };
    case 'discarded':
      return {
        box: 'border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-slate-900/40 text-slate-400 dark:text-slate-600 opacity-55',
        tag: 'text-slate-400 dark:text-slate-600',
        glyph: null,
      };
    default:
      return {
        box: isPatternHint
          ? 'border-sky-300/80 dark:border-sky-800/80 bg-sky-50/40 dark:bg-sky-950/20 text-slate-900 dark:text-slate-100'
          : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100',
        tag: 'text-slate-400 dark:text-slate-500',
        glyph: null,
      };
  }
}

function isCellInPattern(
  r: number,
  c: number,
  rows: number,
  cols: number,
  pattern?: MatrixVisState['highlightPattern']
): boolean {
  if (!pattern) return false;
  switch (pattern) {
    case 'main-diag':
      return r === c;
    case 'sec-diag':
      return r + c === cols + 1;
    case 'upper-tri':
      return c > r;
    case 'lower-tri':
      return r > c;
    case 'border':
      return r === 1 || r === rows || c === 1 || c === cols;
    default:
      return false;
  }
}

export const MatrixGridView: React.FC<MatrixGridViewProps> = ({
  matrixState,
  title = 'Αναπαράσταση Δισδιάστατου Πίνακα',
}) => {
  if (!matrixState) return null;

  const {
    arrayName,
    rows,
    cols,
    grid,
    rowIds,
    rowLabels,
    colLabels,
    activeRow,
    activeCol,
    pointers = [],
    highlightPattern,
    swapRows,
    swapCols,
    compareCells = [],
    swapped,
    rowSummaries,
    rowSummaryLabel,
    colSummaries,
    colSummaryLabel,
    secondary1DName,
    secondary1DItems,
    statusText,
    mode = 'traversal',
    stats = [],
  } = matrixState;

  const gridColsClass = GRID_COLS_CLASS[cols] ?? 'grid-cols-4';
  const hasSortedOrFound = grid.some((row) =>
    row.some((cell) => cell.status === 'found' || cell.status === 'sorted')
  );

  const bannerClasses = hasSortedOrFound && !swapped && compareCells.length === 0
    ? 'border-emerald-300 dark:border-emerald-800/70 bg-emerald-50/90 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-200'
    : swapped || Boolean(swapRows) || Boolean(swapCols)
      ? 'border-amber-300 dark:border-amber-800/70 bg-amber-50/90 dark:bg-amber-950/35 text-amber-900 dark:text-amber-200'
      : 'border-sky-200 dark:border-sky-900/70 bg-sky-50/80 dark:bg-sky-950/30 text-sky-900 dark:text-sky-200';

  const hasRowSummary = Boolean(rowSummaries && rowSummaries.length > 0);
  const hasColSummary = Boolean(colSummaries && colSummaries.length > 0);

  return (
    <div className="flex-1 flex flex-col gap-3">
      {/* Header + Stats */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {title}
        </h2>
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
          <span>
            {arrayName}[{rows}, {cols}]
          </span>
          {activeRow !== undefined && activeCol !== undefined && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-sky-700 dark:text-sky-300">
                Θέση: [{activeRow}, {activeCol}]
              </span>
            </>
          )}
          {stats.map((st) => (
            <React.Fragment key={st.label}>
              <span aria-hidden="true">·</span>
              <span>
                {st.label}:{' '}
                <strong className="text-slate-700 dark:text-slate-200">{st.value}</strong>
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Interactive Matrix Stage */}
      <div className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4 sm:p-5 flex flex-col justify-between gap-4">
        {/* Status Banner */}
        <div
          className={`rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm font-medium flex items-center gap-2 transition-colors duration-200 ${bannerClasses}`}
        >
          {swapped || swapRows || swapCols ? (
            mode === 'row-swap' || swapRows ? (
              <ArrowUpDown className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
            ) : (
              <ArrowLeftRight className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
            )
          ) : hasSortedOrFound && compareCells.length === 0 ? (
            <Check className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Grid3X3 className="w-4 h-4 shrink-0 text-sky-600 dark:text-sky-400" />
          )}
          <span>{statusText ?? 'Αναμονή εκτέλεσης βήματος.'}</span>
        </div>

        {/* 2D Matrix Table Container */}
        <div className="my-auto overflow-x-auto pb-1">
          <div className="min-w-[340px] max-w-[660px] mx-auto space-y-2">
            {/* Top Column Indices + Pointers Row */}
            <div className="flex items-end gap-2">
              <div className="w-16 sm:w-20 shrink-0 text-right pr-1 text-[11px] font-mono text-slate-400 dark:text-slate-500">
                i \ j
              </div>
              <div className={`flex-1 grid ${gridColsClass} gap-2`}>
                {Array.from({ length: cols }, (_, cIdx) => {
                  const colNum = cIdx + 1;
                  const isActiveCol = activeCol === colNum;
                  const isSwappedCol = Boolean(
                    swapCols && (swapCols[0] === colNum || swapCols[1] === colNum)
                  );
                  const colPtrs = pointers.filter((p) => p.col === colNum && p.row === undefined);

                  return (
                    <div key={colNum} className="flex flex-col items-center gap-1">
                      {colPtrs.map((p) => (
                        <span
                          key={p.label}
                          className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold leading-none ${
                            p.tone === 'amber'
                              ? 'bg-amber-500 text-slate-950'
                              : p.tone === 'emerald'
                                ? 'bg-emerald-600 text-white'
                                : 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                          }`}
                        >
                          {p.label}={colNum}
                        </span>
                      ))}
                      <span
                        className={`text-xs font-mono tabular-nums px-2 py-0.5 rounded ${
                          isSwappedCol
                            ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold'
                            : isActiveCol
                              ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 font-bold'
                              : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {colLabels?.[cIdx] ?? `[${colNum}]`}
                      </span>
                    </div>
                  );
                })}
              </div>
              {hasRowSummary && (
                <div className="w-20 sm:w-24 shrink-0 text-center text-[11px] font-mono font-semibold text-sky-700 dark:text-sky-300">
                  {rowSummaryLabel ?? 'Αποτέλεσμα'}
                </div>
              )}
            </div>

            {/* Matrix Rows */}
            <div className="space-y-2">
              {grid.map((row, rIdx) => {
                const rowNum = rIdx + 1;
                const rowKey = rowIds?.[rIdx] ?? rowNum;
                const isActiveRow = activeRow === rowNum;
                const isSwappedRow = Boolean(
                  swapRows && (swapRows[0] === rowNum || swapRows[1] === rowNum)
                );
                const rowPtrs = pointers.filter((p) => p.row === rowNum && p.col === undefined);

                return (
                  <div
                    key={rowKey}
                    className={`flex items-center gap-2 rounded-xl px-1.5 py-1 transition-all duration-300 motion-reduce:transition-none ${
                      isSwappedRow
                        ? 'bg-amber-500/10 ring-1 ring-amber-500/40'
                        : isActiveRow
                          ? 'bg-sky-500/[0.06] ring-1 ring-sky-500/25'
                          : ''
                    }`}
                  >
                    {/* Row Header */}
                    <div className="w-14 sm:w-18 shrink-0 flex items-center justify-end gap-1">
                      {rowPtrs.map((p) => (
                        <span
                          key={p.label}
                          className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold leading-none ${
                            p.tone === 'amber'
                              ? 'bg-amber-500 text-slate-950'
                              : p.tone === 'emerald'
                                ? 'bg-emerald-600 text-white'
                                : 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                          }`}
                        >
                          {p.label}
                        </span>
                      ))}
                      <span
                        className={`text-xs font-mono tabular-nums px-1.5 py-0.5 rounded ${
                          isSwappedRow
                            ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold'
                            : isActiveRow
                              ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 font-bold'
                              : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {rowLabels?.[rIdx] ?? `[${rowNum}]`}
                      </span>
                    </div>

                    {/* Row Cells */}
                    <div className={`flex-1 grid ${gridColsClass} gap-2`}>
                      {row.map((cell, cIdx) => {
                        const colNum = cIdx + 1;
                        const isCellActive = activeRow === rowNum && activeCol === colNum;
                        const isPatternHint = isCellInPattern(
                          rowNum,
                          colNum,
                          rows,
                          cols,
                          highlightPattern
                        );
                        const styles = getMatrixCellClasses(cell.status, isPatternHint);

                        return (
                          <div
                            key={cell.id}
                            className={`relative min-h-[54px] sm:min-h-[58px] rounded-xl border-2 px-1.5 py-1 flex flex-col items-center justify-center font-mono transition-all duration-200 motion-reduce:transition-none ${
                              styles.box
                            } ${isCellActive ? 'scale-[1.03]' : ''}`}
                          >
                            <span className="text-sm sm:text-base font-bold tabular-nums leading-tight">
                              {cell.value}
                            </span>
                            <span className={`text-[10px] leading-none mt-0.5 ${styles.tag}`}>
                              [{rowNum},{colNum}]
                            </span>
                            {styles.glyph && (
                              <span
                                className={`absolute top-1 right-1.5 text-[10px] font-bold leading-none ${styles.tag}`}
                                aria-hidden="true"
                              >
                                {styles.glyph}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Optional Row Summary Cell */}
                    {hasRowSummary && (
                      <div className="w-20 sm:w-24 shrink-0">
                        <div className="min-h-[54px] sm:min-h-[58px] rounded-xl border border-sky-300/70 dark:border-sky-800/80 bg-white dark:bg-slate-900 flex flex-col items-center justify-center font-mono text-sm font-bold text-sky-700 dark:text-sky-300 tabular-nums">
                          {rowSummaries![rIdx] ?? '—'}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Optional Column Summary Footer Row */}
            {hasColSummary && (
              <div className="flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="w-16 sm:w-20 shrink-0 text-right pr-1 text-[11px] font-mono font-semibold text-sky-700 dark:text-sky-300">
                  {colSummaryLabel ?? 'Στήλη'}
                </div>
                <div className={`flex-1 grid ${gridColsClass} gap-2`}>
                  {colSummaries!.map((val, idx) => (
                    <div
                      key={idx}
                      className="min-h-[40px] rounded-lg border border-sky-300/70 dark:border-sky-800/80 bg-white dark:bg-slate-900 flex items-center justify-center font-mono text-xs sm:text-sm font-bold text-sky-700 dark:text-sky-300 tabular-nums"
                    >
                      {val}
                    </div>
                  ))}
                </div>
                {hasRowSummary && <div className="w-20 sm:w-24 shrink-0" />}
              </div>
            )}

            {/* Optional Parallel 1D Result Array */}
            {secondary1DItems && secondary1DName && (
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-300">
                  Παράλληλος πίνακας {secondary1DName}[1..{secondary1DItems.length}]
                </div>
                <div className="grid grid-flow-col auto-cols-fr gap-2">
                  {secondary1DItems.map((it, idx) => {
                    const styles = getMatrixCellClasses(it.status, false);
                    return (
                      <div key={it.id} className="flex flex-col items-center gap-0.5">
                        <div
                          className={`w-full min-h-[40px] rounded-lg border flex items-center justify-center font-mono text-xs sm:text-sm font-bold tabular-nums ${styles.box}`}
                        >
                          {it.value}
                        </div>
                        <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                          {secondary1DName}[{idx + 1}]
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Row/Col Swap or Comparison Footnote */}
        {(swapRows || swapCols || compareCells.length >= 2) && (
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-300">
            {swapRows ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-300">
                <ArrowUpDown className="w-3.5 h-3.5" />
                Αντιμετάθεση Γραμμής {swapRows[0]} ⇄ Γραμμής {swapRows[1]}
              </span>
            ) : swapCols ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-300">
                <ArrowLeftRight className="w-3.5 h-3.5" />
                Αντιμετάθεση Στήλης {swapCols[0]} ⇄ Στήλης {swapCols[1]}
              </span>
            ) : swapped ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-300">
                <ArrowLeftRight className="w-3.5 h-3.5" />
                Αντιμετάθεση [{compareCells[0][0]},{compareCells[0][1]}] ⇄ [
                {compareCells[1][0]},{compareCells[1][1]}]
              </span>
            ) : (
              <span>
                Σύγκριση [{compareCells[0][0]},{compareCells[0][1]}] και [
                {compareCells[1][0]},{compareCells[1][1]}]
              </span>
            )}
          </div>
        )}
      </div>

      {/* Explicit Semantic Legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" aria-hidden="true" />
          Ενεργό στοιχείο [i, j]
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" aria-hidden="true" />
          Σύγκριση / Αντιμετάθεση (⇄)
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" aria-hidden="true" />
          Επεξεργασμένο / Ταξινομημένο (✓)
        </span>
      </div>
    </div>
  );
};
