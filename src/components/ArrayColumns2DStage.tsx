import React, { useEffect, useRef } from 'react';
import { BarChart3 } from 'lucide-react';
import type { ArrayCellStatus, ArrayVisState, MatrixVisState } from '../types/aepp';

interface ArrayColumns2DStageProps {
  mode: '1d-seq-search' | '1d-bin-search' | '1d-bubble-sort' | '2d-bubble-sort';
  arrayState?: ArrayVisState;
  matrixState?: MatrixVisState;
  title?: string;
}

interface AnimBar {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  alpha: number;
  targetX: number;
  targetY: number;
  targetW: number;
  targetH: number;
  targetAlpha: number;
  valStr: string;
  status: ArrayCellStatus;
  hopPhase: number;
  hopAxis: 'y' | 'x';
  hopDir: number;
  rowSlot: number;
  colSlot: number;
}

interface AnimPointer {
  label: string;
  text: string;
  x: number;
  targetX: number;
  row: number;
  stackRank: number;
  color: string;
  textColor: string;
  colTopY: number;
}

interface PaletteColor {
  top: string;
  bottom: string;
  stroke: string;
  label: string;
}

const PALETTE: Record<ArrayCellStatus | 'default', PaletteColor> = {
  default: { top: '#38bdf8', bottom: '#0369a1', stroke: '#7dd3fc', label: '#e2e8f0' },
  active: { top: '#38bdf8', bottom: '#0284c7', stroke: '#bae6fd', label: '#ffffff' },
  compare: { top: '#fde047', bottom: '#ca8a04', stroke: '#fef08a', label: '#fef9c3' },
  swap: { top: '#fb923c', bottom: '#c2410c', stroke: '#fed7aa', label: '#ffedd5' },
  found: { top: '#4ade80', bottom: '#15803d', stroke: '#bbf7d0', label: '#dcfce7' },
  sorted: { top: '#34d399', bottom: '#047857', stroke: '#a7f3d0', label: '#d1fae5' },
  discarded: { top: '#334155', bottom: '#1e293b', stroke: '#475569', label: '#64748b' },
};

