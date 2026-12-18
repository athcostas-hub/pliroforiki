import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { QuizQuestion, UnitId } from '../types/aepp';
import { tokenizeGlossaLine } from './GlossaCodeViewer';

interface QuizViewProps {
  unitId: UnitId;
  unitShortTitle: string;
  questions: QuizQuestion[];
  answers: Record<string, number>;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onResetQuiz: (questionIds: string[]) => void;
}

type LevelFilter = 'all' | 'basic' | 'advanced';
type StatusFilter = 'all' | 'unanswered' | 'wrong';

const GREEK_LETTERS = ['Α', 'Β', 'Γ', 'Δ'];

export const QuizView: React.FC<QuizViewProps> = ({
  unitId,
  unitShortTitle,
  questions,
  answers,
  onSelectAnswer,
  onResetQuiz,
}) => {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [retryFocusIds, setRetryFocusIds] = useState<string[] | null>(null);

  useEffect(() => {
    setLevelFilter('all');
    setStatusFilter('all');
    setRetryFocusIds(null);
  }, [unitId]);

  const unitQuestions = useMemo(
    () => questions.filter((q) => q.unitId === unitId),
    [questions, unitId]
  );

  const { correctCount, answeredCount, wrongIds, basicCount, advancedCount, unansweredCount } =
    useMemo(() => {
      let correct = 0;
      let answered = 0;
      let basic = 0;
      let advanced = 0;
      const wrong: string[] = [];

      unitQuestions.forEach((q) => {
        if (q.level === 'basic') basic += 1;
        else if (q.level === 'advanced') advanced += 1;

        const a = answers[q.id];
        if (a !== undefined) {
          answered += 1;
          if (a === q.correctIndex) correct += 1;
          else wrong.push(q.id);
        }
      });

      return {
        correctCount: correct,
        answeredCount: answered,
        wrongIds: wrong,
        basicCount: basic,
        advancedCount: advanced,
        unansweredCount: unitQuestions.length - answered,
      };
    }, [unitQuestions, answers]);

  const questionIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    unitQuestions.forEach((q, i) => map.set(q.id, i + 1));
    return map;
  }, [unitQuestions]);

  const visibleQuestions = useMemo(() => {
    if (retryFocusIds) {
      const retrySet = new Set(retryFocusIds);
      return unitQuestions.filter((q) => retrySet.has(q.id));
    }

    return unitQuestions.filter((q) => {
      if (levelFilter !== 'all' && q.level !== levelFilter) return false;
      const ans = answers[q.id];
      if (statusFilter === 'unanswered' && ans !== undefined) return false;
      if (statusFilter === 'wrong' && (ans === undefined || ans === q.correctIndex)) return false;
      return true;
    });
  }, [unitQuestions, retryFocusIds, levelFilter, statusFilter, answers]);

  const handleRetryWrong = () => {
    if (wrongIds.length === 0) return;
    const idsToRetry = [...wrongIds];
    onResetQuiz(idsToRetry);
    setRetryFocusIds(idsToRetry);
    setLevelFilter('all');
    setStatusFilter('all');
  };

  const handleFullReset = () => {
    setRetryFocusIds(null);
    setLevelFilter('all');
    setStatusFilter('all');
    onResetQuiz(unitQuestions.map((q) => q.id));
  };

  return (
    <div className="min-w-0">
      {/* Sticky Quiz Header Bar above subtle divider */}
      <div className="sticky top-[var(--controls-sticky-top,104px)] z-10 bg-slate-50 dark:bg-slate-950">
        <div className="rounded-t-xl border-x border-t border-slate-300 dark:border-slate-700 border-b border-b-slate-200 dark:border-b-slate-700/70 bg-white dark:bg-slate-900 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 min-w-0">
            Τεστ Αυτοαξιολόγησης — {unitShortTitle}
          </h2>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
            {wrongIds.length > 0 && (
              <button
                type="button"
                onClick={handleRetryWrong}
                className="min-h-[32px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border border-rose-300 dark:border-rose-700/80 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 hover:bg-rose-100 dark:hover:bg-rose-950 whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Μόνο τα λάθη ({wrongIds.length})
              </button>
            )}

            <button
              type="button"
              onClick={handleFullReset}
              className="min-h-[32px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/85 text-slate-700 dark:text-slate-200 hover:border-sky-400/70 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Επανάληψη Τεστ
            </button>

            <div className="text-sm font-mono font-semibold text-sky-700 dark:text-sky-300 tabular-nums whitespace-nowrap">
              Βαθμολογία: {correctCount} / {unitQuestions.length}
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable Quiz Subtitle & Questions Body */}
      <div className="rounded-b-xl border-x border-b border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 sm:px-5 pt-3 pb-4 sm:pb-5 space-y-3.5 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Απάντησε στις {unitQuestions.length} ερωτήσεις Πανελλαδικών και έλεγξε την αιτιολόγηση.
          </p>

          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>
              Απαντήθηκαν {answeredCount} / {unitQuestions.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>Σωστές {correctCount}</span>
            {wrongIds.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span>Λάθη {wrongIds.length}</span>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-slate-200 dark:border-slate-700/70">
          {retryFocusIds ? (
            <div className="flex flex-wrap items-center justify-between gap-3 w-full py-1">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
                Επανάληψη μόνο στις {retryFocusIds.length} ερωτήσεις που είχαν απαντηθεί λανθασμένα
              </span>
              <button
                type="button"
                onClick={() => setRetryFocusIds(null)}
                className="px-3 py-1 rounded-md text-xs font-medium border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-400/70 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                Εμφάνιση όλων ({unitQuestions.length})
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80">
                <button
                  type="button"
                  onClick={() => setLevelFilter('all')}
                  className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
                    levelFilter === 'all'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  Όλες ({unitQuestions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setLevelFilter('basic')}
                  className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
                    levelFilter === 'basic'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  Βασικές ({basicCount})
                </button>
                <button
                  type="button"
                  onClick={() => setLevelFilter('advanced')}
                  className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
                    levelFilter === 'advanced'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  Προχωρημένες ({advancedCount})
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80">
                <button
                  type="button"
                  onClick={() => setStatusFilter('all')}
                  className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    statusFilter === 'all'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  Όλες
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter('unanswered')}
                  className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
                    statusFilter === 'unanswered'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  Αναπάντητες ({unansweredCount})
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter('wrong')}
                  className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
                    statusFilter === 'wrong'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  Λάθη ({wrongIds.length})
                </button>
              </div>
            </>
          )}
        </div>

        {visibleQuestions.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/60 dark:bg-slate-950/40 p-6 text-center space-y-2.5">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {statusFilter === 'wrong'
                ? 'Δεν υπάρχουν λανθασμένες απαντήσεις με αυτά τα κριτήρια.'
                : statusFilter === 'unanswered'
                  ? 'Έχεις απαντήσει σε όλες τις ερωτήσεις αυτής της κατηγορίας.'
                  : 'Δεν βρέθηκαν ερωτήσεις για το επιλεγμένο φίλτρο.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setLevelFilter('all');
                setStatusFilter('all');
                setRetryFocusIds(null);
              }}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-sky-400/70 cursor-pointer transition-colors"
            >
              Εμφάνιση όλων
            </button>
          </div>
        ) : (
          <div className="space-y-1.5">
            {visibleQuestions.map((item, idx) => {
              const userAns = answers[item.id];
              const isAnswered = userAns !== undefined;
              const isCorrect = userAns === item.correctIndex;
              const displayNumber = questionIndexMap.get(item.id) ?? idx + 1;

              return (
                <article
                  key={item.id}
                  className="min-w-0 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-950/50 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 break-words min-w-0">
                      {displayNumber}. {item.question.replace(/^\d+\.\s*/, '')}
                    </h3>
                    {item.level && (
                      <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                        {item.level === 'basic' ? 'Βασική' : 'Προχωρημένη'}
                      </span>
                    )}
                  </div>

                  {item.code && (
                    <div className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 p-2.5 sm:p-3 font-mono text-xs sm:text-[13px] leading-[1.55] overflow-x-auto">
                      <div className="space-y-0.5 min-w-max">
                        {item.code.split('\n').map((line, lineIdx) => (
                          <div
                            key={lineIdx}
                            className="flex items-baseline gap-2.5 text-slate-800 dark:text-slate-200 whitespace-pre"
                          >
                            <span className="w-[1.5em] shrink-0 text-right text-[0.8em] text-slate-400 dark:text-slate-500 select-none tabular-nums">
                              {String(lineIdx + 1).padStart(2, '0')}
                            </span>
                            <span>{tokenizeGlossaLine(line)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {item.options.map((opt, oIdx) => {
                      let btnCls =
                        'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-sky-500';
                      if (isAnswered) {
                        if (oIdx === item.correctIndex) {
                          btnCls =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                        } else if (oIdx === userAns) {
                          btnCls =
                            'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                        } else {
                          btnCls =
                            'border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-900/50 text-slate-400 dark:text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => onSelectAnswer(item.id, oIdx)}
                          className={`min-w-0 min-h-[44px] text-left px-3.5 py-2.5 rounded-lg border text-sm whitespace-pre-line break-words transition-colors cursor-pointer disabled:cursor-default ${btnCls}`}
                        >
                          <span className="font-mono font-semibold mr-1.5">
                            {GREEK_LETTERS[oIdx] ?? oIdx + 1}.
                          </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`flex items-start gap-2 pt-1 text-sm ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      )}
                      <p className="min-w-0 text-slate-700 dark:text-slate-300 break-words">
                        <span className="font-semibold mr-1">
                          {isCorrect ? 'Σωστό:' : 'Λάθος:'}
                        </span>
                        {item.feedback}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {answeredCount === unitQuestions.length && unitQuestions.length > 0 && (
          <div className="pt-3 border-t border-slate-200 dark:border-slate-700/70 text-sm font-semibold text-emerald-700 dark:text-emerald-300 tabular-nums">
            {correctCount / unitQuestions.length >= 0.8
              ? `Άριστη επίδοση (${correctCount}/${unitQuestions.length})! Κατέχεις πλήρως την ενότητα.`
              : `Ολοκλήρωσες το τεστ (${correctCount}/${unitQuestions.length}). Διάβασε τις επεξηγήσεις και ξαναπροσπάθησε!`}
          </div>
        )}
      </div>
    </div>
  );
};
