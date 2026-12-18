import React from 'react';
import type { StepStateKind } from '../types/aepp';

const KEYWORDS = new Set([
  'ΠΡΟΓΡΑΜΜΑ',
  'ΣΤΑΘΕΡΕΣ',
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

const BUILTIN_FUNCTIONS = new Set([
  'Τ_Ρ',
  'Α_Μ',
  'Α_Τ',
  'ΗΜ',
  'ΣΥΝ',
  'ΕΦ',
  'ΛΟΓ',
  'Ε',
]);

export function tokenizeGlossaLine(line: string): React.ReactNode[] {
  const tokenRegex =
    /('[^']*'|!.*$|<-|←|<=|>=|<>|(?<![\p{L}\p{N}_])[Α-ΩA-ZΆΈΉΊΌΎΏ_]+(?![\p{L}\p{N}_])|(?<![\p{L}\p{N}_])\d+(?:\.\d+)?(?![\p{L}\p{N}_]))/gu;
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
    } else if (token.startsWith('!')) {
      parts.push(
        <span
          key={match.index}
          className="text-slate-500 dark:text-slate-400 italic font-normal"
        >
          {token}
        </span>
      );
    } else if (KEYWORDS.has(token)) {
      parts.push(
        <span key={match.index} className="text-sky-700 dark:text-sky-300 font-semibold">
          {token}
        </span>
      );
    } else if (
      BUILTIN_FUNCTIONS.has(token) &&
      line.slice(tokenRegex.lastIndex).trimStart().startsWith('(')
    ) {
      parts.push(
        <span key={match.index} className="text-violet-700 dark:text-violet-300 font-semibold">
          {token}
        </span>
      );
    } else if (/^\d/.test(token)) {
      parts.push(
        <span key={match.index} className="text-amber-700 dark:text-amber-300">
          {token}
        </span>
      );
    } else if (token === '<-' || token === '←') {
      parts.push(
        <span key={match.index} className="text-slate-500 dark:text-slate-400 font-semibold">
          ←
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
  maxFontPx?: number;
}

const FONT_STEPS = [
  { px: 22, cls: 'text-[22px]' },
  { px: 21.5, cls: 'text-[21.5px]' },
  { px: 21, cls: 'text-[21px]' },
  { px: 20.5, cls: 'text-[20.5px]' },
  { px: 20, cls: 'text-[20px]' },
  { px: 19.5, cls: 'text-[19.5px]' },
  { px: 19, cls: 'text-[19px]' },
  { px: 18.5, cls: 'text-[18.5px]' },
  { px: 18, cls: 'text-[18px]' },
  { px: 17.5, cls: 'text-[17.5px]' },
  { px: 17, cls: 'text-[17px]' },
  { px: 16.5, cls: 'text-[16.5px]' },
  { px: 16, cls: 'text-[16px]' },
  { px: 15.5, cls: 'text-[15.5px]' },
  { px: 15, cls: 'text-[15px]' },
  { px: 14.5, cls: 'text-[14.5px]' },
  { px: 14, cls: 'text-[14px]' },
  { px: 13.5, cls: 'text-[13.5px]' },
  { px: 13, cls: 'text-[13px]' },
  { px: 12.5, cls: 'text-[12.5px]' },
  { px: 12, cls: 'text-[12px]' },
  { px: 11.5, cls: 'text-[11.5px]' },
  { px: 11, cls: 'text-[11px]' },
  { px: 10.5, cls: 'text-[10.5px]' },
  { px: 10, cls: 'text-[10px]' },
] as const;

function getMinFontIndex(maxFontPx: number): number {
  const idx = FONT_STEPS.findIndex((step) => step.px <= maxFontPx);
  return idx === -1 ? FONT_STEPS.length - 1 : idx;
}

function estimateFontIndex(maxLen: number, availWidth: number, maxFontPx: number): number {
  const minIdx = getMinFontIndex(maxFontPx);
  if (availWidth <= 0) return Math.max(minIdx, 6);
  for (let i = minIdx; i < FONT_STEPS.length; i++) {
    const px = FONT_STEPS[i].px;
    // Slightly optimistic initial estimate; exact DOM text measurement below steps down synchronously before paint
    const estWidth = maxLen * px * 0.58 + 50;
    if (estWidth <= availWidth) return i;
  }
  return FONT_STEPS.length - 1;
}

export const GlossaCodeViewer: React.FC<GlossaCodeViewerProps> = ({
  lines,
  activeLineIndex = -1,
  stateKind = 'neutral',
  maxFontPx = 22,
}) => {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const innerRef = React.useRef<HTMLDivElement | null>(null);

  const maxLen = lines.reduce((max, l) => Math.max(max, l.length), 0);
  const linesKey = lines.join('\n');

  const [containerWidth, setContainerWidth] = React.useState<number>(0);
  const [fontIdx, setFontIdx] = React.useState<number>(() => getMinFontIndex(maxFontPx));
  const [fontReadyTick, setFontReadyTick] = React.useState<number>(0);

  React.useEffect(() => {
    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) setFontReadyTick((t) => t + 1);
      });
    }
    return () => {
      cancelled = true;
    };
  }, []);

  React.useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const style = window.getComputedStyle(el);
      const padX =
        (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
      const nextW = Math.max(0, Math.floor(el.clientWidth - padX));
      setContainerWidth((prev) => (prev === nextW ? prev : nextW));
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Re-estimate ideal largest font whenever program, panel width, or webfont readiness changes
  React.useLayoutEffect(() => {
    if (containerWidth <= 0) return;
    setFontIdx(estimateFontIndex(maxLen, containerWidth, maxFontPx));
  }, [linesKey, maxLen, containerWidth, fontReadyTick, maxFontPx]);

  // Measure actual rendered code text right edge (independent of min-w-full row stretch)
  // and step down synchronously before paint so there is a small clean gap to the frame without wrapping.
  React.useLayoutEffect(() => {
    const inner = innerRef.current;
    if (!inner || containerWidth <= 0) return;

    const innerLeft = inner.getBoundingClientRect().left;
    const textEls = inner.querySelectorAll<HTMLElement>('[data-code-text]');
    let maxUsedWidth = 0;
    textEls.forEach((el) => {
      const used = el.getBoundingClientRect().right - innerLeft + 10;
      if (used > maxUsedWidth) maxUsedWidth = used;
    });

    const safeWidth = Math.max(0, containerWidth - 8);
    if (maxUsedWidth > safeWidth && fontIdx < FONT_STEPS.length - 1) {
      const ratio = Math.max(0.5, safeWidth / maxUsedWidth);
      const targetPx = FONT_STEPS[fontIdx].px * ratio;
      let nextIdx = fontIdx + 1;
      while (nextIdx < FONT_STEPS.length - 1 && FONT_STEPS[nextIdx].px > targetPx) {
        nextIdx++;
      }
      setFontIdx(nextIdx);
    }
  }, [fontIdx, linesKey, containerWidth, fontReadyTick]);

  const fontSizeClass = FONT_STEPS[fontIdx].cls;

  return (
    <div
      ref={containerRef}
      className={`rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 p-2.5 sm:p-3 font-mono ${fontSizeClass} leading-[1.5] overflow-x-hidden`}
    >
      <div ref={innerRef} className="min-w-full w-max space-y-0.5">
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
                <div className="my-1.5 pt-1.5 border-t border-dashed border-slate-300 dark:border-slate-700 px-2.5 text-xs font-sans font-semibold text-slate-400 dark:text-slate-500 select-none whitespace-nowrap">
                  Υποπρόγραμμα
                </div>
              )}
              <div
                className={`flex items-baseline gap-2.5 px-2.5 py-0.5 rounded-lg transition-colors duration-150 whitespace-nowrap ${rowStyle}`}
              >
                <span className="w-[1.6em] shrink-0 text-right text-[0.74em] text-slate-400 dark:text-slate-500 select-none tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span data-code-text="" className="whitespace-pre">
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
