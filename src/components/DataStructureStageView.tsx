import React, { useState } from 'react';
import { ArrowLeft, ArrowLeftRight, ArrowRight, CircleDot, GitFork, Grid3X3 } from 'lucide-react';
import type {
  DSGraphEdge,
  DSGraphNode,
  DSListNode,
  DSListPointer,
  DSTreeNode,
  DataStructureVisState,
} from '../types/aepp';

interface DataStructureStageViewProps {
  dsState?: DataStructureVisState;
  title: string;
}

function getListNodeClass(status: DSListNode['status'] = 'default') {
  switch (status) {
    case 'active':
      return 'border-sky-500 bg-sky-50 dark:bg-sky-950/55 text-sky-950 dark:text-sky-100 ring-2 ring-sky-500/25';
    case 'highlight':
      return 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/45 text-emerald-950 dark:text-emerald-100 ring-2 ring-emerald-500/25';
    case 'insert':
      return 'border-amber-500 bg-amber-50 dark:bg-amber-950/45 text-amber-950 dark:text-amber-100 ring-2 ring-amber-500/25';
    case 'delete':
    case 'discarded':
      return 'border-rose-500/65 bg-rose-50/75 dark:bg-rose-950/35 text-rose-900 dark:text-rose-200 opacity-75 line-through decoration-rose-500/70';
    default:
      return 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100';
  }
}

function getPointerToneClass(tone: DSListPointer['tone'] = 'sky') {
  switch (tone) {
    case 'emerald':
      return 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950';
    case 'amber':
      return 'bg-amber-400 text-slate-950';
    case 'rose':
      return 'bg-rose-600 text-white dark:bg-rose-500 dark:text-white';
    default:
      return 'bg-sky-200 text-slate-950 dark:bg-sky-400 dark:text-slate-950';
  }
}

function getTreeNodeSvgClass(status: DSTreeNode['status'] = 'default') {
  switch (status) {
    case 'active':
      return 'fill-sky-100 dark:fill-sky-950 stroke-sky-500 stroke-[2.5]';
    case 'found':
    case 'visited':
      return 'fill-emerald-50 dark:fill-emerald-950/70 stroke-emerald-500 stroke-[2.2]';
    case 'compare':
      return 'fill-amber-50 dark:fill-amber-950/60 stroke-amber-500 stroke-[2.2]';
    case 'discarded':
      return 'fill-slate-100 dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5] opacity-35';
    default:
      return 'fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]';
  }
}

function getGraphNodeSvgClass(status: DSGraphNode['status'] = 'default') {
  switch (status) {
    case 'active':
      return 'fill-sky-100 dark:fill-sky-950 stroke-sky-500 stroke-[2.8]';
    case 'visited':
    case 'found':
      return 'fill-emerald-50 dark:fill-emerald-950/70 stroke-emerald-500 stroke-[2.3]';
    case 'queue':
      return 'fill-amber-50 dark:fill-amber-950/60 stroke-amber-500 stroke-[2.3]';
    default:
      return 'fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600 stroke-[1.8]';
  }
}

function getGraphEdgeClass(status: DSGraphEdge['status'] = 'default') {
  switch (status) {
    case 'active':
      return 'stroke-sky-500 stroke-[2.8]';
    case 'visited':
      return 'stroke-emerald-500 stroke-[2.4]';
    default:
      return 'stroke-slate-300 dark:stroke-slate-600 stroke-[1.8]';
  }
}

