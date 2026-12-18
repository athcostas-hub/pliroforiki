import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { buildMatrixState, makeMatrixStep, MATRIX_DUMMY_PATH } from './matrixHelpers';

const SUM_EXAMPLES: CodeExample[] = [
  {
    id: 'mat-sum-rows',
    title: 'Άθροισμα κάθε γραμμής',
    summary: 'Μηδενισμός του σ ← 0 πριν τον εσωτερικό βρόχο j και εμφάνιση/αποθήκευση ΣΓ[i].',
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
      '    σ ← 0',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      σ ← σ + Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΣΓ[i] ← σ',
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
          explanation: 'Υπολογισμός αθροίσματος κάθε γραμμής ξεχωριστά στον παράλληλο πίνακα ΣΓ[3].',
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

      const snap = (r?: number, c?: number, statusFn?: (rr: number, cc: number) => 'sorted' | 'active' | 'found' | 'compare' | 'default', text = 'Άθροισμα γραμμών') =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: r,
          activeCol: c,
          mode: 'aggregate',
          rowSummaries: [...rowSums],
          rowSummaryLabel: 'ΣΓ[i]',
          statusFn,
          statusText: text,
        });
      for (let r = 1; r <= 3; r++) {
        steps.push(makeMatrixStep(4, 'true', { i: r, j: '?', σ: '?' }, [...outs], `Εξωτερικός βρόχος: i ← ${r}.`, snap(r, undefined, (rr) => (rr < r ? 'sorted' : 'default'), `Γραμμή i = ${r}`)));
        let s = 0;
        rowSums[r - 1] = 0;
        steps.push(makeMatrixStep(5, 'neutral', { i: r, j: '?', σ: 0 }, [...outs], `Γραμμή i = ${r}: Υποχρεωτικός μηδενισμός σ ← 0 πριν ξεκινήσει το άθροισμα της γραμμής.`, snap(r, undefined, (rr) => (rr < r ? 'sorted' : rr === r ? 'active' : 'default'), `Μηδενισμός σ ← 0 για τη γραμμή ${r}`), 'node-prep'));

        for (let c = 1; c <= 4; c++) {
          steps.push(makeMatrixStep(6, 'true', { i: r, j: c, σ: s }, [...outs], `Εσωτερικός βρόχος: j ← ${c}.`, snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === c ? 'compare' : rr === r && cc < c ? 'found' : 'default'), `Θέση Α[${r}, ${c}]`)));
          const val = mat[r - 1][c - 1];
          s += val;
          rowSums[r - 1] = s;
          steps.push(makeMatrixStep(7, 'true', { i: r, j: c, 'Α[i,j]': val, σ: s }, [...outs], `σ ← ${s - val} + Α[${r}, ${c}] (${val}) = ${s}.`, snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === c ? 'active' : rr === r && cc < c ? 'found' : 'default'), `Γραμμή ${r}: μερικό άθροισμα σ = ${s}`)));
          steps.push(makeMatrixStep(8, 'neutral', { i: r, j: c, σ: s }, [...outs], c < 4 ? `Τέλος βήματος j = ${c}.` : `Ολοκληρώθηκε το άθροισμα της γραμμής ${r}.`, snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc <= c ? 'found' : 'default'), `Γραμμή ${r}: σ = ${s}`)));
        }

        steps.push(makeMatrixStep(9, 'true', { i: r, σ: s, [`ΣΓ[${r}]`]: s }, [...outs], `Αποθήκευση στον παράλληλο πίνακα: ΣΓ[${r}] ← ${s}.`, snap(r, undefined, (rr) => (rr <= r ? 'sorted' : 'default'), `ΣΓ[${r}] ← ${s}`)));
        outs.push(`${r} ${s}`);
        steps.push(makeMatrixStep(10, 'true', { i: r, [`ΣΓ[${r}]`]: s }, [...outs], `ΓΡΑΨΕ ${r}, ΣΓ[${r}]: Εμφανίζεται το άθροισμα ${s}.`, snap(r, undefined, (rr) => (rr <= r ? 'sorted' : 'default'), `Ολοκλήρωση γραμμής ${r}: ΣΓ[${r}] = ${s}`), 'node-out'));
        steps.push(makeMatrixStep(11, 'neutral', { i: r, [`ΣΓ[${r}]`]: s }, [...outs], r < 3 ? `Τέλος γραμμής ${r}. Επόμενη γραμμή ${r + 1}.` : 'Ολοκληρώθηκαν και οι 3 γραμμές.', snap(r, undefined, (rr) => (rr <= r ? 'sorted' : 'default'), `Τέλος γραμμής ${r}`)));
      }
      steps.push(makeMatrixStep(12, 'neutral', { ΣΓ1: rowSums[0], ΣΓ2: rowSums[1], ΣΓ3: rowSums[2] }, [...outs], `ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Αθροίσματα γραμμών ΣΓ = [${rowSums.join(', ')}].`, snap(undefined, undefined, () => 'sorted', `Ολοκλήρωση ΣΓ = [${rowSums.join(', ')}]`), 'node-end'));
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
      '    σ ← 0',
      '    ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      σ ← σ + Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΣΣ[j] ← σ',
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
            statusText: 'Έτοιμος υπολογισμός ΣΣ[4] ανά στήλη',
          }),
        },
      ];

      const snap = (r?: number, c?: number, statusFn?: (rr: number, cc: number) => 'sorted' | 'active' | 'found' | 'compare' | 'default', text = 'Άθροισμα στηλών') =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: r,
          activeCol: c,
          mode: 'aggregate',
          colSummaries: [...colSums],
          colSummaryLabel: 'ΣΣ[j]',
          statusFn,
          statusText: text,
        });
      for (let c = 1; c <= 4; c++) {
        steps.push(makeMatrixStep(4, 'true', { j: c, i: '?', σ: '?' }, [], `Εξωτερικός βρόχος: j ← ${c}.`, snap(undefined, c, (_rr, cc) => (cc < c ? 'sorted' : 'default'), `Στήλη j = ${c}`)));
        let s = 0;
        colSums[c - 1] = 0;
        steps.push(makeMatrixStep(5, 'neutral', { j: c, i: '?', σ: 0 }, [], `Στήλη j = ${c}: Μηδενισμός σ ← 0.`, snap(undefined, c, (_rr, cc) => (cc < c ? 'sorted' : cc === c ? 'active' : 'default'), `Μηδενισμός σ ← 0 για στήλη ${c}`), 'node-prep'));
        for (let r = 1; r <= 3; r++) {
          steps.push(makeMatrixStep(6, 'true', { j: c, i: r, σ: s }, [], `Εσωτερικός βρόχος: i ← ${r}.`, snap(r, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === r ? 'compare' : cc === c && rr < r ? 'found' : 'default'), `Θέση Α[${r}, ${c}]`)));
          const val = mat[r - 1][c - 1];
          s += val;
          colSums[c - 1] = s;
          steps.push(makeMatrixStep(7, 'true', { j: c, i: r, 'Α[i,j]': val, σ: s }, [], `σ ← ${s - val} + Α[${r}, ${c}] (${val}) = ${s}.`, snap(r, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === r ? 'active' : cc === c && rr < r ? 'found' : 'default'), `Στήλη ${c}: μερικό άθροισμα σ = ${s}`)));
          steps.push(makeMatrixStep(8, 'neutral', { j: c, i: r, σ: s }, [], r < 3 ? `Τέλος βήματος i = ${r}.` : `Τέλος γραμμών στήλης ${c}.`, snap(r, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr <= r ? 'found' : 'default'), `Στήλη ${c}: σ = ${s}`)));
        }
        steps.push(makeMatrixStep(9, 'true', { j: c, σ: s, [`ΣΣ[${c}]`]: s }, [], `Αποθήκευση: ΣΣ[${c}] ← ${s}.`, snap(undefined, c, (_rr, cc) => (cc <= c ? 'sorted' : 'default'), `ΣΣ[${c}] ← ${s}`)));
        steps.push(makeMatrixStep(10, 'neutral', { j: c, [`ΣΣ[${c}]`]: s }, [], c < 4 ? `Τέλος στήλης ${c}. Επόμενη στήλη ${c + 1}.` : 'Ολοκληρώθηκαν και οι 4 στήλες.', snap(undefined, c, (_rr, cc) => (cc <= c ? 'sorted' : 'default'), `Τέλος στήλης ${c}`)));
      }
      steps.push(makeMatrixStep(11, 'true', { ΣΣ1: colSums[0], ΣΣ2: colSums[1], ΣΣ3: colSums[2], ΣΣ4: colSums[3] }, [colSums.join(' ')], `ΓΡΑΨΕ ΣΣ: Τα αθροίσματα των 4 στηλών είναι ${colSums.join(', ')}.`, snap(undefined, undefined, () => 'sorted', `Ολοκλήρωση ΣΣ = [${colSums.join(', ')}]`), 'node-out'));
      steps.push(makeMatrixStep(12, 'neutral', { ΣΣ1: colSums[0], ΣΣ2: colSums[1], ΣΣ3: colSums[2], ΣΣ4: colSums[3] }, [colSums.join(' ')], 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο υπολογισμός αθροισμάτων ανά στήλη ολοκληρώθηκε.', snap(undefined, undefined, () => 'sorted', `Ολοκλήρωση ΣΣ = [${colSums.join(', ')}]`), 'node-end'));
      return steps;
    },
  },
  {
    id: 'mat-sum-total',
    title: 'Γενικό άθροισμα πίνακα',
    summary: 'Μηδενισμός του σ ← 0 ΜΙΑ φορά έξω από τους δύο βρόχους για συνολικό άθροισμα.',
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
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      σ ← σ + Α[i, j]',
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
      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare', text = `Συνολικό σ = ${sum}`) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: r,
          activeCol: c,
          mode: 'aggregate',
          statusFn: (rr, cc) => (cellSt && rr === r && cc === c ? cellSt : visited.has(`${rr}-${cc}`) ? 'found' : 'default'),
          statusText: text,
          stats: [{ label: 'Συνολικό σ', value: sum }],
        });
      const steps: SimStep[] = [
        makeMatrixStep(3, 'neutral', { σ: '?' }, [], 'ΑΡΧΗ: Εκκίνηση υπολογισμού γενικού αθροίσματος όλων των στοιχείων.', snap(undefined, undefined, undefined, 'Έναρξη προγράμματος'), 'node-start'),
        makeMatrixStep(4, 'neutral', { σ: 0 }, [], 'σ ← 0 έξω από τον εξωτερικό βρόχο (αθροίζει και τα 9 στοιχεία μαζί).', snap(undefined, undefined, undefined, 'σ ← 0 (συνολικός συσσωρευτής)'), 'node-prep'),
      ];
      for (let r = 1; r <= 3; r++) {
        steps.push(makeMatrixStep(5, 'true', { i: r, j: '?', σ: sum }, [], `Εξωτερικός βρόχος: i ← ${r}.`, snap(r, undefined, undefined, `Γραμμή i = ${r}`)));
        for (let c = 1; c <= 3; c++) {
          steps.push(makeMatrixStep(6, 'true', { i: r, j: c, σ: sum }, [], `Εσωτερικός βρόχος: j ← ${c}.`, snap(r, c, 'compare', `Θέση Α[${r}, ${c}]`)));
          const val = mat[r - 1][c - 1];
          sum += val;
          visited.add(`${r}-${c}`);
          steps.push(makeMatrixStep(7, 'true', { i: r, j: c, 'Α[i,j]': val, σ: sum }, [], `σ ← ${sum - val} + Α[${r}, ${c}] (${val}) = ${sum}.`, snap(r, c, 'active', `Προστέθηκε Α[${r},${c}]=${val} → σ = ${sum}`)));
          steps.push(makeMatrixStep(8, 'neutral', { i: r, j: c, σ: sum }, [], c < 3 ? `Τέλος βήματος j = ${c}.` : `Τέλος στηλών γραμμής ${r}.`, snap(r, c, undefined, `σ = ${sum}`)));
        }
        steps.push(makeMatrixStep(9, 'neutral', { i: r, j: 3, σ: sum }, [], r < 3 ? `Τέλος γραμμής ${r}.` : 'Ολοκληρώθηκαν και οι 3 γραμμές.', snap(r, undefined, undefined, `Τέλος γραμμής ${r}`)));
      }
      steps.push(makeMatrixStep(10, 'true', { σ: sum }, [String(sum)], `ΓΡΑΨΕ σ: Το γενικό άθροισμα όλων των στοιχείων είναι ${sum}.`, buildMatrixState({ arrayName: 'Α', values: mat, mode: 'aggregate', statusFn: () => 'sorted', statusText: `Γενικό άθροισμα σ = ${sum}`, stats: [{ label: 'Συνολικό σ', value: sum }] }), 'node-out'));
      steps.push(makeMatrixStep(11, 'neutral', { σ: sum }, [String(sum)], 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο υπολογισμός ολοκληρώθηκε.', buildMatrixState({ arrayName: 'Α', values: mat, mode: 'aggregate', statusFn: () => 'sorted', statusText: `Γενικό άθροισμα σ = ${sum}`, stats: [{ label: 'Συνολικό σ', value: sum }] }), 'node-end'));
      return steps;
    },
  },
  {
    id: 'mat-sum-main-diag',
    title: 'Άθροισμα κύριας διαγωνίου',
    summary: 'Άθροισμα Α[i, i] με ένα μόνο βρόχο ΓΙΑ.',
    inputsSpec: [{ name: 'βήμα', min: 1, max: 10, step: 1 }],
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
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    σ ← σ + Α[i, i]',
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
      const snap = (i?: number, cellSt?: 'active' | 'compare' | 'found', text = 'Κύρια διαγώνιος') =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: i,
          activeCol: i,
          highlightPattern: 'main-diag',
          mode: 'aggregate',
          statusFn: (r, c) =>
            i && cellSt && r === i && c === i ? cellSt : i && r === c && r < i ? 'found' : r !== c ? 'discarded' : 'default',
          statusText: text,
          stats: [{ label: 'Άθροισμα σ', value: sum }],
        });
      const steps: SimStep[] = [
        makeMatrixStep(3, 'neutral', { σ: '?', i: '?' }, [], 'ΑΡΧΗ: Εκκίνηση αθροίσματος κύριας διαγωνίου Α[i, i].', snap(undefined, undefined, 'Έναρξη προγράμματος'), 'node-start'),
        makeMatrixStep(4, 'neutral', { σ: 0, i: '?' }, [], 'σ ← 0: Αθροίζουμε μόνο τα 4 στοιχεία της κύριας διαγωνίου Α[i, i].', snap(undefined, undefined, 'Κύρια διαγώνιος: Α[1,1], Α[2,2], Α[3,3], Α[4,4]'), 'node-prep'),
      ];
      for (let i = 1; i <= 4; i++) {
        steps.push(makeMatrixStep(5, 'true', { i, σ: sum }, [], `Βρόχος διαγωνίου: i ← ${i}.`, snap(i, 'compare', `Επιλογή Α[${i}, ${i}]`)));
        const val = mat[i - 1][i - 1];
        sum += val;
        steps.push(makeMatrixStep(6, 'true', { i, 'Α[i,i]': val, σ: sum }, [], `σ ← ${sum - val} + Α[${i}, ${i}] (${val}) = ${sum}.`, snap(i, 'active', `i=${i}: σ = ${sum}`)));
        steps.push(makeMatrixStep(7, 'neutral', { i, σ: sum }, [], i < 4 ? `Τέλος βήματος i = ${i}.` : 'Ολοκληρώθηκαν τα 4 στοιχεία της διαγωνίου.', snap(i, 'found', `σ = ${sum}`)));
      }
      steps.push(makeMatrixStep(8, 'true', { σ: sum }, [String(sum)], `ΓΡΑΨΕ σ: Άθροισμα κύριας διαγωνίου = ${sum}.`, buildMatrixState({ arrayName: 'Α', values: mat, highlightPattern: 'main-diag', mode: 'aggregate', statusFn: (r, c) => (r === c ? 'sorted' : 'discarded'), statusText: `Άθροισμα κύριας διαγωνίου σ = ${sum}`, stats: [{ label: 'Άθροισμα σ', value: sum }] }), 'node-out'));
      steps.push(makeMatrixStep(9, 'neutral', { σ: sum }, [String(sum)], 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε ο υπολογισμός.', buildMatrixState({ arrayName: 'Α', values: mat, highlightPattern: 'main-diag', mode: 'aggregate', statusFn: (r, c) => (r === c ? 'sorted' : 'discarded'), statusText: `Άθροισμα κύριας διαγωνίου σ = ${sum}`, stats: [{ label: 'Άθροισμα σ', value: sum }] }), 'node-end'));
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
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    σ ← σ + Α[i, 4 - i + 1]',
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
      const snap = (i?: number, j?: number, cellSt?: 'active' | 'compare' | 'found', text = 'Δευτερεύουσα διαγώνιος') =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: i,
          activeCol: j,
          highlightPattern: 'sec-diag',
          mode: 'aggregate',
          statusFn: (r, c) =>
            i && j && cellSt && r === i && c === j ? cellSt : i && r + c === 5 && r < i ? 'found' : r + c !== 5 ? 'discarded' : 'default',
          statusText: text,
          stats: [{ label: 'Άθροισμα σ', value: sum }],
        });
      const steps: SimStep[] = [
        makeMatrixStep(3, 'neutral', { σ: '?' }, [], 'ΑΡΧΗ: Εκκίνηση αθροίσματος δευτερεύουσας διαγωνίου.', snap(undefined, undefined, undefined, 'Έναρξη προγράμματος'), 'node-start'),
        makeMatrixStep(4, 'neutral', { σ: 0 }, [], 'σ ← 0: Αθροίζονται τα στοιχεία όπου i + j = 5 (δηλ. j = 4 - i + 1).', snap(undefined, undefined, undefined, 'Δευτερεύουσα διαγώνιος: j = 4 - i + 1'), 'node-prep'),
      ];
      for (let i = 1; i <= 4; i++) {
        const j = 5 - i;
        steps.push(makeMatrixStep(5, 'true', { i, j, σ: sum }, [], `Βρόχος: i ← ${i} (αντίστοιχη στήλη 4 - ${i} + 1 = ${j}).`, snap(i, j, 'compare', `Επιλογή Α[${i}, ${j}]`)));
        const val = mat[i - 1][j - 1];
        sum += val;
        steps.push(makeMatrixStep(6, 'true', { i, j, 'Α[i,j]': val, σ: sum }, [], `i=${i} ⇒ Α[${i}, ${j}] = ${val}. Άθροισμα σ = ${sum}.`, snap(i, j, 'active', `Προστέθηκε Α[${i},${j}]=${val} → σ = ${sum}`)));
        steps.push(makeMatrixStep(7, 'neutral', { i, j, σ: sum }, [], i < 4 ? `Τέλος βήματος i = ${i}.` : 'Ολοκληρώθηκαν τα 4 στοιχεία της δευτερεύουσας διαγωνίου.', snap(i, j, 'found', `σ = ${sum}`)));
      }
      steps.push(makeMatrixStep(8, 'true', { σ: sum }, [String(sum)], `ΓΡΑΨΕ σ: Άθροισμα δευτερεύουσας διαγωνίου = ${sum}.`, buildMatrixState({ arrayName: 'Α', values: mat, highlightPattern: 'sec-diag', mode: 'aggregate', statusFn: (r, c) => (r + c === 5 ? 'sorted' : 'discarded'), statusText: `Συνολικό άθροισμα = ${sum}`, stats: [{ label: 'Άθροισμα σ', value: sum }] }), 'node-out'));
      steps.push(makeMatrixStep(9, 'neutral', { σ: sum }, [String(sum)], 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε ο υπολογισμός.', buildMatrixState({ arrayName: 'Α', values: mat, highlightPattern: 'sec-diag', mode: 'aggregate', statusFn: (r, c) => (r + c === 5 ? 'sorted' : 'discarded'), statusText: `Συνολικό άθροισμα = ${sum}`, stats: [{ label: 'Άθροισμα σ', value: sum }] }), 'node-end'));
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
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      ΑΝ i = 1 Ή i = 3 Ή j = 1 Ή j = 4 ΤΟΤΕ',
      '        σ ← σ + Α[i, j]',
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
      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare' | 'found' | 'discarded', text = 'Άθροισμα περιμέτρου') =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: r,
          activeCol: c,
          highlightPattern: 'border',
          mode: 'aggregate',
          statusFn: (rr, cc) => {
            if (cellSt && rr === r && cc === c) return cellSt;
            if (done.has(`${rr}-${cc}`)) return 'sorted';
            if (r && c && rr === 2 && (cc === 2 || cc === 3) && (rr < r || (rr === r && cc < c))) return 'discarded';
            return 'default';
          },
          statusText: text,
          stats: [{ label: 'Περίμετρος σ', value: sum }],
        });
      const steps: SimStep[] = [
        makeMatrixStep(3, 'neutral', { σ: '?' }, [], 'ΑΡΧΗ: Εκκίνηση υπολογισμού αθροίσματος περιμέτρου.', snap(undefined, undefined, undefined, 'Έναρξη προγράμματος'), 'node-start'),
        makeMatrixStep(4, 'neutral', { σ: 0 }, [], 'σ ← 0: Η συνθήκη Ή εγγυάται ότι κάθε γωνιακό κελί προστίθεται ακριβώς 1 φορά.', snap(undefined, undefined, undefined, 'Άθροισμα μόνο των περιμετρικών κελιών'), 'node-prep'),
      ];
      for (let r = 1; r <= 3; r++) {
        steps.push(makeMatrixStep(5, 'true', { i: r, j: '?', σ: sum }, [], `Εξωτερικός βρόχος: i ← ${r}.`, snap(r, undefined, undefined, `Γραμμή i = ${r}`)));
        for (let c = 1; c <= 4; c++) {
          steps.push(makeMatrixStep(6, 'true', { i: r, j: c, σ: sum }, [], `Εσωτερικός βρόχος: j ← ${c}.`, snap(r, c, 'active', `Θέση Α[${r}, ${c}]`)));
          const onBorder = r === 1 || r === 3 || c === 1 || c === 4;
          const val = mat[r - 1][c - 1];
          steps.push(makeMatrixStep(7, onBorder ? 'true' : 'false', { i: r, j: c, 'Α[i,j]': val, σ: sum }, [], onBorder ? `ΑΝ i=${r}, j=${c} στην περίμετρο → ΑΛΗΘΗΣ!` : `Α[${r}, ${c}] = ${val} εσωτερικό κελί → ΨΕΥΔΗΣ (παραλείπεται).`, snap(r, c, onBorder ? 'compare' : 'discarded', onBorder ? `Περιμετρικό κελί Α[${r},${c}]` : `Εσωτερικό κελί (${val}) αγνοείται`)));
          if (onBorder) {
            sum += val;
            done.add(`${r}-${c}`);
            steps.push(makeMatrixStep(8, 'true', { i: r, j: c, 'Α[i,j]': val, σ: sum }, [], `Α[${r}, ${c}] = ${val} στην περίμετρο → σ ← ${sum}.`, snap(r, c, 'found', `Περίμετρος +${val} → σ = ${sum}`)));
          }
          steps.push(makeMatrixStep(10, 'neutral', { i: r, j: c, σ: sum }, [], c < 4 ? `Τέλος βήματος j = ${c}.` : `Τέλος στηλών γραμμής ${r}.`, snap(r, c, undefined, `σ = ${sum}`)));
        }
        steps.push(makeMatrixStep(11, 'neutral', { i: r, j: 4, σ: sum }, [], r < 3 ? `Τέλος γραμμής ${r}.` : 'Ολοκληρώθηκαν και οι 3 γραμμές.', snap(r, undefined, undefined, `Τέλος γραμμής ${r}`)));
      }
      steps.push(makeMatrixStep(12, 'true', { σ: sum }, [String(sum)], `ΓΡΑΨΕ σ: Άθροισμα περιμέτρου = ${sum}.`, buildMatrixState({ arrayName: 'Α', values: mat, highlightPattern: 'border', mode: 'aggregate', statusFn: (r, c) => (r === 1 || r === 3 || c === 1 || c === 4 ? 'sorted' : 'discarded'), statusText: `Άθροισμα περιμέτρου = ${sum}`, stats: [{ label: 'Περίμετρος σ', value: sum }] }), 'node-out'));
      steps.push(makeMatrixStep(13, 'neutral', { σ: sum }, [String(sum)], 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε ο υπολογισμός περιμέτρου.', buildMatrixState({ arrayName: 'Α', values: mat, highlightPattern: 'border', mode: 'aggregate', statusFn: (r, c) => (r === 1 || r === 3 || c === 1 || c === 4 ? 'sorted' : 'discarded'), statusText: `Άθροισμα περιμέτρου = ${sum}`, stats: [{ label: 'Περίμετρος σ', value: sum }] }), 'node-end'));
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
      '    σ ← 0',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      ΑΝ Α[i, j] >= όριο ΤΟΤΕ',
      '        σ ← σ + Α[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    Σ[i] ← σ',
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
      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare' | 'found' | 'discarded', text = `Άθροισμα γραμμής για Α[i, j] >= ${limit}`) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: r,
          activeCol: c,
          mode: 'aggregate',
          rowSummaries: [...rowSums],
          rowSummaryLabel: 'Σ[i]',
          statusFn: (rr, cc) => {
            if (cellSt && rr === r && cc === c) return cellSt;
            if (accepted.has(`${rr}-${cc}`)) return 'sorted';
            if (r && c && (rr < r || (rr === r && cc < c))) return 'discarded';
            if (r && !c && rr < r) return 'discarded';
            return 'default';
          },
          statusText: text,
        });
      const steps: SimStep[] = [
        makeMatrixStep(3, 'neutral', { όριο: '?' }, [], 'ΑΡΧΗ: Εκκίνηση αθροίσματος γραμμής υπό συνθήκη.', snap(undefined, undefined, undefined, 'Έναρξη προγράμματος'), 'node-start'),
        makeMatrixStep(4, 'neutral', { όριο: limit }, [], `ΔΙΑΒΑΣΕ όριο = ${limit}: Προστίθενται ανά γραμμή μόνο όσα στοιχεία είναι >= ${limit}.`, snap(undefined, undefined, undefined, `Άθροισμα γραμμής για Α[i, j] >= ${limit}`), 'node-input'),
      ];
      for (let r = 1; r <= 3; r++) {
        steps.push(makeMatrixStep(5, 'true', { όριο: limit, i: r, j: '?', σ: '?' }, [], `Εξωτερικός βρόχος: i ← ${r}.`, snap(r, undefined, undefined, `Γραμμή i = ${r}`)));
        let s = 0;
        rowSums[r - 1] = 0;
        steps.push(makeMatrixStep(6, 'neutral', { όριο: limit, i: r, σ: 0 }, [], `Γραμμή ${r}: Μηδενισμός σ ← 0.`, snap(r, undefined, undefined, `Γραμμή ${r}: σ ← 0`)));
        for (let c = 1; c <= 4; c++) {
          steps.push(makeMatrixStep(7, 'true', { όριο: limit, i: r, j: c, σ: s }, [], `Εσωτερικός βρόχος: j ← ${c}.`, snap(r, c, 'active', `Θέση Α[${r}, ${c}]`)));
          const val = mat[r - 1][c - 1];
          const ok = val >= limit;
          steps.push(makeMatrixStep(8, ok ? 'true' : 'false', { όριο: limit, i: r, j: c, 'Α[i,j]': val, σ: s }, [], ok ? `ΑΝ Α[${r}, ${c}] (${val}) >= ${limit} → ΑΛΗΘΗΣ!` : `ΑΝ Α[${r}, ${c}] (${val}) < ${limit} → ΨΕΥΔΗΣ (παραλείπεται).`, snap(r, c, ok ? 'compare' : 'discarded', `Έλεγχος Α[${r},${c}]=${val} >= ${limit}`)));
          if (ok) {
            s += val;
            accepted.add(`${r}-${c}`);
            rowSums[r - 1] = s;
            steps.push(makeMatrixStep(9, 'true', { όριο: limit, i: r, j: c, 'Α[i,j]': val, σ: s }, [], `σ ← ${s - val} + ${val} = ${s}.`, snap(r, c, 'found', `Γραμμή ${r}: σ = ${s}`)));
          }
          steps.push(makeMatrixStep(11, 'neutral', { όριο: limit, i: r, j: c, σ: s }, [], c < 4 ? `Τέλος βήματος j = ${c}.` : `Τέλος στηλών γραμμής ${r}.`, snap(r, c, undefined, `Γραμμή ${r}: σ = ${s}`)));
        }
        steps.push(makeMatrixStep(12, 'true', { i: r, σ: s, [`Σ[${r}]`]: s }, [], `Αποθήκευση: Σ[${r}] ← ${s}.`, snap(r, undefined, undefined, `Σ[${r}] ← ${s}`)));
        steps.push(makeMatrixStep(13, 'neutral', { i: r, [`Σ[${r}]`]: s }, [], r < 3 ? `Τέλος γραμμής ${r}.` : 'Ολοκληρώθηκαν και οι 3 γραμμές.', snap(r, undefined, undefined, `Τέλος γραμμής ${r}`)));
      }
      steps.push({
        lineIndex: 14,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { Σ1: rowSums[0], Σ2: rowSums[1], Σ3: rowSums[2] },
        outputs: [],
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
    summary: 'Ταυτόχρονη ενημέρωση ΣΓ[i] ← ΣΓ[i] + Α[i, j] και ΣΣ[j] ← ΣΣ[j] + Α[i, j].',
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
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΣΓ[i] ← 0',
      '    ΣΣ[i] ← 0',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΣΓ[i] ← ΣΓ[i] + Α[i, j]',
      '      ΣΣ[j] ← ΣΣ[j] + Α[i, j]',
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
      const sgInit: Array<string | number> = ['?', '?', '?'];
      const ssInit: Array<string | number> = ['?', '?', '?'];
      const snap = (r?: number, c?: number, cellSt?: 'active' | 'compare', rowSumArr: Array<string | number> = sg, colSumArr: Array<string | number> = ss, text = 'Αθροίσματα σε 1 πέρασμα') =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: r,
          activeCol: c,
          mode: 'aggregate',
          rowSummaries: [...rowSumArr],
          rowSummaryLabel: 'ΣΓ[i]',
          colSummaries: [...colSumArr],
          colSummaryLabel: 'ΣΣ[j]',
          statusFn: (rr, cc) => (cellSt && rr === r && cc === c ? cellSt : visited.has(`${rr}-${cc}`) ? 'found' : 'default'),
          statusText: text,
        });
      const steps: SimStep[] = [
        makeMatrixStep(3, 'neutral', { ΣΓ: '?,?,?', ΣΣ: '?,?,?' }, [], 'ΑΡΧΗ: Πρώτα μηδενίζουμε τους πίνακες ΣΓ[3] και ΣΣ[3].', snap(undefined, undefined, undefined, sgInit, ssInit, 'Έναρξη προγράμματος'), 'node-start'),
      ];
      for (let i = 1; i <= 3; i++) {
        steps.push(makeMatrixStep(4, 'true', { i, ΣΓ: sgInit.join(','), ΣΣ: ssInit.join(',') }, [], `Βρόχος μηδενισμού: i ← ${i}.`, snap(i, undefined, undefined, sgInit, ssInit, `Μηδενισμός θέσης ${i}`)));
        sgInit[i - 1] = 0;
        steps.push(makeMatrixStep(5, 'neutral', { i, [`ΣΓ[${i}]`]: 0 }, [], `Μηδενισμός ΣΓ[${i}] ← 0.`, snap(i, undefined, undefined, sgInit, ssInit, `ΣΓ[${i}] ← 0`)));
        ssInit[i - 1] = 0;
        steps.push(makeMatrixStep(6, 'neutral', { i, [`ΣΣ[${i}]`]: 0 }, [], `Μηδενισμός ΣΣ[${i}] ← 0.`, snap(undefined, i, undefined, sgInit, ssInit, `ΣΣ[${i}] ← 0`)));
        steps.push(makeMatrixStep(7, 'neutral', { i }, [], i < 3 ? `Επόμενο i = ${i + 1}.` : 'Όλα τα ΣΓ και ΣΣ αρχικοποιήθηκαν στο 0.', snap(undefined, undefined, undefined, sgInit, ssInit, 'Τέλος μηδενισμού')));
      }
      for (let r = 1; r <= 3; r++) {
        steps.push(makeMatrixStep(8, 'true', { i: r, j: '?' }, [], `Εξωτερικός βρόχος: i ← ${r}.`, snap(r, undefined, undefined, sg, ss, `Γραμμή i = ${r}`)));
        for (let c = 1; c <= 3; c++) {
          steps.push(makeMatrixStep(9, 'true', { i: r, j: c }, [], `Εσωτερικός βρόχος: j ← ${c}.`, snap(r, c, 'compare', sg, ss, `Θέση Α[${r}, ${c}]`)));
          const val = mat[r - 1][c - 1];
          sg[r - 1] += val;
          steps.push(makeMatrixStep(10, 'true', { i: r, j: c, 'Α[i,j]': val, [`ΣΓ[${r}]`]: sg[r - 1], [`ΣΣ[${c}]`]: ss[c - 1] }, [], `Ενημέρωση γραμμής: ΣΓ[${r}] ← ΣΓ[${r}] + ${val} = ${sg[r - 1]}.`, snap(r, c, 'active', sg, ss, `ΣΓ[${r}] = ${sg[r - 1]}`)));
          ss[c - 1] += val;
          visited.add(`${r}-${c}`);
          steps.push(makeMatrixStep(11, 'true', { i: r, j: c, 'Α[i,j]': val, [`ΣΓ[${r}]`]: sg[r - 1], [`ΣΣ[${c}]`]: ss[c - 1] }, [], `Ενημέρωση στήλης: ΣΣ[${c}] ← ΣΣ[${c}] + ${val} = ${ss[c - 1]}.`, snap(r, c, 'active', sg, ss, `ΣΓ[${r}]=${sg[r - 1]} & ΣΣ[${c}]=${ss[c - 1]}`)));
          steps.push(makeMatrixStep(12, 'neutral', { i: r, j: c }, [], c < 3 ? `Τέλος βήματος j = ${c}.` : `Τέλος στηλών γραμμής ${r}.`, snap(r, c, undefined, sg, ss, `Ολοκλήρωση Α[${r}, ${c}]`)));
        }
        steps.push(makeMatrixStep(13, 'neutral', { i: r, j: 3 }, [], r < 3 ? `Τέλος γραμμής ${r}.` : 'Ολοκληρώθηκαν και οι 3 γραμμές.', snap(r, undefined, undefined, sg, ss, `Τέλος γραμμής ${r}`)));
      }
      steps.push({
        lineIndex: 14,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { ΣΓ: sg.join(','), ΣΣ: ss.join(',') },
        outputs: [],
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
  syntaxTitle: '1. Ο Χρυσός Κανόνας του Μηδενισμού (σ ← 0)',
  syntaxCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ
  σ ← 0                    ! ΜΕΣΑ στον εξωτερικό, ΕΞΩ από τον εσωτερικό
  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν
    σ ← σ + Α[i, j]
  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
  ΣΓ[i] ← σ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Η θέση της εντολής σ ← 0 καθορίζει τι αθροίζουμε: (α) Για ΓΕΝΙΚΟ άθροισμα μπαίνει ΜΙΑ φορά έξω από τους δύο βρόχους. (β) Για άθροισμα ΑΝΑ ΓΡΑΜΜΗ μπαίνει μέσα στο ΓΙΑ i και πριν το ΓΙΑ j, ώστε να μηδενίζεται στην αρχή κάθε γραμμής. (γ) Για άθροισμα ΑΝΑ ΣΤΗΛΗ το ΓΙΑ j γίνεται εξωτερικός βρόχος και το σ ← 0 μπαίνει αμέσως μετά το ΓΙΑ j.',
  secondaryTheory: {
    title: '2. Σύγκριση Τοποθέτησης της Αρχικοποίησης σ ← 0',
    headers: ['Ζητούμενο Άθροισμα', 'Εξωτερικός Βρόχος', 'Θέση του σ ← 0'],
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
        cells: ['Όλων ταυτόχρονα (ΣΓ, ΣΣ)', 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ', 'Μηδενισμός πινάκων ΣΓ[i]←0, ΣΣ[j]←0 πριν το διπλό βρόχο'],
        monoColumns: [1],
      },
    ],
  },
  examples: SUM_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: σ ← 0 έξω από το ΓΙΑ i σε άθροισμα γραμμής',
      description:
        'Αν μηδενίσουμε το σ μόνο στην αρχή πριν το ΓΙΑ i, το σ θα συσσωρεύει και τις προηγούμενες γραμμές (αθροιστικό άθροισμα, όχι άθροισμα κάθε γραμμής).',
      badCode: `σ ← 0\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    σ ← σ + Α[i, j]\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\n  ΣΓ[i] ← σ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  σ ← 0\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    σ ← σ + Α[i, j]\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\n  ΣΓ[i] ← σ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: σ ← 0 μέσα στον εσωτερικό βρόχο',
      description:
        'Αν μπει μέσα στο ΓΙΑ j, το σ μηδενίζεται σε κάθε κελί και χάνει όλα τα προηγούμενα στοιχεία της γραμμής.',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    σ ← 0\n    σ ← σ + Α[i, j]\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  σ ← 0\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    σ ← σ + Α[i, j]\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 3: Μη αρχικοποίηση των ΣΓ[i] / ΣΣ[j] στον 1-pass αλγόριθμο',
      description:
        'Όταν γράφουμε ΣΣ[j] ← ΣΣ[j] + Α[i, j], πρέπει ΟΠΩΣΔΗΠΟΤΕ πριν τον διπλό βρόχο να έχουμε θέσει ΣΣ[j] ← 0 για όλα τα j.',
      badCode: `! Χωρίς ΣΣ[j] ← 0\nΣΣ[j] ← ΣΣ[j] + Α[i, j]`,
      goodCode: `ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΣΣ[j] ← 0\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\n...\nΣΣ[j] ← ΣΣ[j] + Α[i, j]`,
    },
    {
      title: 'Παγίδα 4: Λάθος συνθήκη περιμέτρου με ΚΑΙ αντί Ή',
      description:
        'Τα στοιχεία της περιμέτρου βρίσκονται στην 1η ή τελευταία γραμμή Ή στην 1η ή τελευταία στήλη (όχι ΚΑΙ τα τέσσερα ταυτόχρονα).',
      badCode: `ΑΝ i = 1 ΚΑΙ i = Μ ΚΑΙ j = 1 ΚΑΙ j = Ν ΤΟΤΕ\n  σ ← σ + Α[i, j]\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ i = 1 Ή i = Μ Ή j = 1 Ή j = Ν ΤΟΤΕ\n  σ ← σ + Α[i, j]\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 5: Ανάποδες διαστάσεις στους βοηθητικούς πίνακες ΣΓ και ΣΣ',
      description:
        'Σε ορθογώνιο πίνακα Α[Μ, Ν], τα αθροίσματα γραμμών αποθηκεύονται σε ΣΓ[Μ] (πλήθος Μ) και τα αθροίσματα στηλών σε ΣΣ[Ν] (πλήθος Ν).',
      badCode: `! Α[10, 4]:\nΑΚΕΡΑΙΕΣ: ΣΓ[4], ΣΣ[10]`,
      goodCode: `! Α[10, 4] → 10 γραμμές, 4 στήλες:\nΑΚΕΡΑΙΕΣ: ΣΓ[10], ΣΣ[4]`,
    },
  ],
};
