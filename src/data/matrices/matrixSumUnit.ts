import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { buildMatrixState, MATRIX_DUMMY_PATH } from './matrixHelpers';

const SUM_EXAMPLES: CodeExample[] = [
  {
    id: 'mat-sum-rows',
    title: 'Άθροισμα κάθε γραμμής',
    summary: 'Μηδενισμός του σ <- 0 πριν τον εσωτερικό βρόχο j και εμφάνιση/αποθήκευση ΣΓ[i].',
    inputsSpec: [{ name: 'πολλαπλ', min: 1, max: 5, step: 1 }],
    presets: [
      { label: 'βασικά δεδομένα (×1)', values: { πολλαπλ: 1 } },
      { label: 'διπλάσια (×2)', values: { πολλαπλ: 2 } },
      { label: 'τριπλάσια (×3)', values: { πολλαπλ: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Γραμμών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], ΣΓ[3], i, j, σ',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    σ <- 0',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      σ <- σ + Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΣΓ[i] <- σ',
      '    ΓΡΑΨΕ i, ΣΓ[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 4]', out: 'ΣΓ[i]' },
    buildSteps(values) {
      const k = Math.trunc(values.πολλαπλ ?? 1);
      const mat = [
        [2 * k, 4 * k, 1 * k, 3 * k],
        [5 * k, 2 * k, 6 * k, 1 * k],
        [3 * k, 7 * k, 2 * k, 4 * k],
      ];
      const rowSums: Array<string | number> = ['?', '?', '?'];
      const outs: string[] = [];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?', σ: '?' },
          outputs: [],
          explanation: 'Υπολογισμός αθροίσματος κάθε γραμμής ξεχωριστά στον παράλληλο πίνακα ΣΓ[1..3].',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            rowSummaries: [...rowSums],
            rowSummaryLabel: 'ΣΓ[i]',
            statusText: 'Προετοιμασία αθροισμάτων γραμμής',
          }),
        },
      ];

      for (let r = 1; r <= 3; r++) {
        let s = 0;
        rowSums[r - 1] = 0;
        steps.push({
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: r, j: '?', σ: 0 },
          outputs: [...outs],
          explanation: `Γραμμή i = ${r}: Υποχρεωτικός μηδενισμός σ <- 0 πριν ξεκινήσει το άθροισμα της γραμμής.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: r,
            mode: 'aggregate',
            rowSummaries: [...rowSums],
            rowSummaryLabel: 'ΣΓ[i]',
            statusFn: (rr) => (rr < r ? 'sorted' : rr === r ? 'active' : 'default'),
            statusText: `Μηδενισμός σ <- 0 για τη γραμμή ${r}`,
          }),
        });

        for (let c = 1; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          s += val;
          rowSums[r - 1] = s;
          steps.push({
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val, σ: s },
            outputs: [...outs],
            explanation: `σ <- ${s - val} + Α[${r}, ${c}] (${val}) = ${s}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              rowSummaries: [...rowSums],
              rowSummaryLabel: 'ΣΓ[i]',
              statusFn: (rr, cc) => {
                if (rr < r) return 'sorted';
                if (rr === r && cc === c) return 'active';
                if (rr === r && cc < c) return 'found';
                return 'default';
              },
              statusText: `Γραμμή ${r}: μερικό άθροισμα σ = ${s}`,
            }),
          });
        }

        outs.push(`Γραμμή ${r}: ${s}`);
        steps.push({
          lineIndex: 10,
          stateKind: 'true',
          activeNodeId: 'node-out',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: r, [`ΣΓ[${r}]`]: s },
          outputs: [...outs],
          explanation: `ΣΓ[${r}] <- ${s}. Εμφανίζεται το άθροισμα της γραμμής ${r}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: r,
            mode: 'aggregate',
            rowSummaries: [...rowSums],
            rowSummaryLabel: 'ΣΓ[i]',
            statusFn: (rr) => (rr <= r ? 'sorted' : 'default'),
            statusText: `Ολοκλήρωση γραμμής ${r}: ΣΓ[${r}] = ${s}`,
          }),
        });
      }
      return steps;
    },
  },
  {
    id: 'mat-sum-cols',
    title: 'Άθροισμα κάθε στήλης',
    summary: 'Εξωτερικός βρόχος στις στήλες j, εσωτερικός στις γραμμές i για ΣΣ[j].',
    inputsSpec: [{ name: 'έξτρα', min: 0, max: 5, step: 1 }],
    presets: [
      { label: 'έξτρα = 0', values: { έξτρα: 0 } },
      { label: 'έξτρα = 2', values: { έξτρα: 2 } },
      { label: 'έξτρα = 5', values: { έξτρα: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Στηλών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], ΣΣ[4], i, j, σ',
      'ΑΡΧΗ',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    σ <- 0',
      '    ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      σ <- σ + Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΣΣ[j] <- σ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ ΣΣ[1], ΣΣ[2], ΣΣ[3], ΣΣ[4]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 4]', out: 'ΣΣ[j]' },
    buildSteps(values) {
      const ex = Math.trunc(values.έξτρα ?? 0);
      const mat = [
        [3 + ex, 6 + ex, 2 + ex, 8 + ex],
        [4 + ex, 1 + ex, 7 + ex, 5 + ex],
        [5 + ex, 3 + ex, 1 + ex, 2 + ex],
      ];
      const colSums: Array<string | number> = ['?', '?', '?', '?'];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { j: '?', i: '?', σ: '?' },
          outputs: [],
          explanation: 'Για άθροισμα ανά στήλη, εξωτερικός βρόχος είναι το j (1..4) και εσωτερικός το i (1..3).',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            colSummaries: [...colSums],
            colSummaryLabel: 'ΣΣ[j]',
            statusText: 'Έτοιμος υπολογισμός ΣΣ[1..4] ανά στήλη',
          }),
        },
      ];

      for (let c = 1; c <= 4; c++) {
        let s = 0;
        colSums[c - 1] = 0;
        steps.push({
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { j: c, i: '?', σ: 0 },
          outputs: [],
          explanation: `Στήλη j = ${c}: Μηδενισμός σ <- 0.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeCol: c,
            mode: 'aggregate',
            colSummaries: [...colSums],
            colSummaryLabel: 'ΣΣ[j]',
            statusFn: (_rr, cc) => (cc < c ? 'sorted' : cc === c ? 'active' : 'default'),
            statusText: `Μηδενισμός σ <- 0 για στήλη ${c}`,
          }),
        });
        for (let r = 1; r <= 3; r++) {
          const val = mat[r - 1][c - 1];
          s += val;
          colSums[c - 1] = s;
          steps.push({
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { j: c, i: r, 'Α[i,j]': val, σ: s },
            outputs: [],
            explanation: `σ <- ${s - val} + Α[${r}, ${c}] (${val}) = ${s}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              colSummaries: [...colSums],
              colSummaryLabel: 'ΣΣ[j]',
              statusFn: (rr, cc) => {
                if (cc < c) return 'sorted';
                if (cc === c && rr === r) return 'active';
                if (cc === c && rr < r) return 'found';
                return 'default';
              },
              statusText: `Στήλη ${c}: μερικό άθροισμα σ = ${s}`,
            }),
          });
        }
      }
      steps.push({
        lineIndex: 11,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { ΣΣ1: colSums[0], ΣΣ2: colSums[1], ΣΣ3: colSums[2], ΣΣ4: colSums[3] },
        outputs: [colSums.join(', ')],
        explanation: `ΓΡΑΨΕ ΣΣ: Τα αθροίσματα των 4 στηλών είναι ${colSums.join(', ')}.`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          mode: 'aggregate',
          colSummaries: [...colSums],
          colSummaryLabel: 'ΣΣ[j]',
          statusFn: () => 'sorted',
          statusText: `Ολοκλήρωση ΣΣ = [${colSums.join(', ')}]`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-sum-total',
    title: 'Γενικό άθροισμα πίνακα',
    summary: 'Μηδενισμός του σ <- 0 ΜΙΑ φορά έξω από τους δύο βρόχους για συνολικό άθροισμα.',
    inputsSpec: [{ name: 'βάση', min: 1, max: 10, step: 1 }],
    presets: [
      { label: 'βάση = 1', values: { βάση: 1 } },
      { label: 'βάση = 5', values: { βάση: 5 } },
      { label: 'βάση = 10', values: { βάση: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Συνολικό_Άθροισμα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], i, j, σ',
      'ΑΡΧΗ',
      '  σ <- 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      σ <- σ + Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 3]', out: 'σ' },
    buildSteps(values) {
      const b = Math.trunc(values.βάση ?? 1);
      const mat = [
        [b, b + 1, b + 2],
        [b + 3, b + 4, b + 5],
        [b + 6, b + 7, b + 8],
      ];
      let sum = 0;
      const visited = new Set<string>();
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { σ: 0 },
          outputs: [],
          explanation: 'σ <- 0 έξω από τον εξωτερικό βρόχο (αθροίζει και τα 9 στοιχεία μαζί).',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            statusText: 'σ <- 0 (συνολικός συσσωρευτής)',
            stats: [{ label: 'Συνολικό σ', value: 0 }],
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          sum += val;
          visited.add(`${r}-${c}`);
          steps.push({
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val, σ: sum },
            outputs: [],
            explanation: `σ <- ${sum - val} + Α[${r}, ${c}] (${val}) = ${sum}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              statusFn: (rr, cc) =>
                rr === r && cc === c ? 'active' : visited.has(`${rr}-${cc}`) ? 'found' : 'default',
              statusText: `Προστέθηκε Α[${r},${c}]=${val} → σ = ${sum}`,
              stats: [{ label: 'Συνολικό σ', value: sum }],
            }),
          });
        }
      }
      steps.push({
        lineIndex: 10,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { σ: sum },
        outputs: [String(sum)],
        explanation: `ΓΡΑΨΕ σ: Το γενικό άθροισμα όλων των στοιχείων είναι ${sum}.`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          mode: 'aggregate',
          statusFn: () => 'sorted',
          statusText: `Γενικό άθροισμα σ = ${sum}`,
          stats: [{ label: 'Συνολικό σ', value: sum }],
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-sum-main-diag',
    title: 'Άθροισμα κύριας διαγωνίου',
    summary: 'Άθροισμα Α[i, i] με ένα μόνο βρόχο ΓΙΑ.',
    inputsSpec: [{ name: 'βήμα', min: 1, max: 10, step: 2 }],
    presets: [
      { label: 'βήμα = 2', values: { βήμα: 2 } },
      { label: 'βήμα = 5', values: { βήμα: 5 } },
      { label: 'βήμα = 10', values: { βήμα: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Κύριας_Διαγωνίου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[4, 4], i, σ',
      'ΑΡΧΗ',
      '  σ <- 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    σ <- σ + Α[i, i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[4, 4]', out: 'Σ Α[i,i]' },
    buildSteps(values) {
      const k = Math.trunc(values.βήμα ?? 2);
      const mat = [
        [k * 2, 1, 3, 4],
        [5, k * 4, 2, 6],
        [7, 8, k * 6, 9],
        [1, 2, 3, k * 8],
      ];
      let sum = 0;
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { σ: 0, i: '?' },
          outputs: [],
          explanation: 'σ <- 0: Αθροίζουμε μόνο τα 4 στοιχεία της κύριας διαγωνίου Α[i, i].',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            highlightPattern: 'main-diag',
            mode: 'aggregate',
            statusFn: (r, c) => (r === c ? 'default' : 'discarded'),
            statusText: 'Κύρια διαγώνιος: Α[1,1], Α[2,2], Α[3,3], Α[4,4]',
          }),
        },
      ];
      for (let i = 1; i <= 4; i++) {
        const val = mat[i - 1][i - 1];
        sum += val;
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: i, 'Α[i,i]': val, σ: sum },
          outputs: [],
          explanation: `σ <- ${sum - val} + Α[${i}, ${i}] (${val}) = ${sum}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: i,
            activeCol: i,
            highlightPattern: 'main-diag',
            mode: 'aggregate',
            statusFn: (r, c) =>
              r === i && c === i ? 'active' : r === c && r < i ? 'found' : r !== c ? 'discarded' : 'default',
            statusText: `i=${i}: σ = ${sum}`,
            stats: [{ label: 'Άθροισμα σ', value: sum }],
          }),
        });
      }
      steps.push({
        lineIndex: 8,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { σ: sum },
        outputs: [String(sum)],
        explanation: `ΓΡΑΨΕ σ: Άθροισμα κύριας διαγωνίου = ${sum}.`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          highlightPattern: 'main-diag',
          mode: 'aggregate',
          statusFn: (r, c) => (r === c ? 'sorted' : 'discarded'),
          statusText: `Άθροισμα κύριας διαγωνίου σ = ${sum}`,
          stats: [{ label: 'Άθροισμα σ', value: sum }],
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-sum-sec-diag',
    title: 'Άθροισμα δευτερεύουσας διαγ.',
    summary: 'Άθροισμα στοιχείων Α[i, 4 - i + 1] με ένα βρόχο.',
    inputsSpec: [{ name: 'βάση', min: 1, max: 10, step: 1 }],
    presets: [
      { label: 'βάση = 2', values: { βάση: 2 } },
      { label: 'βάση = 5', values: { βάση: 5 } },
      { label: 'βάση = 8', values: { βάση: 8 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Δευτ_Διαγωνίου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[4, 4], i, σ',
      'ΑΡΧΗ',
      '  σ <- 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    σ <- σ + Α[i, 4 - i + 1]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[4, 4]', out: 'Σ Α[i,5-i]' },
    buildSteps(values) {
      const b = Math.trunc(values.βάση ?? 2);
      const mat = [
        [1, 3, 2, b * 3],
        [4, 5, b * 2, 6],
        [7, b * 4, 8, 9],
        [b * 5, 1, 2, 3],
      ];
      let sum = 0;
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { σ: 0 },
          outputs: [],
          explanation: 'σ <- 0: Αθροίζονται τα στοιχεία όπου i + j = 5 (δηλ. j = 4 - i + 1).',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            highlightPattern: 'sec-diag',
            mode: 'aggregate',
            statusFn: (r, c) => (r + c === 5 ? 'default' : 'discarded'),
            statusText: 'Δευτερεύουσα διαγώνιος: j = 4 - i + 1',
          }),
        },
      ];
      for (let i = 1; i <= 4; i++) {
        const j = 5 - i;
        const val = mat[i - 1][j - 1];
        sum += val;
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: i, j, 'Α[i,j]': val, σ: sum },
          outputs: [],
          explanation: `i=${i} ⇒ Α[${i}, ${j}] = ${val}. Άθροισμα σ = ${sum}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: i,
            activeCol: j,
            highlightPattern: 'sec-diag',
            mode: 'aggregate',
            statusFn: (r, c) =>
              r === i && c === j ? 'active' : r + c === 5 && r < i ? 'found' : r + c !== 5 ? 'discarded' : 'default',
            statusText: `Προστέθηκε Α[${i},${j}]=${val} → σ = ${sum}`,
            stats: [{ label: 'Άθροισμα σ', value: sum }],
          }),
        });
      }
      steps.push({
        lineIndex: 8,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { σ: sum },
        outputs: [String(sum)],
        explanation: `ΓΡΑΨΕ σ: Άθροισμα δευτερεύουσας διαγωνίου = ${sum}.`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          highlightPattern: 'sec-diag',
          mode: 'aggregate',
          statusFn: (r, c) => (r + c === 5 ? 'sorted' : 'discarded'),
          statusText: `Συνολικό άθροισμα = ${sum}`,
          stats: [{ label: 'Άθροισμα σ', value: sum }],
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-sum-border',
    title: 'Άθροισμα περιμέτρου πίνακα',
    summary: 'Αθροίζει τα περιμετρικά στοιχεία (i=1 Ή i=Μ Ή j=1 Ή j=Ν) χωρίς διπλομέτρηση γωνιών.',
    inputsSpec: [{ name: 'βάση', min: 1, max: 5, step: 1 }],
    presets: [
      { label: 'βάση = 1', values: { βάση: 1 } },
      { label: 'βάση = 2', values: { βάση: 2 } },
      { label: 'βάση = 3', values: { βάση: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Περιμέτρου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], i, j, σ',
      'ΑΡΧΗ',
      '  σ <- 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      ΑΝ i = 1 Ή i = 3 Ή j = 1 Ή j = 4 ΤΟΤΕ',
      '        σ <- σ + Α[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 4]', out: 'Περίμετρος' },
    buildSteps(values) {
      const k = Math.trunc(values.βάση ?? 1);
      const mat = [
        [2 * k, 3 * k, 1 * k, 4 * k],
        [5 * k, 99, 88, 2 * k],
        [1 * k, 6 * k, 3 * k, 2 * k],
      ];
      let sum = 0;
      const done = new Set<string>();
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { σ: 0 },
          outputs: [],
          explanation: 'Η συνθήκη Ή εγγυάται ότι κάθε γωνιακό κελί προστίθεται ακριβώς 1 φορά.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            highlightPattern: 'border',
            mode: 'aggregate',
            statusText: 'Άθροισμα μόνο των περιμετρικών κελιών',
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 4; c++) {
          const onBorder = r === 1 || r === 3 || c === 1 || c === 4;
          const val = mat[r - 1][c - 1];
          if (onBorder) {
            sum += val;
            done.add(`${r}-${c}`);
          }
          steps.push({
            lineIndex: onBorder ? 8 : 7,
            stateKind: onBorder ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val, σ: sum },
            outputs: [],
            explanation: onBorder
              ? `Α[${r}, ${c}] = ${val} στην περίμετρο → σ <- ${sum}.`
              : `Α[${r}, ${c}] = ${val} εσωτερικό κελί → παραλείπεται.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              highlightPattern: 'border',
              mode: 'aggregate',
              statusFn: (rr, cc) => {
                if (rr === r && cc === c) return onBorder ? 'found' : 'discarded';
                if (done.has(`${rr}-${cc}`)) return 'sorted';
                if (rr === 2 && (cc === 2 || cc === 3) && (rr < r || (rr === r && cc < c)))
                  return 'discarded';
                return 'default';
              },
              statusText: onBorder ? `Περίμετρος +${val} → σ = ${sum}` : `Εσωτερικό κελί (${val}) αγνοείται`,
              stats: [{ label: 'Περίμετρος σ', value: sum }],
            }),
          });
        }
      }
      steps.push({
        lineIndex: 12,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { σ: sum },
        outputs: [String(sum)],
        explanation: `ΓΡΑΨΕ σ: Άθροισμα περιμέτρου = ${sum}.`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          highlightPattern: 'border',
          mode: 'aggregate',
          statusFn: (r, c) => (r === 1 || r === 3 || c === 1 || c === 4 ? 'sorted' : 'discarded'),
          statusText: `Άθροισμα περιμέτρου = ${sum}`,
          stats: [{ label: 'Περίμετρος σ', value: sum }],
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-sum-cond',
    title: 'Άθροισμα γραμμής υπό συνθήκη',
    summary: 'Άθροισμα μόνο των στοιχείων κάθε γραμμής που είναι >= όριο.',
    inputsSpec: [{ name: 'όριο', min: 5, max: 20, step: 5 }],
    presets: [
      { label: 'όριο = 10', values: { όριο: 10 } },
      { label: 'όριο = 15', values: { όριο: 15 } },
      { label: 'όριο = 5', values: { όριο: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Υπό_Συνθήκη',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], Σ[3], i, j, όριο, σ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ όριο',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    σ <- 0',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      ΑΝ Α[i, j] >= όριο ΤΟΤΕ',
      '        σ <- σ + Α[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    Σ[i] <- σ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'ΔΙΑΒΑΣΕ όριο', out: 'Σ[i]' },
    buildSteps(values) {
      const limit = Math.trunc(values.όριο ?? 10);
      const mat = [
        [6, 12, 8, 15],
        [18, 4, 11, 20],
        [3, 7, 16, 9],
      ];
      const rowSums: Array<string | number> = ['?', '?', '?'];
      const accepted = new Set<string>();
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { όριο: limit },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ όριο = ${limit}: Προστίθενται ανά γραμμή μόνο όσα στοιχεία είναι >= ${limit}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            rowSummaries: [...rowSums],
            rowSummaryLabel: 'Σ[i]',
            statusText: `Άθροισμα γραμμής για Α[i, j] >= ${limit}`,
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        let s = 0;
        rowSums[r - 1] = 0;
        for (let c = 1; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          const ok = val >= limit;
          if (ok) {
            s += val;
            accepted.add(`${r}-${c}`);
          }
          rowSums[r - 1] = s;
          steps.push({
            lineIndex: ok ? 9 : 8,
            stateKind: ok ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { όριο: limit, i: r, j: c, 'Α[i,j]': val, σ: s },
            outputs: [],
            explanation: ok
              ? `Α[${r}, ${c}]=${val} >= ${limit} → προστίθεται (σ = ${s}).`
              : `Α[${r}, ${c}]=${val} < ${limit} → παραλείπεται (σ μένει ${s}).`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              rowSummaries: [...rowSums],
              rowSummaryLabel: 'Σ[i]',
              statusFn: (rr, cc) => {
                if (rr === r && cc === c) return ok ? 'found' : 'discarded';
                if (accepted.has(`${rr}-${cc}`)) return 'sorted';
                if (rr < r || (rr === r && cc < c)) return 'discarded';
                return 'default';
              },
              statusText: `Γραμμή ${r}: Σ[${r}] = ${s}`,
            }),
          });
        }
      }
      steps.push({
        lineIndex: 14,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { Σ1: rowSums[0], Σ2: rowSums[1], Σ3: rowSums[2] },
        outputs: [rowSums.join(', ')],
        explanation: `Ολοκληρώθηκαν τα επιλεκτικά αθροίσματα γραμμών: [${rowSums.join(', ')}].`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          mode: 'aggregate',
          rowSummaries: [...rowSums],
          rowSummaryLabel: 'Σ[i]',
          statusFn: (r, c) => (accepted.has(`${r}-${c}`) ? 'sorted' : 'discarded'),
          statusText: `Τέλος: Σ = [${rowSums.join(', ')}]`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-sum-both-1pass',
    title: 'Γραμμές & Στήλες σε 1 πέρασμα',
    summary: 'Ταυτόχρονη ενημέρωση ΣΓ[i] <- ΣΓ[i] + Α[i, j] και ΣΣ[j] <- ΣΣ[j] + Α[i, j].',
    inputsSpec: [{ name: 'πολλαπλ', min: 1, max: 3, step: 1 }],
    presets: [
      { label: '× 1', values: { πολλαπλ: 1 } },
      { label: '× 2', values: { πολλαπλ: 2 } },
      { label: '× 3', values: { πολλαπλ: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αθροίσματα_Σε_Ένα_Πέρασμα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], ΣΓ[3], ΣΣ[3], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3 ΣΓ[i] <- 0; ΣΣ[i] <- 0 ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΣΓ[i] <- ΣΓ[i] + Α[i, j]',
      '      ΣΣ[j] <- ΣΣ[j] + Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 3]', out: 'ΣΓ & ΣΣ' },
    buildSteps(values) {
      const m = Math.trunc(values.πολλαπλ ?? 1);
      const mat = [
        [2 * m, 3 * m, 5 * m],
        [4 * m, 1 * m, 2 * m],
        [6 * m, 2 * m, 1 * m],
      ];
      const sg = [0, 0, 0];
      const ss = [0, 0, 0];
      const visited = new Set<string>();
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { ΣΓ: '0,0,0', ΣΣ: '0,0,0' },
          outputs: [],
          explanation: 'Μηδενισμός όλων των ΣΓ[1..3] και ΣΣ[1..3] πριν τον διπλό βρόχο.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            rowSummaries: [...sg],
            rowSummaryLabel: 'ΣΓ[i]',
            colSummaries: [...ss],
            colSummaryLabel: 'ΣΣ[j]',
            statusText: 'ΣΓ και ΣΣ αρχικοποιημένα στο 0',
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          sg[r - 1] += val;
          ss[c - 1] += val;
          visited.add(`${r}-${c}`);
          steps.push({
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val, [`ΣΓ[${r}]`]: sg[r - 1], [`ΣΣ[${c}]`]: ss[c - 1] },
            outputs: [],
            explanation: `Α[${r},${c}]=${val} προστίθεται ταυτόχρονα στο ΣΓ[${r}] (=${sg[r - 1]}) και στο ΣΣ[${c}] (=${ss[c - 1]}).`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              rowSummaries: [...sg],
              rowSummaryLabel: 'ΣΓ[i]',
              colSummaries: [...ss],
              colSummaryLabel: 'ΣΣ[j]',
              statusFn: (rr, cc) =>
                rr === r && cc === c ? 'active' : visited.has(`${rr}-${cc}`) ? 'found' : 'default',
              statusText: `ΣΓ[${r}]=${sg[r - 1]} & ΣΣ[${c}]=${ss[c - 1]}`,
            }),
          });
        }
      }
      steps.push({
        lineIndex: 11,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { ΣΓ: sg.join(','), ΣΣ: ss.join(',') },
        outputs: [`ΣΓ=${sg.join(',')}`, `ΣΣ=${ss.join(',')}`],
        explanation: 'Σε ένα μόνο διπλό πέρασμα υπολογίστηκαν όλα τα αθροίσματα γραμμών και στηλών!',
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          mode: 'aggregate',
          rowSummaries: [...sg],
          rowSummaryLabel: 'ΣΓ[i]',
          colSummaries: [...ss],
          colSummaryLabel: 'ΣΣ[j]',
          statusFn: () => 'sorted',
          statusText: 'Έτοιμα ΣΓ (γραμμές) και ΣΣ (στήλες)',
        }),
      });
      return steps;
    },
  },
];

export const MATRIX_SUM_UNIT: UnitContent = {
  id: 'matrix-sum',
  shortTitle: 'Άθροισμα γραμμής/στήλης',
  title: 'Άθροισμα Τιμών Γραμμής & Στήλης στη ΓΛΩΣΣΑ',
  subtitle:
    'Συσσώρευση αθροισμάτων ανά γραμμή (ΣΓ[i]), ανά στήλη (ΣΣ[j]), γενικού αθροίσματος, κύριας/δευτερεύουσας διαγωνίου και περιμέτρου.',
  syntaxTitle: '1. Ο Χρυσός Κανόνας του Μηδενισμού (σ <- 0)',
  syntaxCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ
  σ <- 0                    ! ΜΕΣΑ στον εξωτερικό, ΕΞΩ από τον εσωτερικό
  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν
    σ <- σ + Α[i, j]
  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
  ΣΓ[i] <- σ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Η θέση της εντολής σ <- 0 καθορίζει τι αθροίζουμε: (α) Για ΓΕΝΙΚΟ άθροισμα μπαίνει ΜΙΑ φορά έξω από τους δύο βρόχους. (β) Για άθροισμα ΑΝΑ ΓΡΑΜΜΗ μπαίνει μέσα στο ΓΙΑ i και πριν το ΓΙΑ j, ώστε να μηδενίζεται στην αρχή κάθε γραμμής. (γ) Για άθροισμα ΑΝΑ ΣΤΗΛΗ το ΓΙΑ j γίνεται εξωτερικός βρόχος και το σ <- 0 μπαίνει αμέσως μετά το ΓΙΑ j.',
  secondaryTheory: {
    title: '2. Σύγκριση Τοποθέτησης της Αρχικοποίησης σ <- 0',
    headers: ['Ζητούμενο Άθροισμα', 'Εξωτερικός Βρόχος', 'Θέση του σ <- 0'],
    rows: [
      {
        cells: ['Συνολικό πίνακα', 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ', 'Έξω και από τους δύο βρόχους'],
        monoColumns: [1],
      },
      {
        cells: ['Κάθε γραμμής ξεχωριστά', 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ', 'Μέσα στο ΓΙΑ i, πριν το ΓΙΑ j'],
        monoColumns: [1],
      },
      {
        cells: ['Κάθε στήλης ξεχωριστά', 'ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν', 'Μέσα στο ΓΙΑ j, πριν το ΓΙΑ i'],
        monoColumns: [1],
      },
      {
        cells: ['Όλων ταυτόχρονα (ΣΓ, ΣΣ)', 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ', 'Μηδενισμός πινάκων ΣΓ[i]<-0, ΣΣ[j]<-0 πριν το διπλό βρόχο'],
        monoColumns: [1],
      },
    ],
  },
  examples: SUM_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: σ <- 0 έξω από το ΓΙΑ i σε άθροισμα γραμμής',
      description:
        'Αν μηδενίσουμε το σ μόνο στην αρχή πριν το ΓΙΑ i, το σ θα συσσωρεύει και τις προηγούμενες γραμμές (αθροιστικό άθροισμα, όχι άθροισμα κάθε γραμμής).',
      badCode: `σ <- 0\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    σ <- σ + Α[i, j]\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\n  ΣΓ[i] <- σ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  σ <- 0\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    σ <- σ + Α[i, j]\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\n  ΣΓ[i] <- σ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: σ <- 0 μέσα στον εσωτερικό βρόχο',
      description:
        'Αν μπει μέσα στο ΓΙΑ j, το σ μηδενίζεται σε κάθε κελί και χάνει όλα τα προηγούμενα στοιχεία της γραμμής.',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    σ <- 0\n    σ <- σ + Α[i, j]`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  σ <- 0\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    σ <- σ + Α[i, j]`,
    },
    {
      title: 'Παγίδα 3: Μη αρχικοποίηση των ΣΓ[i] / ΣΣ[j] στον 1-pass αλγόριθμο',
      description:
        'Όταν γράφουμε ΣΣ[j] <- ΣΣ[j] + Α[i, j], πρέπει ΟΠΩΣΔΗΠΟΤΕ πριν τον διπλό βρόχο να έχουμε θέσει ΣΣ[j] <- 0 για όλα τα j.',
      badCode: `! Χωρίς ΣΣ[j] <- 0\nΣΣ[j] <- ΣΣ[j] + Α[i, j]`,
      goodCode: `ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν ΣΣ[j] <- 0 ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\n...\nΣΣ[j] <- ΣΣ[j] + Α[i, j]`,
    },
    {
      title: 'Παγίδα 4: Λάθος συνθήκη περιμέτρου με ΚΑΙ αντί Ή',
      description:
        'Τα στοιχεία της περιμέτρου βρίσκονται στην 1η ή τελευταία γραμμή Ή στην 1η ή τελευταία στήλη (όχι ΚΑΙ τα τέσσερα ταυτόχρονα).',
      badCode: `ΑΝ i = 1 ΚΑΙ i = Μ ΚΑΙ j = 1 ΚΑΙ j = Ν ΤΟΤΕ`,
      goodCode: `ΑΝ i = 1 Ή i = Μ Ή j = 1 Ή j = Ν ΤΟΤΕ`,
    },
    {
      title: 'Παγίδα 5: Ανάποδες διαστάσεις στους βοηθητικούς πίνακες ΣΓ και ΣΣ',
      description:
        'Σε ορθογώνιο πίνακα Α[Μ, Ν], τα αθροίσματα γραμμών αποθηκεύονται σε ΣΓ[Μ] (πλήθος Μ) και τα αθροίσματα στηλών σε ΣΣ[Ν] (πλήθος Ν).',
      badCode: `! Α[10, 4]:\nΑΚΕΡΑΙΕΣ: ΣΓ[4], ΣΣ[10]`,
      goodCode: `! Α[10, 4] -> 10 γραμμές, 4 στήλες:\nΑΚΕΡΑΙΕΣ: ΣΓ[10], ΣΣ[4]`,
    },
  ],
};
