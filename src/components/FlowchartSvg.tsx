import React, { useLayoutEffect, useRef } from 'react';
import type { BoxShape, FlowchartLabels, SimStep } from '../types/aepp';

interface FlowchartSvgProps {
  labels: FlowchartLabels;
  step: SimStep;
  animateToken: boolean;
  isPlaying: boolean;
  playbackSpeed?: number;
}

const SUB_RECT_H = 30;
const SUB_RECT_GAP = 14;

function formatFlowLabel(text: string): string {
  return text.replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/<-/g, '←');
}

/**
 * Splits a rect label containing multiple assignment statements separated by
 * top-level commas or newlines into individual statements so each assignment
 * renders inside its own separate rectangle.
 */
function splitAssignmentItems(rawLabel: string, shape: BoxShape): string[] {
  if (shape !== 'rect' || !rawLabel) return [rawLabel];
  if (!/(<-|←|\+=|-=)/.test(rawLabel)) return [rawLabel];

  const parts: string[] = [];
  let current = '';
  let parenDepth = 0;
  let inQuote = false;

  for (let i = 0; i < rawLabel.length; i++) {
    const ch = rawLabel[i];
    if (ch === "'" || ch === '"') {
      inQuote = !inQuote;
      current += ch;
    } else if (!inQuote && ch === '(') {
      parenDepth++;
      current += ch;
    } else if (!inQuote && ch === ')') {
      parenDepth = Math.max(0, parenDepth - 1);
      current += ch;
    } else if (!inQuote && parenDepth === 0 && (ch === ',' || ch === '\n')) {
      const trimmed = current.trim();
      if (trimmed) parts.push(trimmed);
      current = '';
    } else {
      current += ch;
    }
  }
  const last = current.trim();
  if (last) parts.push(last);

  return parts.length >= 2 ? parts : [rawLabel];
}

function getStackedHeight(itemCount: number, baseH: number): number {
  if (itemCount <= 1) return baseH;
  return itemCount * SUB_RECT_H + (itemCount - 1) * SUB_RECT_GAP;
}

function getStackExtra(itemCount: number, baseH: number): number {
  return Math.max(0, getStackedHeight(itemCount, baseH) - baseH);
}

interface VerticalSlot {
  top: number;
  bot: number;
  extra: number;
}

function createYMapper(slots: VerticalSlot[]) {
  const totalExtra = slots.reduce((sum, s) => sum + s.extra, 0);
  const mapY = (y: number): number => {
    let offset = 0;
    for (const s of slots) {
      if (y >= s.bot) {
        offset += s.extra;
      } else if (y > s.top) {
        const ratio = (y - s.top) / (s.bot - s.top);
        return y + offset + ratio * s.extra;
      }
    }
    return y + offset;
  };
  return { mapY, totalExtra };
}

function getBoxTextSizeClass(text: string, maxW: number): string {
  const len = text.length;
  if (maxW <= 165) {
    if (len > 20) return 'text-[10.5px]';
    if (len > 15) return 'text-[11.5px]';
    return 'text-[12.5px]';
  }
  if (len > 25) return 'text-[11px]';
  if (len > 19) return 'text-[12px]';
  return 'text-[13.5px]';
}

function getNodeClasses(
  nodeId: string,
  activeNodeId: string,
  stateKind: SimStep['stateKind']
) {
  const isActive = nodeId !== '' && nodeId === activeNodeId;
  if (!isActive) {
    return 'fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600 stroke-[2.2] transition-colors duration-200';
  }
  if (stateKind === 'true') {
    return 'fill-emerald-50 dark:fill-emerald-950/60 stroke-emerald-600 dark:stroke-emerald-400 stroke-[3.2] transition-colors duration-200';
  }
  if (stateKind === 'false') {
    return 'fill-rose-50 dark:fill-rose-950/60 stroke-rose-600 dark:stroke-rose-400 stroke-[3.2] transition-colors duration-200';
  }
  return 'fill-sky-50 dark:fill-sky-950/60 stroke-sky-600 dark:stroke-sky-400 stroke-[3.2] transition-colors duration-200';
}

function renderActionBox(
  id: string,
  cx: number,
  cy: number,
  w: number,
  h: number,
  shape: BoxShape,
  label: string,
  cls: string,
  options?: { dashed?: boolean }
) {
  const halfW = w / 2;

  if (shape === 'parallelogram') {
    const halfH = h / 2;
    const skew = 12;
    const formatted = formatFlowLabel(label);
    return (
      <g>
        <polygon
          id={id}
          points={`${cx - halfW + skew},${cy - halfH} ${cx + halfW + skew},${cy - halfH} ${cx + halfW - skew},${cy + halfH} ${cx - halfW - skew},${cy + halfH}`}
          className={cls}
        />
        <text
          x={cx}
          y={cy}
          className={`fill-slate-900 dark:fill-slate-100 font-semibold ${getBoxTextSizeClass(formatted, w - 16)}`}
          textAnchor="middle"
          dominantBaseline="middle"
        >
          {formatted}
        </text>
      </g>
    );
  }

  const items = splitAssignmentItems(label, shape);
  const dashAttr = options?.dashed ? '6 3' : undefined;

  if (items.length <= 1) {
    const halfH = h / 2;
    const formatted = formatFlowLabel(items[0] ?? '');
    return (
      <g>
        <rect
          id={id}
          x={cx - halfW}
          y={cy - halfH}
          width={w}
          height={h}
          strokeDasharray={dashAttr}
          className={cls}
        />
        <text
          x={cx}
          y={cy}
          className={`fill-slate-900 dark:fill-slate-100 font-semibold ${getBoxTextSizeClass(formatted, w)}`}
          textAnchor="middle"
          dominantBaseline="middle"
        >
          {formatted}
        </text>
      </g>
    );
  }

  const totalH = getStackedHeight(items.length, h);
  const startY = cy - totalH / 2;

  return (
    <g id={id}>
      {items.map((item, idx) => {
        const rectY = startY + idx * (SUB_RECT_H + SUB_RECT_GAP);
        const rectCy = rectY + SUB_RECT_H / 2;
        const formatted = formatFlowLabel(item);
        return (
          <React.Fragment key={idx}>
            <rect
              x={cx - halfW}
              y={rectY}
              width={w}
              height={SUB_RECT_H}
              strokeDasharray={dashAttr}
              className={cls}
            />
            <text
              x={cx}
              y={rectCy}
              className={`fill-slate-900 dark:fill-slate-100 font-semibold ${getBoxTextSizeClass(formatted, w)}`}
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {formatted}
            </text>
            {idx < items.length - 1 && (
              <line
                x1={cx}
                y1={rectY + SUB_RECT_H}
                x2={cx}
                y2={rectY + SUB_RECT_H + SUB_RECT_GAP - 2}
                className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]"
                markerEnd="url(#aepp-arrow)"
              />
            )}
          </React.Fragment>
        );
      })}
    </g>
  );
}