function damp(current: number, target: number, lambda: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

function getNumericMagnitude(val: number | string): number {
  if (typeof val === 'number' && !Number.isNaN(val)) return val;
  const n = Number(val);
  return Number.isNaN(n) ? 1 : n;
}

function pointerStyle(tone?: 'sky' | 'emerald' | 'amber' | 'rose'): {
  color: string;
  textColor: string;
} {
  switch (tone) {
    case 'emerald':
      return { color: '#10b981', textColor: '#022c22' };
    case 'amber':
      return { color: '#facc15', textColor: '#422006' };
    case 'rose':
      return { color: '#fb7185', textColor: '#ffffff' };
    default:
      return { color: '#38bdf8', textColor: '#082f49' };
  }
}

function drawRoundedTopBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export const ArrayColumns2DStage: React.FC<ArrayColumns2DStageProps> = ({
  mode,
  arrayState,
  matrixState,
  title = '2D Προβολή (Πλάνο από Μπροστά)',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const payloadRef = useRef({ mode, arrayState, matrixState });
  payloadRef.current = { mode, arrayState, matrixState };

  const syncRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const barsById = new Map<number, AnimBar>();
    const pointersByLabel = new Map<string, AnimPointer>();

    let width = Math.max(container.clientWidth, 320);
    let height = Math.max(container.clientHeight, 340);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      width = Math.max(container.clientWidth, 320);
      height = Math.max(container.clientHeight, 340);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resizeCanvas();

    let rafId: number | null = null;
    let disposed = false;
    let lastTime = performance.now();
    let needsRender = true;

    const scheduleFrame = () => {
      if (disposed || rafId !== null) return;
      rafId = window.requestAnimationFrame(drawFrame);
    };

    const computeTargets = () => {
      const { mode: curMode, arrayState: curArr, matrixState: curMat } = payloadRef.current;

      if (curMode === '2d-bubble-sort' && curMat) {
        pointersByLabel.clear();
        const { rows, cols, grid } = curMat;
        const allVals = grid.flat().map((c) => getNumericMagnitude(c.value));
        const minVal = Math.min(...allVals);
        const maxVal = Math.max(...allVals);
        const span = Math.max(1, maxVal - minVal);

        const padLeft = curMat.rowLabels || curMat.rowSummaries ? 86 : 56;
        const padRight = curMat.rowSummaries ? 64 : 22;
        const padTop = 26;
        const padBottom = 34;
        const plotW = Math.max(180, width - padLeft - padRight);
        const plotH = Math.max(200, height - padTop - padBottom);
        const shelfH = plotH / Math.max(1, rows);
        const maxBarH = Math.max(28, shelfH - 34);
        const slotW = plotW / Math.max(1, cols);
        const barW = Math.min(22, Math.max(10, slotW * 0.42));

        const seenIds = new Set<number>();

        for (let r = 0; r < rows; r++) {
          const baselineY = padTop + (r + 1) * shelfH - 12;
          for (let c = 0; c < cols; c++) {
            const cell = grid[r][c];
            seenIds.add(cell.id);
            const numVal = getNumericMagnitude(cell.value);
            const norm = maxVal === minVal ? 0.6 : (numVal - minVal) / span;
            const status = cell.status ?? 'default';
            const barH = Math.max(12, maxBarH * (0.24 + norm * 0.76));
            const targetX = padLeft + (c + 0.5) * slotW - barW / 2;
            const targetY = baselineY - barH;
            const targetAlpha = status === 'discarded' ? 0.28 : 1;
            const valStr = String(cell.value);

            const existing = barsById.get(cell.id);
            if (!existing) {
              barsById.set(cell.id, {
                id: cell.id,
                x: targetX,
                y: targetY,
                w: barW,
                h: barH,
                alpha: targetAlpha,
                targetX,
                targetY,
                targetW: barW,
                targetH: barH,
                targetAlpha,
                valStr,
                status,
                hopPhase: 0,
                hopAxis: 'y',
                hopDir: 0,
                rowSlot: r,
                colSlot: c,
              });
            } else {
              const dx = targetX - existing.targetX;
              const dy = targetY - existing.targetY;
              if (Math.abs(dx) > 4 && Math.abs(dy) < 6) {
                existing.hopPhase = 1;
                existing.hopAxis = 'y';
                existing.hopDir = -1;
              } else if (Math.abs(dy) > 10 && curMat.sortAxis !== 'row') {
                existing.hopPhase = 1;
                existing.hopAxis = 'x';
                existing.hopDir = dy > 0 ? 1 : -1;
              }
              existing.targetX = targetX;
              existing.targetY = targetY;
              existing.targetW = barW;
              existing.targetH = barH;
              existing.targetAlpha = targetAlpha;
              existing.valStr = valStr;
              existing.status = status;
              existing.rowSlot = r;
              existing.colSlot = c;
            }
          }
        }

        for (const id of Array.from(barsById.keys())) {
          if (!seenIds.has(id)) barsById.delete(id);
        }
      } else if (curArr) {
        const items = curArr.items;
        const count = Math.max(1, items.length);
        const nums = items.map((i) => getNumericMagnitude(i.value));
        const minVal = Math.min(...nums);
        const maxVal = Math.max(...nums);
        const span = Math.max(1, maxVal - minVal);

        const hasSecondary = Boolean(curArr.secondaryItems && curArr.secondaryArrayName);
        const padLeft = 24;
        const padRight = 24;
        const padTop = 64;
        const padBottom = hasSecondary ? 76 : 46;
        const plotW = Math.max(200, width - padLeft - padRight);
        const baselineY = height - padBottom;
        const maxBarH = Math.max(80, baselineY - padTop - 22);
        const slotW = plotW / count;
        const barW = Math.min(24, Math.max(9, slotW * 0.42));

        const seenIds = new Set<number>();
        const colTopMap = new Map<number, number>();

        items.forEach((item, idx) => {
          seenIds.add(item.id);
          const numVal = getNumericMagnitude(item.value);
          const norm = maxVal === minVal ? 0.6 : (numVal - minVal) / span;
          const status = item.status ?? 'default';
          const barH = Math.max(18, maxBarH * (0.18 + norm * 0.82));
          const lift = status === 'found' ? 14 : status === 'swap' ? 6 : 0;
          const targetX = padLeft + (idx + 0.5) * slotW - barW / 2;
          const targetY = baselineY - barH - lift;
          const targetAlpha = status === 'discarded' ? 0.24 : 1;
          const valStr = String(item.value);

          colTopMap.set(idx + 1, targetY);

          const existing = barsById.get(item.id);
          if (!existing) {
            barsById.set(item.id, {
              id: item.id,
              x: targetX,
              y: targetY,
              w: barW,
              h: barH,
              alpha: targetAlpha,
              targetX,
              targetY,
              targetW: barW,
              targetH: barH,
              targetAlpha,
              valStr,
              status,
              hopPhase: 0,
              hopAxis: 'y',
              hopDir: -1,
              rowSlot: 0,
              colSlot: idx,
            });
          } else {
            const dx = targetX - existing.targetX;
            if (Math.abs(dx) > 4) {
              existing.hopPhase = 1;
              existing.hopAxis = 'y';
              existing.hopDir = dx > 0 ? -1 : 1;
            }
            existing.targetX = targetX;
            existing.targetY = targetY;
            existing.targetW = barW;
            existing.targetH = barH;
            existing.targetAlpha = targetAlpha;
            existing.valStr = valStr;
            existing.status = status;
            existing.colSlot = idx;
          }
        });

        for (const id of Array.from(barsById.keys())) {
          if (!seenIds.has(id)) barsById.delete(id);
        }

        // Update 1D pointers
        const pointers = curArr.pointers ?? [];
        const activeLabels = new Set(pointers.map((p) => p.label));
        pointers.forEach((ptr, pIdx) => {
          const clampedIdx = Math.max(1, Math.min(count, ptr.index));
          const targetX = padLeft + (clampedIdx - 0.5) * slotW;
          const stackRank = pointers
            .slice(0, pIdx)
            .filter((o) => Math.max(1, Math.min(count, o.index)) === clampedIdx).length;
          const sty = pointerStyle(ptr.tone);
          const colTopY = colTopMap.get(clampedIdx) ?? baselineY - 40;
          const text = `${ptr.label}=${ptr.index}`;

          const existingPtr = pointersByLabel.get(ptr.label);
          if (!existingPtr) {
            pointersByLabel.set(ptr.label, {
              label: ptr.label,
              text,
              x: targetX,
              targetX,
              row: clampedIdx,
              stackRank,
              color: sty.color,
              textColor: sty.textColor,
              colTopY,
            });
          } else {
            existingPtr.text = text;
            existingPtr.targetX = targetX;
            existingPtr.row = clampedIdx;
            existingPtr.stackRank = stackRank;
            existingPtr.color = sty.color;
            existingPtr.textColor = sty.textColor;
            existingPtr.colTopY = colTopY;
          }
        });

        for (const lbl of Array.from(pointersByLabel.keys())) {
          if (!activeLabels.has(lbl)) pointersByLabel.delete(lbl);
        }
      }

      needsRender = true;
      scheduleFrame();
    };

    syncRef.current = computeTargets;

    const drawFrame = (now: number) => {
      rafId = null;
      if (disposed) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      let moving = false;

      barsById.forEach((bar) => {
        bar.x = damp(bar.x, bar.targetX, 14, dt);
        bar.y = damp(bar.y, bar.targetY, 14, dt);
        bar.w = damp(bar.w, bar.targetW, 14, dt);
        bar.h = damp(bar.h, bar.targetH, 14, dt);
        bar.alpha = damp(bar.alpha, bar.targetAlpha, 12, dt);

        if (bar.hopPhase > 0.004) {
          bar.hopPhase = Math.max(0, bar.hopPhase - dt * 2.8);
          moving = true;
        }
        if (
          Math.abs(bar.x - bar.targetX) > 0.25 ||
          Math.abs(bar.y - bar.targetY) > 0.25 ||
          Math.abs(bar.h - bar.targetH) > 0.25 ||
          Math.abs(bar.alpha - bar.targetAlpha) > 0.01
        ) {
          moving = true;
        }
      });

      pointersByLabel.forEach((ptr) => {
        ptr.x = damp(ptr.x, ptr.targetX, 14, dt);
        if (Math.abs(ptr.x - ptr.targetX) > 0.3) {
          moving = true;
        }
      });

      ctx.save();
      ctx.scale(dpr, dpr);

      // Deep observatory canvas background
      ctx.fillStyle = '#080e1c';
      ctx.fillRect(0, 0, width, height);

      const { mode: curMode, arrayState: curArr, matrixState: curMat } = payloadRef.current;

      if (curMode === '2d-bubble-sort' && curMat) {
        const { rows, cols } = curMat;
        const padLeft = curMat.rowLabels || curMat.rowSummaries ? 86 : 56;
        const padRight = curMat.rowSummaries ? 64 : 22;
        const padTop = 26;
        const padBottom = 34;
        const plotW = Math.max(180, width - padLeft - padRight);
        const plotH = Math.max(200, height - padTop - padBottom);
        const shelfH = plotH / Math.max(1, rows);
        const slotW = plotW / Math.max(1, cols);

        // Column guide lines
        ctx.strokeStyle = 'rgba(30, 58, 95, 0.35)';
        ctx.lineWidth = 1;
        for (let c = 0; c < cols; c++) {
          const cx = padLeft + (c + 0.5) * slotW;
          ctx.beginPath();
          ctx.moveTo(cx, padTop);
          ctx.lineTo(cx, height - padBottom + 6);
          ctx.stroke();

          ctx.fillStyle = '#64748b';
          ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillText(`[,${c + 1}]`, cx, height - padBottom + 10);
        }

        // Row shelves & baselines
        for (let r = 0; r < rows; r++) {
          const baselineY = padTop + (r + 1) * shelfH - 12;
          const isRowSwap =
            curMat.swapped && curMat.swapRows && (curMat.swapRows[0] === r + 1 || curMat.swapRows[1] === r + 1);
          const isActiveRow = curMat.activeRow === r + 1;

          if (isRowSwap || isActiveRow) {
            ctx.fillStyle = isRowSwap ? 'rgba(245, 158, 11, 0.08)' : 'rgba(56, 189, 248, 0.06)';
            ctx.fillRect(padLeft - 6, padTop + r * shelfH + 2, plotW + 12, shelfH - 6);
          }

          ctx.strokeStyle = isRowSwap ? 'rgba(251, 146, 60, 0.6)' : 'rgba(51, 65, 85, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(padLeft - 4, baselineY);
          ctx.lineTo(padLeft + plotW + 4, baselineY);
          ctx.stroke();

          // Row label on the left
          ctx.fillStyle = isActiveRow || isRowSwap ? '#7dd3fc' : '#94a3b8';
          ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.textAlign = 'right';
          ctx.textBaseline = 'middle';
          const rLbl = curMat.rowLabels?.[r] ? `${curMat.rowLabels[r]}` : `i=${r + 1}`;
          ctx.fillText(rLbl, padLeft - 12, baselineY - shelfH * 0.34);

          if (curMat.rowSummaries) {
            ctx.fillStyle = '#38bdf8';
            ctx.textAlign = 'left';
            ctx.fillText(
              `${curMat.rowSummaryLabel ? '' : 'Σ='}${curMat.rowSummaries[r]}`,
              padLeft + plotW + 12,
              baselineY - shelfH * 0.34
            );
          }
        }

        // Draw bars
        barsById.forEach((bar) => {
          const hop = Math.sin(bar.hopPhase * Math.PI);
          const drawX = bar.x + (bar.hopAxis === 'x' ? bar.hopDir * hop * 12 : 0);
          const drawY = bar.y + (bar.hopAxis === 'y' ? bar.hopDir * hop * 14 : 0);
          const pal = PALETTE[bar.status];

          ctx.save();
          ctx.globalAlpha = bar.alpha;

          const grad = ctx.createLinearGradient(0, drawY, 0, drawY + bar.h);
          grad.addColorStop(0, pal.top);
          grad.addColorStop(1, pal.bottom);
          ctx.fillStyle = grad;
          drawRoundedTopBar(ctx, drawX, drawY, bar.w, bar.h, 4);
          ctx.fill();

          if (bar.status === 'compare' || bar.status === 'swap' || bar.status === 'active') {
            ctx.strokeStyle = pal.stroke;
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          ctx.fillStyle = pal.label;
          ctx.font = `700 ${bar.w < 15 ? 9 : 10.5}px ui-monospace, SFMono-Regular, Menlo, monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(bar.valStr, drawX + bar.w / 2, drawY - 3);
          ctx.restore();
        });
      } else if (curArr) {
        const items = curArr.items;
        const count = Math.max(1, items.length);
        const hasSecondary = Boolean(curArr.secondaryItems && curArr.secondaryArrayName);
        const padLeft = 24;
        const padRight = 24;
        const padTop = 64;
        const padBottom = hasSecondary ? 76 : 46;
        const plotW = Math.max(200, width - padLeft - padRight);
        const baselineY = height - padBottom;
        const maxBarH = Math.max(80, baselineY - padTop - 22);
        const slotW = plotW / count;

        // Horizontal reference grid lines
        ctx.strokeStyle = 'rgba(30, 41, 59, 0.75)';
        ctx.lineWidth = 1;
        [0.25, 0.5, 0.75, 1].forEach((frac) => {
          const gy = baselineY - maxBarH * frac;
          ctx.beginPath();
          ctx.moveTo(padLeft, gy);
          ctx.lineTo(padLeft + plotW, gy);
          ctx.stroke();
        });

        // Target numeric guide line for sequential/binary search
        if (typeof curArr.target === 'number' && !Number.isNaN(curArr.target)) {
          const nums = items.map((i) => getNumericMagnitude(i.value));
          const minVal = Math.min(...nums);
          const maxVal = Math.max(...nums);
          const span = Math.max(1, maxVal - minVal);
          if (curArr.target >= minVal && curArr.target <= maxVal) {
            const norm = maxVal === minVal ? 0.6 : (curArr.target - minVal) / span;
            const targetBarH = Math.max(18, maxBarH * (0.18 + norm * 0.82));
            const ty = baselineY - targetBarH;
            ctx.save();
            ctx.setLineDash([5, 5]);
            ctx.strokeStyle = 'rgba(74, 222, 128, 0.55)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(padLeft, ty);
            ctx.lineTo(padLeft + plotW, ty);
            ctx.stroke();
            ctx.fillStyle = '#4ade80';
            ctx.font = '600 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'bottom';
            ctx.fillText(`στόχος=${curArr.target}`, padLeft + plotW - 2, ty - 3);
            ctx.restore();
          }
        }

        // Main floor baseline
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(padLeft - 4, baselineY);
        ctx.lineTo(padLeft + plotW + 4, baselineY);
        ctx.stroke();

        // Draw columns (sorted so active/swap bars render on top!)
        const orderedBars = Array.from(barsById.values()).sort((a, b) => {
          const score = (s: ArrayCellStatus) => (s === 'swap' ? 3 : s === 'compare' || s === 'found' ? 2 : 1);
          return score(a.status) - score(b.status);
        });

        orderedBars.forEach((bar) => {
          const hop = Math.sin(bar.hopPhase * Math.PI);
          const drawX = bar.x;
          const drawY = bar.y - hop * 22;
          const pal = PALETTE[bar.status];

          ctx.save();
          ctx.globalAlpha = bar.alpha;

          // Subtle glow behind active / found / swap column
          if (bar.status === 'found' || bar.status === 'swap' || bar.status === 'compare') {
            ctx.fillStyle =
              bar.status === 'found'
                ? 'rgba(34, 197, 94, 0.16)'
                : bar.status === 'swap'
                  ? 'rgba(249, 115, 22, 0.2)'
                  : 'rgba(250, 204, 21, 0.14)';
            drawRoundedTopBar(ctx, drawX - 3, drawY - 3, bar.w + 6, bar.h + 3, 6);
            ctx.fill();
          }

          const grad = ctx.createLinearGradient(0, drawY, 0, drawY + bar.h);
          grad.addColorStop(0, pal.top);
          grad.addColorStop(1, pal.bottom);
          ctx.fillStyle = grad;
          drawRoundedTopBar(ctx, drawX, drawY, bar.w, bar.h, 5);
          ctx.fill();

          ctx.strokeStyle = pal.stroke;
          ctx.lineWidth = bar.status === 'compare' || bar.status === 'swap' || bar.status === 'found' ? 1.8 : 0.8;
          ctx.stroke();

          // Crisp numeric value right above the column
          ctx.fillStyle = pal.label;
          ctx.font = `700 ${count > 12 ? 10.5 : 12}px ui-monospace, SFMono-Regular, Menlo, monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(bar.valStr, drawX + bar.w / 2, drawY - 5);

          ctx.restore();
        });

        // Swap connector arc between compared/swapped pair
        if (curArr.comparePair && curArr.swapped) {
          const [s1, s2] = curArr.comparePair;
          const x1 = padLeft + (s1 - 0.5) * slotW;
          const x2 = padLeft + (s2 - 0.5) * slotW;
          const midX = (x1 + x2) / 2;
          ctx.save();
          ctx.strokeStyle = '#fb923c';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x1, baselineY + 24);
          ctx.quadraticCurveTo(midX, baselineY + 38, x2, baselineY + 24);
          ctx.stroke();
          ctx.fillStyle = '#fdba74';
          ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillText('⇄', midX, baselineY + 30);
          ctx.restore();
        }

        // Index labels [1]..[N] along bottom
        for (let idx = 0; idx < count; idx++) {
          const cx = padLeft + (idx + 0.5) * slotW;
          const slot = idx + 1;
          const inPair = curArr.comparePair && (curArr.comparePair[0] === slot || curArr.comparePair[1] === slot);
          const itemStatus = items[idx]?.status;
          ctx.fillStyle = inPair
            ? '#fbbf24'
            : itemStatus === 'found' || itemStatus === 'sorted'
              ? '#34d399'
              : itemStatus === 'discarded'
                ? '#475569'
                : '#94a3b8';
          ctx.font = `${inPair ? '700' : '500'} ${count > 12 ? 10 : 11}px ui-monospace, SFMono-Regular, Menlo, monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillText(`${slot}`, cx, baselineY + 8);
        }

        // Secondary parallel array track (e.g., Τ[1..N] or Κ[1..N])
        if (curArr.secondaryItems && curArr.secondaryArrayName) {
          const secY = baselineY + 34;
          ctx.fillStyle = '#64748b';
          ctx.font = '700 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(`${curArr.secondaryArrayName}:`, 6, secY + 11);

          curArr.secondaryItems.forEach((sec, idx) => {
            const cx = padLeft + (idx + 0.5) * slotW;
            const boxW = Math.min(34, slotW - 4);
            const pal = PALETTE[sec.status ?? 'default'];
            ctx.save();
            ctx.globalAlpha = sec.status === 'discarded' ? 0.35 : 0.95;
            ctx.fillStyle = '#0f172a';
            drawRoundedRect(ctx, cx - boxW / 2, secY, boxW, 22, 4);
            ctx.fill();
            ctx.strokeStyle = pal.stroke;
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.fillStyle = pal.label;
            ctx.font = `600 ${count > 11 ? 9.5 : 10.5}px ui-monospace, SFMono-Regular, Menlo, monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(sec.value), cx, secY + 11.5);
            ctx.restore();
          });
        }

        // Sliding Pointers (αρχή, μέσο, τέλος, i, j-1, j)
        pointersByLabel.forEach((ptr) => {
          const tagY = 10 + ptr.stackRank * 21;
          ctx.font = '700 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          const textW = ctx.measureText(ptr.text).width;
          const tagW = textW + 12;
          const tagH = 18;
          const clampedCenterX = Math.max(tagW / 2 + 4, Math.min(width - tagW / 2 - 4, ptr.x));

          // Vertical dashed drop line from pointer badge to column top
          ctx.save();
          ctx.setLineDash([3, 3]);
          ctx.strokeStyle = ptr.color;
          ctx.globalAlpha = 0.55;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(ptr.x, tagY + tagH + 1);
          ctx.lineTo(ptr.x, Math.max(tagY + tagH + 4, ptr.colTopY - 20));
          ctx.stroke();
          ctx.restore();

          // Crisp pointer tag
          ctx.fillStyle = ptr.color;
          drawRoundedRect(ctx, clampedCenterX - tagW / 2, tagY, tagW, tagH, 4);
          ctx.fill();

          ctx.fillStyle = ptr.textColor;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(ptr.text, clampedCenterX, tagY + tagH / 2 + 0.5);
        });
      }

      ctx.restore();

      if (moving || needsRender) {
        needsRender = false;
        if (moving) {
          scheduleFrame();
        }
      }
    };

    const ro = new ResizeObserver(() => {
      resizeCanvas();
      computeTargets();
    });
    ro.observe(container);

    computeTargets();

    return () => {
      disposed = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    syncRef.current?.();
  }, [mode, arrayState, matrixState]);

  const stats = mode === '2d-bubble-sort' ? matrixState?.stats ?? [] : arrayState?.stats ?? [];
  const statusText = mode === '2d-bubble-sort' ? matrixState?.statusText : arrayState?.statusText;

  return (
    <div className="flex-1 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-sky-500 shrink-0" />
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">{title}</h2>
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          {mode === '2d-bubble-sort' && matrixState
            ? `${matrixState.arrayName}[1..${matrixState.rows}, 1..${matrixState.cols}]`
            : arrayState
              ? `${arrayState.arrayName}[1..${arrayState.items.length}]`
              : ''}
        </span>
      </div>

      {/* Live Status & Metrics Strip */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-medium text-slate-800 dark:text-slate-200">
          {statusText ?? 'Αναμονή εκτέλεσης βήματος.'}
        </span>
        {stats.length > 0 && (
          <div className="flex flex-wrap items-center gap-3 font-mono text-slate-500 dark:text-slate-400 tabular-nums">
            {stats.map((st) => (
              <span key={st.label}>
                {st.label}:{' '}
                <strong className="text-sky-700 dark:text-sky-300">{st.value}</strong>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Unobstructed 2D Front-View Column Stage */}
      <div
        ref={containerRef}
        className="relative rounded-xl border border-slate-800 bg-[#080e1c] overflow-hidden h-[360px] sm:h-[400px]"
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          aria-label="Δισδιάστατη αναπαράσταση στηλών με πλάνο από μπροστά"
        />
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span>2D Κάθετες στήλες (πλάνο από μπροστά) · Ομαλή κίνηση βήμα προς βήμα</span>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" aria-hidden="true" />
            Ενεργό
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-sm bg-amber-400 inline-block" aria-hidden="true" />
            {mode === '1d-bubble-sort' || mode === '2d-bubble-sort'
              ? 'Σύγκριση / Αντιμετάθεση ⇄'
              : 'Έλεγχος'}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" aria-hidden="true" />
            {mode === '1d-seq-search' || mode === '1d-bin-search' ? 'Βρέθηκε ✓' : 'Ταξινομημένο ✓'}
          </span>
        </div>
      </div>
    </div>
  );
};
