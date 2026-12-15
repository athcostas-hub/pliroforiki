import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { MATRIX_DUMMY_PATH, snapshotTokens, toMatrixTokens, type MatrixToken } from './matrixHelpers';

function buildSwapEx(cfg: {
  id: string;
  title: string;
  summary: string;
  inputsSpec: CodeExample['inputsSpec'];
  presets: CodeExample['presets'];
  lines: string[];
  initMatrix: (vals: Record<string, number>) => {
    grid: Array<Array<number | string>>;
    names?: string[];
  };
  run: (
    vals: Record<string, number>,
    tokens: MatrixToken[][],
    rowIds: number[],
    names?: string[]
  ) => SimStep[];
}): CodeExample {
  return {
    id: cfg.id,
    title: cfg.title,
    summary: cfg.summary,
    inputsSpec: cfg.inputsSpec,
    presets: cfg.presets,
    lines: cfg.lines,
    labels: { kind: 'matrix-stage', input: 'Αντιμετάθεση', out: 'Α[Μ, Ν]' },
    buildSteps(values) {
      const { grid, names } = cfg.initMatrix(values);
      const tokens = toMatrixTokens(grid);
      const rowIds = grid.map((_, idx) => idx + 1);
      return cfg.run(values, tokens, rowIds, names);
    },
  };
}

