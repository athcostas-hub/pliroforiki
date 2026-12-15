import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { buildMatrixState, MATRIX_DUMMY_PATH } from './matrixHelpers';

const INPUT_EXAMPLES: CodeExample[] = [
  {
    id: 'mat-in-rows',
    title: 'Είσοδος κατά γραμμές',
    summary: 'Διαβάζει έναν πίνακα 3×3 γραμμή προς γραμμή από την είσοδο.',
    inputsSpec: [{ name: 'εκκίνηση', min: 1, max: 30, step: 1 }],
    presets: [
      { label: 'εκκίνηση = 1', values: { εκκίνηση: 1 } },
      { label: 'εκκίνηση = 10', values: { εκκίνηση: 10 } },
      { label: 'εκκίνηση = 5', values: { εκκίνηση: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Είσοδος_Γραμμών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΔΙΑΒΑΣΕ Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'ΔΙΑΒΑΣΕ Α[i, j]', out: 'Α[3,3]' },
    buildSteps(values) {
      const s = Math.trunc(values.εκκίνηση ?? 1);
      const grid: Array<Array<number | string>> = Array.from({ length: 3 }, () => ['?', '?', '?']);
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?' },
          outputs: [],
          explanation: 'Ο πίνακας Α[3, 3] είναι αρχικά κενός. Ξεκινά η καταχώρηση κατά γραμμές.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: grid.map((r) => [...r]),
            mode: 'input',
            statusText: 'Κενός πίνακας Α[3, 3] πριν από ΔΙΑΒΑΣΕ',
          }),
        },
      ];

      let counter = 0;
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 3; c++) {
          const val = s + counter * 2;
          counter++;
          grid[r - 1][c - 1] = val;
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ Α[${r}, ${c}]: Καταχωρείται η τιμή ${val}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: grid.map((row) => [...row]),
              activeRow: r,
              activeCol: c,
              mode: 'input',
              statusFn: (rr, cc, v) =>
                rr === r && cc === c ? 'active' : v !== '?' ? 'found' : 'default',
              statusText: `Καταχώρηση Α[${r}, ${c}] ← ${val}`,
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
        vars: { i: 3, j: 3 },
        outputs: [],
        explanation: 'Ολοκληρώθηκε η καταχώρηση και των 9 θέσεων του πίνακα Α[3, 3].',
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: grid.map((row) => [...row]),
          mode: 'input',
          statusFn: () => 'sorted',
          statusText: 'Πίνακας Α[3, 3] συμπληρώθηκε πλήρως',
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-in-cols',
    title: 'Είσοδος κατά στήλες',
    summary: 'Εξωτερικός βρόχος στις στήλες j για φόρτωση δεδομένων ανά στήλη.',
    inputsSpec: [{ name: 'εκκίνηση', min: 2, max: 30, step: 2 }],
    presets: [
      { label: 'εκκίνηση = 2', values: { εκκίνηση: 2 } },
      { label: 'εκκίνηση = 10', values: { εκκίνηση: 10 } },
      { label: 'εκκίνηση = 20', values: { εκκίνηση: 20 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Είσοδος_Στηλών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΔΙΑΒΑΣΕ Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'ΔΙΑΒΑΣΕ κατά στήλες', out: 'Α[3,3]' },
    buildSteps(values) {
      const s = Math.trunc(values.εκκίνηση ?? 2);
      const grid: Array<Array<number | string>> = Array.from({ length: 3 }, () => ['?', '?', '?']);
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { j: '?', i: '?' },
          outputs: [],
          explanation: 'Καταχώρηση ανά στήλη (1η στήλη ολόκληρη, μετά 2η, μετά 3η).',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: grid.map((r) => [...r]),
            mode: 'input',
            statusText: 'Έναρξη εισόδου κατά στήλες',
          }),
        },
      ];
      let stepCnt = 0;
      for (let c = 1; c <= 3; c++) {
        for (let r = 1; r <= 3; r++) {
          const val = s + stepCnt * 3;
          stepCnt++;
          grid[r - 1][c - 1] = val;
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { j: c, i: r, 'Α[i,j]': val },
            outputs: [],
            explanation: `Στήλη j=${c}, γραμμή i=${r}: ΔΙΑΒΑΣΕ Α[${r}, ${c}] → ${val}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: grid.map((row) => [...row]),
              activeRow: r,
              activeCol: c,
              mode: 'input',
              statusFn: (rr, cc, v) =>
                rr === r && cc === c ? 'active' : v !== '?' ? 'found' : 'default',
              statusText: `Στήλη ${c}: Α[${r}, ${c}] ← ${val}`,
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
        vars: { j: 3, i: 3 },
        outputs: [],
        explanation: 'Ολοκληρώθηκε η καταχώρηση και των 3 στηλών.',
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: grid.map((row) => [...row]),
          mode: 'input',
          statusFn: () => 'sorted',
          statusText: 'Όλες οι στήλες συμπληρώθηκαν',
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-in-identity',
    title: 'Μοναδιαίος πίνακας Ι',
    summary: 'Καταχώρηση 1 στην κύρια διαγώνιο (i = j) και 0 σε όλες τις υπόλοιπες θέσεις.',
    inputsSpec: [{ name: 'διαγώνιος', min: 1, max: 9, step: 1 }],
    presets: [
      { label: 'τιμή = 1 (Μοναδιαίος)', values: { διαγώνιος: 1 } },
      { label: 'τιμή = 5 (Βαθμωτός)', values: { διαγώνιος: 5 } },
      { label: 'τιμή = 9', values: { διαγώνιος: 9 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μοναδιαίος_Πίνακας',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Ι[3, 3], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΑΝ i = j ΤΟΤΕ',
      '        Ι[i, j] ← 1',
      '      ΑΛΛΙΩΣ',
      '        Ι[i, j] ← 0',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Συνθήκη i = j', out: 'Ι[3,3]' },
    buildSteps(values) {
      const d = Math.trunc(values.διαγώνιος ?? 1);
      const grid: Array<Array<number | string>> = Array.from({ length: 3 }, () => ['?', '?', '?']);
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?' },
          outputs: [],
          explanation: `Κατασκευή διαγώνιου πίνακα Ι[3, 3] με ${d} στην κύρια διαγώνιο και 0 αλλού.`,
          matrixState: buildMatrixState({
            arrayName: 'Ι',
            values: grid.map((r) => [...r]),
            highlightPattern: 'main-diag',
            mode: 'input',
            statusText: 'Έναρξη σχηματισμού πίνακα Ι',
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 3; c++) {
          const isDiag = r === c;
          grid[r - 1][c - 1] = isDiag ? d : 0;
          steps.push({
            lineIndex: isDiag ? 7 : 9,
            stateKind: isDiag ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Ι[i,j]': isDiag ? d : 0 },
            outputs: [],
            explanation: isDiag
              ? `i = j (= ${r}) → Ι[${r}, ${c}] ← ${d}.`
              : `i (${r}) <> j (${c}) → Ι[${r}, ${c}] ← 0.`,
            matrixState: buildMatrixState({
              arrayName: 'Ι',
              values: grid.map((row) => [...row]),
              activeRow: r,
              activeCol: c,
              highlightPattern: 'main-diag',
              mode: 'input',
              statusFn: (rr, cc, v) =>
                rr === r && cc === c ? (isDiag ? 'found' : 'active') : v !== '?' ? 'sorted' : 'default',
              statusText: isDiag ? `Κύρια διαγώνιος: Ι[${r},${c}] ← ${d}` : `Εκτός διαγωνίου: Ι[${r},${c}] ← 0`,
            }),
          });
        }
      }
      steps.push({
        lineIndex: 13,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { i: 3, j: 3 },
        outputs: [],
        explanation: 'Ο διαγώνιος πίνακας Ι[3, 3] δημιουργήθηκε επιτυχώς.',
        matrixState: buildMatrixState({
          arrayName: 'Ι',
          values: grid.map((row) => [...row]),
          highlightPattern: 'main-diag',
          mode: 'input',
          statusFn: (r, c) => (r === c ? 'found' : 'default'),
          statusText: 'Ολοκλήρωση διαγώνιου πίνακα',
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-in-formula',
    title: 'Υπολογισμός Α[i, j] ← i*10 + j',
    summary: 'Αυτόματη συμπλήρωση στοιχείων από μαθηματικό τύπο των δεικτών i και j.',
    inputsSpec: [{ name: 'συντελ', min: 10, max: 20, step: 10 }],
    presets: [
      { label: 'συντελ = 10', values: { συντελ: 10 } },
      { label: 'συντελ = 20', values: { συντελ: 20 } },
      { label: 'συντελ = 100', values: { συντελ: 100 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Τύπος_Θέσης',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      Α[i, j] ← i * 10 + j',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Τύπος i, j', out: 'Α[3,4]' },
    buildSteps(values) {
      const k = Math.trunc(values.συντελ ?? 10);
      const grid: Array<Array<number | string>> = Array.from({ length: 3 }, () => ['?', '?', '?', '?']);
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { συντελ: k, i: '?', j: '?' },
          outputs: [],
          explanation: `Καταχώρηση χωρίς ΔΙΑΒΑΣΕ: κάθε κελί παίρνει την τιμή i * ${k} + j.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: grid.map((r) => [...r]),
            mode: 'input',
            statusText: `Τύπος: Α[i, j] ← i * ${k} + j`,
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 4; c++) {
          const val = r * k + c;
          grid[r - 1][c - 1] = val;
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val },
            outputs: [],
            explanation: `Α[${r}, ${c}] ← ${r} * ${k} + ${c} = ${val}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: grid.map((row) => [...row]),
              activeRow: r,
              activeCol: c,
              mode: 'input',
              statusFn: (rr, cc, v) =>
                rr === r && cc === c ? 'active' : v !== '?' ? 'found' : 'default',
              statusText: `Α[${r}, ${c}] ← ${val}`,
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
        vars: { i: 3, j: 4 },
        outputs: [],
        explanation: 'Ο πίνακας γέμισε αυτόματα από τους δείκτες i και j.',
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: grid.map((row) => [...row]),
          mode: 'input',
          statusFn: () => 'sorted',
          statusText: 'Ολοκλήρωση καταχώρησης με τύπο',
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-in-mult-table',
    title: 'Πίνακας προπαίδειας (i * j)',
    summary: 'Δημιουργία πίνακα πολλαπλασιασμού Π[4, 4] όπου Π[i, j] ← i * j.',
    inputsSpec: [{ name: 'μετατόπ', min: 0, max: 5, step: 1 }],
    presets: [
      { label: 'κλασική (1..4)', values: { μετατόπ: 0 } },
      { label: 'με +1 (2..5)', values: { μετατόπ: 1 } },
      { label: 'με +2 (3..6)', values: { μετατόπ: 2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Προπαίδεια',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Π[4, 4], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      Π[i, j] ← i * j',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Π[i, j] ← i * j', out: 'Π[4,4]' },
    buildSteps(values) {
      const off = Math.trunc(values.μετατόπ ?? 0);
      const grid: Array<Array<number | string>> = Array.from({ length: 4 }, () => ['?', '?', '?', '?']);
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?' },
          outputs: [],
          explanation: 'Κατασκευή πίνακα πολλαπλασιασμού 4×4.',
          matrixState: buildMatrixState({
            arrayName: 'Π',
            values: grid.map((r) => [...r]),
            mode: 'input',
            statusText: 'Προετοιμασία πίνακα Π[4, 4]',
          }),
        },
      ];
      for (let r = 1; r <= 4; r++) {
        for (let c = 1; c <= 4; c++) {
          const val = (r + off) * (c + off);
          grid[r - 1][c - 1] = val;
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Π[i,j]': val },
            outputs: [],
            explanation: `Π[${r}, ${c}] ← ${r + off} * ${c + off} = ${val}.`,
            matrixState: buildMatrixState({
              arrayName: 'Π',
              values: grid.map((row) => [...row]),
              activeRow: r,
              activeCol: c,
              mode: 'input',
              statusFn: (rr, cc, v) =>
                rr === r && cc === c ? 'active' : v !== '?' ? 'found' : 'default',
              statusText: `Π[${r}, ${c}] ← ${val}`,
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
        vars: { i: 4, j: 4 },
        outputs: [],
        explanation: 'Ο πίνακας προπαίδειας Π[4, 4] ολοκληρώθηκε.',
        matrixState: buildMatrixState({
          arrayName: 'Π',
          values: grid.map((row) => [...row]),
          mode: 'input',
          statusFn: () => 'sorted',
          statusText: 'Ολοκληρώθηκε ο πίνακας προπαίδειας',
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-in-validate',
    title: 'Έλεγχος εγκυρότητας [0..20]',
    summary: 'Εισαγωγή βαθμών σε πίνακα 2×3 με αμυντικό βρόχο ΜΕΧΡΙΣ_ΟΤΟΥ.',
    inputsSpec: [{ name: 'λάθος_τιμή', min: 21, max: 35, step: 1 }],
    presets: [
      { label: 'λάθος=25 στο [1,2]', values: { λάθος_τιμή: 25 } },
      { label: 'λάθος=30 στο [1,2]', values: { λάθος_τιμή: 30 } },
      { label: 'λάθος=21 στο [1,2]', values: { λάθος_τιμή: 21 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Είσοδος_Με_Έλεγχο',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Β[2, 3], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 2',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
      '        ΔΙΑΒΑΣΕ Β[i, j]',
      '      ΜΕΧΡΙΣ_ΟΤΟΥ Β[i, j] >= 0 ΚΑΙ Β[i, j] <= 20',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Β[i,j] ∈ [0..20]', out: 'Έγκυρος Β' },
    buildSteps(values) {
      const badVal = Math.trunc(values.λάθος_τιμή ?? 25);
      const valid = [
        [15, 18, 14],
        [19, 12, 17],
      ];
      const grid: Array<Array<number | string>> = [
        ['?', '?', '?'],
        ['?', '?', '?'],
      ];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Κάθε βαθμός Β[i, j] ελέγχεται να ανήκει στο [0, 20].',
          matrixState: buildMatrixState({
            arrayName: 'Β',
            values: grid.map((r) => [...r]),
            mode: 'input',
            statusText: 'Εκκίνηση εισόδου με έλεγχο εγκυρότητας',
          }),
        },
      ];
      for (let r = 1; r <= 2; r++) {
        for (let c = 1; c <= 3; c++) {
          if (r === 1 && c === 2) {
            grid[0][1] = badVal;
            steps.push({
              lineIndex: 8,
              stateKind: 'false',
              activeNodeId: 'node-body',
              condLabel: '',
              path: MATRIX_DUMMY_PATH,
              vars: { i: 1, j: 2, 'Β[1,2]': badVal },
              outputs: [],
              explanation: `ΔΙΑΒΑΣΕ Β[1, 2] = ${badVal}: Εκτός [0..20] → ΨΕΥΔΗΣ η συνθήκη ΜΕΧΡΙΣ_ΟΤΟΥ! Ξαναδιαβάζει.`,
              matrixState: buildMatrixState({
                arrayName: 'Β',
                values: grid.map((row) => [...row]),
                activeRow: 1,
                activeCol: 2,
                mode: 'input',
                statusFn: (rr, cc, v) =>
                  rr === 1 && cc === 2 ? 'compare' : v !== '?' ? 'found' : 'default',
                statusText: `Μη έγκυρη τιμή ${badVal} στο Β[1, 2] — Επανάληψη!`,
              }),
            });
          }
          const okVal = valid[r - 1][c - 1];
          grid[r - 1][c - 1] = okVal;
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Β[i,j]': okVal },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ Β[${r}, ${c}] = ${okVal}: Έγκυρος βαθμός (0..20) → Αποδεκτό!`,
            matrixState: buildMatrixState({
              arrayName: 'Β',
              values: grid.map((row) => [...row]),
              activeRow: r,
              activeCol: c,
              mode: 'input',
              statusFn: (rr, cc, v) =>
                rr === r && cc === c ? 'found' : v !== '?' ? 'sorted' : 'default',
              statusText: `Αποδεκτός βαθμός Β[${r}, ${c}] = ${okVal}`,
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
        vars: { i: 2, j: 3 },
        outputs: [],
        explanation: 'Όλοι οι βαθμοί του πίνακα Β[2, 3] είναι έγκυροι.',
        matrixState: buildMatrixState({
          arrayName: 'Β',
          values: grid.map((row) => [...row]),
          mode: 'input',
          statusFn: () => 'sorted',
          statusText: 'Έγκυρος πίνακας Β[2, 3]',
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-in-transform',
    title: 'Μετασχηματισμός 2 * Β[i, j]',
    summary: 'Δημιουργία νέου πίνακα Α[3, 3] διπλασιάζοντας κάθε στοιχείο του Β.',
    inputsSpec: [{ name: 'συντελ', min: 2, max: 5, step: 1 }],
    presets: [
      { label: '× 2', values: { συντελ: 2 } },
      { label: '× 3', values: { συντελ: 3 } },
      { label: '× 4', values: { συντελ: 4 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μετασχηματισμός_Πίνακα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], Β[3, 3], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      Α[i, j] ← 2 * Β[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Β[3,3]', out: 'Α[i,j]' },
    buildSteps(values) {
      const mul = Math.trunc(values.συντελ ?? 2);
      const src = [
        [2, 4, 1],
        [5, 3, 6],
        [7, 2, 8],
      ];
      const grid: Array<Array<number | string>> = src.map((row) => [...row]);
      const done = new Set<string>();
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { συντελ: mul, i: '?', j: '?' },
          outputs: [],
          explanation: `Αρχικός πίνακας Β. Κάθε στοιχείο Α[i, j] υπολογίζεται ως ${mul} * Β[i, j].`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: grid.map((r) => [...r]),
            mode: 'input',
            statusText: `Μετασχηματισμός κάθε κελιού × ${mul}`,
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 3; c++) {
          const oldVal = src[r - 1][c - 1];
          const newVal = oldVal * mul;
          grid[r - 1][c - 1] = newVal;
          done.add(`${r}-${c}`);
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, παλιό: oldVal, νέο: newVal },
            outputs: [],
            explanation: `Α[${r}, ${c}] ← ${mul} * ${oldVal} = ${newVal}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: grid.map((row) => [...row]),
              activeRow: r,
              activeCol: c,
              mode: 'input',
              statusFn: (rr, cc) =>
                rr === r && cc === c ? 'active' : done.has(`${rr}-${cc}`) ? 'found' : 'default',
              statusText: `Α[${r}, ${c}] ← ${mul} * ${oldVal} = ${newVal}`,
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
        vars: { i: 3, j: 3 },
        outputs: [],
        explanation: 'Ο νέος πίνακας Α[3, 3] δημιουργήθηκε.',
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: grid.map((row) => [...row]),
          mode: 'input',
          statusFn: () => 'sorted',
          statusText: 'Μετασχηματισμός ολοκληρώθηκε',
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-in-transpose',
    title: 'Ανάστροφος Β[j, i] ← Α[i, j]',
    summary: 'Αντιγραφή πίνακα Α[2, 3] στον ανάστροφο Β[3, 2] ανταλλάσσοντας δείκτες.',
    inputsSpec: [{ name: 'βάση', min: 1, max: 10, step: 1 }],
    presets: [
      { label: 'βάση = 1', values: { βάση: 1 } },
      { label: 'βάση = 10', values: { βάση: 10 } },
      { label: 'βάση = 5', values: { βάση: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ανάστροφος_Πίνακας',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[2, 3], Β[3, 2], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 2',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      Β[j, i] ← Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[2,3]', out: 'Β[3,2]' },
    buildSteps(values) {
      const b = Math.trunc(values.βάση ?? 1);
      const src = [
        [b, b + 1, b + 2],
        [b + 3, b + 4, b + 5],
      ];
      const dest: Array<Array<number | string>> = [
        ['?', '?'],
        ['?', '?'],
        ['?', '?'],
      ];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { 'Α[1,1]': src[0][0], 'Α[2,3]': src[1][2] },
          outputs: [],
          explanation: 'Το Α[2, 3] αναστρέφεται σε Β[3, 2] με Β[j, i] ← Α[i, j].',
          matrixState: buildMatrixState({
            arrayName: 'Β',
            values: dest.map((r) => [...r]),
            mode: 'input',
            statusText: 'Κενός ανάστροφος πίνακας Β[3, 2]',
          }),
        },
      ];
      for (let r = 1; r <= 2; r++) {
        for (let c = 1; c <= 3; c++) {
          const val = src[r - 1][c - 1];
          dest[c - 1][r - 1] = val;
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, [`Α[${r},${c}]`]: val, [`Β[${c},${r}]`]: val },
            outputs: [],
            explanation: `Β[${c}, ${r}] ← Α[${r}, ${c}] (= ${val}). Οι δείκτες αντιστράφηκαν!`,
            matrixState: buildMatrixState({
              arrayName: 'Β',
              values: dest.map((row) => [...row]),
              activeRow: c,
              activeCol: r,
              mode: 'input',
              statusFn: (rr, cc, v) =>
                rr === c && cc === r ? 'active' : v !== '?' ? 'found' : 'default',
              statusText: `Β[${c}, ${r}] ← Α[${r}, ${c}] = ${val}`,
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
        vars: { i: 2, j: 3 },
        outputs: [],
        explanation: 'Ο ανάστροφος πίνακας Β[3, 2] ολοκληρώθηκε.',
        matrixState: buildMatrixState({
          arrayName: 'Β',
          values: dest.map((row) => [...row]),
          mode: 'input',
          statusFn: () => 'sorted',
          statusText: 'Ανάστροφος Β[3, 2] έτοιμος',
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-in-partial-row',
    title: 'Μερική καταχώρηση γραμμών (-1)',
    summary: 'Κάθε γραμμή δέχεται έως 4 τιμές μέχρι φρουρό -1· οι υπόλοιπες θέσεις συμπληρώνονται με 0.',
    inputsSpec: [{ name: 'όριο1', min: 1, max: 4, step: 1 }],
    presets: [
      { label: '1η γραμμή: 2 τιμές', values: { όριο1: 2 } },
      { label: '1η γραμμή: 3 τιμές', values: { όριο1: 3 } },
      { label: '1η γραμμή: πλήρης (4)', values: { όριο1: 4 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μερική_Καταχώρηση_Γραμμών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], i, j, k, x',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    j ← 1',
      '    ΔΙΑΒΑΣΕ x',
      '    ΟΣΟ j <= 4 ΚΑΙ x <> -1 ΕΠΑΝΑΛΑΒΕ',
      '      Α[i, j] ← x',
      '      j ← j + 1',
      '      ΑΝ j <= 4 ΤΟΤΕ',
      '        ΔΙΑΒΑΣΕ x',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΓΙΑ k ΑΠΟ j ΜΕΧΡΙ 4',
      '      Α[i, k] ← 0',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Τιμή φρουρός -1', out: 'Α[3,4]' },
    buildSteps(values) {
      const lim1 = Math.max(1, Math.min(4, Math.trunc(values.όριο1 ?? 2)));
      const rowStreams: number[][] = [
        [15, 18, 16, 19].slice(0, lim1).concat(lim1 < 4 ? [-1] : []),
        [12, 17, 14, -1],
        [20, -1],
      ];
      const grid: Array<Array<number | string>> = Array.from({ length: 3 }, () => ['?', '?', '?', '?']);
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?', x: '?' },
          outputs: [],
          explanation: 'Κάθε γραμμή διαβάζει τιμές έως ότου δοθεί -1 ή συμπληρωθούν οι 4 στήλες. Οι κενές θέσεις γεμίζουν με 0.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: grid.map((r) => [...r]),
            rowLabels: ['Μαθ.1', 'Μαθ.2', 'Μαθ.3'],
            mode: 'input',
            statusText: 'Έναρξη μερικής καταχώρησης ανά γραμμή (φρουρός -1)',
          }),
        },
      ];

      for (let r = 1; r <= 3; r++) {
        const stream = rowStreams[r - 1];
        let j = 1;
        let ptr = 0;
        let x = stream[ptr++];

        while (j <= 4 && x !== -1) {
          grid[r - 1][j - 1] = x;
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j, x, [`Α[${r},${j}]`]: x },
            outputs: [],
            explanation: `Γραμμή ${r}: x=${x} <> -1 → Α[${r}, ${j}] ← ${x} και j ← ${j + 1}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: grid.map((row) => [...row]),
              rowLabels: ['Μαθ.1', 'Μαθ.2', 'Μαθ.3'],
              activeRow: r,
              activeCol: j,
              mode: 'input',
              statusFn: (rr, cc, v) =>
                rr === r && cc === j ? 'active' : v === 0 ? 'discarded' : v !== '?' ? 'found' : 'default',
              statusText: `Γραμμή ${r}: Α[${r}, ${j}] ← ${x}`,
            }),
          });
          j++;
          if (j <= 4 && ptr < stream.length) {
            x = stream[ptr++];
          }
        }

        if (j <= 4 && x === -1) {
          steps.push({
            lineIndex: 7,
            stateKind: 'false',
            activeNodeId: 'node-cond',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j, x: -1 },
            outputs: [],
            explanation: `Γραμμή ${r}: Δόθηκε ο φρουρός x = -1! Τερματίζει το ΟΣΟ και συμπληρώνονται με 0 οι στήλες ${j}..4.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: grid.map((row) => [...row]),
              rowLabels: ['Μαθ.1', 'Μαθ.2', 'Μαθ.3'],
              activeRow: r,
              activeCol: j,
              mode: 'input',
              statusFn: (rr, cc, v) =>
                rr === r && cc >= j ? 'compare' : v === 0 ? 'discarded' : v !== '?' ? 'found' : 'default',
              statusText: `Φρουρός -1 στη γραμμή ${r}: συμπλήρωση θέσεων ${j}..4 με 0`,
            }),
          });

          for (let k = j; k <= 4; k++) {
            grid[r - 1][k - 1] = 0;
            steps.push({
              lineIndex: 15,
              stateKind: 'neutral',
              activeNodeId: 'node-fill',
              condLabel: '',
              path: MATRIX_DUMMY_PATH,
              vars: { i: r, k, [`Α[${r},${k}]`]: 0 },
              outputs: [],
              explanation: `Μηδενισμός υπολοίπου: Α[${r}, ${k}] ← 0.`,
              matrixState: buildMatrixState({
                arrayName: 'Α',
                values: grid.map((row) => [...row]),
                rowLabels: ['Μαθ.1', 'Μαθ.2', 'Μαθ.3'],
                activeRow: r,
                activeCol: k,
                mode: 'input',
                statusFn: (rr, cc, v) =>
                  rr === r && cc === k ? 'active' : v === 0 ? 'discarded' : v !== '?' ? 'found' : 'default',
                statusText: `Α[${r}, ${k}] ← 0 (αχρησιμοποίητη θέση)`,
              }),
            });
          }
        }
      }

      steps.push({
        lineIndex: 18,
        stateKind: 'true',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { i: 3, Κατάσταση: 'Έτοιμος' },
        outputs: [],
        explanation: 'Ολοκληρώθηκε η μερική καταχώρηση: όλες οι κενές θέσεις κάθε γραμμής έχουν τιμή 0.',
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: grid.map((row) => [...row]),
          rowLabels: ['Μαθ.1', 'Μαθ.2', 'Μαθ.3'],
          mode: 'input',
          statusFn: (_rr, _cc, v) => (v === 0 ? 'discarded' : 'sorted'),
          statusText: 'Μερική καταχώρηση ολοκληρώθηκε (κενές θέσεις = 0)',
        }),
      });
      return steps;
    },
  },
];

export const MATRIX_INPUT_UNIT: UnitContent = {
  id: 'matrix-input',
  shortTitle: 'Καταχώρηση τιμών (2D)',
  title: 'Καταχώρηση Τιμών σε Δισδιάστατο Πίνακα',
  subtitle:
    'Ανάγνωση δεδομένων (ΔΙΑΒΑΣΕ Α[i, j]) κατά γραμμές ή στήλες, συμπλήρωση με τύπους, έλεγχος εγκυρότητας εισόδου και κατασκευή ανάστροφου πίνακα.',
  syntaxTitle: '1. Καταχώρηση Με ΔΙΑΒΑΣΕ ή Εκχώρηση',
  syntaxCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ
  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν
    ΔΙΑΒΑΣΕ Α[i, j]
  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Η καταχώρηση τιμών σε δισδιάστατο πίνακα γίνεται είτε από το πληκτρολόγιο/είσοδο με ΔΙΑΒΑΣΕ Α[i, j] είτε υπολογιστικά με εκχώρηση (π.χ. μοναδιαίος πίνακας, προπαίδεια, ανάστροφος). Όταν οι τιμές πρέπει να πληρούν περιορισμούς (π.χ. βαθμοί 0..20), τοποθετούμε βρόχο ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ ... ΜΕΧΡΙΣ_ΟΤΟΥ μέσα στον εσωτερικό βρόχο.',
  secondaryTheory: {
    title: '2. Συνηθισμένα Μοτίβα Καταχώρησης 2D Πινάκων',
    headers: ['Τεχνική', 'Εσωτερική Εντολή', 'Περίπτωση Χρήσης'],
    rows: [
      {
        cells: ['Κανονική είσοδος', 'ΔΙΑΒΑΣΕ Α[i, j]', 'Ανάγνωση Μ×Ν τιμών κατά γραμμές'],
        monoColumns: [1],
      },
      {
        cells: ['Αμυντική είσοδος', 'ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ ΔΙΑΒΑΣΕ Α[i,j] ΜΕΧΡΙΣ_ΟΤΟΥ ...', 'Έλεγχος εγκυρότητας κάθε στοιχείου'],
        monoColumns: [1],
      },
      {
        cells: ['Μοναδιαίος πίνακας', 'Ι[i, j] ← 1 (όταν i = j) αλλιώς 0', 'Τετραγωνικός Ν×Ν με 1 στη διαγώνιο'],
        monoColumns: [1],
      },
      {
        cells: ['Ανάστροφος πίνακας', 'Β[j, i] ← Α[i, j]', 'Μετατροπή πίνακα Μ×Ν σε Ν×Μ'],
        monoColumns: [1],
      },
      {
        cells: ['Μερική καταχώρηση γραμμής', 'ΟΣΟ j <= Ν ΚΑΙ x <> -1 ... + ΓΙΑ k ΑΠΟ j ΜΕΧΡΙ Ν', 'Εισαγωγή έως Ν τιμών ανά γραμμή και μηδενισμός υπολοίπου'],
        monoColumns: [1],
      },
    ],
  },
  examples: INPUT_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: ΔΙΑΒΑΣΕ Α χωρίς δείκτες [i, j]',
      description:
        'Στη ΓΛΩΣΣΑ δεν επιτρέπεται ΔΙΑΒΑΣΕ Α για ολόκληρο πίνακα· πρέπει να διαβαστεί κάθε στοιχείο Α[i, j] ξεχωριστά μέσα σε διπλό βρόχο.',
      badCode: `ΔΙΑΒΑΣΕ Α`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    ΔΙΑΒΑΣΕ Α[i, j]\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: Λανθασμένες διαστάσεις στον ανάστροφο πίνακα',
      description:
        'Αν ο Α έχει διαστάσεις Α[Μ, Ν], ο ανάστροφός του Β έχει διαστάσεις Β[Ν, Μ]. Ο βρόχος διατρέχει το Α και γράφει στο Β[j, i].',
      badCode: `Β[3, 4] ← ανάστροφος του Α[3, 4] ! μόνο αν Μ=Ν\nΒ[i, j] ← Α[i, j]`,
      goodCode: `! Α[2, 3] -> Β[3, 2]\nΒ[j, i] ← Α[i, j]`,
    },
    {
      title: 'Παγίδα 3: Σύνταξη ελέγχου εγκυρότητας έξω από τους βρόχους',
      description:
        'Το ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ ... ΜΕΧΡΙΣ_ΟΤΟΥ μπαίνει ΜΕΣΑ στον βρόχο των i, j, ώστε αν δοθεί λάθος τιμή να ξαναδιαβαστεί μόνο το συγκεκριμένο κελί.',
      badCode: `ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 2\n    ΔΙΑΒΑΣΕ Β[i, j]`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 2\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3\n    ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n      ΔΙΑΒΑΣΕ Β[i, j]\n    ΜΕΧΡΙΣ_ΟΤΟΥ Β[i, j] >= 0 ΚΑΙ Β[i, j] <= 20`,
    },
    {
      title: 'Παγίδα 4: Απώλεια αρχικοποίησης μη-διαγώνιων στοιχείων',
      description:
        'Αν γεμίσουμε μόνο τη διαγώνιο Α[i, i] ← 1 χωρίς ΑΛΛΙΩΣ Α[i, j] ← 0, τα υπόλοιπα κελιά μένουν αόριστα.',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  Ι[i, i] ← 1\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    ΑΝ i = j ΤΟΤΕ\n      Ι[i, j] ← 1\n    ΑΛΛΙΩΣ\n      Ι[i, j] ← 0\n    ΤΕΛΟΣ_ΑΝ\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 5: Συνολικές εντολές Α ← Β ή ΓΡΑΨΕ Α σε δισδιάστατο πίνακα',
      description:
        'Απαγορεύεται στη ΓΛΩΣΣΑ η μαζική αντιγραφή, εκτύπωση ή πρόσθεση δισδιάστατων πινάκων (Β ← Α). Κάθε πράξη γίνεται κελί-κελί με εμφωλευμένους βρόχους i, j.',
      badCode: `Β ← Α\nΓΡΑΨΕ Α`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    Β[i, j] ← Α[i, j]\n    ΓΡΑΨΕ Α[i, j]\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
  ],
};
