import React, { useLayoutEffect, useRef } from 'react';
import type { BoxShape, FlowchartLabels, SimStep } from '../types/aepp';

interface FlowchartSvgProps {
  labels: FlowchartLabels;
  step: SimStep;
  animateToken: boolean;
  isPlaying: boolean;
}

function formatFlowLabel(text: string): string {
  return text.replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/<-/g, '←');
}

function getNodeClasses(
  nodeId: string,
  activeNodeId: string,
  stateKind: SimStep['stateKind']
) {
  const isActive = nodeId === activeNodeId;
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
  cls: string
) {
  const halfW = w / 2;
  const halfH = h / 2;
  const skew = 12;

  return (
    <g>
      {shape === 'parallelogram' ? (
        <polygon
          id={id}
          points={`${cx - halfW + skew},${cy - halfH} ${cx + halfW + skew},${cy - halfH} ${cx + halfW - skew},${cy + halfH} ${cx - halfW - skew},${cy + halfH}`}
          className={cls}
        />
      ) : (
        <rect
          id={id}
          x={cx - halfW}
          y={cy - halfH}
          width={w}
          height={h}
          rx="7"
          className={cls}
        />
      )}
      <text
        x={cx}
        y={cy}
        className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        {formatFlowLabel(label)}
      </text>
    </g>
  );
}