const ROW_SWAP_EXAMPLES: CodeExample[] = [
  buildSwapEx({
    id: 'mat-swap-two-rows',
    title: 'Αντιμετάθεση γραμμών γ1 ↔ γ2',
    summary: 'Κλασική ανταλλαγή δύο γραμμών γ1 και γ2 με βρόχο j από 1 έως 4 και βοηθητική temp.',
    inputsSpec: [
      { name: 'γ1', min: 1, max: 3, step: 1 },
      { name: 'γ2', min: 1, max: 3, step: 1 },
    ],
    presets: [
      { label: 'γ1 = 1, γ2 = 3', values: { γ1: 1, γ2: 3 } },
      { label: 'γ1 = 1, γ2 = 2', values: { γ1: 1, γ2: 2 } },
      { label: 'γ1 = 2, γ2 = 3', values: { γ1: 2, γ2: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αντιμετάθεση_Δύο_Γραμμών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], j, γ1, γ2, temp',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ γ1, γ2',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    temp ← Α[γ1, j]',
      '    Α[γ1, j] ← Α[γ2, j]',
      '    Α[γ2, j] ← temp',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    initMatrix: () => ({
      grid: [
        [10, 20, 30, 40],
        [50, 60, 70, 80],
        [91, 92, 93, 94],
      ],
    }),
    run(vals, tokens, rowIds) {
      const r1 = Math.max(1, Math.min(3, Math.trunc(vals.γ1 ?? 1)));
      const r2 = Math.max(1, Math.min(3, Math.trunc(vals.γ2 ?? 3)));
      const cols = tokens[0].length;
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { γ1: r1, γ2: r2, j: '?', temp: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ γ1=${r1}, γ2=${r2}: Θα ανταλλάξουμε τις γραμμές ${r1} και ${r2} στήλη προς στήλη.`,
          matrixState: {
            arrayName: 'Α',
            rows: 3,
            cols,
            grid: snapshotTokens(tokens, (r) => (r === r1 || r === r2 ? 'compare' : 'default')),
            rowIds: [...rowIds],
            mode: 'row-swap',
            swapRows: [r1, r2],
            statusText: `Προετοιμασία αντιμετάθεσης Γραμμής ${r1} ⇄ Γραμμής ${r2}`,
          },
        },
      ];

      if (r1 !== r2) {
        for (let c = 1; c <= cols; c++) {
          const tVal = tokens[r1 - 1][c - 1].value;
          const swappedCell = tokens[r1 - 1][c - 1];
          tokens[r1 - 1][c - 1] = tokens[r2 - 1][c - 1];
          tokens[r2 - 1][c - 1] = swappedCell;

          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { γ1: r1, γ2: r2, j: c, temp: tVal },
            outputs: [],
            explanation: `Στήλη j=${c}: temp ← ${tVal}, Α[${r1},${c}] ⇄ Α[${r2},${c}].`,
            matrixState: {
              arrayName: 'Α',
              rows: 3,
              cols,
              grid: snapshotTokens(tokens, (r, cc) => {
                if ((r === r1 || r === r2) && cc === c) return 'swap';
                if ((r === r1 || r === r2) && cc < c) return 'found';
                return 'default';
              }),
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [r1, r2],
              swapped: true,
              statusText: `Στήλη ${c}: Α[${r1}, ${c}] ⇄ Α[${r2}, ${c}] (temp=${tVal})`,
            },
          });
        }
      }

      steps.push({
        lineIndex: 10,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { γ1: r1, γ2: r2 },
        outputs: [],
        explanation:
          r1 === r2
            ? 'Επειδή γ1 = γ2, η γραμμή παρέμεινε αμετάβλητη.'
            : `Ολοκληρώθηκε η αντιμετάθεση των γραμμών ${r1} και ${r2}!`,
        matrixState: {
          arrayName: 'Α',
          rows: 3,
          cols,
          grid: snapshotTokens(tokens, (r) => (r === r1 || r === r2 ? 'sorted' : 'default')),
          rowIds: [...rowIds],
          mode: 'row-swap',
          statusText: `Ολοκλήρωση αντιμετάθεσης Γραμμής ${r1} ⇄ Γραμμής ${r2}`,
        },
      });
      return steps;
    },
  }),
  buildSwapEx({
    id: 'mat-swap-first-last',
    title: 'Αντιμετάθεση 1ης με τελευταία',
    summary: 'Ανταλλαγή 1ης γραμμής (i=1) με την τελευταία γραμμή Μ=4.',
    inputsSpec: [{ name: 'βάση', min: 1, max: 5, step: 1 }],
    presets: [
      { label: 'βάση = 1', values: { βάση: 1 } },
      { label: 'βάση = 3', values: { βάση: 3 } },
      { label: 'βάση = 5', values: { βάση: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Πρώτη_Με_Τελευταία',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[4, 3], j, temp',
      'ΑΡΧΗ',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    temp ← Α[1, j]',
      '    Α[1, j] ← Α[4, j]',
      '    Α[4, j] ← temp',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    initMatrix: (vals) => {
      const b = Math.trunc(vals.βάση ?? 1);
      return {
        grid: [
          [b, b + 1, b + 2],
          [20, 21, 22],
          [30, 31, 32],
          [90 + b, 91 + b, 92 + b],
        ],
      };
    },
    run(_vals, tokens, rowIds) {
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { j: '?', temp: '?' },
          outputs: [],
          explanation: 'Ανταλλαγή της 1ης γραμμής με την 4η (τελευταία) σε 3 βήματα (j = 1..3).',
          matrixState: {
            arrayName: 'Α',
            rows: 4,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === 1 || r === 4 ? 'compare' : 'default')),
            rowIds: [...rowIds],
            mode: 'row-swap',
            swapRows: [1, 4],
            statusText: 'Προετοιμασία αντιμετάθεσης 1ης ⇄ 4ης γραμμής',
          },
        },
      ];
      for (let c = 1; c <= 3; c++) {
        const tmp = tokens[0][c - 1].value;
        const swap = tokens[0][c - 1];
        tokens[0][c - 1] = tokens[3][c - 1];
        tokens[3][c - 1] = swap;
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { j: c, temp: tmp },
          outputs: [],
          explanation: `j=${c}: Α[1, ${c}] ⇄ Α[4, ${c}] (temp=${tmp}).`,
          matrixState: {
            arrayName: 'Α',
            rows: 4,
            cols: 3,
            grid: snapshotTokens(tokens, (r, cc) =>
              (r === 1 || r === 4) && cc === c ? 'swap' : (r === 1 || r === 4) && cc < c ? 'found' : 'default'
            ),
            rowIds: [...rowIds],
            activeCol: c,
            mode: 'row-swap',
            swapRows: [1, 4],
            swapped: true,
            statusText: `j=${c}: Α[1, ${c}] ⇄ Α[4, ${c}]`,
          },
        });
      }
      steps.push({
        lineIndex: 9,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { j: 3 },
        outputs: [],
        explanation: 'Η 1η και η 4η γραμμή ανταλλάχθηκαν πλήρως.',
        matrixState: {
          arrayName: 'Α',
          rows: 4,
          cols: 3,
          grid: snapshotTokens(tokens, (r) => (r === 1 || r === 4 ? 'sorted' : 'default')),
          rowIds: [...rowIds],
          mode: 'row-swap',
          statusText: 'Ολοκληρώθηκε η ανταλλαγή 1ης ⇄ 4ης γραμμής',
        },
      });
      return steps;
    },
  }),
  buildSwapEx({
    id: 'mat-swap-reverse-all',
    title: 'Αντιστροφή όλων των γραμμών',
    summary: 'Κάθετη αναστροφή πίνακα 4×3: i από 1 έως 4 DIV 2, ανταλλαγή i ↔ 4 - i + 1.',
    inputsSpec: [{ name: 'έξτρα', min: 0, max: 10, step: 5 }],
    presets: [
      { label: 'Αρχικές σειρές', values: { έξτρα: 0 } },
      { label: '+5 σε όλες', values: { έξτρα: 5 } },
      { label: '+10 σε όλες', values: { έξτρα: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αντιστροφή_Γραμμών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[4, 3], i, j, temp',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4 DIV 2',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      temp ← Α[i, j]',
      '      Α[i, j] ← Α[4 - i + 1, j]',
      '      Α[4 - i + 1, j] ← temp',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    initMatrix: (vals) => {
      const e = Math.trunc(vals.έξτρα ?? 0);
      return {
        grid: [
          [11 + e, 12 + e, 13 + e],
          [21 + e, 22 + e, 23 + e],
          [31 + e, 32 + e, 33 + e],
          [41 + e, 42 + e, 43 + e],
        ],
      };
    },
    run(_vals, tokens, rowIds) {
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?' },
          outputs: [],
          explanation: 'Το i φτάνει έως Μ DIV 2 (= 2) ώστε να ανταλλάξουμε 1↔4 και 2↔3 (όχι 2 φορές!).',
          matrixState: {
            arrayName: 'Α',
            rows: 4,
            cols: 3,
            grid: snapshotTokens(tokens),
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: 'Αναστροφή σειράς γραμμών (i = 1..2)',
          },
        },
      ];
      for (let r = 1; r <= 2; r++) {
        const opp = 5 - r;
        for (let c = 1; c <= 3; c++) {
          const tmp = tokens[r - 1][c - 1].value;
          const sw = tokens[r - 1][c - 1];
          tokens[r - 1][c - 1] = tokens[opp - 1][c - 1];
          tokens[opp - 1][c - 1] = sw;
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, απέναντι: opp, j: c, temp: tmp },
            outputs: [],
            explanation: `i=${r} ⇄ ${opp}, j=${c}: ανταλλαγή κελιών Α[${r},${c}] και Α[${opp},${c}].`,
            matrixState: {
              arrayName: 'Α',
              rows: 4,
              cols: 3,
              grid: snapshotTokens(tokens, (rr, cc) =>
                (rr === r || rr === opp) && cc === c ? 'swap' : 'default'
              ),
              rowIds: [...rowIds],
              activeRow: r,
              activeCol: c,
              mode: 'row-swap',
              swapRows: [r, opp],
              swapped: true,
              statusText: `Ανταλλαγή Γραμμής ${r} ⇄ Γραμμής ${opp} (j=${c})`,
            },
          });
        }
      }
      steps.push({
        lineIndex: 11,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { i: 2, j: 3 },
        outputs: [],
        explanation: 'Όλες οι γραμμές του πίνακα αντιστράφηκαν επιτυχώς!',
        matrixState: {
          arrayName: 'Α',
          rows: 4,
          cols: 3,
          grid: snapshotTokens(tokens, () => 'sorted'),
          rowIds: [...rowIds],
          mode: 'row-swap',
          statusText: 'Ολοκλήρωση αντιστροφής γραμμών',
        },
      });
      return steps;
    },
  }),
  buildSwapEx({
    id: 'mat-swap-max-to-first',
    title: 'Γραμμή του max στην 1η θέση',
    summary: 'Εύρεση της γραμμής θεσ_γρ με το μέγιστο στοιχείο και αντιμετάθεση με τη γραμμή 1.',
    inputsSpec: [{ name: 'τιμή32', min: 10, max: 99, step: 15 }],
    presets: [
      { label: 'Α[3,2] = 95 (3η στην 1η)', values: { τιμή32: 95 } },
      { label: 'Α[3,2] = 40 (2η στην 1η)', values: { τιμή32: 40 } },
      { label: 'Α[3,2] = 10 (ήδη 1η)', values: { τιμή32: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μετακίνηση_Max_Γραμμής',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], i, j, μεγ, θεσ_γρ, temp',
      'ΑΡΧΗ',
      '  μεγ ← Α[1, 1]',
      '  θεσ_γρ ← 1',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΑΝ Α[i, j] > μεγ ΤΟΤΕ',
      '        μεγ ← Α[i, j]',
      '        θεσ_γρ ← i',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ θεσ_γρ <> 1 ΤΟΤΕ',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      temp ← Α[1, j]',
      '      Α[1, j] ← Α[θεσ_γρ, j]',
      '      Α[θεσ_γρ, j] ← temp',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    initMatrix: (vals) => ({
      grid: [
        [52, 18, 30],
        [41, 70, 22],
        [15, Math.trunc(vals.τιμή32 ?? 95), 36],
      ],
    }),
    run(_vals, tokens, rowIds) {
      let maxVal = Number(tokens[0][0].value);
      let bestR = 1;
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 3; c++) {
          const v = Number(tokens[r - 1][c - 1].value);
          if (v > maxVal) {
            maxVal = v;
            bestR = r;
          }
        }
      }
      const steps: SimStep[] = [
        {
          lineIndex: 13,
          stateKind: 'true',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { μεγ: maxVal, θεσ_γρ: bestR },
          outputs: [],
          explanation: `Το ολικό μέγιστο (${maxVal}) βρίσκεται στη γραμμή θεσ_γρ = ${bestR}.`,
          matrixState: {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === bestR ? 'found' : 'default')),
            rowIds: [...rowIds],
            activeRow: bestR,
            mode: 'row-swap',
            statusText: `Βρέθηκε max=${maxVal} στη Γραμμή ${bestR}`,
          },
        },
      ];
      if (bestR !== 1) {
        for (let c = 1; c <= 3; c++) {
          const sw = tokens[0][c - 1];
          tokens[0][c - 1] = tokens[bestR - 1][c - 1];
          tokens[bestR - 1][c - 1] = sw;
          steps.push({
            lineIndex: 16,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { θεσ_γρ: bestR, j: c },
            outputs: [],
            explanation: `Αντιμετάθεση Α[1, ${c}] ⇄ Α[${bestR}, ${c}].`,
            matrixState: {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, cc) =>
                (r === 1 || r === bestR) && cc === c ? 'swap' : 'default'
              ),
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [1, bestR],
              swapped: true,
              statusText: `Μετακίνηση γραμμής ${bestR} στην 1η θέση (j=${c})`,
            },
          });
        }
      } else {
        steps.push({
          lineIndex: 14,
          stateKind: 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { θεσ_γρ: 1 },
          outputs: [],
          explanation: 'θεσ_γρ = 1: Το μέγιστο βρίσκεται ήδη στην 1η γραμμή, άρα δεν γίνεται αντιμετάθεση.',
          matrixState: {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === 1 ? 'sorted' : 'default')),
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: 'Η γραμμή 1 έχει ήδη το μέγιστο',
          },
        });
      }
      steps.push({
        lineIndex: 21,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { μεγ: maxVal, '1η_γραμμή': 'Έτοιμη' },
        outputs: [],
        explanation: 'Η γραμμή με το ολικό μέγιστο είναι πλέον η 1η γραμμή.',
        matrixState: {
          arrayName: 'Α',
          rows: 3,
          cols: 3,
          grid: snapshotTokens(tokens, (r) => (r === 1 ? 'sorted' : 'default')),
          rowIds: [...rowIds],
          mode: 'row-swap',
          statusText: `Η 1η γραμμή περιέχει το max (${maxVal})`,
        },
      });
      return steps;
    },
  }),
  buildSwapEx({
    id: 'mat-swap-cond-neighbors',
    title: 'Ανταλλαγή γειτονικών υπό συνθήκη',
    summary: 'Αν το άθροισμα γραμμής i > άθροισμα γραμμής i+1, αντιμεταθέτει τις δύο γραμμές.',
    inputsSpec: [{ name: 'βάση1', min: 5, max: 25, step: 10 }],
    presets: [
      { label: 'βάση1 = 20 (ανταλλαγή)', values: { βάση1: 20 } },
      { label: 'βάση1 = 5 (χωρίς αλλαγή)', values: { βάση1: 5 } },
      { label: 'βάση1 = 15 (ανταλλαγή)', values: { βάση1: 15 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ανταλλαγή_Υπό_Συνθήκη',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], Σ[3], i, j, temp',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 2',
      '    ΑΝ Σ[i] > Σ[i + 1] ΤΟΤΕ',
      '      ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '        temp ← Α[i, j]',
      '        Α[i, j] ← Α[i + 1, j]',
      '        Α[i + 1, j] ← temp',
      '      ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '      temp ← Σ[i]',
      '      Σ[i] ← Σ[i + 1]',
      '      Σ[i + 1] ← temp',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    initMatrix: (vals) => {
      const b = Math.trunc(vals.βάση1 ?? 20);
      return {
        grid: [
          [b, 10, 12],
          [8, 9, 10],
          [11, 14, 15],
        ],
      };
    },
    run(_vals, tokens, rowIds) {
      const rowSums = tokens.map((r) => r.reduce((a, b) => a + Number(b.value), 0));
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { Σ1: rowSums[0], Σ2: rowSums[1], Σ3: rowSums[2] },
          outputs: [],
          explanation: `Αθροίσματα γραμμών Σ = [${rowSums.join(', ')}]. Ελέγχουμε γειτονικές γραμμές i και i+1.`,
          matrixState: {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens),
            rowIds: [...rowIds],
            rowSummaries: [...rowSums],
            rowSummaryLabel: 'Σ[i]',
            mode: 'row-swap',
            statusText: `Αρχικά αθροίσματα Σ = [${rowSums.join(', ')}]`,
          },
        },
      ];
      for (let r = 1; r <= 2; r++) {
        const cond = rowSums[r - 1] > rowSums[r];
        steps.push({
          lineIndex: 5,
          stateKind: cond ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: r, [`Σ[${r}]`]: rowSums[r - 1], [`Σ[${r + 1}]`]: rowSums[r] },
          outputs: [],
          explanation: cond
            ? `Σ[${r}]=${rowSums[r - 1]} > Σ[${r + 1}]=${rowSums[r]} → ΑΛΗΘΗΣ! Αντιμετάθεση γραμμών ${r} ⇄ ${r + 1}.`
            : `Σ[${r}]=${rowSums[r - 1]} <= Σ[${r + 1}]=${rowSums[r]} → Καμία ανταλλαγή.`,
          matrixState: {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (rr) => (rr === r || rr === r + 1 ? 'compare' : 'default')),
            rowIds: [...rowIds],
            rowSummaries: [...rowSums],
            rowSummaryLabel: 'Σ[i]',
            mode: 'row-swap',
            statusText: `Σύγκριση αθροισμάτων Σ[${r}]=${rowSums[r - 1]} vs Σ[${r + 1}]=${rowSums[r]}`,
          },
        });
        if (cond) {
          for (let c = 1; c <= 3; c++) {
            const sw = tokens[r - 1][c - 1];
            tokens[r - 1][c - 1] = tokens[r][c - 1];
            tokens[r][c - 1] = sw;
          }
          [rowSums[r - 1], rowSums[r]] = [rowSums[r], rowSums[r - 1]];
          [rowIds[r - 1], rowIds[r]] = [rowIds[r], rowIds[r - 1]];
          steps.push({
            lineIndex: 11,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, Σ: rowSums.join(', ') },
            outputs: [],
            explanation: `Ανταλλάχθηκαν οι γραμμές ${r} ⇄ ${r + 1} μαζί με τον παράλληλο πίνακα Σ!`,
            matrixState: {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (rr) => (rr === r || rr === r + 1 ? 'swap' : 'default')),
              rowIds: [...rowIds],
              rowSummaries: [...rowSums],
              rowSummaryLabel: 'Σ[i]',
              mode: 'row-swap',
              swapRows: [r, r + 1],
              swapped: true,
              statusText: `Αντιμετάθεση Γραμμής ${r} ⇄ ${r + 1}`,
            },
          });
        }
      }
      steps.push({
        lineIndex: 16,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { Σ: rowSums.join(', ') },
        outputs: [],
        explanation: 'Ολοκληρώθηκε το πέρασμα ελέγχου γειτονικών γραμμών.',
        matrixState: {
          arrayName: 'Α',
          rows: 3,
          cols: 3,
          grid: snapshotTokens(tokens, () => 'sorted'),
          rowIds: [...rowIds],
          rowSummaries: [...rowSums],
          rowSummaryLabel: 'Σ[i]',
          mode: 'row-swap',
          statusText: `Τελικά αθροίσματα Σ = [${rowSums.join(', ')}]`,
        },
      });
      return steps;
    },
  }),
  buildSwapEx({
    id: 'mat-swap-parallel-names',
    title: 'Παράλληλη ανταλλαγή ΟΝ[i]',
    summary: 'Όταν ανταλλάσσονται οι γραμμές 1 και 2 του Α, ανταλλάσσονται και τα ονόματα ΟΝ[1] ↔ ΟΝ[2].',
    inputsSpec: [
      { name: 'γ1', min: 1, max: 3, step: 1 },
      { name: 'γ2', min: 2, max: 3, step: 1 },
    ],
    presets: [
      { label: 'γ1 = 1, γ2 = 2', values: { γ1: 1, γ2: 2 } },
      { label: 'γ1 = 1, γ2 = 3', values: { γ1: 1, γ2: 3 } },
      { label: 'γ1 = 2, γ2 = 3', values: { γ1: 2, γ2: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Παράλληλη_Αντιμετάθεση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], j, γ1, γ2, temp',
      '  ΧΑΡΑΚΤΗΡΕΣ: ΟΝ[3], t_ον',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ γ1, γ2',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    temp ← Α[γ1, j]',
      '    Α[γ1, j] ← Α[γ2, j]',
      '    Α[γ2, j] ← temp',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  t_ον ← ΟΝ[γ1]',
      '  ΟΝ[γ1] ← ΟΝ[γ2]',
      '  ΟΝ[γ2] ← t_ον',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    initMatrix: () => ({
      grid: [
        [15, 17, 16],
        [12, 14, 13],
        [19, 18, 20],
      ],
      names: ['Άννα', 'Νίκος', 'Μαρία'],
    }),
    run(vals, tokens, rowIds, names = ['Άννα', 'Νίκος', 'Μαρία']) {
      const r1 = Math.max(1, Math.min(3, Math.trunc(vals.γ1 ?? 1)));
      const r2 = Math.max(1, Math.min(3, Math.trunc(vals.γ2 ?? 2)));
      const nm = [...names];
      const steps: SimStep[] = [
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { γ1: r1, γ2: r2, ΟΝ: nm.join(', ') },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ γ1=${r1}, γ2=${r2}: Θα ανταλλάξουμε βαθμούς και ονόματα για ${nm[r1 - 1]} ⇄ ${nm[r2 - 1]}.`,
          matrixState: {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === r1 || r === r2 ? 'compare' : 'default')),
            rowLabels: [...nm],
            rowIds: [...rowIds],
            mode: 'row-swap',
            swapRows: [r1, r2],
            statusText: `Αντιμετάθεση ${nm[r1 - 1]} ⇄ ${nm[r2 - 1]}`,
          },
        },
      ];
      if (r1 !== r2) {
        for (let c = 1; c <= 3; c++) {
          const sw = tokens[r1 - 1][c - 1];
          tokens[r1 - 1][c - 1] = tokens[r2 - 1][c - 1];
          tokens[r2 - 1][c - 1] = sw;
        }
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { γ1: r1, γ2: r2, Α: 'Ανταλλάχθηκε', ΟΝ: nm.join(', ') },
          outputs: [],
          explanation: `Ο βρόχος ΓΙΑ j αντάλλαξε τους 3 βαθμούς μεταξύ γραμμών ${r1} και ${r2}.`,
          matrixState: {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === r1 || r === r2 ? 'swap' : 'default')),
            rowLabels: [...nm],
            rowIds: [...rowIds],
            mode: 'row-swap',
            swapRows: [r1, r2],
            swapped: true,
            statusText: `Προσοχή: Τώρα οι βαθμοί μετακινήθηκαν, μένουν τα ονόματα ΟΝ!`,
          },
        });
        [nm[r1 - 1], nm[r2 - 1]] = [nm[r2 - 1], nm[r1 - 1]];
        [rowIds[r1 - 1], rowIds[r2 - 1]] = [rowIds[r2 - 1], rowIds[r1 - 1]];
      }
      steps.push({
        lineIndex: 11,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { ΟΝ: nm.join(', ') },
        outputs: [],
        explanation: `Ανταλλάχθηκαν και τα ΟΝ[${r1}] ⇄ ΟΝ[${r2}] με βοηθητική t_ον! Ο παραλληλισμός διατηρήθηκε.`,
        matrixState: {
          arrayName: 'Α',
          rows: 3,
          cols: 3,
          grid: snapshotTokens(tokens, (r) => (r === r1 || r === r2 ? 'sorted' : 'default')),
          rowLabels: [...nm],
          rowIds: [...rowIds],
          mode: 'row-swap',
          statusText: `Ολοκληρώθηκε: ${nm.join(', ')}`,
        },
      });
      return steps;
    },
  }),
  buildSwapEx({
    id: 'mat-swap-min-sum-top',
    title: 'Γραμμή με min άθροισμα στην 1η θέση',
    summary: 'Εύρεση γραμμής με ελάχιστο άθροισμα και αντιμετάθεση με τη γραμμή 1.',
    inputsSpec: [{ name: 'βάση3', min: 1, max: 15, step: 5 }],
    presets: [
      { label: '3η γραμμή χαμηλή (1)', values: { βάση3: 1 } },
      { label: '3η γραμμή μέτρια (6)', values: { βάση3: 6 } },
      { label: '3η γραμμή υψηλή (15)', values: { βάση3: 15 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ελάχιστη_Γραμμή_Πρώτη',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], i, j, σ, μικ_σ, θεσ, temp',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    σ ← 0',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      σ ← σ + Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΑΝ i = 1 Ή σ < μικ_σ ΤΟΤΕ',
      '      μικ_σ ← σ',
      '      θεσ ← i',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ θεσ <> 1 ΤΟΤΕ',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      temp ← Α[1, j]',
      '      Α[1, j] ← Α[θεσ, j]',
      '      Α[θεσ, j] ← temp',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    initMatrix: (vals) => {
      const b3 = Math.trunc(vals.βάση3 ?? 1);
      return {
        grid: [
          [10, 12, 11],
          [8, 9, 10],
          [b3, b3 + 2, b3 + 3],
        ],
      };
    },
    run(_vals, tokens, rowIds) {
      const sums = tokens.map((row) => row.reduce((a, b) => a + Number(b.value), 0));
      let minR = 1;
      for (let r = 2; r <= 3; r++) {
        if (sums[r - 1] < sums[minR - 1]) minR = r;
      }
      const steps: SimStep[] = [
        {
          lineIndex: 13,
          stateKind: 'true',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { μικ_σ: sums[minR - 1], θεσ: minR },
          outputs: [],
          explanation: `Το ελάχιστο άθροισμα (${sums[minR - 1]}) ανήκει στη γραμμή θεσ = ${minR}.`,
          matrixState: {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === minR ? 'found' : 'default')),
            rowIds: [...rowIds],
            rowSummaries: [...sums],
            rowSummaryLabel: 'Άθρ.',
            mode: 'row-swap',
            statusText: `Ελάχιστη γραμμή: Γραμμή ${minR} (άθροισμα ${sums[minR - 1]})`,
          },
        },
      ];
      if (minR !== 1) {
        for (let c = 1; c <= 3; c++) {
          const sw = tokens[0][c - 1];
          tokens[0][c - 1] = tokens[minR - 1][c - 1];
          tokens[minR - 1][c - 1] = sw;
        }
        [sums[0], sums[minR - 1]] = [sums[minR - 1], sums[0]];
        [rowIds[0], rowIds[minR - 1]] = [rowIds[minR - 1], rowIds[0]];
        steps.push({
          lineIndex: 16,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { θεσ: minR, Νέα_1η: sums[0] },
          outputs: [],
          explanation: `Αντιμετάθεση 1ης γραμμής με τη γραμμή ${minR}.`,
          matrixState: {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === 1 || r === minR ? 'swap' : 'default')),
            rowIds: [...rowIds],
            rowSummaries: [...sums],
            rowSummaryLabel: 'Άθρ.',
            mode: 'row-swap',
            swapRows: [1, minR],
            swapped: true,
            statusText: `Γραμμή 1 ⇄ Γραμμή ${minR}`,
          },
        });
      }
      steps.push({
        lineIndex: 21,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { 'Σ[1]': sums[0] },
        outputs: [],
        explanation: `Ολοκλήρωση: στην 1η γραμμή βρίσκεται πλέον η γραμμή με άθροισμα ${sums[0]}.`,
        matrixState: {
          arrayName: 'Α',
          rows: 3,
          cols: 3,
          grid: snapshotTokens(tokens, (r) => (r === 1 ? 'sorted' : 'default')),
          rowIds: [...rowIds],
          rowSummaries: [...sums],
          rowSummaryLabel: 'Άθρ.',
          mode: 'row-swap',
          statusText: `Ολοκληρώθηκε! 1η γραμμή: άθροισμα = ${sums[0]}`,
        },
      });
      return steps;
    },
  }),
  buildSwapEx({
    id: 'mat-swap-cols',
    title: 'Σύγκριση: Αντιμετάθεση στηλών σ1 ↔ σ2',
    summary: 'Όταν ανταλλάσσουμε στήλες αντί γραμμών, ο βρόχος τρέχει στις γραμμές ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ.',
    inputsSpec: [
      { name: 'σ1', min: 1, max: 4, step: 1 },
      { name: 'σ2', min: 1, max: 4, step: 1 },
    ],
    presets: [
      { label: 'σ1 = 1, σ2 = 4', values: { σ1: 1, σ2: 4 } },
      { label: 'σ1 = 2, σ2 = 3', values: { σ1: 2, σ2: 3 } },
      { label: 'σ1 = 1, σ2 = 2', values: { σ1: 1, σ2: 2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αντιμετάθεση_Στηλών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], i, σ1, σ2, temp',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ σ1, σ2',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    temp ← Α[i, σ1]',
      '    Α[i, σ1] ← Α[i, σ2]',
      '    Α[i, σ2] ← temp',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    initMatrix: () => ({
      grid: [
        [10, 20, 30, 40],
        [11, 21, 31, 41],
        [12, 22, 32, 42],
      ],
    }),
    run(vals, tokens, rowIds) {
      const c1 = Math.max(1, Math.min(4, Math.trunc(vals.σ1 ?? 1)));
      const c2 = Math.max(1, Math.min(4, Math.trunc(vals.σ2 ?? 4)));
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { σ1: c1, σ2: c2, i: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ σ1=${c1}, σ2=${c2}: Εδώ το σταθερό είναι οι στήλες, άρα τρέχει το i = 1..3.`,
          matrixState: {
            arrayName: 'Α',
            rows: 3,
            cols: 4,
            grid: snapshotTokens(tokens, (_r, c) => (c === c1 || c === c2 ? 'compare' : 'default')),
            rowIds: [...rowIds],
            mode: 'row-swap',
            swapCols: [c1, c2],
            statusText: `Προετοιμασία ανταλλαγής Στήλης ${c1} ⇄ Στήλης ${c2}`,
          },
        },
      ];
      if (c1 !== c2) {
        for (let r = 1; r <= 3; r++) {
          const tmp = tokens[r - 1][c1 - 1].value;
          const sw = tokens[r - 1][c1 - 1];
          tokens[r - 1][c1 - 1] = tokens[r - 1][c2 - 1];
          tokens[r - 1][c2 - 1] = sw;
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { σ1: c1, σ2: c2, i: r, temp: tmp },
            outputs: [],
            explanation: `Γραμμή i=${r}: Α[${r}, ${c1}] ⇄ Α[${r}, ${c2}] (temp=${tmp}).`,
            matrixState: {
              arrayName: 'Α',
              rows: 3,
              cols: 4,
              grid: snapshotTokens(tokens, (rr, cc) =>
                rr === r && (cc === c1 || cc === c2) ? 'swap' : rr < r && (cc === c1 || cc === c2) ? 'found' : 'default'
              ),
              rowIds: [...rowIds],
              activeRow: r,
              mode: 'row-swap',
              swapCols: [c1, c2],
              swapped: true,
              statusText: `i=${r}: Α[${r}, ${c1}] ⇄ Α[${r}, ${c2}]`,
            },
          });
        }
      }
      steps.push({
        lineIndex: 10,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { σ1: c1, σ2: c2 },
        outputs: [],
        explanation: `Ολοκληρώθηκε η αντιμετάθεση των στηλών ${c1} και ${c2}.`,
        matrixState: {
          arrayName: 'Α',
          rows: 3,
          cols: 4,
          grid: snapshotTokens(tokens, (_r, c) => (c === c1 || c === c2 ? 'sorted' : 'default')),
          rowIds: [...rowIds],
          mode: 'row-swap',
          statusText: `Ανταλλαγή Στήλης ${c1} ⇄ ${c2} έτοιμη`,
        },
      });
      return steps;
    },
  }),
  buildSwapEx({
    id: 'mat-square-transpose-inplace',
    title: 'Επιτόπια αναστροφή τετραγωνικού Α[3,3]',
    summary: 'Ανταλλάσσει Α[i, j] ↔ Α[j, i] μόνο στο άνω τρίγωνο (j ΑΠΟ i + 1 ΜΕΧΡΙ Ν), χωρίς δεύτερο πίνακα.',
    inputsSpec: [{ name: 'βάση', min: 1, max: 10, step: 1 }],
    presets: [
      { label: 'βάση = 1', values: { βάση: 1 } },
      { label: 'βάση = 10', values: { βάση: 10 } },
      { label: 'βάση = 5', values: { βάση: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Επιτόπια_Αναστροφή',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], i, j, temp',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 2',
      '    ΓΙΑ j ΑΠΟ i + 1 ΜΕΧΡΙ 3',
      '      temp ← Α[i, j]',
      '      Α[i, j] ← Α[j, i]',
      '      Α[j, i] ← temp',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    initMatrix: (vals) => {
      const b = Math.trunc(vals.βάση ?? 1);
      return {
        grid: [
          [b, b + 1, b + 2],
          [b + 10, b + 11, b + 12],
          [b + 20, b + 21, b + 22],
        ],
      };
    },
    run(_vals, tokens, rowIds) {
      const donePairs = new Set<string>();
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?', temp: '?' },
          outputs: [],
          explanation: 'Για επιτόπια αναστροφή διατρέχουμε ΜΟΝΟ το άνω τρίγωνο (j > i), ώστε κάθε ζεύγος Α[i,j] ↔ Α[j,i] να ανταλλαχθεί ακριβώς μία φορά.',
          matrixState: {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r, c) => (r === c ? 'sorted' : 'default')),
            rowIds: [...rowIds],
            highlightPattern: 'upper-tri',
            mode: 'row-swap',
            statusText: 'Η κύρια διαγώνιος μένει σταθερή· ανταλλάσσουμε μόνο ζεύγη με j > i',
          },
        },
      ];

      for (let i = 1; i <= 2; i++) {
        for (let j = i + 1; j <= 3; j++) {
          const aVal = tokens[i - 1][j - 1].value;
          const bVal = tokens[j - 1][i - 1].value;
          const sw = tokens[i - 1][j - 1];
          tokens[i - 1][j - 1] = tokens[j - 1][i - 1];
          tokens[j - 1][i - 1] = sw;
          donePairs.add(`${i}-${j}`);
          donePairs.add(`${j}-${i}`);
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i, j, temp: aVal, [`Α[${i},${j}]`]: bVal, [`Α[${j},${i}]`]: aVal },
            outputs: [],
            explanation: `i=${i}, j=${j}: temp ← ${aVal}, ανταλλαγή Α[${i}, ${j}] ⇄ Α[${j}, ${i}] (${aVal} ⇄ ${bVal}).`,
            matrixState: {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, c) => {
                if ((r === i && c === j) || (r === j && c === i)) return 'swap';
                if (r === c || donePairs.has(`${r}-${c}`)) return 'found';
                return 'default';
              }),
              rowIds: [...rowIds],
              activeRow: i,
              activeCol: j,
              compareCells: [
                [i, j],
                [j, i],
              ],
              swapped: true,
              highlightPattern: 'upper-tri',
              mode: 'row-swap',
              statusText: `Επιτόπια ανταλλαγή Α[${i},${j}] ⇄ Α[${j},${i}]`,
            },
          });
        }
      }

      steps.push({
        lineIndex: 11,
        stateKind: 'true',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { i: 2, j: 3, Ζεύγη: 3 },
        outputs: [],
        explanation: 'Ο πίνακας Α[3, 3] αναστράφηκε επιτόπια με μόλις Ν*(Ν-1)/2 = 3 αντιμεταθέσεις!',
        matrixState: {
          arrayName: 'Α',
          rows: 3,
          cols: 3,
          grid: snapshotTokens(tokens, () => 'sorted'),
          rowIds: [...rowIds],
          mode: 'row-swap',
          statusText: 'Ολοκληρώθηκε η επιτόπια αναστροφή του Α[3, 3]',
        },
      });
      return steps;
    },
  }),
  buildSwapEx({
    id: 'mat-square-symmetry',
    title: 'Έλεγχος συμμετρικότητας (flag)',
    summary: 'Ελέγχει αν Α[i, j] = Α[j, i] για κάθε j > i με flag ← ΑΛΗΘΗΣ και πρόωρο τερματισμό ΟΣΟ.',
    inputsSpec: [{ name: 'α32', min: 1, max: 9, step: 1 }],
    presets: [
      { label: 'Συμμετρικός (Α[3,2]=6)', values: { α32: 6 } },
      { label: 'Μη συμμετρικός (Α[3,2]=9)', values: { α32: 9 } },
      { label: 'Μη συμμετρικός (Α[3,2]=1)', values: { α32: 1 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Συμμετρίας',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], i, j',
      '  ΛΟΓΙΚΕΣ: flag',
      'ΑΡΧΗ',
      '  flag ← ΑΛΗΘΗΣ',
      '  i ← 1',
      '  ΟΣΟ i <= 2 ΚΑΙ flag = ΑΛΗΘΗΣ ΕΠΑΝΑΛΑΒΕ',
      '    j ← i + 1',
      '    ΟΣΟ j <= 3 ΚΑΙ flag = ΑΛΗΘΗΣ ΕΠΑΝΑΛΑΒΕ',
      '      ΑΝ Α[i, j] <> Α[j, i] ΤΟΤΕ',
      '        flag ← ΨΕΥΔΗΣ',
      '      ΤΕΛΟΣ_ΑΝ',
      '      j ← j + 1',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    i ← i + 1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ flag = ΑΛΗΘΗΣ ΤΟΤΕ',
      '    ΓΡΑΨΕ \'Συμμετρικός\'',
      '  ΑΛΛΙΩΣ',
      '    ΓΡΑΨΕ \'Όχι\'',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    initMatrix: (vals) => ({
      grid: [
        [1, 4, 7],
        [4, 2, 6],
        [7, Math.trunc(vals.α32 ?? 6), 3],
      ],
    }),
    run(_vals, tokens, rowIds) {
      let flag = true;
      const checked = new Set<string>();
      const steps: SimStep[] = [
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { flag: 'ΑΛΗΘΗΣ', i: 1, j: '?' },
          outputs: [],
          explanation: 'Αρχικοποιούμε flag ← ΑΛΗΘΗΣ και συγκρίνουμε συμμετρικά ζεύγη (i, j) και (j, i) για j > i.',
          matrixState: {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r, c) => (r === c ? 'discarded' : 'default')),
            rowIds: [...rowIds],
            highlightPattern: 'upper-tri',
            mode: 'traversal',
            statusText: 'Έναρξη ελέγχου συμμετρίας: flag ← ΑΛΗΘΗΣ',
          },
        },
      ];

      let i = 1;
      while (i <= 2 && flag) {
        let j = i + 1;
        while (j <= 3 && flag) {
          const v1 = Number(tokens[i - 1][j - 1].value);
          const v2 = Number(tokens[j - 1][i - 1].value);
          const equal = v1 === v2;
          if (!equal) {
            flag = false;
          } else {
            checked.add(`${i}-${j}`);
            checked.add(`${j}-${i}`);
          }
          steps.push({
            lineIndex: equal ? 10 : 11,
            stateKind: equal ? 'true' : 'false',
            activeNodeId: 'node-cond',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: {
              i,
              j,
              [`Α[${i},${j}]`]: v1,
              [`Α[${j},${i}]`]: v2,
              flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ',
            },
            outputs: [],
            explanation: equal
              ? `Α[${i},${j}]=${v1} = Α[${j},${i}]=${v2} → Ισχύει η συμμετρία για το ζεύγος, συνεχίζουμε.`
              : `Α[${i},${j}]=${v1} <> Α[${j},${i}]=${v2} → flag ← ΨΕΥΔΗΣ! Πρόωρος τερματισμός βρόχων ΟΣΟ.`,
            matrixState: {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, c) => {
                if ((r === i && c === j) || (r === j && c === i)) return equal ? 'found' : 'swap';
                if (checked.has(`${r}-${c}`)) return 'sorted';
                if (r === c) return 'discarded';
                return 'default';
              }),
              rowIds: [...rowIds],
              activeRow: i,
              activeCol: j,
              compareCells: [
                [i, j],
                [j, i],
              ],
              swapped: !equal,
              highlightPattern: 'upper-tri',
              mode: 'traversal',
              statusText: equal
                ? `Ίσα: Α[${i},${j}]=${v1} και Α[${j},${i}]=${v2}`
                : `Διαφορά! Α[${i},${j}]=${v1} <> Α[${j},${i}]=${v2} → flag = ΨΕΥΔΗΣ`,
            },
          });
          j++;
        }
        i++;
      }

      const outMsg = flag ? 'Συμμετρικός' : 'Όχι';
      steps.push({
        lineIndex: 17,
        stateKind: flag ? 'true' : 'false',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
        outputs: [outMsg],
        explanation: flag
          ? 'Όλα τα συμμετρικά ζεύγη βρέθηκαν ίσα → ΓΡΑΨΕ \'Συμμετρικός\'.'
          : 'Βρέθηκε ασυμφωνία → ΓΡΑΨΕ \'Όχι\'.',
        matrixState: {
          arrayName: 'Α',
          rows: 3,
          cols: 3,
          grid: snapshotTokens(tokens, (r, c) =>
            flag ? 'sorted' : checked.has(`${r}-${c}`) ? 'found' : r === c ? 'discarded' : 'compare'
          ),
          rowIds: [...rowIds],
          mode: 'traversal',
          statusText: flag ? 'Αποτέλεσμα: Ο πίνακας είναι συμμετρικός' : 'Αποτέλεσμα: Ο πίνακας ΔΕΝ είναι συμμετρικός',
        },
      });
      return steps;
    },
  }),
  buildSwapEx({
    id: 'mat-square-mirror-triangle',
    title: 'Κατοπτρισμός κάτω τριγώνου στο άνω',
    summary: 'Αντιγράφει τις αποστάσεις του κάτω τριγώνου στο άνω (Α[i, j] ← Α[j, i]) για δημιουργία συμμετρικού πίνακα.',
    inputsSpec: [{ name: 'δ31', min: 10, max: 90, step: 10 }],
    presets: [
      { label: 'Α[3,1] = 45', values: { δ31: 45 } },
      { label: 'Α[3,1] = 80', values: { δ31: 80 } },
      { label: 'Α[3,1] = 25', values: { δ31: 25 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Κατοπτρισμός_Τριγώνου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 2',
      '    ΓΙΑ j ΑΠΟ i + 1 ΜΕΧΡΙ 3',
      '      Α[i, j] ← Α[j, i]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    initMatrix: (vals) => ({
      grid: [
        [0, 0, 0],
        [20, 0, 0],
        [Math.trunc(vals.δ31 ?? 45), 35, 0],
      ],
    }),
    run(_vals, tokens, rowIds) {
      const mirrored = new Set<string>();
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?' },
          outputs: [],
          explanation: 'Έχουν δοθεί οι αποστάσεις μόνο στο κάτω τρίγωνο (r > c). Θα τις αντιγράψουμε συμμετρικά στο άνω τρίγωνο.',
          matrixState: {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r, c) => (r > c ? 'found' : r === c ? 'discarded' : 'default')),
            rowLabels: ['Πόλη Α', 'Πόλη Β', 'Πόλη Γ'],
            colLabels: ['Πόλη Α', 'Πόλη Β', 'Πόλη Γ'],
            rowIds: [...rowIds],
            highlightPattern: 'lower-tri',
            mode: 'traversal',
            statusText: 'Κάτω τρίγωνο γεμάτο — Άνω τρίγωνο προς κατοπτρισμό',
          },
        },
      ];

      for (let i = 1; i <= 2; i++) {
        for (let j = i + 1; j <= 3; j++) {
          const val = tokens[j - 1][i - 1].value;
          tokens[i - 1][j - 1] = { ...tokens[i - 1][j - 1], value: val };
          mirrored.add(`${i}-${j}`);
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i, j, [`Α[${j},${i}]`]: val, [`Α[${i},${j}]`]: val },
            outputs: [],
            explanation: `Αντιγραφή Α[${i}, ${j}] ← Α[${j}, ${i}] (= ${val}).`,
            matrixState: {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, c) => {
                if (r === i && c === j) return 'active';
                if (r === j && c === i) return 'compare';
                if (r > c || mirrored.has(`${r}-${c}`)) return 'found';
                if (r === c) return 'discarded';
                return 'default';
              }),
              rowLabels: ['Πόλη Α', 'Πόλη Β', 'Πόλη Γ'],
              colLabels: ['Πόλη Α', 'Πόλη Β', 'Πόλη Γ'],
              rowIds: [...rowIds],
              activeRow: i,
              activeCol: j,
              compareCells: [
                [j, i],
                [i, j],
              ],
              highlightPattern: 'upper-tri',
              mode: 'traversal',
              statusText: `Α[${i}, ${j}] ← Α[${j}, ${i}] = ${val}`,
            },
          });
        }
      }

      steps.push({
        lineIndex: 9,
        stateKind: 'true',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { i: 2, j: 3 },
        outputs: [],
        explanation: 'Ο πίνακας αποστάσεων είναι πλέον πλήρης και συμμετρικός ως προς την κύρια διαγώνιο.',
        matrixState: {
          arrayName: 'Α',
          rows: 3,
          cols: 3,
          grid: snapshotTokens(tokens, (r, c) => (r === c ? 'discarded' : 'sorted')),
          rowLabels: ['Πόλη Α', 'Πόλη Β', 'Πόλη Γ'],
          colLabels: ['Πόλη Α', 'Πόλη Β', 'Πόλη Γ'],
          rowIds: [...rowIds],
          mode: 'traversal',
          statusText: 'Ολοκληρώθηκε ο κατοπτρισμός κάτω → άνω τριγώνου',
        },
      });
      return steps;
    },
  }),
];

export const MATRIX_ROW_SWAP_UNIT: UnitContent = {
  id: 'matrix-row-swap',
  shortTitle: 'Αντιμετάθεση γραμμών',
  title: 'Αντιμετάθεση Γραμμών (και Στηλών) Δισδιάστατου Πίνακα',
  subtitle:
    'Ανταλλαγή δύο γραμμών γ1 ↔ γ2 στοιχείο προς στοιχείο (ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν), αντιστροφή γραμμών, παράλληλη αντιμετάθεση και σύγκριση με αντιμετάθεση στηλών.',
  syntaxTitle: '1. Κλασικός Αλγόριθμος Αντιμετάθεσης Γραμμών γ1 ↔ γ2',
  syntaxCode: `ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν          ! Διατρέχουμε ΟΛΕΣ τις στήλες!
  temp ← Α[γ1, j]
  Α[γ1, j] ← Α[γ2, j]
  Α[γ2, j] ← temp
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Στη ΓΛΩΣΣΑ δεν μπορούμε να ανταλλάξουμε δύο ολόκληρες γραμμές με μία εντολή (π.χ. Α[1] ↔ Α[2]). Αντιθέτως, χρησιμοποιούμε ΕΝΑ μονό βρόχο ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν (όπου Ν οι στήλες) και αντιμεταθέτουμε κάθε αντίστοιχο κελί Α[γ1, j] και Α[γ2, j] με τη βοήθεια μίας μεταβλητής temp. Εάν υπάρχουν παράλληλοι μονοδιάστατοι πίνακες (π.χ. ΟΝ[Μ], Σ[Μ]), πρέπει να αντιμετατεθούν και αυτοί!',
  secondaryTheory: {
    title: '2. Αντιμετάθεση Γραμμών vs Αντιμετάθεση Στηλών',
    headers: ['Λειτουργία', 'Βρόχος Επανάληψης', 'Εντολές Ανταλλαγής'],
    rows: [
      {
        cells: ['Ανταλλαγή γραμμών γ1 ↔ γ2', 'ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν', 'Αντιμετάθεση Α[γ1, j] ↔ Α[γ2, j] με temp'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Ανταλλαγή στηλών σ1 ↔ σ2', 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ', 'Αντιμετάθεση Α[i, σ1] ↔ Α[i, σ2] με temp'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Αντιστροφή γραμμών Α[Μ, Ν]', 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ DIV 2', 'Ανταλλαγή γραμμής i με Μ - i + 1'],
        monoColumns: [1],
      },
      {
        cells: ['Παράλληλος 1D πίνακας ΟΝ[Μ]', 'Μία φορά ΕΞΩ από το ΓΙΑ j', 'Αντιμετάθεση ΟΝ[γ1] ↔ ΟΝ[γ2] με t_ον'],
        monoColumns: [2],
      },
      {
        cells: ['Επιτόπια αναστροφή & συμμετρία Α[Ν, Ν]', 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν-1 / ΓΙΑ j ΑΠΟ i+1 ΜΕΧΡΙ Ν', 'Έλεγχος ή ανταλλαγή Α[i, j] με Α[j, i] μόνο στο άνω τρίγωνο'],
        monoColumns: [1, 2],
      },
    ],
  },
  examples: ROW_SWAP_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Ανταλλαγή χωρίς βρόχο (Α[γ1] ↔ Α[γ2])',
      description:
        'Στη ΓΛΩΣΣΑ ο δισδιάστατος πίνακας απαιτεί ΠΑΝΤΑ δύο δείκτες [i, j]. Δεν υπάρχει εντολή αντιγραφής ολόκληρης γραμμής.',
      badCode: `temp ← Α[1]\nΑ[1] ← Α[3]\nΑ[3] ← temp`,
      goodCode: `ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n  temp ← Α[1, j]\n  Α[1, j] ← Α[3, j]\n  Α[3, j] ← temp\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: Σύγχυση ορίων βρόχου (Μ αντί Ν)',
      description:
        'Για να ανταλλάξουμε δύο ΓΡΑΜΜΕΣ πρέπει να περάσουμε από όλες τις ΣΤΗΛΕΣ (1..Ν). Για να ανταλλάξουμε δύο ΣΤΗΛΕΣ περνάμε από όλες τις ΓΡΑΜΜΕΣ (1..Μ).',
      badCode: `! Α[3, 5] — 3 γραμμές, 5 στήλες\nΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3 ! Αφήνει έξω τις στήλες 4, 5!`,
      goodCode: `ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 5\n  ...`,
    },
    {
      title: 'Παγίδα 3: Επανάληψη μέχρι Μ αντί Μ DIV 2 στην αντιστροφή',
      description:
        'Αν στην αντιστροφή γραμμών το i πάει από 1 έως Μ, οι γραμμές θα ανταλλαχθούν ΔΥΟ φορές και ο πίνακας θα επιστρέψει στην αρχική του κατάσταση!',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ! Ανταλλαγή i ↔ Μ - i + 1`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ DIV 2\n  ! Ανταλλαγή i ↔ Μ - i + 1`,
    },
    {
      title: 'Παγίδα 4: Παράλειψη παράλληλων πινάκων κατά την ανταλλαγή γραμμών',
      description:
        'Αν κάθε γραμμή αντιστοιχεί σε ένα όνομα ΟΝ[i] ή άθροισμα Σ[i], όταν ανταλλάσσουμε τις γραμμές γ1, γ2 του Α πρέπει ΟΠΩΣΔΗΠΟΤΕ να ανταλλάξουμε και ΟΝ[γ1] ↔ ΟΝ[γ2].',
      badCode: `! Ανταλλάσσει μόνο τον Α[ , ]`,
      goodCode: `! Ανταλλάσσει Α[γ1,j] ↔ Α[γ2,j] ΚΑΙ ΟΝ[γ1] ↔ ΟΝ[γ2]`,
    },
    {
      title: 'Παγίδα 5: Επιτόπια αναστροφή τετραγωνικού Α[Ν, Ν] σε όλο τον πίνακα',
      description:
        'Για αναστροφή στον ίδιο πίνακα Α, ανταλλάσσουμε Α[i, j] ↔ Α[j, i] ΜΟΝΟ για το άνω τρίγωνο (j ΑΠΟ i + 1 ΜΕΧΡΙ Ν). Αν διασχίσουμε j = 1..Ν ανταλλάσσονται διπλά και μένει ίδιος!',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    ! Α[i, j] ↔ Α[j, i]`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν - 1\n  ΓΙΑ j ΑΠΟ i + 1 ΜΕΧΡΙ Ν\n    ! Α[i, j] ↔ Α[j, i]`,
    },
  ],
};
