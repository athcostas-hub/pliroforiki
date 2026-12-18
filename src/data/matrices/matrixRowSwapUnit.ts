import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { makeMatrixStep, snapshotTokens, toMatrixTokens, type MatrixToken } from './matrixHelpers';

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
        makeMatrixStep(
          3,
          'neutral',
          { γ1: '?', γ2: '?', j: '?', temp: '?' },
          [],
          'ΑΡΧΗ: Έναρξη προγράμματος αντιμετάθεσης δύο γραμμών.',
          {
            arrayName: 'Α',
            rows: 3,
            cols,
            grid: snapshotTokens(tokens),
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: 'Έναρξη προγράμματος',
          },
          'node-start'
        ),
        makeMatrixStep(
          4,
          'neutral',
          { γ1: r1, γ2: r2, j: '?', temp: '?' },
          [],
          `ΔΙΑΒΑΣΕ γ1=${r1}, γ2=${r2}: Θα ανταλλάξουμε τις γραμμές ${r1} και ${r2} στήλη προς στήλη.`,
          {
            arrayName: 'Α',
            rows: 3,
            cols,
            grid: snapshotTokens(tokens, (r) => (r === r1 || r === r2 ? 'compare' : 'default')),
            rowIds: [...rowIds],
            mode: 'row-swap',
            swapRows: [r1, r2],
            statusText: `Προετοιμασία αντιμετάθεσης Γραμμής ${r1} ⇄ Γραμμής ${r2}`,
          },
          'node-input'
        ),
      ];

      for (let c = 1; c <= cols; c++) {
        const v1 = tokens[r1 - 1][c - 1].value;
        const v2 = tokens[r2 - 1][c - 1].value;
        steps.push(
          makeMatrixStep(
            5,
            'neutral',
            { γ1: r1, γ2: r2, j: c, temp: '?' },
            [],
            `ΓΙΑ j ← ${c}: Επιλογή στήλης ${c} για ανταλλαγή Α[${r1},${c}] ⇄ Α[${r2},${c}].`,
            {
              arrayName: 'Α',
              rows: 3,
              cols,
              grid: snapshotTokens(tokens, (r, cc) =>
                (r === r1 || r === r2) && cc === c ? 'compare' : (r === r1 || r === r2) && cc < c ? 'found' : 'default'
              ),
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [r1, r2],
              statusText: `Στήλη j=${c}: έλεγχος Α[${r1},${c}] και Α[${r2},${c}]`,
            }
          ),
          makeMatrixStep(
            6,
            'neutral',
            { γ1: r1, γ2: r2, j: c, temp: v1 },
            [],
            `temp ← Α[${r1}, ${c}] (= ${v1}): Αποθήκευση της τιμής στη βοηθητική temp.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols,
              grid: snapshotTokens(tokens, (r, cc) =>
                (r === r1 || r === r2) && cc === c ? 'compare' : (r === r1 || r === r2) && cc < c ? 'found' : 'default'
              ),
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [r1, r2],
              statusText: `temp ← ${v1}`,
            }
          ),
          makeMatrixStep(
            7,
            'neutral',
            { γ1: r1, γ2: r2, j: c, temp: v1 },
            [],
            `Α[${r1}, ${c}] ← Α[${r2}, ${c}] (= ${v2}): Αντιγραφή από τη γραμμή ${r2} στη γραμμή ${r1}.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols,
              grid: snapshotTokens(tokens, (r, cc) =>
                (r === r1 || r === r2) && cc === c ? 'compare' : (r === r1 || r === r2) && cc < c ? 'found' : 'default'
              ),
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [r1, r2],
              statusText: `Α[${r1}, ${c}] ← ${v2}`,
            }
          )
        );

        if (r1 !== r2) {
          const swappedCell = tokens[r1 - 1][c - 1];
          tokens[r1 - 1][c - 1] = tokens[r2 - 1][c - 1];
          tokens[r2 - 1][c - 1] = swappedCell;
        }

        steps.push(
          makeMatrixStep(
            8,
            'true',
            { γ1: r1, γ2: r2, j: c, temp: v1 },
            [],
            `Α[${r2}, ${c}] ← temp (= ${v1}): Ολοκλήρωση ανταλλαγής Α[${r1},${c}] ⇄ Α[${r2},${c}].`,
            {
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
              swapped: r1 !== r2,
              statusText: `Στήλη ${c}: Α[${r1}, ${c}] ⇄ Α[${r2}, ${c}] (temp=${v1})`,
            }
          ),
          makeMatrixStep(
            9,
            'neutral',
            { γ1: r1, γ2: r2, j: c, temp: v1 },
            [],
            c < cols ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Επόμενη στήλη j=${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Ολοκλήρωση βρόχου j.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols,
              grid: snapshotTokens(tokens, (r, cc) => ((r === r1 || r === r2) && cc <= c ? 'found' : 'default')),
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [r1, r2],
              statusText: `Ολοκληρώθηκε η στήλη ${c}`,
            }
          )
        );
      }

      steps.push(
        makeMatrixStep(
          10,
          'neutral',
          { γ1: r1, γ2: r2 },
          [],
          r1 === r2
            ? 'Επειδή γ1 = γ2, η γραμμή παρέμεινε αμετάβλητη.'
            : `Ολοκληρώθηκε η αντιμετάθεση των γραμμών ${r1} και ${r2}!`,
          {
            arrayName: 'Α',
            rows: 3,
            cols,
            grid: snapshotTokens(tokens, (r) => (r === r1 || r === r2 ? 'sorted' : 'default')),
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: `Ολοκλήρωση αντιμετάθεσης Γραμμής ${r1} ⇄ Γραμμής ${r2}`,
          },
          'node-end'
        )
      );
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
        makeMatrixStep(
          3,
          'neutral',
          { j: '?', temp: '?' },
          [],
          'ΑΡΧΗ: Ανταλλαγή της 1ης γραμμής με την 4η (τελευταία) σε 3 βήματα (j = 1..3).',
          {
            arrayName: 'Α',
            rows: 4,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === 1 || r === 4 ? 'compare' : 'default')),
            rowIds: [...rowIds],
            mode: 'row-swap',
            swapRows: [1, 4],
            statusText: 'Προετοιμασία αντιμετάθεσης 1ης ⇄ 4ης γραμμής',
          },
          'node-start'
        ),
      ];
      for (let c = 1; c <= 3; c++) {
        const tmp = tokens[0][c - 1].value;
        const v4 = tokens[3][c - 1].value;
        steps.push(
          makeMatrixStep(
            4,
            'neutral',
            { j: c, temp: '?' },
            [],
            `ΓΙΑ j ← ${c}: Στήλη ${c} για ανταλλαγή Α[1, ${c}] ⇄ Α[4, ${c}].`,
            {
              arrayName: 'Α',
              rows: 4,
              cols: 3,
              grid: snapshotTokens(tokens, (r, cc) =>
                (r === 1 || r === 4) && cc === c ? 'compare' : (r === 1 || r === 4) && cc < c ? 'found' : 'default'
              ),
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [1, 4],
              statusText: `ΓΙΑ j = ${c}`,
            }
          ),
          makeMatrixStep(
            5,
            'neutral',
            { j: c, temp: tmp },
            [],
            `temp ← Α[1, ${c}] (= ${tmp}).`,
            {
              arrayName: 'Α',
              rows: 4,
              cols: 3,
              grid: snapshotTokens(tokens, (r, cc) =>
                (r === 1 || r === 4) && cc === c ? 'compare' : (r === 1 || r === 4) && cc < c ? 'found' : 'default'
              ),
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [1, 4],
              statusText: `temp ← ${tmp}`,
            }
          ),
          makeMatrixStep(
            6,
            'neutral',
            { j: c, temp: tmp },
            [],
            `Α[1, ${c}] ← Α[4, ${c}] (= ${v4}).`,
            {
              arrayName: 'Α',
              rows: 4,
              cols: 3,
              grid: snapshotTokens(tokens, (r, cc) =>
                (r === 1 || r === 4) && cc === c ? 'compare' : (r === 1 || r === 4) && cc < c ? 'found' : 'default'
              ),
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [1, 4],
              statusText: `Α[1, ${c}] ← ${v4}`,
            }
          )
        );
        const swap = tokens[0][c - 1];
        tokens[0][c - 1] = tokens[3][c - 1];
        tokens[3][c - 1] = swap;
        steps.push(
          makeMatrixStep(
            7,
            'true',
            { j: c, temp: tmp },
            [],
            `Α[4, ${c}] ← temp (= ${tmp}): Α[1, ${c}] ⇄ Α[4, ${c}].`,
            {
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
            }
          ),
          makeMatrixStep(
            8,
            'neutral',
            { j: c, temp: tmp },
            [],
            c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Επόμενη στήλη j=${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=3): Ολοκλήρωση βρόχου j.`,
            {
              arrayName: 'Α',
              rows: 4,
              cols: 3,
              grid: snapshotTokens(tokens, (r, cc) => ((r === 1 || r === 4) && cc <= c ? 'found' : 'default')),
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [1, 4],
              statusText: `Ολοκληρώθηκε η στήλη ${c}`,
            }
          )
        );
      }
      steps.push(
        makeMatrixStep(
          9,
          'neutral',
          { j: 3 },
          [],
          'Η 1η και η 4η γραμμή ανταλλάχθηκαν πλήρως.',
          {
            arrayName: 'Α',
            rows: 4,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === 1 || r === 4 ? 'sorted' : 'default')),
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: 'Ολοκληρώθηκε η ανταλλαγή 1ης ⇄ 4ης γραμμής',
          },
          'node-end'
        )
      );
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
        makeMatrixStep(
          3,
          'neutral',
          { i: '?', j: '?', temp: '?' },
          [],
          'ΑΡΧΗ: Το i φτάνει έως Μ DIV 2 (= 2) ώστε να ανταλλάξουμε 1↔4 και 2↔3 (όχι 2 φορές!).',
          {
            arrayName: 'Α',
            rows: 4,
            cols: 3,
            grid: snapshotTokens(tokens),
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: 'Αναστροφή σειράς γραμμών (i = 1..2)',
          },
          'node-start'
        ),
      ];
      for (let r = 1; r <= 2; r++) {
        const opp = 5 - r;
        steps.push(
          makeMatrixStep(
            4,
            'neutral',
            { i: r, απέναντι: opp, j: '?' },
            [],
            `ΓΙΑ i ← ${r}: Αντιμετάθεση γραμμής ${r} με την απέναντι γραμμή 4 - ${r} + 1 = ${opp}.`,
            {
              arrayName: 'Α',
              rows: 4,
              cols: 3,
              grid: snapshotTokens(tokens, (rr) => (rr === r || rr === opp ? 'compare' : 'default')),
              rowIds: [...rowIds],
              activeRow: r,
              mode: 'row-swap',
              swapRows: [r, opp],
              statusText: `Γραμμή ${r} ⇄ Γραμμή ${opp}`,
            }
          )
        );
        for (let c = 1; c <= 3; c++) {
          const tmp = tokens[r - 1][c - 1].value;
          const vOpp = tokens[opp - 1][c - 1].value;
          steps.push(
            makeMatrixStep(
              5,
              'neutral',
              { i: r, απέναντι: opp, j: c },
              [],
              `ΓΙΑ j ← ${c}: Στήλη ${c} των γραμμών ${r} και ${opp}.`,
              {
                arrayName: 'Α',
                rows: 4,
                cols: 3,
                grid: snapshotTokens(tokens, (rr, cc) => ((rr === r || rr === opp) && cc === c ? 'compare' : 'default')),
                rowIds: [...rowIds],
                activeRow: r,
                activeCol: c,
                mode: 'row-swap',
                swapRows: [r, opp],
                statusText: `i=${r}, j=${c}`,
              }
            ),
            makeMatrixStep(
              6,
              'neutral',
              { i: r, απέναντι: opp, j: c, temp: tmp },
              [],
              `temp ← Α[${r}, ${c}] (= ${tmp}).`,
              {
                arrayName: 'Α',
                rows: 4,
                cols: 3,
                grid: snapshotTokens(tokens, (rr, cc) => ((rr === r || rr === opp) && cc === c ? 'compare' : 'default')),
                rowIds: [...rowIds],
                activeRow: r,
                activeCol: c,
                mode: 'row-swap',
                swapRows: [r, opp],
                statusText: `temp ← ${tmp}`,
              }
            ),
            makeMatrixStep(
              7,
              'neutral',
              { i: r, απέναντι: opp, j: c, temp: tmp },
              [],
              `Α[${r}, ${c}] ← Α[${opp}, ${c}] (= ${vOpp}).`,
              {
                arrayName: 'Α',
                rows: 4,
                cols: 3,
                grid: snapshotTokens(tokens, (rr, cc) => ((rr === r || rr === opp) && cc === c ? 'compare' : 'default')),
                rowIds: [...rowIds],
                activeRow: r,
                activeCol: c,
                mode: 'row-swap',
                swapRows: [r, opp],
                statusText: `Α[${r}, ${c}] ← ${vOpp}`,
              }
            )
          );
          const sw = tokens[r - 1][c - 1];
          tokens[r - 1][c - 1] = tokens[opp - 1][c - 1];
          tokens[opp - 1][c - 1] = sw;
          steps.push(
            makeMatrixStep(
              8,
              'true',
              { i: r, απέναντι: opp, j: c, temp: tmp },
              [],
              `Α[${opp}, ${c}] ← temp (= ${tmp}): ανταλλαγή κελιών Α[${r},${c}] ⇄ Α[${opp},${c}].`,
              {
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
              }
            ),
            makeMatrixStep(
              9,
              'neutral',
              { i: r, απέναντι: opp, j: c, temp: tmp },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Επόμενη στήλη j=${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=3): Τέλος στηλών για i=${r}.`,
              {
                arrayName: 'Α',
                rows: 4,
                cols: 3,
                grid: snapshotTokens(tokens, (rr, cc) => ((rr === r || rr === opp) && cc <= c ? 'found' : 'default')),
                rowIds: [...rowIds],
                activeRow: r,
                activeCol: c,
                mode: 'row-swap',
                swapRows: [r, opp],
                statusText: `Ολοκληρώθηκε η στήλη j=${c}`,
              }
            )
          );
        }
        steps.push(
          makeMatrixStep(
            10,
            'neutral',
            { i: r, απέναντι: opp, j: 3 },
            [],
            r < 2 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${r}): Επόμενη γραμμή i=${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=2): Ολοκλήρωση εξωτερικού βρόχου.`,
            {
              arrayName: 'Α',
              rows: 4,
              cols: 3,
              grid: snapshotTokens(tokens, (rr) => (rr <= r || rr >= opp ? 'sorted' : 'default')),
              rowIds: [...rowIds],
              activeRow: r,
              mode: 'row-swap',
              statusText: `Ολοκληρώθηκε το ζεύγος ${r} ⇄ ${opp}`,
            }
          )
        );
      }
      steps.push(
        makeMatrixStep(
          11,
          'neutral',
          { i: 2, j: 3 },
          [],
          'Όλες οι γραμμές του πίνακα αντιστράφηκαν επιτυχώς!',
          {
            arrayName: 'Α',
            rows: 4,
            cols: 3,
            grid: snapshotTokens(tokens, () => 'sorted'),
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: 'Ολοκλήρωση αντιστροφής γραμμών',
          },
          'node-end'
        )
      );
      return steps;
    },
  }),
  buildSwapEx({
    id: 'mat-swap-max-to-first',
    title: 'Γραμμή του max στην 1η θέση',
    summary: 'Εύρεση της γραμμής θεσ_γρ με το μέγιστο στοιχείο και αντιμετάθεση με τη γραμμή 1.',
    inputsSpec: [{ name: 'τιμή32', min: 10, max: 99, step: 1 }],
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
      let bestC = 1;
      const steps: SimStep[] = [
        makeMatrixStep(
          3,
          'neutral',
          { μεγ: '?', θεσ_γρ: '?', i: '?', j: '?' },
          [],
          'ΑΡΧΗ: Θα βρούμε τη γραμμή του ολικού μέγιστου και θα τη μεταφέρουμε στην 1η θέση.',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens),
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: 'Έναρξη αναζήτησης μεγίστου',
          },
          'node-start'
        ),
        makeMatrixStep(
          4,
          'neutral',
          { μεγ: maxVal, θεσ_γρ: '?', i: '?', j: '?' },
          [],
          `μεγ ← Α[1, 1] (= ${maxVal}): Αρχικοποίηση μέγιστου από το πρώτο κελί.`,
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r, c) => (r === 1 && c === 1 ? 'found' : 'default')),
            rowIds: [...rowIds],
            activeRow: 1,
            activeCol: 1,
            mode: 'row-swap',
            statusText: `μεγ ← ${maxVal}`,
          }
        ),
        makeMatrixStep(
          5,
          'neutral',
          { μεγ: maxVal, θεσ_γρ: 1, i: '?', j: '?' },
          [],
          'θεσ_γρ ← 1: Προσωρινά το μέγιστο βρίσκεται στη γραμμή 1.',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r, c) => (r === 1 && c === 1 ? 'found' : 'default')),
            rowIds: [...rowIds],
            activeRow: 1,
            activeCol: 1,
            mode: 'row-swap',
            statusText: `μεγ = ${maxVal}, θεσ_γρ = 1`,
          }
        ),
      ];

      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            6,
            'neutral',
            { i: r, j: '?', μεγ: maxVal, θεσ_γρ: bestR },
            [],
            `ΓΙΑ i ← ${r}: Σάρωση της γραμμής ${r}.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default')),
              rowIds: [...rowIds],
              activeRow: r,
              mode: 'row-swap',
              statusText: `Γραμμή i = ${r}`,
            }
          )
        );
        for (let c = 1; c <= 3; c++) {
          const v = Number(tokens[r - 1][c - 1].value);
          const better = v > maxVal;
          steps.push(
            makeMatrixStep(
              7,
              'neutral',
              { i: r, j: c, μεγ: maxVal, θεσ_γρ: bestR },
              [],
              `ΓΙΑ j ← ${c}: Εξέταση κελιού Α[${r}, ${c}] = ${v}.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (rr, cc) =>
                  rr === r && cc === c ? 'active' : rr === bestR && cc === bestC ? 'found' : 'default'
                ),
                rowIds: [...rowIds],
                activeRow: r,
                activeCol: c,
                mode: 'row-swap',
                statusText: `Έλεγχος Α[${r}, ${c}] = ${v}`,
              }
            ),
            makeMatrixStep(
              8,
              better ? 'true' : 'false',
              { i: r, j: c, [`Α[${r},${c}]`]: v, μεγ: maxVal, θεσ_γρ: bestR },
              [],
              better
                ? `Α[${r}, ${c}] = ${v} > μεγ (${maxVal}) → ΑΛΗΘΗΣ! Ενημέρωση μέγιστου.`
                : `Α[${r}, ${c}] = ${v} <= μεγ (${maxVal}) → ΨΕΥΔΗΣ.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (rr, cc) =>
                  rr === r && cc === c ? 'compare' : rr === bestR && cc === bestC ? 'found' : 'default'
                ),
                rowIds: [...rowIds],
                activeRow: r,
                activeCol: c,
                mode: 'row-swap',
                statusText: `Σύγκριση ${v} > ${maxVal}`,
              },
              'node-cond'
            )
          );
          if (better) {
            maxVal = v;
            bestR = r;
            bestC = c;
            steps.push(
              makeMatrixStep(
                9,
                'true',
                { i: r, j: c, μεγ: maxVal, θεσ_γρ: bestR },
                [],
                `μεγ ← Α[${r}, ${c}] (= ${maxVal}).`,
                {
                  arrayName: 'Α',
                  rows: 3,
                  cols: 3,
                  grid: snapshotTokens(tokens, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default')),
                  rowIds: [...rowIds],
                  activeRow: r,
                  activeCol: c,
                  mode: 'row-swap',
                  statusText: `Νέο μεγ = ${maxVal}`,
                }
              ),
              makeMatrixStep(
                10,
                'true',
                { i: r, j: c, μεγ: maxVal, θεσ_γρ: bestR },
                [],
                `θεσ_γρ ← ${bestR}: Καταγραφή της γραμμής του μέγιστου.`,
                {
                  arrayName: 'Α',
                  rows: 3,
                  cols: 3,
                  grid: snapshotTokens(tokens, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default')),
                  rowIds: [...rowIds],
                  activeRow: r,
                  activeCol: c,
                  mode: 'row-swap',
                  statusText: `μεγ = ${maxVal} στη Γραμμή ${bestR}`,
                }
              )
            );
          }
          steps.push(
            makeMatrixStep(
              11,
              'neutral',
              { i: r, j: c, μεγ: maxVal, θεσ_γρ: bestR },
              [],
              'ΤΕΛΟΣ_ΑΝ.',
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default')),
                rowIds: [...rowIds],
                activeRow: r,
                activeCol: c,
                mode: 'row-swap',
                statusText: `μεγ = ${maxVal} (γραμμή ${bestR})`,
              }
            ),
            makeMatrixStep(
              12,
              'neutral',
              { i: r, j: c, μεγ: maxVal, θεσ_γρ: bestR },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Επόμενη στήλη.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=3): Τέλος γραμμής ${r}.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default')),
                rowIds: [...rowIds],
                activeRow: r,
                activeCol: c,
                mode: 'row-swap',
                statusText: `Τέλος j=${c}`,
              }
            )
          );
        }
        steps.push(
          makeMatrixStep(
            13,
            'neutral',
            { i: r, μεγ: maxVal, θεσ_γρ: bestR },
            [],
            r < 3
              ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${r}): Επόμενη γραμμή i=${r + 1}.`
              : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=3): Το ολικό μέγιστο (${maxVal}) βρίσκεται στη γραμμή θεσ_γρ = ${bestR}.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (rr) => (rr === bestR ? 'found' : 'default')),
              rowIds: [...rowIds],
              activeRow: bestR,
              mode: 'row-swap',
              statusText: `Βρέθηκε max=${maxVal} στη Γραμμή ${bestR}`,
            }
          )
        );
      }

      steps.push(
        makeMatrixStep(
          14,
          bestR !== 1 ? 'true' : 'false',
          { μεγ: maxVal, θεσ_γρ: bestR },
          [],
          bestR !== 1
            ? `ΑΝ θεσ_γρ (${bestR}) <> 1 → ΑΛΗΘΗΣ! Θα αντιμεταθέσουμε τη γραμμή 1 με τη γραμμή ${bestR}.`
            : 'ΑΝ θεσ_γρ (1) <> 1 → ΨΕΥΔΗΣ: Το μέγιστο βρίσκεται ήδη στην 1η γραμμή.',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === 1 || r === bestR ? (bestR !== 1 ? 'compare' : 'sorted') : 'default')),
            rowIds: [...rowIds],
            mode: 'row-swap',
            swapRows: bestR !== 1 ? [1, bestR] : undefined,
            statusText: bestR !== 1 ? `Αντιμετάθεση 1ης ⇄ ${bestR}ης γραμμής` : 'Η γραμμή 1 έχει ήδη το μέγιστο',
          },
          'node-cond'
        )
      );

      if (bestR !== 1) {
        for (let c = 1; c <= 3; c++) {
          const tmp = tokens[0][c - 1].value;
          const vBest = tokens[bestR - 1][c - 1].value;
          steps.push(
            makeMatrixStep(
              15,
              'neutral',
              { θεσ_γρ: bestR, j: c },
              [],
              `ΓΙΑ j ← ${c}: Στήλη ${c} για ανταλλαγή Α[1, ${c}] ⇄ Α[${bestR}, ${c}].`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, cc) => ((r === 1 || r === bestR) && cc === c ? 'compare' : 'default')),
                rowIds: [...rowIds],
                activeCol: c,
                mode: 'row-swap',
                swapRows: [1, bestR],
                statusText: `Στήλη j = ${c}`,
              }
            ),
            makeMatrixStep(
              16,
              'neutral',
              { θεσ_γρ: bestR, j: c, temp: tmp },
              [],
              `temp ← Α[1, ${c}] (= ${tmp}).`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, cc) => ((r === 1 || r === bestR) && cc === c ? 'compare' : 'default')),
                rowIds: [...rowIds],
                activeCol: c,
                mode: 'row-swap',
                swapRows: [1, bestR],
                statusText: `temp ← ${tmp}`,
              }
            ),
            makeMatrixStep(
              17,
              'neutral',
              { θεσ_γρ: bestR, j: c, temp: tmp },
              [],
              `Α[1, ${c}] ← Α[${bestR}, ${c}] (= ${vBest}).`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, cc) => ((r === 1 || r === bestR) && cc === c ? 'compare' : 'default')),
                rowIds: [...rowIds],
                activeCol: c,
                mode: 'row-swap',
                swapRows: [1, bestR],
                statusText: `Α[1, ${c}] ← ${vBest}`,
              }
            )
          );
          const sw = tokens[0][c - 1];
          tokens[0][c - 1] = tokens[bestR - 1][c - 1];
          tokens[bestR - 1][c - 1] = sw;
          steps.push(
            makeMatrixStep(
              18,
              'true',
              { θεσ_γρ: bestR, j: c, temp: tmp },
              [],
              `Α[${bestR}, ${c}] ← temp (= ${tmp}): Αντιμετάθεση Α[1, ${c}] ⇄ Α[${bestR}, ${c}].`,
              {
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
              }
            ),
            makeMatrixStep(
              19,
              'neutral',
              { θεσ_γρ: bestR, j: c, temp: tmp },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Επόμενη στήλη.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=3): Ολοκλήρωση ανταλλαγής γραμμών.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, cc) => ((r === 1 || r === bestR) && cc <= c ? 'found' : 'default')),
                rowIds: [...rowIds],
                activeCol: c,
                mode: 'row-swap',
                swapRows: [1, bestR],
                statusText: `Ολοκληρώθηκε η στήλη j=${c}`,
              }
            )
          );
        }
      }

      steps.push(
        makeMatrixStep(
          20,
          'neutral',
          { μεγ: maxVal, θεσ_γρ: bestR },
          [],
          'ΤΕΛΟΣ_ΑΝ.',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === 1 ? 'sorted' : 'default')),
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: `Η 1η γραμμή περιέχει το max (${maxVal})`,
          }
        ),
        makeMatrixStep(
          21,
          'neutral',
          { μεγ: maxVal, '1η_γραμμή': 'Έτοιμη' },
          [],
          'Η γραμμή με το ολικό μέγιστο είναι πλέον η 1η γραμμή.',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === 1 ? 'sorted' : 'default')),
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: `Η 1η γραμμή περιέχει το max (${maxVal})`,
          },
          'node-end'
        )
      );
      return steps;
    },
  }),
  buildSwapEx({
    id: 'mat-swap-cond-neighbors',
    title: 'Ανταλλαγή γειτονικών υπό συνθήκη',
    summary: 'Αν το άθροισμα γραμμής i > άθροισμα γραμμής i+1, αντιμεταθέτει τις δύο γραμμές.',
    inputsSpec: [{ name: 'βάση1', min: 5, max: 25, step: 5 }],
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
        makeMatrixStep(
          3,
          'neutral',
          { Σ1: rowSums[0], Σ2: rowSums[1], Σ3: rowSums[2] },
          [],
          `ΑΡΧΗ: Αθροίσματα γραμμών Σ = [${rowSums.join(', ')}]. Ελέγχουμε γειτονικές γραμμές i και i+1.`,
          {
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
          'node-start'
        ),
      ];
      for (let r = 1; r <= 2; r++) {
        const cond = rowSums[r - 1] > rowSums[r];
        steps.push(
          makeMatrixStep(
            4,
            'neutral',
            { i: r, [`Σ[${r}]`]: rowSums[r - 1], [`Σ[${r + 1}]`]: rowSums[r] },
            [],
            `ΓΙΑ i ← ${r}: Εξέταση γειτονικών γραμμών ${r} και ${r + 1}.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (rr) => (rr === r || rr === r + 1 ? 'compare' : 'default')),
              rowIds: [...rowIds],
              rowSummaries: [...rowSums],
              rowSummaryLabel: 'Σ[i]',
              mode: 'row-swap',
              statusText: `ΓΙΑ i = ${r}`,
            }
          ),
          makeMatrixStep(
            5,
            cond ? 'true' : 'false',
            { i: r, [`Σ[${r}]`]: rowSums[r - 1], [`Σ[${r + 1}]`]: rowSums[r] },
            [],
            cond
              ? `Σ[${r}]=${rowSums[r - 1]} > Σ[${r + 1}]=${rowSums[r]} → ΑΛΗΘΗΣ! Αντιμετάθεση γραμμών ${r} ⇄ ${r + 1}.`
              : `Σ[${r}]=${rowSums[r - 1]} <= Σ[${r + 1}]=${rowSums[r]} → Καμία ανταλλαγή.`,
            {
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
            'node-cond'
          )
        );
        if (cond) {
          for (let c = 1; c <= 3; c++) {
            const v1 = tokens[r - 1][c - 1].value;
            const v2 = tokens[r][c - 1].value;
            steps.push(
              makeMatrixStep(
                6,
                'neutral',
                { i: r, j: c },
                [],
                `ΓΙΑ j ← ${c}: Ανταλλαγή κελιών Α[${r}, ${c}] ⇄ Α[${r + 1}, ${c}].`,
                {
                  arrayName: 'Α',
                  rows: 3,
                  cols: 3,
                  grid: snapshotTokens(tokens, (rr, cc) => ((rr === r || rr === r + 1) && cc === c ? 'compare' : 'default')),
                  rowIds: [...rowIds],
                  rowSummaries: [...rowSums],
                  rowSummaryLabel: 'Σ[i]',
                  activeCol: c,
                  mode: 'row-swap',
                  swapRows: [r, r + 1],
                  statusText: `Στήλη j = ${c}`,
                }
              ),
              makeMatrixStep(
                7,
                'neutral',
                { i: r, j: c, temp: v1 },
                [],
                `temp ← Α[${r}, ${c}] (= ${v1}).`,
                {
                  arrayName: 'Α',
                  rows: 3,
                  cols: 3,
                  grid: snapshotTokens(tokens, (rr, cc) => ((rr === r || rr === r + 1) && cc === c ? 'compare' : 'default')),
                  rowIds: [...rowIds],
                  rowSummaries: [...rowSums],
                  rowSummaryLabel: 'Σ[i]',
                  activeCol: c,
                  mode: 'row-swap',
                  swapRows: [r, r + 1],
                  statusText: `temp ← ${v1}`,
                }
              ),
              makeMatrixStep(
                8,
                'neutral',
                { i: r, j: c, temp: v1 },
                [],
                `Α[${r}, ${c}] ← Α[${r + 1}, ${c}] (= ${v2}).`,
                {
                  arrayName: 'Α',
                  rows: 3,
                  cols: 3,
                  grid: snapshotTokens(tokens, (rr, cc) => ((rr === r || rr === r + 1) && cc === c ? 'compare' : 'default')),
                  rowIds: [...rowIds],
                  rowSummaries: [...rowSums],
                  rowSummaryLabel: 'Σ[i]',
                  activeCol: c,
                  mode: 'row-swap',
                  swapRows: [r, r + 1],
                  statusText: `Α[${r}, ${c}] ← ${v2}`,
                }
              )
            );
            const sw = tokens[r - 1][c - 1];
            tokens[r - 1][c - 1] = tokens[r][c - 1];
            tokens[r][c - 1] = sw;
            steps.push(
              makeMatrixStep(
                9,
                'true',
                { i: r, j: c, temp: v1 },
                [],
                `Α[${r + 1}, ${c}] ← temp (= ${v1}).`,
                {
                  arrayName: 'Α',
                  rows: 3,
                  cols: 3,
                  grid: snapshotTokens(tokens, (rr, cc) => ((rr === r || rr === r + 1) && cc === c ? 'swap' : 'default')),
                  rowIds: [...rowIds],
                  rowSummaries: [...rowSums],
                  rowSummaryLabel: 'Σ[i]',
                  activeCol: c,
                  mode: 'row-swap',
                  swapRows: [r, r + 1],
                  swapped: true,
                  statusText: `Α[${r}, ${c}] ⇄ Α[${r + 1}, ${c}]`,
                }
              ),
              makeMatrixStep(
                10,
                'neutral',
                { i: r, j: c, temp: v1 },
                [],
                c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Επόμενη στήλη.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=3): Ανταλλάχθηκαν όλες οι στήλες.`,
                {
                  arrayName: 'Α',
                  rows: 3,
                  cols: 3,
                  grid: snapshotTokens(tokens, (rr, cc) => ((rr === r || rr === r + 1) && cc <= c ? 'found' : 'default')),
                  rowIds: [...rowIds],
                  rowSummaries: [...rowSums],
                  rowSummaryLabel: 'Σ[i]',
                  activeCol: c,
                  mode: 'row-swap',
                  swapRows: [r, r + 1],
                  statusText: `Ολοκληρώθηκε η στήλη ${c}`,
                }
              )
            );
          }
          const sTmp = rowSums[r - 1];
          const sNext = rowSums[r];
          steps.push(
            makeMatrixStep(
              11,
              'neutral',
              { i: r, temp: sTmp, Σ: rowSums.join(', ') },
              [],
              `temp ← Σ[${r}] (= ${sTmp}): Προετοιμασία ανταλλαγής παράλληλου πίνακα Σ.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (rr) => (rr === r || rr === r + 1 ? 'compare' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...rowSums],
                rowSummaryLabel: 'Σ[i]',
                mode: 'row-swap',
                swapRows: [r, r + 1],
                statusText: `temp ← Σ[${r}] (${sTmp})`,
              }
            ),
            makeMatrixStep(
              12,
              'neutral',
              { i: r, temp: sTmp, Σ: rowSums.join(', ') },
              [],
              `Σ[${r}] ← Σ[${r + 1}] (= ${sNext}).`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (rr) => (rr === r || rr === r + 1 ? 'compare' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...rowSums],
                rowSummaryLabel: 'Σ[i]',
                mode: 'row-swap',
                swapRows: [r, r + 1],
                statusText: `Σ[${r}] ← ${sNext}`,
              }
            )
          );
          [rowSums[r - 1], rowSums[r]] = [rowSums[r], rowSums[r - 1]];
          [rowIds[r - 1], rowIds[r]] = [rowIds[r], rowIds[r - 1]];
          steps.push(
            makeMatrixStep(
              13,
              'true',
              { i: r, temp: sTmp, Σ: rowSums.join(', ') },
              [],
              `Σ[${r + 1}] ← temp (= ${sTmp}): Ανταλλάχθηκαν οι γραμμές ${r} ⇄ ${r + 1} μαζί με τον παράλληλο πίνακα Σ!`,
              {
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
              }
            )
          );
        }
        steps.push(
          makeMatrixStep(
            14,
            'neutral',
            { i: r, Σ: rowSums.join(', ') },
            [],
            'ΤΕΛΟΣ_ΑΝ.',
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens),
              rowIds: [...rowIds],
              rowSummaries: [...rowSums],
              rowSummaryLabel: 'Σ[i]',
              mode: 'row-swap',
              statusText: `Σ = [${rowSums.join(', ')}]`,
            }
          ),
          makeMatrixStep(
            15,
            'neutral',
            { i: r, Σ: rowSums.join(', ') },
            [],
            r < 2 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${r}): Επόμενο ζεύγος i=${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=2): Τέλος περάσματος.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens),
              rowIds: [...rowIds],
              rowSummaries: [...rowSums],
              rowSummaryLabel: 'Σ[i]',
              mode: 'row-swap',
              statusText: `Τέλος ελέγχου για i=${r}`,
            }
          )
        );
      }
      steps.push(
        makeMatrixStep(
          16,
          'neutral',
          { Σ: rowSums.join(', ') },
          [],
          'Ολοκληρώθηκε το πέρασμα ελέγχου γειτονικών γραμμών.',
          {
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
          'node-end'
        )
      );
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
      '  ΧΑΡΑΚΤΗΡΕΣ: ΟΝ[3], προσ_ον',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ γ1, γ2',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    temp ← Α[γ1, j]',
      '    Α[γ1, j] ← Α[γ2, j]',
      '    Α[γ2, j] ← temp',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  προσ_ον ← ΟΝ[γ1]',
      '  ΟΝ[γ1] ← ΟΝ[γ2]',
      '  ΟΝ[γ2] ← προσ_ον',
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
        makeMatrixStep(
          4,
          'neutral',
          { γ1: '?', γ2: '?', ΟΝ: nm.join(', ') },
          [],
          'ΑΡΧΗ: Παράλληλη αντιμετάθεση γραμμών του Α και του πίνακα ονομάτων ΟΝ.',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens),
            rowLabels: [...nm],
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: 'Έναρξη προγράμματος',
          },
          'node-start'
        ),
        makeMatrixStep(
          5,
          'neutral',
          { γ1: r1, γ2: r2, ΟΝ: nm.join(', ') },
          [],
          `ΔΙΑΒΑΣΕ γ1=${r1}, γ2=${r2}: Θα ανταλλάξουμε βαθμούς και ονόματα για ${nm[r1 - 1]} ⇄ ${nm[r2 - 1]}.`,
          {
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
          'node-input'
        ),
      ];
      for (let c = 1; c <= 3; c++) {
        const v1 = tokens[r1 - 1][c - 1].value;
        const v2 = tokens[r2 - 1][c - 1].value;
        steps.push(
          makeMatrixStep(
            6,
            'neutral',
            { γ1: r1, γ2: r2, j: c },
            [],
            `ΓΙΑ j ← ${c}: Ανταλλαγή βαθμών στη στήλη ${c}.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, cc) => ((r === r1 || r === r2) && cc === c ? 'compare' : 'default')),
              rowLabels: [...nm],
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [r1, r2],
              statusText: `Στήλη j = ${c}`,
            }
          ),
          makeMatrixStep(
            7,
            'neutral',
            { γ1: r1, γ2: r2, j: c, temp: v1 },
            [],
            `temp ← Α[${r1}, ${c}] (= ${v1}).`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, cc) => ((r === r1 || r === r2) && cc === c ? 'compare' : 'default')),
              rowLabels: [...nm],
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [r1, r2],
              statusText: `temp ← ${v1}`,
            }
          ),
          makeMatrixStep(
            8,
            'neutral',
            { γ1: r1, γ2: r2, j: c, temp: v1 },
            [],
            `Α[${r1}, ${c}] ← Α[${r2}, ${c}] (= ${v2}).`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, cc) => ((r === r1 || r === r2) && cc === c ? 'compare' : 'default')),
              rowLabels: [...nm],
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [r1, r2],
              statusText: `Α[${r1}, ${c}] ← ${v2}`,
            }
          )
        );
        if (r1 !== r2) {
          const sw = tokens[r1 - 1][c - 1];
          tokens[r1 - 1][c - 1] = tokens[r2 - 1][c - 1];
          tokens[r2 - 1][c - 1] = sw;
        }
        steps.push(
          makeMatrixStep(
            9,
            'true',
            { γ1: r1, γ2: r2, j: c, temp: v1 },
            [],
            `Α[${r2}, ${c}] ← temp (= ${v1}): Α[${r1}, ${c}] ⇄ Α[${r2}, ${c}].`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, cc) => ((r === r1 || r === r2) && cc === c ? 'swap' : 'default')),
              rowLabels: [...nm],
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [r1, r2],
              swapped: r1 !== r2,
              statusText: `Α[${r1}, ${c}] ⇄ Α[${r2}, ${c}]`,
            }
          ),
          makeMatrixStep(
            10,
            'neutral',
            { γ1: r1, γ2: r2, j: c, temp: v1 },
            [],
            c < 3
              ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Επόμενη στήλη.`
              : 'ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=3): Οι βαθμοί μετακινήθηκαν, μένει η ανταλλαγή των ονομάτων ΟΝ!',
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, cc) => ((r === r1 || r === r2) && cc <= c ? 'found' : 'default')),
              rowLabels: [...nm],
              rowIds: [...rowIds],
              activeCol: c,
              mode: 'row-swap',
              swapRows: [r1, r2],
              statusText: c < 3 ? `Ολοκληρώθηκε η στήλη ${c}` : 'Τώρα ανταλλάσσουμε και τα ονόματα ΟΝ!',
            }
          )
        );
      }
      const n1 = nm[r1 - 1];
      const n2 = nm[r2 - 1];
      steps.push(
        makeMatrixStep(
          11,
          'neutral',
          { γ1: r1, γ2: r2, προσ_ον: n1, ΟΝ: nm.join(', ') },
          [],
          `προσ_ον ← ΟΝ[${r1}] ('${n1}'): Προσωρινή αποθήκευση του ονόματος.`,
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === r1 || r === r2 ? 'compare' : 'default')),
            rowLabels: [...nm],
            rowIds: [...rowIds],
            mode: 'row-swap',
            swapRows: [r1, r2],
            statusText: `προσ_ον ← '${n1}'`,
          }
        ),
        makeMatrixStep(
          12,
          'neutral',
          { γ1: r1, γ2: r2, προσ_ον: n1, ΟΝ: nm.join(', ') },
          [],
          `ΟΝ[${r1}] ← ΟΝ[${r2}] ('${n2}').`,
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === r1 || r === r2 ? 'compare' : 'default')),
            rowLabels: [...nm],
            rowIds: [...rowIds],
            mode: 'row-swap',
            swapRows: [r1, r2],
            statusText: `ΟΝ[${r1}] ← '${n2}'`,
          }
        )
      );
      if (r1 !== r2) {
        [nm[r1 - 1], nm[r2 - 1]] = [nm[r2 - 1], nm[r1 - 1]];
        [rowIds[r1 - 1], rowIds[r2 - 1]] = [rowIds[r2 - 1], rowIds[r1 - 1]];
      }
      steps.push(
        makeMatrixStep(
          13,
          'true',
          { γ1: r1, γ2: r2, προσ_ον: n1, ΟΝ: nm.join(', ') },
          [],
          `ΟΝ[${r2}] ← προσ_ον ('${n1}'): Ανταλλάχθηκαν και τα ΟΝ[${r1}] ⇄ ΟΝ[${r2}]! Ο παραλληλισμός διατηρήθηκε.`,
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === r1 || r === r2 ? 'swap' : 'default')),
            rowLabels: [...nm],
            rowIds: [...rowIds],
            mode: 'row-swap',
            swapRows: [r1, r2],
            swapped: r1 !== r2,
            statusText: `ΟΝ[${r1}] ⇄ ΟΝ[${r2}]`,
          }
        ),
        makeMatrixStep(
          14,
          'neutral',
          { ΟΝ: nm.join(', ') },
          [],
          `ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η παράλληλη αντιμετάθεση (${nm.join(', ')}).`,
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === r1 || r === r2 ? 'sorted' : 'default')),
            rowLabels: [...nm],
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: `Ολοκληρώθηκε: ${nm.join(', ')}`,
          },
          'node-end'
        )
      );
      return steps;
    },
  }),
  buildSwapEx({
    id: 'mat-swap-min-sum-top',
    title: 'Γραμμή με min άθροισμα στην 1η θέση',
    summary: 'Εύρεση γραμμής με ελάχιστο άθροισμα και αντιμετάθεση με τη γραμμή 1.',
    inputsSpec: [{ name: 'βάση3', min: 1, max: 15, step: 1 }],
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
      '    ΑΝ i = 1 ΤΟΤΕ',
      '      μικ_σ ← σ',
      '      θεσ ← 1',
      '    ΑΛΛΙΩΣ_ΑΝ σ < μικ_σ ΤΟΤΕ',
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
      const sums: Array<number | string> = ['?', '?', '?'];
      let minSum = 0;
      let minR = 1;
      const steps: SimStep[] = [
        makeMatrixStep(
          3,
          'neutral',
          { i: '?', j: '?', σ: '?', μικ_σ: '?', θεσ: '?' },
          [],
          'ΑΡΧΗ: Θα υπολογίσουμε το άθροισμα κάθε γραμμής για να βρούμε την ελάχιστη και να την ανεβάσουμε στην 1η θέση.',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens),
            rowIds: [...rowIds],
            rowSummaries: [...sums],
            rowSummaryLabel: 'Άθρ.',
            mode: 'row-swap',
            statusText: 'Έναρξη υπολογισμού αθροισμάτων γραμμών',
          },
          'node-start'
        ),
      ];

      for (let r = 1; r <= 3; r++) {
        let s = 0;
        steps.push(
          makeMatrixStep(
            4,
            'neutral',
            { i: r, σ: '?', μικ_σ: r === 1 ? '?' : minSum, θεσ: r === 1 ? '?' : minR },
            [],
            `ΓΙΑ i ← ${r}: Υπολογισμός αθροίσματος της γραμμής ${r}.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (rr) => (rr === r ? 'compare' : r > 1 && rr === minR ? 'found' : 'default')),
              rowIds: [...rowIds],
              rowSummaries: [...sums],
              rowSummaryLabel: 'Άθρ.',
              activeRow: r,
              mode: 'row-swap',
              statusText: `Γραμμή i = ${r}`,
            }
          ),
          makeMatrixStep(
            5,
            'neutral',
            { i: r, σ: 0, μικ_σ: r === 1 ? '?' : minSum, θεσ: r === 1 ? '?' : minR },
            [],
            `σ ← 0: Μηδενισμός αθροιστή για τη γραμμή ${r}.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (rr) => (rr === r ? 'compare' : r > 1 && rr === minR ? 'found' : 'default')),
              rowIds: [...rowIds],
              rowSummaries: [...sums],
              rowSummaryLabel: 'Άθρ.',
              activeRow: r,
              mode: 'row-swap',
              statusText: `σ ← 0 (Γραμμή ${r})`,
            }
          )
        );
        for (let c = 1; c <= 3; c++) {
          const val = Number(tokens[r - 1][c - 1].value);
          steps.push(
            makeMatrixStep(
              6,
              'neutral',
              { i: r, j: c, σ: s, μικ_σ: r === 1 ? '?' : minSum, θεσ: r === 1 ? '?' : minR },
              [],
              `ΓΙΑ j ← ${c}: Στήλη ${c} της γραμμής ${r}.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (rr, cc) => (rr === r && cc === c ? 'active' : r > 1 && rr === minR ? 'found' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...sums],
                rowSummaryLabel: 'Άθρ.',
                activeRow: r,
                activeCol: c,
                mode: 'row-swap',
                statusText: `Α[${r}, ${c}] = ${val}`,
              }
            )
          );
          s += val;
          sums[r - 1] = s;
          steps.push(
            makeMatrixStep(
              7,
              'neutral',
              { i: r, j: c, σ: s, μικ_σ: r === 1 ? '?' : minSum, θεσ: r === 1 ? '?' : minR },
              [],
              `σ ← σ + Α[${r}, ${c}] (= ${s}).`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (rr, cc) => (rr === r && cc === c ? 'active' : r > 1 && rr === minR ? 'found' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...sums],
                rowSummaryLabel: 'Άθρ.',
                activeRow: r,
                activeCol: c,
                mode: 'row-swap',
                statusText: `σ = ${s}`,
              }
            ),
            makeMatrixStep(
              8,
              'neutral',
              { i: r, j: c, σ: s, μικ_σ: r === 1 ? '?' : minSum, θεσ: r === 1 ? '?' : minR },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Επόμενη στήλη.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=3): Άθροισμα γραμμής ${r} = ${s}.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (rr) => (r > 1 && rr === minR ? 'found' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...sums],
                rowSummaryLabel: 'Άθρ.',
                activeRow: r,
                activeCol: c,
                mode: 'row-swap',
                statusText: `Άθροισμα γραμμής ${r}: ${s}`,
              }
            )
          );
        }
        if (r === 1) {
          steps.push(
            makeMatrixStep(
              9,
              'true',
              { i: r, σ: s, μικ_σ: '?', θεσ: '?' },
              [],
              `ΑΝ i = 1 → ΑΛΗΘΗΣ! Αρχικοποίηση ελάχιστου αθροίσματος από τη γραμμή 1 (${s}).`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (rr) => (rr === r ? 'compare' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...sums],
                rowSummaryLabel: 'Άθρ.',
                activeRow: r,
                mode: 'row-swap',
                statusText: `Αρχικοποίηση ελάχιστου αθροίσματος (${s})`,
              },
              'node-cond'
            )
          );
          minSum = s;
          minR = 1;
          steps.push(
            makeMatrixStep(
              10,
              'true',
              { i: r, σ: s, μικ_σ: minSum, θεσ: '?' },
              [],
              `μικ_σ ← ${minSum}.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (rr) => (rr === 1 ? 'found' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...sums],
                rowSummaryLabel: 'Άθρ.',
                activeRow: r,
                mode: 'row-swap',
                statusText: `μικ_σ ← ${minSum}`,
              }
            ),
            makeMatrixStep(
              11,
              'true',
              { i: r, σ: s, μικ_σ: minSum, θεσ: minR },
              [],
              `θεσ ← 1: Καταγραφή της 1ης γραμμής ως αρχικής ελάχιστης.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (rr) => (rr === minR ? 'found' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...sums],
                rowSummaryLabel: 'Άθρ.',
                activeRow: r,
                mode: 'row-swap',
                statusText: `Ελάχιστη γραμμή: 1 (άθροισμα ${minSum})`,
              }
            )
          );
        } else {
          steps.push(
            makeMatrixStep(
              9,
              'false',
              { i: r, σ: s, μικ_σ: minSum, θεσ: minR },
              [],
              `ΑΝ i = 1 → ΨΕΥΔΗΣ (i = ${r}). Έλεγχος ΑΛΛΙΩΣ_ΑΝ.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (rr) => (rr === r ? 'compare' : rr === minR ? 'found' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...sums],
                rowSummaryLabel: 'Άθρ.',
                activeRow: r,
                mode: 'row-swap',
                statusText: `Έλεγχος ελάχιστου αθροίσματος (${s})`,
              },
              'node-cond'
            )
          );
          const isBetter = s < minSum;
          steps.push(
            makeMatrixStep(
              12,
              isBetter ? 'true' : 'false',
              { i: r, σ: s, μικ_σ: minSum, θεσ: minR },
              [],
              isBetter
                ? `ΑΛΛΙΩΣ_ΑΝ σ (${s}) < μικ_σ (${minSum}) → ΑΛΗΘΗΣ! Νέα ελάχιστη γραμμή.`
                : `ΑΛΛΙΩΣ_ΑΝ σ (${s}) < μικ_σ (${minSum}) → ΨΕΥΔΗΣ.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (rr) => (rr === r ? 'compare' : rr === minR ? 'found' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...sums],
                rowSummaryLabel: 'Άθρ.',
                activeRow: r,
                mode: 'row-swap',
                statusText: `Σύγκριση σ=${s} με μικ_σ=${minSum}`,
              },
              'node-cond'
            )
          );
          if (isBetter) {
            minSum = s;
            minR = r;
            steps.push(
              makeMatrixStep(
                13,
                'true',
                { i: r, σ: s, μικ_σ: minSum, θεσ: minR },
                [],
                `μικ_σ ← ${minSum}.`,
                {
                  arrayName: 'Α',
                  rows: 3,
                  cols: 3,
                  grid: snapshotTokens(tokens, (rr) => (rr === minR ? 'found' : 'default')),
                  rowIds: [...rowIds],
                  rowSummaries: [...sums],
                  rowSummaryLabel: 'Άθρ.',
                  activeRow: r,
                  mode: 'row-swap',
                  statusText: `μικ_σ ← ${minSum}`,
                }
              ),
              makeMatrixStep(
                14,
                'true',
                { i: r, σ: s, μικ_σ: minSum, θεσ: minR },
                [],
                `θεσ ← ${minR}: Καταγραφή της γραμμής με το ελάχιστο άθροισμα.`,
                {
                  arrayName: 'Α',
                  rows: 3,
                  cols: 3,
                  grid: snapshotTokens(tokens, (rr) => (rr === minR ? 'found' : 'default')),
                  rowIds: [...rowIds],
                  rowSummaries: [...sums],
                  rowSummaryLabel: 'Άθρ.',
                  activeRow: r,
                  mode: 'row-swap',
                  statusText: `Ελάχιστη γραμμή: ${minR} (άθροισμα ${minSum})`,
                }
              )
            );
          }
        }
        steps.push(
          makeMatrixStep(
            15,
            'neutral',
            { i: r, σ: s, μικ_σ: minSum, θεσ: minR },
            [],
            'ΤΕΛΟΣ_ΑΝ.',
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (rr) => (rr === minR ? 'found' : 'default')),
              rowIds: [...rowIds],
              rowSummaries: [...sums],
              rowSummaryLabel: 'Άθρ.',
              activeRow: r,
              mode: 'row-swap',
              statusText: `Ελάχιστη μέχρι τώρα: Γραμμή ${minR} (${minSum})`,
            }
          ),
          makeMatrixStep(
            16,
            'neutral',
            { i: r, μικ_σ: minSum, θεσ: minR },
            [],
            r < 3
              ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${r}): Επόμενη γραμμή.`
              : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=3): Το ελάχιστο άθροισμα (${minSum}) ανήκει στη γραμμή θεσ = ${minR}.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (rr) => (rr === minR ? 'found' : 'default')),
              rowIds: [...rowIds],
              rowSummaries: [...sums],
              rowSummaryLabel: 'Άθρ.',
              activeRow: minR,
              mode: 'row-swap',
              statusText: `Ελάχιστη γραμμή: Γραμμή ${minR} (άθροισμα ${minSum})`,
            }
          )
        );
      }

      steps.push(
        makeMatrixStep(
          17,
          minR !== 1 ? 'true' : 'false',
          { μικ_σ: minSum, θεσ: minR },
          [],
          minR !== 1
            ? `ΑΝ θεσ (${minR}) <> 1 → ΑΛΗΘΗΣ! Αντιμετάθεση 1ης γραμμής με τη γραμμή ${minR}.`
            : 'ΑΝ θεσ (1) <> 1 → ΨΕΥΔΗΣ: Η 1η γραμμή έχει ήδη το ελάχιστο άθροισμα.',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === 1 || r === minR ? (minR !== 1 ? 'compare' : 'sorted') : 'default')),
            rowIds: [...rowIds],
            rowSummaries: [...sums],
            rowSummaryLabel: 'Άθρ.',
            mode: 'row-swap',
            swapRows: minR !== 1 ? [1, minR] : undefined,
            statusText: minR !== 1 ? `Γραμμή 1 ⇄ Γραμμή ${minR}` : 'Η 1η γραμμή είναι ήδη η ελάχιστη',
          },
          'node-cond'
        )
      );

      if (minR !== 1) {
        for (let c = 1; c <= 3; c++) {
          const tmp = tokens[0][c - 1].value;
          const vMin = tokens[minR - 1][c - 1].value;
          steps.push(
            makeMatrixStep(
              18,
              'neutral',
              { θεσ: minR, j: c },
              [],
              `ΓΙΑ j ← ${c}: Στήλη ${c} για ανταλλαγή Α[1, ${c}] ⇄ Α[${minR}, ${c}].`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, cc) => ((r === 1 || r === minR) && cc === c ? 'compare' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...sums],
                rowSummaryLabel: 'Άθρ.',
                activeCol: c,
                mode: 'row-swap',
                swapRows: [1, minR],
                statusText: `Στήλη j = ${c}`,
              }
            ),
            makeMatrixStep(
              19,
              'neutral',
              { θεσ: minR, j: c, temp: tmp },
              [],
              `temp ← Α[1, ${c}] (= ${tmp}).`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, cc) => ((r === 1 || r === minR) && cc === c ? 'compare' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...sums],
                rowSummaryLabel: 'Άθρ.',
                activeCol: c,
                mode: 'row-swap',
                swapRows: [1, minR],
                statusText: `temp ← ${tmp}`,
              }
            ),
            makeMatrixStep(
              20,
              'neutral',
              { θεσ: minR, j: c, temp: tmp },
              [],
              `Α[1, ${c}] ← Α[${minR}, ${c}] (= ${vMin}).`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, cc) => ((r === 1 || r === minR) && cc === c ? 'compare' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...sums],
                rowSummaryLabel: 'Άθρ.',
                activeCol: c,
                mode: 'row-swap',
                swapRows: [1, minR],
                statusText: `Α[1, ${c}] ← ${vMin}`,
              }
            )
          );
          const sw = tokens[0][c - 1];
          tokens[0][c - 1] = tokens[minR - 1][c - 1];
          tokens[minR - 1][c - 1] = sw;
          if (c === 3) {
            [sums[0], sums[minR - 1]] = [sums[minR - 1], sums[0]];
            [rowIds[0], rowIds[minR - 1]] = [rowIds[minR - 1], rowIds[0]];
          }
          steps.push(
            makeMatrixStep(
              21,
              'true',
              { θεσ: minR, j: c, temp: tmp },
              [],
              `Α[${minR}, ${c}] ← temp (= ${tmp}): Α[1, ${c}] ⇄ Α[${minR}, ${c}].`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, cc) => ((r === 1 || r === minR) && cc === c ? 'swap' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...sums],
                rowSummaryLabel: 'Άθρ.',
                activeCol: c,
                mode: 'row-swap',
                swapRows: [1, minR],
                swapped: true,
                statusText: `Γραμμή 1 ⇄ Γραμμή ${minR} (j=${c})`,
              }
            ),
            makeMatrixStep(
              22,
              'neutral',
              { θεσ: minR, j: c, temp: tmp },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Επόμενη στήλη.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=3): Ολοκλήρωση ανταλλαγής γραμμών.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, cc) => ((r === 1 || r === minR) && cc <= c ? 'found' : 'default')),
                rowIds: [...rowIds],
                rowSummaries: [...sums],
                rowSummaryLabel: 'Άθρ.',
                activeCol: c,
                mode: 'row-swap',
                swapRows: [1, minR],
                statusText: `Ολοκληρώθηκε η στήλη ${c}`,
              }
            )
          );
        }
      }

      steps.push(
        makeMatrixStep(
          23,
          'neutral',
          { 'Σ[1]': sums[0] },
          [],
          'ΤΕΛΟΣ_ΑΝ.',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r) => (r === 1 ? 'sorted' : 'default')),
            rowIds: [...rowIds],
            rowSummaries: [...sums],
            rowSummaryLabel: 'Άθρ.',
            mode: 'row-swap',
            statusText: `1η γραμμή: άθροισμα = ${sums[0]}`,
          }
        ),
        makeMatrixStep(
          24,
          'neutral',
          { 'Σ[1]': sums[0] },
          [],
          `Ολοκλήρωση: στην 1η γραμμή βρίσκεται πλέον η γραμμή με άθροισμα ${sums[0]}.`,
          {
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
          'node-end'
        )
      );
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
        makeMatrixStep(
          3,
          'neutral',
          { σ1: '?', σ2: '?', i: '?', temp: '?' },
          [],
          'ΑΡΧΗ: Έναρξη προγράμματος αντιμετάθεσης δύο στηλών.',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 4,
            grid: snapshotTokens(tokens),
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: 'Έναρξη προγράμματος',
          },
          'node-start'
        ),
        makeMatrixStep(
          4,
          'neutral',
          { σ1: c1, σ2: c2, i: '?' },
          [],
          `ΔΙΑΒΑΣΕ σ1=${c1}, σ2=${c2}: Εδώ το σταθερό είναι οι στήλες, άρα τρέχει το i = 1..3.`,
          {
            arrayName: 'Α',
            rows: 3,
            cols: 4,
            grid: snapshotTokens(tokens, (_r, c) => (c === c1 || c === c2 ? 'compare' : 'default')),
            rowIds: [...rowIds],
            mode: 'row-swap',
            swapCols: [c1, c2],
            statusText: `Προετοιμασία ανταλλαγής Στήλης ${c1} ⇄ Στήλης ${c2}`,
          },
          'node-input'
        ),
      ];
      for (let r = 1; r <= 3; r++) {
        const tmp = tokens[r - 1][c1 - 1].value;
        const v2 = tokens[r - 1][c2 - 1].value;
        steps.push(
          makeMatrixStep(
            5,
            'neutral',
            { σ1: c1, σ2: c2, i: r },
            [],
            `ΓΙΑ i ← ${r}: Γραμμή ${r} για ανταλλαγή Α[${r}, ${c1}] ⇄ Α[${r}, ${c2}].`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 4,
              grid: snapshotTokens(tokens, (rr, cc) =>
                rr === r && (cc === c1 || cc === c2) ? 'compare' : rr < r && (cc === c1 || cc === c2) ? 'found' : 'default'
              ),
              rowIds: [...rowIds],
              activeRow: r,
              mode: 'row-swap',
              swapCols: [c1, c2],
              statusText: `Γραμμή i = ${r}`,
            }
          ),
          makeMatrixStep(
            6,
            'neutral',
            { σ1: c1, σ2: c2, i: r, temp: tmp },
            [],
            `temp ← Α[${r}, ${c1}] (= ${tmp}).`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 4,
              grid: snapshotTokens(tokens, (rr, cc) =>
                rr === r && (cc === c1 || cc === c2) ? 'compare' : rr < r && (cc === c1 || cc === c2) ? 'found' : 'default'
              ),
              rowIds: [...rowIds],
              activeRow: r,
              mode: 'row-swap',
              swapCols: [c1, c2],
              statusText: `temp ← ${tmp}`,
            }
          ),
          makeMatrixStep(
            7,
            'neutral',
            { σ1: c1, σ2: c2, i: r, temp: tmp },
            [],
            `Α[${r}, ${c1}] ← Α[${r}, ${c2}] (= ${v2}).`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 4,
              grid: snapshotTokens(tokens, (rr, cc) =>
                rr === r && (cc === c1 || cc === c2) ? 'compare' : rr < r && (cc === c1 || cc === c2) ? 'found' : 'default'
              ),
              rowIds: [...rowIds],
              activeRow: r,
              mode: 'row-swap',
              swapCols: [c1, c2],
              statusText: `Α[${r}, ${c1}] ← ${v2}`,
            }
          )
        );
        if (c1 !== c2) {
          const sw = tokens[r - 1][c1 - 1];
          tokens[r - 1][c1 - 1] = tokens[r - 1][c2 - 1];
          tokens[r - 1][c2 - 1] = sw;
        }
        steps.push(
          makeMatrixStep(
            8,
            'true',
            { σ1: c1, σ2: c2, i: r, temp: tmp },
            [],
            `Α[${r}, ${c2}] ← temp (= ${tmp}): Α[${r}, ${c1}] ⇄ Α[${r}, ${c2}].`,
            {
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
              swapped: c1 !== c2,
              statusText: `i=${r}: Α[${r}, ${c1}] ⇄ Α[${r}, ${c2}]`,
            }
          ),
          makeMatrixStep(
            9,
            'neutral',
            { σ1: c1, σ2: c2, i: r, temp: tmp },
            [],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${r}): Επόμενη γραμμή.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=3): Ολοκλήρωση βρόχου i.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 4,
              grid: snapshotTokens(tokens, (rr, cc) => (rr <= r && (cc === c1 || cc === c2) ? 'found' : 'default')),
              rowIds: [...rowIds],
              activeRow: r,
              mode: 'row-swap',
              swapCols: [c1, c2],
              statusText: `Ολοκληρώθηκε η γραμμή ${r}`,
            }
          )
        );
      }
      steps.push(
        makeMatrixStep(
          10,
          'neutral',
          { σ1: c1, σ2: c2 },
          [],
          `Ολοκληρώθηκε η αντιμετάθεση των στηλών ${c1} και ${c2}.`,
          {
            arrayName: 'Α',
            rows: 3,
            cols: 4,
            grid: snapshotTokens(tokens, (_r, c) => (c === c1 || c === c2 ? 'sorted' : 'default')),
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: `Ανταλλαγή Στήλης ${c1} ⇄ ${c2} έτοιμη`,
          },
          'node-end'
        )
      );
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
        makeMatrixStep(
          3,
          'neutral',
          { i: '?', j: '?', temp: '?' },
          [],
          'ΑΡΧΗ: Για επιτόπια αναστροφή διατρέχουμε ΜΟΝΟ το άνω τρίγωνο (j > i), ώστε κάθε ζεύγος Α[i,j] ↔ Α[j,i] να ανταλλαχθεί μία φορά.',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r, c) => (r === c ? 'sorted' : 'default')),
            rowIds: [...rowIds],
            highlightPattern: 'upper-tri',
            mode: 'row-swap',
            statusText: 'Η κύρια διαγώνιος μένει σταθερή· ανταλλάσσουμε μόνο ζεύγη με j > i',
          },
          'node-start'
        ),
      ];

      for (let i = 1; i <= 2; i++) {
        steps.push(
          makeMatrixStep(
            4,
            'neutral',
            { i, j: '?' },
            [],
            `ΓΙΑ i ← ${i}: Γραμμή ${i} του άνω τριγώνου.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, c) => (r === c || donePairs.has(`${r}-${c}`) ? 'found' : 'default')),
              rowIds: [...rowIds],
              activeRow: i,
              highlightPattern: 'upper-tri',
              mode: 'row-swap',
              statusText: `Γραμμή i = ${i}`,
            }
          )
        );
        for (let j = i + 1; j <= 3; j++) {
          const aVal = tokens[i - 1][j - 1].value;
          const bVal = tokens[j - 1][i - 1].value;
          steps.push(
            makeMatrixStep(
              5,
              'neutral',
              { i, j },
              [],
              `ΓΙΑ j ← ${j}: Συμμετρικό ζεύγος Α[${i}, ${j}] (${aVal}) και Α[${j}, ${i}] (${bVal}).`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, c) => {
                  if ((r === i && c === j) || (r === j && c === i)) return 'compare';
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
                highlightPattern: 'upper-tri',
                mode: 'row-swap',
                statusText: `Ζεύγος Α[${i},${j}] και Α[${j},${i}]`,
              }
            ),
            makeMatrixStep(
              6,
              'neutral',
              { i, j, temp: aVal },
              [],
              `temp ← Α[${i}, ${j}] (= ${aVal}).`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, c) => {
                  if ((r === i && c === j) || (r === j && c === i)) return 'compare';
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
                highlightPattern: 'upper-tri',
                mode: 'row-swap',
                statusText: `temp ← ${aVal}`,
              }
            ),
            makeMatrixStep(
              7,
              'neutral',
              { i, j, temp: aVal },
              [],
              `Α[${i}, ${j}] ← Α[${j}, ${i}] (= ${bVal}).`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, c) => {
                  if ((r === i && c === j) || (r === j && c === i)) return 'compare';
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
                highlightPattern: 'upper-tri',
                mode: 'row-swap',
                statusText: `Α[${i},${j}] ← ${bVal}`,
              }
            )
          );
          const sw = tokens[i - 1][j - 1];
          tokens[i - 1][j - 1] = tokens[j - 1][i - 1];
          tokens[j - 1][i - 1] = sw;
          donePairs.add(`${i}-${j}`);
          donePairs.add(`${j}-${i}`);
          steps.push(
            makeMatrixStep(
              8,
              'true',
              { i, j, temp: aVal, [`Α[${i},${j}]`]: bVal, [`Α[${j},${i}]`]: aVal },
              [],
              `Α[${j}, ${i}] ← temp (= ${aVal}): ανταλλαγή Α[${i}, ${j}] ⇄ Α[${j}, ${i}] (${aVal} ⇄ ${bVal}).`,
              {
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
              }
            ),
            makeMatrixStep(
              9,
              'neutral',
              { i, j, temp: aVal },
              [],
              j < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${j}): Επόμενη στήλη.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=3): Τέλος γραμμής i=${i}.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, c) => (r === c || donePairs.has(`${r}-${c}`) ? 'found' : 'default')),
                rowIds: [...rowIds],
                activeRow: i,
                activeCol: j,
                highlightPattern: 'upper-tri',
                mode: 'row-swap',
                statusText: `Ολοκληρώθηκε το ζεύγος (${i}, ${j})`,
              }
            )
          );
        }
        steps.push(
          makeMatrixStep(
            10,
            'neutral',
            { i, j: 3 },
            [],
            i < 2 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${i}): Επόμενη γραμμή.` : 'ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=2): Ολοκλήρωση όλων των ζευγών.',
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, c) => (r === c || donePairs.has(`${r}-${c}`) ? 'found' : 'default')),
              rowIds: [...rowIds],
              activeRow: i,
              highlightPattern: 'upper-tri',
              mode: 'row-swap',
              statusText: `Ολοκληρώθηκε η γραμμή i=${i}`,
            }
          )
        );
      }

      steps.push(
        makeMatrixStep(
          11,
          'true',
          { i: 2, j: 3, Ζεύγη: 3 },
          [],
          'Ο πίνακας Α[3, 3] αναστράφηκε επιτόπια με μόλις Ν*(Ν-1)/2 = 3 αντιμεταθέσεις!',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, () => 'sorted'),
            rowIds: [...rowIds],
            mode: 'row-swap',
            statusText: 'Ολοκληρώθηκε η επιτόπια αναστροφή του Α[3, 3]',
          },
          'node-end'
        )
      );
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
        makeMatrixStep(
          4,
          'neutral',
          { flag: '?', i: '?', j: '?' },
          [],
          'ΑΡΧΗ: Έλεγχος συμμετρικότητας του τετραγωνικού πίνακα Α[3, 3].',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r, c) => (r === c ? 'discarded' : 'default')),
            rowIds: [...rowIds],
            highlightPattern: 'upper-tri',
            mode: 'traversal',
            statusText: 'Έναρξη ελέγχου συμμετρίας',
          },
          'node-start'
        ),
        makeMatrixStep(
          5,
          'neutral',
          { flag: 'ΑΛΗΘΗΣ', i: '?', j: '?' },
          [],
          'flag ← ΑΛΗΘΗΣ: Υποθέτουμε αρχικά ότι ο πίνακας είναι συμμετρικός.',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r, c) => (r === c ? 'discarded' : 'default')),
            rowIds: [...rowIds],
            highlightPattern: 'upper-tri',
            mode: 'traversal',
            statusText: 'flag ← ΑΛΗΘΗΣ',
          }
        ),
        makeMatrixStep(
          6,
          'neutral',
          { flag: 'ΑΛΗΘΗΣ', i: 1, j: '?' },
          [],
          'i ← 1: Εκκίνηση από την 1η γραμμή.',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r, c) => (r === c ? 'discarded' : 'default')),
            rowIds: [...rowIds],
            activeRow: 1,
            highlightPattern: 'upper-tri',
            mode: 'traversal',
            statusText: 'i ← 1',
          }
        ),
      ];

      let i = 1;
      while (true) {
        const outerCond = i <= 2 && flag;
        steps.push(
          makeMatrixStep(
            7,
            outerCond ? 'true' : 'false',
            { i, flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
            [],
            outerCond
              ? `ΟΣΟ i (${i}) <= 2 ΚΑΙ flag = ΑΛΗΘΗΣ → ΑΛΗΘΗΣ: Είσοδος στη γραμμή ${i}.`
              : `ΟΣΟ i (${i}) <= 2 ΚΑΙ flag = ${flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'} → ΨΕΥΔΗΣ: Έξοδος από τον εξωτερικό βρόχο.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, c) =>
                checked.has(`${r}-${c}`) ? 'sorted' : r === c ? 'discarded' : 'default'
              ),
              rowIds: [...rowIds],
              highlightPattern: 'upper-tri',
              mode: 'traversal',
              statusText: outerCond ? `Εξωτερικός ΟΣΟ: i = ${i}` : 'Τερματισμός εξωτερικού ΟΣΟ',
            },
            'node-cond'
          )
        );
        if (!outerCond) break;

        let j = i + 1;
        steps.push(
          makeMatrixStep(
            8,
            'neutral',
            { i, j, flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
            [],
            `j ← i + 1 (= ${j}): Ξεκινάμε πάνω από την κύρια διαγώνιο.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, c) =>
                checked.has(`${r}-${c}`) ? 'sorted' : r === c ? 'discarded' : 'default'
              ),
              rowIds: [...rowIds],
              activeRow: i,
              activeCol: j,
              highlightPattern: 'upper-tri',
              mode: 'traversal',
              statusText: `j ← ${j}`,
            }
          )
        );

        while (true) {
          const innerCond = j <= 3 && flag;
          steps.push(
            makeMatrixStep(
              9,
              innerCond ? 'true' : 'false',
              { i, j, flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
              [],
              innerCond
                ? `ΟΣΟ j (${j}) <= 3 ΚΑΙ flag = ΑΛΗΘΗΣ → ΑΛΗΘΗΣ: Έλεγχος ζεύγους (${i}, ${j}).`
                : `ΟΣΟ j (${j}) <= 3 ΚΑΙ flag = ${flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'} → ΨΕΥΔΗΣ: Έξοδος από τον εσωτερικό βρόχο.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, c) =>
                  checked.has(`${r}-${c}`) ? 'sorted' : r === c ? 'discarded' : 'default'
                ),
                rowIds: [...rowIds],
                highlightPattern: 'upper-tri',
                mode: 'traversal',
                statusText: innerCond ? `Εσωτερικός ΟΣΟ: j = ${j}` : 'Τερματισμός εσωτερικού ΟΣΟ',
              },
              'node-cond'
            )
          );
          if (!innerCond) break;

          const v1 = Number(tokens[i - 1][j - 1].value);
          const v2 = Number(tokens[j - 1][i - 1].value);
          const diff = v1 !== v2;
          steps.push(
            makeMatrixStep(
              10,
              diff ? 'true' : 'false',
              { i, j, [`Α[${i},${j}]`]: v1, [`Α[${j},${i}]`]: v2, flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
              [],
              diff
                ? `ΑΝ Α[${i},${j}]=${v1} <> Α[${j},${i}]=${v2} → ΑΛΗΘΗΣ! Βρέθηκε ασυμφωνία.`
                : `ΑΝ Α[${i},${j}]=${v1} <> Α[${j},${i}]=${v2} → ΨΕΥΔΗΣ (είναι ίσα).`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, c) => {
                  if ((r === i && c === j) || (r === j && c === i)) return diff ? 'swap' : 'found';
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
                swapped: diff,
                highlightPattern: 'upper-tri',
                mode: 'traversal',
                statusText: diff
                  ? `Διαφορά! Α[${i},${j}]=${v1} <> Α[${j},${i}]=${v2}`
                  : `Ίσα: Α[${i},${j}]=${v1} και Α[${j},${i}]=${v2}`,
              },
              'node-cond'
            )
          );

          if (diff) {
            flag = false;
            steps.push(
              makeMatrixStep(
                11,
                'false',
                { i, j, flag: 'ΨΕΥΔΗΣ' },
                [],
                'flag ← ΨΕΥΔΗΣ: Ο πίνακας δεν είναι συμμετρικός (πρόωρος τερματισμός ΟΣΟ).',
                {
                  arrayName: 'Α',
                  rows: 3,
                  cols: 3,
                  grid: snapshotTokens(tokens, (r, c) => {
                    if ((r === i && c === j) || (r === j && c === i)) return 'swap';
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
                  swapped: true,
                  highlightPattern: 'upper-tri',
                  mode: 'traversal',
                  statusText: 'flag ← ΨΕΥΔΗΣ',
                }
              )
            );
          } else {
            checked.add(`${i}-${j}`);
            checked.add(`${j}-${i}`);
          }

          steps.push(
            makeMatrixStep(
              12,
              'neutral',
              { i, j, flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
              [],
              'ΤΕΛΟΣ_ΑΝ.',
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, c) =>
                  checked.has(`${r}-${c}`) ? 'sorted' : r === c ? 'discarded' : 'default'
                ),
                rowIds: [...rowIds],
                activeRow: i,
                activeCol: j,
                highlightPattern: 'upper-tri',
                mode: 'traversal',
                statusText: `flag = ${flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
              }
            )
          );

          j++;
          steps.push(
            makeMatrixStep(
              13,
              'neutral',
              { i, j, flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
              [],
              `j ← j + 1 (= ${j}).`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, c) =>
                  checked.has(`${r}-${c}`) ? 'sorted' : r === c ? 'discarded' : 'default'
                ),
                rowIds: [...rowIds],
                highlightPattern: 'upper-tri',
                mode: 'traversal',
                statusText: `j ← ${j}`,
              }
            ),
            makeMatrixStep(
              14,
              'neutral',
              { i, j, flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
              [],
              'ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Επιστροφή στον έλεγχο του εσωτερικού ΟΣΟ.',
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, c) =>
                  checked.has(`${r}-${c}`) ? 'sorted' : r === c ? 'discarded' : 'default'
                ),
                rowIds: [...rowIds],
                highlightPattern: 'upper-tri',
                mode: 'traversal',
                statusText: 'Επανέλεγχος εσωτερικού ΟΣΟ',
              }
            )
          );
        }

        i++;
        steps.push(
          makeMatrixStep(
            15,
            'neutral',
            { i, flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
            [],
            `i ← i + 1 (= ${i}).`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, c) =>
                checked.has(`${r}-${c}`) ? 'sorted' : r === c ? 'discarded' : 'default'
              ),
              rowIds: [...rowIds],
              highlightPattern: 'upper-tri',
              mode: 'traversal',
              statusText: `i ← ${i}`,
            }
          ),
          makeMatrixStep(
            16,
            'neutral',
            { i, flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
            [],
            'ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Επιστροφή στον έλεγχο του εξωτερικού ΟΣΟ.',
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, c) =>
                checked.has(`${r}-${c}`) ? 'sorted' : r === c ? 'discarded' : 'default'
              ),
              rowIds: [...rowIds],
              highlightPattern: 'upper-tri',
              mode: 'traversal',
              statusText: 'Επανέλεγχος εξωτερικού ΟΣΟ',
            }
          )
        );
      }

      const outMsg = flag ? 'Συμμετρικός' : 'Όχι';
      steps.push(
        makeMatrixStep(
          17,
          flag ? 'true' : 'false',
          { flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          [],
          flag ? 'ΑΝ flag = ΑΛΗΘΗΣ → ΑΛΗΘΗΣ!' : 'ΑΝ flag = ΑΛΗΘΗΣ → ΨΕΥΔΗΣ (πάμε στον κλάδο ΑΛΛΙΩΣ).',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r, c) =>
              flag ? 'sorted' : checked.has(`${r}-${c}`) ? 'found' : r === c ? 'discarded' : 'compare'
            ),
            rowIds: [...rowIds],
            mode: 'traversal',
            statusText: `Έλεγχος flag = ${flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          },
          'node-cond'
        )
      );
      if (flag) {
        steps.push(
          makeMatrixStep(
            18,
            'true',
            { flag: 'ΑΛΗΘΗΣ' },
            [outMsg],
            "ΓΡΑΨΕ 'Συμμετρικός': Όλα τα συμμετρικά ζεύγη βρέθηκαν ίσα.",
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, () => 'sorted'),
              rowIds: [...rowIds],
              mode: 'traversal',
              statusText: 'Αποτέλεσμα: Ο πίνακας είναι συμμετρικός',
            },
            'node-out'
          )
        );
      } else {
        steps.push(
          makeMatrixStep(
            19,
            'neutral',
            { flag: 'ΨΕΥΔΗΣ' },
            [],
            'ΑΛΛΙΩΣ: Είσοδος στον κλάδο μη συμμετρικού πίνακα.',
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, c) =>
                checked.has(`${r}-${c}`) ? 'found' : r === c ? 'discarded' : 'compare'
              ),
              rowIds: [...rowIds],
              mode: 'traversal',
              statusText: 'Κλάδος ΑΛΛΙΩΣ',
            }
          ),
          makeMatrixStep(
            20,
            'false',
            { flag: 'ΨΕΥΔΗΣ' },
            [outMsg],
            "ΓΡΑΨΕ 'Όχι': Βρέθηκε ασυμφωνία μεταξύ συμμετρικών κελιών.",
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, c) =>
                checked.has(`${r}-${c}`) ? 'found' : r === c ? 'discarded' : 'compare'
              ),
              rowIds: [...rowIds],
              mode: 'traversal',
              statusText: 'Αποτέλεσμα: Ο πίνακας ΔΕΝ είναι συμμετρικός',
            },
            'node-out'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          21,
          'neutral',
          { flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          [outMsg],
          'ΤΕΛΟΣ_ΑΝ.',
          {
            arrayName: 'Α',
            rows: 3,
            cols: 3,
            grid: snapshotTokens(tokens, (r, c) =>
              flag ? 'sorted' : checked.has(`${r}-${c}`) ? 'found' : r === c ? 'discarded' : 'compare'
            ),
            rowIds: [...rowIds],
            mode: 'traversal',
            statusText: flag ? 'Αποτέλεσμα: Συμμετρικός' : 'Αποτέλεσμα: Όχι',
          }
        ),
        makeMatrixStep(
          22,
          'neutral',
          { flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          [outMsg],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκλήρωση ελέγχου συμμετρικότητας.',
          {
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
          'node-end'
        )
      );
      return steps;
    },
  }),
  buildSwapEx({
    id: 'mat-square-mirror-triangle',
    title: 'Κατοπτρισμός κάτω τριγώνου στο άνω',
    summary: 'Αντιγράφει τις αποστάσεις του κάτω τριγώνου στο άνω (Α[i, j] ← Α[j, i]) για δημιουργία συμμετρικού πίνακα.',
    inputsSpec: [{ name: 'δ31', min: 10, max: 90, step: 5 }],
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
        makeMatrixStep(
          3,
          'neutral',
          { i: '?', j: '?' },
          [],
          'ΑΡΧΗ: Έχουν δοθεί οι αποστάσεις μόνο στο κάτω τρίγωνο (r > c). Θα τις αντιγράψουμε συμμετρικά στο άνω τρίγωνο.',
          {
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
          'node-start'
        ),
      ];

      for (let i = 1; i <= 2; i++) {
        steps.push(
          makeMatrixStep(
            4,
            'neutral',
            { i, j: '?' },
            [],
            `ΓΙΑ i ← ${i}: Γραμμή ${i} του άνω τριγώνου.`,
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, c) => (r > c || mirrored.has(`${r}-${c}`) ? 'found' : r === c ? 'discarded' : 'default')),
              rowLabels: ['Πόλη Α', 'Πόλη Β', 'Πόλη Γ'],
              colLabels: ['Πόλη Α', 'Πόλη Β', 'Πόλη Γ'],
              rowIds: [...rowIds],
              activeRow: i,
              highlightPattern: 'upper-tri',
              mode: 'traversal',
              statusText: `Γραμμή i = ${i}`,
            }
          )
        );
        for (let j = i + 1; j <= 3; j++) {
          const val = tokens[j - 1][i - 1].value;
          steps.push(
            makeMatrixStep(
              5,
              'neutral',
              { i, j },
              [],
              `ΓΙΑ j ← ${j}: Θέση Α[${i}, ${j}] που θα πάρει την τιμή του Α[${j}, ${i}] (= ${val}).`,
              {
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
                statusText: `Στήλη j = ${j}`,
              }
            )
          );
          tokens[i - 1][j - 1] = { ...tokens[i - 1][j - 1], value: val };
          mirrored.add(`${i}-${j}`);
          steps.push(
            makeMatrixStep(
              6,
              'true',
              { i, j, [`Α[${j},${i}]`]: val, [`Α[${i},${j}]`]: val },
              [],
              `Αντιγραφή Α[${i}, ${j}] ← Α[${j}, ${i}] (= ${val}).`,
              {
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
              }
            ),
            makeMatrixStep(
              7,
              'neutral',
              { i, j },
              [],
              j < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${j}): Επόμενη στήλη.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=3): Τέλος γραμμής i=${i}.`,
              {
                arrayName: 'Α',
                rows: 3,
                cols: 3,
                grid: snapshotTokens(tokens, (r, c) => (r > c || mirrored.has(`${r}-${c}`) ? 'found' : r === c ? 'discarded' : 'default')),
                rowLabels: ['Πόλη Α', 'Πόλη Β', 'Πόλη Γ'],
                colLabels: ['Πόλη Α', 'Πόλη Β', 'Πόλη Γ'],
                rowIds: [...rowIds],
                activeRow: i,
                activeCol: j,
                highlightPattern: 'upper-tri',
                mode: 'traversal',
                statusText: `Κατοπτρίστηκε το Α[${i}, ${j}]`,
              }
            )
          );
        }
        steps.push(
          makeMatrixStep(
            8,
            'neutral',
            { i, j: 3 },
            [],
            i < 2 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${i}): Επόμενη γραμμή.` : 'ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=2): Ολοκλήρωση κατοπτρισμού.',
            {
              arrayName: 'Α',
              rows: 3,
              cols: 3,
              grid: snapshotTokens(tokens, (r, c) => (r > c || mirrored.has(`${r}-${c}`) ? 'found' : r === c ? 'discarded' : 'default')),
              rowLabels: ['Πόλη Α', 'Πόλη Β', 'Πόλη Γ'],
              colLabels: ['Πόλη Α', 'Πόλη Β', 'Πόλη Γ'],
              rowIds: [...rowIds],
              activeRow: i,
              highlightPattern: 'upper-tri',
              mode: 'traversal',
              statusText: `Ολοκληρώθηκε η γραμμή i=${i}`,
            }
          )
        );
      }

      steps.push(
        makeMatrixStep(
          9,
          'true',
          { i: 2, j: 3 },
          [],
          'Ο πίνακας αποστάσεων είναι πλέον πλήρης και συμμετρικός ως προς την κύρια διαγώνιο.',
          {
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
          'node-end'
        )
      );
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
        cells: ['Παράλληλος 1D πίνακας ΟΝ[Μ]', 'Μία φορά ΕΞΩ από το ΓΙΑ j', 'Αντιμετάθεση ΟΝ[γ1] ↔ ΟΝ[γ2] με προσ_ον'],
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
      badCode: `! Α[3, 5] — 3 γραμμές, 5 στήλες\nΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3 ! Αφήνει έξω τις στήλες 4, 5!\n  temp ← Α[1, j]\n  Α[1, j] ← Α[2, j]\n  Α[2, j] ← temp\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 5\n  temp ← Α[1, j]\n  Α[1, j] ← Α[2, j]\n  Α[2, j] ← temp\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 3: Επανάληψη μέχρι Μ αντί Μ DIV 2 στην αντιστροφή',
      description:
        'Αν στην αντιστροφή γραμμών το i πάει από 1 έως Μ, οι γραμμές θα ανταλλαχθούν ΔΥΟ φορές και ο πίνακας θα επιστρέψει στην αρχική του κατάσταση!',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    temp ← Α[i, j]\n    Α[i, j] ← Α[Μ - i + 1, j]\n    Α[Μ - i + 1, j] ← temp\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ DIV 2\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    temp ← Α[i, j]\n    Α[i, j] ← Α[Μ - i + 1, j]\n    Α[Μ - i + 1, j] ← temp\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 4: Παράλειψη παράλληλων πινάκων κατά την ανταλλαγή γραμμών',
      description:
        'Αν κάθε γραμμή αντιστοιχεί σε ένα όνομα ΟΝ[i] ή άθροισμα Σ[i], όταν ανταλλάσσουμε τις γραμμές γ1, γ2 του Α πρέπει ΟΠΩΣΔΗΠΟΤΕ να ανταλλάξουμε και ΟΝ[γ1] ↔ ΟΝ[γ2].',
      badCode: `ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n  temp ← Α[γ1, j]\n  Α[γ1, j] ← Α[γ2, j]\n  Α[γ2, j] ← temp\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\n! Ξεχάστηκε η ανταλλαγή των ΟΝ[γ1], ΟΝ[γ2]!`,
      goodCode: `προσ_ον ← ΟΝ[γ1]\nΟΝ[γ1] ← ΟΝ[γ2]\nΟΝ[γ2] ← προσ_ον\nΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n  temp ← Α[γ1, j]\n  Α[γ1, j] ← Α[γ2, j]\n  Α[γ2, j] ← temp\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 5: Επιτόπια αναστροφή τετραγωνικού Α[Ν, Ν] σε όλο τον πίνακα',
      description:
        'Για αναστροφή στον ίδιο πίνακα Α, ανταλλάσσουμε Α[i, j] ↔ Α[j, i] ΜΟΝΟ για το άνω τρίγωνο (j ΑΠΟ i + 1 ΜΕΧΡΙ Ν). Αν διασχίσουμε j = 1..Ν ανταλλάσσονται διπλά και μένει ίδιος!',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    temp ← Α[i, j]\n    Α[i, j] ← Α[j, i]\n    Α[j, i] ← temp\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν - 1\n  ΓΙΑ j ΑΠΟ i + 1 ΜΕΧΡΙ Ν\n    temp ← Α[i, j]\n    Α[i, j] ← Α[j, i]\n    Α[j, i] ← temp\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
  ],
};
