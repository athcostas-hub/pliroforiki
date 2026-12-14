import React from 'react';
import type { StepStateKind } from '../types/aepp';

const KEYWORDS = new Set([
  'ΠΡΟΓΡΑΜΜΑ',
  'ΜΕΤΑΒΛΗΤΕΣ',
  'ΠΡΑΓΜΑΤΙΚΕΣ',
  'ΑΚΕΡΑΙΕΣ',
  'ΧΑΡΑΚΤΗΡΕΣ',
  'ΛΟΓΙΚΕΣ',
  'ΑΡΧΗ',
  'ΔΙΑΒΑΣΕ',
  'ΓΡΑΨΕ',
  'ΑΝ',
  'ΤΟΤΕ',
  'ΑΛΛΙΩΣ_ΑΝ',
  'ΑΛΛΙΩΣ',
  'ΤΕΛΟΣ_ΑΝ',
  'ΕΠΙΛΕΞΕ',
  'ΠΕΡΙΠΤΩΣΗ',
  'ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ',
  'ΓΙΑ',
  'ΑΠΟ',
  'ΜΕΧΡΙ',
  'ΜΕ_ΒΗΜΑ',
  'ΟΣΟ',
  'ΕΠΑΝΑΛΑΒΕ',
  'ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
  'ΜΕΧΡΙΣ_ΟΤΟΥ',
  'ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
  'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
  'ΣΥΝΑΡΤΗΣΗ',
  'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
  'ΔΙΑΔΙΚΑΣΙΑ',
  'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
  'ΚΑΛΕΣΕ',
  'ΑΚΕΡΑΙΑ',
  'ΠΡΑΓΜΑΤΙΚΗ',
  'ΧΑΡΑΚΤΗΡΑΣ',
  'ΛΟΓΙΚΗ',
  'MOD',
  'DIV',
  'ΚΑΙ',
  'Ή',
  'Η',
  'ΟΧΙ',
  'ΑΛΗΘΗΣ',
  'ΨΕΥΔΗΣ',
]);

function tokenizeGlossaLine(line: string): React.ReactNode[] {
  const tokenRegex =
    /('[^']*'|<-|<=|>=|<>|(?<![\p{L}\p{N}_])[Α-ΩA-ZΆΈΉΊΌΎΏ_]+(?![\p{L}\p{N}_])|(?<![\p{L}\p{N}_])\d+(?:\.\d+)?(?![\p{L}\p{N}_]))/gu;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("'")) {
      parts.push(
        <span key={match.index} className="text-emerald-700 dark:text-emerald-300">
          {token}
        </span>
      );
    } else if (KEYWORDS.has(token)) {
      parts.push(
        <span key={match.index} className="text-sky-700 dark:text-sky-300 font-semibold">
          {token}
        </span>
      );
    } else if (/^\d/.test(token)) {
      parts.push(
        <span key={match.index} className="text-amber-700 dark:text-amber-300">
          {token}
        </span>
      );
    } else if (token === '<-') {
      parts.push(
        <span key={match.index} className="glossa-arrow text-slate-500 dark:text-slate-400 font-semibold">
          {token}
        </span>
      );
    } else {
      parts.push(token);
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }
  return parts;
}

interface GlossaCodeViewerProps {
  lines: string[];
  activeLineIndex?: number;
  stateKind?: StepStateKind;
}

export const GlossaCodeViewer: React.FC<GlossaCodeViewerProps> = ({
  lines,
  activeLineIndex = -1,
  stateKind = 'neutral',
}) => {
  const maxLen = lines.reduce((max, l) => Math.max(max, l.length), 0);
  const showLineNumbers = maxLen <= 58;

  const fontSizeClass =
    maxLen > 64
      ? 'text-[11px] sm:text-[11.5px] lg:text-[12px]'
      : maxLen > 48
        ? 'text-[11.5px] sm:text-xs lg:text-[12.5px]'
        : maxLen > 38
          ? 'text-[12.5px] sm:text-[13px] lg:text-[13.5px]'
          : 'text-[13.5px] sm:text-sm lg:text-[14.5px]';

  return (
    <div
      className={`rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 p-2.5 font-mono ${fontSizeClass} leading-relaxed overflow-x-hidden`}
    >
      <div className="w-full min-w-0 space-y-0.5">
        {lines.map((line, idx) => {
          const trimmed = line.trim();
          const isSubprogramHeader =
            idx > 0 &&
            (trimmed.startsWith('ΣΥΝΑΡΤΗΣΗ ') || trimmed.startsWith('ΔΙΑΔΙΚΑΣΙΑ '));

          if (trimmed === '') {
            return <div key={idx} className="h-1.5" aria-hidden="true" />;
          }

          const isActive = idx === activeLineIndex;
          let rowStyle = 'border border-transparent text-slate-800 dark:text-slate-200';
          if (isActive && stateKind === 'true') {
            rowStyle =
              'bg-emerald-500/12 border border-emerald-500/35 text-slate-950 dark:text-white font-medium';
          } else if (isActive && stateKind === 'false') {
            rowStyle =
              'bg-rose-500/12 border border-rose-500/35 text-slate-950 dark:text-white font-medium';
          } else if (isActive) {
            rowStyle =
              'bg-sky-500/12 border border-sky-500/35 text-slate-950 dark:text-white font-medium';
          }

          return (
            <React.Fragment key={idx}>
              {isSubprogramHeader && (
                <div className="my-1.5 pt-1.5 border-t border-dashed border-slate-300 dark:border-slate-700 px-2 text-[10.5px] font-sans font-semibold text-slate-400 dark:text-slate-500 select-none">
                  Υποπρόγραμμα
                </div>
              )}
              <div
                className={`flex items-start gap-2 px-2 py-0.5 rounded-lg transition-colors duration-150 min-w-0 ${rowStyle}`}
              >
                {showLineNumbers && (
                  <span className="w-5 shrink-0 text-right text-[11px] text-slate-400 dark:text-slate-500 select-none tabular-nums pt-[2px]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                )}
                <span className="whitespace-pre-wrap break-words min-w-0 flex-1">
                  {tokenizeGlossaLine(line)}
                </span>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
