import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { buildMatrixState, makeMatrixStep, MATRIX_DUMMY_PATH } from './matrixHelpers';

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
          explanation: 'Ο πίνακας Α[3, 3] είναι αρχικά κενός. Ξεκινά η καταχώριση κατά γραμμές.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: grid.map((r) => [...r]),
            mode: 'input',
            statusText: 'Κενός πίνακας Α[3, 3] πριν από ΔΙΑΒΑΣΕ',
          }),
        },
      ];

      let counter = 0;
      const snap = (r?: number, c?: number, modeCell?: 'active' | 'compare') =>
        buildMatrixState({
          arrayName: 'Α',
          values: grid.map((row) => [...row]),
          activeRow: r,
          activeCol: c,
          mode: 'input',
          statusFn: (rr, cc, v) =>
            modeCell && rr === r && cc === c ? modeCell : v !== '?' ? 'found' : 'default',
          statusText:
            modeCell === 'active' && r && c
              ? `Καταχώριση Α[${r}, ${c}] ← ${grid[r - 1][c - 1]}`
              : r && c
                ? `Θέση Α[${r}, ${c}]`
                : r
                  ? `Γραμμή i = ${r}`
                  : 'Είσοδος κατά γραμμές',
        });
      for (let r = 1; r <= 3; r++) {
        steps.push(makeMatrixStep(4, 'true', { i: r, j: '?' }, [], `Εξωτερικός βρόχος: i ← ${r} (γραμμή ${r} από 3).`, snap(r)));
        for (let c = 1; c <= 3; c++) {
          steps.push(makeMatrixStep(5, 'true', { i: r, j: c }, [], `Εσωτερικός βρόχος: j ← ${c} (στήλη ${c} από 3).`, snap(r, c, 'compare')));
          const val = s + counter * 2;
          counter++;
          grid[r - 1][c - 1] = val;
          steps.push(makeMatrixStep(6, 'true', { i: r, j: c, 'Α[i,j]': val }, [], `ΔΙΑΒΑΣΕ Α[${r}, ${c}]: Καταχωρείται η τιμή ${val}.`, snap(r, c, 'active')));
          steps.push(makeMatrixStep(7, 'neutral', { i: r, j: c }, [], c < 3 ? `Τέλος βήματος j = ${c}. Επόμενο j = ${c + 1}.` : `Ολοκληρώθηκαν οι 3 στήλες της γραμμής ${r}.`, snap(r, c)));
        }
        steps.push(makeMatrixStep(8, 'neutral', { i: r, j: 3 }, [], r < 3 ? `Τέλος γραμμής ${r}. Μετάβαση στη γραμμή ${r + 1}.` : 'Ολοκληρώθηκαν και οι 3 γραμμές.', snap(r)));
      }

      steps.push({
        lineIndex: 9,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { i: 3, j: 3 },
        outputs: [],
        explanation: 'Ολοκληρώθηκε η καταχώριση και των 9 θέσεων του πίνακα Α[3, 3].',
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
          explanation: 'Καταχώριση ανά στήλη (1η στήλη ολόκληρη, μετά 2η, μετά 3η).',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: grid.map((r) => [...r]),
            mode: 'input',
            statusText: 'Έναρξη εισόδου κατά στήλες',
          }),
        },
      ];
      let stepCnt = 0;
      const snap = (r?: number, c?: number, modeCell?: 'active' | 'compare') =>
        buildMatrixState({
          arrayName: 'Α',
          values: grid.map((row) => [...row]),
          activeRow: r,
          activeCol: c,
          mode: 'input',
          statusFn: (rr, cc, v) =>
            modeCell && rr === r && cc === c ? modeCell : v !== '?' ? 'found' : 'default',
          statusText:
            modeCell === 'active' && r && c
              ? `Στήλη ${c}: Α[${r}, ${c}] ← ${grid[r - 1][c - 1]}`
              : r && c
                ? `Στήλη ${c}, γραμμή ${r}`
                : c
                  ? `Στήλη j = ${c}`
                  : 'Είσοδος κατά στήλες',
        });
      for (let c = 1; c <= 3; c++) {
        steps.push(makeMatrixStep(4, 'true', { j: c, i: '?' }, [], `Εξωτερικός βρόχος: j ← ${c} (στήλη ${c} από 3).`, snap(undefined, c)));
        for (let r = 1; r <= 3; r++) {
          steps.push(makeMatrixStep(5, 'true', { j: c, i: r }, [], `Εσωτερικός βρόχος: i ← ${r} (γραμμή ${r} της στήλης ${c}).`, snap(r, c, 'compare')));
          const val = s + stepCnt * 3;
          stepCnt++;
          grid[r - 1][c - 1] = val;
          steps.push(makeMatrixStep(6, 'true', { j: c, i: r, 'Α[i,j]': val }, [], `Στήλη j=${c}, γραμμή i=${r}: ΔΙΑΒΑΣΕ Α[${r}, ${c}] → ${val}.`, snap(r, c, 'active')));
          steps.push(makeMatrixStep(7, 'neutral', { j: c, i: r }, [], r < 3 ? `Τέλος βήματος i = ${r}.` : `Ολοκληρώθηκαν οι 3 γραμμές της στήλης ${c}.`, snap(r, c)));
        }
        steps.push(makeMatrixStep(8, 'neutral', { j: c, i: 3 }, [], c < 3 ? `Τέλος στήλης ${c}. Μετάβαση στη στήλη ${c + 1}.` : 'Ολοκληρώθηκαν και οι 3 στήλες.', snap(undefined, c)));
      }
      steps.push({
        lineIndex: 9,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { j: 3, i: 3 },
        outputs: [],
        explanation: 'Ολοκληρώθηκε η καταχώριση και των 3 στηλών.',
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
    summary: 'Καταχώριση 1 στην κύρια διαγώνιο (i = j) και 0 σε όλες τις υπόλοιπες θέσεις.',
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
    getLines: (v) => {
      const d = Math.trunc(v.διαγώνιος ?? 1);
      return [
        'ΠΡΟΓΡΑΜΜΑ Μοναδιαίος_Πίνακας',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: Ι[3, 3], i, j',
        'ΑΡΧΗ',
        '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
        '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
        '      ΑΝ i = j ΤΟΤΕ',
        `        Ι[i, j] ← ${d}`,
        '      ΑΛΛΙΩΣ',
        '        Ι[i, j] ← 0',
        '      ΤΕΛΟΣ_ΑΝ',
        '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ];
    },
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
      const snap = (r?: number, c?: number, cellSt?: 'found' | 'active' | 'compare', text = 'Σχηματισμός πίνακα Ι') =>
        buildMatrixState({
          arrayName: 'Ι',
          values: grid.map((row) => [...row]),
          activeRow: r,
          activeCol: c,
          highlightPattern: 'main-diag',
          mode: 'input',
          statusFn: (rr, cc, v) =>
            cellSt && rr === r && cc === c ? cellSt : v !== '?' ? 'sorted' : 'default',
          statusText: text,
        });
      for (let r = 1; r <= 3; r++) {
        steps.push(makeMatrixStep(4, 'true', { i: r, j: '?' }, [], `Εξωτερικός βρόχος: i ← ${r}.`, snap(r, undefined, undefined, `Γραμμή i = ${r}`)));
        for (let c = 1; c <= 3; c++) {
          steps.push(makeMatrixStep(5, 'true', { i: r, j: c }, [], `Εσωτερικός βρόχος: j ← ${c}.`, snap(r, c, 'compare', `Θέση Ι[${r}, ${c}]`)));
          const isDiag = r === c;
          steps.push(
            makeMatrixStep(
              6,
              isDiag ? 'true' : 'false',
              { i: r, j: c },
              [],
              isDiag ? `ΑΝ i = j (${r} = ${c}) → ΑΛΗΘΗΣ! Στοιχείο κύριας διαγωνίου.` : `ΑΝ i = j (${r} = ${c}) → ΨΕΥΔΗΣ! Μετάβαση στο ΑΛΛΙΩΣ.`,
              snap(r, c, 'compare', `Έλεγχος i (${r}) = j (${c})`)
            )
          );
          grid[r - 1][c - 1] = isDiag ? d : 0;
          steps.push(
            makeMatrixStep(
              isDiag ? 7 : 9,
              isDiag ? 'true' : 'false',
              { i: r, j: c, 'Ι[i,j]': isDiag ? d : 0 },
              [],
              isDiag ? `i = j (= ${r}) → Ι[${r}, ${c}] ← ${d}.` : `i (${r}) <> j (${c}) → Ι[${r}, ${c}] ← 0.`,
              snap(r, c, isDiag ? 'found' : 'active', isDiag ? `Κύρια διαγώνιος: Ι[${r},${c}] ← ${d}` : `Εκτός διαγωνίου: Ι[${r},${c}] ← 0`)
            )
          );
          steps.push(makeMatrixStep(11, 'neutral', { i: r, j: c }, [], c < 3 ? `Τέλος βήματος j = ${c}.` : `Τέλος εσωτερικού βρόχου για i = ${r}.`, snap(r, c, undefined, `Ολοκλήρωση Ι[${r}, ${c}]`)));
        }
        steps.push(makeMatrixStep(12, 'neutral', { i: r, j: 3 }, [], r < 3 ? `Τέλος γραμμής i = ${r}.` : 'Ολοκληρώθηκαν και οι 3 γραμμές.', snap(r, undefined, undefined, `Τέλος γραμμής ${r}`)));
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
    inputsSpec: [{ name: 'συντελ', min: 10, max: 100, step: 10 }],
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
    getLines(values) {
      const k = Math.trunc(values.συντελ ?? 10);
      return [
        'ΠΡΟΓΡΑΜΜΑ Τύπος_Θέσης',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: Α[3, 4], i, j',
        'ΑΡΧΗ',
        '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
        '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
        `      Α[i, j] ← i * ${k} + j`,
        '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ];
    },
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
          explanation: `Καταχώριση χωρίς ΔΙΑΒΑΣΕ: κάθε κελί παίρνει την τιμή i * ${k} + j.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: grid.map((r) => [...r]),
            mode: 'input',
            statusText: `Τύπος: Α[i, j] ← i * ${k} + j`,
          }),
        },
      ];
      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare', text = 'Καταχώριση με τύπο') =>
        buildMatrixState({
          arrayName: 'Α',
          values: grid.map((row) => [...row]),
          activeRow: r,
          activeCol: c,
          mode: 'input',
          statusFn: (rr, cc, v) => (cellSt && rr === r && cc === c ? cellSt : v !== '?' ? 'found' : 'default'),
          statusText: text,
        });
      for (let r = 1; r <= 3; r++) {
        steps.push(makeMatrixStep(4, 'true', { i: r, j: '?' }, [], `Εξωτερικός βρόχος: i ← ${r}.`, snap(r, undefined, undefined, `Γραμμή i = ${r}`)));
        for (let c = 1; c <= 4; c++) {
          steps.push(makeMatrixStep(5, 'true', { i: r, j: c }, [], `Εσωτερικός βρόχος: j ← ${c}.`, snap(r, c, 'compare', `Υπολογισμός Α[${r}, ${c}]`)));
          const val = r * k + c;
          grid[r - 1][c - 1] = val;
          steps.push(makeMatrixStep(6, 'true', { i: r, j: c, 'Α[i,j]': val }, [], `Α[${r}, ${c}] ← ${r} * ${k} + ${c} = ${val}.`, snap(r, c, 'active', `Α[${r}, ${c}] ← ${val}`)));
          steps.push(makeMatrixStep(7, 'neutral', { i: r, j: c }, [], c < 4 ? `Τέλος βήματος j = ${c}.` : `Τέλος στηλών της γραμμής ${r}.`, snap(r, c, undefined, `Ολοκλήρωση Α[${r}, ${c}]`)));
        }
        steps.push(makeMatrixStep(8, 'neutral', { i: r, j: 4 }, [], r < 3 ? `Τέλος γραμμής ${r}.` : 'Ολοκληρώθηκαν και οι 3 γραμμές.', snap(r, undefined, undefined, `Τέλος γραμμής ${r}`)));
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
          statusText: 'Ολοκλήρωση καταχώρισης με τύπο',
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
    getLines(values) {
      const off = Math.trunc(values.μετατόπ ?? 0);
      const expr = off === 0 ? 'i * j' : `(i + ${off}) * (j + ${off})`;
      return [
        'ΠΡΟΓΡΑΜΜΑ Προπαίδεια',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: Π[4, 4], i, j',
        'ΑΡΧΗ',
        '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4',
        '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
        `      Π[i, j] ← ${expr}`,
        '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ];
    },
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
      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare', text = 'Προπαίδεια Π[4, 4]') =>
        buildMatrixState({
          arrayName: 'Π',
          values: grid.map((row) => [...row]),
          activeRow: r,
          activeCol: c,
          mode: 'input',
          statusFn: (rr, cc, v) => (cellSt && rr === r && cc === c ? cellSt : v !== '?' ? 'found' : 'default'),
          statusText: text,
        });
      for (let r = 1; r <= 4; r++) {
        steps.push(makeMatrixStep(4, 'true', { i: r, j: '?' }, [], `Εξωτερικός βρόχος: i ← ${r}.`, snap(r, undefined, undefined, `Γραμμή i = ${r}`)));
        for (let c = 1; c <= 4; c++) {
          steps.push(makeMatrixStep(5, 'true', { i: r, j: c }, [], `Εσωτερικός βρόχος: j ← ${c}.`, snap(r, c, 'compare', `Θέση Π[${r}, ${c}]`)));
          const val = (r + off) * (c + off);
          grid[r - 1][c - 1] = val;
          steps.push(makeMatrixStep(6, 'true', { i: r, j: c, 'Π[i,j]': val }, [], `Π[${r}, ${c}] ← ${r + off} * ${c + off} = ${val}.`, snap(r, c, 'active', `Π[${r}, ${c}] ← ${val}`)));
          steps.push(makeMatrixStep(7, 'neutral', { i: r, j: c }, [], c < 4 ? `Τέλος βήματος j = ${c}.` : `Τέλος στηλών της γραμμής ${r}.`, snap(r, c, undefined, `Ολοκλήρωση Π[${r}, ${c}]`)));
        }
        steps.push(makeMatrixStep(8, 'neutral', { i: r, j: 4 }, [], r < 4 ? `Τέλος γραμμής ${r}.` : 'Ολοκληρώθηκαν και οι 4 γραμμές.', snap(r, undefined, undefined, `Τέλος γραμμής ${r}`)));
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
      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare' | 'found', text = 'Είσοδος με έλεγχο') =>
        buildMatrixState({
          arrayName: 'Β',
          values: grid.map((row) => [...row]),
          activeRow: r,
          activeCol: c,
          mode: 'input',
          statusFn: (rr, cc, v) => (cellSt && rr === r && cc === c ? cellSt : v !== '?' ? 'sorted' : 'default'),
          statusText: text,
        });
      for (let r = 1; r <= 2; r++) {
        steps.push(makeMatrixStep(4, 'true', { i: r, j: '?' }, [], `Εξωτερικός βρόχος: i ← ${r}.`, snap(r, undefined, undefined, `Γραμμή i = ${r}`)));
        for (let c = 1; c <= 3; c++) {
          steps.push(makeMatrixStep(5, 'true', { i: r, j: c }, [], `Εσωτερικός βρόχος: j ← ${c}.`, snap(r, c, 'active', `Είσοδος για Β[${r}, ${c}]`)));
          if (r === 1 && c === 2) {
            steps.push(makeMatrixStep(6, 'neutral', { i: 1, j: 2 }, [], 'ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ: 1η προσπάθεια για Β[1, 2].', snap(1, 2, 'active', 'Έλεγχος εγκυρότητας Β[1, 2]')));
            grid[0][1] = badVal;
            steps.push(makeMatrixStep(7, 'neutral', { i: 1, j: 2, 'Β[1,2]': badVal }, [], `ΔΙΑΒΑΣΕ Β[1, 2]: Δίνεται η τιμή ${badVal}.`, snap(1, 2, 'compare', `ΔΙΑΒΑΣΕ Β[1, 2] ← ${badVal}`)));
            steps.push(makeMatrixStep(8, 'false', { i: 1, j: 2, 'Β[1,2]': badVal }, [], `ΜΕΧΡΙΣ_ΟΤΟΥ: ${badVal} εκτός [0..20] → ΨΕΥΔΗΣ! Επανάληψη ανάγνωσης.`, snap(1, 2, 'compare', `Μη έγκυρη τιμή ${badVal} στο Β[1, 2] — Επανάληψη!`)));
          }
          steps.push(makeMatrixStep(6, 'neutral', { i: r, j: c }, [], r === 1 && c === 2 ? 'ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ: Νέα προσπάθεια για Β[1, 2].' : `ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ: Ανάγνωση για Β[${r}, ${c}].`, snap(r, c, 'active', `Ανάγνωση Β[${r}, ${c}]`)));
          const okVal = valid[r - 1][c - 1];
          grid[r - 1][c - 1] = okVal;
          steps.push(makeMatrixStep(7, 'neutral', { i: r, j: c, 'Β[i,j]': okVal }, [], `ΔΙΑΒΑΣΕ Β[${r}, ${c}]: Δίνεται η τιμή ${okVal}.`, snap(r, c, 'active', `ΔΙΑΒΑΣΕ Β[${r}, ${c}] ← ${okVal}`)));
          steps.push(makeMatrixStep(8, 'true', { i: r, j: c, 'Β[i,j]': okVal }, [], `ΜΕΧΡΙΣ_ΟΤΟΥ: Β[${r}, ${c}] = ${okVal} ∈ [0..20] → ΑΛΗΘΗΣ! Αποδεκτό.`, snap(r, c, 'found', `Αποδεκτός βαθμός Β[${r}, ${c}] = ${okVal}`)));
          steps.push(makeMatrixStep(9, 'neutral', { i: r, j: c }, [], c < 3 ? `Τέλος βήματος j = ${c}.` : `Τέλος στηλών γραμμής ${r}.`, snap(r, c, undefined, `Ολοκλήρωση Β[${r}, ${c}]`)));
        }
        steps.push(makeMatrixStep(10, 'neutral', { i: r, j: 3 }, [], r < 2 ? `Τέλος γραμμής ${r}.` : 'Ολοκληρώθηκαν και οι 2 γραμμές.', snap(r, undefined, undefined, `Τέλος γραμμής ${r}`)));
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
    getLines(values) {
      const mul = Math.trunc(values.συντελ ?? 2);
      return [
        'ΠΡΟΓΡΑΜΜΑ Μετασχηματισμός_Πίνακα',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: Α[3, 3], Β[3, 3], i, j',
        'ΑΡΧΗ',
        '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
        '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
        `      Α[i, j] ← ${mul} * Β[i, j]`,
        '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ];
    },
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
      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare', text = 'Μετασχηματισμός') =>
        buildMatrixState({
          arrayName: 'Α',
          values: grid.map((row) => [...row]),
          activeRow: r,
          activeCol: c,
          mode: 'input',
          statusFn: (rr, cc) => (cellSt && rr === r && cc === c ? cellSt : done.has(`${rr}-${cc}`) ? 'found' : 'default'),
          statusText: text,
        });
      for (let r = 1; r <= 3; r++) {
        steps.push(makeMatrixStep(4, 'true', { i: r, j: '?' }, [], `Εξωτερικός βρόχος: i ← ${r}.`, snap(r, undefined, undefined, `Γραμμή i = ${r}`)));
        for (let c = 1; c <= 3; c++) {
          steps.push(makeMatrixStep(5, 'true', { i: r, j: c }, [], `Εσωτερικός βρόχος: j ← ${c}.`, snap(r, c, 'compare', `Θέση Α[${r}, ${c}]`)));
          const oldVal = src[r - 1][c - 1];
          const newVal = oldVal * mul;
          grid[r - 1][c - 1] = newVal;
          done.add(`${r}-${c}`);
          steps.push(makeMatrixStep(6, 'true', { i: r, j: c, παλιό: oldVal, νέο: newVal }, [], `Α[${r}, ${c}] ← ${mul} * ${oldVal} = ${newVal}.`, snap(r, c, 'active', `Α[${r}, ${c}] ← ${mul} * ${oldVal} = ${newVal}`)));
          steps.push(makeMatrixStep(7, 'neutral', { i: r, j: c }, [], c < 3 ? `Τέλος βήματος j = ${c}.` : `Τέλος στηλών γραμμής ${r}.`, snap(r, c, undefined, `Ολοκλήρωση Α[${r}, ${c}]`)));
        }
        steps.push(makeMatrixStep(8, 'neutral', { i: r, j: 3 }, [], r < 3 ? `Τέλος γραμμής ${r}.` : 'Ολοκληρώθηκαν και οι 3 γραμμές.', snap(r, undefined, undefined, `Τέλος γραμμής ${r}`)));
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
      const snap = (br?: number, bc?: number, cellSt?: 'active' | 'compare', text = 'Ανάστροφος Β[3, 2]') =>
        buildMatrixState({
          arrayName: 'Β',
          values: dest.map((row) => [...row]),
          activeRow: br,
          activeCol: bc,
          mode: 'input',
          statusFn: (rr, cc, v) => (cellSt && rr === br && cc === bc ? cellSt : v !== '?' ? 'found' : 'default'),
          statusText: text,
        });
      for (let r = 1; r <= 2; r++) {
        steps.push(makeMatrixStep(4, 'true', { i: r, j: '?' }, [], `Εξωτερικός βρόχος: i ← ${r} (γραμμή ${r} του Α → στήλη ${r} του Β).`, snap(undefined, r, undefined, `Γραμμή i = ${r} του Α`)));
        for (let c = 1; c <= 3; c++) {
          steps.push(makeMatrixStep(5, 'true', { i: r, j: c }, [], `Εσωτερικός βρόχος: j ← ${c}.`, snap(c, r, 'compare', `Προορισμός Β[${c}, ${r}]`)));
          const val = src[r - 1][c - 1];
          dest[c - 1][r - 1] = val;
          steps.push(makeMatrixStep(6, 'true', { i: r, j: c, [`Α[${r},${c}]`]: val, [`Β[${c},${r}]`]: val }, [], `Β[${c}, ${r}] ← Α[${r}, ${c}] (= ${val}). Οι δείκτες αντιστράφηκαν!`, snap(c, r, 'active', `Β[${c}, ${r}] ← Α[${r}, ${c}] = ${val}`)));
          steps.push(makeMatrixStep(7, 'neutral', { i: r, j: c }, [], c < 3 ? `Τέλος βήματος j = ${c}.` : `Τέλος στηλών για i = ${r}.`, snap(c, r, undefined, `Ολοκλήρωση Β[${c}, ${r}]`)));
        }
        steps.push(makeMatrixStep(8, 'neutral', { i: r, j: 3 }, [], r < 2 ? `Τέλος γραμμής i = ${r}.` : 'Ολοκληρώθηκαν και οι 2 γραμμές του Α.', snap(undefined, r, undefined, `Τέλος στήλης ${r} του Β`)));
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
    title: 'Μερική καταχώριση γραμμών (-1)',
    summary: 'Κάθε γραμμή δέχεται έως 4 τιμές μέχρι φρουρό -1· οι υπόλοιπες θέσεις συμπληρώνονται με 0.',
    inputsSpec: [{ name: 'όριο1', min: 1, max: 4, step: 1 }],
    presets: [
      { label: '1η γραμμή: 2 τιμές', values: { όριο1: 2 } },
      { label: '1η γραμμή: 3 τιμές', values: { όριο1: 3 } },
      { label: '1η γραμμή: πλήρης (4)', values: { όριο1: 4 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μερική_Καταχώριση_Γραμμών',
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
            statusText: 'Έναρξη μερικής καταχώρισης ανά γραμμή (φρουρός -1)',
          }),
        },
      ];

      const rowLabels = ['Μαθ.1', 'Μαθ.2', 'Μαθ.3'];
      const baseSt = (v: number | string) => (v === 0 ? 'discarded' : v !== '?' ? 'found' : 'default');
      const snap = (r?: number, c?: number, statusFn?: (rr: number, cc: number, v: number | string) => 'active' | 'compare' | 'found' | 'discarded' | 'default', text = 'Μερική καταχώριση') =>
        buildMatrixState({
          arrayName: 'Α',
          values: grid.map((row) => [...row]),
          rowLabels,
          activeRow: r,
          activeCol: c,
          mode: 'input',
          statusFn: statusFn ?? ((_rr, _cc, v) => baseSt(v)),
          statusText: text,
        });

      for (let r = 1; r <= 3; r++) {
        const stream = rowStreams[r - 1];
        let ptr = 0;
        steps.push(makeMatrixStep(4, 'true', { i: r, j: '?', x: '?' }, [], `Εξωτερικός βρόχος: i ← ${r} (${rowLabels[r - 1]}).`, snap(r, undefined, undefined, `Επεξεργασία γραμμής ${r}`)));
        let j = 1;
        steps.push(makeMatrixStep(5, 'neutral', { i: r, j: 1, x: '?' }, [], `Γραμμή ${r}: Αρχικοποίηση j ← 1.`, snap(r, 1, undefined, `Γραμμή ${r}: j ← 1`)));
        let x = stream[ptr++];
        steps.push(makeMatrixStep(6, 'neutral', { i: r, j, x }, [], `ΔΙΑΒΑΣΕ x: Πρώτη τιμή γραμμής ${r} είναι x = ${x}.`, snap(r, j, (rr, cc, v) => (rr === r && cc === j ? 'compare' : baseSt(v)), `Διαβάστηκε x = ${x}`)));

        while (j <= 4 && x !== -1) {
          steps.push(makeMatrixStep(7, 'true', { i: r, j, x }, [], `ΟΣΟ: j (${j}) <= 4 ΚΑΙ x (${x}) <> -1 → ΑΛΗΘΗΣ.`, snap(r, j, (rr, cc, v) => (rr === r && cc === j ? 'compare' : baseSt(v)), `Έγκυρη τιμή x = ${x}`)));
          grid[r - 1][j - 1] = x;
          steps.push(makeMatrixStep(8, 'true', { i: r, j, x, [`Α[${r},${j}]`]: x }, [], `Α[${r}, ${j}] ← ${x}.`, snap(r, j, (rr, cc, v) => (rr === r && cc === j ? 'active' : baseSt(v)), `Γραμμή ${r}: Α[${r}, ${j}] ← ${x}`)));
          j++;
          steps.push(makeMatrixStep(9, 'neutral', { i: r, j, x }, [], `Αύξηση δείκτη στήλης: j ← ${j}.`, snap(r, j <= 4 ? j : 4, undefined, `Γραμμή ${r}: j ← ${j}`)));
          const canRead = j <= 4;
          steps.push(makeMatrixStep(10, canRead ? 'true' : 'false', { i: r, j, x }, [], canRead ? `ΑΝ j (${j}) <= 4 → ΑΛΗΘΗΣ: Διαβάζεται η επόμενη τιμή.` : `ΑΝ j (${j}) <= 4 → ΨΕΥΔΗΣ: Η γραμμή ${r} γέμισε.`, snap(r, canRead ? j : 4, undefined, canRead ? 'Έλεγχος j <= 4: ΑΛΗΘΗΣ' : `Γραμμή ${r} πλήρης`)));
          if (canRead && ptr < stream.length) {
            x = stream[ptr++];
            steps.push(makeMatrixStep(11, 'neutral', { i: r, j, x }, [], `ΔΙΑΒΑΣΕ x: Επόμενη τιμή x = ${x}.`, snap(r, j, (rr, cc, v) => (rr === r && cc === j ? 'compare' : baseSt(v)), `Διαβάστηκε x = ${x}`)));
          }
          steps.push(makeMatrixStep(13, 'neutral', { i: r, j, x }, [], 'Τέλος επανάληψης ΟΣΟ — επανέλεγχος συνθήκης.', snap(r, j <= 4 ? j : 4, undefined, `Επανέλεγχος ΟΣΟ (j=${j}, x=${x})`)));
        }

        steps.push(
          makeMatrixStep(
            7,
            'false',
            { i: r, j, x },
            [],
            j <= 4
              ? `Γραμμή ${r}: Δόθηκε ο φρουρός x = -1! Τερματίζει το ΟΣΟ και συμπληρώνονται με 0 οι στήλες ${j}..4.`
              : `Γραμμή ${r}: j = ${j} > 4 → Τερματίζει το ΟΣΟ (η γραμμή είναι πλήρης).`,
            snap(r, j <= 4 ? j : 4, (rr, cc, v) => (j <= 4 && rr === r && cc >= j ? 'compare' : baseSt(v)), j <= 4 ? `Φρουρός -1 στη γραμμή ${r}: μηδενισμός ${j}..4` : `Γραμμή ${r}: πλήρης`)
          )
        );

        if (j <= 4) {
          for (let k = j; k <= 4; k++) {
            steps.push(makeMatrixStep(14, 'true', { i: r, k }, [], `Βρόχος μηδενισμού: k ← ${k} (έως 4).`, snap(r, k, (rr, cc, v) => (rr === r && cc === k ? 'compare' : baseSt(v)), `Θέση Α[${r}, ${k}]`)));
            grid[r - 1][k - 1] = 0;
            steps.push(makeMatrixStep(15, 'neutral', { i: r, k, [`Α[${r},${k}]`]: 0 }, [], `Μηδενισμός υπολοίπου: Α[${r}, ${k}] ← 0.`, snap(r, k, (rr, cc, v) => (rr === r && cc === k ? 'active' : baseSt(v)), `Α[${r}, ${k}] ← 0 (αχρησιμοποίητη θέση)`)));
            steps.push(makeMatrixStep(16, 'neutral', { i: r, k }, [], k < 4 ? `Επόμενη κενή θέση k = ${k + 1}.` : `Τέλος μηδενισμού γραμμής ${r}.`, snap(r, k, undefined, `Μηδενίστηκε το Α[${r}, ${k}]`)));
          }
        } else {
          steps.push(makeMatrixStep(14, 'false', { i: r, j }, [], `ΓΙΑ k ΑΠΟ ${j} ΜΕΧΡΙ 4: Δεν εκτελείται (η γραμμή ${r} είναι πλήρης).`, snap(r, undefined, undefined, `Γραμμή ${r}: καμία κενή θέση`)));
        }
        steps.push(makeMatrixStep(17, 'neutral', { i: r }, [], r < 3 ? `Ολοκληρώθηκε η γραμμή ${r}.` : 'Ολοκληρώθηκαν και οι 3 γραμμές.', snap(r, undefined, undefined, `Τέλος γραμμής ${r}`)));
      }

      steps.push({
        lineIndex: 18,
        stateKind: 'true',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { i: 3, Κατάσταση: 'Έτοιμος' },
        outputs: [],
        explanation: 'Ολοκληρώθηκε η μερική καταχώριση: όλες οι κενές θέσεις κάθε γραμμής έχουν τιμή 0.',
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: grid.map((row) => [...row]),
          rowLabels: ['Μαθ.1', 'Μαθ.2', 'Μαθ.3'],
          mode: 'input',
          statusFn: (_rr, _cc, v) => (v === 0 ? 'discarded' : 'sorted'),
          statusText: 'Μερική καταχώριση ολοκληρώθηκε (κενές θέσεις = 0)',
        }),
      });
      return steps;
    },
  },
];

export const MATRIX_INPUT_UNIT: UnitContent = {
  id: 'matrix-input',
  shortTitle: 'Καταχώριση τιμών (2D)',
  title: 'Καταχώριση Τιμών σε Δισδιάστατο Πίνακα',
  subtitle:
    'Ανάγνωση δεδομένων (ΔΙΑΒΑΣΕ Α[i, j]) κατά γραμμές ή στήλες, συμπλήρωση με τύπους, έλεγχος εγκυρότητας εισόδου και κατασκευή ανάστροφου πίνακα.',
  syntaxTitle: '1. Καταχώριση Με ΔΙΑΒΑΣΕ ή Εκχώρηση',
  syntaxCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ
  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν
    ΔΙΑΒΑΣΕ Α[i, j]
  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Η καταχώριση τιμών σε δισδιάστατο πίνακα γίνεται είτε από το πληκτρολόγιο/είσοδο με ΔΙΑΒΑΣΕ Α[i, j] είτε υπολογιστικά με εκχώρηση (π.χ. μοναδιαίος πίνακας, προπαίδεια, ανάστροφος). Όταν οι τιμές πρέπει να πληρούν περιορισμούς (π.χ. βαθμοί 0..20), τοποθετούμε βρόχο ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ ... ΜΕΧΡΙΣ_ΟΤΟΥ μέσα στον εσωτερικό βρόχο.',
  secondaryTheory: {
    title: '2. Συνηθισμένα Μοτίβα Καταχώρισης 2D Πινάκων',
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
        cells: ['Μερική καταχώριση γραμμής', 'ΟΣΟ j <= Ν ΚΑΙ x <> -1 ... + ΓΙΑ k ΑΠΟ j ΜΕΧΡΙ Ν', 'Εισαγωγή έως Ν τιμών ανά γραμμή και μηδενισμός υπολοίπου'],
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
      goodCode: `! Α[2, 3] → Β[3, 2]\nΒ[j, i] ← Α[i, j]`,
    },
    {
      title: 'Παγίδα 3: Σύνταξη ελέγχου εγκυρότητας έξω από τους βρόχους',
      description:
        'Το ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ ... ΜΕΧΡΙΣ_ΟΤΟΥ μπαίνει ΜΕΣΑ στον βρόχο των i, j, ώστε αν δοθεί λάθος τιμή να ξαναδιαβαστεί μόνο το συγκεκριμένο κελί.',
      badCode: `ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 2\n    ΔΙΑΒΑΣΕ Β[i, j]`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 2\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3\n    ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n      ΔΙΑΒΑΣΕ Β[i, j]\n    ΜΕΧΡΙΣ_ΟΤΟΥ Β[i, j] >= 0 ΚΑΙ Β[i, j] <= 20\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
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
