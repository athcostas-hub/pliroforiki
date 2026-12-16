import React, { useMemo } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { QuizQuestion, UnitId } from '../types/aepp';

interface QuizViewProps {
  unitId: UnitId;
  unitShortTitle: string;
  questions: QuizQuestion[];
  answers: Record<string, number>;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onResetQuiz: (questionIds: string[]) => void;
}

const GREEK_LETTERS = ['Α', 'Β', 'Γ', 'Δ'];

export const QuizView: React.FC<QuizViewProps> = ({
  unitId,
  unitShortTitle,
  questions,
  answers,
  onSelectAnswer,
  onResetQuiz,
}) => {
  const unitQuestions = useMemo(
    () => questions.filter((q) => q.unitId === unitId),
    [questions, unitId]
  );

  const { correctCount, answeredCount } = useMemo(() => {
    let correct = 0;
    let answered = 0;
    unitQuestions.forEach((q) => {
      const a = answers[q.id];
      if (a !== undefined) {
        answered += 1;
        if (a === q.correctIndex) correct += 1;
      }
    });
    return { correctCount: correct, answeredCount: answered };
  }, [unitQuestions, answers]);

  return (
    <div className="min-w-0">
      {/* Sticky Quiz Header Bar above subtle divider */}
      <div className="sticky top-[var(--controls-sticky-top,104px)] z-10 bg-slate-50 dark:bg-slate-950">
        <div className="rounded-t-xl border-x border-t border-slate-300 dark:border-slate-700 border-b border-b-slate-200 dark:border-b-slate-700/70 bg-white dark:bg-slate-900 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 min-w-0">
            Τεστ Αυτοαξιολόγησης — {unitShortTitle}
          </h2>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onResetQuiz(unitQuestions.map((q) => q.id))}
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
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Απάντησε στις {unitQuestions.length} ερωτήσεις Πανελλαδικών και έλεγξε την αιτιολόγηση.
        </p>

        <div className="space-y-1.5">
        {unitQuestions.map((item, idx) => {
          const userAns = answers[item.id];
          const isAnswered = userAns !== undefined;
          const isCorrect = userAns === item.correctIndex;

          return (
            <article
              key={item.id}
              className="min-w-0 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-950/50 p-4 space-y-3"
            >
              <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 break-words">
                {idx + 1}. {item.question.replace(/^\d+\.\s*/, '')}
              </h3>

              {item.code && (
                <pre className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 font-mono text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 whitespace-pre-wrap break-words leading-relaxed">
                  {item.code}
                </pre>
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
