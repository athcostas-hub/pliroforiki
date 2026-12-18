import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Grid3X3,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type { SimStep, UnitContent } from '../types/aepp';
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
const SEQ_SPEED_OPTIONS = [1, 1.5, 2, 0.5] as const;
type PlaybackSpeed = (typeof SEQ_SPEED_OPTIONS)[number];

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
  const [openMenu, setOpenMenu] = useState<'example' | 'input' | 'custom' | null>(null);
  const [playbackSpeed, setPlaybackSpeed] = useState<PlaybackSpeed>(1);
  const compactToolbarRef = useRef<HTMLDivElement>(null);

  const isDsUnit = unit.id.startsWith('ds-') || activeExample.labels.kind === 'ds-stage';

  useEffect(() => {
    if (!openMenu) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (compactToolbarRef.current && !compactToolbarRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenu]);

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
  const [conversionIdx, setConversionIdx] = useState<number | null>(null);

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
    setConversionIdx(null);
    setOpenMenu(null);
  };

  const handleSelectConversion = (nextIdx: number | null) => {
    setConversionIdx(nextIdx);
    setStepIdx(0);
    setAnimateToken(false);
    setIsPlaying(false);
    setLastControlAction(null);
  };

  const conversions = activeExample.loopConversions ?? [];
  const activeConversion =
    conversionIdx !== null && conversions[conversionIdx] ? conversions[conversionIdx] : null;
  const steps = useMemo(
    () =>
      activeConversion?.buildSteps
        ? activeConversion.buildSteps(inputValues)
        : activeExample.buildSteps(inputValues),
    [activeConversion, activeExample, inputValues]
  );
  const baseCodeLines = useMemo(
    () => (activeExample.getLines ? activeExample.getLines(inputValues) : activeExample.lines),
    [activeExample, inputValues]
  );
  const codeLines = activeConversion ? activeConversion.lines : baseCodeLines;
  const hasActiveSteps = !activeConversion || Boolean(activeConversion.buildSteps);

  const safeStepIdx = Math.min(stepIdx, steps.length - 1);
  const currentStep = steps[safeStepIdx];
  const isAtStart = safeStepIdx === 0;
  const isAtEnd = safeStepIdx >= steps.length - 1;

  const isSelectionUnit =
    unit.id === 'simple-if' ||
    unit.id === 'compound-if' ||
    unit.id === 'multi-if' ||
    unit.id === 'nested-if' ||
    unit.id === 'select-case';
  const conversionBarLabel = isSelectionUnit ? 'Μετατροπή επιλογής:' : 'Μετατροπή βρόχου:';
  const activeFlowchartLabels = activeConversion?.labels ?? activeExample.labels;
  const effectiveFlowchartStep: SimStep = hasActiveSteps
    ? currentStep
    : {
        ...currentStep,
        activeNodeId: '',
        stateKind: 'neutral',
        path: [],
      };

  useEffect(() => {
    if (!isPlaying) return;
    const baseIntervalMs = steps.length > 45 ? 550 : steps.length > 24 ? 950 : 1550;
    const intervalMs = Math.round(baseIntervalMs / playbackSpeed);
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
  }, [isPlaying, safeStepIdx, steps.length, playbackSpeed]);

  const applyPreset = (values: Record<string, number>) => {
    setInputValues(values);
    setCustomDrafts(toDraftMap(values));
    setStepIdx(0);
    setAnimateToken(false);
    setIsPlaying(false);
    setLastControlAction(null);
    setIsCustomApplied(false);
    setOpenMenu(null);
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
    setOpenMenu(null);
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

  const handleCycleSpeed = () => {
    setPlaybackSpeed((prev) => {
      const idx = SEQ_SPEED_OPTIONS.indexOf(prev);
      return SEQ_SPEED_OPTIONS[(idx + 1) % SEQ_SPEED_OPTIONS.length];
    });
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

  const activePresetObj = !isCustomApplied
    ? activeExample.presets.find((p) => isPresetActive(p.values))
    : undefined;
  const customValuesSummary = activeExample.inputsSpec
    .map((spec) => `${spec.name} = ${inputValues[spec.name]}`)
    .join(', ');
  const activeInputLabel = isCustomApplied
    ? `Custom: ${customValuesSummary}`
    : activePresetObj
      ? activePresetObj.label
      : customValuesSummary;

  const isFlowchartPanel =
    !isDsUnit &&
    !(
      columnsStageMode &&
      !currentStep.arrayState?.extraArrays?.length &&
      !currentStep.matrixState?.secondary1DItems?.length &&
      visView === 'columns'
    ) &&
    activeExample.labels.kind !== 'subprogram-stage' &&
    activeExample.labels.kind !== 'matrix-stage' &&
    activeExample.labels.kind !== 'array-animation';

  const codeMaxLen = codeLines.reduce((max, l) => Math.max(max, l.length), 0);

  // Enlarge flowchart panel only from unused code-frame space, capped strictly at <= 45% width (left >= 55%)
  const sandboxGridCols = isFlowchartPanel
    ? codeMaxLen <= 28
      ? 'md:grid-cols-[clamp(55%,420px,58.333%)_minmax(0,1fr)] xl:grid-cols-[clamp(55%,420px,66.667%)_minmax(0,1fr)]'
      : codeMaxLen <= 32
        ? 'md:grid-cols-[clamp(55%,460px,58.333%)_minmax(0,1fr)] xl:grid-cols-[clamp(55%,460px,66.667%)_minmax(0,1fr)]'
        : codeMaxLen <= 36
          ? 'md:grid-cols-[clamp(55%,500px,58.333%)_minmax(0,1fr)] xl:grid-cols-[clamp(55%,500px,66.667%)_minmax(0,1fr)]'
          : codeMaxLen <= 40
            ? 'md:grid-cols-[clamp(55%,540px,58.333%)_minmax(0,1fr)] xl:grid-cols-[clamp(55%,540px,66.667%)_minmax(0,1fr)]'
            : codeMaxLen <= 44
              ? 'md:grid-cols-[clamp(55%,580px,58.333%)_minmax(0,1fr)] xl:grid-cols-[clamp(55%,580px,66.667%)_minmax(0,1fr)]'
              : codeMaxLen <= 48
                ? 'md:grid-cols-[clamp(55%,620px,58.333%)_minmax(0,1fr)] xl:grid-cols-[clamp(55%,620px,66.667%)_minmax(0,1fr)]'
                : codeMaxLen <= 52
                  ? 'md:grid-cols-[clamp(55%,660px,58.333%)_minmax(0,1fr)] xl:grid-cols-[clamp(55%,660px,66.667%)_minmax(0,1fr)]'
                  : codeMaxLen <= 56
                    ? 'md:grid-cols-[clamp(55%,700px,58.333%)_minmax(0,1fr)] xl:grid-cols-[clamp(55%,700px,66.667%)_minmax(0,1fr)]'
                    : 'md:grid-cols-[clamp(55%,780px,58.333%)_minmax(0,1fr)] xl:grid-cols-[clamp(55%,780px,66.667%)_minmax(0,1fr)]'
    : 'md:grid-cols-2';

  // Exact inner 2-column track matching lower panels inside a unified p-2 card (9px left+border inset)
  const toolbarGridCols = isDsUnit
    ? 'md:grid-cols-[calc(41.667%-5px)_minmax(0,1fr)] xl:grid-cols-[calc(33.333%-7px)_minmax(0,1fr)]'
    : isFlowchartPanel
      ? codeMaxLen <= 28
        ? 'md:grid-cols-[clamp(calc(55%+1px),411px,calc(58.333%+1.5px))_minmax(0,1fr)] xl:grid-cols-[clamp(calc(55%+1px),411px,calc(66.667%+3px))_minmax(0,1fr)]'
        : codeMaxLen <= 32
          ? 'md:grid-cols-[clamp(calc(55%+1px),451px,calc(58.333%+1.5px))_minmax(0,1fr)] xl:grid-cols-[clamp(calc(55%+1px),451px,calc(66.667%+3px))_minmax(0,1fr)]'
          : codeMaxLen <= 36
            ? 'md:grid-cols-[clamp(calc(55%+1px),491px,calc(58.333%+1.5px))_minmax(0,1fr)] xl:grid-cols-[clamp(calc(55%+1px),491px,calc(66.667%+3px))_minmax(0,1fr)]'
            : codeMaxLen <= 40
              ? 'md:grid-cols-[clamp(calc(55%+1px),531px,calc(58.333%+1.5px))_minmax(0,1fr)] xl:grid-cols-[clamp(calc(55%+1px),531px,calc(66.667%+3px))_minmax(0,1fr)]'
              : codeMaxLen <= 44
                ? 'md:grid-cols-[clamp(calc(55%+1px),571px,calc(58.333%+1.5px))_minmax(0,1fr)] xl:grid-cols-[clamp(calc(55%+1px),571px,calc(66.667%+3px))_minmax(0,1fr)]'
                : codeMaxLen <= 48
                  ? 'md:grid-cols-[clamp(calc(55%+1px),611px,calc(58.333%+1.5px))_minmax(0,1fr)] xl:grid-cols-[clamp(calc(55%+1px),611px,calc(66.667%+3px))_minmax(0,1fr)]'
                  : codeMaxLen <= 52
                    ? 'md:grid-cols-[clamp(calc(55%+1px),651px,calc(58.333%+1.5px))_minmax(0,1fr)] xl:grid-cols-[clamp(calc(55%+1px),651px,calc(66.667%+3px))_minmax(0,1fr)]'
                    : codeMaxLen <= 56
                      ? 'md:grid-cols-[clamp(calc(55%+1px),691px,calc(58.333%+1.5px))_minmax(0,1fr)] xl:grid-cols-[clamp(calc(55%+1px),691px,calc(66.667%+3px))_minmax(0,1fr)]'
                      : 'md:grid-cols-[clamp(calc(55%+1px),771px,calc(58.333%+1.5px))_minmax(0,1fr)] xl:grid-cols-[clamp(calc(55%+1px),771px,calc(66.667%+3px))_minmax(0,1fr)]'
      : 'md:grid-cols-2';

  const exampleDropdownEl = (
    <div className="relative w-full min-w-0">
              <button
                type="button"
                onClick={() => setOpenMenu((prev) => (prev === 'example' ? null : 'example'))}
                aria-expanded={openMenu === 'example'}
                aria-haspopup="listbox"
                className={`w-full min-h-[34px] px-3 py-1.5 rounded-lg border flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                  openMenu === 'example'
                    ? 'border-sky-500 dark:border-sky-400 bg-sky-50/70 dark:bg-slate-800 ring-2 ring-sky-400/25'
                    : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/85 hover:border-sky-400/80 hover:bg-white dark:hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                    Παράδειγμα:
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {exampleIdx + 1}. {activeExample.title}
                  </span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform duration-150 ${
                    openMenu === 'example' ? 'rotate-180 text-sky-600 dark:text-sky-400' : ''
                  }`}
                />
              </button>

              {openMenu === 'example' && (
                <div
                  role="listbox"
                  aria-label="Επιλογή παραδείγματος"
                  className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg p-1.5 space-y-0.5 max-h-[320px] overflow-y-auto"
                >
                  {unit.examples.map((ex, idx) => {
                    const selected = idx === exampleIdx;
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => handleSelectExample(idx)}
                        className={`w-full min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                          selected
                            ? 'bg-sky-100 dark:bg-sky-500/20 text-sky-950 dark:text-sky-200 font-semibold'
                            : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium'
                        }`}
                      >
                        <span className="truncate">
                          <span className="font-mono text-[11px] opacity-70 mr-1.5">
                            {idx + 1}.
                          </span>
                          {ex.title}
                        </span>
                        {selected && (
                          <Check className="w-3.5 h-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
    </div>
  );

  const inputsDropdownEl = showInputsRow ? (
    <div className="relative w-full min-w-0">
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenu((prev) =>
                      prev === 'input' || prev === 'custom' ? null : 'input'
                    )
                  }
                  aria-expanded={openMenu === 'input' || openMenu === 'custom'}
                  aria-haspopup="menu"
                  className={`w-full min-h-[34px] px-3 py-1.5 rounded-lg border flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                    openMenu === 'input' || openMenu === 'custom'
                      ? 'border-sky-500 dark:border-sky-400 bg-sky-50/70 dark:bg-slate-800 ring-2 ring-sky-400/25'
                      : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/85 hover:border-sky-400/80 hover:bg-white dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-1.5 min-w-0">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                      {activeExample.inputsSpec.length === 0 ? 'Σενάριο:' : 'Είσοδος:'}
                    </span>
                    <span
                      className={`${isDsUnit ? '' : 'font-mono'} font-semibold truncate ${
                        isCustomApplied
                          ? 'text-sky-700 dark:text-sky-300'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {activeInputLabel}
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform duration-150 ${
                      openMenu === 'input' || openMenu === 'custom'
                        ? 'rotate-180 text-sky-600 dark:text-sky-400'
                        : ''
                    }`}
                  />
                </button>

                {openMenu === 'input' && (
                  <div
                    role="menu"
                    aria-label={
                      activeExample.inputsSpec.length === 0
                        ? 'Επιλογή σεναρίου'
                        : 'Επιλογή τιμών εισόδου'
                    }
                    className="absolute right-0 left-0 sm:left-auto sm:min-w-[260px] sm:w-full top-full mt-1.5 z-30 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg p-1.5 space-y-0.5"
                  >
                    {activeExample.presets.length > 0 && (
                      <>
                        <div className="px-2.5 pt-1 pb-0.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                          {activeExample.inputsSpec.length === 0
                            ? 'Επιλογή σεναρίου'
                            : 'Προτεινόμενες τιμές'}
                        </div>
                        {activeExample.presets.map((preset) => {
                          const selected = isPresetActive(preset.values);
                          return (
                            <button
                              key={preset.label}
                              type="button"
                              role="menuitemradio"
                              aria-checked={selected}
                              onClick={() => applyPreset(preset.values)}
                              className={`w-full min-h-[32px] px-2.5 py-1.5 rounded-lg text-xs ${
                                isDsUnit ? '' : 'font-mono'
                              } flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-sky-100 dark:bg-sky-500/20 text-sky-950 dark:text-sky-200 font-semibold'
                                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium'
                              }`}
                            >
                              <span className="truncate">{preset.label}</span>
                              {selected && (
                                <Check className="w-3.5 h-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                              )}
                            </button>
                          );
                        })}
                      </>
                    )}

                    {activeExample.inputsSpec.length > 0 && (
                      <>
                        {activeExample.presets.length > 0 && (
                          <div className="my-1 border-t border-slate-200 dark:border-slate-700/80" />
                        )}
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setCustomDrafts(toDraftMap(inputValues));
                            setOpenMenu('custom');
                          }}
                          className={`w-full min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                            isCustomApplied
                              ? 'bg-sky-100 dark:bg-sky-500/20 text-sky-950 dark:text-sky-200 font-semibold'
                              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium'
                          }`}
                        >
                          <span className="inline-flex items-center gap-1.5 truncate">
                            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                            <span>Custom τιμές χρήστη…</span>
                          </span>
                          {isCustomApplied && (
                            <Check className="w-3.5 h-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                          )}
                        </button>
                      </>
                    )}
                  </div>
                )}

                {openMenu === 'custom' && activeExample.inputsSpec.length > 0 && (
                  <div
                    role="dialog"
                    aria-label="Custom είσοδος από το χρήστη"
                    className="absolute right-0 top-full mt-1.5 z-30 w-full sm:w-[300px] rounded-xl border border-sky-400/80 dark:border-sky-500/60 bg-white dark:bg-slate-900 shadow-xl p-3 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200 dark:border-slate-700/80">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100">
                        <SlidersHorizontal className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                        Custom είσοδος
                      </span>
                      <button
                        type="button"
                        onClick={() => setOpenMenu(null)}
                        aria-label="Κλείσιμο"
                        className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <form onSubmit={handleCustomSubmit} noValidate className="space-y-2.5">
                      <div className="space-y-2">
                        {activeExample.inputsSpec.map((spec, idx) => (
                          <label
                            key={spec.name}
                            className="flex items-center justify-between gap-2 text-xs text-slate-700 dark:text-slate-200"
                          >
                            <span className="font-mono font-semibold shrink-0">
                              {spec.name} =
                            </span>
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                min={spec.min}
                                max={spec.max}
                                step={spec.step}
                                autoFocus={idx === 0}
                                value={customDrafts[spec.name] ?? ''}
                                onChange={(e) =>
                                  setCustomDrafts((prev) => ({
                                    ...prev,
                                    [spec.name]: e.target.value,
                                  }))
                                }
                                className="w-24 min-h-[32px] px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-sky-400"
                                aria-label={`Τιμή εισόδου ${spec.name}`}
                              />
                              <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 min-w-[52px] text-right">
                                {spec.min}..{spec.max}
                              </span>
                            </div>
                          </label>
                        ))}
                      </div>

                      <div className="flex items-center justify-end gap-1.5 pt-1">
                        <button
                          type="button"
                          onClick={() => setOpenMenu(null)}
                          className={`min-h-[30px] px-2.5 py-1 rounded-lg text-xs border transition-colors cursor-pointer ${BTN_NEUTRAL}`}
                        >
                          Άκυρο
                        </button>
                        <button
                          type="submit"
                          className={`min-h-[30px] px-3 py-1 rounded-lg text-xs border transition-colors cursor-pointer ${BTN_ACTIVE}`}
                        >
                          Εφαρμογή
                        </button>
                      </div>
                    </form>
                  </div>
                )}
    </div>
  ) : null;

  const playButtonEl = (
    <button
      type="button"
      onClick={handleTogglePlay}
      className={`w-full min-h-[32px] min-w-0 inline-flex items-center justify-center gap-1.5 px-2 lg:px-3 py-1 rounded-lg text-xs border whitespace-nowrap cursor-pointer transition-colors ${
        activeControl === 'play' ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
      }`}
    >
      {isPlaying ? <Pause className="w-3.5 h-3.5 shrink-0" /> : <Play className="w-3.5 h-3.5 shrink-0" />}
      <span className="truncate">{isPlaying ? 'Παύση' : 'Εκτέλεση'}</span>
    </button>
  );

  const prevButtonEl = (
    <button
      type="button"
      onClick={handlePrev}
      disabled={isAtStart}
      className={`w-full min-h-[32px] min-w-0 inline-flex items-center justify-center gap-1.5 px-2 lg:px-3 py-1 rounded-lg text-xs border disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer transition-colors ${
        activeControl === 'prev' ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
      }`}
    >
      <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
      <span className="truncate">Προηγούμενο</span>
    </button>
  );

  const nextButtonEl = (
    <button
      type="button"
      onClick={handleNext}
      disabled={isAtEnd}
      className={`w-full min-h-[32px] min-w-0 inline-flex items-center justify-center gap-1.5 px-2 lg:px-3 py-1 rounded-lg text-xs border disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer transition-colors ${
        activeControl === 'next' ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
      }`}
    >
      <span className="truncate">Επόμενο Βήμα</span>
      <ChevronRight className="w-3.5 h-3.5 shrink-0" />
    </button>
  );

  const speedButtonEl = (
    <button
      type="button"
      onClick={handleCycleSpeed}
      aria-label={`Ταχύτητα εκτέλεσης ${playbackSpeed}x. Κλικ για εναλλαγή`}
      title="Εναλλαγή ταχύτητας εκτέλεσης (1x → 1.5x → 2x → 0.5x)"
      className={`w-full min-h-[32px] min-w-0 inline-flex items-center justify-center gap-1.5 px-2 lg:px-3 py-1 rounded-lg text-xs border whitespace-nowrap cursor-pointer transition-colors ${BTN_NEUTRAL} font-medium`}
    >
      <Gauge className="w-3.5 h-3.5 shrink-0" />
      <span>Ταχύτητα:</span>
      <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-300">
        {playbackSpeed}x
      </span>
    </button>
  );

  const resetButtonEl = (
    <button
      type="button"
      onClick={handleReset}
      className={`w-full min-h-[32px] min-w-0 inline-flex items-center justify-center gap-1.5 px-2 lg:px-3 py-1 rounded-lg text-xs border whitespace-nowrap cursor-pointer transition-colors ${
        activeControl === 'reset' ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
      }`}
    >
      <RotateCcw className="w-3.5 h-3.5 shrink-0" />
      <span className="truncate">Επαναφορά</span>
    </button>
  );

  return (
    <div className="space-y-1.5 min-w-0">
      {/* Example & Inputs Card */}
      <div
        ref={compactToolbarRef}
        className="relative z-[15] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2"
      >
        <div className={`grid grid-cols-1 ${toolbarGridCols} gap-1.5 items-center min-w-0`}>
          {exampleDropdownEl}
          {inputsDropdownEl}
        </div>
      </div>

      {/* Sticky Execution Controls Card */}
      <div className="sticky top-[var(--controls-sticky-top,198px)] z-10 pb-0 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur-sm">
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2">
          <div className={`grid grid-cols-1 ${toolbarGridCols} gap-1.5 items-stretch min-w-0`}>
            <div className="grid grid-cols-3 gap-1.5 min-w-0">
              {playButtonEl}
              {prevButtonEl}
              {nextButtonEl}
            </div>
            <div className="grid grid-cols-2 gap-1.5 min-w-0">
              {speedButtonEl}
              {resetButtonEl}
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Zone Sandbox */}
      {isDsUnit ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1.5 items-stretch min-w-0">
          {/* Conceptual Step Summary Panel (Zero Code) */}
          <div className="md:col-span-5 xl:col-span-4 min-w-0 h-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 sm:p-4 flex flex-col gap-3">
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

            <div className="rounded-lg border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/30 px-3.5 py-3 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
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

            <div className="mt-auto pt-2 border-t border-slate-200 dark:border-slate-700/70 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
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
          <div className="md:col-span-7 xl:col-span-8 min-w-0 h-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 sm:p-4 flex flex-col gap-3">
            <DataStructureStageView
              dsState={currentStep.dsState}
              title={`Αναπαράσταση — ${activeExample.title}`}
            />
          </div>
        </div>
      ) : (
        <div className={`grid grid-cols-1 ${sandboxGridCols} gap-1.5 items-stretch min-w-0`}>
          <div className="min-w-0 h-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 lg:p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {activeConversion ? activeConversion.title : 'Πρόγραμμα στη ΓΛΩΣΣΑ'}
              </h2>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                Βήμα {safeStepIdx + 1} / {steps.length}
              </span>
            </div>

            {conversions.length > 0 && (
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                    {conversionBarLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectConversion(null)}
                    className={`px-2.5 py-1 rounded-md text-xs border whitespace-nowrap cursor-pointer transition-colors ${
                      activeConversion === null ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
                    }`}
                  >
                    Αρχικός κώδικας
                  </button>
                  {conversions.map((conv, cIdx) => (
                    <button
                      key={conv.targetLoop}
                      type="button"
                      onClick={() => handleSelectConversion(cIdx)}
                      className={`px-2.5 py-1 rounded-md text-xs border whitespace-nowrap cursor-pointer transition-colors ${
                        conversionIdx === cIdx ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
                      }`}
                    >
                      Σε {conv.targetLoop}
                    </button>
                  ))}
                </div>
                {activeConversion && (
                  <div className="rounded-lg border border-amber-300/70 dark:border-amber-700/60 bg-amber-50/80 dark:bg-amber-950/30 px-3 py-2 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                    {activeConversion.note}
                  </div>
                )}
              </div>
            )}

            <GlossaCodeViewer
              lines={codeLines}
              activeLineIndex={hasActiveSteps ? currentStep.lineIndex : -1}
              stateKind={currentStep.stateKind}
            />

            {activeExample.labels.kind !== 'array-animation' && currentStep.arrayState && (
              <ArrayAnimationView variant="compact" arrayState={currentStep.arrayState} />
            )}

            <div
              className={`mt-auto grid gap-1.5 pt-2 border-t border-slate-200 dark:border-slate-700/70 min-w-0 ${
                varEntries.length > 4 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                  Πίνακας Τιμών Μεταβλητών
                </div>
                <div className="rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden grid grid-cols-[repeat(auto-fit,minmax(58px,1fr))] text-center font-mono text-xs sm:text-sm tabular-nums">
                  {varEntries.map(([name, val]) => (
                    <div
                      key={name}
                      className="flex flex-col min-w-0 border-b border-r border-slate-200 dark:border-slate-700/70 -mb-px -mr-px"
                    >
                      <div className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400 text-[11px] font-medium px-1.5 py-1 border-b border-slate-200 dark:border-slate-700/70 truncate">
                        {name}
                      </div>
                      <div className="text-sky-700 dark:text-sky-300 font-semibold px-1.5 py-2 truncate">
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
                <div className="min-h-[58px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 px-3 py-2 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200 break-words">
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

            <div className="rounded-lg border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/30 px-3.5 py-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {currentStep.explanation}
            </div>
          </div>

          <div
            className={`${
              isFlowchartPanel ? 'p-2' : 'p-3.5 lg:p-4'
            } min-w-0 h-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 flex flex-col gap-2`}
          >
            {columnsStageMode && !currentStep.arrayState?.extraArrays?.length && !currentStep.matrixState?.secondary1DItems?.length && (
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-700/70">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Λειτουργία Απεικόνισης:
                </span>
                <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 p-0.5 gap-0.5">
                  <button
                    type="button"
                    onClick={() => setVisView('columns')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs border transition-colors cursor-pointer ${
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
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs border transition-colors cursor-pointer ${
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

            {columnsStageMode && !currentStep.arrayState?.extraArrays?.length && !currentStep.matrixState?.secondary1DItems?.length && visView === 'columns' ? (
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
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {activeConversion
                      ? `Διάγραμμα Ροής — Σε ${activeConversion.targetLoop}`
                      : 'Διάγραμμα Ροής (ΓΛΩΣΣΑ)'}
                  </h2>
                  {hasActiveSteps ? (
                    <span className={`text-xs font-mono font-medium px-2 py-0.5 rounded-md border max-w-full truncate ${condBadgeStyle}`}>
                      {currentStep.condLabel.replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/<-/g, '←')}
                    </span>
                  ) : (
                    <span className="text-xs font-medium px-2 py-0.5 rounded-md border bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-200">
                      Ισοδύναμη δομή
                    </span>
                  )}
                </div>

                <FlowchartSvg
                  labels={activeFlowchartLabels}
                  step={effectiveFlowchartStep}
                  animateToken={hasActiveSteps && animateToken}
                  isPlaying={hasActiveSteps && isPlaying}
                  playbackSpeed={playbackSpeed}
                />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
