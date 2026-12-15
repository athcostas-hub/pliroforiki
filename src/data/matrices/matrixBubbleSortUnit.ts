import type { ArrayCellStatus, CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { MATRIX_DUMMY_PATH, snapshotTokens, toMatrixTokens, type MatrixToken } from './matrixHelpers';

type SortVariant =
  | 'each-row-asc'
  | 'each-row-desc'
  | 'each-col-asc'
  | 'each-col-desc'
  | 'single-row-asc'
  | 'single-col-asc'
  | 'whole-rows-col1'
  | 'whole-rows-sum';

function makeMatrixBubbleEx(cfg: {
  id: string;
  title: string;
  summary: string;
  inputsSpec: CodeExample['inputsSpec'];
  presets: CodeExample['presets'];
  lines: string[];
  variant: SortVariant;
  initMatrix: (vals: Record<string, number>) => {
    grid: number[][];
    names?: string[];
  };
}): CodeExample {
  return {
    id: cfg.id,
    title: cfg.title,
    summary: cfg.summary,
    inputsSpec: cfg.inputsSpec,
    presets: cfg.presets,
    lines: cfg.lines,
    labels: { kind: 'matrix-stage', input: 'Δεδομένα 2D', out: 'Ταξινομημένος' },
    buildSteps(values) {
      const { grid, names } = cfg.initMatrix(values);
      const rows = grid.length;
      const cols = grid[0].length;
      const tokens: MatrixToken[][] = toMatrixTokens(grid);
      const rowIds = grid.map((_, idx) => idx + 1);
      const curNames = names ? [...names] : undefined;

      const sortAxis: 'row' | 'col' | 'whole-row' =
        cfg.variant === 'each-col-asc' ||
        cfg.variant === 'each-col-desc' ||
        cfg.variant === 'single-col-asc'
          ? 'col'
          : cfg.variant === 'whole-rows-col1' || cfg.variant === 'whole-rows-sum'
            ? 'whole-row'
            : 'row';

      let comps = 0;
      let swaps = 0;

      const rowSumsNow = () =>
        tokens.map((r) => r.reduce((acc, c) => acc + Number(c.value), 0));

      const startLineIdx = Math.max(0, cfg.lines.findIndex((l) => l.trim() === 'ΑΡΧΗ'));
      const steps: SimStep[] = [
        {
          lineIndex: startLineIdx,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { Συγκρ: 0, Αντιμετ: 0 },
          outputs: [],
          explanation: 'Αρχικός δισδιάστατος πίνακας πριν ξεκινήσει η ταξινόμηση φυσαλίδας.',
          matrixState: {
            arrayName: 'Α',
            rows,
            cols,
            grid: snapshotTokens(tokens),
            rowIds: [...rowIds],
            rowLabels: curNames ? [...curNames] : undefined,
            rowSummaries: cfg.variant === 'whole-rows-sum' ? rowSumsNow() : undefined,
            rowSummaryLabel: cfg.variant === 'whole-rows-sum' ? 'Σ[i]' : undefined,
            mode: 'bubble-sort',
            sortAxis,
            statusText: 'Αρχικός πίνακας — Έτοιμος για Bubble Sort (2D Κολώνες & Πίνακας)',
            stats: [
              { label: 'Συγκρίσεις', value: 0 },
              { label: 'Αντιμεταθέσεις', value: 0 },
            ],
          },
        },
      ];

      if (
        cfg.variant === 'each-row-asc' ||
        cfg.variant === 'each-row-desc' ||
        cfg.variant === 'single-row-asc'
      ) {
        const isDesc = cfg.variant === 'each-row-desc';
        const rowStart =
          cfg.variant === 'single-row-asc'
            ? Math.max(1, Math.min(rows, Math.trunc(values.γραμμή ?? 2)))
            : 1;
        const rowEnd = cfg.variant === 'single-row-asc' ? rowStart : rows;

        for (let r = rowStart; r <= rowEnd; r++) {
          for (let k = 2; k <= cols; k++) {
            for (let j = cols; j >= k; j--) {
              comps++;
              const a = Number(tokens[r - 1][j - 2].value);
              const b = Number(tokens[r - 1][j - 1].value);
              const needSwap = isDesc ? a < b : a > b;

              steps.push({
                lineIndex: 7,
                stateKind: needSwap ? 'true' : 'false',
                activeNodeId: 'node-body',
                condLabel: '',
                path: MATRIX_DUMMY_PATH,
                vars: { γρ: r, k, j, [`Α[${r},${j - 1}]`]: a, [`Α[${r},${j}]`]: b, Αντιμετ: swaps },
                outputs: [],
                explanation: needSwap
                  ? `Γραμμή ${r}: Α[${r},${j - 1}]=${a} ${isDesc ? '<' : '>'} Α[${r},${j}]=${b} → ΑΛΗΘΗΣ (αντιμετάθεση).`
                  : `Γραμμή ${r}: Α[${r},${j - 1}]=${a} ${isDesc ? '>=' : '<='} Α[${r},${j}]=${b} → Καμία αλλαγή.`,
                matrixState: {
                  arrayName: 'Α',
                  rows,
                  cols,
                  grid: snapshotTokens(tokens, (rr, cc): ArrayCellStatus => {
                    if (rr < r && cfg.variant !== 'single-row-asc') return 'sorted';
                    if (rr === r && (cc === j - 1 || cc === j)) return 'compare';
                    if (rr === r && cc < k - 1) return 'sorted';
                    if (rr !== r) return 'discarded';
                    return 'default';
                  }),
                  rowIds: [...rowIds],
                  activeRow: r,
                  activeCol: j,
                  compareCells: [
                    [r, j - 1],
                    [r, j],
                  ],
                  swapped: false,
                  mode: 'bubble-sort',
                  sortAxis: 'row',
                  statusText: `Γραμμή ${r}: σύγκριση [${r},${j - 1}]=${a} και [${r},${j}]=${b}`,
                  stats: [
                    { label: 'Γραμμή', value: r },
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                },
              });

              if (needSwap) {
                swaps++;
                const sw = tokens[r - 1][j - 2];
                tokens[r - 1][j - 2] = tokens[r - 1][j - 1];
                tokens[r - 1][j - 1] = sw;

                steps.push({
                  lineIndex: 8,
                  stateKind: 'true',
                  activeNodeId: 'node-body',
                  condLabel: '',
                  path: MATRIX_DUMMY_PATH,
                  vars: { γρ: r, k, j, temp: a, Αντιμετ: swaps },
                  outputs: [],
                  explanation: `Αντιμετάθεση Α[${r},${j - 1}] ⇄ Α[${r},${j}]: Το ${b} «ανεβαίνει» αριστερά.`,
                  matrixState: {
                    arrayName: 'Α',
                    rows,
                    cols,
                    grid: snapshotTokens(tokens, (rr, cc): ArrayCellStatus => {
                      if (rr < r && cfg.variant !== 'single-row-asc') return 'sorted';
                      if (rr === r && (cc === j - 1 || cc === j)) return 'swap';
                      if (rr === r && cc < k - 1) return 'sorted';
                      if (rr !== r) return 'discarded';
                      return 'default';
                    }),
                    rowIds: [...rowIds],
                    activeRow: r,
                    activeCol: j - 1,
                    compareCells: [
                      [r, j - 1],
                      [r, j],
                    ],
                    swapped: true,
                    mode: 'bubble-sort',
                    sortAxis: 'row',
                    statusText: `Αντιμετάθεση [${r},${j - 1}] ⇄ [${r},${j}]`,
                    stats: [
                      { label: 'Γραμμή', value: r },
                      { label: 'Συγκρίσεις', value: comps },
                      { label: 'Αντιμεταθέσεις', value: swaps },
                    ],
                  },
                });
              }
            }
          }
        }
      } else if (
        cfg.variant === 'each-col-asc' ||
        cfg.variant === 'each-col-desc' ||
        cfg.variant === 'single-col-asc'
      ) {
        const isDesc = cfg.variant === 'each-col-desc';
        const colStart =
          cfg.variant === 'single-col-asc'
            ? Math.max(1, Math.min(cols, Math.trunc(values.στήλη ?? 2)))
            : 1;
        const colEnd = cfg.variant === 'single-col-asc' ? colStart : cols;

        for (let c = colStart; c <= colEnd; c++) {
          for (let k = 2; k <= rows; k++) {
            for (let i = rows; i >= k; i--) {
              comps++;
              const a = Number(tokens[i - 2][c - 1].value);
              const b = Number(tokens[i - 1][c - 1].value);
              const needSwap = isDesc ? a < b : a > b;

              steps.push({
                lineIndex: 7,
                stateKind: needSwap ? 'true' : 'false',
                activeNodeId: 'node-body',
                condLabel: '',
                path: MATRIX_DUMMY_PATH,
                vars: { στ: c, k, i: i, [`Α[${i - 1},${c}]`]: a, [`Α[${i},${c}]`]: b, Αντιμετ: swaps },
                outputs: [],
                explanation: needSwap
                  ? `Στήλη ${c}: Α[${i - 1},${c}]=${a} ${isDesc ? '<' : '>'} Α[${i},${c}]=${b} → Αντιμετάθεση!`
                  : `Στήλη ${c}: Α[${i - 1},${c}]=${a} ${isDesc ? '>=' : '<='} Α[${i},${c}]=${b} → Σωστή σειρά.`,
                matrixState: {
                  arrayName: 'Α',
                  rows,
                  cols,
                  grid: snapshotTokens(tokens, (rr, cc): ArrayCellStatus => {
                    if (cc < c && cfg.variant !== 'single-col-asc') return 'sorted';
                    if (cc === c && (rr === i - 1 || rr === i)) return 'compare';
                    if (cc === c && rr < k - 1) return 'sorted';
                    if (cc !== c) return 'discarded';
                    return 'default';
                  }),
                  rowIds: [...rowIds],
                  activeRow: i,
                  activeCol: c,
                  compareCells: [
                    [i - 1, c],
                    [i, c],
                  ],
                  swapped: false,
                  mode: 'bubble-sort',
                  sortAxis: 'col',
                  statusText: `Στήλη ${c}: σύγκριση [${i - 1},${c}]=${a} και [${i},${c}]=${b}`,
                  stats: [
                    { label: 'Στήλη', value: c },
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                },
              });

              if (needSwap) {
                swaps++;
                const sw = tokens[i - 2][c - 1];
                tokens[i - 2][c - 1] = tokens[i - 1][c - 1];
                tokens[i - 1][c - 1] = sw;

                steps.push({
                  lineIndex: 8,
                  stateKind: 'true',
                  activeNodeId: 'node-body',
                  condLabel: '',
                  path: MATRIX_DUMMY_PATH,
                  vars: { στ: c, k, i: i, temp: a, Αντιμετ: swaps },
                  outputs: [],
                  explanation: `Αντιμετάθεση Α[${i - 1},${c}] ⇄ Α[${i},${c}]: Το ${b} ανεβαίνει πάνω.`,
                  matrixState: {
                    arrayName: 'Α',
                    rows,
                    cols,
                    grid: snapshotTokens(tokens, (rr, cc): ArrayCellStatus => {
                      if (cc < c && cfg.variant !== 'single-col-asc') return 'sorted';
                      if (cc === c && (rr === i - 1 || rr === i)) return 'swap';
                      if (cc === c && rr < k - 1) return 'sorted';
                      if (cc !== c) return 'discarded';
                      return 'default';
                    }),
                    rowIds: [...rowIds],
                    activeRow: i - 1,
                    activeCol: c,
                    compareCells: [
                      [i - 1, c],
                      [i, c],
                    ],
                    swapped: true,
                    mode: 'bubble-sort',
                    sortAxis: 'col',
                    statusText: `Αντιμετάθεση [${i - 1},${c}] ⇄ [${i},${c}]`,
                    stats: [
                      { label: 'Στήλη', value: c },
                      { label: 'Συγκρίσεις', value: comps },
                      { label: 'Αντιμεταθέσεις', value: swaps },
                    ],
                  },
                });
              }
            }
          }
        }
      } else {
        // Whole-row sorting: either by 1st column (descending/ascending) or by row sum
        const isSumMode = cfg.variant === 'whole-rows-sum';
        for (let k = 2; k <= rows; k++) {
          for (let i = rows; i >= k; i--) {
            comps++;
            const sums = rowSumsNow();
            const keyPrev = isSumMode ? sums[i - 2] : Number(tokens[i - 2][0].value);
            const keyCurr = isSumMode ? sums[i - 1] : Number(tokens[i - 1][0].value);
            const needSwap = keyPrev > keyCurr;

            steps.push({
              lineIndex: 7,
              stateKind: needSwap ? 'true' : 'false',
              activeNodeId: 'node-body',
              condLabel: '',
              path: MATRIX_DUMMY_PATH,
              vars: {
                k,
                i: i,
                [isSumMode ? `Σ[${i - 1}]` : `Α[${i - 1},1]`]: keyPrev,
                [isSumMode ? `Σ[${i}]` : `Α[${i},1]`]: keyCurr,
                Αντιμετ: swaps,
              },
              outputs: [],
              explanation: needSwap
                ? `Κριτήριο γραμμής ${i - 1} (${keyPrev}) > γραμμής ${i} (${keyCurr}) → Ανταλλαγή ολόκληρων γραμμών!`
                : `Κριτήριο γραμμής ${i - 1} (${keyPrev}) <= γραμμής ${i} (${keyCurr}) → Σωστή σειρά γραμμών.`,
              matrixState: {
                arrayName: 'Α',
                rows,
                cols,
                grid: snapshotTokens(tokens, (rr): ArrayCellStatus => {
                  if (rr < k - 1) return 'sorted';
                  if (rr === i - 1 || rr === i) return 'compare';
                  return 'default';
                }),
                rowIds: [...rowIds],
                rowLabels: curNames ? [...curNames] : undefined,
                rowSummaries: isSumMode ? sums : undefined,
                rowSummaryLabel: isSumMode ? 'Σ[i]' : undefined,
                mode: 'bubble-sort',
                sortAxis: 'whole-row',
                statusText: `Σύγκριση γραμμών ${i - 1} (${keyPrev}) vs ${i} (${keyCurr})`,
                stats: [
                  { label: 'Συγκρίσεις', value: comps },
                  { label: 'Αντιμεταθέσεις', value: swaps },
                ],
              },
            });

            if (needSwap) {
              swaps++;
              for (let c = 0; c < cols; c++) {
                const sw = tokens[i - 2][c];
                tokens[i - 2][c] = tokens[i - 1][c];
                tokens[i - 1][c] = sw;
              }
              [rowIds[i - 2], rowIds[i - 1]] = [rowIds[i - 1], rowIds[i - 2]];
              if (curNames) {
                [curNames[i - 2], curNames[i - 1]] = [curNames[i - 1], curNames[i - 2]];
              }
              const newSums = rowSumsNow();
              steps.push({
                lineIndex: 8,
                stateKind: 'true',
                activeNodeId: 'node-body',
                condLabel: '',
                path: MATRIX_DUMMY_PATH,
                vars: { k, i: i, Αντιμετ: swaps },
                outputs: [],
                explanation: `Αντιμετατέθηκαν ολόκληρες οι γραμμές ${i - 1} ⇄ ${i} (όλες οι στήλες${curNames ? ' + ΟΝ' : ''}).`,
                matrixState: {
                  arrayName: 'Α',
                  rows,
                  cols,
                  grid: snapshotTokens(tokens, (rr): ArrayCellStatus => {
                    if (rr < k - 1) return 'sorted';
                    if (rr === i - 1 || rr === i) return 'swap';
                    return 'default';
                  }),
                  rowIds: [...rowIds],
                  rowLabels: curNames ? [...curNames] : undefined,
                  rowSummaries: isSumMode ? newSums : undefined,
                  rowSummaryLabel: isSumMode ? 'Σ[i]' : undefined,
                  swapRows: [i - 1, i],
                  swapped: true,
                  mode: 'bubble-sort',
                  sortAxis: 'whole-row',
                  statusText: `Αντιμετάθεση Γραμμής ${i - 1} ⇄ Γραμμής ${i}`,
                  stats: [
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                },
              });
            }
          }
        }
      }

      const finalRowSums = cfg.variant === 'whole-rows-sum' ? rowSumsNow() : undefined;
      steps.push({
        lineIndex: cfg.lines.length - 1,
        stateKind: 'true',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { Συγκρ: comps, Αντιμετ: swaps },
        outputs: [],
        explanation: `ΤΕΛΟΣ: Ολοκληρώθηκε η ταξινόμηση (${comps} συγκρίσεις, ${swaps} αντιμεταθέσεις).`,
        matrixState: {
          arrayName: 'Α',
          rows,
          cols,
          grid: snapshotTokens(tokens, (rr, cc): ArrayCellStatus => {
            if (cfg.variant === 'single-row-asc') {
              const targetR = Math.max(1, Math.min(rows, Math.trunc(values.γραμμή ?? 2)));
              return rr === targetR ? 'sorted' : 'discarded';
            }
            if (cfg.variant === 'single-col-asc') {
              const targetC = Math.max(1, Math.min(cols, Math.trunc(values.στήλη ?? 2)));
              return cc === targetC ? 'sorted' : 'discarded';
            }
            return 'sorted';
          }),
          rowIds: [...rowIds],
          rowLabels: curNames ? [...curNames] : undefined,
          rowSummaries: finalRowSums,
          rowSummaryLabel: cfg.variant === 'whole-rows-sum' ? 'Σ[i]' : undefined,
          mode: 'bubble-sort',
          sortAxis,
          statusText: `Ολοκληρώθηκε! (${comps} συγκρίσεις, ${swaps} αντιμεταθέσεις)`,
          stats: [
            { label: 'Συγκρίσεις', value: comps },
            { label: 'Αντιμεταθέσεις', value: swaps },
          ],
        },
      });

      return steps;
    },
  };
}

const MATRIX_BUBBLE_EXAMPLES: CodeExample[] = [
  makeMatrixBubbleEx({
    id: 'mat-bsort-rows-asc',
    title: 'Κάθε γραμμή αύξουσα',
    summary: 'Εξωτερικός βρόχος i στις γραμμές (3×7) και εσωτερική φυσαλίδα στα j (3 εμφωλευμένοι βρόχοι).',
    inputsSpec: [{ name: 'κορυφή', min: 10, max: 60, step: 10 }],
    presets: [
      { label: 'κορυφή = 45', values: { κορυφή: 45 } },
      { label: 'κορυφή = 60', values: { κορυφή: 60 } },
      { label: 'κορυφή = 15', values: { κορυφή: 15 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φυσαλίδα_Ανά_Γραμμή',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 7], i, k, j, temp',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 7',
      '      ΓΙΑ j ΑΠΟ 7 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '        ΑΝ Α[i, j - 1] > Α[i, j] ΤΟΤΕ',
      '          temp ← Α[i, j - 1]',
      '          Α[i, j - 1] ← Α[i, j]',
      '          Α[i, j] ← temp',
      '        ΤΕΛΟΣ_ΑΝ',
      '      ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'each-row-asc',
    initMatrix: (vals) => {
      const p = Math.trunc(vals.κορυφή ?? 45);
      return {
        grid: [
          [p, 18, 52, 12, 36, 24, 41],
          [29, 14, 48, 20, 56, 11, 33],
          [35, 25, 10, 44, 19, 51, 22],
        ],
      };
    },
  }),
  makeMatrixBubbleEx({
    id: 'mat-bsort-rows-desc',
    title: 'Κάθε γραμμή φθίνουσα',
    summary: 'Αλλαγή του τελεστή σύγκρισης σε Α[i, j - 1] < Α[i, j] για φθίνουσα διάταξη ανά γραμμή (3×7).',
    inputsSpec: [{ name: 'βάση', min: 10, max: 30, step: 10 }],
    presets: [
      { label: 'βάση = 10', values: { βάση: 10 } },
      { label: 'βάση = 20', values: { βάση: 20 } },
      { label: 'βάση = 30', values: { βάση: 30 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φυσαλίδα_Γραμμών_Φθίνουσα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 7], i, k, j, temp',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 7',
      '      ΓΙΑ j ΑΠΟ 7 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '        ΑΝ Α[i, j - 1] < Α[i, j] ΤΟΤΕ',
      '          temp ← Α[i, j - 1]',
      '          Α[i, j - 1] ← Α[i, j]',
      '          Α[i, j] ← temp',
      '        ΤΕΛΟΣ_ΑΝ',
      '      ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'each-row-desc',
    initMatrix: (vals) => {
      const b = Math.trunc(vals.βάση ?? 10);
      return {
        grid: [
          [b, 35, 19, 48, 27, 54, 16],
          [14, 28, b + 15, 41, 18, 52, 23],
          [11, 24, 46, 17, 39, 15, 31],
        ],
      };
    },
  }),
  makeMatrixBubbleEx({
    id: 'mat-bsort-cols-asc',
    title: 'Κάθε στήλη αύξουσα',
    summary: 'Εξωτερικός βρόχος j στις 6 στήλες και εσωτερικές συγκρίσεις κατακόρυφα: Α[i - 1, j] > Α[i, j].',
    inputsSpec: [{ name: 'κορυφή', min: 15, max: 55, step: 10 }],
    presets: [
      { label: 'κορυφή = 45', values: { κορυφή: 45 } },
      { label: 'κορυφή = 25', values: { κορυφή: 25 } },
      { label: 'κορυφή = 55', values: { κορυφή: 55 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φυσαλίδα_Ανά_Στήλη',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5, 6], j, k, i, temp',
      'ΑΡΧΗ',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 6',
      '    ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 5',
      '      ΓΙΑ i ΑΠΟ 5 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '        ΑΝ Α[i - 1, j] > Α[i, j] ΤΟΤΕ',
      '          temp ← Α[i - 1, j]',
      '          Α[i - 1, j] ← Α[i, j]',
      '          Α[i, j] ← temp',
      '        ΤΕΛΟΣ_ΑΝ',
      '      ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'each-col-asc',
    initMatrix: (vals) => {
      const p = Math.trunc(vals.κορυφή ?? 45);
      return {
        grid: [
          [p, 38, 29, 44, 18, 51],
          [22, 16, 42, 19, 47, 26],
          [34, 49, 15, 36, 23, 12],
          [12, 24, 31, 52, 39, 41],
          [28, 11, 46, 25, 14, 33],
        ],
      };
    },
  }),
  makeMatrixBubbleEx({
    id: 'mat-bsort-cols-desc',
    title: 'Κάθε στήλη φθίνουσα',
    summary: 'Κάθετη φυσαλίδα σε 6 στήλες από το μεγαλύτερο επάνω προς το μικρότερο κάτω.',
    inputsSpec: [{ name: 'βάση', min: 5, max: 25, step: 10 }],
    presets: [
      { label: 'βάση = 5', values: { βάση: 5 } },
      { label: 'βάση = 15', values: { βάση: 15 } },
      { label: 'βάση = 25', values: { βάση: 25 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φυσαλίδα_Στηλών_Φθίνουσα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5, 6], j, k, i, temp',
      'ΑΡΧΗ',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 6',
      '    ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 5',
      '      ΓΙΑ i ΑΠΟ 5 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '        ΑΝ Α[i - 1, j] < Α[i, j] ΤΟΤΕ',
      '          temp ← Α[i - 1, j]',
      '          Α[i - 1, j] ← Α[i, j]',
      '          Α[i, j] ← temp',
      '        ΤΕΛΟΣ_ΑΝ',
      '      ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'each-col-desc',
    initMatrix: (vals) => {
      const b = Math.trunc(vals.βάση ?? 5);
      return {
        grid: [
          [b, 14, 21, 17, 29, 12],
          [33, 27, 18, 45, 14, 38],
          [19, 42, 36, 22, 48, 25],
          [40, 11, 29, 51, 31, 44],
          [26, 35, 44, 15, 22, 19],
        ],
      };
    },
  }),
  makeMatrixBubbleEx({
    id: 'mat-bsort-single-row',
    title: 'Μόνο επιλεγμένη γραμμή γ',
    summary: 'Ταξινομεί αποκλειστικά τη δοθείσα γραμμή γ (8 στήλες), αφήνοντας τις άλλες ανέπαφες.',
    inputsSpec: [{ name: 'γραμμή', min: 1, max: 3, step: 1 }],
    presets: [
      { label: 'γραμμή = 2', values: { γραμμή: 2 } },
      { label: 'γραμμή = 1', values: { γραμμή: 1 } },
      { label: 'γραμμή = 3', values: { γραμμή: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ταξινόμηση_Μίας_Γραμμής',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 8], γ, k, j, temp',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ γ',
      '  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 8',
      '    ΓΙΑ j ΑΠΟ 8 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[γ, j - 1] > Α[γ, j] ΤΟΤΕ',
      '        temp ← Α[γ, j - 1]',
      '        Α[γ, j - 1] ← Α[γ, j]',
      '        Α[γ, j] ← temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'single-row-asc',
    initMatrix: () => ({
      grid: [
        [54, 18, 41, 12, 37, 25, 49, 15],
        [58, 22, 39, 14, 48, 28, 19, 34],
        [43, 19, 55, 16, 31, 46, 11, 27],
      ],
    }),
  }),
  makeMatrixBubbleEx({
    id: 'mat-bsort-single-col',
    title: 'Μόνο επιλεγμένη στήλη στ',
    summary: 'Δύο βρόχοι k και i με σταθερή τη στήλη στ στον πίνακα Α[6, 6].',
    inputsSpec: [{ name: 'στήλη', min: 1, max: 6, step: 1 }],
    presets: [
      { label: 'στήλη = 2', values: { στήλη: 2 } },
      { label: 'στήλη = 1', values: { στήλη: 1 } },
      { label: 'στήλη = 5', values: { στήλη: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ταξινόμηση_Μίας_Στήλης',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[6, 6], στ, k, i, temp',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ στ',
      '  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 6',
      '    ΓΙΑ i ΑΠΟ 6 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[i - 1, στ] > Α[i, στ] ΤΟΤΕ',
      '        temp ← Α[i - 1, στ]',
      '        Α[i - 1, στ] ← Α[i, στ]',
      '        Α[i, στ] ← temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'single-col-asc',
    initMatrix: () => ({
      grid: [
        [48, 52, 29, 41, 56, 33],
        [21, 19, 46, 17, 28, 51],
        [54, 38, 14, 30, 44, 18],
        [15, 24, 35, 52, 19, 42],
        [39, 11, 50, 22, 34, 27],
        [26, 45, 18, 13, 12, 36],
      ],
    }),
  }),
  makeMatrixBubbleEx({
    id: 'mat-bsort-whole-rows-col1',
    title: 'Ταξινόμηση γραμμών βάσει 1ης στήλης',
    summary: 'Συγκρίνει Α[i-1, 1] > Α[i, 1] και αντιμεταθέτει ΟΛΟΚΛΗΡΕΣ τις 5 γραμμές (6 στήλες) + παράλληλο ΟΝ[i].',
    inputsSpec: [{ name: 'πρώτη', min: 10, max: 55, step: 15 }],
    presets: [
      { label: '1η = 45', values: { πρώτη: 45 } },
      { label: '1η = 55', values: { πρώτη: 55 } },
      { label: '1η = 10', values: { πρώτη: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ταξινόμηση_Γραμμών_Βάσει_Στήλης',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5, 6], k, i, j, temp',
      '  ΧΑΡΑΚΤΗΡΕΣ: ΟΝ[5], t_ον',
      'ΑΡΧΗ',
      '  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΓΙΑ i ΑΠΟ 5 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[i - 1, 1] > Α[i, 1] ΤΟΤΕ',
      '        ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 6',
      '          temp ← Α[i - 1, j]',
      '          Α[i - 1, j] ← Α[i, j]',
      '          Α[i, j] ← temp',
      '        ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '        t_ον ← ΟΝ[i - 1]',
      '        ΟΝ[i - 1] ← ΟΝ[i]',
      '        ΟΝ[i] ← t_ον',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'whole-rows-col1',
    initMatrix: (vals) => {
      const f = Math.trunc(vals.πρώτη ?? 45);
      return {
        grid: [
          [f, 18, 22, 34, 15, 29],
          [20, 31, 15, 44, 27, 19],
          [50, 14, 29, 21, 38, 12],
          [12, 42, 19, 28, 16, 35],
          [32, 25, 40, 11, 23, 30],
        ],
        names: ['Άλφα', 'Βήτα', 'Γάμα', 'Δέλτα', 'Έψιλον'],
      };
    },
  }),
  makeMatrixBubbleEx({
    id: 'mat-bsort-whole-rows-sum',
    title: 'Ταξινόμηση γραμμών βάσει αθροίσματος',
    summary: 'Κλασικό θέμα Πανελλαδικών: ταξινόμηση 5 γραμμών Α[5, 6] βάσει του παράλληλου αθροίσματος Σ[i].',
    inputsSpec: [{ name: 'ενίσχυση', min: 0, max: 40, step: 20 }],
    presets: [
      { label: 'ενίσχυση = 0', values: { ενίσχυση: 0 } },
      { label: 'ενίσχυση = 20', values: { ενίσχυση: 20 } },
      { label: 'ενίσχυση = 40', values: { ενίσχυση: 40 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ταξινόμηση_Βάσει_Αθροίσματος',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5, 6], Σ[5], k, i, j, temp',
      'ΑΡΧΗ',
      '  ! Έχουν υπολογιστεί τα στοιχεία του Σ[5]',
      '  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΓΙΑ i ΑΠΟ 5 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Σ[i - 1] > Σ[i] ΤΟΤΕ',
      '        temp ← Σ[i - 1]',
      '        Σ[i - 1] ← Σ[i]',
      '        Σ[i] ← temp',
      '        ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 6',
      '          temp ← Α[i - 1, j]',
      '          Α[i - 1, j] ← Α[i, j]',
      '          Α[i, j] ← temp',
      '        ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'whole-rows-sum',
    initMatrix: (vals) => {
      const b = Math.trunc(vals.ενίσχυση ?? 0);
      return {
        grid: [
          [22 + b, 18, 25, 14, 19, 12],
          [10, 14, 12, 16, 11, 15],
          [19, 24, 16, 22, 18, 20],
          [11, 13, 9, 12, 10, 14],
          [26, 17, 21, 15, 24, 13],
        ],
      };
    },
  }),
  {
    id: 'mat-bsort-flatten-2d-1d',
    title: 'Μετατροπή 2D → 1D, ταξινόμηση & επαναφορά',
    summary: 'Εξομάλυνση του Α[2, 3] στον Β[6], ταξινόμηση φυσαλίδας του Β και επαναφορά ταξινομημένου στον Α.',
    inputsSpec: [{ name: 'κορυφή', min: 10, max: 90, step: 10 }],
    presets: [
      { label: 'κορυφή = 42', values: { κορυφή: 42 } },
      { label: 'κορυφή = 90', values: { κορυφή: 90 } },
      { label: 'κορυφή = 10', values: { κορυφή: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ολική_Ταξινόμηση_2D_Μέσω_1D',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[2, 3], Β[6], i, j, k, temp',
      'ΑΡΧΗ',
      '  k ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 2',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      k ← k + 1',
      '      Β[k] ← Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 6',
      '    ΓΙΑ j ΑΠΟ 6 ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Β[j - 1] > Β[j] ΤΟΤΕ',
      '        temp ← Β[j - 1]',
      '        Β[j - 1] ← Β[j]',
      '        Β[j] ← temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  k ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 2',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      k ← k + 1',
      '      Α[i, j] ← Β[k]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[2,3] ↔ Β[6]', out: 'Ολικά ταξινομημένος Α' },
    buildSteps(values) {
      const top = Math.trunc(values.κορυφή ?? 42);
      const grid: number[][] = [
        [top, 14, 31],
        [25, 8, 19],
      ];
      const flat: Array<number | string> = ['?', '?', '?', '?', '?', '?'];
      const toGridCells = (
        statusFn?: (r: number, c: number) => ArrayCellStatus
      ) =>
        grid.map((row, ri) =>
          row.map((val, ci) => ({
            id: ri * 10 + ci + 1,
            value: val,
            status: statusFn ? statusFn(ri + 1, ci + 1) : ('default' as ArrayCellStatus),
          }))
        );
      const toFlatItems = (
        statusFn?: (idx1: number) => ArrayCellStatus
      ) =>
        flat.map((val, idx) => ({
          id: idx + 1,
          value: val,
          status: statusFn ? statusFn(idx + 1) : ('default' as ArrayCellStatus),
        }));

      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { Φάση: '1/3 Εξομάλυνση', k: 0 },
          outputs: [],
          explanation: 'Φάση 1: Μεταφέρουμε όλα τα 6 στοιχεία του Α[2, 3] στον μονοδιάστατο πίνακα Β[6].',
          matrixState: {
            arrayName: 'Α',
            rows: 2,
            cols: 3,
            grid: toGridCells(),
            secondary1DName: 'Β',
            secondary1DItems: toFlatItems(),
            mode: 'bubble-sort',
            statusText: 'Φάση 1/3: Αντιγραφή Α[2, 3] → Β[6]',
          },
        },
      ];

      // Phase 1: Flatten 2D -> 1D
      let k = 0;
      for (let r = 1; r <= 2; r++) {
        for (let c = 1; c <= 3; c++) {
          k++;
          flat[k - 1] = grid[r - 1][c - 1];
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, k, [`Β[${k}]`]: flat[k - 1] },
            outputs: [],
            explanation: `k ← ${k}: Β[${k}] ← Α[${r}, ${c}] (= ${flat[k - 1]}).`,
            matrixState: {
              arrayName: 'Α',
              rows: 2,
              cols: 3,
              grid: toGridCells((rr, cc) => (rr === r && cc === c ? 'active' : (rr - 1) * 3 + cc < k ? 'found' : 'default')),
              activeRow: r,
              activeCol: c,
              secondary1DName: 'Β',
              secondary1DItems: toFlatItems((idx) => (idx === k ? 'active' : idx < k ? 'found' : 'default')),
              mode: 'bubble-sort',
              statusText: `Εξομάλυνση: Β[${k}] ← Α[${r}, ${c}] (${flat[k - 1]})`,
            },
          });
        }
      }

      // Phase 2: Bubble sort 1D array Β (record swaps + pass summaries for crisp trace)
      const nums = flat.map((v) => Number(v));
      let swaps = 0;
      for (let pass = 2; pass <= 6; pass++) {
        for (let j = 6; j >= pass; j--) {
          if (nums[j - 2] > nums[j - 1]) {
            swaps++;
            const tmp = nums[j - 2];
            nums[j - 2] = nums[j - 1];
            nums[j - 1] = tmp;
            for (let t = 0; t < 6; t++) flat[t] = nums[t];
            steps.push({
              lineIndex: 14,
              stateKind: 'true',
              activeNodeId: 'node-swap',
              condLabel: '',
              path: MATRIX_DUMMY_PATH,
              vars: { Φάση: '2/3 Φυσαλίδα Β', i: pass, j, Αντιμετ: swaps },
              outputs: [],
              explanation: `Φυσαλίδα στον Β: Β[${j - 1}] > Β[${j}] → Αντιμετάθεση (${nums[j - 1]} ⇄ ${nums[j - 2]}).`,
              matrixState: {
                arrayName: 'Α',
                rows: 2,
                cols: 3,
                grid: toGridCells(() => 'discarded'),
                secondary1DName: 'Β',
                secondary1DItems: toFlatItems((idx) =>
                  idx === j - 1 || idx === j ? 'swap' : idx < pass - 1 ? 'sorted' : 'default'
                ),
                swapped: true,
                mode: 'bubble-sort',
                statusText: `Φάση 2/3 (Bubble Sort στον Β): Αντιμετάθεση Β[${j - 1}] ⇄ Β[${j}]`,
                stats: [{ label: 'Αντιμεταθέσεις Β', value: swaps }],
              },
            });
          }
        }
      }

      steps.push({
        lineIndex: 20,
        stateKind: 'true',
        activeNodeId: 'node-mid',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { Φάση: '3/3 Επαναφορά', k: 0, Αντιμετ: swaps },
        outputs: [],
        explanation: `Ο μονοδιάστατος Β[6] ταξινομήθηκε αύξουσα: [${nums.join(', ')}]. Τώρα επαναφέρουμε κατά γραμμές στον Α[2, 3].`,
        matrixState: {
          arrayName: 'Α',
          rows: 2,
          cols: 3,
          grid: toGridCells(),
          secondary1DName: 'Β',
          secondary1DItems: toFlatItems(() => 'sorted'),
          mode: 'bubble-sort',
          statusText: 'Ο Β[6] είναι ταξινομημένος — Έναρξη επαναφοράς στον Α[2, 3]',
        },
      });

      // Phase 3: Restore 1D -> 2D
      k = 0;
      for (let r = 1; r <= 2; r++) {
        for (let c = 1; c <= 3; c++) {
          k++;
          grid[r - 1][c - 1] = nums[k - 1];
          steps.push({
            lineIndex: 24,
            stateKind: 'true',
            activeNodeId: 'node-restore',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, k, [`Α[${r},${c}]`]: nums[k - 1] },
            outputs: [],
            explanation: `Επαναφορά: k ← ${k}, Α[${r}, ${c}] ← Β[${k}] (= ${nums[k - 1]}).`,
            matrixState: {
              arrayName: 'Α',
              rows: 2,
              cols: 3,
              grid: toGridCells((rr, cc) =>
                rr === r && cc === c ? 'active' : (rr - 1) * 3 + cc < k ? 'sorted' : 'default'
              ),
              activeRow: r,
              activeCol: c,
              secondary1DName: 'Β',
              secondary1DItems: toFlatItems((idx) => (idx === k ? 'active' : 'sorted')),
              mode: 'bubble-sort',
              statusText: `Επαναφορά: Α[${r}, ${c}] ← Β[${k}] (${nums[k - 1]})`,
            },
          });
        }
      }

      steps.push({
        lineIndex: 27,
        stateKind: 'true',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { Αντιμετ: swaps, Αποτέλεσμα: 'Ολικά ταξινομημένος' },
        outputs: [],
        explanation: 'Όλα τα στοιχεία του Α[2, 3] είναι πλέον ολικά ταξινομημένα σε αύξουσα διάταξη κατά γραμμές!',
        matrixState: {
          arrayName: 'Α',
          rows: 2,
          cols: 3,
          grid: toGridCells(() => 'sorted'),
          secondary1DName: 'Β',
          secondary1DItems: toFlatItems(() => 'sorted'),
          mode: 'bubble-sort',
          statusText: `Ολοκληρώθηκε! Α[2, 3] ολικά ταξινομημένος μέσω Β[6]`,
        },
      });
      return steps;
    },
  },
];

export const MATRIX_BUBBLE_SORT_UNIT: UnitContent = {
  id: 'matrix-bubble-sort',
  shortTitle: 'Φυσαλίδα ανά γραμμή/στήλη',
  title: 'Ταξινόμηση Φυσαλίδας ανά Γραμμή & Στήλη (2D Κολώνες)',
  subtitle:
    'Εφαρμογή Bubble Sort σε κάθε γραμμή (3 βρόχοι), σε κάθε στήλη, σε μία επιλεγμένη γραμμή/στήλη, και ταξινόμηση ολόκληρων γραμμών βάσει παράλληλου κριτηρίου — με ζωντανή απεικόνιση με 2D κολώνες.',
  syntaxTitle: '1. Ταξινόμηση Κάθε Γραμμής Α[Μ, Ν] (3 Εμφωλευμένοι Βρόχοι)',
  syntaxCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ               ! Εξωτερικός βρόχος επιλογής γραμμής
  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ Ν             ! Αριθμός περασμάτων φυσαλίδας
    ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1
      ΑΝ Α[i, j - 1] > Α[i, j] ΤΟΤΕ
        temp ← Α[i, j - 1]
        Α[i, j - 1] ← Α[i, j]
        Α[i, j] ← temp
      ΤΕΛΟΣ_ΑΝ
    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Όταν ταξινομούμε κάθε γραμμή ανεξάρτητα, «τυλίγουμε» τον κλασικό αλγόριθμο φυσαλίδας με ένα εξωτερικό ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ. Για ταξινόμηση κάθε στήλης ανεξάρτητα, το εξωτερικό ΓΙΑ γίνεται ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν και συγκρίνουμε Α[i - 1, j] με Α[i, j]. Προσοχή στην περίπτωση ταξινόμησης ΟΛΟΚΛΗΡΩΝ γραμμών βάσει κριτηρίου (π.χ. Σ[i]): τότε όταν γίνεται αντιμετάθεση, ανταλλάσσουμε και τις Ν στήλες των γραμμών i-1 και i!',
  secondaryTheory: {
    title: '2. Τα Τρία Μοντέλα Ταξινόμησης 2D Πίνακα Α[Μ, Ν]',
    headers: ['Μοντέλο', 'Τι Αλλάζει Θέση', 'Κρίσιμο Σημείο Σύνταξης'],
    rows: [
      {
        cells: ['Ανά γραμμή ανεξάρτητα', 'Στοιχεία εντός της ίδιας γραμμής i', 'Σταθερό i: σύγκριση Α[i, j-1] με Α[i, j]'],
        monoColumns: [2],
      },
      {
        cells: ['Ανά στήλη ανεξάρτητα', 'Στοιχεία εντός της ίδιας στήλης j', 'Σταθερό j: σύγκριση Α[i-1, j] με Α[i, j]'],
        monoColumns: [2],
      },
      {
        cells: ['Ολόκληρες γραμμές βάσει Σ[i]', 'Συγχρονισμένα Σ[i] + όλες οι στήλες του Α', 'Ανταλλαγή Σ[i-1]↔Σ[i] ΚΑΙ βρόχος ΓΙΑ j 1..Ν στο Α'],
        monoColumns: [2],
      },
      {
        cells: ['Μόνο μία γραμμή γ / στήλη στ', 'Μία συγκεκριμένη γραμμή ή στήλη', '2 βρόχοι (όχι 3!), σταθερός δείκτης γ ή στ'],
        monoColumns: [2],
      },
      {
        cells: ['Ολική ταξινόμηση 2D → 1D → 2D', 'Όλα τα Μ×Ν στοιχεία συνολικά', 'Εξομάλυνση σε Β[Μ*Ν], φυσαλίδα στον Β, επαναφορά στον Α'],
        monoColumns: [2],
      },
    ],
  },
  examples: MATRIX_BUBBLE_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Μετακίνηση μόνο της 1ης στήλης αντί ολόκληρης γραμμής',
      description:
        'Όταν η εκφώνηση ζητά «να ταξινομηθεί ο πίνακας Α βάσει της 1ης στήλης (ή του Σ[i])», αν ανταλλάξουμε μόνο το Σ[i] ή το Α[i, 1], χαλάνε οι αντιστοιχίες των υπόλοιπων στηλών!',
      badCode: `ΑΝ Σ[i - 1] > Σ[i] ΤΟΤΕ\n  temp ← Σ[i - 1]\n  Σ[i - 1] ← Σ[i]\n  Σ[i] ← temp\n  ! Ξεχάστηκε ο βρόχος ΓΙΑ j για το Α!\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ Σ[i - 1] > Σ[i] ΤΟΤΕ\n  ! Ανταλλαγή Σ[i-1] ↔ Σ[i] ΚΑΙ\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν ... Α[i-1,j] ↔ Α[i,j]`,
    },
    {
      title: 'Παγίδα 2: Σύγχυση ορίων k και j στον πίνακα Μ × Ν',
      description:
        'Στην ταξινόμηση γραμμών, ο κλασικός πίνακας κάθε γραμμής έχει Ν στοιχεία (στήλες), άρα ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ Ν και ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ k. Στις στήλες έχει Μ στοιχεία!',
      badCode: `! Για Α[3, 5] (Μ=3, Ν=5):\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3\n  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 3 ! Έβαλε Μ αντί Ν!`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3\n  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 5\n    ΓΙΑ j ΑΠΟ 5 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1`,
    },
    {
      title: 'Παγίδα 3: Ίδια μεταβλητή ελέγχου (i) σε εξωτερικό και εσωτερικό βρόχο',
      description:
        'Στη φυσαλίδα με 3 βρόχους, κάθε βρόχος ΓΙΑ πρέπει να έχει ΔΙΚΗ του μεταβλητή (π.χ. i, k, j), ποτέ δύο εμφωλευμένα ΓΙΑ i.',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ Ν\n    ΓΙΑ i ΑΠΟ Ν ΜΕΧΡΙ k ...`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ Ν\n    ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1`,
    },
    {
      title: 'Παγίδα 4: Σύγκριση Α[i, j-1] με j από 1 (υποχείλιση Α[i, 0])',
      description:
        'Το εσωτερικό j σταματά στο k >= 2, ώστε το j - 1 να είναι τουλάχιστον 1 και να μη βγούμε εκτός ορίων Α[i, 0].',
      badCode: `ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -1\n  ΑΝ Α[i, j - 1] > Α[i, j] ...`,
      goodCode: `ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1 ! k >= 2\n  ΑΝ Α[i, j - 1] > Α[i, j] ...`,
    },
    {
      title: 'Παγίδα 5: Ταξινόμηση γραμμών με 2ο κριτήριο (π.χ. ισοπαλία σε στήλη)',
      description:
        'Όταν ταξινομούμε γραμμές κατά φθίνουσα στήλη 1 (Α[j, 1]) και σε ισοπαλία κατά αύξουσα στήλη 2 (Α[j, 2]), ελέγχουμε (Α[j-1,1] < Α[j,1]) Ή (Α[j-1,1] = Α[j,1] ΚΑΙ Α[j-1,2] > Α[j,2]) και ανταλλάσσουμε ΟΛΗ τη γραμμή.',
      badCode: `ΑΝ Α[j - 1, 1] <= Α[j, 1] ΤΟΤΕ\n  ! Ανταλλαγή γραμμών j-1 και j`,
      goodCode: `ΑΝ (Α[j - 1, 1] < Α[j, 1]) Ή (Α[j - 1, 1] = Α[j, 1] ΚΑΙ Α[j - 1, 2] > Α[j, 2]) ΤΟΤΕ\n  ! Ανταλλαγή όλων των στηλών 1..Ν`,
    },
  ],
};