function renderDiamondLabel(cx: number, cy: number, rawText: string) {
  const lines = formatFlowLabel(rawText).split('\n');
  const maxLineLen = Math.max(...lines.map((l) => l.length));
  if (lines.length === 1) {
    const sizeCls = maxLineLen > 12 ? 'text-[10.5px]' : maxLineLen > 9 ? 'text-[12px]' : 'text-[14px]';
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
  const lineGap = lines.length >= 3 ? 12.5 : 13.5;
  const startY = cy - ((lines.length - 1) * lineGap) / 2;
  const sizeCls = lines.length >= 3 ? 'text-[9px]' : maxLineLen > 11 ? 'text-[10px]' : 'text-[11px]';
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
}) => {
  const tokenRef = useRef<SVGCircleElement | null>(null);
  const haloRef = useRef<SVGCircleElement | null>(null);
  const trailRef = useRef<SVGPolylineElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const tokenFill =
    step.stateKind === 'true' ? '#10b981' : step.stateKind === 'false' ? '#f43f5e' : '#0284c7';

  useLayoutEffect(() => {
    const token = tokenRef.current;
    const halo = haloRef.current;
    const trail = trailRef.current;
    if (!token) return;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const pts = step.path;
    if (!pts || pts.length === 0) return;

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

    // Place immediately at start before first paint so there is zero flicker
    if (trail) {
      trail.style.strokeDasharray = `${totalLen}`;
      trail.style.strokeDashoffset = `${totalLen}`;
    }
    setCirclePos(pts[0][0], pts[0][1]);
    setAlpha(1);

    const moveDur = Math.max(850, Math.min(1380, totalLen * 2.9));
    const startTime = performance.now();

    // Steady pacing so movement across the visible arrow shaft is smooth and readable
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
  }, [step, animateToken, isPlaying]);

  const trailPoints =
    step.path.length >= 2 ? step.path.map((p) => `${p[0]},${p[1]}`).join(' ') : '';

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
  const viewBox =
    labels.kind === 'sequence'
      ? hasProc3
        ? '72 2 256 448'
        : '72 2 256 380'
      : labels.kind === 'compound-if'
        ? '-14 2 486 442'
        : labels.kind === 'multi-if'
          ? '28 2 456 532'
          : labels.kind === 'select-case'
            ? '28 2 456 640'
            : labels.kind === 'repeat-loop'
              ? '38 2 322 528'
              : labels.kind === 'while-loop' || labels.kind === 'for-loop'
                ? '38 2 372 528'
                : '66 2 380 442';

  const ariaLabel =
    labels.kind === 'sequence'
      ? 'Διάγραμμα ροής δομής ακολουθίας'
      : labels.kind === 'compound-if'
        ? 'Διάγραμμα ροής σύνθετης δομής επιλογής'
        : labels.kind === 'multi-if'
          ? 'Διάγραμμα ροής πολλαπλής δομής επιλογής'
          : labels.kind === 'select-case'
            ? 'Διάγραμμα ροής δομής ΕΠΙΛΕΞΕ'
            : labels.kind === 'while-loop'
              ? 'Διάγραμμα ροής δομής επανάληψης ΟΣΟ'
              : labels.kind === 'repeat-loop'
                ? 'Διάγραμμα ροής δομής επανάληψης ΜΕΧΡΙΣ_ΟΤΟΥ'
                : labels.kind === 'for-loop'
                  ? 'Διάγραμμα ροής δομής επανάληψης ΓΙΑ'
                  : 'Διάγραμμα ροής απλής δομής επιλογής';

  return (
    <div className="flex-1 flex flex-col gap-1.5 min-w-0">
      <div className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 px-2 pt-3 pb-3 flex items-start justify-center min-w-0">
        <svg
          viewBox={viewBox}
          className="w-full max-w-[640px] max-h-[680px] h-auto block"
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
              <text x="215" y="190" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                {formatFlowLabel(labels.cond1 ?? '')}
              </text>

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
              {(() => {
                const condLines = formatFlowLabel(labels.cond1 ?? '').split('\n');
                if (condLines.length === 1) {
                  return (
                    <text x="230" y="182" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                      {condLines[0]}
                    </text>
                  );
                }
                const lineGap = condLines.length >= 3 ? 12.5 : 14;
                const startY = 182 - ((condLines.length - 1) * lineGap) / 2;
                return (
                  <text
                    x="230"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className={`fill-slate-900 dark:fill-slate-100 font-semibold ${
                      condLines.length >= 3 ? 'text-[9px]' : 'text-[11px]'
                    }`}
                  >
                    {condLines.map((line, i) => (
                      <tspan key={i} x="230" y={startY + i * lineGap}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                );
              })()}

              {renderActionBox('node-true', 365, 253, 178, 54, labels.trueShape ?? 'rect', labels.trueBox ?? '', getNodeClasses('node-true', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-false', 95, 253, 184, 54, labels.falseShape ?? 'rect', labels.falseBox ?? '', getNodeClasses('node-false', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-out', 230, 364, 192, 48, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="156" y="401" width="148" height="38" rx="19" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="230" y="420" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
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
              <text x="148" y="176" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                {formatFlowLabel(labels.cond1 ?? '')}
              </text>

              {renderActionBox('node-b1', 362, 176, 178, 50, labels.b1Shape ?? 'rect', labels.b1Box ?? '', getNodeClasses('node-b1', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond2" points="148,240 222,282 148,324 74,282" className={getNodeClasses('node-cond2', step.activeNodeId, step.stateKind)} />
              <text x="148" y="282" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                {formatFlowLabel(labels.cond2 ?? '')}
              </text>

              {renderActionBox('node-b2', 362, 282, 178, 50, labels.b2Shape ?? 'rect', labels.b2Box ?? '', getNodeClasses('node-b2', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-b3', 148, 372, 204, 48, labels.b3Shape ?? 'rect', labels.b3Box ?? '', getNodeClasses('node-b3', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-out', 148, 452, 188, 46, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="76" y="491" width="144" height="38" rx="19" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="148" y="510" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          {labels.kind === 'select-case' && (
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

          {(labels.kind === 'while-loop' || labels.kind === 'for-loop') && (
            <>
              {labels.input && labels.input.trim() ? (
                <>
                  <line x1="225" y1="40" x2="225" y2="56" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                  <line x1="225" y1="98" x2="225" y2="112" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                </>
              ) : (
                <line x1="225" y1="40" x2="225" y2="112" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              )}
              <line x1="225" y1="154" x2="225" y2="174" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond True -> Body -> Step */}
              <line x1="225" y1="252" x2="225" y2="275" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="225" y1="319" x2="225" y2="335" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Loop-back rail on left */}
              <polyline points="225,379 225,396 52,396 52,167 221,167" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond False -> Exit rail on right -> Out -> End */}
              <polyline points="308,214 398,214 398,418 225,418 225,436" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="225" y1="478" x2="225" y2="490" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              <text x="266" y="265" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[13px] font-bold">
                ✓ Αληθής
              </text>
              <text x="352" y="202" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[13px] font-bold">
                ✕ Ψευδής
              </text>

              {renderTrail()}

              <rect id="node-start" x="156" y="8" width="138" height="32" rx="16" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="225" y="24" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΑΡΧΗ
              </text>

              {labels.input && labels.input.trim() && renderActionBox('node-input', 225, 78, 188, 40, 'parallelogram', labels.input, getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-prep', 225, 134, 214, 40, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond" points="225,176 308,214 225,252 142,214" className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
              <text x="225" y="214" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                {formatFlowLabel(labels.cond1 ?? '')}
              </text>

              {renderActionBox('node-body', 225, 298, 228, 42, labels.bodyShape ?? 'rect', labels.bodyBox ?? '', getNodeClasses('node-body', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-step', 225, 358, 228, 42, labels.stepShape ?? 'rect', labels.stepBox ?? '', getNodeClasses('node-step', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-out', 225, 458, 188, 40, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="156" y="492" width="138" height="32" rx="16" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="225" y="508" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          {labels.kind === 'repeat-loop' && (
            <>
              {labels.input && labels.input.trim() ? (
                <>
                  <line x1="225" y1="40" x2="225" y2="56" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                  <line x1="225" y1="98" x2="225" y2="112" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
                </>
              ) : (
                <line x1="225" y1="40" x2="225" y2="112" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              )}
              <line x1="225" y1="154" x2="225" y2="191" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Body -> Step -> Cond */}
              <line x1="225" y1="235" x2="225" y2="251" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="225" y1="295" x2="225" y2="312" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond False -> Loop-back rail on left above Body */}
              <polyline points="142,352 52,352 52,172 221,172" fill="none" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              {/* Cond True -> Out -> End */}
              <line x1="225" y1="390" x2="225" y2="434" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />
              <line x1="225" y1="476" x2="225" y2="490" className="stroke-slate-400 dark:stroke-slate-600 stroke-[2.2]" markerEnd="url(#aepp-arrow)" />

              <text x="97" y="339" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[13px] font-bold">
                ✕ Ψευδής
              </text>
              <text x="266" y="410" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[13px] font-bold">
                ✓ Αληθής
              </text>

              {renderTrail()}

              <rect id="node-start" x="156" y="8" width="138" height="32" rx="16" className={getNodeClasses('node-start', step.activeNodeId, step.stateKind)} />
              <text x="225" y="24" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΑΡΧΗ
              </text>

              {labels.input && labels.input.trim() && renderActionBox('node-input', 225, 78, 188, 40, 'parallelogram', labels.input, getNodeClasses('node-input', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-prep', 225, 134, 214, 40, labels.prepShape ?? 'rect', labels.prepBox ?? '', getNodeClasses('node-prep', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-body', 225, 214, 228, 42, labels.bodyShape ?? 'rect', labels.bodyBox ?? '', getNodeClasses('node-body', step.activeNodeId, step.stateKind))}

              {renderActionBox('node-step', 225, 274, 228, 42, labels.stepShape ?? 'rect', labels.stepBox ?? '', getNodeClasses('node-step', step.activeNodeId, step.stateKind))}

              <polygon id="node-cond" points="225,314 308,352 225,390 142,352" className={getNodeClasses('node-cond', step.activeNodeId, step.stateKind)} />
              <text x="225" y="352" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                {formatFlowLabel(labels.cond1 ?? '')}
              </text>

              {renderActionBox('node-out', 225, 456, 188, 40, 'parallelogram', labels.out, getNodeClasses('node-out', step.activeNodeId, step.stateKind))}

              <rect id="node-end" x="156" y="492" width="138" height="32" rx="16" className={getNodeClasses('node-end', step.activeNodeId, step.stateKind)} />
              <text x="225" y="508" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">
                ΤΕΛΟΣ
              </text>
            </>
          )}

          <circle
            ref={haloRef}
            r="13"
            fill={tokenFill}
            fillOpacity="0.26"
          />
          <circle
            ref={tokenRef}
            r="7"
            fill={tokenFill}
            stroke="#ffffff"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 text-center">
        Οβάλ: Αρχή / Τέλος <span aria-hidden="true">·</span> Παραλληλόγραμμο: Είσοδος / Έξοδος{' '}
        <span aria-hidden="true">·</span> Ρόμβος: Συνθήκη <span aria-hidden="true">·</span> Ορθογώνιο: Επεξεργασία
      </p>
    </div>
  );
};
