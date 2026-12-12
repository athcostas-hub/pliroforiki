import React, { useEffect, useMemo, useState } from 'react';
import { BarChart3, ChevronLeft, ChevronRight, Grid3X3, Pause, Play, RotateCcw } from 'lucide-react';
import type { UnitContent } from '../types/aepp';
import { ArrayAnimationView } from './ArrayAnimationView';
import { ArrayColumns2DStage } from './ArrayColumns2DStage';
import { FlowchartSvg } from './FlowchartSvg';
import { GlossaCodeViewer } from './GlossaCodeViewer';
import { MatrixGridView } from './MatrixGridView';
import { SubprogramStageView } from './SubprogramStageView';
import { DataStructureStageView } from './DataStructureStageView';

interface SimulatorViewProps {
  unit: UnitContent;
}

function toDraftMap(values: Record<string, number>): Record<string, string> {
  const out: Record<string, string> = {};
  Object.entries(values).forEach(([k, v]) => {
    out[k] = String(v);
  });
  return out;
}

export const SimulatorView: React.FC<SimulatorViewProps> = ({ unit }) => {
  const [exampleIdx, setExampleIdx] = useState(0);
  const activeExample = unit.examples[exampleIdx] ?? unit.examples[0];

  const [inputValues, setInputValues] = useState<Record<string, number>>(
    () => activeExample.presets[0].values
  );
  const [customDrafts, setCustomDrafts] = useState<Record<string, string>>(() =>
    toDraftMap(activeExample.presets[0].values)
  );
  const [stepIdx, setStepIdx] = useState(0);
  const [animateToken, setAnimateToken] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const columnsStageMode: '1d-seq-search' | '1d-bin-search' | '1d-bubble-sort' | '2d-bubble-sort' | null =
    unit.id === 'array-seq-search'
      ? '1d-seq-search'
      : unit.id === 'array-bin-search'
        ? '1d-bin-search'
        : unit.id === 'array-bubble-sort'
          ? '1d-bubble-sort'
          : unit.id === 'matrix-bubble-sort'
            ? '2d-bubble-sort'
            : null;

  const [visView, setVisView] = useState<'columns' | 'cells'>(() =>
    columnsStageMode ? 'columns' : 'cells'
  );

  const handleSelectExample = (idx: number) => {
    const nextEx = unit.examples[idx];
    const initialValues = nextEx.presets[0].values;
    setExampleIdx(idx);
    setInputValues(initialValues);
    setCustomDrafts(toDraftMap(initialValues));
    setStepIdx(0);
    setAnimateToken(false);
    setIsPlaying(false);
  };

  const steps = useMemo(
    () => activeExample.buildSteps(inputValues),
    [activeExample, inputValues]
  );

  const safeStepIdx = Math.min(stepIdx, steps.length - 1);
  const currentStep = steps[safeStepIdx];
  const isAtStart = safeStepIdx === 0;
  const isAtEnd = safeStepIdx >= steps.length - 1;

  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = steps.length > 45 ? 550 : steps.length > 24 ? 950 : 1550;
    const timer = window.setInterval(() => {
      setAnimateToken(true);
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, steps.length]);

  const applyPreset = (values: Record<string, number>) => {
    setInputValues(values);
    setCustomDrafts(toDraftMap(values));
    setStepIdx(0);
    setAnimateToken(false);
    setIsPlaying(false);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextValues: Record<string, number> = { ...inputValues };
    activeExample.inputsSpec.forEach((spec) => {
      const raw = customDrafts[spec.name] ?? '';
      const parsed = Number(raw.replace(',', '.'));
      if (!Number.isNaN(parsed)) {
        nextValues[spec.name] = Math.max(spec.min, Math.min(spec.max, parsed));
      }
    });
    setInputValues(nextValues);
    setCustomDrafts(toDraftMap(nextValues));
    setStepIdx(0);
    setAnimateToken(false);
    setIsPlaying(false);
  };

  const handleNext = () => {
    setIsPlaying(false);
    if (!isAtEnd) {
      setAnimateToken(true);
      setStepIdx((p) => p + 1);
    }
  };

  const handlePrev = () => {
    setIsPlaying(false);
    if (!isAtStart) {
      setAnimateToken(true);
      setStepIdx((p) => p - 1);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setAnimateToken(false);
    setStepIdx(0);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (isAtEnd) {
      setAnimateToken(false);
      setStepIdx(0);
    } else {
      setAnimateToken(true);
    }
    setIsPlaying(true);
  };

  const varEntries = Object.entries(currentStep.vars);

  const condBadgeStyle =
    currentStep.stateKind === 'true'
      ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/30'
      : currentStep.stateKind === 'false'
        ? 'text-rose-700 dark:text-rose-300 bg-rose-500/10 border-rose-500/30'
        : 'text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700';

  const isPresetActive = (presetVals: Record<string, number>) =>
    Object.entries(presetVals).every(([k, v]) => inputValues[k] === v);

  return (
    <div className="space-y-3">
      {/* Example & Inputs Card */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 space-y-3 overflow-hidden">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Παραδείγματα:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 w-full">
            {unit.examples.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => handleSelectExample(idx)}
                className={`w-full min-h-[34px] inline-flex items-center justify-center px-2.5 py-1.5 rounded-lg text-xs border transition-colors text-center cursor-pointer ${
                  idx === exampleIdx
                    ? 'bg-sky-600 text-white border-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500 font-semibold'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-sky-500 hover:bg-white dark:hover:bg-slate-800/90 font-medium'
                }`}
              >
                {ex.title}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {activeExample.summary}
          </p>

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
              Είσοδος:
            </span>
            <div className="flex flex-wrap items-center gap-2 w-full min-w-0">
              {activeExample.presets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPreset(preset.values)}
                  className={`flex-1 basis-[120px] max-w-full min-h-[32px] inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-mono font-medium border transition-colors text-center cursor-pointer ${
                    isPresetActive(preset.values)
                      ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/40'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-500 hover:bg-white dark:hover:bg-slate-800/90'
                  }`}
                >
                  {preset.label}
                </button>
              ))}

              <form
                onSubmit={handleCustomSubmit}
                className={`flex-1 ${
                  activeExample.inputsSpec.length > 1 ? 'basis-[270px]' : 'basis-[180px]'
                } max-w-full min-w-0 flex flex-wrap items-center gap-1.5`}
              >
                {activeExample.inputsSpec.map((spec) => (
                  <label
                    key={spec.name}
                    className="inline-flex items-center gap-1 text-xs font-mono text-slate-600 dark:text-slate-300 shrink-0"
                  >
                    <span>{spec.name}=</span>
                    <input
                      type="number"
                      min={spec.min}
                      max={spec.max}
                      step={spec.step}
                      value={customDrafts[spec.name] ?? ''}
                      onChange={(e) =>
                        setCustomDrafts((prev) => ({ ...prev, [spec.name]: e.target.value }))
                      }
                      className="w-14 sm:w-16 min-h-[32px] px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                      aria-label={`Τιμή εισόδου ${spec.name}`}
                    />
                  </label>
                ))}
                <button
                  type="submit"
                  className="flex-1 min-w-[84px] max-w-full min-h-[32px] inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 whitespace-nowrap cursor-pointer transition-colors"
                >
                  Εφαρμογή
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Execution Controls Card */}
      <div className="sticky top-[var(--controls-sticky-top,198px)] z-10 -mx-1 px-1 pb-1.5 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur-sm">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 sm:p-3">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <button
              type="button"
              onClick={handleTogglePlay}
              className={`w-full min-h-[32px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap cursor-pointer transition-colors ${
                isPlaying
                  ? 'border-sky-500 bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-500/60'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500 hover:bg-white dark:hover:bg-slate-800/90'
              }`}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Παύση' : 'Εκτέλεση'}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              disabled={isAtStart}
              className="w-full min-h-[32px] inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500 hover:bg-white dark:hover:bg-slate-800/90 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Προηγούμενο
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={isAtEnd}
              className="w-full min-h-[32px] inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer transition-colors"
            >
              Επόμενο Βήμα
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="w-full min-h-[32px] inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500 hover:bg-white dark:hover:bg-slate-800/90 whitespace-nowrap cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Επαναφορά
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-Zone Sandbox: Code & Flowchart Side-by-Side */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-6 xl:col-span-5 h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 lg:p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Πρόγραμμα στη ΓΛΩΣΣΑ
            </h2>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              Βήμα {safeStepIdx + 1} / {steps.length}
            </span>
          </div>

          <GlossaCodeViewer
            lines={activeExample.lines}
            activeLineIndex={currentStep.lineIndex}
            stateKind={currentStep.stateKind}
          />

          {activeExample.labels.kind !== 'array-animation' && currentStep.arrayState && (
            <ArrayAnimationView variant="compact" arrayState={currentStep.arrayState} />
          )}

          <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                Πίνακας Τιμών Μεταβλητών
              </div>
              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full text-center font-mono text-xs lg:text-sm tabular-nums border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400 text-xs">
                      {varEntries.map(([name]) => (
                        <th key={name} className="px-2.5 py-1.5 border-b border-slate-200 dark:border-slate-800 font-medium">
                          {name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="text-sky-700 dark:text-sky-300 font-semibold">
                      {varEntries.map(([name, val]) => (
                        <td key={name} className="px-2.5 py-2">
                          {val}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                Οθόνη Εξόδου (ΓΡΑΨΕ)
              </div>
              <div className="min-h-[64px] rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 px-3 py-2 font-mono text-xs lg:text-sm text-slate-800 dark:text-slate-200">
                {currentStep.outputs.length > 0 ? (
                  currentStep.outputs.map((line, i) => (
                    <div key={i}>&gt; {line}</div>
                  ))
                ) : (
                  <span className="text-slate-400 dark:text-slate-600">— Καμία έξοδος ακόμη</span>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/30 px-4 py-3 text-sm text-slate-800 dark:text-slate-200">
            {currentStep.explanation}
          </div>
        </div>

        <div className="md:col-span-6 xl:col-span-7 h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 lg:p-5 flex flex-col gap-3">
          {columnsStageMode && (
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Λειτουργία Απεικόνισης:
              </span>
              <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 p-0.5 gap-1">
                <button
                  type="button"
                  onClick={() => setVisView('columns')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    visView === 'columns'
                      ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  Κολώνες (2D)
                </button>
                <button
                  type="button"
                  onClick={() => setVisView('cells')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    visView === 'cells'
                      ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Grid3X3 className="w-3.5 h-3.5" />
                  Πίνακας Κελιών
                </button>
              </div>
            </div>
          )}

          {columnsStageMode && visView === 'columns' ? (
            <ArrayColumns2DStage
              mode={columnsStageMode}
              arrayState={currentStep.arrayState}
              matrixState={currentStep.matrixState}
              title={`2D Προσομοίωση (Πλάνο από Μπροστά) — ${unit.shortTitle}`}
            />
          ) : activeExample.labels.kind === 'subprogram-stage' ? (
            <SubprogramStageView
              subState={currentStep.subprogramState}
              title={`Αναπαράσταση Κλήσης & Μνήμης — ${unit.shortTitle}`}
            />
          ) : activeExample.labels.kind === 'ds-stage' ? (
            <DataStructureStageView
              dsState={currentStep.dsState}
              title={`Οπτικοποίηση Δομής Δεδομένων — ${unit.shortTitle}`}
            />
          ) : activeExample.labels.kind === 'matrix-stage' ? (
            <MatrixGridView
              matrixState={currentStep.matrixState}
              title={`Αναπαράσταση 2D Πίνακα — ${unit.shortTitle}`}
            />
          ) : activeExample.labels.kind === 'array-animation' ? (
            <ArrayAnimationView
              variant="panel"
              arrayState={currentStep.arrayState}
              title={`Κινούμενη Αναπαράσταση — ${unit.shortTitle}`}
            />
          ) : (
            <>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Διάγραμμα Ροής (ΓΛΩΣΣΑ)
                </h2>
                <span className={`text-xs font-mono font-medium px-2.5 py-0.5 rounded-md border ${condBadgeStyle}`}>
                  {currentStep.condLabel.replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/<-/g, '←')}
                </span>
              </div>

              <FlowchartSvg
                labels={activeExample.labels}
                step={currentStep}
                animateToken={animateToken}
                isPlaying={isPlaying}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};
