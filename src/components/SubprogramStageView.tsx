import React from 'react';
import { AlertTriangle, ArrowLeft, ArrowLeftRight, ArrowRight, CornerDownLeft, Layers } from 'lucide-react';
import type { SubprogramVisState } from '../types/aepp';

interface SubprogramStageViewProps {
  subState?: SubprogramVisState;
  title: string;
}

const PHASE_LABELS: Record<SubprogramVisState['phase'], string> = {
  caller: 'Κύριο Πρόγραμμα',
  call: 'Κλήση & Μεταβίβαση Παραμέτρων',
  subprogram: 'Εκτέλεση Υποπρογράμματος',
  return: 'Επιστροφή στο Κύριο Πρόγραμμα',
};

function getPhaseStyle(phase: SubprogramVisState['phase']) {
  switch (phase) {
    case 'call':
      return 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300';
    case 'subprogram':
      return 'border-sky-500/40 bg-sky-500/10 text-sky-800 dark:text-sky-300';
    case 'return':
      return 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300';
    default:
      return 'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
  }
}

export const SubprogramStageView: React.FC<SubprogramStageViewProps> = ({ subState, title }) => {
  if (!subState) {
    return (
      <div className="flex-1 flex items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 p-6 text-sm text-slate-500 dark:text-slate-400">
        Επιλέξτε «Επόμενο Βήμα» για να παρακολουθήσετε την κλήση του υποπρογράμματος.
      </div>
    );
  }

  const isCallerFocused = subState.phase === 'caller' || subState.phase === 'return';
  const isSubFocused = subState.phase === 'subprogram' || subState.phase === 'call';

  return (
    <div className="flex-1 flex flex-col gap-1.5 min-w-0">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">{title}</h2>
        <span
          className={`text-xs font-medium px-2.5 py-0.5 rounded-md border ${getPhaseStyle(
            subState.phase
          )}`}
        >
          {PHASE_LABELS[subState.phase]}
        </span>
      </div>

      {/* Control Flow Bridge: Caller <-> Subprogram */}
      <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-950/60 p-3 space-y-2.5 min-w-0">
        <div className="grid grid-cols-1 sm:grid-cols-11 gap-1.5 items-center">
          {/* Caller Box */}
          <div
            className={`sm:col-span-4 min-w-0 rounded-xl border p-3 transition-all ${
              isCallerFocused
                ? 'border-sky-500 bg-white dark:bg-slate-900 ring-2 ring-sky-500/20'
                : 'border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/50 opacity-80'
            }`}
          >
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Καλούν Πρόγραμμα
            </div>
            <div className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5 truncate">
              {subState.callerName}
            </div>
            <div className="text-[11px] mt-1 font-medium text-sky-700 dark:text-sky-300">
              {subState.phase === 'caller'
                ? 'Ενεργή εκτέλεση'
                : subState.phase === 'return'
                  ? 'Παραλαβή αποτελέσματος'
                  : 'Αναμονή επιστροφής'}
            </div>
          </div>

          {/* Directional Call/Return Link */}
          <div className="sm:col-span-3 flex flex-col items-center justify-center gap-1 py-1 text-center">
            {subState.phase === 'return' ? (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {subState.kind === 'function' && subState.returnValue !== undefined
                    ? `Επιστροφή: ${subState.returnValue}`
                    : 'Επιστροφή'}
                </span>
              </div>
            ) : subState.phase === 'call' ? (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-amber-500/40 bg-amber-500/12 text-amber-800 dark:text-amber-300 text-xs font-semibold">
                <span>Κλήση</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </div>
            ) : subState.phase === 'subprogram' ? (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-sky-500/35 bg-sky-500/10 text-sky-700 dark:text-sky-300 text-xs font-medium">
                <span>Μέσα στο υποπρόγραμμα</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
                <span>Ροή στο κύριο πρόγραμμα</span>
              </div>
            )}
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              {subState.kind === 'function'
                ? '1 τιμή επιστροφής (σε έκφραση)'
                : 'ΚΑΛΕΣΕ (με αναφορά)'}
            </span>
          </div>

          {/* Subprogram Box */}
          <div
            className={`sm:col-span-4 min-w-0 rounded-xl border p-3 transition-all ${
              isSubFocused
                ? 'border-sky-500 bg-white dark:bg-slate-900 ring-2 ring-sky-500/20'
                : subState.subActive
                  ? 'border-emerald-500/50 bg-white dark:bg-slate-900'
                  : 'border-slate-300 dark:border-slate-700 bg-white/40 dark:bg-slate-900/30 opacity-60'
            }`}
          >
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {subState.kind === 'function' ? 'Υποπρόγραμμα · ΣΥΝΑΡΤΗΣΗ' : 'Υποπρόγραμμα · ΔΙΑΔΙΚΑΣΙΑ'}
            </div>
            <div className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5 truncate">
              {subState.subName}
            </div>
            <div
              className={`text-[11px] mt-1 font-medium ${
                isSubFocused
                  ? 'text-sky-700 dark:text-sky-300'
                  : subState.phase === 'return'
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {subState.phase === 'call'
                ? 'Άνοιγμα πλαισίου μνήμης'
                : subState.phase === 'subprogram'
                  ? 'Ενεργή εκτέλεση εντολών'
                  : subState.phase === 'return'
                    ? 'Ολοκλήρωση κλήσης'
                    : 'Ανενεργό'}
            </div>
          </div>
        </div>

        {subState.callExpression && (
          <div className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              Εντολή κλήσης:
            </span>
            <code className="font-mono font-semibold text-sky-700 dark:text-sky-300 break-all">
              {subState.callExpression}
            </code>
          </div>
        )}

        {subState.errorNote && (
          <div className="rounded-lg border border-rose-400/70 dark:border-rose-700/80 bg-rose-50 dark:bg-rose-950/40 px-3 py-2.5 flex items-start gap-2 text-xs text-rose-800 dark:text-rose-200">
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
            <div className="space-y-0.5 min-w-0">
              <div className="font-bold">Σφάλμα Μεταβίβασης Παραμέτρου (Μη έγκυρη κλήση)</div>
              <div>{subState.errorNote}</div>
            </div>
          </div>
        )}
      </div>

      {/* Optional Nested Call Stack View */}
      {subState.callStack && subState.callStack.length > 0 && (
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 p-3 space-y-2 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <Layers className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              Στοίβα Κλήσεων (Call Stack — Κορυφή προς Βάση)
            </h3>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Βάθος: {subState.callStack.length} {subState.callStack.length === 1 ? 'πλαίσιο' : 'πλαίσια'}
            </span>
          </div>
          <div className="space-y-1.5">
            {[...subState.callStack].reverse().map((frame, revIdx) => {
              const depth = subState.callStack!.length - 1 - revIdx;
              const kindBadge =
                frame.kind === 'program'
                  ? 'ΠΡΟΓΡΑΜΜΑ'
                  : frame.kind === 'function'
                    ? 'ΣΥΝΑΡΤΗΣΗ'
                    : 'ΔΙΑΔΙΚΑΣΙΑ';
              return (
                <div
                  key={`${frame.name}-${depth}`}
                  className={`rounded-lg border p-2.5 space-y-1.5 transition-all ${
                    frame.active
                      ? 'border-sky-500 bg-sky-50/75 dark:bg-sky-950/35 ring-1 ring-sky-500/25'
                      : 'border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/50 opacity-85'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                          frame.active
                            ? 'bg-sky-600 text-white dark:bg-sky-400 dark:text-slate-950'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        Επ.{depth}
                      </span>
                      <span className="text-[10.5px] font-mono text-slate-500 dark:text-slate-400">
                        {kindBadge}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-900 dark:text-white truncate">
                        {frame.name}
                      </span>
                    </div>
                    <span
                      className={`text-[10.5px] font-medium ${
                        frame.active
                          ? 'text-sky-700 dark:text-sky-300'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {frame.note ?? (frame.active ? 'Ενεργό πλαίσιο (κορυφή)' : 'Σε αναμονή')}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {frame.vars.map((v) => (
                      <div
                        key={v.name}
                        className={`inline-flex items-center gap-1.5 rounded border px-2 py-1 text-xs font-mono ${
                          v.role === 'return'
                            ? 'border-emerald-500/60 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                            : v.highlight
                              ? 'border-sky-500 bg-white dark:bg-slate-900 text-sky-800 dark:text-sky-200 font-semibold'
                              : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        <span className="text-slate-500 dark:text-slate-400">{v.name}:</span>
                        <span className="font-bold tabular-nums">{v.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Parameter Binding Bridge */}
      {subState.bindings.length > 0 && (
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 p-3 space-y-2 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Αντιστοίχιση Παραμέτρων (Πραγματικές ↔ Τυπικές)
            </h3>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {subState.kind === 'function'
                ? 'Μεταβίβαση με τιμή (μόνο είσοδος)'
                : 'Μεταβίβαση με αναφορά (1η ↔ 1η, 2η ↔ 2η, ...)'}
            </span>
          </div>

          <div className="space-y-1.5">
            {subState.bindings.map((b, idx) => (
              <div
                key={`${b.formalName}-${idx}`}
                className={`grid grid-cols-12 items-center gap-1.5 rounded-lg border px-2 py-2 transition-colors min-w-0 ${
                  b.changed
                    ? 'border-emerald-500/45 bg-emerald-50/70 dark:bg-emerald-950/30'
                    : 'border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/50'
                }`}
              >
                {/* Actual Argument (Caller) */}
                <div className="col-span-5 flex items-center justify-between gap-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1.5 min-w-0">
                  <span className="hidden sm:inline text-[11px] text-slate-400 dark:text-slate-500 shrink-0">
                    Πραγμ.
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                    {b.actualName}
                  </span>
                  <span className="font-mono text-xs font-bold text-sky-700 dark:text-sky-300 tabular-nums shrink-0">
                    {b.actualValue}
                  </span>
                </div>

                {/* Direction Indicator */}
                <div className="col-span-2 flex flex-col items-center justify-center text-center min-w-0">
                  {b.mode === 'in' ? (
                    <ArrowRight className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  ) : b.mode === 'out' ? (
                    <ArrowLeft className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <ArrowLeftRight className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  )}
                  <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 leading-tight truncate max-w-full">
                    {b.mode === 'in' ? 'τιμή' : b.mode === 'out' ? 'έξοδος' : 'αναφορά'}
                  </span>
                </div>

                {/* Formal Parameter (Subprogram) */}
                <div className="col-span-5 flex items-center justify-between gap-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1.5 min-w-0">
                  <span className="hidden sm:inline text-[11px] text-slate-400 dark:text-slate-500 shrink-0">
                    Τυπ.
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                    {b.formalName}
                  </span>
                  <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300 tabular-nums shrink-0">
                    {b.formalValue}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {subState.returnTarget && subState.returnValue !== undefined && (
            <div className="flex items-center justify-between gap-2 rounded-lg border border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/30 px-3 py-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800 dark:text-emerald-200">
                <CornerDownLeft className="w-3.5 h-3.5" />
                Αποτέλεσμα Επιστροφής:
              </span>
              <span className="font-mono font-bold text-emerald-800 dark:text-emerald-200 tabular-nums">
                {subState.returnTarget} ({subState.returnValue})
              </span>
            </div>
          )}
        </div>
      )}

      {/* Dual Memory Scope Boxes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-1.5 min-w-0">
        {/* Caller Memory */}
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 p-3 space-y-2 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Μνήμη Κυρίου Προγράμματος
            </h3>
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              Καθολικό πλαίσιο
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {subState.callerVars.map((v) => (
              <div
                key={v.name}
                className={`rounded-lg border px-2.5 py-2 flex flex-col justify-between transition-colors min-w-0 ${
                  v.highlight
                    ? 'border-sky-500 bg-sky-50/80 dark:bg-sky-950/40'
                    : 'border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/60'
                }`}
              >
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                  {v.name}
                </span>
                <span className="font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums mt-0.5 truncate">
                  {v.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Subprogram Memory */}
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 p-3 space-y-2 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Μνήμη Υποπρογράμματος
            </h3>
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              {subState.subActive ? 'Τοπικό πλαίσιο (ενεργό)' : 'Ανενεργό πλαίσιο'}
            </span>
          </div>

          {!subState.subActive ? (
            <div className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-950/40 px-3 py-4 text-xs text-slate-500 dark:text-slate-400 text-center">
              Οι τυπικές παράμετροι και οι τοπικές μεταβλητές είναι ενεργές μόνο κατά τη διάρκεια
              εκτέλεσης του υποπρογράμματος.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {subState.subVars.map((v) => (
                <div
                  key={v.name}
                  className={`rounded-lg border px-2.5 py-2 flex flex-col justify-between transition-colors min-w-0 ${
                    v.role === 'return'
                      ? 'border-emerald-500/60 bg-emerald-50/75 dark:bg-emerald-950/35'
                      : v.highlight
                        ? 'border-sky-500 bg-sky-50/80 dark:bg-sky-950/40'
                        : 'border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-mono text-slate-600 dark:text-slate-300 truncate">
                      {v.name}
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 shrink-0">
                      {v.role === 'return'
                        ? 'τιμή'
                        : v.role === 'local'
                          ? 'τοπική'
                          : 'παρ.'}
                    </span>
                  </div>
                  <span className="font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums mt-0.5 truncate">
                    {v.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Optional Array Preview when array is passed as parameter */}
      {subState.arrayPreview && (
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 p-3 space-y-2 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Layers className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              Πίνακας {subState.arrayPreview.name}
            </span>
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              Κοινή μνήμη κατά την κλήση
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {subState.arrayPreview.items.map((item) => (
              <div
                key={item.index}
                className={`min-w-[44px] rounded-lg border px-2 py-1.5 text-center transition-colors ${
                  item.highlight
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-100'
                    : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 text-slate-800 dark:text-slate-200'
                }`}
              >
                <div className="font-mono text-xs font-bold tabular-nums">{item.value}</div>
                <div className="font-mono text-[10px] text-slate-400 dark:text-slate-500">
                  [{item.index}]
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Optional Call History + Status */}
      {(subState.callHistory?.length || subState.statusText) && (
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/50 px-3.5 py-2.5 space-y-1.5 text-xs">
          {subState.callHistory && subState.callHistory.length > 0 && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-600 dark:text-slate-300 font-mono">
              {subState.callHistory.map((item, idx) => (
                <span key={idx}>
                  {idx + 1}. {item}
                </span>
              ))}
            </div>
          )}
          {subState.statusText && (
            <div className="text-slate-600 dark:text-slate-300">{subState.statusText}</div>
          )}
        </div>
      )}
    </div>
  );
};
