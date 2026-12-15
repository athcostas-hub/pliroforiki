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
          outputs.push(String(val));
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val },
            outputs: [...outputs],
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
        outputs: [...outputs],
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
          outs.push(String(val));
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { j: c, i: r, 'Α[i,j]': val },
            outputs: [...outs],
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
        outputs: [...outs],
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
        outs.push(String(val));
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
      '    j ← 4 - i + 1',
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
        outs.push(String(val));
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
          outs.push(String(val));
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val },
            outputs: [...outs],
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
        outputs: [...outs],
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
          outs.push(String(val));
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val },
            outputs: [...outs],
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
        outputs: [...outs],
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
      '  πλ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      ΑΝ Α[i, j] >= όριο ΤΟΤΕ',
      '        πλ ← πλ + 1',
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
          explanation: `ΔΙΑΒΑΣΕ όριο = ${limit} και πλ ← 0.`,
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
            outs.push(`${r} ${c} ${val}`);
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
            outputs: [...outs],
            explanation: ok
              ? `Α[${r}, ${c}] = ${val} >= ${limit} → ΑΛΗΘΗΣ! πλ ← ${count}.`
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
      outs.push(String(count));
      steps.push({
        lineIndex: 14,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { όριο: limit, πλ: count },
        outputs: [...outs],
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
          outs.push(String(val));
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val },
            outputs: [...outs],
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
        outputs: [...outs],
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
  {
    id: 'mat-trav-first-k',
    title: 'Πρώτοι k με κριτήριο (πρόωρη έξοδος)',
    summary: 'Εντοπίζει μόνο τα πρώτα k στοιχεία του Α[3, 4] που υπερβαίνουν το όριο και σταματά αμέσως μόλις βρεθούν.',
    inputsSpec: [
      { name: 'k', min: 1, max: 4, step: 1 },
      { name: 'όριο', min: 10, max: 18, step: 2 },
    ],
    presets: [
      { label: 'Πρώτοι k=2 (> 14)', values: { k: 2, όριο: 14 } },
      { label: 'Πρώτοι k=3 (> 12)', values: { k: 3, όριο: 12 } },
      { label: 'Πρώτοι k=4 (> 18)', values: { k: 4, όριο: 18 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Πρώτοι_k_Με_Κριτήριο',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], i, j, k, όριο, πλ',
      'ΑΡΧΗ',
      '  πλ ← 0',
      '  i ← 1',
      '  ΟΣΟ i <= 3 ΚΑΙ πλ < k ΕΠΑΝΑΛΑΒΕ',
      '    j ← 1',
      '    ΟΣΟ j <= 4 ΚΑΙ πλ < k ΕΠΑΝΑΛΑΒΕ',
      '      ΑΝ Α[i, j] > όριο ΤΟΤΕ',
      '        πλ ← πλ + 1',
      '        ΓΡΑΨΕ \'Βρέθηκε:\', Α[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '      j ← j + 1',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    i ← i + 1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Κριτήριο > όριο', out: 'Έως k τιμές' },
    buildSteps(values) {
      const k = Math.max(1, Math.min(4, Math.trunc(values.k ?? 2)));
      const lim = Math.trunc(values.όριο ?? 14);
      const mat = [
        [11, 16, 13, 19],
        [15, 9, 20, 12],
        [17, 14, 18, 10],
      ];
      const foundSet = new Set<string>();
      const scannedSet = new Set<string>();
      const outs: string[] = [];
      let pl = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { k, όριο: lim, πλ: 0, i: 1, j: '?' },
          outputs: [],
          explanation: `Αναζητούμε τα πρώτα k=${k} στοιχεία με Α[i, j] > ${lim}. Οι δύο βρόχοι ΟΣΟ σταματούν αμέσως μόλις πλ = ${k}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            statusText: `Αναζήτηση πρώτων ${k} στοιχείων > ${lim}`,
          }),
        },
      ];

      let i = 1;
      while (i <= 3 && pl < k) {
        let j = 1;
        while (j <= 4 && pl < k) {
          const val = mat[i - 1][j - 1];
          const hit = val > lim;
          scannedSet.add(`${i}-${j}`);
          if (hit) {
            pl++;
            foundSet.add(`${i}-${j}`);
            outs.push(`Βρέθηκε: ${val} (θέση [${i},${j}])`);
          }
          steps.push({
            lineIndex: hit ? 11 : 9,
            stateKind: hit ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i, j, 'Α[i,j]': val, πλ: pl, k },
            outputs: [...outs],
            explanation: hit
              ? `Α[${i}, ${j}] = ${val} > ${lim} → Επιτυχία #${pl}/${k}!${pl === k ? ' Συμπληρώθηκαν k στοιχεία — πρόωρη έξοδος!' : ''}`
              : `Α[${i}, ${j}] = ${val} <= ${lim} → Δεν πληροί το κριτήριο.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: i,
              activeCol: j,
              statusFn: (rr, cc) => {
                if (rr === i && cc === j) return hit ? 'found' : 'active';
                if (foundSet.has(`${rr}-${cc}`)) return 'sorted';
                if (scannedSet.has(`${rr}-${cc}`)) return 'discarded';
                return 'default';
              },
              statusText: hit
                ? `Βρέθηκε #${pl}/${k}: Α[${i},${j}] = ${val}`
                : `Έλεγχος Α[${i},${j}] = ${val} (<= ${lim})`,
              stats: [{ label: 'Βρέθηκαν', value: `${pl}/${k}` }],
            }),
          });
          j++;
        }
        i++;
      }

      steps.push({
        lineIndex: 17,
        stateKind: pl === k ? 'true' : 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { πλ: pl, k, Ελέγχθηκαν: scannedSet.size },
        outputs: [...outs],
        explanation:
          pl === k
            ? `Εξοικονομήθηκαν ${12 - scannedSet.size} περιττοί έλεγχοι χάρη στη συνθήκη πλ < k και στους δύο βρόχους ΟΣΟ!`
            : `Σαρώθηκε όλος ο πίνακας· βρέθηκαν συνολικά ${pl} από τα ${k} ζητούμενα στοιχεία.`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          statusFn: (rr, cc) => (foundSet.has(`${rr}-${cc}`) ? 'found' : 'discarded'),
          statusText: `Τέλος: Βρέθηκαν ${pl}/${k} (ελέγχθηκαν ${scannedSet.size}/12 κελιά)`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-trav-match-standings',
    title: 'Πίνακας αγώνων & βαθμολογία ομάδων',
    summary: 'Κλασικό θέμα πρωταθλήματος: σάρωση πίνακα γκολ Γ[3, 3] (με i <> j) και υπολογισμός βαθμών Β[3] (Νίκη=3, Ισοπαλία=1).',
    inputsSpec: [{ name: 'γκολ12', min: 0, max: 4, step: 1 }],
    presets: [
      { label: 'Ομ1-Ομ2: 2-1 (Νίκη)', values: { γκολ12: 2 } },
      { label: 'Ομ1-Ομ2: 1-1 (Ισοπαλία)', values: { γκολ12: 1 } },
      { label: 'Ομ1-Ομ2: 0-1 (Ήττα)', values: { γκολ12: 0 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Βαθμολογία_Πρωταθλήματος',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Γ[3, 3], Β[3], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    Β[i] ← 0',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 2',
      '    ΓΙΑ j ΑΠΟ i + 1 ΜΕΧΡΙ 3',
      '      ΑΝ Γ[i, j] > Γ[j, i] ΤΟΤΕ',
      '        Β[i] ← Β[i] + 3',
      '      ΑΛΛΙΩΣ_ΑΝ Γ[i, j] < Γ[j, i] ΤΟΤΕ',
      '        Β[j] ← Β[j] + 3',
      '      ΑΛΛΙΩΣ',
      '        Β[i] ← Β[i] + 1',
      '        Β[j] ← Β[j] + 1',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Γκολ Γ[i,j] vs Γ[j,i]', out: 'Βαθμοί Β[3]' },
    buildSteps(values) {
      const g12 = Math.max(0, Math.min(4, Math.trunc(values.γκολ12 ?? 2)));
      const goals = [
        [0, g12, 1],
        [1, 0, 2],
        [1, 0, 0],
      ];
      const pts = [0, 0, 0];
      const labels = ['Ομ.Α', 'Ομ.Β', 'Ομ.Γ'];
      const played = new Set<string>();
      const outs: string[] = [];

      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { 'Β[1]': 0, 'Β[2]': 0, 'Β[3]': 0 },
          outputs: [],
          explanation: 'Το κελί Γ[i, j] δείχνει τα γκολ της ομάδας i απέναντι στην j. Εξετάζουμε κάθε αγώνα μία φορά (j ΑΠΟ i + 1 ΜΕΧΡΙ 3).',
          matrixState: buildMatrixState({
            arrayName: 'Γ',
            values: goals,
            rowLabels: labels,
            colLabels: labels,
            rowSummaries: [...pts],
            rowSummaryLabel: 'Βαθμ.',
            highlightPattern: 'upper-tri',
            statusFn: (r, c) => (r === c ? 'discarded' : 'default'),
            statusText: 'Μηδενισμός βαθμολογίας Β[1..3] ← 0',
          }),
        },
      ];

      for (let i = 1; i <= 2; i++) {
        for (let j = i + 1; j <= 3; j++) {
          const gi = goals[i - 1][j - 1];
          const gj = goals[j - 1][i - 1];
          let lineIdx = 14;
          let msg = '';
          if (gi > gj) {
            pts[i - 1] += 3;
            lineIdx = 10;
            msg = `${labels[i - 1]} - ${labels[j - 1]} (${gi}-${gj}): Νίκη ${labels[i - 1]} (+3 β.)`;
          } else if (gi < gj) {
            pts[j - 1] += 3;
            lineIdx = 12;
            msg = `${labels[i - 1]} - ${labels[j - 1]} (${gi}-${gj}): Νίκη ${labels[j - 1]} (+3 β.)`;
          } else {
            pts[i - 1] += 1;
            pts[j - 1] += 1;
            lineIdx = 14;
            msg = `${labels[i - 1]} - ${labels[j - 1]} (${gi}-${gj}): Ισοπαλία (+1 β. σε κάθε ομάδα)`;
          }
          played.add(`${i}-${j}`);
          played.add(`${j}-${i}`);
          outs.push(msg);

          steps.push({
            lineIndex: lineIdx,
            stateKind: gi === gj ? 'neutral' : 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: {
              i,
              j,
              Σκορ: `${gi}-${gj}`,
              'Β[1]': pts[0],
              'Β[2]': pts[1],
              'Β[3]': pts[2],
            },
            outputs: [...outs],
            explanation: msg,
            matrixState: {
              ...buildMatrixState({
                arrayName: 'Γ',
                values: goals,
                rowLabels: labels,
                colLabels: labels,
                rowSummaries: [...pts],
                rowSummaryLabel: 'Βαθμ.',
                activeRow: i,
                activeCol: j,
                statusFn: (r, c) => {
                  if ((r === i && c === j) || (r === j && c === i)) return 'compare';
                  if (played.has(`${r}-${c}`)) return 'found';
                  if (r === c) return 'discarded';
                  return 'default';
                },
                statusText: msg,
              }),
              compareCells: [
                [i, j],
                [j, i],
              ],
            },
          });
        }
      }

      steps.push({
        lineIndex: 19,
        stateKind: 'true',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { 'Β[1]': pts[0], 'Β[2]': pts[1], 'Β[3]': pts[2] },
        outputs: [...outs],
        explanation: `Τελική βαθμολογία: ${labels[0]}=${pts[0]}, ${labels[1]}=${pts[1]}, ${labels[2]}=${pts[2]}.`,
        matrixState: buildMatrixState({
          arrayName: 'Γ',
          values: goals,
          rowLabels: labels,
          colLabels: labels,
          rowSummaries: [...pts],
          rowSummaryLabel: 'Βαθμ.',
          statusFn: (r, c) => (r === c ? 'discarded' : 'sorted'),
          statusText: `Τελική βαθμολογία: [${pts.join(', ')}]`,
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
        cells: ['Μετατροπή 2D -> 1D (γραμμή-γραμμή)', 'θέση ← (i - 1) * Ν + j', 'Β[(i - 1) * Ν + j] ← Α[i, j] (Α[Μ, Ν] -> Β[Μ*Ν])'],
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
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    ΑΝ i = j ΤΟΤΕ\n      ΓΡΑΨΕ Α[i, j]\n    ΤΕΛΟΣ_ΑΝ\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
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
        'Για αποθήκευση πίνακα Α[Μ, Ν] κατά γραμμές σε μονοδιάστατο Β[Μ*Ν], ο δείκτης στον Β είναι (i - 1) * Ν + j (ή χρήση ανεξάρτητου μετρητή κ ← κ + 1).',
      badCode: `Β[i * Ν + j] ← Α[i, j]  ! Ξεκινά από Ν+1 αντί 1`,
      goodCode: `Β[(i - 1) * Ν + j] ← Α[i, j]  ! Ακριβής θέση 1..Μ*Ν`,
    },
  ],
};
