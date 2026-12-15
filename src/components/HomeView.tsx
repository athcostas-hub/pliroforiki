import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Code2,
  GitBranch,
  Layers,
  Play,
} from 'lucide-react';
import heroBackdropDarkUrl from '../assets/images/hero_algorithm_backdrop_1797365019382.jpg';
import heroBackdropLightUrl from '../assets/images/hero_algorithm_backdrop_light_1797366157330.jpg';
import type { UnitId, ViewTab } from '../types/aepp';

interface HomeViewProps {
  theme: 'light' | 'dark';
  onStartUnit: (unitId: UnitId, tab?: ViewTab) => void;
}

type SceneId = 'code' | 'flowchart' | 'theory-quiz';

const SCENES: Array<{ id: SceneId; label: string }> = [
  { id: 'code', label: 'Κώδικας' },
  { id: 'flowchart', label: 'Διάγραμμα' },
  { id: 'theory-quiz', label: 'Θεωρία / Αξιολόγηση' },
];

interface CodeFrame {
  activeLine: number;
  iVal: string;
  sVal: string;
  outVal: string;
  caption: string;
}

const CODE_LINES = [
  'ΠΡΟΓΡΑΜΜΑ Άθροισμα',
  '  S ← 0',
  '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
  '    S ← S + i',
  '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
  '  ΓΡΑΨΕ S',
];

const CODE_FRAMES: CodeFrame[] = [
  {
    activeLine: 1,
    iVal: '—',
    sVal: '0',
    outVal: '—',
    caption: 'Αρχικοποίηση μεταβλητής αθροίσματος: S ← 0',
  },
  {
    activeLine: 3,
    iVal: '1',
    sVal: '1',
    outVal: '—',
    caption: '1η επανάληψη (i = 1): S ← 0 + 1 = 1',
  },
  {
    activeLine: 3,
    iVal: '2',
    sVal: '3',
    outVal: '—',
    caption: '2η επανάληψη (i = 2): S ← 1 + 2 = 3',
  },
  {
    activeLine: 3,
    iVal: '3',
    sVal: '6',
    outVal: '—',
    caption: '3η επανάληψη (i = 3): S ← 3 + 3 = 6',
  },
  {
    activeLine: 5,
    iVal: '3',
    sVal: '6',
    outVal: '6',
    caption: 'Έξοδος από τον βρόχο · Εμφάνιση αποτελέσματος 6',
  },
];

interface FlowchartFrame {
  activeNode: 'init' | 'cond' | 'body' | 'output' | 'end';
  caption: string;
}

const FLOWCHART_FRAMES: FlowchartFrame[] = [
  {
    activeNode: 'init',
    caption: 'Αρχικοποίηση μεταβλητών: S ← 0 και i ← 1',
  },
  {
    activeNode: 'cond',
    caption: 'Έλεγχος συνθήκης βρόχου: i <= 3 → Αληθής',
  },
  {
    activeNode: 'body',
    caption: 'Σώμα βρόχου: S ← S + i, αύξηση i ← i + 1 και επιστροφή στον έλεγχο',
  },
  {
    activeNode: 'output',
    caption: 'Όταν i = 4 (Ψευδής): Έξοδος από τον βρόχο · ΓΡΑΨΕ S (6)',
  },
  {
    activeNode: 'end',
    caption: 'Ολοκλήρωση εκτέλεσης του προγράμματος (ΤΕΛΟΣ)',
  },
];

interface TheoryQuizFrame {
  stage: 'read' | 'select' | 'checked' | 'explain';
  caption: string;
}

const THEORY_QUIZ_FRAMES: TheoryQuizFrame[] = [
  {
    stage: 'read',
    caption: 'Ανασκόπηση βασικού κανόνα θεωρίας και εκφώνησης',
  },
  {
    stage: 'select',
    caption: 'Επιλογή απάντησης Β για την πράξη 17 DIV 5',
  },
  {
    stage: 'checked',
    caption: 'Άμεσος έλεγχος απάντησης: Σωστή επιλογή (3)',
  },
  {
    stage: 'explain',
    caption: 'Αιτιολόγηση: 17 = 5 × 3 + 2 (πηλίκο 3, υπόλοιπο 2)',
  },
];

