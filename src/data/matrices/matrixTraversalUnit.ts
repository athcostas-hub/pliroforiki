import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { buildMatrixState, MATRIX_DUMMY_PATH } from './matrixHelpers';

const TRAVERSAL_EXAMPLES: CodeExample[] = [
  {
    id: 'mat-trav-row',
    title: 'Κατά γραμμές (i, j)',
    summary: 'Κλασική σάρωση όλων των στοιχείων γραμμή-γραμμή με εξωτερικό βρόχο στις γραμμές.',
    inputsSpec: [{ name: 'έξτρα', min: 0, max: 10, step: 1 }],
    presets: [
      { label: 'έξτρα = 0 (αρχικά)', values: { έξτρα: 0 } },
      { label: 'έξτρα = 5 (+5)', values: { έξτρα: 5 } },
      { label: 'έξτρα = 10 (+10)', values: { έξτρα: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Προσπέλαση_Γραμμών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      ΓΡΑΨΕ Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Πίνακας Α[3,4]', out: 'Στοιχεία' },
    buildSteps(values) {
      const bonus = Math.trunc(values.έξτρα ?? 0);
      const mat = [
        [10 + bonus, 20 + bonus, 30 + bonus, 40 + bonus],
        [15 + bonus, 25 + bonus, 35 + bonus, 45 + bonus],
        [12 + bonus, 22 + bonus, 32 + bonus, 42 + bonus],
      ];
      const visited = new Set<string>();
      const outputs: string[] = [];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?', έξοδος: '-' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Εκκίνηση προσπέλασης κατά γραμμές του πίνακα Α[3, 4].',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            statusText: 'Έτοιμος πίνακας Α[3, 4] για σάρωση κατά γραμμές.',
          }),
        },
      ];

      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          visited.add(`${r}-${c}`);
          outputs.push(`Α[${r},${c}] = ${val}`);
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val },
            outputs: outputs.slice(-4),
            explanation: `Γραμμή i=${r}, Στήλη j=${c}: Εμφανίζεται το Α[${r}, ${c}] = ${val}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              statusFn: (rr, cc) =>
                rr === r && cc === c ? 'active' : visited.has(`${rr}-${cc}`) ? 'found' : 'default',
              statusText: `Επίσκεψη θέσης Α[${r}, ${c}] = ${val}`,
            }),
          });
        }
      }

      steps.push({
        lineIndex: 9,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { i: 3, j: 4, Σύνολο: 12 },
        outputs: outputs.slice(-4),
        explanation: 'Ολοκληρώθηκαν και τα 3 × 4 = 12 στοιχεία του πίνακα κατά γραμμές.',
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          statusFn: () => 'sorted',
          statusText: 'Ολοκλήρωση προσπέλασης 12 στοιχείων (3 γραμμές × 4 στήλες)',
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-trav-col',
    title: 'Κατά στήλες (j, i)',
    summary: 'Εξωτερικός βρόχος στις στήλες j και εσωτερικός στις γραμμές i (κάθετη σάρωση).',
    inputsSpec: [{ name: 'βάση', min: 1, max: 20, step: 1 }],
    presets: [
      { label: 'βάση = 1', values: { βάση: 1 } },
      { label: 'βάση = 5', values: { βάση: 5 } },
      { label: 'βάση = 10', values: { βάση: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Προσπέλαση_Στηλών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΓΡΑΨΕ Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Πίνακας Α[3,4]', out: 'Ανά στήλη' },
    buildSteps(values) {
      const b = Math.trunc(values.βάση ?? 1);
      const mat = [
        [b, b + 3, b + 6, b + 9],
        [b + 1, b + 4, b + 7, b + 10],
        [b + 2, b + 5, b + 8, b + 11],
      ];
      const visited = new Set<string>();
      const outs: string[] = [];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { j: '?', i: '?' },
          outputs: [],
          explanation: 'Σάρωση κατά στήλες: Το j μένει σταθερό ενώ το i τρέχει από 1 έως 3.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            statusText: 'Προετοιμασία στήλης j=1..4',
          }),
        },
      ];

      for (let c = 1; c <= 4; c++) {
        for (let r = 1; r <= 3; r++) {
          const val = mat[r - 1][c - 1];
          visited.add(`${r}-${c}`);
          outs.push(`Α[${r},${c}]=${val}`);
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { j: c, i: r, 'Α[i,j]': val },
            outputs: outs.slice(-3),
            explanation: `Στήλη j=${c}, Γραμμή i=${r}: ΓΡΑΨΕ Α[${r}, ${c}] → ${val}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              statusFn: (rr, cc) =>
                rr === r && cc === c ? 'active' : visited.has(`${rr}-${cc}`) ? 'found' : 'default',
              statusText: `Σάρωση στήλης j = ${c}: Α[${r}, ${c}] = ${val}`,
            }),
          });
        }
      }
      steps.push({
        lineIndex: 9,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { j: 4, i: 3 },
        outputs: outs.slice(-3),
        explanation: 'Ολοκληρώθηκε η προσπέλαση όλων των στηλών.',
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          statusFn: () => 'sorted',
          statusText: 'Τέλος σάρωσης κατά στήλες',
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-trav-main-diag',
    title: 'Κύρια διαγώνιος Α[i, i]',
    summary: 'Μονός βρόχος ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4 για τα στοιχεία όπου γραμμή = στήλη.',
    inputsSpec: [{ name: 'πολλαπλ', min: 1, max: 5, step: 1 }],
    presets: [
      { label: '× 1', values: { πολλαπλ: 1 } },
      { label: '× 2', values: { πολλαπλ: 2 } },
      { label: '× 3', values: { πολλαπλ: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Κύρια_Διαγώνιος',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[4, 4], i',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    ΓΡΑΨΕ Α[i, i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[4,4]', out: 'Α[i,i]' },
    buildSteps(values) {
      const m = Math.trunc(values.πολλαπλ ?? 1);
      const mat = [
        [11 * m, 2, 3, 4],
        [5, 22 * m, 6, 7],
        [8, 9, 33 * m, 10],
        [12, 13, 14, 44 * m],
      ];
      const outs: string[] = [];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?' },
          outputs: [],
          explanation: 'Στην κύρια διαγώνιο ισχύει i = j, άρα αρκεί 1 μόνο βρόχος!',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            highlightPattern: 'main-diag',
            statusText: 'Κύρια διαγώνιος: θέσεις [1,1], [2,2], [3,3], [4,4]',
          }),
        },
      ];
      for (let i = 1; i <= 4; i++) {
        const val = mat[i - 1][i - 1];
        outs.push(`Α[${i},${i}] = ${val}`);
        steps.push({
          lineIndex: 5,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: i, 'Α[i,i]': val },
          outputs: [...outs],
          explanation: `i = ${i}: Προσπέλαση του διαγώνιου στοιχείου Α[${i}, ${i}] = ${val}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: i,
            activeCol: i,
            highlightPattern: 'main-diag',
            statusFn: (r, c) =>
              r === i && c === i ? 'active' : r === c && r < i ? 'found' : r !== c ? 'discarded' : 'default',
            statusText: `Κύρια διαγώνιος i=${i}: Α[${i}, ${i}] = ${val}`,
          }),
        });
      }
      steps.push({
        lineIndex: 7,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { i: 4 },
        outputs: outs,
        explanation: 'Ολοκληρώθηκε η εμφάνιση της κύριας διαγωνίου σε Ν = 4 βήματα.',
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          highlightPattern: 'main-diag',
          statusFn: (r, c) => (r === c ? 'sorted' : 'discarded'),
          statusText: 'Κύρια διαγώνιος ολοκληρώθηκε (Α[i,i])',
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-trav-sec-diag',
    title: 'Δευτερεύουσα διαγώνιος',
    summary: 'Μονός βρόχος με στήλη Ν - i + 1 (ισχύει i + j = Ν + 1).',
    inputsSpec: [{ name: 'τιμή', min: 1, max: 10, step: 1 }],
    presets: [
      { label: 'τιμή = 2', values: { τιμή: 2 } },
      { label: 'τιμή = 5', values: { τιμή: 5 } },
      { label: 'τιμή = 9', values: { τιμή: 9 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Δευτερεύουσα_Διαγώνιος',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[4, 4], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    j <- 4 - i + 1',
      '    ΓΡΑΨΕ Α[i, j]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[4,4]', out: 'Α[i, Ν-i+1]' },
    buildSteps(values) {
      const k = Math.trunc(values.τιμή ?? 2);
      const mat = [
        [1, 2, 3, 10 + k],
        [4, 5, 20 + k, 6],
        [7, 30 + k, 8, 9],
        [40 + k, 11, 12, 13],
      ];
      const outs: string[] = [];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?' },
          outputs: [],
          explanation: 'Στη δευτερεύουσα διαγώνιο (4×4) η στήλη δίνεται από j = 4 - i + 1.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            highlightPattern: 'sec-diag',
            statusText: 'Δευτερεύουσα διαγώνιος: i + j = 5',
          }),
        },
      ];
      for (let i = 1; i <= 4; i++) {
        const j = 4 - i + 1;
        const val = mat[i - 1][j - 1];
        outs.push(`Α[${i},${j}] = ${val}`);
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: i, j, 'Α[i,j]': val },
          outputs: [...outs],
          explanation: `i = ${i} ⇒ j = 4 - ${i} + 1 = ${j}. Στοιχείο Α[${i}, ${j}] = ${val}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: i,
            activeCol: j,
            highlightPattern: 'sec-diag',
            statusFn: (r, c) =>
              r === i && c === j
                ? 'active'
                : r + c === 5 && r < i
                  ? 'found'
                  : r + c !== 5
                    ? 'discarded'
                    : 'default',
            statusText: `Δευτερεύουσα διαγώνιος: Α[${i}, ${j}] = ${val}`,
          }),
        });
      }
      steps.push({
        lineIndex: 8,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { i: 4, j: 1 },
        outputs: outs,
        explanation: 'Ολοκληρώθηκε η σάρωση της δευτερεύουσας διαγωνίου.',
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          highlightPattern: 'sec-diag',
          statusFn: (r, c) => (r + c === 5 ? 'sorted' : 'discarded'),
          statusText: 'Δευτερεύουσα διαγώνιος ολοκληρώθηκε',
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-trav-upper',
    title: 'Άνω τριγωνικός (j > i)',
    summary: 'Πρόσβαση μόνο στα στοιχεία πάνω από την κύρια διαγώνιο (j από i+1 έως Ν).',
    inputsSpec: [{ name: 'τιμή', min: 1, max: 9, step: 1 }],
    presets: [
      { label: 'βάση = 1', values: { τιμή: 1 } },
      { label: 'βάση = 3', values: { τιμή: 3 } },
      { label: 'βάση = 7', values: { τιμή: 7 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άνω_Τριγωνικός',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[4, 4], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ i + 1 ΜΕΧΡΙ 4',
      '      ΓΡΑΨΕ Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[4,4]', out: 'j > i' },
    buildSteps(values) {
      const v = Math.trunc(values.τιμή ?? 1);
      const mat = [
        [0, v + 1, v + 2, v + 3],
        [0, 0, v + 4, v + 5],
        [0, 0, 0, v + 6],
        [0, 0, 0, 0],
      ];
      const visited = new Set<string>();
      const outs: string[] = [];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?' },
          outputs: [],
          explanation: 'Πάνω από την κύρια διαγώνιο ισχύει j > i (άρα i = 1..3 και j = i+1..4).',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            highlightPattern: 'upper-tri',
            statusFn: (r, c) => (c > r ? 'default' : 'discarded'),
            statusText: 'Άνω τριγωνικό τμήμα (j > i)',
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        for (let c = r + 1; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          visited.add(`${r}-${c}`);
          outs.push(`Α[${r},${c}]=${val}`);
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val },
            outputs: outs.slice(-3),
            explanation: `j=${c} > i=${r}: Στοιχείο Α[${r}, ${c}] = ${val}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              highlightPattern: 'upper-tri',
              statusFn: (rr, cc) =>
                rr === r && cc === c
                  ? 'active'
                  : visited.has(`${rr}-${cc}`)
                    ? 'found'
                    : cc > rr
                      ? 'default'
                      : 'discarded',
              statusText: `Άνω τρίγωνο: Α[${r}, ${c}] = ${val}`,
            }),
          });
        }
      }
      steps.push({
        lineIndex: 9,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { i: 3, j: 4, Πλήθος: 6 },
        outputs: outs.slice(-3),
        explanation: 'Εκτυπώθηκαν και τα 6 στοιχεία πάνω από την κύρια διαγώνιο.',
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          highlightPattern: 'upper-tri',
          statusFn: (r, c) => (c > r ? 'sorted' : 'discarded'),
          statusText: 'Άνω τριγωνική προσπέλαση ολοκληρώθηκε',
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-trav-lower',
    title: 'Κάτω τριγωνικός (i > j)',
    summary: 'Πρόσβαση μόνο στα στοιχεία κάτω από την κύρια διαγώνιο (j από 1 έως i-1).',
    inputsSpec: [{ name: 'βάση', min: 1, max: 9, step: 1 }],
    presets: [
      { label: 'βάση = 2', values: { βάση: 2 } },
      { label: 'βάση = 5', values: { βάση: 5 } },
      { label: 'βάση = 8', values: { βάση: 8 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Κάτω_Τριγωνικός',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[4, 4], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 4',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ i - 1',
      '      ΓΡΑΨΕ Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[4,4]', out: 'i > j' },
    buildSteps(values) {
      const b = Math.trunc(values.βάση ?? 2);
      const mat = [
        [0, 0, 0, 0],
        [b + 1, 0, 0, 0],
        [b + 2, b + 3, 0, 0],
        [b + 4, b + 5, b + 6, 0],
      ];
      const visited = new Set<string>();
      const outs: string[] = [];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?' },
          outputs: [],
          explanation: 'Κάτω από την κύρια διαγώνιο ισχύει i > j (i = 2..4 και j = 1..i-1).',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            highlightPattern: 'lower-tri',
            statusFn: (r, c) => (r > c ? 'default' : 'discarded'),
            statusText: 'Κάτω τριγωνικό τμήμα (i > j)',
          }),
        },
      ];
      for (let r = 2; r <= 4; r++) {
        for (let c = 1; c <= r - 1; c++) {
          const val = mat[r - 1][c - 1];
          visited.add(`${r}-${c}`);
          outs.push(`Α[${r},${c}]=${val}`);
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val },
            outputs: outs.slice(-3),
            explanation: `i=${r} > j=${c}: Εμφανίζεται το Α[${r}, ${c}] = ${val}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              highlightPattern: 'lower-tri',
              statusFn: (rr, cc) =>
                rr === r && cc === c
                  ? 'active'
                  : visited.has(`${rr}-${cc}`)
                    ? 'found'
                    : rr > cc
                      ? 'default'
                      : 'discarded',
              statusText: `Κάτω τρίγωνο: Α[${r}, ${c}] = ${val}`,
            }),
          });
        }
      }
      steps.push({
        lineIndex: 9,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { i: 4, j: 3, Πλήθος: 6 },
        outputs: outs.slice(-3),
        explanation: 'Ολοκληρώθηκαν και τα 6 στοιχεία κάτω από τη διαγώνιο.',
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          highlightPattern: 'lower-tri',
          statusFn: (r, c) => (r > c ? 'sorted' : 'discarded'),
          statusText: 'Κάτω τριγωνική προσπέλαση ολοκληρώθηκε',
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-trav-filter',
    title: 'Φιλτράρισμα (Α[i, j] >= όριο)',
    summary: 'Εμφάνιση συντεταγμένων (i, j) για στοιχεία που ικανοποιούν συνθήκη.',
    inputsSpec: [{ name: 'όριο', min: 10, max: 35, step: 5 }],
    presets: [
      { label: 'όριο = 20', values: { όριο: 20 } },
      { label: 'όριο = 25', values: { όριο: 25 } },
      { label: 'όριο = 15', values: { όριο: 15 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Επιλεκτική_Προσπέλαση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], i, j, όριο, πλ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ όριο',
      '  πλ <- 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      ΑΝ Α[i, j] >= όριο ΤΟΤΕ',
      '        πλ <- πλ + 1',
      '        ΓΡΑΨΕ i, j, Α[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'ΔΙΑΒΑΣΕ όριο', out: 'πλ' },
    buildSteps(values) {
      const limit = Math.trunc(values.όριο ?? 20);
      const mat = [
        [12, 24, 18, 30],
        [22, 10, 27, 14],
        [19, 32, 16, 21],
      ];
      let count = 0;
      const matched = new Set<string>();
      const rejected = new Set<string>();
      const outs: string[] = [];
      const steps: SimStep[] = [
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { όριο: limit, πλ: 0 },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ όριο = ${limit} και πλ <- 0.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            statusText: `Αναζήτηση τιμών >= ${limit}`,
          }),
        },
      ];

      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          const ok = val >= limit;
          if (ok) {
            count++;
            matched.add(`${r}-${c}`);
            outs.push(`(${r},${c})=${val}`);
          } else {
            rejected.add(`${r}-${c}`);
          }
          steps.push({
            lineIndex: ok ? 10 : 8,
            stateKind: ok ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { όριο: limit, i: r, j: c, 'Α[i,j]': val, πλ: count },
            outputs: outs.slice(-3),
            explanation: ok
              ? `Α[${r}, ${c}] = ${val} >= ${limit} → ΑΛΗΘΗΣ! πλ <- ${count}.`
              : `Α[${r}, ${c}] = ${val} >= ${limit} → ΨΕΥΔΗΣ (παραλείπεται).`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              statusFn: (rr, cc) => {
                if (rr === r && cc === c) return ok ? 'found' : 'compare';
                if (matched.has(`${rr}-${cc}`)) return 'found';
                if (rejected.has(`${rr}-${cc}`)) return 'discarded';
                return 'default';
              },
              statusText: ok
                ? `Βρέθηκε Α[${r},${c}]=${val} >= ${limit} (πλ=${count})`
                : `Α[${r},${c}]=${val} < ${limit}`,
            }),
          });
        }
      }
      steps.push({
        lineIndex: 14,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { όριο: limit, πλ: count },
        outputs: [`Πλήθος = ${count}`],
        explanation: `ΓΡΑΨΕ πλ: Βρέθηκαν συνολικά ${count} στοιχεία >= ${limit}.`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          statusFn: (r, c) => (matched.has(`${r}-${c}`) ? 'sorted' : 'discarded'),
          statusText: `Τέλος φιλτραρίσματος: ${count} στοιχεία >= ${limit}`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-trav-reverse-rows',
    title: 'Αντίστροφη σειρά γραμμών',
    summary: 'Εκτύπωση από την τελευταία γραμμή (Μ) προς την 1η με ΜΕ_ΒΗΜΑ -1.',
    inputsSpec: [{ name: 'έτος', min: 2023, max: 2026, step: 1 }],
    presets: [
      { label: 'έτος = 2024', values: { έτος: 2024 } },
      { label: 'έτος = 2025', values: { έτος: 2025 } },
      { label: 'έτος = 2026', values: { έτος: 2026 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αντίστροφες_Γραμμές',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 3 ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -1',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΓΡΑΨΕ Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3,3]', out: 'i: 3 → 1' },
    buildSteps(values) {
      const yr = Math.trunc(values.έτος ?? 2024);
      const mat = [
        [yr - 2, 10, 20],
        [yr - 1, 30, 40],
        [yr, 50, 60],
      ];
      const visited = new Set<string>();
      const outs: string[] = [];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?' },
          outputs: [],
          explanation: 'Ξεκινάμε από τη γραμμή 3 προς τη γραμμή 1 (ΜΕ_ΒΗΜΑ -1).',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            statusText: 'Αντίστροφη προσπέλαση από i = 3 έως 1',
          }),
        },
      ];
      for (let r = 3; r >= 1; r--) {
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          visited.add(`${r}-${c}`);
          outs.push(`Α[${r},${c}]=${val}`);
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val },
            outputs: outs.slice(-3),
            explanation: `Γραμμή i=${r}, στήλη j=${c} → ${val}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              statusFn: (rr, cc) =>
                rr === r && cc === c ? 'active' : visited.has(`${rr}-${cc}`) ? 'found' : 'default',
              statusText: `Σάρωση i = ${r}, j = ${c}: ${val}`,
            }),
          });
        }
      }
      steps.push({
        lineIndex: 9,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { i: 1, j: 3 },
        outputs: outs.slice(-3),
        explanation: 'Ολοκληρώθηκε η αντίστροφη εμφάνιση όλων των γραμμών.',
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          statusFn: () => 'sorted',
          statusText: 'Τέλος αντίστροφης προσπέλασης γραμμών',
        }),
      });
      return steps;
    },
  },
];

export const MATRIX_TRAVERSAL_UNIT: UnitContent = {
  id: 'matrix-traversal',
  shortTitle: 'Προσπέλαση πίνακα (2D)',
  title: 'Προσπέλαση Δισδιάστατου Πίνακα στη ΓΛΩΣΣΑ',
  subtitle:
    'Σάρωση δισδιάστατων πινάκων Α[Μ, Ν] κατά γραμμές, κατά στήλες, κύρια και δευτερεύουσα διαγώνιο, άνω και κάτω τριγωνικό πίνακα.',
  syntaxTitle: '1. Δήλωση & Διπλός Βρόχος Προσπέλασης',
  syntaxCode: `ΜΕΤΑΒΛΗΤΕΣ
  ΑΚΕΡΑΙΕΣ: Α[3, 4], i, j
ΑΡΧΗ
  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3        ! Εξωτερικός βρόχος (γραμμές)
    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4      ! Εσωτερικός βρόχος (στήλες)
      ΓΡΑΨΕ Α[i, j]
    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Ένας δισδιάστατος πίνακας Α[Μ, Ν] έχει Μ γραμμές (1..Μ) και Ν στήλες (1..Ν). Για πλήρη σάρωση χρησιμοποιούμε δύο εμφωλευμένους βρόχους ΓΙΑ: ο εξωτερικός μεταβάλλει συνήθως τη γραμμή i και ο εσωτερικός τη στήλη j (προσπέλαση κατά γραμμές). Αν αντιστρέψουμε τη σειρά των ΓΙΑ, σαρώνομε κατά στήλες.',
  secondaryTheory: {
    title: '2. Ειδικές Υπο-περιοχές Τετραγωνικού Πίνακα Α[Ν, Ν]',
    headers: ['Περιοχή Πίνακα', 'Συνθήκη Δεικτών', 'Τυπικός Κώδικας ΓΛΩΣΣΑΣ'],
    rows: [
      {
        cells: ['Κύρια Διαγώνιος', 'i = j', 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν → Α[i, i]'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Δευτερεύουσα Διαγώνιος', 'i + j = Ν + 1', 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν → Α[i, Ν - i + 1]'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Άνω Τριγωνικός', 'j > i', 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν-1 / ΓΙΑ j ΑΠΟ i+1 ΜΕΧΡΙ Ν'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Κάτω Τριγωνικός', 'i > j', 'ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Ν / ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ i-1'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Μετατροπή 2D -> 1D (γραμμή-γραμμή)', 'θέση <- (i - 1) * Ν + j', 'Β[(i - 1) * Ν + j] <- Α[i, j] (Α[Μ, Ν] -> Β[Μ*Ν])'],
        monoColumns: [1, 2],
      },
    ],
  },
  examples: TRAVERSAL_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Αντιστροφή δεικτών Α[j, i] αντί Α[i, j]',
      description:
        'Ανεξάρτητα από το ποιος βρόχος ΓΙΑ είναι εξωτερικός, η πρώτη διάσταση στο Α[ , ] είναι ΠΑΝΤΑ η γραμμή (1..Μ) και η δεύτερη η στήλη (1..Ν).',
      badCode: `ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4\n  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3\n    ΓΡΑΨΕ Α[j, i] ! Σφάλμα ορίων!\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4\n  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3\n    ΓΡΑΨΕ Α[i, j]\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: Σύγχυση i και j στη δευτερεύουσα διαγώνιο',
      description:
        'Επειδή η αρίθμηση στη ΓΛΩΣΣΑ αρχίζει από 1, στη δευτερεύουσα διαγώνιο ισχύει i + j = Ν + 1, άρα j = Ν - i + 1 (όχι Ν - i).',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΓΡΑΨΕ Α[i, Ν - i]\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΓΡΑΨΕ Α[i, Ν - i + 1]\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 3: Διπλός βρόχος αντί μονού στη διαγώνιο',
      description:
        'Για προσπέλαση της κύριας διαγωνίου Α[i, i] αρκεί ΕΝΑΣ βρόχος ΓΙΑ (Ν βήματα), όχι διπλός βρόχος με έλεγχο ΑΝ i = j (Ν² βήματα).',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    ΑΝ i = j ΤΟΤΕ ΓΡΑΨΕ Α[i, j] ΤΕΛΟΣ_ΑΝ\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΓΡΑΨΕ Α[i, i]\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 4: Ξεχασμένο δεύτερο ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      description:
        'Κάθε δομή ΓΙΑ ανοίγει το δικό της βρόχο και απαιτεί ξεχωριστό ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (ένα για το j και ένα για το i).',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4\n    ΓΡΑΨΕ Α[i, j]\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4\n    ΓΡΑΨΕ Α[i, j]\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 5: Μετατροπή 2D -> 1D χωρίς σωστό τύπο θέσης',
      description:
        'Για αποθήκευση πίνακα Α[Μ, Ν] κατά γραμμές σε μονοδιάστατο Β[Μ*Ν], ο δείκτης στον Β είναι (i - 1) * Ν + j (ή χρήση ανεξάρτητου μετρητή κ <- κ + 1).',
      badCode: `Β[i * Ν + j] <- Α[i, j]  ! Ξεκινά από Ν+1 αντί 1`,
      goodCode: `Β[(i - 1) * Ν + j] <- Α[i, j]  ! Ακριβής θέση 1..Μ*Ν`,
    },
  ],
};
