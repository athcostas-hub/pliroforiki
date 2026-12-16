import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Code2,
  GitBranch,
  Layers,
  Pause,
  Play,
} from 'lucide-react';
import heroBackdropDarkUrl from '../assets/images/hero_algorithm_backdrop_1797365019382.jpg';
import heroBackdropLightUrl from '../assets/images/hero_algorithm_backdrop_light_1797366157330.jpg';
import type { UnitId, ViewTab } from '../types/aepp';

interface HomeViewProps {
  theme: 'light' | 'dark';
  onStartUnit: (unitId: UnitId, tab?: ViewTab) => void;
}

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

const SHOWCASE_TABS = [
  { id: 0, label: 'Κώδικας', icon: Code2 },
  { id: 1, label: 'Διάγραμμα', icon: GitBranch },
  { id: 2, label: 'Θεωρία / Αξιολόγηση', icon: BookOpenCheck },
] as const;

const SUM_CODE_LINES = [
  { num: 1, text: 'ΠΡΟΓΡΑΜΜΑ Άθροισμα' },
  { num: 2, text: '  S ← 0' },
  { num: 3, text: '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3' },
  { num: 4, text: '    S ← S + i' },
  { num: 5, text: '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ' },
  { num: 6, text: '  ΓΡΑΨΕ S' },
  { num: 7, text: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ' },
];

const EXECUTION_STEPS = [
  {
    lineIndex: 1,
    flowNode: 'init' as const,
    condBadge: '',
    motionPath: 'M 110 17 L 110 54',
    restPos: [110, 54] as const,
    iVal: '—',
    sVal: '0',
    outVal: '—',
    caption: 'Αρχικοποίηση αθροιστή · S ← 0',
  },
  {
    lineIndex: 2,
    flowNode: 'cond' as const,
    condBadge: '1 ≤ 3 ✓',
    motionPath: 'M 110 54 L 110 108',
    restPos: [110, 108] as const,
    iVal: '1',
    sVal: '0',
    outVal: '—',
    caption: '1η επανάληψη · Έλεγχος i = 1 ≤ 3 (Αληθής)',
  },
  {
    lineIndex: 3,
    flowNode: 'body' as const,
    condBadge: '1 ≤ 3 ✓',
    motionPath: 'M 110 108 L 249 108',
    restPos: [249, 108] as const,
    iVal: '1',
    sVal: '1',
    outVal: '—',
    caption: 'Σώμα βρόχου · S ← 0 + 1 = 1',
  },
  {
    lineIndex: 4,
    flowNode: 'inc' as const,
    condBadge: '',
    motionPath: 'M 249 108 L 249 144 L 306 144 L 306 75 L 110 75',
    restPos: [249, 144] as const,
    iVal: '1',
    sVal: '1',
    outVal: '—',
    caption: 'Αύξηση i ← i + 1 · Επιστροφή στην αρχή του βρόχου',
  },
  {
    lineIndex: 2,
    flowNode: 'cond' as const,
    condBadge: '2 ≤ 3 ✓',
    motionPath: 'M 110 75 L 110 108',
    restPos: [110, 108] as const,
    iVal: '2',
    sVal: '1',
    outVal: '—',
    caption: '2η επανάληψη · Έλεγχος i = 2 ≤ 3 (Αληθής)',
  },
  {
    lineIndex: 3,
    flowNode: 'body' as const,
    condBadge: '2 ≤ 3 ✓',
    motionPath: 'M 110 108 L 249 108',
    restPos: [249, 108] as const,
    iVal: '2',
    sVal: '3',
    outVal: '—',
    caption: 'Σώμα βρόχου · S ← 1 + 2 = 3',
  },
  {
    lineIndex: 4,
    flowNode: 'inc' as const,
    condBadge: '',
    motionPath: 'M 249 108 L 249 144 L 306 144 L 306 75 L 110 75',
    restPos: [249, 144] as const,
    iVal: '2',
    sVal: '3',
    outVal: '—',
    caption: 'Αύξηση i ← i + 1 · Επιστροφή στην αρχή του βρόχου',
  },
  {
    lineIndex: 2,
    flowNode: 'cond' as const,
    condBadge: '3 ≤ 3 ✓',
    motionPath: 'M 110 75 L 110 108',
    restPos: [110, 108] as const,
    iVal: '3',
    sVal: '3',
    outVal: '—',
    caption: '3η επανάληψη · Έλεγχος i = 3 ≤ 3 (Αληθής)',
  },
  {
    lineIndex: 3,
    flowNode: 'body' as const,
    condBadge: '3 ≤ 3 ✓',
    motionPath: 'M 110 108 L 249 108',
    restPos: [249, 108] as const,
    iVal: '3',
    sVal: '6',
    outVal: '—',
    caption: 'Σώμα βρόχου · S ← 3 + 3 = 6',
  },
  {
    lineIndex: 4,
    flowNode: 'inc' as const,
    condBadge: '',
    motionPath: 'M 249 108 L 249 144 L 306 144 L 306 75 L 110 75',
    restPos: [249, 144] as const,
    iVal: '3',
    sVal: '6',
    outVal: '—',
    caption: 'Αύξηση i ← i + 1 · Επιστροφή για τελικό έλεγχο (4 ≤ 3 ✕)',
  },
  {
    lineIndex: 5,
    flowNode: 'out' as const,
    condBadge: '4 ≤ 3 ✕',
    motionPath: 'M 110 108 L 110 163',
    restPos: [110, 163] as const,
    iVal: '3',
    sVal: '6',
    outVal: '6',
    caption: 'Έξοδος από τον βρόχο · Εμφάνιση αποτελέσματος 6',
  },
  {
    lineIndex: 6,
    flowNode: 'end' as const,
    condBadge: '',
    motionPath: 'M 110 163 L 110 199',
    restPos: [110, 199] as const,
    iVal: '3',
    sVal: '6',
    outVal: '6',
    caption: 'Τερματισμός προγράμματος · ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
  },
];

const THEORY_PREVIEW_STEPS = [
  {
    badge: 'Κανόνας ΓΛΩΣΣΑΣ',
    title: 'Αρχικοποίηση Αθροιστή',
    body: 'Πριν από κάθε επαναληπτική άθροιση, η μεταβλητή αθροιστή μηδενίζεται (S ← 0) έξω από τον βρόχο.',
    highlight: 'S ← 0  →  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν  →  S ← S + i',
    caption: 'Θεωρία · Πίνακες αναφοράς & συντακτικοί κανόνες',
  },
  {
    badge: 'Παγίδα Πανελληνίων',
    title: 'Ο τελεστής / επιστρέφει ΠΡΑΓΜΑΤΙΚΗ',
    body: 'Ακόμη και μεταξύ ακεραίων, το 7 / 2 δίνει 3.5. Για ακέραιο πηλίκο χρησιμοποιούμε πάντα DIV.',
    highlight: '7 / 2 = 3.5   ·   7 DIV 2 = 3   ·   7 MOD 2 = 1',
    caption: 'Παγίδες · Συγκριτικά παραδείγματα Λάθος vs Σωστό',
  },
  {
    badge: 'Τεστ Αυτοαξιολόγησης',
    title: 'Τι εμφανίζει το S μετά από i = 1..3;',
    body: 'Σε κάθε επανάληψη προστίθεται ο μετρητής i: 0 + 1 = 1, 1 + 2 = 3, 3 + 3 = 6.',
    highlight: 'Σωστή απάντηση: 6  ✓',
    caption: 'Αυτοαξιολόγηση · Άμεση βαθμολόγηση με αιτιολόγηση',
  },
  {
    badge: 'Μετατροπή Δομών',
    title: 'Ισοδυναμία ΓΙΑ ↔ ΟΣΟ',
    body: 'Κάθε βρόχος ΓΙΑ με γνωστό πλήθος επαναλήψεων μετατρέπεται ισοδύναμα σε ΟΣΟ με ρητή αύξηση i ← i + 1.',
    highlight: 'i ← 1  ·  ΟΣΟ i <= 3 ΕΠΑΝΑΛΑΒΕ ... i ← i + 1',
    caption: 'Μετατροπές · Σύγκριση ισοδύναμων δομών εκτέλεσης',
  },
  {
    badge: 'Ολοκληρωμένη Προετοιμασία',
    title: 'Κώδικας, Διάγραμμα & Εξάσκηση',
    body: 'Συνδύασε βηματική εκτέλεση, θεωρία, παγίδες και ερωτήσεις πολλαπλής επιλογής σε κάθε ενότητα.',
    highlight: 'Θεωρία  ·  Εκτέλεση  ·  Αυτοαξιολόγηση  ✓',
    caption: 'Έτοιμο περιβάλλον μελέτης για τις Πανελλήνιες Εξετάσεις',
  },
];

export function HomeView({ theme, onStartUnit }: HomeViewProps) {
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const totalSteps = activeTab === 2 ? THEORY_PREVIEW_STEPS.length : EXECUTION_STEPS.length;
  const safeStepIdx = Math.min(stepIdx, totalSteps - 1);

  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = activeTab === 2 ? 1900 : 950;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= totalSteps - 1) {
          setActiveTab((tab) => (tab + 1) % SHOWCASE_TABS.length);
          return 0;
        }
        return prev + 1;
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeTab, totalSteps]);

  const handleSelectTab = (idx: number) => {
    setActiveTab(idx);
    setStepIdx(0);
  };

  const handleTogglePlay = () => {
    setIsPlaying((prev) => {
      if (!prev && safeStepIdx >= totalSteps - 1) {
        setStepIdx(0);
      }
      return !prev;
    });
  };

  const execStep = EXECUTION_STEPS[Math.min(safeStepIdx, EXECUTION_STEPS.length - 1)];
  const theoryStep = THEORY_PREVIEW_STEPS[Math.min(safeStepIdx, THEORY_PREVIEW_STEPS.length - 1)];
  const footerCaption = activeTab === 2 ? theoryStep.caption : execStep.caption;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-2.5">
      {/* Section 1: Dual-Theme Atmospheric Editorial Hero + Animated Live Showcase */}
      <section className="relative flex-1 min-h-[320px] flex flex-col justify-center overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700 bg-gradient-to-br from-[#f6fafd] via-[#ebf3f8] to-[#dceaf4] dark:from-[#0c1318] dark:via-[#12202a] dark:to-[#192f3e] text-slate-900 dark:text-slate-50 shadow-sm transition-colors">
        {/* Theme-Adaptive Atmospheric Backdrop Artwork & Scrims */}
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

          {/* Right Column: Original 3-Tab Animated Showcase Card */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-slate-300/90 dark:border-slate-700/80 bg-white/88 dark:bg-[#0d141a]/88 backdrop-blur-md p-3.5 sm:p-4 shadow-[0_12px_32px_rgba(15,23,42,0.10)] dark:shadow-[0_18px_46px_rgba(0,0,0,0.48)] flex flex-col gap-3">
              {/* Top 3-Tab Switcher */}
              <div className="grid grid-cols-3 gap-2">
                {SHOWCASE_TABS.map((tab) => {
                  const TabIcon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleSelectTab(tab.id)}
                      className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-all cursor-pointer min-w-0 ${
                        isActive
                          ? 'bg-sky-100/95 border-sky-600/70 text-sky-950 dark:bg-[#233b4b] dark:border-sky-300/70 dark:text-white shadow-xs'
                          : 'bg-slate-100/80 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:bg-[#111920]/80 dark:border-slate-700/80 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      <TabIcon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Inner Stage Container */}
              <div className="rounded-xl border border-slate-200/90 dark:border-slate-700/75 bg-slate-50/90 dark:bg-[#0b1116]/90 p-3 h-[244px] overflow-hidden flex flex-col justify-center">
                {activeTab === 0 && (
                  <div className="grid grid-cols-12 gap-2.5 items-stretch h-full">
                    {/* Left: Glossa Code Box */}
                    <div className="col-span-8 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#10181f] p-2.5 font-mono text-[12px] sm:text-[12.5px] leading-relaxed flex flex-col justify-center gap-0.5">
                      {SUM_CODE_LINES.map((line, idx) => {
                        const isCurrent = execStep.lineIndex === idx;
                        return (
                          <div
                            key={line.num}
                            className={`flex items-center gap-2 rounded-md px-2 py-0.5 transition-all duration-300 ${
                              isCurrent
                                ? 'bg-sky-100 text-sky-950 font-bold dark:bg-[#2a3f4e] dark:text-white'
                                : 'text-slate-600 dark:text-slate-300/85'
                            }`}
                          >
                            <span className="w-3 text-right text-[11px] text-slate-400 dark:text-slate-500 select-none shrink-0">
                              {line.num}
                            </span>
                            <span className="w-2.5 flex items-center justify-center shrink-0">
                              {isCurrent && (
                                <Play className="w-2.5 h-2.5 fill-sky-600 text-sky-600 dark:fill-sky-300 dark:text-sky-300" />
                              )}
                            </span>
                            <span className="whitespace-pre truncate">{line.text}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Right: Variables & Output Panel */}
                    <div className="col-span-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#10181f] p-2.5 flex flex-col justify-between gap-2">
                      <div className="text-[11px] font-bold text-sky-700 dark:text-sky-300 px-0.5">
                        Μεταβλητές
                      </div>

                      <div className="flex flex-col gap-1.5 font-mono text-xs">
                        <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1218] px-2.5 py-1.5 flex items-center justify-between">
                          <span className="text-slate-500 dark:text-slate-400">i</span>
                          <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                            {execStep.iVal}
                          </span>
                        </div>
                        <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1218] px-2.5 py-1.5 flex items-center justify-between">
                          <span className="text-slate-500 dark:text-slate-400">S</span>
                          <span className="font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                            {execStep.sVal}
                          </span>
                        </div>
                      </div>

                      <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1218] px-2.5 py-1.5 flex items-center justify-between text-[11px]">
                        <span className="text-slate-500 dark:text-slate-400">Έξοδος:</span>
                        <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                          {execStep.outVal}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 1 && (
                  <div className="grid grid-cols-12 gap-2.5 items-stretch h-full">
                    <div className="col-span-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#10181f] py-1.5 px-2 overflow-hidden">
                      <svg
                        viewBox="0 0 322 216"
                        className="w-full h-full max-w-[300px] max-h-[204px]"
                        aria-label="Διάγραμμα ροής προγράμματος Άθροισμα"
                      >
                        <defs>
                          <marker
                            id="home-fc-arrow"
                            viewBox="0 0 10 10"
                            refX="8.5"
                            refY="5"
                            markerWidth="5.5"
                            markerHeight="5.5"
                            orient="auto-start-reverse"
                          >
                            <path d="M 0 1.5 L 10 5 L 0 8.5 z" className="fill-slate-400 dark:fill-slate-500" />
                          </marker>
                          <marker
                            id="home-fc-arrow-sky"
                            viewBox="0 0 10 10"
                            refX="8.5"
                            refY="5"
                            markerWidth="5.5"
                            markerHeight="5.5"
                            orient="auto-start-reverse"
                          >
                            <path d="M 0 1.5 L 10 5 L 0 8.5 z" className="fill-sky-600 dark:fill-sky-400" />
                          </marker>
                          <marker
                            id="home-fc-arrow-emerald"
                            viewBox="0 0 10 10"
                            refX="8.5"
                            refY="5"
                            markerWidth="5.5"
                            markerHeight="5.5"
                            orient="auto-start-reverse"
                          >
                            <path d="M 0 1.5 L 10 5 L 0 8.5 z" className="fill-emerald-600 dark:fill-emerald-400" />
                          </marker>
                        </defs>

                        {/* ΑΡΧΗ -> Init */}
                        <line
                          x1="110"
                          y1="28"
                          x2="110"
                          y2="40"
                          className={`transition-colors duration-300 ${
                            execStep.flowNode === 'init'
                              ? 'stroke-sky-600 dark:stroke-sky-400'
                              : 'stroke-slate-400 dark:stroke-slate-600'
                          }`}
                          strokeWidth={execStep.flowNode === 'init' ? '2.2' : '1.7'}
                          markerEnd={execStep.flowNode === 'init' ? 'url(#home-fc-arrow-sky)' : 'url(#home-fc-arrow)'}
                        />

                        {/* Init -> Condition */}
                        <line
                          x1="110"
                          y1="66"
                          x2="110"
                          y2="84"
                          className={`transition-colors duration-300 ${
                            execStep.flowNode === 'cond'
                              ? 'stroke-sky-600 dark:stroke-sky-400'
                              : 'stroke-slate-400 dark:stroke-slate-600'
                          }`}
                          strokeWidth={execStep.flowNode === 'cond' ? '2.2' : '1.7'}
                          markerEnd={execStep.flowNode === 'cond' ? 'url(#home-fc-arrow-sky)' : 'url(#home-fc-arrow)'}
                        />

                        {/* Condition (Α) -> S ← S + i */}
                        <line
                          x1="156"
                          y1="108"
                          x2="202"
                          y2="108"
                          className={`transition-colors duration-300 ${
                            execStep.flowNode === 'body'
                              ? 'stroke-sky-600 dark:stroke-sky-400'
                              : 'stroke-slate-400 dark:stroke-slate-600'
                          }`}
                          strokeWidth={execStep.flowNode === 'body' ? '2.2' : '1.7'}
                          markerEnd={execStep.flowNode === 'body' ? 'url(#home-fc-arrow-sky)' : 'url(#home-fc-arrow)'}
                        />
                        <text x="176" y="101" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9.5px] font-bold">
                          Α
                        </text>

                        {/* S ← S + i -> i ← i + 1 */}
                        <line
                          x1="249"
                          y1="120"
                          x2="249"
                          y2="130"
                          className={`transition-colors duration-300 ${
                            execStep.flowNode === 'inc'
                              ? 'stroke-sky-600 dark:stroke-sky-400'
                              : 'stroke-slate-400 dark:stroke-slate-600'
                          }`}
                          strokeWidth={execStep.flowNode === 'inc' ? '2.2' : '1.7'}
                          markerEnd={execStep.flowNode === 'inc' ? 'url(#home-fc-arrow-sky)' : 'url(#home-fc-arrow)'}
                        />

                        {/* Loop back: i ← i + 1 -> above diamond (y=75) */}
                        <polyline
                          points="294,144 306,144 306,75 113,75"
                          fill="none"
                          className={`transition-colors duration-300 ${
                            execStep.flowNode === 'inc'
                              ? 'stroke-sky-600 dark:stroke-sky-400'
                              : 'stroke-slate-400 dark:stroke-slate-600'
                          }`}
                          strokeWidth={execStep.flowNode === 'inc' ? '2.2' : '1.7'}
                          markerEnd={execStep.flowNode === 'inc' ? 'url(#home-fc-arrow-sky)' : 'url(#home-fc-arrow)'}
                        />

                        {/* Condition (Ψ) -> ΓΡΑΨΕ S */}
                        <line
                          x1="110"
                          y1="130"
                          x2="110"
                          y2="150"
                          className={`transition-colors duration-300 ${
                            execStep.flowNode === 'out'
                              ? 'stroke-emerald-600 dark:stroke-emerald-400'
                              : 'stroke-slate-400 dark:stroke-slate-600'
                          }`}
                          strokeWidth={execStep.flowNode === 'out' ? '2.2' : '1.7'}
                          markerEnd={execStep.flowNode === 'out' ? 'url(#home-fc-arrow-emerald)' : 'url(#home-fc-arrow)'}
                        />
                        <text x="97" y="143" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[9.5px] font-bold">
                          Ψ
                        </text>

                        {/* ΓΡΑΨΕ S -> ΤΕΛΟΣ */}
                        <line
                          x1="110"
                          y1="174"
                          x2="110"
                          y2="186"
                          className={`transition-colors duration-300 ${
                            execStep.flowNode === 'end'
                              ? 'stroke-emerald-600 dark:stroke-emerald-400'
                              : 'stroke-slate-400 dark:stroke-slate-600'
                          }`}
                          strokeWidth={execStep.flowNode === 'end' ? '2.2' : '1.7'}
                          markerEnd={execStep.flowNode === 'end' ? 'url(#home-fc-arrow-emerald)' : 'url(#home-fc-arrow)'}
                        />

                        {/* ΑΡΧΗ oval */}
                        <rect
                          x="68"
                          y="6"
                          width="84"
                          height="22"
                          rx="11"
                          className="fill-slate-50 stroke-slate-300 dark:fill-[#0c1218] dark:stroke-slate-700"
                          strokeWidth="1.7"
                        />
                        <text x="110" y="20" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.5px] font-bold">
                          ΑΡΧΗ
                        </text>

                        {/* Init box: S ← 0, i ← 1 */}
                        <rect
                          x="50"
                          y="42"
                          width="120"
                          height="24"
                          rx="5"
                          className={`transition-all duration-300 ${
                            execStep.flowNode === 'init'
                              ? 'fill-sky-100 stroke-sky-600 dark:fill-[#243d4d] dark:stroke-sky-300'
                              : 'fill-slate-50 stroke-slate-300 dark:fill-[#0c1218] dark:stroke-slate-700'
                          }`}
                          strokeWidth="1.8"
                        />
                        <text x="110" y="57" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[10px] font-semibold">
                          S ← 0, i ← 1
                        </text>

                        {/* Condition diamond: i <= 3 */}
                        <polygon
                          points="110,86 156,108 110,130 64,108"
                          className={`transition-all duration-300 ${
                            execStep.flowNode === 'cond'
                              ? 'fill-amber-100 stroke-amber-500 dark:fill-amber-500/25 dark:stroke-amber-400'
                              : execStep.flowNode === 'out'
                                ? 'fill-rose-100 stroke-rose-500 dark:fill-rose-500/20 dark:stroke-rose-400'
                                : 'fill-slate-50 stroke-slate-300 dark:fill-[#0c1218] dark:stroke-slate-700'
                          }`}
                          strokeWidth="1.8"
                        />
                        <text x="110" y="111" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[10px] font-bold">
                          i &lt;= 3
                        </text>

                        {/* Live condition evaluation label on left of diamond */}
                        {execStep.condBadge && (
                          <text
                            x="32"
                            y="111"
                            textAnchor="middle"
                            className={`font-mono text-[9.5px] font-bold ${
                              execStep.flowNode === 'out'
                                ? 'fill-rose-600 dark:fill-rose-400'
                                : 'fill-emerald-600 dark:fill-emerald-400'
                            }`}
                          >
                            {execStep.condBadge}
                          </text>
                        )}

                        {/* Loop body 1: S ← S + i */}
                        <rect
                          x="204"
                          y="96"
                          width="90"
                          height="24"
                          rx="5"
                          className={`transition-all duration-300 ${
                            execStep.flowNode === 'body'
                              ? 'fill-sky-100 stroke-sky-600 dark:fill-[#243d4d] dark:stroke-sky-300'
                              : 'fill-slate-50 stroke-slate-300 dark:fill-[#0c1218] dark:stroke-slate-700'
                          }`}
                          strokeWidth="1.8"
                        />
                        <text x="249" y="111" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[10px] font-semibold">
                          S ← S + i
                        </text>

                        {/* Loop body 2: i ← i + 1 */}
                        <rect
                          x="204"
                          y="132"
                          width="90"
                          height="24"
                          rx="5"
                          className={`transition-all duration-300 ${
                            execStep.flowNode === 'inc'
                              ? 'fill-sky-100 stroke-sky-600 dark:fill-[#243d4d] dark:stroke-sky-300'
                              : 'fill-slate-50 stroke-slate-300 dark:fill-[#0c1218] dark:stroke-slate-700'
                          }`}
                          strokeWidth="1.8"
                        />
                        <text x="249" y="147" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[10px] font-semibold">
                          i ← i + 1
                        </text>

                        {/* Output parallelogram: ΓΡΑΨΕ S */}
                        <polygon
                          points="64,152 164,152 156,174 56,174"
                          className={`transition-all duration-300 ${
                            execStep.flowNode === 'out'
                              ? 'fill-emerald-100 stroke-emerald-600 dark:fill-emerald-500/25 dark:stroke-emerald-400'
                              : 'fill-slate-50 stroke-slate-300 dark:fill-[#0c1218] dark:stroke-slate-700'
                          }`}
                          strokeWidth="1.8"
                        />
                        <text x="110" y="166" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[10px] font-semibold">
                          ΓΡΑΨΕ S
                        </text>

                        {/* ΤΕΛΟΣ oval */}
                        <rect
                          x="68"
                          y="188"
                          width="84"
                          height="22"
                          rx="11"
                          className={`transition-all duration-300 ${
                            execStep.flowNode === 'end'
                              ? 'fill-emerald-100 stroke-emerald-600 dark:fill-emerald-500/25 dark:stroke-emerald-400'
                              : 'fill-slate-50 stroke-slate-300 dark:fill-[#0c1218] dark:stroke-slate-700'
                          }`}
                          strokeWidth="1.7"
                        />
                        <text x="110" y="202" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.5px] font-bold">
                          ΤΕΛΟΣ
                        </text>

                        {/* Animated flow token traveling along the exact step path when playing */}
                        {isPlaying ? (
                          <g key={`token-${safeStepIdx}`}>
                            <circle
                              r="5"
                              className={
                                execStep.flowNode === 'out' || execStep.flowNode === 'end'
                                  ? 'fill-emerald-500 dark:fill-emerald-300'
                                  : 'fill-sky-600 dark:fill-sky-300'
                              }
                            >
                              <animateMotion
                                dur="0.82s"
                                fill="freeze"
                                calcMode="linear"
                                path={execStep.motionPath}
                              />
                            </circle>
                          </g>
                        ) : (
                          <circle
                            cx={execStep.restPos[0]}
                            cy={execStep.restPos[1]}
                            r="4"
                            className={
                              execStep.flowNode === 'out' || execStep.flowNode === 'end'
                                ? 'fill-emerald-500/90 dark:fill-emerald-300/90'
                                : 'fill-sky-600/90 dark:fill-sky-300/90'
                            }
                          />
                        )}
                      </svg>
                    </div>

                    {/* Right: Synced Variables */}
                    <div className="col-span-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#10181f] p-2.5 flex flex-col justify-between gap-2 self-stretch">
                      <div className="text-[11px] font-bold text-sky-700 dark:text-sky-300 px-0.5">
                        Μεταβλητές
                      </div>
                      <div className="flex flex-col gap-1.5 font-mono text-xs">
                        <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1218] px-2.5 py-1.5 flex items-center justify-between">
                          <span className="text-slate-500 dark:text-slate-400">i</span>
                          <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                            {execStep.iVal}
                          </span>
                        </div>
                        <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1218] px-2.5 py-1.5 flex items-center justify-between">
                          <span className="text-slate-500 dark:text-slate-400">S</span>
                          <span className="font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                            {execStep.sVal}
                          </span>
                        </div>
                      </div>
                      <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1218] px-2.5 py-1.5 flex items-center justify-between text-[11px]">
                        <span className="text-slate-500 dark:text-slate-400">Έξοδος:</span>
                        <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                          {execStep.outVal}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 2 && (
                  <div className="h-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#10181f] p-3.5 flex flex-col justify-between gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold tracking-wide text-sky-700 dark:text-sky-300">
                        {theoryStep.badge}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {theoryStep.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {theoryStep.body}
                      </p>
                    </div>
                    <div className="rounded-md border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#0c1218] px-3 py-2 font-mono text-[11.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                      {theoryStep.highlight}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer: Caption + Step Counter + 5-Segment Progress Bar */}
              <div className="flex flex-col gap-2 px-0.5">
                <div className="flex items-center justify-between gap-2.5 text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-100 truncate">
                    {footerCaption}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-300/80 dark:border-slate-700/80 bg-white/80 dark:bg-[#111920]/90 hover:bg-sky-50 dark:hover:bg-[#1d303d] hover:border-sky-500/60 dark:hover:border-sky-400/60 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                      aria-label={isPlaying ? 'Παύση προεπισκόπησης' : 'Εκτέλεση προεπισκόπησης'}
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-2.5 h-2.5 fill-current text-sky-600 dark:text-sky-300" />
                          <span>Παύση</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-2.5 h-2.5 fill-current text-sky-600 dark:text-sky-300" />
                          <span>Εκτέλεση</span>
                        </>
                      )}
                    </button>
                    <span className="font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300 tabular-nums">
                      Βήμα {safeStepIdx + 1}/{totalSteps}
                    </span>
                  </div>
                </div>
                <div className="flex gap-1.5" aria-hidden="true">
                  {Array.from({ length: totalSteps }, (_, seg) => (
                    <span
                      key={seg}
                      className={`flex-1 h-1 rounded-full transition-colors duration-300 ${
                        seg <= safeStepIdx
                          ? 'bg-sky-600 dark:bg-sky-300/85'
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
