import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { buildMatrixState, makeMatrixStep, MATRIX_DUMMY_PATH } from './matrixHelpers';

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

      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare', text = 'Προσπέλαση κατά γραμμές') =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: r,
          activeCol: c,
          statusFn: (rr, cc) => (cellSt && rr === r && cc === c ? cellSt : visited.has(`${rr}-${cc}`) ? 'found' : 'default'),
          statusText: text,
        });
      for (let r = 1; r <= 3; r++) {
        steps.push(makeMatrixStep(4, 'true', { i: r, j: '?' }, [...outputs], `Εξωτερικός βρόχος: i ← ${r}.`, snap(r, undefined, undefined, `Γραμμή i = ${r}`)));
        for (let c = 1; c <= 4; c++) {
          steps.push(makeMatrixStep(5, 'true', { i: r, j: c }, [...outputs], `Εσωτερικός βρόχος: j ← ${c}.`, snap(r, c, 'compare', `Θέση Α[${r}, ${c}]`)));
          const val = mat[r - 1][c - 1];
          visited.add(`${r}-${c}`);
          outputs.push(String(val));
          steps.push(makeMatrixStep(6, 'true', { i: r, j: c, 'Α[i,j]': val }, [...outputs], `Γραμμή i=${r}, Στήλη j=${c}: Εμφανίζεται το Α[${r}, ${c}] = ${val}.`, snap(r, c, 'active', `Επίσκεψη θέσης Α[${r}, ${c}] = ${val}`)));
          steps.push(makeMatrixStep(7, 'neutral', { i: r, j: c }, [...outputs], c < 4 ? `Τέλος βήματος j = ${c}.` : `Τέλος στηλών γραμμής ${r}.`, snap(r, c, undefined, `Ολοκλήρωση Α[${r}, ${c}]`)));
        }
        steps.push(makeMatrixStep(8, 'neutral', { i: r, j: 4 }, [...outputs], r < 3 ? `Τέλος γραμμής ${r}.` : 'Ολοκληρώθηκαν και οι 3 γραμμές.', snap(r, undefined, undefined, `Τέλος γραμμής ${r}`)));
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

      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare', text = 'Προσπέλαση κατά στήλες') =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: r,
          activeCol: c,
          statusFn: (rr, cc) => (cellSt && rr === r && cc === c ? cellSt : visited.has(`${rr}-${cc}`) ? 'found' : 'default'),
          statusText: text,
        });
      for (let c = 1; c <= 4; c++) {
        steps.push(makeMatrixStep(4, 'true', { j: c, i: '?' }, [...outs], `Εξωτερικός βρόχος: j ← ${c}.`, snap(undefined, c, undefined, `Στήλη j = ${c}`)));
        for (let r = 1; r <= 3; r++) {
          steps.push(makeMatrixStep(5, 'true', { j: c, i: r }, [...outs], `Εσωτερικός βρόχος: i ← ${r}.`, snap(r, c, 'compare', `Θέση Α[${r}, ${c}]`)));
          const val = mat[r - 1][c - 1];
          visited.add(`${r}-${c}`);
          outs.push(String(val));
          steps.push(makeMatrixStep(6, 'true', { j: c, i: r, 'Α[i,j]': val }, [...outs], `Στήλη j=${c}, Γραμμή i=${r}: ΓΡΑΨΕ Α[${r}, ${c}] → ${val}.`, snap(r, c, 'active', `Σάρωση στήλης j = ${c}: Α[${r}, ${c}] = ${val}`)));
          steps.push(makeMatrixStep(7, 'neutral', { j: c, i: r }, [...outs], r < 3 ? `Τέλος βήματος i = ${r}.` : `Τέλος γραμμών στήλης ${c}.`, snap(r, c, undefined, `Ολοκλήρωση Α[${r}, ${c}]`)));
        }
        steps.push(makeMatrixStep(8, 'neutral', { j: c, i: 3 }, [...outs], c < 4 ? `Τέλος στήλης ${c}.` : 'Ολοκληρώθηκαν και οι 4 στήλες.', snap(undefined, c, undefined, `Τέλος στήλης ${c}`)));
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
      const snap = (i: number, cellSt: 'active' | 'compare' | 'found', text: string) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: i,
          activeCol: i,
          highlightPattern: 'main-diag',
          statusFn: (r, c) =>
            r === i && c === i ? cellSt : r === c && r < i ? 'found' : r !== c ? 'discarded' : 'default',
          statusText: text,
        });
      for (let i = 1; i <= 4; i++) {
        steps.push(makeMatrixStep(4, 'true', { i }, [...outs], `Βρόχος διαγωνίου: i ← ${i}.`, snap(i, 'compare', `Επιλογή Α[${i}, ${i}]`)));
        const val = mat[i - 1][i - 1];
        outs.push(String(val));
        steps.push(makeMatrixStep(5, 'true', { i, 'Α[i,i]': val }, [...outs], `i = ${i}: Προσπέλαση του διαγώνιου στοιχείου Α[${i}, ${i}] = ${val}.`, snap(i, 'active', `Κύρια διαγώνιος i=${i}: Α[${i}, ${i}] = ${val}`)));
        steps.push(makeMatrixStep(6, 'neutral', { i }, [...outs], i < 4 ? `Τέλος βήματος i = ${i}.` : 'Ολοκληρώθηκαν τα 4 στοιχεία της κύριας διαγωνίου.', snap(i, 'found', `Ολοκλήρωση Α[${i}, ${i}]`)));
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
      const snap = (i: number, j?: number, cellSt?: 'active' | 'compare' | 'found', text = 'Δευτερεύουσα διαγώνιος') =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: i,
          activeCol: j,
          highlightPattern: 'sec-diag',
          statusFn: (r, c) =>
            j && cellSt && r === i && c === j ? cellSt : r + c === 5 && r < i ? 'found' : r + c !== 5 ? 'discarded' : 'default',
          statusText: text,
        });
      for (let i = 1; i <= 4; i++) {
        steps.push(makeMatrixStep(4, 'true', { i, j: '?' }, [...outs], `Βρόχος: i ← ${i}.`, snap(i, undefined, undefined, `Γραμμή i = ${i}`)));
        const j = 4 - i + 1;
        steps.push(makeMatrixStep(5, 'neutral', { i, j }, [...outs], `Υπολογισμός στήλης: j ← 4 - ${i} + 1 = ${j}.`, snap(i, j, 'compare', `j = 4 - ${i} + 1 = ${j}`)));
        const val = mat[i - 1][j - 1];
        outs.push(String(val));
        steps.push(makeMatrixStep(6, 'true', { i, j, 'Α[i,j]': val }, [...outs], `i = ${i}, j = ${j}: Εμφανίζεται το Α[${i}, ${j}] = ${val}.`, snap(i, j, 'active', `Δευτερεύουσα διαγώνιος: Α[${i}, ${j}] = ${val}`)));
        steps.push(makeMatrixStep(7, 'neutral', { i, j }, [...outs], i < 4 ? `Τέλος βήματος i = ${i}.` : 'Ολοκληρώθηκε η δευτερεύουσα διαγώνιος.', snap(i, j, 'found', `Ολοκλήρωση Α[${i}, ${j}]`)));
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
      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare', text = 'Άνω τρίγωνο (j > i)') =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: r,
          activeCol: c,
          highlightPattern: 'upper-tri',
          statusFn: (rr, cc) =>
            cellSt && rr === r && cc === c ? cellSt : visited.has(`${rr}-${cc}`) ? 'found' : cc > rr ? 'default' : 'discarded',
          statusText: text,
        });
      for (let r = 1; r <= 3; r++) {
        steps.push(makeMatrixStep(4, 'true', { i: r, j: '?' }, [...outs], `Εξωτερικός βρόχος: i ← ${r} (έως 3).`, snap(r, undefined, undefined, `Γραμμή i = ${r}`)));
        for (let c = r + 1; c <= 4; c++) {
          steps.push(makeMatrixStep(5, 'true', { i: r, j: c }, [...outs], `Εσωτερικός βρόχος: j ← ${c} (από i+1=${r + 1} έως 4).`, snap(r, c, 'compare', `Θέση Α[${r}, ${c}]`)));
          const val = mat[r - 1][c - 1];
          visited.add(`${r}-${c}`);
          outs.push(String(val));
          steps.push(makeMatrixStep(6, 'true', { i: r, j: c, 'Α[i,j]': val }, [...outs], `j=${c} > i=${r}: Στοιχείο Α[${r}, ${c}] = ${val}.`, snap(r, c, 'active', `Άνω τρίγωνο: Α[${r}, ${c}] = ${val}`)));
          steps.push(makeMatrixStep(7, 'neutral', { i: r, j: c }, [...outs], c < 4 ? `Τέλος βήματος j = ${c}.` : `Τέλος στηλών άνω τριγώνου για i = ${r}.`, snap(r, c, undefined, `Ολοκλήρωση Α[${r}, ${c}]`)));
        }
        steps.push(makeMatrixStep(8, 'neutral', { i: r, j: 4 }, [...outs], r < 3 ? `Τέλος γραμμής i = ${r}.` : 'Ολοκληρώθηκαν οι γραμμές 1..3.', snap(r, undefined, undefined, `Τέλος γραμμής ${r}`)));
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
      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare', text = 'Κάτω τρίγωνο (i > j)') =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: r,
          activeCol: c,
          highlightPattern: 'lower-tri',
          statusFn: (rr, cc) =>
            cellSt && rr === r && cc === c ? cellSt : visited.has(`${rr}-${cc}`) ? 'found' : rr > cc ? 'default' : 'discarded',
          statusText: text,
        });
      for (let r = 2; r <= 4; r++) {
        steps.push(makeMatrixStep(4, 'true', { i: r, j: '?' }, [...outs], `Εξωτερικός βρόχος: i ← ${r} (από 2 έως 4).`, snap(r, undefined, undefined, `Γραμμή i = ${r}`)));
        for (let c = 1; c <= r - 1; c++) {
          steps.push(makeMatrixStep(5, 'true', { i: r, j: c }, [...outs], `Εσωτερικός βρόχος: j ← ${c} (έως i-1=${r - 1}).`, snap(r, c, 'compare', `Θέση Α[${r}, ${c}]`)));
          const val = mat[r - 1][c - 1];
          visited.add(`${r}-${c}`);
          outs.push(String(val));
          steps.push(makeMatrixStep(6, 'true', { i: r, j: c, 'Α[i,j]': val }, [...outs], `i=${r} > j=${c}: Εμφανίζεται το Α[${r}, ${c}] = ${val}.`, snap(r, c, 'active', `Κάτω τρίγωνο: Α[${r}, ${c}] = ${val}`)));
          steps.push(makeMatrixStep(7, 'neutral', { i: r, j: c }, [...outs], c < r - 1 ? `Τέλος βήματος j = ${c}.` : `Τέλος στηλών κάτω τριγώνου για i = ${r}.`, snap(r, c, undefined, `Ολοκλήρωση Α[${r}, ${c}]`)));
        }
        steps.push(makeMatrixStep(8, 'neutral', { i: r, j: r - 1 }, [...outs], r < 4 ? `Τέλος γραμμής i = ${r}.` : 'Ολοκληρώθηκαν οι γραμμές 2..4.', snap(r, undefined, undefined, `Τέλος γραμμής ${r}`)));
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
      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare' | 'found', text = `Αναζήτηση τιμών >= ${limit}`) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: r,
          activeCol: c,
          statusFn: (rr, cc) => {
            if (cellSt && rr === r && cc === c) return cellSt;
            if (matched.has(`${rr}-${cc}`)) return 'found';
            if (rejected.has(`${rr}-${cc}`)) return 'discarded';
            return 'default';
          },
          statusText: text,
        });
      const steps: SimStep[] = [
        makeMatrixStep(3, 'neutral', { όριο: '?', πλ: '?' }, [], 'ΑΡΧΗ: Εκκίνηση επιλεκτικής προσπέλασης του πίνακα Α[3, 4].', snap(undefined, undefined, undefined, 'Έναρξη προγράμματος'), 'node-start'),
        makeMatrixStep(4, 'neutral', { όριο: limit, πλ: '?' }, [], `ΔΙΑΒΑΣΕ όριο: Δόθηκε όριο = ${limit}.`, snap(undefined, undefined, undefined, `Όριο αναζήτησης: >= ${limit}`), 'node-input'),
        makeMatrixStep(5, 'neutral', { όριο: limit, πλ: 0 }, [], 'Αρχικοποίηση μετρητή πλ ← 0.', snap(undefined, undefined, undefined, `Αναζήτηση τιμών >= ${limit} (πλ = 0)`), 'node-prep'),
      ];

      for (let r = 1; r <= 3; r++) {
        steps.push(makeMatrixStep(6, 'true', { όριο: limit, i: r, j: '?', πλ: count }, [...outs], `Εξωτερικός βρόχος: i ← ${r}.`, snap(r, undefined, undefined, `Γραμμή i = ${r}`)));
        for (let c = 1; c <= 4; c++) {
          steps.push(makeMatrixStep(7, 'true', { όριο: limit, i: r, j: c, πλ: count }, [...outs], `Εσωτερικός βρόχος: j ← ${c}.`, snap(r, c, 'active', `Επιλογή Α[${r}, ${c}]`)));
          const val = mat[r - 1][c - 1];
          const ok = val >= limit;
          steps.push(
            makeMatrixStep(
              8,
              ok ? 'true' : 'false',
              { όριο: limit, i: r, j: c, 'Α[i,j]': val, πλ: count },
              [...outs],
              ok ? `ΑΝ Α[${r}, ${c}] (${val}) >= ${limit} → ΑΛΗΘΗΣ!` : `ΑΝ Α[${r}, ${c}] (${val}) >= ${limit} → ΨΕΥΔΗΣ (παραλείπεται).`,
              snap(r, c, ok ? 'found' : 'compare', ok ? `Α[${r},${c}]=${val} >= ${limit}` : `Α[${r},${c}]=${val} < ${limit}`)
            )
          );
          if (ok) {
            count++;
            matched.add(`${r}-${c}`);
            steps.push(makeMatrixStep(9, 'true', { όριο: limit, i: r, j: c, 'Α[i,j]': val, πλ: count }, [...outs], `Αύξηση μετρητή: πλ ← ${count}.`, snap(r, c, 'found', `Βρέθηκε Α[${r},${c}]=${val} (πλ=${count})`)));
            outs.push(`${r} ${c} ${val}`);
            steps.push(makeMatrixStep(10, 'true', { όριο: limit, i: r, j: c, 'Α[i,j]': val, πλ: count }, [...outs], `ΓΡΑΨΕ ${r}, ${c}, ${val}.`, snap(r, c, 'found', `Εκτύπωση (${r}, ${c}, ${val})`)));
          } else {
            rejected.add(`${r}-${c}`);
          }
          steps.push(makeMatrixStep(12, 'neutral', { όριο: limit, i: r, j: c, πλ: count }, [...outs], c < 4 ? `Τέλος βήματος j = ${c}.` : `Τέλος στηλών γραμμής ${r}.`, snap(r, c, undefined, `Ολοκλήρωση Α[${r}, ${c}]`)));
        }
        steps.push(makeMatrixStep(13, 'neutral', { όριο: limit, i: r, j: 4, πλ: count }, [...outs], r < 3 ? `Τέλος γραμμής ${r}.` : 'Ολοκληρώθηκαν και οι 3 γραμμές.', snap(r, undefined, undefined, `Τέλος γραμμής ${r}`)));
      }
      outs.push(String(count));
      steps.push(
        makeMatrixStep(
          14,
          'true',
          { όριο: limit, πλ: count },
          [...outs],
          `ΓΡΑΨΕ πλ: Βρέθηκαν συνολικά ${count} στοιχεία >= ${limit}.`,
          buildMatrixState({
            arrayName: 'Α',
            values: mat,
            statusFn: (r, c) => (matched.has(`${r}-${c}`) ? 'sorted' : 'discarded'),
            statusText: `Τέλος φιλτραρίσματος: ${count} στοιχεία >= ${limit}`,
          }),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          15,
          'neutral',
          { όριο: limit, πλ: count },
          [...outs],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Η επιλεκτική προσπέλαση ολοκληρώθηκε.',
          buildMatrixState({
            arrayName: 'Α',
            values: mat,
            statusFn: (r, c) => (matched.has(`${r}-${c}`) ? 'sorted' : 'discarded'),
            statusText: `Ολοκλήρωση: ${count} στοιχεία >= ${limit}`,
          }),
          'node-end'
        )
      );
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
      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare', text = 'Αντίστροφη προσπέλαση') =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: r,
          activeCol: c,
          statusFn: (rr, cc) => (cellSt && rr === r && cc === c ? cellSt : visited.has(`${rr}-${cc}`) ? 'found' : 'default'),
          statusText: text,
        });
      for (let r = 3; r >= 1; r--) {
        steps.push(makeMatrixStep(4, 'true', { i: r, j: '?' }, [...outs], `Εξωτερικός βρόχος (ΜΕ_ΒΗΜΑ -1): i ← ${r}.`, snap(r, undefined, undefined, `Γραμμή i = ${r}`)));
        for (let c = 1; c <= 3; c++) {
          steps.push(makeMatrixStep(5, 'true', { i: r, j: c }, [...outs], `Εσωτερικός βρόχος: j ← ${c}.`, snap(r, c, 'compare', `Θέση Α[${r}, ${c}]`)));
          const val = mat[r - 1][c - 1];
          visited.add(`${r}-${c}`);
          outs.push(String(val));
          steps.push(makeMatrixStep(6, 'true', { i: r, j: c, 'Α[i,j]': val }, [...outs], `Γραμμή i=${r}, στήλη j=${c} → ${val}.`, snap(r, c, 'active', `Σάρωση i = ${r}, j = ${c}: ${val}`)));
          steps.push(makeMatrixStep(7, 'neutral', { i: r, j: c }, [...outs], c < 3 ? `Τέλος βήματος j = ${c}.` : `Τέλος στηλών γραμμής ${r}.`, snap(r, c, undefined, `Ολοκλήρωση Α[${r}, ${c}]`)));
        }
        steps.push(makeMatrixStep(8, 'neutral', { i: r, j: 3 }, [...outs], r > 1 ? `Τέλος γραμμής ${r}. Επόμενο i = ${r - 1}.` : 'Ολοκληρώθηκαν οι γραμμές από 3 έως 1.', snap(r, undefined, undefined, `Τέλος γραμμής ${r}`)));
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

      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare' | 'found', text = `Αναζήτηση πρώτων ${k} στοιχείων > ${lim}`) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: r,
          activeCol: c,
          statusFn: (rr, cc) => {
            if (cellSt && rr === r && cc === c) return cellSt;
            if (foundSet.has(`${rr}-${cc}`)) return 'sorted';
            if (scannedSet.has(`${rr}-${cc}`)) return 'discarded';
            return 'default';
          },
          statusText: text,
          stats: [{ label: 'Βρέθηκαν', value: `${pl}/${k}` }],
        });

      const steps: SimStep[] = [
        makeMatrixStep(3, 'neutral', { k, όριο: lim, πλ: '?', i: '?', j: '?' }, [], `ΑΡΧΗ: Αναζητούμε τα πρώτα k=${k} στοιχεία με Α[i, j] > ${lim}.`, snap(undefined, undefined, undefined, `Έναρξη αναζήτησης (${k} στοιχεία > ${lim})`), 'node-start'),
        makeMatrixStep(4, 'neutral', { k, όριο: lim, πλ: 0, i: '?', j: '?' }, [], 'Αρχικοποίηση μετρητή πλ ← 0.', snap(undefined, undefined, undefined, 'πλ ← 0')),
        makeMatrixStep(5, 'neutral', { k, όριο: lim, πλ: 0, i: 1, j: '?' }, [], 'Αρχικοποίηση δείκτη γραμμής i ← 1.', snap(1, undefined, undefined, 'i ← 1')),
      ];

      let i = 1;
      while (i <= 3 && pl < k) {
        steps.push(makeMatrixStep(6, 'true', { i, πλ: pl, k }, [...outs], `Εξωτερικό ΟΣΟ: i (${i}) <= 3 ΚΑΙ πλ (${pl}) < ${k} → ΑΛΗΘΗΣ.`, snap(i, undefined, undefined, `Είσοδος στη γραμμή i = ${i}`)));
        let j = 1;
        steps.push(makeMatrixStep(7, 'neutral', { i, j: 1, πλ: pl, k }, [...outs], `Γραμμή ${i}: Αρχικοποίηση δείκτη στήλης j ← 1.`, snap(i, 1, undefined, `Γραμμή ${i}: j ← 1`)));
        while (j <= 4 && pl < k) {
          steps.push(makeMatrixStep(8, 'true', { i, j, πλ: pl, k }, [...outs], `Εσωτερικό ΟΣΟ: j (${j}) <= 4 ΚΑΙ πλ (${pl}) < ${k} → ΑΛΗΘΗΣ.`, snap(i, j, 'compare', `Έλεγχος Α[${i}, ${j}]`)));
          const val = mat[i - 1][j - 1];
          const hit = val > lim;
          scannedSet.add(`${i}-${j}`);
          steps.push(
            makeMatrixStep(
              9,
              hit ? 'true' : 'false',
              { i, j, 'Α[i,j]': val, πλ: pl, k },
              [...outs],
              hit ? `ΑΝ Α[${i}, ${j}] (${val}) > ${lim} → ΑΛΗΘΗΣ!` : `ΑΝ Α[${i}, ${j}] (${val}) > ${lim} → ΨΕΥΔΗΣ.`,
              snap(i, j, hit ? 'found' : 'active', hit ? `Α[${i},${j}] = ${val} > ${lim}` : `Έλεγχος Α[${i},${j}] = ${val} (<= ${lim})`)
            )
          );
          if (hit) {
            pl++;
            foundSet.add(`${i}-${j}`);
            steps.push(makeMatrixStep(10, 'true', { i, j, 'Α[i,j]': val, πλ: pl, k }, [...outs], `Αύξηση μετρητή: πλ ← ${pl}/${k}.`, snap(i, j, 'found', `Επιτυχία #${pl}/${k}`)));
            outs.push(`Βρέθηκε: ${val} (θέση [${i},${j}])`);
            steps.push(makeMatrixStep(11, 'true', { i, j, 'Α[i,j]': val, πλ: pl, k }, [...outs], `ΓΡΑΨΕ 'Βρέθηκε:', ${val}.${pl === k ? ' Συμπληρώθηκαν k στοιχεία — πρόωρη έξοδος!' : ''}`, snap(i, j, 'found', `Βρέθηκε #${pl}/${k}: Α[${i},${j}] = ${val}`)));
          }
          j++;
          steps.push(makeMatrixStep(13, 'neutral', { i, j, πλ: pl, k }, [...outs], `Αύξηση στήλης: j ← ${j}.`, snap(i, j <= 4 ? j : 4, undefined, `j ← ${j}`)));
          steps.push(makeMatrixStep(14, 'neutral', { i, j, πλ: pl, k }, [...outs], 'Τέλος επανάληψης εσωτερικού ΟΣΟ.', snap(i, j <= 4 ? j : 4, undefined, `Επανέλεγχος εσωτερικού ΟΣΟ`)));
        }
        steps.push(makeMatrixStep(8, 'false', { i, j, πλ: pl, k }, [...outs], pl >= k ? `Εσωτερικό ΟΣΟ: πλ (${pl}) = k (${k}) → ΨΕΥΔΗΣ (πρόωρη έξοδος!).` : `Εσωτερικό ΟΣΟ: j (${j}) > 4 → ΨΕΥΔΗΣ (τέλος γραμμής ${i}).`, snap(i, undefined, undefined, pl >= k ? 'Πρόωρη έξοδος από εσωτερικό ΟΣΟ' : `Τέλος γραμμής ${i}`)));
        i++;
        steps.push(makeMatrixStep(15, 'neutral', { i, πλ: pl, k }, [...outs], `Αύξηση γραμμής: i ← ${i}.`, snap(i <= 3 ? i : 3, undefined, undefined, `i ← ${i}`)));
        steps.push(makeMatrixStep(16, 'neutral', { i, πλ: pl, k }, [...outs], 'Τέλος επανάληψης εξωτερικού ΟΣΟ.', snap(i <= 3 ? i : 3, undefined, undefined, 'Επανέλεγχος εξωτερικού ΟΣΟ')));
      }
      steps.push(makeMatrixStep(6, 'false', { i, πλ: pl, k }, [...outs], pl >= k ? `Εξωτερικό ΟΣΟ: πλ (${pl}) = k (${k}) → ΨΕΥΔΗΣ (πρόωρος τερματισμός!).` : `Εξωτερικό ΟΣΟ: i (${i}) > 3 → ΨΕΥΔΗΣ (σαρώθηκαν όλες οι γραμμές).`, snap(undefined, undefined, undefined, pl >= k ? 'Πρόωρος τερματισμός εξωτερικού ΟΣΟ' : 'Τέλος σάρωσης')));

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

      const initPts: Array<string | number> = ['?', '?', '?'];
      const snapInit = (r?: number, text = 'Μηδενισμός βαθμολογίας Β[1..3]') =>
        buildMatrixState({
          arrayName: 'Γ',
          values: goals,
          rowLabels: labels,
          colLabels: labels,
          activeRow: r,
          rowSummaries: [...initPts],
          rowSummaryLabel: 'Βαθμ.',
          highlightPattern: 'upper-tri',
          statusFn: (rr, cc) => (rr === cc ? 'discarded' : 'default'),
          statusText: text,
        });
      const steps: SimStep[] = [
        makeMatrixStep(3, 'neutral', { 'Β[1]': '?', 'Β[2]': '?', 'Β[3]': '?' }, [], 'ΑΡΧΗ: Το κελί Γ[i, j] δείχνει τα γκολ της ομάδας i απέναντι στην j. Πρώτα μηδενίζουμε τη βαθμολογία Β[3].', snapInit(undefined, 'Έναρξη υπολογισμού βαθμολογίας'), 'node-start'),
      ];
      for (let r = 1; r <= 3; r++) {
        steps.push(makeMatrixStep(4, 'true', { i: r, 'Β[1]': initPts[0], 'Β[2]': initPts[1], 'Β[3]': initPts[2] }, [], `Βρόχος μηδενισμού: i ← ${r}.`, snapInit(r, `Ομάδα ${labels[r - 1]}`)));
        initPts[r - 1] = 0;
        steps.push(makeMatrixStep(5, 'neutral', { i: r, [`Β[${r}]`]: 0 }, [], `Μηδενισμός βαθμών: Β[${r}] ← 0 (${labels[r - 1]}).`, snapInit(r, `Β[${r}] ← 0`)));
        steps.push(makeMatrixStep(6, 'neutral', { i: r }, [], r < 3 ? `Επόμενη ομάδα i = ${r + 1}.` : 'Μηδενίστηκαν και οι 3 ομάδες.', snapInit(r, 'Ολοκλήρωση μηδενισμού')));
      }

      const snapMatch = (i?: number, j?: number, comparePair = false, text = 'Έλεγχος αγώνων') => ({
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
            if (comparePair && i && j && ((r === i && c === j) || (r === j && c === i))) return 'compare';
            if (played.has(`${r}-${c}`)) return 'found';
            if (r === c) return 'discarded';
            return 'default';
          },
          statusText: text,
        }),
        ...(comparePair && i && j ? { compareCells: [[i, j] as [number, number], [j, i] as [number, number]] } : {}),
      });

      for (let i = 1; i <= 2; i++) {
        steps.push(makeMatrixStep(7, 'true', { i, 'Β[1]': pts[0], 'Β[2]': pts[1], 'Β[3]': pts[2] }, [...outs], `Εξωτερικός βρόχος αγώνων: i ← ${i} (${labels[i - 1]}).`, snapMatch(i, undefined, false, `Ομάδα i = ${labels[i - 1]}`)));
        for (let j = i + 1; j <= 3; j++) {
          steps.push(makeMatrixStep(8, 'true', { i, j, 'Β[1]': pts[0], 'Β[2]': pts[1], 'Β[3]': pts[2] }, [...outs], `Εσωτερικός βρόχος: j ← ${j} (αγώνας ${labels[i - 1]} - ${labels[j - 1]}).`, snapMatch(i, j, true, `Αγώνας ${labels[i - 1]} - ${labels[j - 1]}`)));
          const gi = goals[i - 1][j - 1];
          const gj = goals[j - 1][i - 1];
          const winI = gi > gj;
          steps.push(makeMatrixStep(9, winI ? 'true' : 'false', { i, j, Σκορ: `${gi}-${gj}`, 'Β[1]': pts[0], 'Β[2]': pts[1], 'Β[3]': pts[2] }, [...outs], winI ? `ΑΝ Γ[${i},${j}] (${gi}) > Γ[${j},${i}] (${gj}) → ΑΛΗΘΗΣ! Νίκη ${labels[i - 1]}.` : `ΑΝ Γ[${i},${j}] (${gi}) > Γ[${j},${i}] (${gj}) → ΨΕΥΔΗΣ.`, snapMatch(i, j, true, `Σύγκριση σκορ ${gi}-${gj}`)));
          if (winI) {
            pts[i - 1] += 3;
            const msg = `${labels[i - 1]} - ${labels[j - 1]} (${gi}-${gj}): Νίκη ${labels[i - 1]} (+3 β.)`;
            outs.push(msg);
            played.add(`${i}-${j}`);
            played.add(`${j}-${i}`);
            steps.push(makeMatrixStep(10, 'true', { i, j, Σκορ: `${gi}-${gj}`, 'Β[1]': pts[0], 'Β[2]': pts[1], 'Β[3]': pts[2] }, [...outs], msg, snapMatch(i, j, true, msg)));
          } else {
            const winJ = gi < gj;
            steps.push(makeMatrixStep(11, winJ ? 'true' : 'false', { i, j, Σκορ: `${gi}-${gj}`, 'Β[1]': pts[0], 'Β[2]': pts[1], 'Β[3]': pts[2] }, [...outs], winJ ? `ΑΛΛΙΩΣ_ΑΝ Γ[${i},${j}] (${gi}) < Γ[${j},${i}] (${gj}) → ΑΛΗΘΗΣ! Νίκη ${labels[j - 1]}.` : `ΑΛΛΙΩΣ_ΑΝ Γ[${i},${j}] (${gi}) < Γ[${j},${i}] (${gj}) → ΨΕΥΔΗΣ (Ισοπαλία!).`, snapMatch(i, j, true, `Έλεγχος νίκης ${labels[j - 1]}`)));
            if (winJ) {
              pts[j - 1] += 3;
              const msg = `${labels[i - 1]} - ${labels[j - 1]} (${gi}-${gj}): Νίκη ${labels[j - 1]} (+3 β.)`;
              outs.push(msg);
              played.add(`${i}-${j}`);
              played.add(`${j}-${i}`);
              steps.push(makeMatrixStep(12, 'true', { i, j, Σκορ: `${gi}-${gj}`, 'Β[1]': pts[0], 'Β[2]': pts[1], 'Β[3]': pts[2] }, [...outs], msg, snapMatch(i, j, true, msg)));
            } else {
              pts[i - 1] += 1;
              steps.push(makeMatrixStep(14, 'neutral', { i, j, Σκορ: `${gi}-${gj}`, 'Β[1]': pts[0], 'Β[2]': pts[1], 'Β[3]': pts[2] }, [...outs], `Ισοπαλία (${gi}-${gj}): +1 βαθμός στην ${labels[i - 1]} (Β[${i}] ← ${pts[i - 1]}).`, snapMatch(i, j, true, `Ισοπαλία: Β[${i}] ← ${pts[i - 1]}`)));
              pts[j - 1] += 1;
              const msg = `${labels[i - 1]} - ${labels[j - 1]} (${gi}-${gj}): Ισοπαλία (+1 β. σε κάθε ομάδα)`;
              outs.push(msg);
              played.add(`${i}-${j}`);
              played.add(`${j}-${i}`);
              steps.push(makeMatrixStep(15, 'neutral', { i, j, Σκορ: `${gi}-${gj}`, 'Β[1]': pts[0], 'Β[2]': pts[1], 'Β[3]': pts[2] }, [...outs], `Ισοπαλία (${gi}-${gj}): +1 βαθμός στην ${labels[j - 1]} (Β[${j}] ← ${pts[j - 1]}).`, snapMatch(i, j, true, msg)));
            }
          }
          steps.push(makeMatrixStep(17, 'neutral', { i, j, 'Β[1]': pts[0], 'Β[2]': pts[1], 'Β[3]': pts[2] }, [...outs], j < 3 ? `Τέλος αγώνα με j = ${j}.` : `Ολοκληρώθηκαν οι αγώνες για i = ${i}.`, snapMatch(i, j, false, `Ολοκλήρωση αγώνα`)));
        }
        steps.push(makeMatrixStep(18, 'neutral', { i, 'Β[1]': pts[0], 'Β[2]': pts[1], 'Β[3]': pts[2] }, [...outs], i < 2 ? `Τέλος βήματος i = ${i}.` : 'Ολοκληρώθηκαν όλοι οι αγώνες.', snapMatch(i, undefined, false, `Τέλος βήματος i = ${i}`)));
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
    'Ένας δισδιάστατος πίνακας Α[Μ, Ν] έχει Μ γραμμές (1..Μ) και Ν στήλες (1..Ν). Για πλήρη σάρωση χρησιμοποιούμε δύο εμφωλευμένους βρόχους ΓΙΑ: ο εξωτερικός μεταβάλλει συνήθως τη γραμμή i και ο εσωτερικός τη στήλη j (προσπέλαση κατά γραμμές). Αν αντιστρέψουμε τη σειρά των ΓΙΑ, σαρώνουμε κατά στήλες.',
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