const QUIZ_DEMO_OPTIONS = [
  { key: 'Α', text: '2' },
  { key: 'Β', text: '3' },
  { key: 'Γ', text: '3.4' },
];

const FEATURE_CARDS = [
  {
    index: '01',
    title: 'Ζωντανός Προσομοιωτής ΓΛΩΣΣΑΣ',
    description:
      'Εκτέλεση αλγορίθμων βήμα προς βήμα με επισήμανση κώδικα, συγχρονισμένα διαγράμματα ροής, πίνακα μεταβλητών και μετατροπές δομών.',
    icon: Play,
  },
  {
    index: '02',
    title: 'Οπτικοποιήσεις 2D & 3D',
    description:
      'Διαδραστικά μοντέλα για πίνακες 1Δ & 2Δ, αλγορίθμους αναζήτησης και ταξινόμησης, στοίβα, ουρά, λίστες, δέντρα και γράφους.',
    icon: Layers,
  },
  {
    index: '03',
    title: 'Θεωρία, Παγίδες & Τεστ',
    description:
      'Συνοπτικοί πίνακες αναφοράς, κλασικές παγίδες των Πανελληνίων Εξετάσεων και ερωτήσεις αυτοαξιολόγησης με αναλυτική αιτιολόγηση.',
    icon: BookOpenCheck,
  },
];

