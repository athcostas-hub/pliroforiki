import { ArrowRight, BookOpenCheck, Layers, Play } from 'lucide-react';
import type { UnitId, ViewTab } from '../types/aepp';

interface HomeViewProps {
  theme: 'light' | 'dark';
  onStartUnit: (unitId: UnitId, tab?: ViewTab) => void;
}

const GLOSSA_LINES: Array<{
  num: string;
  emphasis?: 'high' | 'mid' | 'low';
  active?: boolean;
  tokens: Array<{ text: string; kind?: 'kw' | 'op' | 'num' | 'id' | 'muted' }>;
}> = [
  { num: '01', emphasis: 'low', tokens: [{ text: 'ΠΡΟΓΡΑΜΜΑ ', kind: 'kw' }, { text: 'Εύρεση_Μεγίστου', kind: 'id' }] },
  { num: '02', emphasis: 'low', tokens: [{ text: 'ΜΕΤΑΒΛΗΤΕΣ', kind: 'kw' }] },
  {
    num: '03',
    emphasis: 'mid',
    tokens: [
      { text: '  ΑΚΕΡΑΙΕΣ', kind: 'kw' },
      { text: ': Α[', kind: 'muted' },
      { text: '10', kind: 'num' },
      { text: '], i, max, θέση', kind: 'id' },
    ],
  },
  { num: '04', emphasis: 'mid', tokens: [{ text: 'ΑΡΧΗ', kind: 'kw' }] },
  {
    num: '05',
    emphasis: 'low',
    tokens: [{ text: '  ! Έστω ο πίνακας Α[10] ήδη καταχωρισμένος', kind: 'muted' }],
  },
  {
    num: '06',
    emphasis: 'mid',
    tokens: [
      { text: '  max ', kind: 'id' },
      { text: '←', kind: 'op' },
      { text: ' Α[', kind: 'id' },
      { text: '1', kind: 'num' },
      { text: ']', kind: 'id' },
    ],
  },
  {
    num: '07',
    emphasis: 'high',
    tokens: [
      { text: '  θέση ', kind: 'id' },
      { text: '←', kind: 'op' },
      { text: ' ', kind: 'muted' },
      { text: '1', kind: 'num' },
    ],
  },
  {
    num: '08',
    emphasis: 'high',
    tokens: [
      { text: '  ΓΙΑ ', kind: 'kw' },
      { text: 'i ', kind: 'id' },
      { text: 'ΑΠΟ ', kind: 'kw' },
      { text: '2 ', kind: 'num' },
      { text: 'ΜΕΧΡΙ ', kind: 'kw' },
      { text: '10', kind: 'num' },
    ],
  },
  {
    num: '09',
    emphasis: 'high',
    active: true,
    tokens: [
      { text: '    ΑΝ ', kind: 'kw' },
      { text: 'Α[i] ', kind: 'id' },
      { text: '>', kind: 'op' },
      { text: ' max ', kind: 'id' },
      { text: 'ΤΟΤΕ', kind: 'kw' },
    ],
  },
  {
    num: '10',
    emphasis: 'high',
    tokens: [
      { text: '      max ', kind: 'id' },
      { text: '←', kind: 'op' },
      { text: ' Α[i]', kind: 'id' },
    ],
  },
  {
    num: '11',
    emphasis: 'high',
    tokens: [
      { text: '      θέση ', kind: 'id' },
      { text: '←', kind: 'op' },
      { text: ' i', kind: 'id' },
    ],
  },
  { num: '12', emphasis: 'mid', tokens: [{ text: '    ΤΕΛΟΣ_ΑΝ', kind: 'kw' }] },
  { num: '13', emphasis: 'mid', tokens: [{ text: '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ', kind: 'kw' }] },
  { num: '14', emphasis: 'low', tokens: [{ text: '  ΓΡΑΨΕ ', kind: 'kw' }, { text: 'max, θέση', kind: 'id' }] },
  { num: '15', emphasis: 'low', tokens: [{ text: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ', kind: 'kw' }] },
];

function GlossaCodeBackdrop({ isDark }: { isDark: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      {/* Soft atmospheric light & artistic diagonal sweep */}
      <div
        className={
          isDark
            ? 'absolute inset-0 bg-[radial-gradient(ellipse_55%_75%_at_80%_50%,rgba(56,189,248,0.16),transparent_72%)]'
            : 'absolute inset-0 bg-[radial-gradient(ellipse_55%_75%_at_80%_50%,rgba(14,116,144,0.12),transparent_72%)]'
        }
      />
      <div
        className={
          isDark
            ? 'absolute -right-12 top-1/2 -translate-y-1/2 h-[140%] w-[52%] rotate-12 bg-gradient-to-b from-transparent via-teal-400/[0.05] to-transparent blur-2xl'
            : 'absolute -right-12 top-1/2 -translate-y-1/2 h-[140%] w-[52%] rotate-12 bg-gradient-to-b from-transparent via-sky-500/[0.06] to-transparent blur-2xl'
        }
      />

      {/* Integrated Fading GLOSSA Typography Layer */}
      <div className="hidden sm:flex absolute inset-y-0 right-5 lg:right-9 xl:right-11 items-center justify-end opacity-40 md:opacity-75 lg:opacity-100">
        <div className="relative flex items-stretch gap-3.5 rotate-[1.5deg] origin-center">
          {/* Delicate artistic glowing gutter thread */}
          <div
            className={`w-px self-stretch bg-gradient-to-b from-transparent ${
              isDark ? 'via-sky-400/35' : 'via-sky-700/25'
            } to-transparent`}
          />

          <div className="font-mono text-[12px] lg:text-[13.5px] xl:text-[14.5px] leading-[1.72] space-y-0.5">
            {GLOSSA_LINES.map((line) => {
              const rowOpacity =
                line.emphasis === 'high'
                  ? isDark
                    ? 'opacity-85'
                    : 'opacity-75'
                  : line.emphasis === 'mid'
                  ? isDark
                    ? 'opacity-50'
                    : 'opacity-45'
                  : isDark
                  ? 'opacity-25'
                  : 'opacity-22';

              return (
                <div
                  key={line.num}
                  className={`relative flex items-baseline gap-3 whitespace-pre px-2 py-[1px] ${rowOpacity}`}
                >
                  {/* Soft borderless light-beam behind the focal algorithm condition */}
                  {line.active && (
                    <span
                      className={`absolute -inset-x-3 inset-y-0 rounded-full blur-[1px] bg-gradient-to-r from-transparent ${
                        isDark
                          ? 'via-sky-400/20 to-teal-300/10'
                          : 'via-sky-500/16 to-teal-500/8'
                      }`}
                    />
                  )}
                  <span
                    className={`relative tabular-nums shrink-0 text-[10.5px] lg:text-[11.5px] ${
                      line.active
                        ? isDark
                          ? 'text-sky-300 font-semibold'
                          : 'text-sky-700 font-semibold'
                        : isDark
                        ? 'text-slate-500/80'
                        : 'text-slate-400/90'
                    }`}
                  >
                    {line.num}
                  </span>
                  <span className="relative">
                    {line.tokens.map((tok, idx) => (
                      <span
                        key={idx}
                        className={
                          tok.kind === 'kw'
                            ? isDark
                              ? 'text-sky-300 font-semibold'
                              : 'text-sky-800 font-semibold'
                            : tok.kind === 'op'
                            ? isDark
                              ? 'text-teal-300 font-semibold'
                              : 'text-teal-700 font-semibold'
                            : tok.kind === 'num'
                            ? isDark
                              ? 'text-amber-300'
                              : 'text-amber-700'
                            : isDark
                            ? 'text-slate-200/90'
                            : 'text-slate-700'
                        }
                      >
                        {tok.text}
                      </span>
                    ))}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Seamless Multi-Directional Scrim so Code Dissolves Naturally Into the Hero Surface */}
      {isDark ? (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c1318] via-[#0c1318]/94 via-48% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c1318]/85 via-transparent via-22% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c1318]/85 via-transparent via-22% to-transparent" />
          <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0c1318]/75 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/35 to-transparent" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-[#f6fafd] via-[#f6fafd]/95 via-48% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f6fafd]/85 via-transparent via-22% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f6fafd]/85 via-transparent via-22% to-transparent" />
          <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#f6fafd]/75 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent" />
        </>
      )}
    </div>
  );
}

const FEATURE_CARDS = [
  {
    index: '01',
    title: 'Προσομοιωτής & Διάγραμμα Ροής',
    description:
      'Παρακολούθησε την εκτέλεση κάθε προγράμματος βήμα προς βήμα, με συγχρονισμένο φωτισμό εντολών, ζωντανό πίνακα μεταβλητών και δικές σου τιμές εισόδου.',
    icon: Play,
  },
  {
    index: '02',
    title: 'Οπτικοποιήσεις Πινάκων & Δομών',
    description:
      'Κατανόησε διαισθητικά πίνακες 1Δ και 2Δ, αλγορίθμους αναζήτησης και ταξινόμησης, στοίβα, ουρά, λίστες, δένδρα και γράφους μέσα από καθαρά σχήματα.',
    icon: Layers,
  },
  {
    index: '03',
    title: 'Θεωρία, Παγίδες & Τεστ',
    description:
      'Συνοπτικοί πίνακες σύνταξης, οι πιο συχνές παγίδες των Πανελλαδικών Εξετάσεων και ερωτήσεις αυτοαξιολόγησης με άμεση αιτιολόγηση.',
    icon: BookOpenCheck,
  },
];

export function HomeView({ theme, onStartUnit }: HomeViewProps) {
  const isDark = theme === 'dark';

  return (
    <div className="flex-1 flex flex-col gap-2.5 min-w-0">
      {/* Section 1: Clean, Spacious Dual-Theme Editorial Hero with Integrated Fading GLOSSA Backdrop */}
      <section className="relative flex-1 flex flex-col justify-center overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700 bg-[#f6fafd] dark:bg-[#0c1318] text-slate-900 dark:text-slate-50 shadow-sm transition-colors">
        <GlossaCodeBackdrop isDark={isDark} />

        <div className="relative z-10 w-full max-w-xl lg:max-w-[56%] px-6 py-6 sm:px-9 sm:py-8 lg:px-11 lg:py-9 flex flex-col items-start gap-3.5 sm:gap-4">
          <h1 className="font-display text-2xl sm:text-3xl lg:text-[38px] xl:text-[42px] font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.13] [text-wrap:balance]">
            Κατανόησε τους αλγορίθμους στην πράξη,{' '}
            <span className="text-sky-700 dark:text-sky-300">βήμα προς βήμα</span>
          </h1>

          <p className="text-sm sm:text-[15px] lg:text-[15.5px] text-slate-700 dark:text-slate-200/90 leading-[1.6] max-w-[50ch]">
            Δες πώς εκτελείται κάθε πρόγραμμα σε ΓΛΩΣΣΑ, παρακολούθησε ταυτόχρονα τις τιμές των
            μεταβλητών και τα διαγράμματα ροής, και εξασκήσου με στοχευμένη θεωρία, παγίδες και
            τεστ για μεθοδική προετοιμασία στις Πανελλαδικές Εξετάσεις.
          </p>

          <div className="pt-1 flex flex-col items-start gap-2">
            <button
              type="button"
              onClick={() => onStartUnit('basics', 'sim')}
              className="group min-h-[42px] inline-flex items-center justify-center gap-2 rounded-lg border border-sky-400 bg-sky-200 hover:bg-sky-300 active:bg-sky-400 text-slate-950 dark:border-sky-300 dark:bg-sky-400 dark:hover:bg-sky-300 dark:active:bg-sky-200 dark:text-slate-950 font-bold text-sm px-5 py-2.5 transition-all shadow-[0_4px_14px_rgba(72,142,178,0.18)] dark:shadow-[0_6px_22px_rgba(72,142,178,0.34)] whitespace-nowrap cursor-pointer"
            >
              <span>Ξεκίνα από τις Βασικές Έννοιες</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>

            <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300/80">
              Ή επίλεξε απευθείας οποιαδήποτε ενότητα από το μενού πλοήγησης αριστερά.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: «Τι περιλαμβάνει κάθε ενότητα» — 3 Airy Feature Cards */}
      <section aria-labelledby="home-features-heading" className="shrink-0 space-y-2">
        <div className="flex items-center gap-3 px-0.5">
          <h2
            id="home-features-heading"
            className="text-sm sm:text-[15px] font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap"
          >
            Τι περιλαμβάνει κάθε ενότητα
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
                className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 sm:p-4 flex flex-col justify-between gap-2.5 shadow-xs hover:border-sky-400/60 dark:hover:border-sky-500/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-100 to-sky-50 dark:from-sky-900/60 dark:to-slate-800 border border-sky-200/80 dark:border-sky-700/60 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                      {card.title}
                    </h3>
                  </div>
                  <span
                    className="font-mono text-[11px] font-semibold text-slate-400 dark:text-slate-600 tabular-nums shrink-0 pt-0.5"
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
