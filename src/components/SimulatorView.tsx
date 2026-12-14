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

const BTN_NEUTRAL =
  'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/85 text-slate-700 dark:text-slate-200 hover:border-sky-400/70 hover:bg-slate-50 dark:hover:bg-slate-800';
const BTN_ACTIVE =
  'bg-sky-200 text-slate-950 border-sky-400 dark:bg-sky-400 dark:text-slate-950 dark:border-sky-300 font-semibold';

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
  const [lastControlAction, setLastControlAction] = useState<
    'play' | 'prev' | 'next' | 'reset' | null
  >(null);
  const [isCustomApplied, setIsCustomApplied] = useState(false);

  const isDsUnit = unit.id.startsWith('ds-') || activeExample.labels.kind === 'ds-stage';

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
    setLastControlAction(null);
    setIsCustomApplied(false);
  };

  const steps = useMemo(
    () => activeExample.buildSteps(inputValues),
    [activeExample, inputValues]
  );
  const codeLines = useMemo(
    () => (activeExample.getLines ? activeExample.getLines(inputValues) : activeExample.lines),
    [activeExample, inputValues]
  );

  const safeStepIdx = Math.min(stepIdx, steps.length - 1);
  const currentStep = steps[safeStepIdx];
  const isAtStart = safeStepIdx === 0;
  const isAtEnd = safeStepIdx >= steps.length - 1;

  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = steps.length > 45 ? 550 : steps.length > 24 ? 950 : 1550;
    if (safeStepIdx >= steps.length - 1) {
      const doneTimer = window.setTimeout(() => {
        setIsPlaying(false);
        setAnimateToken(false);
      }, intervalMs);
      return () => window.clearTimeout(doneTimer);
    }
    const timer = window.setTimeout(() => {
      setAnimateToken(true);
      setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
    }, intervalMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeStepIdx, steps.length]);

  const applyPreset = (values: Record<string, number>) => {
    setInputValues(values);
    setCustomDrafts(toDraftMap(values));
    setStepIdx(0);
    setAnimateToken(false);
    setIsPlaying(false);
    setLastControlAction(null);
    setIsCustomApplied(false);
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
    setLastControlAction(null);
    setIsCustomApplied(true);
  };

  const handleNext = () => {
    setIsPlaying(false);
    setLastControlAction('next');
    if (!isAtEnd) {
      setAnimateToken(true);
      setStepIdx((p) => p + 1);
    }
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setLastControlAction('prev');
    if (!isAtStart) {
      setAnimateToken(true);
      setStepIdx((p) => p - 1);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setLastControlAction('reset');
    setAnimateToken(false);
    setStepIdx(0);
  };

  const handleTogglePlay = () => {
    setLastControlAction('play');
    if (isPlaying) {
      setIsPlaying(false);
      setAnimateToken(false);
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
    !isCustomApplied &&
    Object.entries(presetVals).every(([k, v]) => inputValues[k] === v);

  const showInputsRow = activeExample.inputsSpec.length > 0 || activeExample.presets.length > 1;
  const activeControl = isPlaying ? 'play' : lastControlAction;

  return (
    <div className="space-y-1.5 min-w-0">
      {/* Example & Inputs Card */}
      <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 space-y-2 overflow-hidden">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Παραδείγματα:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5 w-full">
            {unit.examples.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => handleSelectExample(idx)}
                className={`w-full min-h-[34px] inline-flex items-center justify-center px-2.5 py-1.5 rounded-lg text-xs border transition-colors text-center cursor-pointer ${
                  idx === exampleIdx ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
                }`}
              >
                {ex.title}
              </button>
            ))}
          </div>
        </div>

        {showInputsRow && (
          activeExample.inputsSpec.length === 0 ? (
            <div className="space-y-1.5 pt-0.5">
              <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                Σενάριο:
              </span>
              <div className="flex flex-wrap items-center gap-2 w-full min-w-0">
                {activeExample.presets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => applyPreset(preset.values)}
                    className={`flex-1 basis-[120px] max-w-full min-h-[32px] inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs ${
                      isDsUnit ? '' : 'font-mono'
                    } border transition-colors text-center cursor-pointer ${
                      isPresetActive(preset.values)
                        ? BTN_ACTIVE
                        : `${BTN_NEUTRAL} font-medium`
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row md:items-stretch gap-3 pt-0.5 w-full min-w-0">
              {activeExample.presets.length > 0 && (
                <>
                  <div className="md:flex-[1.35] min-w-0 space-y-1.5">
                    <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Προτεινόμενη είσοδος:
                    </span>
                    <div className="flex flex-wrap items-center gap-2 w-full min-w-0">
                      {activeExample.presets.map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => applyPreset(preset.values)}
                          className={`flex-1 basis-[120px] max-w-full min-h-[32px] inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs ${
                            isDsUnit ? '' : 'font-mono'
                          } border transition-colors text-center cursor-pointer ${
                            isPresetActive(preset.values)
                              ? BTN_ACTIVE
                              : `${BTN_NEUTRAL} font-medium`
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div
                    className="hidden md:block w-px bg-slate-300 dark:bg-slate-700 self-stretch my-1 shrink-0"
                    aria-hidden="true"
                  />
                </>
              )}

              <div className="md:flex-1 min-w-0 space-y-1.5 border-t border-slate-300 dark:border-slate-700 pt-2.5 md:border-t-0 md:pt-0">
                <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Custom είσοδος από το χρήστη:
                </span>
                <form
                  onSubmit={handleCustomSubmit}
                  className="w-full min-w-0 flex flex-wrap items-center gap-1.5"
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
                        className="w-14 sm:w-16 min-h-[32px] px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-sky-400"
                        aria-label={`Τιμή εισόδου ${spec.name}`}
                      />
                    </label>
                  ))}
                  <button
                    type="submit"
                    className={`flex-1 min-w-[88px] max-w-[180px] min-h-[32px] inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs border whitespace-nowrap cursor-pointer transition-colors ${
                      isCustomApplied ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
                    }`}
                  >
                    Εφαρμογή
                  </button>
                </form>
              </div>
            </div>
          )
        )}
      </div>

      {/* Sticky Execution Controls Card */}
      <div className="sticky top-[var(--controls-sticky-top,198px)] z-10 pb-0 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur-sm">
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5">
            <button
              type="button"
              onClick={handleTogglePlay}
              className={`w-full min-h-[32px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border whitespace-nowrap cursor-pointer transition-colors ${
                activeControl === 'play' ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
              }`}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Παύση' : 'Εκτέλεση'}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              disabled={isAtStart}
              className={`w-full min-h-[32px] inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs border disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer transition-colors ${
                activeControl === 'prev' ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Προηγούμενο
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={isAtEnd}
              className={`w-full min-h-[32px] inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs border disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer transition-colors ${
                activeControl === 'next' ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
              }`}
            >
              Επόμενο Βήμα
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={handleReset}
              className={`w-full min-h-[32px] inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs border whitespace-nowrap cursor-pointer transition-colors ${
                activeControl === 'reset' ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Επαναφορά
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-Zone Sandbox */}
      {isDsUnit ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1.5 items-stretch min-w-0">
          {/* Conceptual Step Summary Panel (Zero Code) */}
          <div className="md:col-span-5 xl:col-span-4 min-w-0 h-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Επεξήγηση Σχήματος
              </h2>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                Βήμα {safeStepIdx + 1} / {steps.length}
              </span>
            </div>

            {currentStep.condLabel && (
              <div className="inline-flex self-start items-center px-2.5 py-1 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-semibold text-slate-700 dark:text-slate-200">
                {currentStep.condLabel}
              </div>
            )}

            <div className="rounded-lg border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/30 px-3.5 py-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {currentStep.explanation}
            </div>

            {varEntries.length > 0 && (
              <div className="space-y-1.5 min-w-0">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Στοιχεία Τρέχοντος Σταδίου
                </div>
                <div className="rounded-lg border border-slate-300 dark:border-slate-700 divide-y divide-slate-200 dark:divide-slate-700/70 overflow-hidden">
                  {varEntries.map(([label, val]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-3 px-3 py-2 text-xs min-w-0"
                    >
                      <span className="text-slate-500 dark:text-slate-400 font-medium">
                        {label}
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-slate-100 text-right break-words">
                        {val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-auto pt-2 border-t border-slate-200 dark:border-slate-700/70 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" aria-hidden="true" />
                Ενεργό στοιχείο
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" aria-hidden="true" />
                Εντοπίστηκε / Εντός διαδρομής
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" aria-hidden="true" />
                Σύγκριση / Εισαγωγή
              </span>
            </div>
          </div>

          {/* Interactive Diagram Stage */}
          <div className="md:col-span-7 xl:col-span-8 min-w-0 h-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 flex flex-col gap-2.5">
            <DataStructureStageView
              dsState={currentStep.dsState}
              title={`Αναπαράσταση — ${activeExample.title}`}
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1.5 items-stretch min-w-0">
          <div className="md:col-span-6 xl:col-span-5 min-w-0 h-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 lg:p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Πρόγραμμα στη ΓΛΩΣΣΑ
              </h2>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                Βήμα {safeStepIdx + 1} / {steps.length}
              </span>
            </div>

            <GlossaCodeViewer
              lines={codeLines}
              activeLineIndex={currentStep.lineIndex}
              stateKind={currentStep.stateKind}
            />

            {activeExample.labels.kind !== 'array-animation' && currentStep.arrayState && (
              <ArrayAnimationView variant="compact" arrayState={currentStep.arrayState} />
            )}

            <div
              className={`mt-auto grid gap-2 pt-2 border-t border-slate-200 dark:border-slate-700/70 min-w-0 ${
                varEntries.length > 4 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                  Πίνακας Τιμών Μεταβλητών
                </div>
                <div className="rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden grid grid-cols-[repeat(auto-fit,minmax(58px,1fr))] text-center font-mono text-xs lg:text-sm tabular-nums">
                  {varEntries.map(([name, val]) => (
                    <div
                      key={name}
                      className="flex flex-col min-w-0 border-b border-r border-slate-200 dark:border-slate-700/70 -mb-px -mr-px"
                    >
                      <div className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400 text-[11px] font-medium px-1.5 py-1 border-b border-slate-200 dark:border-slate-700/70 truncate">
                        {name}
                      </div>
                      <div className="text-sky-700 dark:text-sky-300 font-semibold px-1.5 py-1.5 truncate">
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                  Οθόνη Εξόδου (ΓΡΑΨΕ)
                </div>
                <div className="min-h-[58px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 px-3 py-2 font-mono text-xs lg:text-sm text-slate-800 dark:text-slate-200 break-words">
                  {currentStep.outputs.length > 0 ? (
                    currentStep.outputs.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))
                  ) : (
                    <span className="text-slate-400 dark:text-slate-600">— Καμία έξοδος ακόμη</span>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/30 px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-200">
              {currentStep.explanation}
            </div>
          </div>

          <div className="md:col-span-6 xl:col-span-7 min-w-0 h-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 lg:p-4 flex flex-col gap-2.5">
            {columnsStageMode && (
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-700/70">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Λειτουργία Απεικόνισης:
                </span>
                <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 p-0.5 gap-1">
                  <button
                    type="button"
                    onClick={() => setVisView('columns')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs border transition-colors cursor-pointer ${
                      visView === 'columns'
                        ? BTN_ACTIVE
                        : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium'
                    }`}
                  >
                    <BarChart3 className="w-3.5 h-3.5" />
                    Κολώνες (2D)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisView('cells')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs border transition-colors cursor-pointer ${
                      visView === 'cells'
                        ? BTN_ACTIVE
                        : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium'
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
                title={`2D Προσομοίωση — ${unit.shortTitle}`}
              />
            ) : activeExample.labels.kind === 'subprogram-stage' ? (
              <SubprogramStageView
                subState={currentStep.subprogramState}
                title={`Αναπαράσταση Κλήσης & Μνήμης — ${unit.shortTitle}`}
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
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    Διάγραμμα Ροής (ΓΛΩΣΣΑ)
                  </h2>
                  <span className={`text-xs font-mono font-medium px-2.5 py-0.5 rounded-md border max-w-full truncate ${condBadgeStyle}`}>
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
      )}
    </div>
  );
};