function renderDiamondLabel(cx: number, cy: number, rawText: string) {
  const lines = formatFlowLabel(rawText).split('\n');
  const maxLineLen = Math.max(...lines.map((l) => l.length));
  if (lines.length === 1) {
    const sizeCls =
      maxLineLen > 14
        ? 'text-[10.5px]'
        : maxLineLen > 10
          ? 'text-[12px]'
          : 'text-[13.5px]';
    return (
      <text
        x={cx}
        y={cy}
        textAnchor="middle"
        dominantBaseline="middle"
        className={`fill-slate-900 dark:fill-slate-100 font-semibold ${sizeCls}`}
      >
        {lines[0]}
      </text>
    );
  }
  const lineGap = lines.length >= 3 ? 12 : 13.5;
  const startY = cy - ((lines.length - 1) * lineGap) / 2;
  const sizeCls =
    lines.length >= 3
      ? 'text-[9px]'
      : maxLineLen > 13
        ? 'text-[9.5px]'
        : 'text-[11px]';
  return (
    <text
      x={cx}
      textAnchor="middle"
      dominantBaseline="middle"
      className={`fill-slate-900 dark:fill-slate-100 font-semibold ${sizeCls}`}
    >
      {lines.map((line, i) => (
        <tspan key={i} x={cx} y={startY + i * lineGap}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

export const FlowchartSvg: React.FC<FlowchartSvgProps> = ({
  labels,
  step,
  animateToken,
  isPlaying,
  playbackSpeed = 1,
}) => {
  const tokenRef = useRef<SVGCircleElement | null>(null);
  const haloRef = useRef<SVGCircleElement | null>(null);
  const trailRef = useRef<SVGPolylineElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const tokenFill =
    step.stateKind === 'true' ? '#10b981' : step.stateKind === 'false' ? '#f43f5e' : '#0284c7';

  // Compute dynamic vertical slot expansions for loop flowcharts so stacked
  // assignment rectangles push subsequent geometry AND animated step paths cleanly.
  const isWhileOrFor = labels.kind === 'while-loop' || labels.kind === 'for-loop';
  const isRepeat = labels.kind === 'repeat-loop';
  const isGuardedRepeat = labels.kind === 'guarded-repeat-loop';

  const forIfHasProc1 = labels.kind === 'for-if-loop' && Boolean(labels.proc1);
  const forIfHasProc2 = labels.kind === 'for-if-loop' && Boolean(labels.proc2);
  const forIfHasInput = Boolean(labels.input && labels.input.trim());
  const forIfHasOut = Boolean(labels.out && labels.out.trim());
  const forMultiOff = labels.kind === 'for-multi-if-loop' && labels.proc1 ? 52 : 0;
  const forIfPostInOff = labels.kind === 'for-if-post-if-loop' && !labels.cond3 && forIfHasInput ? 44 : 0;

  const prepItems = splitAssignmentItems(labels.prepBox ?? '', labels.prepShape ?? 'rect');
  const bodyItems = splitAssignmentItems(labels.bodyBox ?? '', labels.bodyShape ?? 'rect');
  const stepItems = splitAssignmentItems(labels.stepBox ?? '', labels.stepShape ?? 'rect');
  const trueItems = splitAssignmentItems(labels.trueBox ?? '', labels.trueShape ?? 'rect');
  const c2Items = splitAssignmentItems(labels.c2Box ?? '', labels.c2Shape ?? 'rect');

  const loopSlots: VerticalSlot[] = isWhileOrFor
    ? [
        { top: 114, bot: 154, extra: getStackExtra(prepItems.length, 40) },
        { top: 277, bot: 319, extra: getStackExtra(bodyItems.length, 42) },
        { top: 337, bot: 379, extra: getStackExtra(stepItems.length, 42) },
      ]
    : isRepeat
      ? [
          { top: 114, bot: 154, extra: getStackExtra(prepItems.length, 40) },
          { top: 193, bot: 235, extra: getStackExtra(bodyItems.length, 42) },
          { top: 253, bot: 295, extra: getStackExtra(stepItems.length, 42) },
        ]
      : isGuardedRepeat
        ? [
            { top: 110, bot: 150, extra: getStackExtra(prepItems.length, 40) },
            { top: 282, bot: 322, extra: getStackExtra(bodyItems.length, 40) },
            { top: 340, bot: 380, extra: getStackExtra(stepItems.length, 40) },
          ]
        : labels.kind === 'for-if-loop' && !forIfHasProc1 && forIfHasOut
          ? [
              { top: 58 + (forIfHasInput ? 50 : 0), bot: 94 + (forIfHasInput ? 50 : 0), extra: getStackExtra(prepItems.length, 36) },
              { top: 283 + (forIfHasInput ? 50 : 0), bot: 321 + (forIfHasInput ? 50 : 0), extra: getStackExtra(trueItems.length, 38) },
            ]
          : labels.kind === 'for-if-loop' && forIfHasProc1 && !forIfHasProc2
            ? [
                { top: 57, bot: 91, extra: getStackExtra(prepItems.length, 34) },
                { top: 330, bot: 366, extra: getStackExtra(trueItems.length, 36) },
              ]
            : labels.kind === 'for-multi-if-loop'
              ? [
                  { top: 53, bot: 87, extra: getStackExtra(prepItems.length, 34) },
                  { top: 250 + forMultiOff, bot: 280 + forMultiOff, extra: trueItems.length > 1 ? 44 : 0 },
                  { top: 344 + forMultiOff, bot: 374 + forMultiOff, extra: c2Items.length > 1 ? 44 : 0 },
                ]
              : labels.kind === 'for-double-if-loop'
                ? [{ top: 53, bot: 87, extra: getStackExtra(prepItems.length, 34) }]
                : labels.kind === 'for-if-post-if-loop' && !labels.cond3
                  ? [
                      { top: 47 + forIfPostInOff, bot: 81 + forIfPostInOff, extra: getStackExtra(prepItems.length, 34) },
                      { top: 248 + forIfPostInOff, bot: 274 + forIfPostInOff, extra: trueItems.length > 1 ? 36 : 0 },
                    ]
                  : labels.kind === 'for-if-post-if-loop' && Boolean(labels.cond3)
                    ? [
                        { top: 47, bot: 81, extra: getStackExtra(prepItems.length, 34) },
                        { top: 330, bot: 366, extra: getStackExtra(trueItems.length, 36) },
                      ]
                    : labels.kind === 'while-post-if-loop'
                      ? [{ top: 55, bot: 89, extra: getStackExtra(prepItems.length, 34) }]
                      : [];

  const { mapY, totalExtra } = createYMapper(loopSlots);
  const mappedPath: Array<[number, number]> =
    totalExtra > 0 ? step.path.map(([x, y]) => [x, mapY(y)]) : step.path;

  const hasToken = mappedPath.length > 0;

  useLayoutEffect(() => {
    const token = tokenRef.current;
    const halo = haloRef.current;
    const trail = trailRef.current;
    if (!token) return;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const pts = mappedPath;
    if (!pts || pts.length === 0) {
      token.style.opacity = '0';
      if (halo) halo.style.opacity = '0';
      if (trail) trail.style.opacity = '0';
      return;
    }

    const setCirclePos = (x: number, y: number) => {
      const xs = x.toFixed(1);
      const ys = y.toFixed(1);
      token.setAttribute('cx', xs);
      token.setAttribute('cy', ys);
      if (halo) {
        halo.setAttribute('cx', xs);
        halo.setAttribute('cy', ys);
      }
    };

    const setAlpha = (alpha: number) => {
      const a = Math.max(0, Math.min(1, alpha));
      token.style.opacity = a.toFixed(2);
      if (halo) halo.style.opacity = a.toFixed(2);
      if (trail) trail.style.opacity = (0.88 * a).toFixed(2);
    };

    const segLengths: number[] = [];
    let totalLen = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      segLengths.push(len);
      totalLen += len;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (pts.length < 2 || totalLen <= 0 || prefersReduced || (!animateToken && !isPlaying)) {
      const last = pts[pts.length - 1];
      setCirclePos(last[0], last[1]);
      token.style.opacity = '1';
      if (halo) halo.style.opacity = '1';
      if (trail) {
        if (pts.length >= 2 && totalLen > 0) {
          trail.style.opacity = '0.82';
          trail.style.strokeDasharray = `${totalLen}`;
          trail.style.strokeDashoffset = '0';
        } else {
          trail.style.opacity = '0';
        }
      }
      return;
    }

    const setProgress = (easedT: number) => {
      const targetDist = easedT * totalLen;
      let acc = 0;
      for (let i = 0; i < segLengths.length; i++) {
        if (acc + segLengths[i] >= targetDist || i === segLengths.length - 1) {
          const localT = segLengths[i] === 0 ? 1 : (targetDist - acc) / segLengths[i];
          const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * localT;
          const y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * localT;
          setCirclePos(x, y);
          break;
        }
        acc += segLengths[i];
      }
      if (trail) {
        trail.style.strokeDashoffset = (totalLen * (1 - easedT)).toFixed(1);
      }
    };

    if (trail) {
      trail.style.strokeDasharray = `${totalLen}`;
      trail.style.strokeDashoffset = `${totalLen}`;
    }
    setCirclePos(pts[0][0], pts[0][1]);
    setAlpha(1);

    const baseMoveDur = Math.max(850, Math.min(1380, totalLen * 2.9));
    const moveDur = Math.round(baseMoveDur / Math.max(0.25, playbackSpeed));
    const startTime = performance.now();

    const easeSteady = (t: number) => 0.65 * t + 0.35 * (0.5 * (1 - Math.cos(Math.PI * t)));

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(elapsed / moveDur, 1);
      setProgress(easeSteady(rawT));
      setAlpha(1);
      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [step, animateToken, isPlaying, totalExtra, playbackSpeed]);

  const trailPoints =
    mappedPath.length >= 2 ? mappedPath.map((p) => `${p[0]},${p[1]}`).join(' ') : '';

  const renderTrail = () => (
    <polyline
      ref={trailRef}
      points={trailPoints}
      fill="none"
      stroke={tokenFill}
      strokeWidth="4.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );

  const hasProc3 = labels.kind === 'sequence' && Boolean(labels.proc3);
  const switchHas3 = labels.kind === 'switch-fanout' && Boolean(labels.c3Box);
  const hasDoubleInit = labels.kind === 'double-simple-if' && Boolean(labels.proc1 && labels.proc2);

  const viewBox =
    labels.kind === 'sequence'
      ? hasProc3
        ? '80 4 240 445'
        : '80 4 240 377'
      : labels.kind === 'compound-if'
        ? '-2 4 462 438'
        : labels.kind === 'double-simple-if'
          ? hasDoubleInit
            ? '52 4 374 726'
            : '52 4 374 606'
          : labels.kind === 'multi-if'
            ? '40 4 440 528'
            : labels.kind === 'multi-if-3' || labels.kind === 'select-case'
              ? '40 4 440 634'
              : labels.kind === 'nested-if' || labels.kind === 'nested-if-then'
                ? '-2 4 508 512'
                : labels.kind === 'nested-if-both'
                  ? '-8 4 596 520'
                  : labels.kind === 'switch-fanout'
                    ? switchHas3
                      ? '-2 4 504 432'
                      : '16 4 408 432'
                    : labels.kind === 'repeat-loop'
                      ? `46 4 300 ${524 + totalExtra}`
                      : labels.kind === 'guarded-repeat-loop'
                        ? `44 4 342 ${590 + totalExtra}`
                        : labels.kind === 'for-if-loop'
                          ? forIfHasProc1 && forIfHasProc2
                            ? '32 4 416 626'
                            : forIfHasProc1
                              ? `32 4 418 ${604 + totalExtra}`
                              : forIfHasOut
                                ? `32 4 422 ${562 + (forIfHasInput ? 50 : 0) + totalExtra}`
                                : '32 4 422 564'
                          : labels.kind === 'for-multi-if-loop'
                            ? `28 4 432 ${592 + forMultiOff + totalExtra}`
                            : labels.kind === 'for-double-if-loop'
                              ? `28 4 418 ${586 + totalExtra}`
                              : labels.kind === 'for-if-post-if-loop'
                                ? labels.cond3
                                  ? `24 2 446 ${612 + totalExtra}`
                                  : labels.postFalseBox
                                    ? `12 2 436 ${564 + forIfPostInOff + totalExtra}`
                                    : `28 2 420 ${554 + forIfPostInOff + totalExtra}`
                                : labels.kind === 'while-post-if-loop'
                                  ? `32 4 398 ${548 + totalExtra}`
                                  : labels.kind === 'for-repeat-loop'
                                    ? '30 4 386 592'
                                    : labels.kind === 'while-loop' || labels.kind === 'for-loop'
                                      ? `46 4 358 ${524 + totalExtra}`
                                      : '74 4 362 438';

  const ariaLabel =
    labels.kind === 'sequence'
      ? 'Διάγραμμα ροής δομής ακολουθίας'
      : labels.kind === 'compound-if'
        ? 'Διάγραμμα ροής σύνθετης δομής επιλογής'
        : labels.kind === 'double-simple-if'
          ? 'Διάγραμμα ροής δύο απλών δομών επιλογής'
          : labels.kind === 'multi-if' || labels.kind === 'multi-if-3'
            ? 'Διάγραμμα ροής πολλαπλής δομής επιλογής'
            : labels.kind === 'nested-if' ||
                labels.kind === 'nested-if-then' ||
                labels.kind === 'nested-if-both'
              ? 'Διάγραμμα ροής εμφωλευμένης δομής επιλογής'
              : labels.kind === 'select-case' || labels.kind === 'switch-fanout'
                ? 'Διάγραμμα ροής δομής ΕΠΙΛΕΞΕ'
                : labels.kind === 'while-loop'
                  ? 'Διάγραμμα ροής δομής επανάληψης ΟΣΟ'
                  : labels.kind === 'repeat-loop'
                    ? 'Διάγραμμα ροής δομής επανάληψης ΜΕΧΡΙΣ_ΟΤΟΥ'
                    : labels.kind === 'guarded-repeat-loop'
                      ? 'Διάγραμμα ροής δομής ΑΝ με επανάληψη ΜΕΧΡΙΣ_ΟΤΟΥ'
                      : labels.kind === 'for-if-loop'
                        ? 'Διάγραμμα ροής δομής ΓΙΑ με εσωτερική επιλογή ΑΝ'
                        : labels.kind === 'for-multi-if-loop'
                          ? 'Διάγραμμα ροής βρόχου με εσωτερική πολλαπλή επιλογή ΑΝ / ΑΛΛΙΩΣ_ΑΝ'
                          : labels.kind === 'for-double-if-loop'
                            ? 'Διάγραμμα ροής βρόχου ΓΙΑ με δύο εσωτερικές επιλογές ΑΝ'
                            : labels.kind === 'for-if-post-if-loop'
                              ? 'Διάγραμμα ροής βρόχου ΓΙΑ με εσωτερική και τελική επιλογή ΑΝ'
                              : labels.kind === 'while-post-if-loop'
                                ? 'Διάγραμμα ροής βρόχου ΟΣΟ με τελική επιλογή ΑΝ'
                                : labels.kind === 'for-repeat-loop'
                                  ? 'Διάγραμμα ροής δομής ΓΙΑ με εσωτερική επανάληψη ΜΕΧΡΙΣ_ΟΤΟΥ'
                                  : labels.kind === 'for-loop'
                                    ? 'Διάγραμμα ροής δομής επανάληψης ΓΙΑ'
                                    : 'Διάγραμμα ροής απλής δομής επιλογής';

  return (
    <div className="flex-1 flex flex-col gap-1.5 min-w-0">
      <div className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 p-1 sm:p-1.5 flex items-start justify-center min-w-0">
        <svg
          viewBox={viewBox}
          className="w-full max-w-[540px] max-h-[680px] h-auto block"
          role="img"
          aria-label={ariaLabel}
        >
          <defs>
            <marker
              id="aepp-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
            </marker>
          </defs>

          {labels.kind === 'sequence' && (
            <>
              <line x1="200" y1="46" x2="200" y2="66" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="200" y1="116" x2="200" y2="134" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="200" y1="184" x2="200" y2="202" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {hasProc3 ? (
                <>
                  <line x1="200" y1="252" x2="200" y2="270" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                  <line x1="200" y1="320" x2="200" y2="338" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                  <line x1="200" y1="388" x2="200" y2="405" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                </>
              ) : (
                <>
                  <line x1="200" y1="252" x2="200" y2="270" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                  <line x1="200" y1="320" x2="200" y2="337" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                </>
              )}

              {renderTrail()}

              <rect id="node-start" x="128" y="8" width="144" height="38" rx="19" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="200" y="27" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΑΡΧΗ
              </text>

              {renderActionBox('node-input', 200, 92, 210, 48, 'parallelogram', labels.input ?? '', getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-proc1', 200, 160, 228, 48, labels.proc1Shape ?? 'rect', labels.proc1 ?? '', getNodeClasses('node-proc1', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-proc2', 200, 228, 228, 48, labels.proc2Shape ?? 'rect', labels.proc2 ?? '', getNodeClasses('node-proc2', step.activeNodeId, step.stateKind))}

              {hasProc3 ? (
                <>
                  {renderActionBox('node-proc3', 200, 296, 228, 48, labels.proc3Shape ?? 'rect', labels.proc3 ?? '', getNodeClasses('node-proc3', step.activeNodeId, step.stateKind))}
                  {renderActionBox('node-out', 200, 364, 210, 48, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}
                  <rect id="node-end" x="128" y="407" width="144" height="38" rx="19" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
                  <text x="200" y="426" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                    ΤΕΛΟΣ
                  </text>
                </>
              ) : (
                <>
                  {renderActionBox('node-out', 200, 296, 210, 48, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}
                  <rect id="node-end" x="128" y="339" width="144" height="38" rx="19" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
                  <text x="200" y="358" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                    ΤΕΛΟΣ
                  </text>
                </>
              )}
            </>
          )}

          {labels.kind === 'simple-if' && (
            <>
              <line x1="215" y1="46" x2="215" y2="70" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="215" y1="120" x2="215" y2="142" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="290,190 345,190 345,231" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="345,287 345,322 215,322 215,338" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="140,190 85,190 85,322 215,322" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
              <line x1="215" y1="388" x2="215" y2="399" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              <text x="318" y="177" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[13px] font-bold">
                ✓ Αληθής
              </text>
              <text x="110" y="177" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[13px] font-bold">
                ✕ Ψευδής
              </text>

              {renderTrail()}

              <rect id="node-start" x="141" y="8" width="148" height="38" rx="19" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="215" y="27" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΑΡΧΗ
              </text>

              {renderActionBox('node-input', 215, 96, 186, 48, 'parallelogram', labels.input ?? '', getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond" points="215,144 290,190 215,236 140,190" className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(215, 190, labels.cond1 ?? '')}

              {renderActionBox('node-true', 345, 260, 166, 54, labels.trueShape ?? 'rect', labels.trueBox ?? '', getNodeClasses('node-true', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-out', 215, 364, 188, 48, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="141" y="401" width="148" height="38" rx="19" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="215" y="420" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          {labels.kind === 'compound-if' && (
            <>
              <line x1="230" y1="45" x2="230" y2="65" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="230" y1="115" x2="230" y2="134" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="306,182 365,182 365,224" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="365,280 365,322 230,322 230,338" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="154,182 95,182 95,224" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="95,280 95,322 230,322" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
              <line x1="230" y1="388" x2="230" y2="399" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              <text x="336" y="169" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[13px] font-bold">
                ✓ Αληθής
              </text>
              <text x="124" y="169" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[13px] font-bold">
                ✕ Ψευδής
              </text>

              {renderTrail()}

              <rect id="node-start" x="156" y="7" width="148" height="38" rx="19" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="230" y="26" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΑΡΧΗ
              </text>

              {renderActionBox('node-input', 230, 91, 192, 48, 'parallelogram', labels.input ?? '', getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond" points="230,136 306,182 230,228 154,182" className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(230, 182, labels.cond1 ?? '')}

              {renderActionBox('node-true', 365, 253, 178, 54, labels.trueShape ?? 'rect', labels.trueBox ?? '', getNodeClasses('node-true', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-false', 95, 253, 184, 54, labels.falseShape ?? 'rect', labels.falseBox ?? '', getNodeClasses('node-false', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-out', 230, 364, 192, 48, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="156" y="401" width="148" height="38" rx="19" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="230" y="420" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          {labels.kind === 'double-simple-if' && !hasDoubleInit && (
            <>
              <line x1="196" y1="42" x2="196" y2="62" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="196" y1="108" x2="196" y2="128" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* First simple-if */}
              <polyline points="270,172 332,172 332,208" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="332,256 332,286 196,286 196,304" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="122,172 68,172 68,286 196,286" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              {/* Second simple-if */}
              <polyline points="270,350 332,350 332,386" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="332,434 332,464 196,464 196,486" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="122,350 68,350 68,464 196,464" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              <line x1="196" y1="534" x2="196" y2="564" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              <text x="303" y="160" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12.5px] font-bold">
                ✓ Αληθής
              </text>
              <text x="95" y="160" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12.5px] font-bold">
                ✕ Ψευδής
              </text>
              <text x="303" y="338" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12.5px] font-bold">
                ✓ Αληθής
              </text>
              <text x="95" y="338" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12.5px] font-bold">
                ✕ Ψευδής
              </text>

              {renderTrail()}

              <rect id="node-start" x="127" y="8" width="138" height="34" rx="17" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="196" y="25" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΑΡΧΗ
              </text>

              {renderActionBox('node-input', 196, 86, 186, 44, 'parallelogram', labels.input ?? '', getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond1" points="196,130 270,172 196,214 122,172" className={getNodeClasses('node-cond1', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(196, 172, labels.cond1 ?? '')}

              {renderActionBox('node-true', 332, 233, 170, 46, labels.trueShape ?? 'rect', labels.trueBox ?? '', getNodeClasses('node-true', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond2" points="196,308 270,350 196,392 122,350" className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(196, 350, labels.cond2 ?? '')}

              {renderActionBox('node-false', 332, 411, 170, 46, labels.falseShape ?? 'rect', labels.falseBox ?? '', getNodeClasses('node-false', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-out', 196, 511, 188, 44, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="127" y="566" width="138" height="34" rx="17" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="196" y="583" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          {labels.kind === 'double-simple-if' && hasDoubleInit && (
            <>
              <line x1="196" y1="42" x2="196" y2="58" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="196" y1="100" x2="196" y2="116" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="196" y1="152" x2="196" y2="168" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="196" y1="204" x2="196" y2="222" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* First simple-if */}
              <polyline points="270,264 332,264 332,300" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="332,376 332,404 196,404 196,422" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="122,264 68,264 68,404 196,404" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              {/* Second simple-if */}
              <polyline points="270,464 332,464 332,500" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="332,576 332,604 196,604 196,624" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="122,464 68,464 68,604 196,604" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              <line x1="196" y1="666" x2="196" y2="686" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              <text x="303" y="252" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12.5px] font-bold">
                ✓ Αληθής
              </text>
              <text x="95" y="252" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12.5px] font-bold">
                ✕ Ψευδής
              </text>
              <text x="303" y="452" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12.5px] font-bold">
                ✓ Αληθής
              </text>
              <text x="95" y="452" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12.5px] font-bold">
                ✕ Ψευδής
              </text>

              {renderTrail()}

              <rect id="node-start" x="127" y="8" width="138" height="34" rx="17" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="196" y="25" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΑΡΧΗ
              </text>

              {renderActionBox('node-input', 196, 80, 186, 40, 'parallelogram', labels.input ?? '', getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-proc1', 196, 135, 176, 34, 'rect', labels.proc1 ?? '', getNodeClasses('node-proc1', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-proc2', 196, 187, 176, 34, 'rect', labels.proc2 ?? '', getNodeClasses('node-proc2', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond1" points="196,224 270,264 196,304 122,264" className={getNodeClasses('node-cond1', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(196, 264, labels.cond1 ?? '')}

              {renderActionBox('node-true', 332, 339, 170, 46, labels.trueShape ?? 'rect', labels.trueBox ?? '', getNodeClasses('node-true', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond2" points="196,424 270,464 196,504 122,464" className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(196, 464, labels.cond2 ?? '')}

              {renderActionBox('node-false', 332, 539, 170, 46, labels.falseShape ?? 'rect', labels.falseBox ?? '', getNodeClasses('node-false', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-out', 196, 646, 188, 40, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="127" y="688" width="138" height="34" rx="17" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="196" y="705" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          {labels.kind === 'multi-if' && (
            <>
              <line x1="148" y1="45" x2="148" y2="65" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="148" y1="113" x2="148" y2="132" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond1 True -> Branch 1 */}
              <line x1="222" y1="176" x2="271" y2="176" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              {/* Branch 1 -> Collector Bus */}
              <polyline points="451,176 474,176 474,414 148,414" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              {/* Cond1 False -> Cond2 */}
              <line x1="148" y1="218" x2="148" y2="238" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond2 True -> Branch 2 */}
              <line x1="222" y1="282" x2="271" y2="282" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              {/* Branch 2 -> Collector Bus */}
              <line x1="451" y1="282" x2="474" y2="282" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              {/* Cond2 False -> Branch 3 (Else) */}
              <line x1="148" y1="324" x2="148" y2="346" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Branch 3 -> Output -> End */}
              <line x1="148" y1="396" x2="148" y2="427" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="148" y1="475" x2="148" y2="489" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              <text x="247" y="164" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[13px] font-bold">
                ✓ Αληθής
              </text>
              <text x="247" y="270" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[13px] font-bold">
                ✓ Αληθής
              </text>
              <text x="108" y="232" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[13px] font-bold">
                ✕ Ψευδής
              </text>
              <text x="108" y="338" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[13px] font-bold">
                ✕ Ψευδής
              </text>

              {renderTrail()}

              <rect id="node-start" x="76" y="7" width="144" height="38" rx="19" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="148" y="26" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΑΡΧΗ
              </text>

              {renderActionBox('node-input', 148, 90, 186, 46, 'parallelogram', labels.input ?? '', getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond1" points="148,134 222,176 148,218 74,176" className={getNodeClasses('node-cond1', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(148, 176, labels.cond1 ?? '')}

              {renderActionBox('node-b1', 362, 176, 178, 50, labels.b1Shape ?? 'rect', labels.b1Box ?? '', getNodeClasses('node-b1', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond2" points="148,240 222,282 148,324 74,282" className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(148, 282, labels.cond2 ?? '')}

              {renderActionBox('node-b2', 362, 282, 178, 50, labels.b2Shape ?? 'rect', labels.b2Box ?? '', getNodeClasses('node-b2', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-b3', 148, 372, 204, 48, labels.b3Shape ?? 'rect', labels.b3Box ?? '', getNodeClasses('node-b3', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-out', 148, 452, 188, 46, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="76" y="491" width="144" height="38" rx="19" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="148" y="510" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          {labels.kind === 'nested-if' && (
            <>
              <line x1="290" y1="42" x2="290" y2="62" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="290" y1="108" x2="290" y2="128" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Outer Cond1 True -> Right B1 -> Collector */}
              <polyline points="364,172 424,172 424,222" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="424,274 424,398 256,398" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              {/* Outer Cond1 False -> Left Inner Cond2 */}
              <polyline points="216,172 166,172 166,216" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Inner Cond2 True -> B2 -> Collector */}
              <polyline points="238,260 256,260 256,316" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="256" y1="368" x2="256" y2="414" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Inner Cond2 False -> B3 -> Collector */}
              <polyline points="94,260 80,260 80,316" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="80,368 80,398 256,398" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              {/* Out -> End */}
              <line x1="256" y1="460" x2="256" y2="474" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              <text x="398" y="160" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                ✓ Αληθής
              </text>
              <text x="184" y="160" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                ✕ Ψευδής
              </text>
              <text x="275" y="250" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                ✓ Αληθής
              </text>
              <text x="64" y="250" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                ✕ Ψευδής
              </text>

              {renderTrail()}

              <rect id="node-start" x="221" y="8" width="138" height="34" rx="17" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="290" y="25" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΑΡΧΗ
              </text>

              {renderActionBox('node-input', 290, 86, 186, 44, 'parallelogram', labels.input ?? '', getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond1" points="290,130 364,172 290,214 216,172" className={getNodeClasses('node-cond1', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(290, 172, labels.cond1 ?? '')}

              {renderActionBox('node-b1', 424, 249, 156, 48, labels.b1Shape ?? 'rect', labels.b1Box ?? '', getNodeClasses('node-b1', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond2" points="166,218 238,260 166,302 94,260" className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(166, 260, labels.cond2 ?? '')}

              {renderActionBox('node-b2', 256, 343, 156, 48, labels.b2Shape ?? 'rect', labels.b2Box ?? '', getNodeClasses('node-b2', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-b3', 80, 343, 156, 48, labels.b3Shape ?? 'rect', labels.b3Box ?? '', getNodeClasses('node-b3', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-out', 256, 438, 186, 44, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="187" y="476" width="138" height="34" rx="17" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="256" y="493" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          {labels.kind === 'nested-if-then' && (
            <>
              <line x1="210" y1="42" x2="210" y2="62" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="210" y1="108" x2="210" y2="128" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Outer Cond1 True -> Right Inner Cond2 */}
              <polyline points="284,172 334,172 334,216" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Outer Cond1 False -> Left B3 (or direct bypass if no B3) */}
              {labels.b3Box ? (
                <>
                  <polyline points="136,172 80,172 80,223" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                  <polyline points="80,273 80,398 250,398" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                </>
              ) : (
                <polyline points="136,172 80,172 80,398 250,398" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
              )}

              {/* Inner Cond2 True -> Right B1 -> Collector */}
              <polyline points="406,260 424,260 424,317" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="424,367 424,398 250,398" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              {/* Inner Cond2 False -> Mid B2 -> Collector -> Out */}
              <polyline points="262,260 250,260 250,317" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="250" y1="367" x2="250" y2="414" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Out -> End */}
              <line x1="250" y1="460" x2="250" y2="474" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              <text x="316" y="160" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                ✓ Αληθής
              </text>
              <text x="104" y="160" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                ✕ Ψευδής
              </text>
              <text x="436" y="250" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                ✓ Αληθής
              </text>
              <text x="228" y="250" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                ✕ Ψευδής
              </text>

              {renderTrail()}

              <rect id="node-start" x="141" y="8" width="138" height="34" rx="17" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="210" y="25" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΑΡΧΗ
              </text>

              {renderActionBox('node-input', 210, 86, 186, 44, 'parallelogram', labels.input ?? '', getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond1" points="210,130 284,172 210,214 136,172" className={getNodeClasses('node-cond1', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(210, 172, labels.cond1 ?? '')}

              {labels.b3Box &&
                renderActionBox('node-b3', 80, 249, 156, 48, labels.b3Shape ?? 'rect', labels.b3Box, getNodeClasses('node-b3', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond2" points="334,218 406,260 334,302 262,260" className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(334, 260, labels.cond2 ?? '')}

              {renderActionBox('node-b1', 424, 343, 154, 48, labels.b1Shape ?? 'rect', labels.b1Box ?? '', getNodeClasses('node-b1', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-b2', 250, 343, 154, 48, labels.b2Shape ?? 'rect', labels.b2Box ?? '', getNodeClasses('node-b2', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-out', 250, 438, 186, 44, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="181" y="476" width="138" height="34" rx="17" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="250" y="493" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          {labels.kind === 'nested-if-both' && (
            <>
              <line x1="290" y1="42" x2="290" y2="61" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="290" y1="105" x2="290" y2="124" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Outer Cond1 True -> Right Inner Cond2 */}
              <polyline points="364,166 436,166 436,212" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              {/* Outer Cond1 False -> Left Inner Cond3 */}
              <polyline points="216,166 144,166 144,212" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Inner Cond2 True -> C1 -> Collector */}
              <polyline points="504,254 516,254 516,317" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="516,365 516,398 290,398" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
              {/* Inner Cond2 False -> C2 -> Collector */}
              <polyline points="368,254 362,254 362,317" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="362,365 362,398 290,398" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              {/* Inner Cond3 True -> C3 -> Collector */}
              <polyline points="212,254 218,254 218,317" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="218,365 218,398 290,398" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
              {/* Inner Cond3 False -> C4 -> Collector */}
              <polyline points="76,254 64,254 64,317" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="64,365 64,398 290,398" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              {/* Collector -> Out -> End */}
              <line x1="290" y1="398" x2="290" y2="418" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="290" y1="464" x2="290" y2="479" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              <text x="404" y="154" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                ✓ Αληθής
              </text>
              <text x="176" y="154" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                ✕ Ψευδής
              </text>
              <text x="530" y="244" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
                ✓ Ναι
              </text>
              <text x="348" y="244" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">
                ✕ Όχι
              </text>
              <text x="232" y="244" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
                ✓ Ναι
              </text>
              <text x="50" y="244" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">
                ✕ Όχι
              </text>

              {renderTrail()}

              <rect id="node-start" x="221" y="8" width="138" height="34" rx="17" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="290" y="25" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΑΡΧΗ
              </text>

              {renderActionBox('node-input', 290, 84, 186, 42, 'parallelogram', labels.input ?? '', getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond1" points="290,126 364,166 290,206 216,166" className={getNodeClasses('node-cond1', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(290, 166, labels.cond1 ?? '')}

              <polygon id="node-cond2" points="436,214 504,254 436,294 368,254" className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(436, 254, labels.cond2 ?? '')}

              <polygon id="node-cond3" points="144,214 212,254 144,294 76,254" className={getNodeClasses('node-cond3', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(144, 254, labels.cond3 ?? '')}

              {renderActionBox('node-c1', 516, 342, 132, 46, labels.c1Shape ?? 'rect', labels.c1Box ?? '', getNodeClasses('node-c1', step.activeNodeId, step.stateKind))}
              {renderActionBox('node-c2', 362, 342, 132, 46, labels.c2Shape ?? 'rect', labels.c2Box ?? '', getNodeClasses('node-c2', step.activeNodeId, step.stateKind))}
              {renderActionBox('node-c3', 218, 342, 132, 46, labels.c3Shape ?? 'rect', labels.c3Box ?? '', getNodeClasses('node-c3', step.activeNodeId, step.stateKind))}
              {renderActionBox('node-c4', 64, 342, 132, 46, labels.c4Shape ?? 'rect', labels.c4Box ?? '', getNodeClasses('node-c4', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-out', 290, 442, 186, 44, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="221" y="481" width="138" height="34" rx="17" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="290" y="498" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          {(labels.kind === 'select-case' || labels.kind === 'multi-if-3') && (
            <>
              <line x1="148" y1="45" x2="148" y2="65" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="148" y1="113" x2="148" y2="132" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond1 True -> Case 1 */}
              <line x1="222" y1="176" x2="271" y2="176" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              {/* Case 1 -> Collector Bus */}
              <polyline points="451,176 474,176 474,520 148,520" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              {/* Cond1 False -> Cond2 */}
              <line x1="148" y1="218" x2="148" y2="238" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond2 True -> Case 2 */}
              <line x1="222" y1="282" x2="271" y2="282" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              {/* Case 2 -> Collector Bus */}
              <line x1="451" y1="282" x2="474" y2="282" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              {/* Cond2 False -> Cond3 */}
              <line x1="148" y1="324" x2="148" y2="344" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond3 True -> Case 3 */}
              <line x1="222" y1="388" x2="271" y2="388" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              {/* Case 3 -> Collector Bus */}
              <line x1="451" y1="388" x2="474" y2="388" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              {/* Cond3 False -> Case 4 (ΑΛΛΙΩΣ) */}
              <line x1="148" y1="430" x2="148" y2="452" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Case 4 -> Output -> End */}
              <line x1="148" y1="502" x2="148" y2="533" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="148" y1="581" x2="148" y2="595" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              <text x="247" y="164" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[13px] font-bold">
                ✓ Αληθής
              </text>
              <text x="247" y="270" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[13px] font-bold">
                ✓ Αληθής
              </text>
              <text x="247" y="376" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[13px] font-bold">
                ✓ Αληθής
              </text>
              <text x="108" y="232" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[13px] font-bold">
                ✕ Ψευδής
              </text>
              <text x="108" y="338" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[13px] font-bold">
                ✕ Ψευδής
              </text>
              <text x="108" y="444" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[13px] font-bold">
                ✕ Ψευδής
              </text>

              {renderTrail()}

              <rect id="node-start" x="76" y="7" width="144" height="38" rx="19" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="148" y="26" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΑΡΧΗ
              </text>

              {renderActionBox('node-input', 148, 90, 186, 46, 'parallelogram', labels.input ?? '', getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond1" points="148,134 222,176 148,218 74,176" className={getNodeClasses('node-cond1', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(148, 176, labels.cond1 ?? '')}

              {renderActionBox('node-c1', 362, 176, 178, 50, labels.c1Shape ?? 'rect', labels.c1Box ?? '', getNodeClasses('node-c1', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond2" points="148,240 222,282 148,324 74,282" className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(148, 282, labels.cond2 ?? '')}

              {renderActionBox('node-c2', 362, 282, 178, 50, labels.c2Shape ?? 'rect', labels.c2Box ?? '', getNodeClasses('node-c2', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond3" points="148,346 222,388 148,430 74,388" className={getNodeClasses('node-cond3', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(148, 388, labels.cond3 ?? '')}

              {renderActionBox('node-c3', 362, 388, 178, 50, labels.c3Shape ?? 'rect', labels.c3Box ?? '', getNodeClasses('node-c3', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-c4', 148, 478, 204, 48, labels.c4Shape ?? 'rect', labels.c4Box ?? '', getNodeClasses('node-c4', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-out', 148, 558, 188, 46, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="76" y="597" width="144" height="38" rx="19" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="148" y="616" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          {labels.kind === 'switch-fanout' && (() => {
            const centerX = switchHas3 ? 250 : 220;
            const cols = switchHas3
              ? [
                  { x: 82, lbl: labels.c1Label ?? '', box: labels.c1Box ?? '', shape: labels.c1Shape ?? 'rect', w: 156 },
                  { x: 250, lbl: labels.c2Label ?? '', box: labels.c2Box ?? '', shape: labels.c2Shape ?? 'rect', w: 156 },
                  { x: 418, lbl: labels.c3Label ?? 'ΑΛΛΙΩΣ', box: labels.c3Box ?? '', shape: labels.c3Shape ?? 'rect', w: 156 },
                ]
              : [
                  { x: 118, lbl: labels.c1Label ?? '', box: labels.c1Box ?? '', shape: labels.c1Shape ?? 'rect', w: 178 },
                  { x: 322, lbl: labels.c2Label ?? 'ΑΛΛΙΩΣ', box: labels.c2Box ?? '', shape: labels.c2Shape ?? 'rect', w: 178 },
                ];
            const leftX = cols[0].x;
            const rightX = cols[cols.length - 1].x;

            return (
              <>
                <line x1={centerX} y1="42" x2={centerX} y2="60" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1={centerX} y1="106" x2={centerX} y2="124" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Fan-out bus */}
                <line x1={centerX} y1="184" x2={centerX} y2="206" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                <line x1={leftX} y1="206" x2={rightX} y2="206" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

                {cols.map((col, i) => (
                  <React.Fragment key={i}>
                    <line x1={col.x} y1="206" x2={col.x} y2="246" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                    <line x1={col.x} y1="300" x2={col.x} y2="326" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                    <rect
                      x={col.x - 48}
                      y="214"
                      width="96"
                      height="20"
                      className="fill-sky-50 dark:fill-sky-950/70 stroke-sky-400 dark:stroke-sky-600 stroke-[1.2]"
                    />
                    <text
                      x={col.x}
                      y="224"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-sky-800 dark:fill-sky-200 text-[11px] font-bold"
                    >
                      {formatFlowLabel(col.lbl)}
                    </text>
                  </React.Fragment>
                ))}

                {/* Collector bus -> Out -> End */}
                <line x1={leftX} y1="326" x2={rightX} y2="326" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                <line x1={centerX} y1="326" x2={centerX} y2="342" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1={centerX} y1="386" x2={centerX} y2="397" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {renderTrail()}

                <rect id="node-start" x={centerX - 69} y="8" width="138" height="34" rx="17" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
                <text x={centerX} y="25" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                  ΑΡΧΗ
                </text>

                {renderActionBox('node-input', centerX, 84, 186, 44, 'parallelogram', labels.input ?? '', getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

                {/* Selector diamond/hexagon for ΕΠΙΛΕΞΕ */}
                <polygon
                  id="node-switch"
                  points={`${centerX - 74},126 ${centerX + 74},126 ${centerX + 94},155 ${centerX + 74},184 ${centerX - 74},184 ${centerX - 94},155`}
                  className={getNodeClasses('node-switch', step.activeNodeId, step.stateKind)}
                />
                <text
                  x={centerX}
                  y="148"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-sky-700 dark:fill-sky-300 text-[10.5px] font-bold tracking-wide"
                >
                  ΕΠΙΛΕΞΕ
                </text>
                <text
                  x={centerX}
                  y="165"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-bold"
                >
                  {formatFlowLabel(labels.switchExpr ?? '')}
                </text>

                {cols.map((col, i) => (
                  <React.Fragment key={i}>
                    {renderActionBox(
                      `node-sw-${i + 1}`,
                      col.x,
                      274,
                      col.w,
                      50,
                      col.shape,
                      col.box,
                      getNodeClasses(`node-sw-${i + 1}`, step.activeNodeId, step.stateKind)
                    )}
                  </React.Fragment>
                ))}

                {renderActionBox('node-out', centerX, 365, 186, 42, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

                <rect id="node-end" x={centerX - 69} y="399" width="138" height="32" rx="16" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
                <text x={centerX} y="415" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                  ΤΕΛΟΣ
                </text>
              </>
            );
          })()}

          {(labels.kind === 'while-loop' || labels.kind === 'for-loop') && (() => {
            const prepH = getStackedHeight(prepItems.length, 40);
            const prepCy = mapY(114) + prepH / 2;
            const prepBot = mapY(154);

            const condTop = mapY(176);
            const condCy = mapY(214);
            const condBot = mapY(252);

            const bodyH = getStackedHeight(bodyItems.length, 42);
            const bodyTop = mapY(277);
            const bodyCy = bodyTop + bodyH / 2;
            const bodyBot = mapY(319);

            const stepH = getStackedHeight(stepItems.length, 42);
            const stepTop = mapY(337);
            const stepCy = stepTop + stepH / 2;
            const stepBot = mapY(379);

            const loopBackY = mapY(396);
            const loopEntryY = mapY(167);
            const exitMergeY = mapY(418);
            const outTop = mapY(438);
            const outCy = mapY(458);
            const outBot = mapY(478);
            const endTop = mapY(492);
            const endCy = mapY(508);

            return (
              <>
                {labels.input && labels.input.trim() ? (
                  <>
                    <line x1="225" y1="40" x2="225" y2="56" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                    <line x1="225" y1="98" x2="225" y2="112" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                  </>
                ) : (
                  <line x1="225" y1="40" x2="225" y2="112" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                )}
                <line x1="225" y1={prepBot} x2="225" y2={condTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Cond True -> Body -> Step */}
                <line x1="225" y1={condBot} x2="225" y2={bodyTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="225" y1={bodyBot} x2="225" y2={stepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Loop-back rail on left */}
                <polyline points={`225,${stepBot} 225,${loopBackY} 52,${loopBackY} 52,${loopEntryY} 221,${loopEntryY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Cond False -> Exit rail on right -> Out -> End */}
                <polyline points={`308,${condCy} 398,${condCy} 398,${exitMergeY} 225,${exitMergeY} 225,${outTop - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="225" y1={outBot} x2="225" y2={endTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <text x="266" y={condBot + 13} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[13px] font-bold">
                  ✓ Αληθής
                </text>
                <text x="352" y={condCy - 12} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[13px] font-bold">
                  ✕ Ψευδής
                </text>

                {renderTrail()}

                <rect id="node-start" x="156" y="8" width="138" height="32" rx="16" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
                <text x="225" y="24" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                  ΑΡΧΗ
                </text>

                {labels.input && labels.input.trim() && renderActionBox('node-input', 225, 78, 188, 40, 'parallelogram', labels.input, getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

                {renderActionBox('node-prep', 225, prepCy, 214, 40, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

                <polygon id="node-cond" points={`225,${condTop} 308,${condCy} 225,${condBot} 142,${condCy}`} className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(225, condCy, labels.cond1 ?? '')}

                {renderActionBox('node-body', 225, bodyCy, 228, 42, labels.bodyShape ?? 'rect', labels.bodyBox ?? '', getNodeClasses('node-body', step.activeNodeId, step.stateKind))}

                {renderActionBox(
                  'node-step',
                  225,
                  stepCy,
                  228,
                  42,
                  labels.stepShape ?? 'rect',
                  labels.stepBox ?? '',
                  getNodeClasses('node-step', step.activeNodeId, step.stateKind),
                  { dashed: labels.kind === 'for-loop' }
                )}

                {renderActionBox('node-out', 225, outCy, 188, 40, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

                <rect id="node-end" x="156" y={endTop} width="138" height="32" rx="16" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
                <text x="225" y={endCy} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                  ΤΕΛΟΣ
                </text>
              </>
            );
          })()}

          {labels.kind === 'repeat-loop' && (() => {
            const prepH = getStackedHeight(prepItems.length, 40);
            const prepCy = mapY(114) + prepH / 2;
            const prepBot = mapY(154);

            const loopEntryY = mapY(172);
            const bodyH = getStackedHeight(bodyItems.length, 42);
            const bodyTop = mapY(193);
            const bodyCy = bodyTop + bodyH / 2;
            const bodyBot = mapY(235);

            const stepH = getStackedHeight(stepItems.length, 42);
            const stepTop = mapY(253);
            const stepCy = stepTop + stepH / 2;
            const stepBot = mapY(295);

            const condTop = mapY(314);
            const condCy = mapY(352);
            const condBot = mapY(390);

            const outTop = mapY(436);
            const outCy = mapY(456);
            const outBot = mapY(476);
            const endTop = mapY(492);
            const endCy = mapY(508);

            return (
              <>
                {labels.input && labels.input.trim() ? (
                  <>
                    <line x1="225" y1="40" x2="225" y2="56" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                    <line x1="225" y1="98" x2="225" y2="112" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                  </>
                ) : (
                  <line x1="225" y1="40" x2="225" y2="112" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                )}
                <line x1="225" y1={prepBot} x2="225" y2={bodyTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Body -> Step -> Cond */}
                <line x1="225" y1={bodyBot} x2="225" y2={stepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="225" y1={stepBot} x2="225" y2={condTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Cond False -> Loop-back rail on left above Body */}
                <polyline points={`142,${condCy} 52,${condCy} 52,${loopEntryY} 221,${loopEntryY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Cond True -> Out -> End */}
                <line x1="225" y1={condBot} x2="225" y2={outTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="225" y1={outBot} x2="225" y2={endTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <text x="97" y={condCy - 13} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[13px] font-bold">
                  ✕ Ψευδής
                </text>
                <text x="266" y={condBot + 20} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[13px] font-bold">
                  ✓ Αληθής
                </text>

                {renderTrail()}

                <rect id="node-start" x="156" y="8" width="138" height="32" rx="16" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
                <text x="225" y="24" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                  ΑΡΧΗ
                </text>

                {labels.input && labels.input.trim() && renderActionBox('node-input', 225, 78, 188, 40, 'parallelogram', labels.input, getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

                {renderActionBox('node-prep', 225, prepCy, 214, 40, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

                {renderActionBox('node-body', 225, bodyCy, 228, 42, labels.bodyShape ?? 'rect', labels.bodyBox ?? '', getNodeClasses('node-body', step.activeNodeId, step.stateKind))}

                {renderActionBox('node-step', 225, stepCy, 228, 42, labels.stepShape ?? 'rect', labels.stepBox ?? '', getNodeClasses('node-step', step.activeNodeId, step.stateKind))}

                <polygon id="node-cond" points={`225,${condTop} 308,${condCy} 225,${condBot} 142,${condCy}`} className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(225, condCy, labels.cond1 ?? '')}

                {renderActionBox('node-out', 225, outCy, 188, 40, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

                <rect id="node-end" x="156" y={endTop} width="138" height="32" rx="16" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
                <text x="225" y={endCy} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                  ΤΕΛΟΣ
                </text>
              </>
            );
          })()}

          {labels.kind === 'guarded-repeat-loop' && (() => {
            const prepH = getStackedHeight(prepItems.length, 40);
            const prepTop = mapY(110);
            const prepCy = prepTop + prepH / 2;
            const prepBot = mapY(150);

            const guardTop = mapY(170);
            const guardCy = mapY(206);
            const guardBot = mapY(242);

            const loopEntryY = mapY(264);
            const bodyH = getStackedHeight(bodyItems.length, 40);
            const bodyTop = mapY(282);
            const bodyCy = bodyTop + bodyH / 2;
            const bodyBot = mapY(322);

            const stepH = getStackedHeight(stepItems.length, 40);
            const stepTop = mapY(340);
            const stepCy = stepTop + stepH / 2;
            const stepBot = mapY(380);

            const condTop = mapY(398);
            const condCy = mapY(434);
            const condBot = mapY(470);

            const exitMergeY = mapY(494);
            const outTop = mapY(510);
            const outCy = mapY(529);
            const outBot = mapY(548);
            const endTop = mapY(560);
            const endCy = mapY(575);

            return (
              <>
                {labels.input && labels.input.trim() ? (
                  <>
                    <line x1="215" y1="38" x2="215" y2="54" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                    <line x1="215" y1="94" x2="215" y2={prepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                  </>
                ) : (
                  <line x1="215" y1="38" x2="215" y2={prepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                )}

                <line x1="215" y1={prepBot} x2="215" y2={guardTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Guard True -> Body */}
                <line x1="215" y1={guardBot} x2="215" y2={bodyTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Guard False -> Right bypass rail -> Exit merge */}
                <polyline points={`295,${guardCy} 376,${guardCy} 376,${exitMergeY} 215,${exitMergeY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

                {/* Body -> Step -> Repeat Cond */}
                <line x1="215" y1={bodyBot} x2="215" y2={stepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="215" y1={stepBot} x2="215" y2={condTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Repeat Cond False -> Loop back above Body */}
                <polyline points={`135,${condCy} 52,${condCy} 52,${loopEntryY} 211,${loopEntryY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Repeat Cond True -> Out -> End */}
                <line x1="215" y1={condBot} x2="215" y2={outTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="215" y1={outBot} x2="215" y2={endTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <text x="255" y={guardBot + 14} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                  ✓ Αληθής
                </text>
                <text x="336" y={guardCy - 11} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                  ✕ Ψευδής
                </text>
                <text x="94" y={condCy - 11} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                  ✕ Ψευδής
                </text>
                <text x="255" y={condBot + 16} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                  ✓ Αληθής
                </text>

                {renderTrail()}

                <rect id="node-start" x="148" y="8" width="134" height="30" rx="15" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
                <text x="215" y="23" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΑΡΧΗ
                </text>

                {labels.input && labels.input.trim() && renderActionBox('node-input', 215, 75, 184, 38, 'parallelogram', labels.input, getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

                {renderActionBox('node-prep', 215, prepCy, 210, 40, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

                <polygon id="node-guard" points={`215,${guardTop} 295,${guardCy} 215,${guardBot} 135,${guardCy}`} className={getNodeClasses('node-guard', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(215, guardCy, labels.guardCond ?? '')}

                {renderActionBox('node-body', 215, bodyCy, 220, 40, labels.bodyShape ?? 'rect', labels.bodyBox ?? '', getNodeClasses('node-body', step.activeNodeId, step.stateKind))}

                {renderActionBox('node-step', 215, stepCy, 220, 40, labels.stepShape ?? 'rect', labels.stepBox ?? '', getNodeClasses('node-step', step.activeNodeId, step.stateKind))}

                <polygon id="node-cond" points={`215,${condTop} 295,${condCy} 215,${condBot} 135,${condCy}`} className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(215, condCy, labels.cond1 ?? '')}

                {renderActionBox('node-out', 215, outCy, 184, 38, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

                <rect id="node-end" x="148" y={endTop} width="134" height="30" rx="15" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
                <text x="215" y={endCy} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΤΕΛΟΣ
                </text>
              </>
            );
          })()}

          {labels.kind === 'for-if-loop' && !forIfHasProc1 && !forIfHasOut && (
            <>
              {labels.input && labels.input.trim() ? (
                <>
                  <line x1="190" y1="38" x2="190" y2="53" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                  <line x1="190" y1="93" x2="190" y2="110" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                </>
              ) : (
                <line x1="190" y1="38" x2="190" y2="110" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              )}
              <line x1="190" y1="148" x2="190" y2="173" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond1 True -> Cond2 */}
              <line x1="190" y1="241" x2="190" y2="266" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond2 True -> Right action box -> Merge before step */}
              <polyline points="272,304 342,304 342,337" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="342,377 342,404 190,404" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              {/* Cond2 False -> Straight down to step */}
              <line x1="190" y1="340" x2="190" y2="419" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Outer Loop-back rail on left */}
              <polyline points="190,459 190,480 46,480 46,164 186,164" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond1 False -> Right exit rail -> End */}
              <polyline points="264,208 434,208 434,504 190,504 190,524" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              <text x="228" y="254" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                ✓ Αληθής
              </text>
              <text x="318" y="198" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                ✕ Ψευδής
              </text>
              <text x="312" y="294" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                ✓ Αληθής
              </text>
              <text x="150" y="366" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                ✕ Ψευδής
              </text>

              {renderTrail()}

              <rect id="node-start" x="126" y="8" width="128" height="30" rx="15" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="190" y="23" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                ΑΡΧΗ
              </text>

              {labels.input && labels.input.trim() && renderActionBox('node-input', 190, 74, 172, 38, 'parallelogram', labels.input, getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-prep', 190, 130, 160, 36, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond" points="190,175 264,208 190,241 116,208" className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(190, 208, labels.cond1 ?? '')}

              <polygon id="node-cond2" points="190,268 272,304 190,340 108,304" className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(190, 304, labels.cond2 ?? '')}

              {renderActionBox('node-true', 342, 358, 118, 38, labels.trueShape ?? 'parallelogram', labels.trueBox ?? '', getNodeClasses('node-true', step.activeNodeId, step.stateKind))}

              {renderActionBox(
                'node-step',
                190,
                440,
                160,
                38,
                labels.stepShape ?? 'rect',
                labels.stepBox ?? '',
                getNodeClasses('node-step', step.activeNodeId, step.stateKind),
                { dashed: true }
              )}

              <rect id="node-end" x="126" y="526" width="128" height="32" rx="16" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="190" y="542" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          {labels.kind === 'for-if-loop' && !forIfHasProc1 && forIfHasOut && (() => {
            const inOff = forIfHasInput ? 50 : 0;
            const prepTop = mapY(58 + inOff);
            const prepBot = mapY(94 + inOff);
            const prepCy = (prepTop + prepBot) / 2;
            const loopY = mapY(108 + inOff);
            const condTop = mapY(119 + inOff);
            const condCy = mapY(152 + inOff);
            const condBot = mapY(185 + inOff);
            const cond2Top = mapY(212 + inOff);
            const cond2Cy = mapY(248 + inOff);
            const cond2Bot = mapY(284 + inOff);
            const trueTop = mapY(283 + inOff);
            const trueBot = mapY(321 + inOff);
            const trueCy = (trueTop + trueBot) / 2;
            const mergeY = mapY(348 + inOff);
            const stepTop = mapY(365 + inOff);
            const stepCy = mapY(384 + inOff);
            const stepBot = mapY(403 + inOff);
            const backY = mapY(424 + inOff);
            const exitY = mapY(448 + inOff);
            const outTop = mapY(469 + inOff);
            const outCy = mapY(488 + inOff);
            const outBot = mapY(507 + inOff);
            const endTop = mapY(527 + inOff);
            const endCy = mapY(542 + inOff);
            return (
              <>
                {forIfHasInput ? (
                  <>
                    <line x1="190" y1="38" x2="190" y2="53" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                    <line x1="190" y1="93" x2="190" y2={prepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                  </>
                ) : (
                  <line x1="190" y1="38" x2="190" y2={prepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                )}
                <line x1="190" y1={prepBot} x2="190" y2={condTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="190" y1={condBot} x2="190" y2={cond2Top - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <polyline points={`274,${cond2Cy} 342,${cond2Cy} 342,${trueTop - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`342,${trueBot} 342,${mergeY} 190,${mergeY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                <line x1="190" y1={cond2Bot} x2="190" y2={stepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <polyline points={`190,${stepBot} 190,${backY} 46,${backY} 46,${loopY} 186,${loopY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <polyline points={`264,${condCy} 434,${condCy} 434,${exitY} 190,${exitY} 190,${outTop - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="190" y1={outBot} x2="190" y2={endTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <text x="228" y={condBot + 13} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                  ✓ Αληθής
                </text>
                <text x="318" y={condCy - 10} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                  ✕ Ψευδής
                </text>
                <text x="314" y={cond2Cy - 10} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                  ✓ Αληθής
                </text>
                <text x="150" y={cond2Bot + 24} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                  ✕ Ψευδής
                </text>

                {renderTrail()}

                <rect id="node-start" x="126" y="8" width="128" height="30" rx="15" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
                <text x="190" y="23" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΑΡΧΗ
                </text>

                {forIfHasInput && renderActionBox('node-input', 190, 74, 172, 38, 'parallelogram', labels.input ?? '', getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

                {renderActionBox('node-prep', 190, prepCy, 172, 36, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

                <polygon id="node-cond" points={`190,${condTop} 264,${condCy} 190,${condBot} 116,${condCy}`} className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(190, condCy, labels.cond1 ?? '')}

                <polygon id="node-cond2" points={`190,${cond2Top} 274,${cond2Cy} 190,${cond2Bot} 106,${cond2Cy}`} className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(190, cond2Cy, labels.cond2 ?? '')}

                {renderActionBox('node-true', 342, trueCy, 122, 38, labels.trueShape ?? 'rect', labels.trueBox ?? '', getNodeClasses('node-true', step.activeNodeId, step.stateKind))}

                {renderActionBox(
                  'node-step',
                  190,
                  stepCy,
                  160,
                  38,
                  labels.stepShape ?? 'rect',
                  labels.stepBox ?? '',
                  getNodeClasses('node-step', step.activeNodeId, step.stateKind),
                  { dashed: labels.stepDashed !== false }
                )}

                {renderActionBox('node-out', 190, outCy, 176, 38, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

                <rect id="node-end" x="126" y={endTop} width="128" height="30" rx="15" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
                <text x="190" y={endCy} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΤΕΛΟΣ
                </text>
              </>
            );
          })()}

          {labels.kind === 'for-if-loop' && forIfHasProc1 && !forIfHasProc2 && (() => {
            const prepTop = mapY(57);
            const prepBot = mapY(91);
            const prepCy = (prepTop + prepBot) / 2;
            const loopY = mapY(106);
            const condTop = mapY(117);
            const condCy = mapY(150);
            const condBot = mapY(183);
            const p1Top = mapY(204);
            const p1Cy = mapY(222);
            const p1Bot = mapY(240);
            const cond2Top = mapY(262);
            const cond2Cy = mapY(296);
            const cond2Bot = mapY(330);
            const trueTop = mapY(330);
            const trueBot = mapY(366);
            const trueCy = (trueTop + trueBot) / 2;
            const mergeY = mapY(392);
            const stepTop = mapY(410);
            const stepCy = mapY(428);
            const stepBot = mapY(446);
            const backY = mapY(468);
            const exitY = mapY(492);
            const outTop = mapY(514);
            const outCy = mapY(532);
            const outBot = mapY(550);
            const endTop = mapY(569);
            const endCy = mapY(584);
            return (
              <>
                <line x1="190" y1="38" x2="190" y2={prepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="190" y1={prepBot} x2="190" y2={condTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="190" y1={condBot} x2="190" y2={p1Top - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="190" y1={p1Bot} x2="190" y2={cond2Top - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <polyline points={`266,${cond2Cy} 340,${cond2Cy} 340,${trueTop - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`340,${trueBot} 340,${mergeY} 190,${mergeY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                <line x1="190" y1={cond2Bot} x2="190" y2={stepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <polyline points={`190,${stepBot} 190,${backY} 46,${backY} 46,${loopY} 186,${loopY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`264,${condCy} 430,${condCy} 430,${exitY} 190,${exitY} 190,${outTop - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="190" y1={outBot} x2="190" y2={endTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <text x="228" y={condBot + 12} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                  ✓ Αληθής
                </text>
                <text x="316" y={condCy - 10} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                  ✕ Ψευδής
                </text>
                <text x="310" y={cond2Cy - 10} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                  ✓ Αληθής
                </text>
                <text x="150" y={cond2Bot + 24} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                  ✕ Ψευδής
                </text>

                {renderTrail()}

                <rect id="node-start" x="126" y="8" width="128" height="30" rx="15" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
                <text x="190" y="23" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΑΡΧΗ
                </text>

                {renderActionBox('node-prep', 190, prepCy, 168, 34, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

                <polygon id="node-cond" points={`190,${condTop} 264,${condCy} 190,${condBot} 116,${condCy}`} className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(190, condCy, labels.cond1 ?? '')}

                {renderActionBox('node-proc1', 190, p1Cy, 160, 36, labels.proc1Shape ?? 'rect', labels.proc1 ?? '', getNodeClasses('node-proc1', step.activeNodeId, step.stateKind))}

                <polygon id="node-cond2" points={`190,${cond2Top} 266,${cond2Cy} 190,${cond2Bot} 114,${cond2Cy}`} className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(190, cond2Cy, labels.cond2 ?? '')}

                {renderActionBox('node-true', 340, trueCy, 118, 36, labels.trueShape ?? 'rect', labels.trueBox ?? '', getNodeClasses('node-true', step.activeNodeId, step.stateKind))}

                {renderActionBox(
                  'node-step',
                  190,
                  stepCy,
                  154,
                  36,
                  labels.stepShape ?? 'rect',
                  labels.stepBox ?? '',
                  getNodeClasses('node-step', step.activeNodeId, step.stateKind),
                  { dashed: labels.stepDashed !== false }
                )}

                {renderActionBox('node-out', 190, outCy, 186, 36, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

                <rect id="node-end" x="126" y={endTop} width="128" height="30" rx="15" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
                <text x="190" y={endCy} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΤΕΛΟΣ
                </text>
              </>
            );
          })()}

          {labels.kind === 'for-if-loop' && forIfHasProc1 && forIfHasProc2 && (
            <>
              <line x1="190" y1="38" x2="190" y2="53" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="190" y1="89" x2="190" y2="113" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond1 True -> proc1 -> proc2 -> Cond2 */}
              <line x1="190" y1="177" x2="190" y2="197" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="190" y1="235" x2="190" y2="249" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="190" y1="285" x2="190" y2="299" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond2 True -> Right action box -> Merge before step */}
              <polyline points="264,333 336,333 336,365" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <polyline points="336,403 336,426 190,426" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

              {/* Cond2 False -> Straight down to step */}
              <line x1="190" y1="365" x2="190" y2="441" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Outer Loop-back rail on left */}
              <polyline points="190,479 190,498 46,498 46,104 186,104" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond1 False -> Right exit rail -> Out -> End */}
              <polyline points="262,146 428,146 428,520 190,520 190,536" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="190" y1="574" x2="190" y2="590" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              <text x="228" y="189" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                ✓ Αληθής
              </text>
              <text x="314" y="136" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                ✕ Ψευδής
              </text>
              <text x="306" y="323" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                ✓ Αληθής
              </text>
              <text x="150" y="390" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                ✕ Ψευδής
              </text>

              {renderTrail()}

              <rect id="node-start" x="126" y="8" width="128" height="30" rx="15" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="190" y="23" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                ΑΡΧΗ
              </text>

              {renderActionBox('node-prep', 190, 72, 154, 34, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond" points="190,115 262,146 190,177 118,146" className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(190, 146, labels.cond1 ?? '')}

              {renderActionBox('node-proc1', 190, 217, 154, 36, labels.proc1Shape ?? 'parallelogram', labels.proc1 ?? '', getNodeClasses('node-proc1', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-proc2', 190, 268, 154, 34, labels.proc2Shape ?? 'rect', labels.proc2 ?? '', getNodeClasses('node-proc2', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond2" points="190,301 264,333 190,365 116,333" className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(190, 333, labels.cond2 ?? '')}

              {renderActionBox('node-true', 336, 385, 112, 36, labels.trueShape ?? 'rect', labels.trueBox ?? '', getNodeClasses('node-true', step.activeNodeId, step.stateKind))}

              {renderActionBox(
                'node-step',
                190,
                461,
                154,
                36,
                labels.stepShape ?? 'rect',
                labels.stepBox ?? '',
                getNodeClasses('node-step', step.activeNodeId, step.stateKind),
                { dashed: true }
              )}

              {renderActionBox('node-out', 190, 556, 160, 36, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="126" y="592" width="128" height="30" rx="15" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="190" y="607" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          {labels.kind === 'for-multi-if-loop' && (() => {
            const off = forMultiOff;
            const prepTop = mapY(53);
            const prepBot = mapY(87);
            const prepCy = (prepTop + prepBot) / 2;
            const loopY = mapY(100);
            const condTop = mapY(110);
            const condCy = mapY(140);
            const condBot = mapY(170);
            const p1Top = mapY(186);
            const p1Cy = mapY(204);
            const p1Bot = mapY(222);
            const cond2Top = mapY(200 + off);
            const cond2Cy = mapY(232 + off);
            const cond2Bot = mapY(264 + off);
            const trueBoxCy = trueItems.length > 1 ? cond2Cy + 22 : cond2Cy;
            const trueExitY = trueItems.length > 1 ? cond2Cy + 44 : cond2Cy;
            const cond3Top = mapY(294 + off);
            const cond3Cy = mapY(326 + off);
            const cond3Bot = mapY(358 + off);
            const c2BoxCy = c2Items.length > 1 ? cond3Cy + 22 : cond3Cy;
            const c2ExitY = c2Items.length > 1 ? cond3Cy + 44 : cond3Cy;
            const mergeY = mapY(386 + off);
            const stepTop = mapY(406 + off);
            const stepCy = mapY(424 + off);
            const stepBot = mapY(442 + off);
            const backY = mapY(464 + off);
            const exitY = mapY(486 + off);
            const outTop = mapY(504 + off);
            const outCy = mapY(522 + off);
            const outBot = mapY(540 + off);
            const endTop = mapY(557 + off);
            const endCy = mapY(572 + off);
            return (
              <>
                <line x1="185" y1="36" x2="185" y2={prepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="185" y1={prepBot} x2="185" y2={condTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {labels.proc1 ? (
                  <>
                    <line x1="185" y1={condBot} x2="185" y2={p1Top - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                    <line x1="185" y1={p1Bot} x2="185" y2={cond2Top - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                  </>
                ) : (
                  <line x1="185" y1={condBot} x2="185" y2={cond2Top - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                )}

                {/* Cond2 True -> node-true -> merge rail at x=416 */}
                <line x1="259" y1={cond2Cy} x2="281" y2={cond2Cy} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`401,${trueExitY} 416,${trueExitY} 416,${mergeY} 185,${mergeY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

                {/* Cond2 False -> Cond3 */}
                <line x1="185" y1={cond2Bot} x2="185" y2={cond3Top - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Cond3 True -> node-c2 -> merge rail at x=416 */}
                <line x1="259" y1={cond3Cy} x2="281" y2={cond3Cy} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`401,${c2ExitY} 416,${c2ExitY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

                {/* Cond3 False -> step */}
                <line x1="185" y1={cond3Bot} x2="185" y2={stepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Loop back */}
                <polyline points={`185,${stepBot} 185,${backY} 42,${backY} 42,${loopY} 181,${loopY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Exit rail */}
                <polyline points={`255,${condCy} 444,${condCy} 444,${exitY} 185,${exitY} 185,${outTop - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="185" y1={outBot} x2="185" y2={endTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <text x="220" y={condBot + 11} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                  ✓ Αληθής
                </text>
                <text x="318" y={condCy - 9} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                  ✕ Ψευδής
                </text>
                <text x="270" y={cond2Cy - 8} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                  ✓
                </text>
                <text x="166" y={cond2Bot + 14} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                  ✕
                </text>
                <text x="270" y={cond3Cy - 8} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                  ✓
                </text>
                <text x="166" y={cond3Bot + 15} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                  ✕
                </text>

                {renderTrail()}

                <rect id="node-start" x="121" y="8" width="128" height="28" rx="14" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
                <text x="185" y="22" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΑΡΧΗ
                </text>

                {renderActionBox('node-prep', 185, prepCy, 174, 34, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

                <polygon id="node-cond" points={`185,${condTop} 255,${condCy} 185,${condBot} 115,${condCy}`} className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(185, condCy, labels.cond1 ?? '')}

                {labels.proc1 && renderActionBox('node-proc1', 185, p1Cy, 152, 36, labels.proc1Shape ?? 'parallelogram', labels.proc1, getNodeClasses('node-proc1', step.activeNodeId, step.stateKind))}

                <polygon id="node-cond2" points={`185,${cond2Top} 259,${cond2Cy} 185,${cond2Bot} 111,${cond2Cy}`} className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(185, cond2Cy, labels.cond2 ?? '')}

                {renderActionBox('node-true', 342, trueBoxCy, 118, 36, labels.trueShape ?? 'rect', labels.trueBox ?? '', getNodeClasses('node-true', step.activeNodeId, step.stateKind))}

                <polygon id="node-cond3" points={`185,${cond3Top} 259,${cond3Cy} 185,${cond3Bot} 111,${cond3Cy}`} className={getNodeClasses('node-cond3', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(185, cond3Cy, labels.cond3 ?? '')}

                {renderActionBox('node-c2', 342, c2BoxCy, 118, 36, labels.c2Shape ?? 'rect', labels.c2Box ?? '', getNodeClasses('node-c2', step.activeNodeId, step.stateKind))}

                {renderActionBox(
                  'node-step',
                  185,
                  stepCy,
                  154,
                  36,
                  labels.stepShape ?? 'rect',
                  labels.stepBox ?? '',
                  getNodeClasses('node-step', step.activeNodeId, step.stateKind),
                  { dashed: labels.stepDashed !== false }
                )}

                {renderActionBox('node-out', 185, outCy, 174, 36, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

                <rect id="node-end" x="121" y={endTop} width="128" height="30" rx="15" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
                <text x="185" y={endCy} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΤΕΛΟΣ
                </text>
              </>
            );
          })()}

          {labels.kind === 'for-double-if-loop' && (() => {
            const prepTop = mapY(53);
            const prepBot = mapY(87);
            const prepCy = (prepTop + prepBot) / 2;
            const loopY = mapY(100);
            const condTop = mapY(110);
            const condCy = mapY(140);
            const condBot = mapY(170);
            const cond2Top = mapY(196);
            const cond2Cy = mapY(228);
            const cond2Bot = mapY(260);
            const trueBot = mapY(246);
            const merge1Y = mapY(276);
            const cond3Top = mapY(294);
            const cond3Cy = mapY(326);
            const cond3Bot = mapY(358);
            const c2Bot = mapY(344);
            const merge2Y = mapY(378);
            const stepTop = mapY(398);
            const stepCy = mapY(416);
            const stepBot = mapY(434);
            const backY = mapY(456);
            const exitY = mapY(478);
            const outTop = mapY(496);
            const outCy = mapY(514);
            const outBot = mapY(532);
            const endTop = mapY(551);
            const endCy = mapY(566);
            return (
              <>
                <line x1="185" y1="36" x2="185" y2={prepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="185" y1={prepBot} x2="185" y2={condTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="185" y1={condBot} x2="185" y2={cond2Top - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* First IF */}
                <line x1="259" y1={cond2Cy} x2="280" y2={cond2Cy} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`338,${trueBot} 338,${merge1Y} 185,${merge1Y}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                <line x1="185" y1={cond2Bot} x2="185" y2={cond3Top - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Second IF */}
                <line x1="259" y1={cond3Cy} x2="280" y2={cond3Cy} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`338,${c2Bot} 338,${merge2Y} 185,${merge2Y}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                <line x1="185" y1={cond3Bot} x2="185" y2={stepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Loop back & Exit */}
                <polyline points={`185,${stepBot} 185,${backY} 42,${backY} 42,${loopY} 181,${loopY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`255,${condCy} 430,${condCy} 430,${exitY} 185,${exitY} 185,${outTop - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="185" y1={outBot} x2="185" y2={endTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <text x="220" y={condBot + 11} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                  ✓ Αληθής
                </text>
                <text x="316" y={condCy - 9} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                  ✕ Ψευδής
                </text>
                <text x="270" y={cond2Cy - 8} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                  ✓
                </text>
                <text x="166" y={cond2Bot + 14} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                  ✕
                </text>
                <text x="270" y={cond3Cy - 8} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                  ✓
                </text>
                <text x="166" y={cond3Bot + 15} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                  ✕
                </text>

                {renderTrail()}

                <rect id="node-start" x="121" y="8" width="128" height="28" rx="14" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
                <text x="185" y="22" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΑΡΧΗ
                </text>

                {renderActionBox('node-prep', 185, prepCy, 174, 34, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

                <polygon id="node-cond" points={`185,${condTop} 255,${condCy} 185,${condBot} 115,${condCy}`} className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(185, condCy, labels.cond1 ?? '')}

                <polygon id="node-cond2" points={`185,${cond2Top} 259,${cond2Cy} 185,${cond2Bot} 111,${cond2Cy}`} className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(185, cond2Cy, labels.cond2 ?? '')}

                {renderActionBox('node-true', 338, cond2Cy, 112, 36, labels.trueShape ?? 'rect', labels.trueBox ?? '', getNodeClasses('node-true', step.activeNodeId, step.stateKind))}

                <polygon id="node-cond3" points={`185,${cond3Top} 259,${cond3Cy} 185,${cond3Bot} 111,${cond3Cy}`} className={getNodeClasses('node-cond3', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(185, cond3Cy, labels.cond3 ?? '')}

                {renderActionBox('node-c2', 338, cond3Cy, 112, 36, labels.c2Shape ?? 'rect', labels.c2Box ?? '', getNodeClasses('node-c2', step.activeNodeId, step.stateKind))}

                {renderActionBox(
                  'node-step',
                  185,
                  stepCy,
                  154,
                  36,
                  labels.stepShape ?? 'rect',
                  labels.stepBox ?? '',
                  getNodeClasses('node-step', step.activeNodeId, step.stateKind),
                  { dashed: true }
                )}

                {renderActionBox('node-out', 185, outCy, 174, 36, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

                <rect id="node-end" x="121" y={endTop} width="128" height="30" rx="15" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
                <text x="185" y={endCy} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΤΕΛΟΣ
                </text>
              </>
            );
          })()}

          {labels.kind === 'for-if-post-if-loop' && !labels.cond3 && (() => {
            const inOff = forIfPostInOff;
            const prepTop = mapY(47 + inOff);
            const prepBot = mapY(81 + inOff);
            const prepCy = (prepTop + prepBot) / 2;
            const loopY = mapY(92 + inOff);
            const condTop = mapY(102 + inOff);
            const condCy = mapY(132 + inOff);
            const condBot = mapY(162 + inOff);
            const cond2Top = mapY(184 + inOff);
            const cond2Cy = mapY(216 + inOff);
            const cond2Bot = mapY(248 + inOff);
            const trueBoxCy = trueItems.length > 1 ? cond2Cy + 22 : cond2Cy;
            const trueBotY = trueItems.length > 1 ? cond2Cy + 59 : cond2Cy + 19;
            const mergeY = mapY(274 + inOff);
            const stepTop = mapY(291 + inOff);
            const stepCy = mapY(308 + inOff);
            const stepBot = mapY(325 + inOff);
            const backY = mapY(344 + inOff);
            const exitY = mapY(366 + inOff);
            const postTop = mapY(380 + inOff);
            const postCy = mapY(410 + inOff);
            const postBot = mapY(440 + inOff);
            const hasPostFalse = Boolean(labels.postFalseBox);
            const postBoxCy = mapY((hasPostFalse ? 474 : 464) + inOff);
            const postBoxTop = postBoxCy - 18;
            const postBoxBot = postBoxCy + 18;
            const postMergeY = mapY((hasPostFalse ? 512 : 502) + inOff);
            const endTop = mapY((hasPostFalse ? 528 : 518) + inOff);
            const endCy = mapY((hasPostFalse ? 542 : 532) + inOff);
            return (
              <>
                {forIfHasInput ? (
                  <>
                    <line x1="185" y1="34" x2="185" y2="45" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                    <line x1="185" y1="81" x2="185" y2={prepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                  </>
                ) : (
                  <line x1="185" y1="34" x2="185" y2={prepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                )}
                <line x1="185" y1={prepBot} x2="185" y2={condTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="185" y1={condBot} x2="185" y2={cond2Top - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Inner IF */}
                <line x1="261" y1={cond2Cy} x2="277" y2={cond2Cy} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`340,${trueBotY} 340,${mergeY} 185,${mergeY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                <line x1="185" y1={cond2Bot} x2="185" y2={stepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Loop back & Exit to Post-IF */}
                <polyline points={`185,${stepBot} 185,${backY} 42,${backY} 42,${loopY} 181,${loopY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`255,${condCy} 432,${condCy} 432,${exitY} 185,${exitY} 185,${postTop - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {hasPostFalse ? (
                  <>
                    <polyline points={`255,${postCy} 316,${postCy} 316,${postBoxTop - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                    <polyline points={`115,${postCy} 96,${postCy} 96,${postBoxTop - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                    <polyline points={`316,${postBoxBot} 316,${postMergeY} 185,${postMergeY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                    <polyline points={`96,${postBoxBot} 96,${postMergeY} 185,${postMergeY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                    <line x1="185" y1={postMergeY} x2="185" y2={endTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                    <text x="292" y={postCy - 9} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                      ✓ Αληθής
                    </text>
                    <text x="90" y={postCy - 9} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                      ✕ Ψευδής
                    </text>
                  </>
                ) : (
                  <>
                    <polyline points={`255,${postCy} 334,${postCy} 334,${postBoxTop - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                    <polyline points={`334,${postBoxBot} 334,${postMergeY} 185,${postMergeY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                    <line x1="185" y1={postBot} x2="185" y2={endTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                    <text x="298" y={postCy - 9} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                      ✓ Αληθής
                    </text>
                    <text x="148" y={postBot + 22} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                      ✕ Ψευδής
                    </text>
                  </>
                )}

                <text x="220" y={condBot + 11} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                  ✓ Αληθής
                </text>
                <text x="316" y={condCy - 9} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                  ✕ Ψευδής
                </text>
                <text x="270" y={cond2Cy - 8} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                  ✓
                </text>
                <text x="166" y={cond2Bot + 15} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                  ✕
                </text>

                {renderTrail()}

                <rect id="node-start" x="121" y="6" width="128" height="28" rx="14" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
                <text x="185" y="20" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΑΡΧΗ
                </text>

                {forIfHasInput && renderActionBox('node-input', 185, 64, 166, 34, 'parallelogram', labels.input ?? '', getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

                {renderActionBox('node-prep', 185, prepCy, 168, 34, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

                <polygon id="node-cond" points={`185,${condTop} 255,${condCy} 185,${condBot} 115,${condCy}`} className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(185, condCy, labels.cond1 ?? '')}

                <polygon id="node-cond2" points={`185,${cond2Top} 261,${cond2Cy} 185,${cond2Bot} 109,${cond2Cy}`} className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(185, cond2Cy, labels.cond2 ?? '')}

                {renderActionBox('node-true', 340, trueBoxCy, 122, 36, labels.trueShape ?? 'rect', labels.trueBox ?? '', getNodeClasses('node-true', step.activeNodeId, step.stateKind))}

                {renderActionBox(
                  'node-step',
                  185,
                  stepCy,
                  154,
                  34,
                  labels.stepShape ?? 'rect',
                  labels.stepBox ?? '',
                  getNodeClasses('node-step', step.activeNodeId, step.stateKind),
                  { dashed: true }
                )}

                <polygon id="node-post-cond" points={`185,${postTop} 255,${postCy} 185,${postBot} 115,${postCy}`} className={getNodeClasses('node-post-cond', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(185, postCy, labels.postCond ?? '')}

                {renderActionBox(
                  'node-post-true',
                  hasPostFalse ? 316 : 334,
                  postBoxCy,
                  134,
                  36,
                  labels.postTrueShape ?? 'parallelogram',
                  labels.postTrueBox ?? '',
                  getNodeClasses('node-post-true', step.activeNodeId, step.stateKind)
                )}

                {hasPostFalse &&
                  renderActionBox(
                    'node-post-false',
                    96,
                    postBoxCy,
                    150,
                    36,
                    labels.postFalseShape ?? 'parallelogram',
                    labels.postFalseBox ?? '',
                    getNodeClasses('node-post-false', step.activeNodeId, step.stateKind)
                  )}

                <rect id="node-end" x="121" y={endTop} width="128" height="28" rx="14" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
                <text x="185" y={endCy} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΤΕΛΟΣ
                </text>
              </>
            );
          })()}

          {labels.kind === 'for-if-post-if-loop' && Boolean(labels.cond3) && (() => {
            const prepTop = mapY(47);
            const prepBot = mapY(81);
            const prepCy = (prepTop + prepBot) / 2;
            const loopY = mapY(92);
            const condTop = mapY(100);
            const condCy = mapY(130);
            const condBot = mapY(160);
            const cond2Top = mapY(180);
            const cond2Cy = mapY(212);
            const cond2Bot = mapY(244);
            const cond3Top = mapY(232);
            const cond3Cy = mapY(268);
            const cond3Bot = mapY(304);
            const trueTop = mapY(330);
            const trueBot = mapY(366);
            const trueCy = (trueTop + trueBot) / 2;
            const mergeY = mapY(386);
            const stepTop = mapY(397);
            const stepCy = mapY(414);
            const stepBot = mapY(431);
            const backY = mapY(450);
            const exitY = mapY(470);
            const postTop = mapY(484);
            const postCy = mapY(512);
            const postBot = mapY(540);
            const postMergeY = mapY(560);
            const endTop = mapY(578);
            const endCy = mapY(592);
            return (
              <>
                <line x1="176" y1="34" x2="176" y2={prepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="176" y1={prepBot} x2="176" y2={condTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="176" y1={condBot} x2="176" y2={cond2Top - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Outer inner-IF (cond2) True -> cond3; False -> step */}
                <polyline points={`254,${cond2Cy} 336,${cond2Cy} 336,${cond3Top - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="176" y1={cond2Bot} x2="176" y2={stepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Nested IF (cond3) True -> node-true -> merge; False -> inner rail -> merge */}
                <line x1="336" y1={cond3Bot} x2="336" y2={trueTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`336,${trueBot} 336,${mergeY} 176,${mergeY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                <polyline points={`248,${cond3Cy} 216,${cond3Cy} 216,${mergeY} 176,${mergeY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />

                {/* Loop back & Exit to post-IF */}
                <polyline points={`176,${stepBot} 176,${backY} 38,${backY} 38,${loopY} 172,${loopY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`246,${condCy} 454,${condCy} 454,${exitY} 176,${exitY} 176,${postTop - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                {/* Post-IF */}
                <line x1="246" y1={postCy} x2="270" y2={postCy} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`336,${postCy + 18} 336,${postMergeY} 176,${postMergeY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                <line x1="176" y1={postBot} x2="176" y2={endTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <text x="212" y={condBot + 11} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                  ✓ Αληθής
                </text>
                <text x="316" y={condCy - 9} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                  ✕ Ψευδής
                </text>
                <text x="296" y={cond2Cy - 9} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                  ✓ Αληθής
                </text>
                <text x="144" y={cond2Bot + 24} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                  ✕ Ψευδής
                </text>
                <text x="356" y={cond3Bot + 14} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                  ✓
                </text>
                <text x="234" y={cond3Cy - 8} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                  ✕
                </text>
                <text x="258" y={postCy - 8} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11.5px] font-bold">
                  ✓
                </text>
                <text x="158" y={postBot + 16} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                  ✕
                </text>

                {renderTrail()}

                <rect id="node-start" x="112" y="6" width="128" height="28" rx="14" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
                <text x="176" y="20" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΑΡΧΗ
                </text>

                {renderActionBox('node-prep', 176, prepCy, 174, 34, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

                <polygon id="node-cond" points={`176,${condTop} 246,${condCy} 176,${condBot} 106,${condCy}`} className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(176, condCy, labels.cond1 ?? '')}

                <polygon id="node-cond2" points={`176,${cond2Top} 254,${cond2Cy} 176,${cond2Bot} 98,${cond2Cy}`} className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(176, cond2Cy, labels.cond2 ?? '')}

                <polygon id="node-cond3" points={`336,${cond3Top} 424,${cond3Cy} 336,${cond3Bot} 248,${cond3Cy}`} className={getNodeClasses('node-cond3', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(336, cond3Cy, labels.cond3 ?? '')}

                {renderActionBox('node-true', 336, trueCy, 136, 36, labels.trueShape ?? 'rect', labels.trueBox ?? '', getNodeClasses('node-true', step.activeNodeId, step.stateKind))}

                {renderActionBox(
                  'node-step',
                  176,
                  stepCy,
                  150,
                  34,
                  labels.stepShape ?? 'rect',
                  labels.stepBox ?? '',
                  getNodeClasses('node-step', step.activeNodeId, step.stateKind),
                  { dashed: true }
                )}

                <polygon id="node-post-cond" points={`176,${postTop} 246,${postCy} 176,${postBot} 106,${postCy}`} className={getNodeClasses('node-post-cond', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(176, postCy, labels.postCond ?? '')}

                {renderActionBox('node-post-true', 336, postCy, 128, 36, labels.postTrueShape ?? 'parallelogram', labels.postTrueBox ?? '', getNodeClasses('node-post-true', step.activeNodeId, step.stateKind))}

                <rect id="node-end" x="112" y={endTop} width="128" height="28" rx="14" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
                <text x="176" y={endCy} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΤΕΛΟΣ
                </text>
              </>
            );
          })()}

          {labels.kind === 'while-post-if-loop' && (() => {
            const prepTop = mapY(55);
            const prepBot = mapY(89);
            const prepCy = (prepTop + prepBot) / 2;
            const loopY = mapY(102);
            const condTop = mapY(112);
            const condCy = mapY(146);
            const condBot = mapY(180);
            const bodyTop = mapY(210);
            const bodyCy = mapY(228);
            const bodyBot = mapY(246);
            const stepTop = mapY(270);
            const stepCy = mapY(288);
            const stepBot = mapY(306);
            const backY = mapY(330);
            const exitY = mapY(354);
            const postTop = mapY(372);
            const postCy = mapY(404);
            const postBot = mapY(436);
            const postBoxTop = mapY(438);
            const postBoxCy = mapY(456);
            const postBoxBot = mapY(474);
            const postMergeY = mapY(496);
            const endTop = mapY(515);
            const endCy = mapY(530);
            return (
              <>
                <line x1="190" y1="36" x2="190" y2={prepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="190" y1={prepBot} x2="190" y2={condTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="190" y1={condBot} x2="190" y2={bodyTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <line x1="190" y1={bodyBot} x2="190" y2={stepTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <polyline points={`190,${stepBot} 190,${backY} 46,${backY} 46,${loopY} 186,${loopY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`276,${condCy} 408,${condCy} 408,${exitY} 190,${exitY} 190,${postTop - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <polyline points={`262,${postCy} 334,${postCy} 334,${postBoxTop - 2}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                <polyline points={`334,${postBoxBot} 334,${postMergeY} 190,${postMergeY}`} fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" />
                <line x1="190" y1={postBot} x2="190" y2={endTop - 2} className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

                <text x="228" y={condBot + 14} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                  ✓ Αληθής
                </text>
                <text x="326" y={condCy - 10} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                  ✕ Ψευδής
                </text>
                <text x="304" y={postCy - 10} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                  ✓ Αληθής
                </text>
                <text x="150" y={postBot + 24} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                  ✕ Ψευδής
                </text>

                {renderTrail()}

                <rect id="node-start" x="126" y="8" width="128" height="28" rx="14" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
                <text x="190" y="22" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΑΡΧΗ
                </text>

                {renderActionBox('node-prep', 190, prepCy, 168, 34, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

                <polygon id="node-cond" points={`190,${condTop} 276,${condCy} 190,${condBot} 104,${condCy}`} className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(190, condCy, labels.cond1 ?? '')}

                {renderActionBox('node-body', 190, bodyCy, 168, 36, labels.bodyShape ?? 'rect', labels.bodyBox ?? '', getNodeClasses('node-body', step.activeNodeId, step.stateKind))}

                {renderActionBox('node-step', 190, stepCy, 168, 36, labels.stepShape ?? 'rect', labels.stepBox ?? '', getNodeClasses('node-step', step.activeNodeId, step.stateKind))}

                <polygon id="node-post-cond" points={`190,${postTop} 262,${postCy} 190,${postBot} 118,${postCy}`} className={getNodeClasses('node-post-cond', step.activeNodeId, step.stateKind)} />
                {renderDiamondLabel(190, postCy, labels.postCond ?? '')}

                {renderActionBox('node-post-true', 334, postBoxCy, 156, 36, labels.postTrueShape ?? 'parallelogram', labels.postTrueBox ?? '', getNodeClasses('node-post-true', step.activeNodeId, step.stateKind))}

                <rect id="node-end" x="126" y={endTop} width="128" height="30" rx="15" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
                <text x="190" y={endCy} textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                  ΤΕΛΟΣ
                </text>
              </>
            );
          })()}

          {labels.kind === 'for-repeat-loop' && (
            <>
              <line x1="225" y1="38" x2="225" y2="53" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="225" y1="89" x2="225" y2="113" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Outer Cond True -> Inner Repeat Body -> Inner Cond2 */}
              <line x1="225" y1="177" x2="225" y2="211" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="225" y1="251" x2="225" y2="269" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Inner Cond2 False -> Inner left loop-back rail above body */}
              <polyline points="133,312 82,312 82,200 221,200" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Inner Cond2 True -> Outer Step */}
              <line x1="225" y1="353" x2="225" y2="385" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Outer Step -> Outer far-left loop-back rail above Outer Cond */}
              <polyline points="225,425 225,448 42,448 42,104 221,104" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Outer Cond False -> Right exit rail -> Out -> End */}
              <polyline points="299,146 398,146 398,474 225,474 225,493" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="225" y1="533" x2="225" y2="554" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              <text x="266" y="189" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                ✓ Αληθής
              </text>
              <text x="348" y="136" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">
                ✕ Ψευδής
              </text>
              <text x="120" y="297" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11.5px] font-bold">
                ✕ Ψευδής
              </text>
              <text x="266" y="372" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
                ✓ Αληθής
              </text>

              {renderTrail()}

              <rect id="node-start" x="160" y="8" width="130" height="30" rx="15" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="225" y="23" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                ΑΡΧΗ
              </text>

              {renderActionBox('node-prep', 225, 72, 160, 34, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond" points="225,115 299,146 225,177 151,146" className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(225, 146, labels.cond1 ?? '')}

              {renderActionBox('node-body', 225, 232, 172, 38, labels.bodyShape ?? 'parallelogram', labels.bodyBox ?? '', getNodeClasses('node-body', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond2" points="225,271 317,312 225,353 133,312" className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
              {renderDiamondLabel(225, 312, labels.cond2 ?? '')}

              {renderActionBox(
                'node-step',
                225,
                406,
                160,
                38,
                labels.stepShape ?? 'rect',
                labels.stepBox ?? '',
                getNodeClasses('node-step', step.activeNodeId, step.stateKind),
                { dashed: true }
              )}

              {renderActionBox('node-out', 225, 514, 180, 38, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="160" y="556" width="130" height="32" rx="16" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="225" y="572" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          <circle
            ref={haloRef}
            r="13"
            fill={tokenFill}
            fillOpacity="0.26"
            style={{ opacity: hasToken ? 1 : 0 }}
          />
          <circle
            ref={tokenRef}
            r="7"
            fill={tokenFill}
            stroke="#ffffff"
            strokeWidth="2.5"
            style={{ opacity: hasToken ? 1 : 0 }}
          />
        </svg>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
        Οβάλ: Αρχή / Τέλος <span aria-hidden="true">·</span> Παραλληλόγραμμο: Είσοδος / Έξοδος{' '}
        <span aria-hidden="true">·</span> Ρόμβος: Συνθήκη <span aria-hidden="true">·</span> Ορθογώνιο: Επεξεργασία
      </p>
    </div>
  );
};
