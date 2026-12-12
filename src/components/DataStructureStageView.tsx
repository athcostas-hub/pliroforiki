import React from 'react';
import { ArrowLeftRight, ArrowRight, CornerDownLeft } from 'lucide-react';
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
      return 'border-sky-500 bg-sky-50 dark:bg-sky-950/50 text-sky-950 dark:text-sky-100 ring-2 ring-sky-500/25';
    case 'highlight':
      return 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/45 text-emerald-950 dark:text-emerald-100 ring-2 ring-emerald-500/25';
    case 'insert':
      return 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 ring-2 ring-amber-500/25';
    case 'delete':
    case 'discarded':
      return 'border-rose-500/60 bg-rose-50/70 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200 opacity-75';
    default:
      return 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100';
  }
}

function getPointerToneClass(tone: DSListPointer['tone'] = 'sky') {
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
      return 'fill-slate-100 dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-[1.5] opacity-40';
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
      return 'stroke-slate-300 dark:stroke-slate-700 stroke-[1.8]';
  }
}

export const DataStructureStageView: React.FC<DataStructureStageViewProps> = ({
  dsState,
  title,
}) => {
  if (!dsState) {
    return (
      <div className="flex-1 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-6 text-sm text-slate-500 dark:text-slate-400">
        Επιλέξτε «Επόμενο Βήμα» για να παρακολουθήσετε τη δομή δεδομένων.
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-3.5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">{title}</h2>
        {dsState.subtitle && (
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {dsState.subtitle}
          </span>
        )}
      </div>

      {/* Mode 1: LINKED LISTS */}
      {dsState.mode === 'list' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-950/60 p-4 space-y-4">
          <div className="flex flex-wrap items-center gap-3 overflow-x-auto py-3 px-1">
            {(!dsState.listNodes || dsState.listNodes.length === 0) ? (
              <div className="mx-auto rounded-lg border border-dashed border-slate-300 dark:border-slate-700 px-5 py-4 font-mono text-sm font-semibold text-slate-500 dark:text-slate-400">
                head → NIL (Κενή Λίστα)
              </div>
            ) : (
              <>
                {dsState.listNodes.map((node, idx) => {
                  const pointersHere =
                    dsState.listPointers?.filter((p) => p.nodeIndex === idx) ?? [];
                  return (
                    <React.Fragment key={`${node.id}-${idx}`}>
                      <div className="flex flex-col items-center gap-1.5 shrink-0">
                        {/* Pointers above node */}
                        <div className="min-h-[22px] flex items-center gap-1">
                          {pointersHere.map((ptr) => (
                            <span
                              key={ptr.label}
                              className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold shadow-xs ${getPointerToneClass(
                                ptr.tone
                              )}`}
                            >
                              {ptr.label} ↓
                            </span>
                          ))}
                        </div>

                        {/* Linked Node: [ Data | Next ] */}
                        <div
                          className={`flex items-stretch rounded-xl border-2 overflow-hidden transition-all duration-200 ${getListNodeClass(
                            node.status
                          )}`}
                        >
                          <div className="px-3.5 py-2.5 min-w-[50px] text-center font-mono text-sm font-bold tabular-nums border-r border-slate-200 dark:border-slate-700/80">
                            {node.value}
                          </div>
                          <div className="px-2.5 py-2.5 text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-center bg-slate-100/70 dark:bg-slate-950/50">
                            {node.nextLabel ??
                              (idx === dsState.listNodes!.length - 1
                                ? dsState.isCircular
                                  ? '↩ head'
                                  : 'NIL'
                                : '•→')}
                          </div>
                        </div>

                        <span className="text-[10.5px] font-mono text-slate-400 dark:text-slate-500">
                          Κόμβος {idx + 1}
                        </span>
                      </div>

                      {idx < dsState.listNodes!.length - 1 && (
                        <div className="flex items-center justify-center pt-3 text-slate-400 dark:text-slate-500 shrink-0">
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

                <div className="flex items-center gap-1.5 pt-3 shrink-0">
                  {dsState.isCircular ? (
                    <span className="inline-flex items-center gap-1 rounded-lg border border-sky-500/40 bg-sky-500/10 px-2.5 py-1.5 font-mono text-xs font-semibold text-sky-700 dark:text-sky-300">
                      <CornerDownLeft className="w-3.5 h-3.5" />
                      σύνδεση στον 1ο κόμβο (head)
                    </span>
                  ) : (
                    <>
                      <ArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                      <span className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 px-2.5 py-1 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                        NIL
                      </span>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Mode 2: TREES */}
      {dsState.mode === 'tree' && dsState.treeNodes && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-950/60 p-3 space-y-3">
          <svg
            viewBox="0 0 560 280"
            className="w-full h-auto max-h-[300px] block mx-auto select-none"
            role="img"
            aria-label="Αναπαράσταση δέντρου"
          >
            {/* Edges */}
            {dsState.treeEdges?.map((edge, idx) => {
              const fromNode = dsState.treeNodes?.find((n) => n.id === edge.from);
              const toNode = dsState.treeNodes?.find((n) => n.id === edge.to);
              if (!fromNode || !toNode) return null;
              return (
                <line
                  key={`${edge.from}-${edge.to}-${idx}`}
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  className={
                    edge.active
                      ? 'stroke-sky-500 stroke-[2.8]'
                      : 'stroke-slate-300 dark:stroke-slate-700 stroke-[1.8]'
                  }
                />
              );
            })}

            {/* Nodes */}
            {dsState.treeNodes.map((node) => (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="22"
                  className={getTreeNodeSvgClass(node.status)}
                />
                <text
                  x={node.x}
                  y={node.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-slate-900 dark:fill-slate-100 font-mono text-[13px] font-bold"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>

          {dsState.traversalOrder && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2.5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {dsState.traversalLabel ?? 'Διάσχιση'}:
              </span>
              {dsState.traversalOrder.length === 0 ? (
                <span className="text-xs font-mono text-slate-400 dark:text-slate-500">—</span>
              ) : (
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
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
      {dsState.mode === 'graph' && dsState.graphNodes && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-950/60 p-3 space-y-3">
          <svg
            viewBox="0 0 560 275"
            className="w-full h-auto max-h-[285px] block mx-auto select-none"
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
            </defs>

            {/* Edges */}
            {dsState.graphEdges?.map((edge, idx) => {
              const u = dsState.graphNodes?.find((n) => n.id === edge.from);
              const v = dsState.graphNodes?.find((n) => n.id === edge.to);
              if (!u || !v) return null;
              const dx = v.x - u.x;
              const dy = v.y - u.y;
              const dist = Math.hypot(dx, dy) || 1;
              const r = 23;
              const x1 = u.x + (dx / dist) * r;
              const y1 = u.y + (dy / dist) * r;
              const x2 = v.x - (dx / dist) * r;
              const y2 = v.y - (dy / dist) * r;
              const mx = (x1 + x2) / 2;
              const my = (y1 + y2) / 2;

              return (
                <g key={`${edge.from}-${edge.to}-${idx}`}>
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
                          : 'url(#ds-graph-arrow)'
                        : undefined
                    }
                  />
                  {edge.weight !== undefined && (
                    <g>
                      <rect
                        x={mx - 12}
                        y={my - 10}
                        width="24"
                        height="19"
                        rx="5"
                        className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 stroke-1"
                      />
                      <text
                        x={mx}
                        y={my}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-amber-700 dark:fill-amber-300 font-mono text-[11px] font-bold"
                      >
                        {edge.weight}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Nodes */}
            {dsState.graphNodes.map((node) => (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="22"
                  className={getGraphNodeSvgClass(node.status)}
                />
                <text
                  x={node.x}
                  y={node.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-slate-900 dark:fill-slate-100 font-mono text-[13px] font-bold"
                >
                  {node.id}
                </text>
              </g>
            ))}
          </svg>

          {/* Optional Auxiliary Structure (Queue/Stack/Path) */}
          {dsState.auxItems && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2.5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {dsState.auxLabel ?? 'Δομή Βοηθείας'}:
              </span>
              {dsState.auxItems.length === 0 ? (
                <span className="text-xs font-mono text-slate-400 dark:text-slate-500">Κενή</span>
              ) : (
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs font-bold">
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

          {/* Optional Traversal Order */}
          {dsState.traversalOrder && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2.5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {dsState.traversalLabel ?? 'Επίσκεψη'}:
              </span>
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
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

          {/* Optional Adjacency Matrix */}
          {dsState.adjacencyMatrix && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1.5 overflow-x-auto">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Πίνακας Γειτνίασης
              </div>
              <table className="w-full text-center font-mono text-xs tabular-nums border-collapse">
                <thead>
                  <tr className="text-slate-500 dark:text-slate-400">
                    <th className="p-1.5 border-b border-slate-200 dark:border-slate-800" />
                    {dsState.adjacencyMatrix.labels.map((lbl) => (
                      <th
                        key={lbl}
                        className="p-1.5 border-b border-slate-200 dark:border-slate-800 font-bold"
                      >
                        {lbl}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dsState.adjacencyMatrix.rows.map((row, rIdx) => (
                    <tr key={dsState.adjacencyMatrix!.labels[rIdx]}>
                      <td className="p-1.5 font-bold text-slate-500 dark:text-slate-400 border-r border-slate-200 dark:border-slate-800">
                        {dsState.adjacencyMatrix!.labels[rIdx]}
                      </td>
                      {row.map((val, cIdx) => (
                        <td
                          key={cIdx}
                          className={`p-1.5 ${
                            val !== 0
                              ? 'font-bold text-sky-700 dark:text-sky-300'
                              : 'text-slate-400 dark:text-slate-600'
                          }`}
                        >
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Optional Adjacency List */}
          {dsState.adjacencyList && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1.5">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Λίστες Γειτνίασης
              </div>
              <div className="space-y-1 font-mono text-xs">
                {dsState.adjacencyList.map((entry) => (
                  <div key={entry.node} className="flex items-center gap-2">
                    <span className="w-7 text-center font-bold text-sky-700 dark:text-sky-300 border border-slate-200 dark:border-slate-800 rounded py-0.5 bg-slate-50 dark:bg-slate-950">
                      {entry.node}
                    </span>
                    <span className="text-slate-400">→</span>
                    <span className="text-slate-800 dark:text-slate-200">
                      {entry.neighbors.length > 0 ? `${entry.neighbors.join(' → ')} → NIL` : 'NIL'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Optional Stats Strip & Status Text */}
      {((dsState.stats && dsState.stats.length > 0) || dsState.statusText) && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          {dsState.stats && dsState.stats.length > 0 && (
            <div className="flex flex-wrap items-center gap-4 tabular-nums">
              {dsState.stats.map((s) => (
                <span key={s.label} className="text-slate-600 dark:text-slate-300">
                  <strong className="font-semibold text-slate-800 dark:text-slate-100">
                    {s.label}:
                  </strong>{' '}
                  <span className="font-mono font-bold text-sky-700 dark:text-sky-300">
                    {s.value}
                  </span>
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
