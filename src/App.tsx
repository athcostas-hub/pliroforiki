import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Moon, Sun } from 'lucide-react';
import { QuizView } from './components/QuizView';
import { SimulatorView } from './components/SimulatorView';
import { TheoryView } from './components/TheoryView';
import { MODULES_NAV, QUIZ_QUESTIONS, UNITS_MAP } from './data/curriculum';
import type { ModuleNavItem, UnitId, ViewTab } from './types/aepp';

const THEME_STORAGE_KEY = 'aepp_theme_v1';
const QUIZ_STORAGE_KEY = 'aepp_quiz_answers_v1';
const ACTIVE_UNIT_STORAGE_KEY = 'aepp_active_unit_v1';

const BTN_NEUTRAL =
  'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/85 text-slate-700 dark:text-slate-200 hover:border-sky-400/70 hover:bg-slate-50 dark:hover:bg-slate-800';
const BTN_ACTIVE =
  'bg-sky-200 text-slate-950 border-sky-400 dark:bg-sky-400 dark:text-slate-950 dark:border-sky-300 font-semibold';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [activeUnitId, setActiveUnitId] = useState<UnitId>(() => {
    if (typeof window === 'undefined') return 'sequence';
    const saved = window.localStorage.getItem(ACTIVE_UNIT_STORAGE_KEY);
    if (saved && saved in UNITS_MAP) {
      return saved as UnitId;
    }
    return 'sequence';
  });

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() => ({
    selection: ['simple-if', 'compound-if', 'multi-if', 'select-case'].includes(activeUnitId),
    loops: ['while-loop', 'repeat-loop', 'for-loop'].includes(activeUnitId),
    'arrays-1d': activeUnitId.startsWith('array-'),
    'arrays-2d': activeUnitId.startsWith('matrix-'),
    subprograms: activeUnitId.startsWith('sub-'),
  }));

  const [activeTab, setActiveTab] = useState<ViewTab>('sim');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const unitStickyRef = useRef<HTMLDivElement>(null);

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(ACTIVE_UNIT_STORAGE_KEY, activeUnitId);
  }, [activeUnitId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(quizAnswers));
    } catch {
      // Ignore storage quota errors
    }
  }, [quizAnswers]);

  useEffect(() => {
    const updateStickyOffsets = () => {
      const isDesktop = window.innerWidth >= 640;
      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 68;
      const unitStickyHeight = unitStickyRef.current?.getBoundingClientRect().height ?? 104;

      if (isDesktop) {
        // On sm+ viewports, <main> is the scroll container so unitStickyRef pins at top-0
        document.documentElement.style.setProperty('--unit-sticky-top', '0px');
        document.documentElement.style.setProperty(
          '--controls-sticky-top',
          `${Math.round(unitStickyHeight)}px`
        );
      } else {
        document.documentElement.style.setProperty(
          '--unit-sticky-top',
          `${Math.round(headerHeight)}px`
        );
        document.documentElement.style.setProperty(
          '--controls-sticky-top',
          `${Math.round(headerHeight + unitStickyHeight)}px`
        );
      }
    };

    updateStickyOffsets();
    const ro = new ResizeObserver(updateStickyOffsets);
    if (headerRef.current) ro.observe(headerRef.current);
    if (unitStickyRef.current) ro.observe(unitStickyRef.current);
    window.addEventListener('resize', updateStickyOffsets);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateStickyOffsets);
    };
  }, [activeUnitId, activeTab]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  const handleSelectModule = (mod: ModuleNavItem) => {
    if (mod.children && mod.children.length > 0) {
      setExpandedGroups((prev) => ({ ...prev, [mod.id]: !prev[mod.id] }));
      return;
    }
    if (mod.ready && mod.unitId) {
      setActiveUnitId(mod.unitId);
      setMobileMenuOpen(false);
    } else {
      showToast(`Η ενότητα «${mod.title}» θα προστεθεί σύντομα.`);
    }
  };

  const handleSelectAnswer = (questionId: string, optionIndex: number) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleResetQuiz = (questionIds: string[]) => {
    setQuizAnswers((prev) => {
      const next = { ...prev };
      questionIds.forEach((id) => {
        delete next[id];
      });
      return next;
    });
  };

  const activeUnit = UNITS_MAP[activeUnitId];

  const navItems: Array<{ id: ViewTab; label: string }> = [
    {
      id: 'sim',
      label: activeUnitId.startsWith('ds-') ? 'Παραδείγματα & Σχήματα' : 'Προσομοιωτής',
    },
    { id: 'theory', label: 'Θεωρία & Παγίδες' },
    { id: 'quiz', label: 'Τεστ Πληροφορικής' },
  ];

  const subtitleChars = Array.from('ΚΑΘΗΓΗΤΗΣ ΠΛΗΡΟΦΟΡΙΚΗΣ');

  return (
    <div className="min-h-screen sm:h-screen sm:overflow-hidden overflow-x-hidden flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Locked Framed Header */}
      <header
        ref={headerRef}
        className="sticky top-0 sm:static shrink-0 z-30 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur-sm pt-1.5 sm:pt-2 pb-1"
      >
        <div className="max-w-[1520px] mx-auto px-3 sm:px-5 lg:px-6">
          <div className="rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm px-3 sm:px-3.5 min-h-[72px] sm:min-h-[82px] py-3 sm:py-3.5 flex items-center justify-between gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveUnitId('sequence');
                setActiveTab('sim');
              }}
              className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 text-left cursor-pointer overflow-hidden"
            >
              <span className="inline-flex flex-col items-stretch shrink-0 w-[166px] sm:w-[202px] md:w-[218px] lg:w-[234px]">
                <span className="w-full flex justify-between items-center font-display text-[13.5px] sm:text-[15.5px] md:text-[17px] lg:text-[18px] font-extrabold tracking-[0.02em] leading-none text-slate-950 dark:text-white whitespace-nowrap">
                  <span>ΣΤΑΘΗΣ</span>
                  <span>ΚΩΝΣΤΑΝΤΙΝΟΣ</span>
                </span>
                <span
                  className="w-full flex justify-between items-center text-[8px] sm:text-[9.5px] md:text-[10.5px] lg:text-[11px] font-normal leading-none mt-1.5 text-slate-700 dark:text-slate-100 select-none"
                  aria-label="ΚΑΘΗΓΗΤΗΣ ΠΛΗΡΟΦΟΡΙΚΗΣ"
                >
                  {subtitleChars.map((ch, i) =>
                    ch === ' ' ? (
                      <span key={i} className="w-1.5" aria-hidden="true" />
                    ) : (
                      <span key={i} aria-hidden="true">
                        {ch}
                      </span>
                    )
                  )}
                </span>
              </span>
              <span
                className="h-8 sm:h-10 w-px bg-slate-300 dark:bg-slate-700 shrink-0"
                aria-hidden="true"
              />
              <span className="font-display text-sm sm:text-[21px] md:text-[24px] lg:text-[26px] font-extrabold tracking-tight text-sky-600 dark:text-sky-400 whitespace-nowrap truncate sm:pl-1.5">
                Πληροφορική Γ&apos; Λυκείου
              </span>
            </button>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              className={`min-h-[36px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${BTN_NEUTRAL}`}
              aria-label="Εναλλαγή φωτεινού ή σκούρου θέματος"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
                  <span className="hidden md:inline">Φωτεινό Θέμα</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-600" />
                  <span className="hidden md:inline">Σκούρο Θέμα</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace with Stationary Left Sidebar + Independent Scrolling Right Page */}
      <div className="flex-1 min-h-0 max-w-[1520px] w-full mx-auto px-3 sm:px-5 lg:px-6 pt-0.5 pb-1.5 sm:pb-2 flex flex-col sm:flex-row gap-1.5 items-stretch">
        {/* Locked Left Sidebar Navigation */}
        <aside
          className="hidden sm:flex flex-col w-56 md:w-60 lg:w-64 shrink-0 h-full overflow-y-auto overflow-x-hidden rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2"
          aria-label="Ενότητες Γ' Λυκείου"
        >
          <nav className="flex flex-col gap-1.5" aria-label="Επιλογή ενότητας">
            {MODULES_NAV.map((mod, idx) => {
              const hasChildren = Boolean(mod.children && mod.children.length > 0);
              const isGroupOpen = hasChildren && Boolean(expandedGroups[mod.id]);
              const isChildActive = Boolean(
                mod.children?.some((child) => child.ready && child.unitId === activeUnitId)
              );
              const isActive = mod.ready && mod.unitId === activeUnitId;
              const prevMod = MODULES_NAV[idx - 1];
              const isTransitionToUpcoming = !mod.ready && prevMod?.ready;
              const hasExtraGap =
                mod.id === 'selection' ||
                mod.id === 'loops' ||
                mod.id === 'arrays-1d' ||
                mod.id === 'subprograms' ||
                mod.unitId === 'ds-lists' ||
                isTransitionToUpcoming;

              return (
                <div key={mod.id} className={hasExtraGap ? 'mt-1.5' : undefined}>
                  <button
                    type="button"
                    onClick={() => handleSelectModule(mod)}
                    aria-expanded={hasChildren ? isGroupOpen : undefined}
                    className={`w-full min-h-[36px] px-3 py-1.5 rounded-lg border text-left text-[13px] md:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      isActive
                        ? BTN_ACTIVE
                        : mod.ready
                          ? `${BTN_NEUTRAL} ${isChildActive || isGroupOpen ? 'font-semibold' : 'font-medium'}`
                          : 'border-slate-300/70 dark:border-slate-700/70 bg-slate-50/50 dark:bg-slate-800/30 text-slate-400 dark:text-slate-500 hover:border-slate-300 dark:hover:border-slate-700 font-normal'
                    }`}
                  >
                    <span className="truncate">{mod.title}</span>
                    {hasChildren ? (
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isGroupOpen ? 'rotate-180' : ''
                        }`}
                      />
                    ) : mod.ready ? (
                      <ChevronRight
                        className={`w-3.5 h-3.5 shrink-0 transition-opacity ${
                          isActive ? 'opacity-100' : 'opacity-40'
                        }`}
                      />
                    ) : (
                      <span className="text-[11px] font-medium opacity-75 whitespace-nowrap shrink-0">
                        Προσεχώς
                      </span>
                    )}
                  </button>

                  {hasChildren && isGroupOpen && (
                    <div className="mt-1.5 ml-2.5 pl-2.5 border-l-2 border-slate-300 dark:border-slate-700 flex flex-col gap-1">
                      {mod.children!.map((child) => {
                        const childActive = child.ready && child.unitId === activeUnitId;
                        return (
                          <button
                            key={child.id}
                            type="button"
                            onClick={() => handleSelectModule(child)}
                            className={`w-full min-h-[34px] px-2.5 py-1.5 rounded-lg border text-left text-xs md:text-[13px] flex items-center justify-between gap-1.5 transition-colors cursor-pointer ${
                              childActive ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
                            }`}
                          >
                            <span className="truncate">{child.title}</span>
                            <ChevronRight
                              className={`w-3 h-3 shrink-0 transition-opacity ${
                                childActive ? 'opacity-100' : 'opacity-40'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Scrollable Right Unit Page Stage */}
        <main className="flex-1 min-w-0 w-full sm:h-full sm:overflow-y-auto overflow-x-hidden space-y-1.5">
          {/* Mobile Module Selector (Phones < 640px) */}
          <div className="sm:hidden rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="w-full min-h-[42px] px-3 py-2 rounded-lg flex items-center justify-between gap-3 text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer"
              aria-expanded={mobileMenuOpen}
            >
              <span className="truncate">Ενότητα: {activeUnit.shortTitle}</span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 text-slate-500 transition-transform ${
                  mobileMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {mobileMenuOpen && (
              <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-700/70 grid grid-cols-1 gap-1.5">
                {MODULES_NAV.map((mod, idx) => {
                  const hasChildren = Boolean(mod.children && mod.children.length > 0);
                  const isGroupOpen = hasChildren && Boolean(expandedGroups[mod.id]);
                  const isChildActive = Boolean(
                    mod.children?.some((child) => child.ready && child.unitId === activeUnitId)
                  );
                  const isActive = mod.ready && mod.unitId === activeUnitId;
                  const prevMod = MODULES_NAV[idx - 1];
                  const isTransitionToUpcoming = !mod.ready && prevMod?.ready;
                  const hasExtraGap =
                    mod.id === 'selection' ||
                    mod.id === 'loops' ||
                    mod.id === 'arrays-1d' ||
                    mod.id === 'subprograms' ||
                    mod.unitId === 'ds-lists' ||
                    isTransitionToUpcoming;
                  return (
                    <div key={mod.id} className={hasExtraGap ? 'mt-1.5' : undefined}>
                      <button
                        type="button"
                        onClick={() => handleSelectModule(mod)}
                        aria-expanded={hasChildren ? isGroupOpen : undefined}
                        className={`w-full min-h-[38px] px-3 py-2 rounded-lg border text-left text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isActive
                            ? BTN_ACTIVE
                            : mod.ready
                              ? `${BTN_NEUTRAL} ${isChildActive || isGroupOpen ? 'font-semibold' : 'font-medium'}`
                              : 'border-slate-300/70 dark:border-slate-700/70 bg-slate-50/50 dark:bg-slate-800/30 text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        <span className="truncate">{mod.title}</span>
                        {hasChildren ? (
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                              isGroupOpen ? 'rotate-180' : ''
                            }`}
                          />
                        ) : !mod.ready ? (
                          <span className="text-[11px] opacity-75 whitespace-nowrap shrink-0">
                            Προσεχώς
                          </span>
                        ) : null}
                      </button>

                      {hasChildren && isGroupOpen && (
                        <div className="mt-1.5 ml-3 pl-2.5 border-l-2 border-slate-300 dark:border-slate-700 grid grid-cols-1 gap-1">
                          {mod.children!.map((child) => {
                            const childActive = child.ready && child.unitId === activeUnitId;
                            return (
                              <button
                                key={child.id}
                                type="button"
                                onClick={() => handleSelectModule(child)}
                                className={`min-h-[34px] px-3 py-1.5 rounded-lg border text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                  childActive ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
                                }`}
                              >
                                <span className="truncate">{child.title}</span>
                                <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sticky Lesson Header + Unit Navigation Tabs in Unified Frame */}
          <div
            ref={unitStickyRef}
            className="sticky top-[var(--unit-sticky-top,78px)] sm:top-0 z-20 pt-0 pb-0 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur-sm"
          >
            <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
              {/* Lesson Header */}
              <section
                className={`px-3.5 pt-2.5 pb-2 sm:px-4 sm:pt-3 sm:pb-2.5 ${
                  activeUnit.embedHtmlPath
                    ? ''
                    : 'border-b border-slate-200 dark:border-slate-700/70'
                }`}
              >
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
                  {activeUnit.title}
                </h1>
              </section>

              {/* Unit Navigation Tabs below subtle divider */}
              {!activeUnit.embedHtmlPath && (
                <nav
                  className="p-2 flex flex-wrap md:grid md:grid-cols-3 gap-1.5"
                  aria-label={`Καρτέλες ενότητας ${activeUnit.shortTitle}`}
                >
                  {navItems.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveTab(item.id)}
                        className={`flex-1 basis-[130px] md:w-full min-h-[32px] inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs border transition-colors text-center cursor-pointer ${
                          isActive ? BTN_ACTIVE : `${BTN_NEUTRAL} font-medium`
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </nav>
              )}
            </div>
          </div>

          {/* Active View Content */}
          {activeUnit.embedHtmlPath ? (
            <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-[#070b14] overflow-hidden shadow-sm">
              <iframe
                key={activeUnit.id}
                title={activeUnit.title}
                src={`${import.meta.env.BASE_URL}${activeUnit.embedHtmlPath}`}
                className="w-full h-[76vh] min-h-[640px] max-h-[860px] border-0 block"
                allowFullScreen
              />
            </div>
          ) : (
            <>
              {activeTab === 'sim' && <SimulatorView key={activeUnit.id} unit={activeUnit} />}
              {activeTab === 'theory' && <TheoryView unit={activeUnit} />}
              {activeTab === 'quiz' && (
                <QuizView
                  unitId={activeUnit.id}
                  unitShortTitle={activeUnit.shortTitle}
                  questions={QUIZ_QUESTIONS}
                  answers={quizAnswers}
                  onSelectAnswer={handleSelectAnswer}
                  onResetQuiz={handleResetQuiz}
                />
              )}
            </>
          )}

          {/* Clean Quiet Footer inside scrollable stage */}
          <footer className="border-t border-slate-300 dark:border-slate-700 py-3 mt-1.5">
            <div className="text-center text-xs text-slate-500 dark:text-slate-400">
              ΣΤΑΘΗΣ ΚΩΝΣΤΑΝΤΙΝΟΣ <span aria-hidden="true">·</span> {activeUnit.shortTitle}{' '}
              <span aria-hidden="true">·</span> Πληροφορική Γ&apos; Λυκείου
            </div>
          </footer>
        </main>
      </div>

      {/* Upcoming Module Notice Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