export function HomeView({ theme, onStartUnit }: HomeViewProps) {
  const [scene, setScene] = useState<SceneId>('code');
  const [step, setStep] = useState(0);
  const [userPinnedScene, setUserPinnedScene] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const isDark = theme === 'dark';

  const totalSteps =
    scene === 'code'
      ? CODE_FRAMES.length
      : scene === 'flowchart'
        ? FLOWCHART_FRAMES.length
        : THEORY_QUIZ_FRAMES.length;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const intervalId = window.setInterval(() => {
      setStep((prev) => {
        if (prev + 1 >= totalSteps) {
          if (!userPinnedScene) {
            setScene((curr) =>
              curr === 'code' ? 'flowchart' : curr === 'flowchart' ? 'theory-quiz' : 'code'
            );
          }
          return 0;
        }
        return prev + 1;
      });
    }, 1500);
    return () => window.clearInterval(intervalId);
  }, [reducedMotion, userPinnedScene, totalSteps]);

  const stepIndex = reducedMotion ? Math.min(2, totalSteps - 1) : step % totalSteps;
  const codeFrame = CODE_FRAMES[Math.min(stepIndex, CODE_FRAMES.length - 1)];
  const flowchartFrame = FLOWCHART_FRAMES[Math.min(stepIndex, FLOWCHART_FRAMES.length - 1)];
  const theoryQuizFrame =
    THEORY_QUIZ_FRAMES[Math.min(stepIndex, THEORY_QUIZ_FRAMES.length - 1)];

  const handleSelectScene = (nextScene: SceneId) => {
    setScene(nextScene);
    setUserPinnedScene(true);
    setStep(0);
  };

  const activeCaption =
    scene === 'code'
      ? codeFrame.caption
      : scene === 'flowchart'
        ? flowchartFrame.caption
        : theoryQuizFrame.caption;

  // Dual-theme SVG flowchart palette
  const fc = isDark
    ? {
        arrowIdle: '#64748b',
        arrowActive: '#87c4eb',
        arrowOk: '#34d399',
        lineIdle: '#475569',
        lineMuted: '#334155',
        nodeFill: '#18222a',
        nodeMutedFill: '#131b22',
        nodeStroke: '#475569',
        nodeMutedStroke: '#334155',
        activeFill: '#1b5068',
        activeStroke: '#87c4eb',
        okFill: '#064e3b',
        okStroke: '#34d399',
        textMain: '#f8fafc',
        textEnd: '#e2e8f0',
        textMuted: '#94a3b8',
        labelTrue: '#6ee7b7',
        labelFalse: '#94a3b8',
      }
    : {
        arrowIdle: '#64748b',
        arrowActive: '#256480',
        arrowOk: '#059669',
        lineIdle: '#94a3b8',
        lineMuted: '#cbd5e1',
        nodeFill: '#ffffff',
        nodeMutedFill: '#f1f5f9',
        nodeStroke: '#94a3b8',
        nodeMutedStroke: '#cbd5e1',
        activeFill: '#d8eefc',
        activeStroke: '#256480',
        okFill: '#d1fae5',
        okStroke: '#059669',
        textMain: '#0f172a',
        textEnd: '#1e293b',
        textMuted: '#64748b',
        labelTrue: '#047857',
        labelFalse: '#64748b',
      };

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-2.5">
      {/* Section 1: Dual-Theme Atmospheric Editorial Hero + Live Interactive 3-Scene Visual */}
      <section className="relative flex-1 min-h-[320px] flex flex-col justify-center overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700 bg-gradient-to-br from-[#f6fafd] via-[#ebf3f8] to-[#dceaf4] dark:from-[#0c1318] dark:via-[#12202a] dark:to-[#192f3e] text-slate-900 dark:text-slate-50 shadow-sm transition-colors">
        {/* Theme-Adaptive Generated Atmospheric Backdrop Artwork & Scrims */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={isDark ? heroBackdropDarkUrl : heroBackdropLightUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-right opacity-90 dark:opacity-85"
          />
          {isDark ? (
            <>
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b1217]/95 via-[#0f1a22]/80 to-[#112330]/40" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(135,196,235,0.16),transparent_60%)]" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/35 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1217]/70 via-transparent to-[#0b1217]/20" />
            </>
          ) : (
            <>
              <div className="absolute inset-0 bg-gradient-to-r from-[#f7fafc]/92 via-[#f2f7fb]/68 to-[#e7f1f8]/15" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(72,142,178,0.12),transparent_60%)]" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-500/35 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#eaf2f8]/45 via-transparent to-white/30" />
            </>
          )}
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center px-5 py-6 sm:px-7 sm:py-7 lg:px-9">
          {/* Left Column: Welcome Copy + Primary CTA */}
          <div className="lg:col-span-6 flex flex-col items-start gap-3.5">
            <h1 className="font-display text-2xl sm:text-3xl lg:text-[32px] xl:text-[36px] font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.15] [text-wrap:balance]">
              Κατανόησε τους αλγορίθμους στην πράξη,{' '}
              <span className="text-sky-700 dark:text-sky-300">βήμα προς βήμα</span>
            </h1>

            <p className="text-[13.5px] sm:text-sm xl:text-[15px] text-slate-700 dark:text-slate-200/90 leading-relaxed max-w-[50ch]">
              Εξερεύνησε τη ΓΛΩΣΣΑ, τις δομές ελέγχου, τους πίνακες, τα υποπρογράμματα και τις
              δομές δεδομένων μέσα από ζωντανούς προσομοιωτές και συγχρονισμένα διαγράμματα ροής,
              για μεθοδική προετοιμασία στις Πανελλήνιες Εξετάσεις.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onStartUnit('basics', 'sim')}
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-sky-700 hover:bg-sky-800 active:bg-sky-900 text-white dark:bg-sky-400 dark:hover:bg-sky-300 dark:active:bg-sky-200 dark:text-slate-950 font-bold text-sm px-5 py-2.5 transition-all shadow-[0_6px_20px_rgba(27,80,104,0.24)] dark:shadow-[0_6px_22px_rgba(72,142,178,0.34)] cursor-pointer"
              >
                <span>Ξεκίνα από τις Βασικές Έννοιες</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300/75">
              Ή επίλεξε απευθείας οποιαδήποτε ενότητα από το μενού πλοήγησης αριστερά.
            </p>
          </div>

          {/* Right Column: Live Interactive 3-Scene Visual Stage */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-slate-300/90 dark:border-sky-200/20 bg-white/85 dark:bg-slate-950/75 backdrop-blur-md p-3.5 sm:p-4 shadow-[0_12px_32px_rgba(15,23,42,0.10)] dark:shadow-[0_16px_42px_rgba(0,0,0,0.42)]">
              {/* Interactive Scene Selector */}
              <div
                className="grid grid-cols-3 gap-1.5 mb-3"
                role="tablist"
                aria-label="Προεπισκόπηση περιβάλλοντος"
              >
                {SCENES.map((item) => {
                  const isSelected = scene === item.id;
                  const Icon =
                    item.id === 'code'
                      ? Code2
                      : item.id === 'flowchart'
                        ? GitBranch
                        : BookOpenCheck;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectScene(item.id)}
                      className={`min-h-[34px] px-2 py-1.5 rounded-lg border text-[11px] sm:text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-sky-100 border-sky-400 text-sky-950 font-semibold dark:bg-sky-400/20 dark:border-sky-300/75 dark:text-sky-100 dark:shadow-[inset_0_1px_0_rgba(186,230,253,0.2)]'
                          : 'bg-slate-100/90 border-slate-300 text-slate-700 hover:border-sky-400 hover:text-slate-950 dark:bg-slate-900/65 dark:border-slate-700/80 dark:text-slate-300 dark:hover:border-sky-400/45 dark:hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Visual Viewport */}
              <div className="rounded-lg border border-slate-200 dark:border-slate-800/95 bg-slate-50/95 dark:bg-[#0a1015]/95 p-3 sm:h-[228px] xl:h-[242px] flex items-center justify-center overflow-hidden shadow-inner">
                {/* Scene 1: Κώδικας ΓΛΩΣΣΑΣ + Πίνακας Μεταβλητών */}
                {scene === 'code' && (
                  <div className="w-full grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
                    <div className="sm:col-span-8 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-2.5 font-mono text-xs leading-relaxed flex flex-col justify-center">
                      {CODE_LINES.map((line, i) => {
                        const isCurrent = codeFrame.activeLine === i;
                        return (
                          <div
                            key={line}
                            className={`flex items-center gap-2 px-2 py-0.5 rounded transition-colors ${
                              isCurrent
                                ? 'bg-sky-100 text-sky-950 font-semibold dark:bg-sky-400/20 dark:text-sky-100'
                                : 'text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            <span className="w-3 text-[10.5px] text-slate-400 dark:text-slate-500 select-none text-right shrink-0">
                              {i + 1}
                            </span>
                            <span
                              className={`w-2.5 text-[10px] shrink-0 ${
                                isCurrent ? 'text-sky-700 dark:text-sky-300' : 'text-transparent'
                              }`}
                              aria-hidden="true"
                            >
                              ▶
                            </span>
                            <span className="whitespace-pre truncate">{line}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="sm:col-span-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-2.5 flex flex-col justify-between gap-2">
                      <p className="text-[11.5px] font-semibold text-sky-700 dark:text-sky-300 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                        Μεταβλητές
                      </p>
                      <div className="space-y-1.5 font-mono text-xs">
                        <div className="flex items-center justify-between rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/75 px-2.5 py-1.5">
                          <span className="text-slate-500 dark:text-slate-400">i</span>
                          <span className="text-sky-800 dark:text-sky-200 font-bold">
                            {codeFrame.iVal}
                          </span>
                        </div>
                        <div className="flex items-center justify-between rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/75 px-2.5 py-1.5">
                          <span className="text-slate-500 dark:text-slate-400">S</span>
                          <span className="text-emerald-700 dark:text-emerald-300 font-bold">
                            {codeFrame.sVal}
                          </span>
                        </div>
                      </div>
                      <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/75 px-2.5 py-1.5 flex items-center justify-between font-mono text-[11.5px]">
                        <span className="text-slate-500 dark:text-slate-400">Έξοδος:</span>
                        <span
                          className={
                            codeFrame.outVal !== '—'
                              ? 'text-emerald-700 dark:text-emerald-300 font-bold'
                              : 'text-slate-400 dark:text-slate-500'
                          }
                        >
                          {codeFrame.outVal}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Scene 2: Διάγραμμα Ροής του ίδιου προγράμματος (Άθροισμα) */}
                {scene === 'flowchart' && (
                  <svg
                    viewBox="0 0 380 212"
                    className="w-full max-w-[380px] max-h-[214px] h-auto"
                    role="img"
                    aria-label="Ζωντανό διάγραμμα ροής του προγράμματος Άθροισμα"
                  >
                    <defs>
                      <marker
                        id="home-fc-arrow"
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="5"
                        markerHeight="5"
                        orient="auto-start-reverse"
                      >
                        <path d="M 0 1 L 10 5 L 0 9 z" fill={fc.arrowIdle} />
                      </marker>
                      <marker
                        id="home-fc-arrow-active"
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="5"
                        markerHeight="5"
                        orient="auto-start-reverse"
                      >
                        <path d="M 0 1 L 10 5 L 0 9 z" fill={fc.arrowActive} />
                      </marker>
                      <marker
                        id="home-fc-arrow-ok"
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="5"
                        markerHeight="5"
                        orient="auto-start-reverse"
                      >
                        <path d="M 0 1 L 10 5 L 0 9 z" fill={fc.arrowOk} />
                      </marker>
                    </defs>

                    {/* ΑΡΧΗ -> init */}
                    <line
                      x1="155"
                      y1="24"
                      x2="155"
                      y2="34"
                      stroke={flowchartFrame.activeNode === 'init' ? fc.arrowActive : fc.lineIdle}
                      strokeWidth="1.7"
                      markerEnd={
                        flowchartFrame.activeNode === 'init'
                          ? 'url(#home-fc-arrow-active)'
                          : 'url(#home-fc-arrow)'
                      }
                    />

                    {/* init -> cond */}
                    <line
                      x1="155"
                      y1="60"
                      x2="155"
                      y2="78"
                      stroke={flowchartFrame.activeNode === 'cond' ? fc.arrowActive : fc.lineIdle}
                      strokeWidth="1.7"
                      markerEnd={
                        flowchartFrame.activeNode === 'cond'
                          ? 'url(#home-fc-arrow-active)'
                          : 'url(#home-fc-arrow)'
                      }
                    />

                    {/* cond -> body1 (Αληθής) */}
                    <line
                      x1="155"
                      y1="128"
                      x2="155"
                      y2="142"
                      stroke={flowchartFrame.activeNode === 'body' ? fc.arrowActive : fc.lineIdle}
                      strokeWidth={flowchartFrame.activeNode === 'body' ? '2.1' : '1.6'}
                      markerEnd={
                        flowchartFrame.activeNode === 'body'
                          ? 'url(#home-fc-arrow-active)'
                          : 'url(#home-fc-arrow)'
                      }
                    />

                    {/* body1 -> body2 */}
                    <line
                      x1="155"
                      y1="168"
                      x2="155"
                      y2="178"
                      stroke={flowchartFrame.activeNode === 'body' ? fc.arrowActive : fc.lineIdle}
                      strokeWidth={flowchartFrame.activeNode === 'body' ? '2.1' : '1.6'}
                      markerEnd={
                        flowchartFrame.activeNode === 'body'
                          ? 'url(#home-fc-arrow-active)'
                          : 'url(#home-fc-arrow)'
                      }
                    />

                    {/* Loop-back path: body2 -> above cond */}
                    <path
                      d="M 103 192 L 50 192 L 50 70 L 151 70"
                      fill="none"
                      stroke={flowchartFrame.activeNode === 'body' ? fc.arrowActive : fc.lineIdle}
                      strokeWidth={flowchartFrame.activeNode === 'body' ? '2.1' : '1.5'}
                      markerEnd={
                        flowchartFrame.activeNode === 'body'
                          ? 'url(#home-fc-arrow-active)'
                          : 'url(#home-fc-arrow)'
                      }
                    />

                    {/* False exit path: cond -> output */}
                    <path
                      d="M 205 104 L 303 104 L 303 142"
                      fill="none"
                      stroke={
                        flowchartFrame.activeNode === 'output' ||
                        flowchartFrame.activeNode === 'end'
                          ? fc.arrowOk
                          : fc.lineIdle
                      }
                      strokeWidth={
                        flowchartFrame.activeNode === 'output' ||
                        flowchartFrame.activeNode === 'end'
                          ? '2.1'
                          : '1.5'
                      }
                      markerEnd={
                        flowchartFrame.activeNode === 'output' ||
                        flowchartFrame.activeNode === 'end'
                          ? 'url(#home-fc-arrow-ok)'
                          : 'url(#home-fc-arrow)'
                      }
                    />

                    {/* output -> ΤΕΛΟΣ */}
                    <line
                      x1="303"
                      y1="168"
                      x2="303"
                      y2="180"
                      stroke={flowchartFrame.activeNode === 'end' ? fc.arrowOk : fc.lineIdle}
                      strokeWidth={flowchartFrame.activeNode === 'end' ? '2.1' : '1.6'}
                      markerEnd={
                        flowchartFrame.activeNode === 'end'
                          ? 'url(#home-fc-arrow-ok)'
                          : 'url(#home-fc-arrow)'
                      }
                    />

                    {/* ΑΡΧΗ */}
                    <rect
                      x="119"
                      y="4"
                      width="72"
                      height="20"
                      rx="10"
                      fill={fc.nodeFill}
                      stroke={fc.nodeStroke}
                      strokeWidth="1.2"
                    />
                    <text
                      x="155"
                      y="17.5"
                      textAnchor="middle"
                      fill={fc.textMain}
                      fontSize="10"
                      fontWeight="700"
                    >
                      ΑΡΧΗ
                    </text>

                    {/* S ← 0, i ← 1 */}
                    <rect
                      x="97"
                      y="36"
                      width="116"
                      height="24"
                      rx="5"
                      fill={flowchartFrame.activeNode === 'init' ? fc.activeFill : fc.nodeFill}
                      stroke={
                        flowchartFrame.activeNode === 'init' ? fc.activeStroke : fc.nodeStroke
                      }
                      strokeWidth={flowchartFrame.activeNode === 'init' ? '2' : '1.2'}
                    />
                    <text
                      x="155"
                      y="51.5"
                      textAnchor="middle"
                      fill={fc.textMain}
                      fontSize="10.2"
                      fontWeight="600"
                      className="font-mono"
                    >
                      S ← 0, i ← 1
                    </text>

                    {/* i <= 3; */}
                    <polygon
                      points="155,80 205,104 155,128 105,104"
                      fill={flowchartFrame.activeNode === 'cond' ? fc.activeFill : fc.nodeFill}
                      stroke={
                        flowchartFrame.activeNode === 'cond' ? fc.activeStroke : fc.nodeStroke
                      }
                      strokeWidth={flowchartFrame.activeNode === 'cond' ? '2' : '1.2'}
                    />
                    <text
                      x="155"
                      y="108"
                      textAnchor="middle"
                      fill={fc.textMain}
                      fontSize="10.5"
                      fontWeight="700"
                      className="font-mono"
                    >
                      i &lt;= 3;
                    </text>

                    {/* Branch Labels */}
                    <text
                      x="128"
                      y="138"
                      textAnchor="middle"
                      fill={fc.labelTrue}
                      fontSize="9.5"
                      fontWeight="600"
                    >
                      Αληθής
                    </text>
                    <text
                      x="254"
                      y="98"
                      textAnchor="middle"
                      fill={fc.labelFalse}
                      fontSize="9.5"
                      fontWeight="600"
                    >
                      Ψευδής
                    </text>

                    {/* S ← S + i */}
                    <rect
                      x="103"
                      y="144"
                      width="104"
                      height="24"
                      rx="5"
                      fill={flowchartFrame.activeNode === 'body' ? fc.activeFill : fc.nodeFill}
                      stroke={
                        flowchartFrame.activeNode === 'body' ? fc.activeStroke : fc.nodeStroke
                      }
                      strokeWidth={flowchartFrame.activeNode === 'body' ? '2' : '1.2'}
                    />
                    <text
                      x="155"
                      y="159.5"
                      textAnchor="middle"
                      fill={fc.textMain}
                      fontSize="10.5"
                      fontWeight="600"
                      className="font-mono"
                    >
                      S ← S + i
                    </text>

                    {/* i ← i + 1 */}
                    <rect
                      x="103"
                      y="180"
                      width="104"
                      height="24"
                      rx="5"
                      fill={flowchartFrame.activeNode === 'body' ? fc.activeFill : fc.nodeFill}
                      stroke={
                        flowchartFrame.activeNode === 'body' ? fc.activeStroke : fc.nodeStroke
                      }
                      strokeWidth={flowchartFrame.activeNode === 'body' ? '2' : '1.2'}
                    />
                    <text
                      x="155"
                      y="195.5"
                      textAnchor="middle"
                      fill={fc.textMain}
                      fontSize="10.5"
                      fontWeight="600"
                      className="font-mono"
                    >
                      i ← i + 1
                    </text>

                    {/* ΓΡΑΨΕ S */}
                    <polygon
                      points="258,144 356,144 348,168 250,168"
                      fill={flowchartFrame.activeNode === 'output' ? fc.okFill : fc.nodeFill}
                      stroke={
                        flowchartFrame.activeNode === 'output' ? fc.okStroke : fc.nodeStroke
                      }
                      strokeWidth={flowchartFrame.activeNode === 'output' ? '2' : '1.2'}
                    />
                    <text
                      x="303"
                      y="159.5"
                      textAnchor="middle"
                      fill={fc.textMain}
                      fontSize="10.2"
                      fontWeight="600"
                    >
                      ΓΡΑΨΕ S
                    </text>

                    {/* ΤΕΛΟΣ */}
                    <rect
                      x="265"
                      y="182"
                      width="76"
                      height="22"
                      rx="11"
                      fill={flowchartFrame.activeNode === 'end' ? fc.okFill : fc.nodeFill}
                      stroke={flowchartFrame.activeNode === 'end' ? fc.okStroke : fc.nodeStroke}
                      strokeWidth={flowchartFrame.activeNode === 'end' ? '2' : '1.2'}
                    />
                    <text
                      x="303"
                      y="196.5"
                      textAnchor="middle"
                      fill={fc.textEnd}
                      fontSize="10"
                      fontWeight="700"
                    >
                      ΤΕΛΟΣ
                    </text>
                  </svg>
                )}

                {/* Scene 3: Θεωρία / Αξιολόγηση */}
                {scene === 'theory-quiz' && (
                  <div className="w-full grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
                    {/* Theory Quick Reference Card */}
                    <div
                      className={`sm:col-span-5 rounded-lg border p-2.5 flex flex-col justify-between gap-2 transition-colors ${
                        theoryQuizFrame.stage === 'read'
                          ? 'border-sky-400 bg-sky-50/85 dark:border-sky-400/70 dark:bg-sky-950/35'
                          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/85'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                          Κανόνας Θεωρίας
                        </p>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
                          Ακέραια Διαίρεση &amp; Υπόλοιπο
                        </p>
                        <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/75 px-2.5 py-2 font-mono text-[11px] text-slate-800 dark:text-slate-200 space-y-1">
                          <div>
                            <span className="text-sky-700 dark:text-sky-300 font-semibold">
                              DIV
                            </span>{' '}
                            → ακέραιο πηλίκο
                          </div>
                          <div>
                            <span className="text-sky-700 dark:text-sky-300 font-semibold">
                              MOD
                            </span>{' '}
                            → ακέραιο υπόλοιπο
                          </div>
                        </div>
                      </div>
                      <p className="text-[11px] text-amber-700 dark:text-amber-200/90 leading-snug">
                        Παγίδα: Εφαρμόζονται μόνο σε ακέραιους τελεστέους.
                      </p>
                    </div>

                    {/* Quiz Evaluation Card */}
                    <div className="sm:col-span-7 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-2.5 flex flex-col justify-between gap-2">
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                          Ερώτηση Αυτοαξιολόγησης
                        </p>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          Ποια είναι η τιμή της έκφρασης{' '}
                          <span className="font-mono text-sky-700 dark:text-sky-300">17 DIV 5</span>;
                        </p>

                        <div className="grid grid-cols-3 gap-1.5 pt-0.5">
                          {QUIZ_DEMO_OPTIONS.map((opt) => {
                            const isTarget = opt.key === 'Β';
                            const isSelected =
                              isTarget && theoryQuizFrame.stage !== 'read';
                            const isVerified =
                              isTarget &&
                              (theoryQuizFrame.stage === 'checked' ||
                                theoryQuizFrame.stage === 'explain');
                            return (
                              <div
                                key={opt.key}
                                className={`rounded-md border px-2 py-1.5 text-xs font-mono flex items-center justify-between transition-colors ${
                                  isVerified
                                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold dark:border-emerald-400/80 dark:bg-emerald-950/60 dark:text-emerald-200'
                                    : isSelected
                                      ? 'border-sky-500 bg-sky-50 text-sky-950 font-bold dark:border-sky-400/80 dark:bg-sky-950/60 dark:text-sky-100'
                                      : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-400'
                                }`}
                              >
                                <span>
                                  {opt.key}. {opt.text}
                                </span>
                                {isVerified && (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-300 shrink-0" />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div
                        className={`rounded-md border px-2.5 py-1.5 text-[11px] leading-snug transition-colors ${
                          theoryQuizFrame.stage === 'explain' ||
                          theoryQuizFrame.stage === 'checked'
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400'
                        }`}
                      >
                        {theoryQuizFrame.stage === 'explain'
                          ? 'Σωστό! Επειδή 17 = 5 × 3 + 2, το ακέραιο πηλίκο είναι 3.'
                          : theoryQuizFrame.stage === 'checked'
                            ? 'Σωστή απάντηση: Β (3) — Έλεγχος επιβεβαιώθηκε.'
                            : 'Επίλεξε απάντηση για άμεσο έλεγχο και αιτιολόγηση.'}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Explicit Live Caption + Dynamic Segmented Progress Bar */}
              <div className="mt-2.5 space-y-2 px-0.5">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-700 dark:text-slate-200">
                  <span className="truncate">{activeCaption}</span>
                  <span className="font-mono text-[11px] text-sky-700 dark:text-sky-300/90 shrink-0">
                    Βήμα {stepIndex + 1}/{totalSteps}
                  </span>
                </div>
                <div
                  className={`grid gap-1.5 ${totalSteps === 5 ? 'grid-cols-5' : 'grid-cols-4'}`}
                  aria-hidden="true"
                >
                  {Array.from({ length: totalSteps }, (_, idx) => (
                    <div
                      key={idx}
                      className={`h-1 rounded-full transition-colors duration-300 ${
                        idx <= stepIndex
                          ? 'bg-sky-600 dark:bg-sky-400/90'
                          : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: «Τι περιλαμβάνει το περιβάλλον» — 3 Refined Editorial Feature Cards */}
      <section aria-labelledby="home-features-heading" className="shrink-0 space-y-2">
        <div className="flex items-center gap-3 px-0.5">
          <h2
            id="home-features-heading"
            className="text-sm sm:text-[15px] font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap"
          >
            Τι περιλαμβάνει το περιβάλλον
          </h2>
          <span
            className="h-px flex-1 bg-slate-200 dark:bg-slate-800"
            aria-hidden="true"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 items-stretch">
          {FEATURE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-2.5 shadow-xs hover:border-sky-400/60 dark:hover:border-sky-500/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-sky-100 to-sky-50 dark:from-sky-900/60 dark:to-slate-800 border border-sky-200/80 dark:border-sky-700/60 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                      {card.title}
                    </h3>
                  </div>
                  <span
                    className="font-mono text-[11px] font-semibold text-slate-400 dark:text-slate-600 shrink-0 pt-0.5"
                    aria-hidden="true"
                  >
                    {card.index}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