export const DataStructureStageView: React.FC<DataStructureStageViewProps> = ({
  dsState,
  title,
}) => {
  const [viewMode, setViewMode] = useState<'conceptual' | 'arrays'>('conceptual');

  if (!dsState) {
    return (
      <div className="flex-1 flex items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 p-6 text-sm text-slate-500 dark:text-slate-400">
        Επιλέξτε «Επόμενο Βήμα» για να παρακολουθήσετε το σχήμα.
      </div>
    );
  }

  const hasArrayRep = Boolean(dsState.arrayRepresentation);
  const showArrays = hasArrayRep && viewMode === 'arrays';

  const getParallelCellTone = (status?: 'default' | 'active' | 'highlight' | 'insert' | 'delete') => {
    switch (status) {
      case 'active':
        return 'bg-sky-100/90 dark:bg-sky-950/60 text-sky-900 dark:text-sky-100 font-bold ring-1 ring-inset ring-sky-500/60';
      case 'highlight':
        return 'bg-emerald-100/80 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100 font-bold ring-1 ring-inset ring-emerald-500/50';
      case 'insert':
        return 'bg-amber-100/85 dark:bg-amber-950/50 text-amber-900 dark:text-amber-100 font-bold ring-1 ring-inset ring-amber-500/60';
      case 'delete':
        return 'bg-rose-100/80 dark:bg-rose-950/45 text-rose-800 dark:text-rose-200 line-through opacity-80';
      default:
        return 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100';
    }
  };

  return (
    <div className="flex-1 flex flex-col gap-1.5 min-w-0">
      {/* Header + Representation Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{title}</h2>
          {dsState.subtitle && (
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {dsState.subtitle}
            </span>
          )}
        </div>
        {hasArrayRep && (
          <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 p-0.5 gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('conceptual')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs border transition-colors cursor-pointer ${
                !showArrays
                  ? 'bg-sky-200 text-slate-950 border-sky-400 dark:bg-sky-400 dark:text-slate-950 dark:border-sky-300 font-semibold'
                  : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium'
              }`}
            >
              <GitFork className="w-3.5 h-3.5" />
              Εννοιολογικό Σχήμα
            </button>
            <button
              type="button"
              onClick={() => setViewMode('arrays')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs border transition-colors cursor-pointer ${
                showArrays
                  ? 'bg-sky-200 text-slate-950 border-sky-400 dark:bg-sky-400 dark:text-slate-950 dark:border-sky-300 font-semibold'
                  : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium'
              }`}
            >
              <Grid3X3 className="w-3.5 h-3.5" />
              Υλοποίηση σε Πίνακες
            </button>
          </div>
        )}
      </div>

      {/* Mode 0: PANHELLENIC ARRAY IMPLEMENTATION VIEW */}
      {showArrays && dsState.arrayRepresentation && (
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/75 dark:bg-slate-950/60 p-3.5 space-y-3 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
                {dsState.arrayRepresentation.title}
              </div>
              {dsState.arrayRepresentation.caption && (
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {dsState.arrayRepresentation.caption}
                </div>
              )}
            </div>
            {dsState.arrayRepresentation.pointers && dsState.arrayRepresentation.pointers.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {dsState.arrayRepresentation.pointers.map((ptr) => (
                  <span
                    key={ptr.label}
                    className={`px-2 py-0.5 rounded-md text-xs font-mono font-bold ${getPointerToneClass(
                      ptr.tone
                    )}`}
                  >
                    {ptr.label} = {ptr.value}
                  </span>
                ))}
              </div>
            )}
          </div>

          {dsState.arrayRepresentation.kind === 'parallel-arrays' && dsState.arrayRepresentation.arrays && (
            <div className="overflow-x-auto rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
              {dsState.arrayRepresentation.arrays[0]?.values.length === 0 ? (
                <div className="px-4 py-6 text-center text-xs font-mono text-slate-500 dark:text-slate-400">
                  Κενή δομή — ΚΕΦΑΛΗ = 0 (NULL)
                </div>
              ) : (
                <table className="w-full border-collapse text-center font-mono text-xs tabular-nums">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800/80 border-b border-slate-300 dark:border-slate-700">
                      <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-500 dark:text-slate-400 border-r border-slate-200 dark:border-slate-700">
                        Δείκτης [i]
                      </th>
                      {dsState.arrayRepresentation.arrays[0].values.map((_, idx) => (
                        <th
                          key={idx}
                          className="px-2.5 py-2 text-[11px] font-bold text-sky-700 dark:text-sky-300 border-r last:border-r-0 border-slate-200 dark:border-slate-700 min-w-[54px]"
                        >
                          [{idx + 1}]
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dsState.arrayRepresentation.arrays.map((arr) => (
                      <tr
                        key={arr.name}
                        className="border-b last:border-b-0 border-slate-200 dark:border-slate-700/80"
                      >
                        <th className="px-3 py-2.5 text-left text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-50/80 dark:bg-slate-950/50 border-r border-slate-200 dark:border-slate-700 whitespace-nowrap">
                          {arr.name}
                        </th>
                        {arr.values.map((val, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-2.5 py-2.5 border-r last:border-r-0 border-slate-200 dark:border-slate-700/70 transition-colors ${getParallelCellTone(
                              arr.cellStatuses?.[cIdx]
                            )}`}
                          >
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {dsState.arrayRepresentation.kind === 'adj-matrix' && dsState.arrayRepresentation.matrix && (() => {
            const mat = dsState.arrayRepresentation!.matrix!;
            return (
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                  <span className="px-2 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 font-semibold">
                    {mat.name}[{mat.labels.length}, {mat.labels.length}]
                  </span>
                  <span>
                    {mat.isDirected ? 'Κατευθυνόμενος (ασύμμετρος πίνακας)' : 'Μη κατευθυνόμενος (συμμετρικός: Γ[i,j] = Γ[j,i])'}
                  </span>
                  <span>·</span>
                  <span>{mat.isWeighted ? 'Τιμή κελιού = Βάρος ακμής' : '1 = Υπάρχει ακμή, 0 = Δεν υπάρχει'}</span>
                </div>
                <div className="overflow-x-auto rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                  <table className="w-full border-collapse text-center font-mono text-xs tabular-nums">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800/80 border-b border-slate-300 dark:border-slate-700">
                        <th className="px-2.5 py-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400 border-r border-slate-200 dark:border-slate-700">
                          i \ j
                        </th>
                        {mat.labels.map((lbl, cIdx) => {
                          const isAct = mat.activeNodes?.includes(cIdx);
                          return (
                            <th
                              key={`col-${lbl}-${cIdx}`}
                              className={`px-2 py-2 text-[11px] font-bold border-r last:border-r-0 border-slate-200 dark:border-slate-700 min-w-[46px] ${
                                isAct
                                  ? 'bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200'
                                  : 'text-slate-700 dark:text-slate-200'
                              }`}
                            >
                              {lbl}
                            </th>
                          );
                        })}
                      </tr>
                    </thead>
                    <tbody>
                      {mat.grid.map((row, rIdx) => {
                        const isRowAct = mat.activeNodes?.includes(rIdx);
                        return (
                          <tr
                            key={`row-${mat.labels[rIdx]}-${rIdx}`}
                            className="border-b last:border-b-0 border-slate-200 dark:border-slate-700/80"
                          >
                            <th
                              className={`px-2.5 py-2 text-[11px] font-bold border-r border-slate-200 dark:border-slate-700 whitespace-nowrap ${
                                isRowAct
                                  ? 'bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200'
                                  : 'bg-slate-50 dark:bg-slate-950/50 text-slate-700 dark:text-slate-200'
                              }`}
                            >
                              {mat.labels[rIdx]}
                            </th>
                            {row.map((cellVal, cIdx) => {
                              const st = mat.cellStatuses?.[rIdx]?.[cIdx] ?? 'default';
                              const hasEdge = cellVal !== 0 && cellVal !== '0' && cellVal !== '—';
                              const cellClass =
                                st === 'active'
                                  ? 'bg-sky-100 dark:bg-sky-950/60 text-sky-900 dark:text-sky-100 font-bold ring-1 ring-inset ring-sky-500'
                                  : st === 'visited'
                                    ? 'bg-emerald-100/80 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100 font-bold ring-1 ring-inset ring-emerald-500/60'
                                    : hasEdge
                                      ? 'bg-amber-50/70 dark:bg-amber-950/25 text-amber-900 dark:text-amber-200 font-bold'
                                      : 'text-slate-400 dark:text-slate-600';
                              return (
                                <td
                                  key={`c-${rIdx}-${cIdx}`}
                                  className={`px-2 py-2 border-r last:border-r-0 border-slate-200 dark:border-slate-700/70 transition-colors ${cellClass}`}
                                >
                                  {cellVal}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })()}

          {dsState.traversalOrder && (
            <div className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {dsState.traversalLabel ?? 'Διαδρομή'}:
              </span>
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                {dsState.traversalOrder.length === 0 ? (
                  <span className="text-slate-400">—</span>
                ) : (
                  dsState.traversalOrder.map((v, idx) => (
                    <React.Fragment key={`${v}-${idx}`}>
                      <span className="px-2 py-0.5 rounded-md border border-emerald-500/35 bg-emerald-500/10">
                        {v}
                      </span>
                      {idx < dsState.traversalOrder!.length - 1 && (
                        <span className="text-slate-400">→</span>
                      )}
                    </React.Fragment>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mode 1: LINKED LISTS (Abstract Diagrams) */}
      {!showArrays && dsState.mode === 'list' && (
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/75 dark:bg-slate-950/60 p-3.5 space-y-3 min-w-0">
          {dsState.diagramCaption && (
            <div className="text-xs font-medium text-slate-600 dark:text-slate-300 text-center">
              {dsState.diagramCaption}
            </div>
          )}

          {/* Optional Memory Allocation Comparison (Contiguous Array vs Scattered List) */}
          {dsState.memoryCompare && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 pb-2 border-b border-slate-200 dark:border-slate-700/70">
              <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 space-y-2 min-w-0">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  {dsState.memoryCompare.arrayTitle ?? 'Πίνακας: Συνεχόμενες Θέσεις Μνήμης'}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {dsState.memoryCompare.arrayCells.map((cell) => (
                    <div
                      key={cell.addr}
                      className={`rounded-lg border p-2 text-center transition-colors ${
                        cell.status === 'active'
                          ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/45'
                          : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60'
                      }`}
                    >
                      <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                        Θέση {cell.addr}
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                        {cell.val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 space-y-2 min-w-0">
                <div className="text-xs font-bold text-sky-700 dark:text-sky-300">
                  {dsState.memoryCompare.listTitle ?? 'Συνδεδεμένη Λίστα: Διάσπαρτες Θέσεις'}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {dsState.memoryCompare.listCells.map((cell) => (
                    <div
                      key={cell.addr}
                      className={`rounded-lg border p-2 text-center transition-colors ${
                        cell.status === 'highlight'
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                          : cell.status === 'active'
                            ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/45'
                            : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60'
                      }`}
                    >
                      <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                        Θέση {cell.addr}
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                        {cell.val}
                      </div>
                      <div className="text-[10px] font-medium text-sky-700 dark:text-sky-300 mt-0.5">
                        → {cell.nextAddr}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Linked List Nodes Chain */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 py-2.5 px-1 w-full min-w-0">
            {!dsState.listNodes || dsState.listNodes.length === 0 ? (
              <div className="mx-auto rounded-lg border border-dashed border-slate-300 dark:border-slate-700 px-5 py-4 text-sm font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span>Κεφαλή</span>
                <ArrowRight className="w-4 h-4" />
                <CircleDot className="w-4 h-4" />
                <span>NULL (Κενή Λίστα)</span>
              </div>
            ) : (
              <>
                {/* Left NULL terminator for Doubly Linked List */}
                {dsState.isDoubly && (
                  <div className="flex items-center gap-1.5 pt-5 shrink-0">
                    <span className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      ● NULL
                    </span>
                    <ArrowLeft className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                  </div>
                )}

                {dsState.listNodes.map((node, idx) => {
                  const pointersHere =
                    dsState.listPointers?.filter((p) => p.nodeIndex === idx) ?? [];
                  const isFirst = idx === 0;
                  const isLast = idx === dsState.listNodes!.length - 1;

                  return (
                    <React.Fragment key={`${node.id}-${idx}`}>
                      <div className="flex flex-col items-center gap-1.5 shrink-0">
                        {/* Pointers above node */}
                        <div className="min-h-[24px] flex flex-wrap items-center justify-center gap-1">
                          {pointersHere.map((ptr) => (
                            <span
                              key={ptr.label}
                              className={`px-2 py-0.5 rounded-md text-[11px] font-semibold shadow-xs ${getPointerToneClass(
                                ptr.tone
                              )}`}
                            >
                              {ptr.label} ↓
                            </span>
                          ))}
                        </div>

                        {/* Node Box: Singly [ Data | Next ] or Doubly [ Prev | Data | Next ] */}
                        <div
                          className={`flex items-stretch rounded-xl border-2 overflow-hidden transition-all duration-200 ${getListNodeClass(
                            node.status
                          )}`}
                        >
                          {dsState.isDoubly && (
                            <div className="px-2 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center justify-center bg-slate-100/80 dark:bg-slate-950/50 border-r border-slate-200 dark:border-slate-700/80">
                              {node.prevLabel ?? (isFirst ? '●' : '←')}
                            </div>
                          )}

                          <div className="px-3.5 py-2.5 min-w-[64px] text-center text-sm font-bold border-r border-slate-200 dark:border-slate-700/80">
                            {node.value}
                          </div>

                          <div className="px-2.5 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center justify-center bg-slate-100/80 dark:bg-slate-950/50">
                            {node.nextLabel ?? (isLast ? '●' : '→')}
                          </div>
                        </div>

                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          Κόμβος {idx + 1}
                        </span>
                      </div>

                      {!isLast && (
                        <div className="flex items-center justify-center pt-5 text-slate-400 dark:text-slate-500 shrink-0">
                          {dsState.isDoubly ? (
                            <ArrowLeftRight className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                          ) : (
                            <ArrowRight className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                          )}
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}

                <div className="flex items-center gap-1.5 pt-5 shrink-0">
                  <ArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                  <span className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    ● NULL
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Mode 2: TREES */}
      {!showArrays && dsState.mode === 'tree' && dsState.treeNodes && (
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/75 dark:bg-slate-950/60 p-3 space-y-2.5">
          {dsState.treeBanner && (
            <div className="rounded-lg border border-amber-500/40 bg-amber-50/80 dark:bg-amber-950/35 px-3 py-2 text-xs font-semibold text-amber-800 dark:text-amber-200 text-center">
              {dsState.treeBanner}
            </div>
          )}

          <svg
            viewBox="0 0 560 285"
            className="w-full h-auto max-h-[320px] block mx-auto select-none"
            role="img"
            aria-label="Αναπαράσταση δένδρου"
          >
            {/* Edges */}
            {dsState.treeEdges?.map((edge, idx) => {
              const fromNode = dsState.treeNodes?.find((n) => n.id === edge.from);
              const toNode = dsState.treeNodes?.find((n) => n.id === edge.to);
              if (!fromNode || !toNode) return null;
              const mx = (fromNode.x + toNode.x) / 2;
              const my = (fromNode.y + toNode.y) / 2;
              return (
                <g key={`${edge.from}-${edge.to}-${idx}`}>
                  <line
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    className={
                      edge.active
                        ? 'stroke-sky-500 stroke-[2.8]'
                        : 'stroke-slate-300 dark:stroke-slate-600 stroke-[1.8]'
                    }
                  />
                  {edge.label && (
                    <g>
                      <rect
                        x={mx - 22}
                        y={my - 9}
                        width="44"
                        height="18"
                        rx="5"
                        className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-1"
                      />
                      <text
                        x={mx}
                        y={my}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold"
                      >
                        {edge.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Nodes (Auto-sized pill for longer labels, circle for short labels) */}
            {dsState.treeNodes.map((node) => {
              const textStr = String(node.label);
              const usePill = textStr.length > 3;
              const pillW = Math.max(66, textStr.length * 8 + 18);
              const pillH = 34;

              return (
                <g key={node.id}>
                  {usePill ? (
                    <rect
                      x={node.x - pillW / 2}
                      y={node.y - pillH / 2}
                      width={pillW}
                      height={pillH}
                      rx="10"
                      className={getTreeNodeSvgClass(node.status)}
                    />
                  ) : (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="22"
                      className={getTreeNodeSvgClass(node.status)}
                    />
                  )}
                  <text
                    x={node.x}
                    y={node.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold"
                  >
                    {textStr}
                  </text>
                  {node.role && (
                    <text
                      x={node.x}
                      y={node.y + (usePill ? 27 : 31)}
                      textAnchor="middle"
                      className="fill-sky-700 dark:fill-sky-300 text-[10px] font-semibold"
                    >
                      {node.role}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {dsState.traversalOrder && (
            <div className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {dsState.traversalLabel ?? 'Διαδρομή'}:
              </span>
              {dsState.traversalOrder.length === 0 ? (
                <span className="text-xs text-slate-400 dark:text-slate-500">—</span>
              ) : (
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  {dsState.traversalOrder.map((val, idx) => (
                    <React.Fragment key={`${val}-${idx}`}>
                      <span className="px-2 py-0.5 rounded-md border border-emerald-500/35 bg-emerald-500/10">
                        {val}
                      </span>
                      {idx < dsState.traversalOrder!.length - 1 && (
                        <span className="text-slate-400">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Mode 3: GRAPHS */}
      {!showArrays && dsState.mode === 'graph' && dsState.graphNodes && (
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/75 dark:bg-slate-950/60 p-3 space-y-2.5">
          <svg
            viewBox="0 0 560 280"
            className="w-full h-auto max-h-[310px] block mx-auto select-none"
            role="img"
            aria-label="Αναπαράσταση γράφου"
          >
            <defs>
              <marker
                id="ds-graph-arrow"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" className="fill-slate-400 dark:fill-slate-500" />
              </marker>
              <marker
                id="ds-graph-arrow-active"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" className="fill-sky-500" />
              </marker>
              <marker
                id="ds-graph-arrow-visited"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" className="fill-emerald-500" />
              </marker>
            </defs>

            {/* Edges (Supports Straight & Curved Parallel Edges) */}
            {dsState.graphEdges?.map((edge, idx) => {
              const u = dsState.graphNodes?.find((n) => n.id === edge.from);
              const v = dsState.graphNodes?.find((n) => n.id === edge.to);
              if (!u || !v) return null;

              const dx = v.x - u.x;
              const dy = v.y - u.y;
              const dist = Math.hypot(dx, dy) || 1;
              const nx = -dy / dist;
              const ny = dx / dist;
              const r = (u.label ?? u.id).length > 3 ? 32 : 24;
              const r2 = (v.label ?? v.id).length > 3 ? 32 : 24;

              const offset = edge.curveOffset ?? 0;
              const cx = (u.x + v.x) / 2 + nx * offset;
              const cy = (u.y + v.y) / 2 + ny * offset;

              const d1x = cx - u.x;
              const d1y = cy - u.y;
              const len1 = Math.hypot(d1x, d1y) || 1;
              const x1 = u.x + (d1x / len1) * r;
              const y1 = u.y + (d1y / len1) * r;

              const d2x = v.x - cx;
              const d2y = v.y - cy;
              const len2 = Math.hypot(d2x, d2y) || 1;
              const x2 = v.x - (d2x / len2) * r2;
              const y2 = v.y - (d2y / len2) * r2;

              // Quadratic bezier midpoint at t=0.5
              const mx = 0.25 * x1 + 0.5 * cx + 0.25 * x2;
              const my = 0.25 * y1 + 0.5 * cy + 0.25 * y2;
              const badgeText = edge.weight !== undefined ? String(edge.weight) : edge.label;

              return (
                <g key={`${edge.from}-${edge.to}-${idx}`}>
                  {offset === 0 ? (
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      className={getGraphEdgeClass(edge.status)}
                      markerEnd={
                        edge.directed
                          ? edge.status === 'active'
                            ? 'url(#ds-graph-arrow-active)'
                            : edge.status === 'visited'
                              ? 'url(#ds-graph-arrow-visited)'
                              : 'url(#ds-graph-arrow)'
                          : undefined
                      }
                    />
                  ) : (
                    <path
                      d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                      fill="none"
                      className={getGraphEdgeClass(edge.status)}
                      markerEnd={
                        edge.directed
                          ? edge.status === 'active'
                            ? 'url(#ds-graph-arrow-active)'
                            : edge.status === 'visited'
                              ? 'url(#ds-graph-arrow-visited)'
                              : 'url(#ds-graph-arrow)'
                          : undefined
                      }
                    />
                  )}
                  {badgeText !== undefined && (
                    <g>
                      <rect
                        x={mx - Math.max(15, badgeText.length * 4 + 8)}
                        y={my - 10}
                        width={Math.max(30, badgeText.length * 8 + 16)}
                        height="20"
                        rx="5"
                        className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-1"
                      />
                      <text
                        x={mx}
                        y={my}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-amber-700 dark:fill-amber-300 text-[10.5px] font-bold"
                      >
                        {badgeText}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Nodes */}
            {dsState.graphNodes.map((node) => {
              const displayLabel = node.label ?? node.id;
              const usePill = displayLabel.length > 3;
              const pillW = Math.max(66, displayLabel.length * 8 + 18);
              const pillH = 34;

              return (
                <g key={node.id}>
                  {usePill ? (
                    <rect
                      x={node.x - pillW / 2}
                      y={node.y - pillH / 2}
                      width={pillW}
                      height={pillH}
                      rx="10"
                      className={getGraphNodeSvgClass(node.status)}
                    />
                  ) : (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="22"
                      className={getGraphNodeSvgClass(node.status)}
                    />
                  )}
                  <text
                    x={node.x}
                    y={node.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold"
                  >
                    {displayLabel}
                  </text>
                  {node.subLabel && (
                    <text
                      x={node.x}
                      y={node.y + (usePill ? 27 : 32)}
                      textAnchor="middle"
                      className="fill-sky-700 dark:fill-sky-300 text-[10px] font-semibold"
                    >
                      {node.subLabel}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Optional Auxiliary Strip */}
          {dsState.auxItems && (
            <div className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {dsState.auxLabel ?? 'Σύνδεσμοι'}:
              </span>
              {dsState.auxItems.length === 0 ? (
                <span className="text-xs text-slate-400 dark:text-slate-500">—</span>
              ) : (
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                  {dsState.auxItems.map((item, idx) => (
                    <span
                      key={`${item}-${idx}`}
                      className="px-2 py-0.5 rounded-md border border-sky-500/35 bg-sky-500/10 text-sky-700 dark:text-sky-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Optional Traversal/Path Order */}
          {dsState.traversalOrder && (
            <div className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {dsState.traversalLabel ?? 'Διαδρομή'}:
              </span>
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                {dsState.traversalOrder.length === 0 ? (
                  <span className="text-slate-400">—</span>
                ) : (
                  dsState.traversalOrder.map((v, idx) => (
                    <React.Fragment key={`${v}-${idx}`}>
                      <span className="px-2 py-0.5 rounded-md border border-emerald-500/35 bg-emerald-500/10">
                        {v}
                      </span>
                      {idx < dsState.traversalOrder!.length - 1 && (
                        <span className="text-slate-400">→</span>
                      )}
                    </React.Fragment>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Conceptual Highlights */}
      {dsState.highlights && dsState.highlights.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {dsState.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 px-3 py-2 text-xs"
            >
              <span className="font-semibold text-sky-700 dark:text-sky-300">{item.label}: </span>
              <span className="text-slate-700 dark:text-slate-300">{item.text}</span>
            </div>
          ))}
        </div>
      )}

      {/* Optional Stats Strip & Status Text */}
      {((dsState.stats && dsState.stats.length > 0) || dsState.statusText) && (
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          {dsState.stats && dsState.stats.length > 0 && (
            <div className="flex flex-wrap items-center gap-4 tabular-nums">
              {dsState.stats.map((s) => (
                <span key={s.label} className="text-slate-600 dark:text-slate-300">
                  <strong className="font-semibold text-slate-800 dark:text-slate-100">
                    {s.label}:
                  </strong>{' '}
                  <span className="font-bold text-sky-700 dark:text-sky-300">{s.value}</span>
                </span>
              ))}
            </div>
          )}
          {dsState.statusText && (
            <span className="text-slate-500 dark:text-slate-400">{dsState.statusText}</span>
          )}
        </div>
      )}
    </div>
  );
};
