import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { buildMatrixState, MATRIX_DUMMY_PATH } from './matrixHelpers';

const MIN_EXAMPLES: CodeExample[] = [
  {
    id: 'mat-min-rows',
    title: 'Ελάχιστο κάθε γραμμής',
    summary: 'Αρχικοποίηση μικ ← Α[i, 1] και έλεγχος Α[i, j] < μικ για j = 2..4.',
    inputsSpec: [{ name: 'έκπτωση', min: 0, max: 15, step: 5 }],
    presets: [
      { label: 'βασικά δεδομένα', values: { έκπτωση: 0 } },
      { label: 'μείωση 10', values: { έκπτωση: 10 } },
      { label: 'μείωση 15', values: { έκπτωση: 15 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ελάχιστο_Γραμμών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], ΜΝ[3], i, j, μικ',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    μικ ← Α[i, 1]',
      '    ΓΙΑ j ΑΠΟ 2 ΜΕΧΡΙ 4',
      '      ΑΝ Α[i, j] < μικ ΤΟΤΕ',
      '        μικ ← Α[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΜΝ[i] ← μικ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ ΜΝ[1], ΜΝ[2], ΜΝ[3]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 4]', out: 'ΜΝ[i]' },
    buildSteps(values) {
      const d = Math.trunc(values.έκπτωση ?? 0);
      const mat = [
        [32, 18, 25 - d, 29],
        [24, 30, 14, 21],
        [19, 27, 22, 12],
      ];
      const minArr: Array<string | number> = ['?', '?', '?'];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?', μικ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Σε κάθε γραμμή θέτουμε μικ ← Α[i, 1] και ελέγχουμε j = 2..4.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            rowSummaries: [...minArr],
            rowSummaryLabel: 'ΜΝ[i]',
            statusText: 'Εύρεση ελάχιστης τιμής κάθε γραμμής',
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        let curMin = mat[r - 1][0];
        let bestC = 1;
        minArr[r - 1] = curMin;
        steps.push({
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: r, j: 1, 'Α[i,1]': curMin, μικ: curMin },
          outputs: [],
          explanation: `Γραμμή ${r}: μικ ← Α[${r}, 1] = ${curMin}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: r,
            activeCol: 1,
            mode: 'aggregate',
            rowSummaries: [...minArr],
            rowSummaryLabel: 'ΜΝ[i]',
            statusFn: (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === 1 ? 'found' : 'default'),
            statusText: `Γραμμή ${r}: αρχικό min = ${curMin}`,
          }),
        });
        for (let c = 2; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          const beat = val < curMin;
          if (beat) {
            curMin = val;
            bestC = c;
            minArr[r - 1] = curMin;
          }
          steps.push({
            lineIndex: beat ? 8 : 7,
            stateKind: beat ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val, μικ: curMin },
            outputs: [],
            explanation: beat
              ? `Α[${r}, ${c}]=${val} < μικ → Νέο ελάχιστο ${curMin}!`
              : `Α[${r}, ${c}]=${val} >= ${curMin}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              rowSummaries: [...minArr],
              rowSummaryLabel: 'ΜΝ[i]',
              statusFn: (rr, cc) =>
                rr < r ? 'sorted' : rr === r && cc === bestC ? 'found' : rr === r && cc === c ? 'compare' : 'default',
              statusText: `Γραμμή ${r}: τρέχον min = ${curMin}`,
            }),
          });
        }
      }
      steps.push({
        lineIndex: 13,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { ΜΝ: minArr.join(', ') },
        outputs: [minArr.join(' ')],
        explanation: `ΓΡΑΨΕ ΜΝ: Ελάχιστα ανά γραμμή = [${minArr.join(', ')}].`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          mode: 'aggregate',
          rowSummaries: [...minArr],
          rowSummaryLabel: 'ΜΝ[i]',
          statusFn: (r, c) => (mat[r - 1][c - 1] === minArr[r - 1] ? 'sorted' : 'default'),
          statusText: `ΜΝ = [${minArr.join(', ')}]`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-min-cols',
    title: 'Ελάχιστο κάθε στήλης',
    summary: 'Εύρεση ελάχιστης τιμής σε κάθε στήλη j (μικ ← Α[1, j], i = 2..3).',
    inputsSpec: [{ name: 'τιμή22', min: 5, max: 35, step: 5 }],
    presets: [
      { label: 'Α[2,2] = 10', values: { τιμή22: 10 } },
      { label: 'Α[2,2] = 5', values: { τιμή22: 5 } },
      { label: 'Α[2,2] = 30', values: { τιμή22: 30 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ελάχιστο_Στηλών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], ΜΣ[4], i, j, μικ',
      'ΑΡΧΗ',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    μικ ← Α[1, j]',
      '    ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 3',
      '      ΑΝ Α[i, j] < μικ ΤΟΤΕ',
      '        μικ ← Α[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΜΣ[j] ← μικ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ ΜΣ[1], ΜΣ[2], ΜΣ[3], ΜΣ[4]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 4]', out: 'ΜΣ[j]' },
    buildSteps(values) {
      const v22 = Math.trunc(values.τιμή22 ?? 10);
      const mat = [
        [24, 18, 31, 19],
        [15, v22, 22, 27],
        [28, 25, 16, 13],
      ];
      const minCols: Array<string | number> = ['?', '?', '?', '?'];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { j: '?', i: '?', μικ: '?' },
          outputs: [],
          explanation: 'Για κάθε στήλη j θέτουμε μικ ← Α[1, j] και ελέγχουμε i = 2..3.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            colSummaries: [...minCols],
            colSummaryLabel: 'ΜΣ[j]',
            statusText: 'Εύρεση ελάχιστου ανά στήλη',
          }),
        },
      ];
      for (let c = 1; c <= 4; c++) {
        let curMin = mat[0][c - 1];
        let bestR = 1;
        minCols[c - 1] = curMin;
        for (let r = 2; r <= 3; r++) {
          const val = mat[r - 1][c - 1];
          const beat = val < curMin;
          if (beat) {
            curMin = val;
            bestR = r;
            minCols[c - 1] = curMin;
          }
          steps.push({
            lineIndex: 7,
            stateKind: beat ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { j: c, i: r, 'Α[i,j]': val, μικ: curMin },
            outputs: [],
            explanation: beat
              ? `Στήλη ${c}: Α[${r}, ${c}]=${val} < μικ → Νέο min = ${curMin}.`
              : `Στήλη ${c}: Α[${r}, ${c}]=${val} >= ${curMin}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              colSummaries: [...minCols],
              colSummaryLabel: 'ΜΣ[j]',
              statusFn: (rr, cc) =>
                cc < c ? 'sorted' : cc === c && rr === bestR ? 'found' : cc === c && rr === r ? 'compare' : 'default',
              statusText: `Στήλη ${c}: min = ${curMin}`,
            }),
          });
        }
      }
      steps.push({
        lineIndex: 13,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { ΜΣ: minCols.join(', ') },
        outputs: [minCols.join(' ')],
        explanation: `ΓΡΑΨΕ ΜΣ: Ελάχιστα ανά στήλη = [${minCols.join(', ')}].`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          mode: 'aggregate',
          colSummaries: [...minCols],
          colSummaryLabel: 'ΜΣ[j]',
          statusFn: (r, c) => (mat[r - 1][c - 1] === minCols[c - 1] ? 'sorted' : 'default'),
          statusText: `ΜΣ = [${minCols.join(', ')}]`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-min-global',
    title: 'Ολικό min & συντεταγμένες',
    summary: 'Εύρεση συνολικού ελαχίστου και θέσης (γρ, στ) στον πίνακα.',
    inputsSpec: [{ name: 'ελάχιστο', min: 1, max: 30, step: 5 }],
    presets: [
      { label: 'ελάχιστο = 6', values: { ελάχιστο: 6 } },
      { label: 'ελάχιστο = 1', values: { ελάχιστο: 1 } },
      { label: 'ελάχιστο = 25', values: { ελάχιστο: 25 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ολικό_Ελάχιστο',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], i, j, μικ, γρ, στ',
      'ΑΡΧΗ',
      '  μικ ← Α[1, 1]',
      '  γρ ← 1',
      '  στ ← 1',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      ΑΝ Α[i, j] < μικ ΤΟΤΕ',
      '        μικ ← Α[i, j]',
      '        γρ ← i',
      '        στ ← j',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μικ, γρ, στ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 4]', out: 'μικ, (γρ, στ)' },
    buildSteps(values) {
      const mVal = Math.trunc(values.ελάχιστο ?? 6);
      const mat = [
        [28, 35, 19, 44],
        [31, 14, 27, mVal],
        [22, 41, 17, 33],
      ];
      let minVal = mat[0][0];
      let bestR = 1;
      let bestC = 1;
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { μικ: minVal, γρ: 1, στ: 1 },
          outputs: [],
          explanation: `Αρχικοποίηση μικ ← Α[1, 1] (${minVal}), γρ ← 1, στ ← 1.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: 1,
            activeCol: 1,
            mode: 'aggregate',
            statusFn: (r, c) => (r === 1 && c === 1 ? 'found' : 'default'),
            statusText: `Αρχικό min = ${minVal} στο [1, 1]`,
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          const beat = val < minVal;
          if (beat) {
            minVal = val;
            bestR = r;
            bestC = c;
          }
          steps.push({
            lineIndex: 9,
            stateKind: beat ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val, μικ: minVal, γρ: bestR, στ: bestC },
            outputs: [],
            explanation: beat
              ? `Α[${r}, ${c}] = ${val} < μικ → Νέο min = ${minVal} στη θέση [${r}, ${c}]!`
              : `Α[${r}, ${c}] = ${val} >= ${minVal}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              statusFn: (rr, cc) => (rr === bestR && cc === bestC ? 'found' : rr === r && cc === c ? 'compare' : 'default'),
              statusText: `Τρέχον ολικό min = ${minVal} στο [${bestR}, ${bestC}]`,
            }),
          });
        }
      }
      steps.push({
        lineIndex: 16,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { μικ: minVal, γρ: bestR, στ: bestC },
        outputs: [`${minVal} ${bestR} ${bestC}`],
        explanation: `ΓΡΑΨΕ μικ, γρ, στ: Ελάχιστο = ${minVal} στη θέση [${bestR}, ${bestC}].`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: bestR,
          activeCol: bestC,
          mode: 'aggregate',
          statusFn: (r, c) => (r === bestR && c === bestC ? 'sorted' : 'discarded'),
          statusText: `Ολικό min: ${minVal} στο [${bestR}, ${bestC}]`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-min-sec-diag',
    title: 'Ελάχιστο δευτερεύουσας διαγ.',
    summary: 'Μονός βρόχος στη δευτερεύουσα διαγώνιο Α[i, 4 - i + 1] για εύρεση min.',
    inputsSpec: [{ name: 'τιμή41', min: 5, max: 50, step: 5 }],
    presets: [
      { label: 'Α[4,1] = 10', values: { τιμή41: 10 } },
      { label: 'Α[4,1] = 40', values: { τιμή41: 40 } },
      { label: 'Α[4,1] = 5', values: { τιμή41: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ελάχιστο_Δευτ_Διαγ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[4, 4], i, μικ, γρ, στ',
      'ΑΡΧΗ',
      '  μικ ← Α[1, 4]',
      '  γρ ← 1',
      '  στ ← 4',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 4',
      '    ΑΝ Α[i, 4 - i + 1] < μικ ΤΟΤΕ',
      '      μικ ← Α[i, 4 - i + 1]',
      '      γρ ← i',
      '      στ ← 4 - i + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μικ, γρ, στ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[4, 4]', out: 'min Α[i,5-i]' },
    buildSteps(values) {
      const v41 = Math.trunc(values.τιμή41 ?? 10);
      const mat = [
        [2, 5, 7, 34],
        [9, 4, 21, 8],
        [3, 18, 6, 1],
        [v41, 11, 15, 9],
      ];
      let minVal = mat[0][3];
      let bestR = 1;
      let bestC = 4;
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { μικ: minVal, γρ: 1, στ: 4 },
          outputs: [],
          explanation: `Αρχικοποίηση με το 1ο στοιχείο της δευτερεύουσας διαγωνίου: Α[1, 4] = ${minVal}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: 1,
            activeCol: 4,
            highlightPattern: 'sec-diag',
            mode: 'aggregate',
            statusFn: (r, c) => (r === 1 && c === 4 ? 'found' : r + c === 5 ? 'default' : 'discarded'),
            statusText: `Δευτερεύουσα διαγώνιος: αρχικό min = ${minVal}`,
          }),
        },
      ];
      for (let i = 2; i <= 4; i++) {
        const j = 5 - i;
        const val = mat[i - 1][j - 1];
        const beat = val < minVal;
        if (beat) {
          minVal = val;
          bestR = i;
          bestC = j;
        }
        steps.push({
          lineIndex: beat ? 9 : 8,
          stateKind: beat ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: i, j, 'Α[i,j]': val, μικ: minVal, γρ: bestR, στ: bestC },
          outputs: [],
          explanation: beat
            ? `Α[${i}, ${j}]=${val} < μικ → Νέο min = ${minVal} στο [${i}, ${j}]!`
            : `Α[${i}, ${j}]=${val} >= ${minVal}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: i,
            activeCol: j,
            highlightPattern: 'sec-diag',
            mode: 'aggregate',
            statusFn: (r, c) =>
              r === bestR && c === bestC ? 'found' : r === i && c === j ? 'compare' : r + c !== 5 ? 'discarded' : 'default',
            statusText: `Δευτ. διαγώνιος: τρέχον min = ${minVal}`,
          }),
        });
      }
      steps.push({
        lineIndex: 14,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { μικ: minVal, γρ: bestR, στ: bestC },
        outputs: [`${minVal} ${bestR} ${bestC}`],
        explanation: `ΓΡΑΨΕ μικ, γρ, στ: Ελάχιστο = ${minVal} στο [${bestR}, ${bestC}].`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          highlightPattern: 'sec-diag',
          mode: 'aggregate',
          statusFn: (r, c) => (r === bestR && c === bestC ? 'sorted' : 'discarded'),
          statusText: `Ελάχιστο δευτ. διαγωνίου: ${minVal} στο [${bestR}, ${bestC}]`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-min-positive',
    title: 'Ελάχιστος θετικός (> 0)',
    summary: 'Εύρεση ελαχίστου ΜΟΝΟ ανάμεσα σε θετικές τιμές με λογική σημαία βρέθηκε.',
    inputsSpec: [{ name: 'κελί23', min: -5, max: 12, step: 4 }],
    presets: [
      { label: 'Α[2,3] = 3', values: { κελί23: 3 } },
      { label: 'Α[2,3] = -5 (αγνοείται)', values: { κελί23: -5 } },
      { label: 'Α[2,3] = 11', values: { κελί23: 11 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ελάχιστος_Θετικός',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], i, j, μικ',
      '  ΛΟΓΙΚΕΣ: βρέθηκε',
      'ΑΡΧΗ',
      '  βρέθηκε ← ΨΕΥΔΗΣ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΑΝ Α[i, j] > 0 ΤΟΤΕ',
      '        ΑΝ ΟΧΙ βρέθηκε Ή Α[i, j] < μικ ΤΟΤΕ',
      '          μικ ← Α[i, j]',
      '          βρέθηκε ← ΑΛΗΘΗΣ',
      '        ΤΕΛΟΣ_ΑΝ',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ μικ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3,3] με <=0', out: 'min > 0' },
    buildSteps(values) {
      const c23 = Math.trunc(values.κελί23 ?? 3);
      const mat = [
        [-4, 0, 14],
        [9, -2, c23],
        [7, 15, -1],
      ];
      let found = false;
      let minPos = 0;
      let bestR = 0;
      let bestC = 0;
      const steps: SimStep[] = [
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { βρέθηκε: 'ΨΕΥΔΗΣ', μικ: '?' },
          outputs: [],
          explanation: 'Επειδή το Α[1, 1] = -4 δεν είναι θετικό, χρησιμοποιούμε σημαία βρέθηκε ← ΨΕΥΔΗΣ.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            statusText: 'Αναζήτηση του μικρότερου θετικού (> 0)',
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          const isPos = val > 0;
          let updated = false;
          if (isPos && (!found || val < minPos)) {
            minPos = val;
            found = true;
            bestR = r;
            bestC = c;
            updated = true;
          }
          steps.push({
            lineIndex: updated ? 10 : 8,
            stateKind: updated ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val, βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μικ: found ? minPos : '?' },
            outputs: [],
            explanation: !isPos
              ? `Α[${r}, ${c}]=${val} <= 0 (μη θετικός, αγνοείται).`
              : updated
                ? `Α[${r}, ${c}]=${val} > 0 και νέο ελάχιστο → μικ ← ${minPos}!`
                : `Α[${r}, ${c}]=${val} >= ${minPos}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              statusFn: (rr, cc) => {
                if (found && rr === bestR && cc === bestC) return 'found';
                if (rr === r && cc === c) return isPos ? 'compare' : 'discarded';
                if (mat[rr - 1][cc - 1] <= 0) return 'discarded';
                return 'default';
              },
              statusText: found ? `Ελάχιστος θετικός = ${minPos}` : 'Δεν βρέθηκε θετικός ακόμη',
            }),
          });
        }
      }
      steps.push({
        lineIndex: 16,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { μικ: minPos },
        outputs: [String(minPos)],
        explanation: `ΓΡΑΨΕ μικ: Ο ελάχιστος θετικός αριθμός είναι ${minPos} στο [${bestR}, ${bestC}].`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          mode: 'aggregate',
          statusFn: (r, c) => (r === bestR && c === bestC ? 'sorted' : 'discarded'),
          statusText: `Ελάχιστος θετικός: ${minPos}`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-min-cheapest-row',
    title: 'Γραμμή με το μικρότερο άθροισμα',
    summary: 'Εντοπισμός τμήματος/γραμμής με το ελάχιστο κόστος (μικ_σ, θέσ_γρ).',
    inputsSpec: [{ name: 'κόστος1', min: 5, max: 30, step: 5 }],
    presets: [
      { label: 'Α[1,2] = 10', values: { κόστος1: 10 } },
      { label: 'Α[1,2] = 5 (1η min)', values: { κόστος1: 5 } },
      { label: 'Α[1,2] = 25', values: { κόστος1: 25 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φθηνότερη_Γραμμή',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Κ[3, 3], i, j, σ, μικ_σ, θεσ',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    σ ← 0',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      σ ← σ + Κ[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΑΝ i = 1 Ή σ < μικ_σ ΤΟΤΕ',
      '      μικ_σ ← σ',
      '      θεσ ← i',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ θεσ, μικ_σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Κ[3, 3]', out: 'min ΣΚ' },
    buildSteps(values) {
      const c1 = Math.trunc(values.κόστος1 ?? 10);
      const mat = [
        [12, c1, 14],
        [9, 11, 13],
        [15, 18, 10],
      ];
      const sums: Array<string | number> = ['?', '?', '?'];
      let minSum = 0;
      let bestRow = 1;
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { μικ_σ: '?', θεσ: '?' },
          outputs: [],
          explanation: 'Το κόλπο ΑΝ i = 1 Ή σ < μικ_σ αρχικοποιεί αυτόματα το μικ_σ στην 1η γραμμή!',
          matrixState: buildMatrixState({
            arrayName: 'Κ',
            values: mat,
            mode: 'aggregate',
            rowSummaries: [...sums],
            rowSummaryLabel: 'Κόστος',
            statusText: 'Αναζήτηση γραμμής με το μικρότερο άθροισμα',
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        const s = mat[r - 1].reduce((a, b) => a + b, 0);
        sums[r - 1] = s;
        const beat = r === 1 || s < minSum;
        if (beat) {
          minSum = s;
          bestRow = r;
        }
        steps.push({
          lineIndex: 9,
          stateKind: beat ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: r, σ: s, μικ_σ: minSum, θεσ: bestRow },
          outputs: [],
          explanation:
            r === 1
              ? `1η γραμμή: μικ_σ ← ${s}, θεσ ← 1.`
              : beat
                ? `Γραμμή ${r}: σ=${s} < μικ_σ → Νέα φθηνότερη γραμμή ${r}!`
                : `Γραμμή ${r}: σ=${s} >= ${minSum}.`,
          matrixState: buildMatrixState({
            arrayName: 'Κ',
            values: mat,
            activeRow: r,
            mode: 'aggregate',
            rowSummaries: [...sums],
            rowSummaryLabel: 'Κόστος',
            statusFn: (rr) => (rr === bestRow ? 'found' : rr === r ? 'compare' : 'default'),
            statusText: `Γραμμή ${r} (σ=${s}) · Ελάχιστη: Γραμμή ${bestRow} (${minSum})`,
          }),
        });
      }
      steps.push({
        lineIndex: 14,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { θεσ: bestRow, μικ_σ: minSum },
        outputs: [`${bestRow} ${minSum}`],
        explanation: `ΓΡΑΨΕ θεσ, μικ_σ: Η γραμμή ${bestRow} έχει το μικρότερο σύνολο (${minSum}).`,
        matrixState: buildMatrixState({
          arrayName: 'Κ',
          values: mat,
          activeRow: bestRow,
          mode: 'aggregate',
          rowSummaries: [...sums],
          rowSummaryLabel: 'Κόστος',
          statusFn: (r) => (r === bestRow ? 'sorted' : 'discarded'),
          statusText: `Ελάχιστη Γραμμή ${bestRow}: Σύνολο = ${minSum}`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-min-max-range',
    title: 'Εύρος (max - min) ανά γραμμή',
    summary: 'Ταυτόχρονη εύρεση μικ & μεγ σε κάθε γραμμή και υπολογισμός Ε[i] ← μεγ - μικ.',
    inputsSpec: [{ name: 'αιχμή', min: 10, max: 50, step: 10 }],
    presets: [
      { label: 'αιχμή = 30', values: { αιχμή: 30 } },
      { label: 'αιχμή = 50', values: { αιχμή: 50 } },
      { label: 'αιχμή = 10', values: { αιχμή: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Εύρος_Γραμμών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], Ε[3], i, j, μικ, μεγ',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    μικ ← Α[i, 1]',
      '    μεγ ← Α[i, 1]',
      '    ΓΙΑ j ΑΠΟ 2 ΜΕΧΡΙ 4',
      '      ΑΝ Α[i, j] < μικ ΤΟΤΕ',
      '        μικ ← Α[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '      ΑΝ Α[i, j] > μεγ ΤΟΤΕ',
      '        μεγ ← Α[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    Ε[i] ← μεγ - μικ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Ε[1], Ε[2], Ε[3]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 4]', out: 'max - min' },
    buildSteps(values) {
      const peak = Math.trunc(values.αιχμή ?? 30);
      const mat = [
        [14, peak, 18, 22],
        [25, 19, 31, 21],
        [10, 28, 12, 16],
      ];
      const ranges: Array<string | number> = ['?', '?', '?'];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { μικ: '?', μεγ: '?' },
          outputs: [],
          explanation: 'Σε 1 πέρασμα βρίσκουμε ταυτόχρονα μικ και μεγ κάθε γραμμής για το εύρος μεγ - μικ.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            rowSummaries: [...ranges],
            rowSummaryLabel: 'Εύρος',
            statusText: 'Υπολογισμός εύρους (max - min) ανά γραμμή',
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        let curMin = mat[r - 1][0];
        let curMax = mat[r - 1][0];
        for (let c = 2; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          if (val < curMin) curMin = val;
          if (val > curMax) curMax = val;
          steps.push({
            lineIndex: val === curMin ? 9 : 12,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val, μικ: curMin, μεγ: curMax },
            outputs: [],
            explanation: `Γραμμή ${r}, στήλη ${c}: μικ=${curMin}, μεγ=${curMax}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              rowSummaries: [...ranges],
              rowSummaryLabel: 'Εύρος',
              statusFn: (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === c ? 'active' : 'default'),
              statusText: `Γραμμή ${r}: min=${curMin}, max=${curMax}`,
            }),
          });
        }
        const diff = curMax - curMin;
        ranges[r - 1] = diff;
        steps.push({
          lineIndex: 15,
          stateKind: 'true',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: r, μικ: curMin, μεγ: curMax, [`Ε[${r}]`]: diff },
          outputs: [],
          explanation: `Ε[${r}] ← ${curMax} - ${curMin} = ${diff}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: r,
            mode: 'aggregate',
            rowSummaries: [...ranges],
            rowSummaryLabel: 'Εύρος',
            statusFn: (rr) => (rr <= r ? 'sorted' : 'default'),
            statusText: `Εύρος γραμμής ${r} = ${diff}`,
          }),
        });
      }
      steps.push({
        lineIndex: 17,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { Ε: ranges.join(', ') },
        outputs: [ranges.join(' ')],
        explanation: `ΓΡΑΨΕ Ε: Τα εύρη των γραμμών είναι [${ranges.join(', ')}].`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          mode: 'aggregate',
          rowSummaries: [...ranges],
          rowSummaryLabel: 'Εύρος',
          statusFn: () => 'sorted',
          statusText: `Εύρη γραμμών: [${ranges.join(', ')}]`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-min-col-pair',
    title: 'Εύρος (min, max) ανά στήλη',
    summary: 'Παράλληλος υπολογισμός ΜΙΝ[j] και ΜΑΧ[j] για κάθε στήλη του πίνακα.',
    inputsSpec: [{ name: 'βάση', min: 1, max: 10, step: 3 }],
    presets: [
      { label: 'βάση = 1', values: { βάση: 1 } },
      { label: 'βάση = 4', values: { βάση: 4 } },
      { label: 'βάση = 7', values: { βάση: 7 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Εύρος_Στηλών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], ΜΙΝ[4], ΜΑΧ[4], i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    ΜΙΝ[j] ← Α[1, j]',
      '    ΜΑΧ[j] ← Α[1, j]',
      '    ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 3',
      '      ΑΝ Α[i, j] < ΜΙΝ[j] ΤΟΤΕ',
      '        ΜΙΝ[j] ← Α[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '      ΑΝ Α[i, j] > ΜΑΧ[j] ΤΟΤΕ',
      '        ΜΑΧ[j] ← Α[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ ΜΙΝ[1], ΜΑΧ[1]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 4]', out: 'ΜΙΝ[j]..ΜΑΧ[j]' },
    buildSteps(values) {
      const b = Math.trunc(values.βάση ?? 1);
      const mat = [
        [10 + b, 24, 15, 30],
        [4 + b, 12, 28, 17],
        [18 + b, 29, 9, 22],
      ];
      const colPair: Array<string | number> = ['?', '?', '?', '?'];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { j: '?', i: '?' },
          outputs: [],
          explanation: 'Αρχικοποιούμε ΜΙΝ[j] και ΜΑΧ[j] στο Α[1, j] και ενημερώνουμε για i = 2..3.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            colSummaries: [...colPair],
            colSummaryLabel: 'min..max',
            statusText: 'Υπολογισμός (min..max) ανά στήλη',
          }),
        },
      ];
      for (let c = 1; c <= 4; c++) {
        let mn = mat[0][c - 1];
        let mx = mat[0][c - 1];
        colPair[c - 1] = `${mn}..${mx}`;
        for (let r = 2; r <= 3; r++) {
          const val = mat[r - 1][c - 1];
          if (val < mn) mn = val;
          if (val > mx) mx = val;
          colPair[c - 1] = `${mn}..${mx}`;
          steps.push({
            lineIndex: val === mn ? 9 : 12,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { j: c, i: r, 'Α[i,j]': val, [`ΜΙΝ[${c}]`]: mn, [`ΜΑΧ[${c}]`]: mx },
            outputs: [],
            explanation: `Στήλη ${c}, γραμμή ${r}: ΜΙΝ[${c}]=${mn}, ΜΑΧ[${c}]=${mx}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              colSummaries: [...colPair],
              colSummaryLabel: 'min..max',
              statusFn: (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === r ? 'active' : 'default'),
              statusText: `Στήλη ${c}: διάστημα ${mn}..${mx}`,
            }),
          });
        }
      }
      const [minCol1, maxCol1] = String(colPair[0]).split('..');
      steps.push({
        lineIndex: 16,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { 'ΜΙΝ[1]': minCol1, 'ΜΑΧ[1]': maxCol1 },
        outputs: [`${minCol1} ${maxCol1}`],
        explanation: `Ολοκληρώθηκαν τα ζευγάρια (min..max) για όλες τις στήλες: ${colPair.join(', ')}.`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          mode: 'aggregate',
          colSummaries: [...colPair],
          colSummaryLabel: 'min..max',
          statusFn: () => 'sorted',
          statusText: `min..max στηλών: [${colPair.join(' | ')}]`,
        }),
      });
      return steps;
    },
  },
];

export const MATRIX_MIN_UNIT: UnitContent = {
  id: 'matrix-min',
  shortTitle: 'Εύρεση min γραμμής/στήλης',
  title: 'Εύρεση Ελάχιστου (min) Γραμμής & Στήλης στη ΓΛΩΣΣΑ',
  subtitle:
    'Εύρεση ελάχιστου στοιχείου ανά γραμμή, ανά στήλη, ολικού min με συντεταγμένες, ελάχιστου υπό συνθήκη και εύρους τιμών (max - min).',
  syntaxTitle: '1. Γενικό Σχήμα Εύρεσης Ελάχιστου',
  syntaxCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ
  μικ ← Α[i, 1]              ! Αποφεύγουμε μεγάλους «μαγικούς» αριθμούς!
  ΓΙΑ j ΑΠΟ 2 ΜΕΧΡΙ Ν
    ΑΝ Α[i, j] < μικ ΤΟΤΕ
      μικ ← Α[i, j]
    ΤΕΛΟΣ_ΑΝ
  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
  ΜΝ[i] ← μικ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Όπως και στο μέγιστο, το ελάχιστο δεν αρχικοποιείται με αυθαίρετους μεγάλους αριθμούς (π.χ. 9999), διότι μπορεί ο πίνακας να έχει ακόμη μεγαλύτερα νούμερα. Θέτουμε μικ ← Α[i, 1] (για γραμμή) ή μικ ← Α[1, j] (για στήλη) και συγκρίνουμε από τη 2η θέση με τον τελεστή <.',
  secondaryTheory: {
    title: '2. Τεχνικές Εύρεσης min & Συνδυασμός min / max',
    headers: ['Περίπτωση', 'Αρχικοποίηση', 'Κρίσιμο Σημείο Πανελλαδικών'],
    rows: [
      {
        cells: ['min γραμμής i', 'μικ ← Α[i, 1]', 'Η μεταβλητή μικ μηδενίζεται/αρχικοποιείται ΣΕ ΚΑΘΕ γραμμή'],
        monoColumns: [1],
      },
      {
        cells: ['min στήλης j', 'μικ ← Α[1, j]', 'Εξωτερικός βρόχος j, εσωτερικός i ΑΠΟ 2 ΜΕΧΡΙ Μ'],
        monoColumns: [1],
      },
      {
        cells: ['min υπό συνθήκη', 'βρέθηκε ← ΨΕΥΔΗΣ', 'Εμφωλευμένο ΑΝ <συνθ> με ΟΧΙ βρέθηκε Ή Α[i, j] < μικ'],
        monoColumns: [1],
      },
      {
        cells: ['Εύρος (max - min)', 'μικ ← Α[i, 1] και μεγ ← Α[i, 1]', 'Δύο ανεξάρτητα ΑΝ (όχι ΑΝ...ΑΛΛΙΩΣ ΑΝ!) μέσα στο ΓΙΑ'],
        monoColumns: [1],
      },
    ],
  },
  examples: MIN_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Αρχικοποίηση μικ ← 0 ή μικ ← 1000',
      description:
        'Αν βάλουμε μικ ← 0 σε πίνακα με θετικούς αριθμούς, κανένα στοιχείο δεν θα είναι < 0. Αν βάλουμε μικ ← 1000, αποτυγχάνει αν τα δεδομένα είναι > 1000. Βάζουμε πάντα μικ ← Α[i, 1].',
      badCode: `μικ ← 0\nΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΑΝ Α[i, j] < μικ ...`,
      goodCode: `μικ ← Α[i, 1]\nΓΙΑ j ΑΠΟ 2 ΜΕΧΡΙ Ν\n  ΑΝ Α[i, j] < μικ ...`,
    },
    {
      title: 'Παγίδα 2: Χρήση μικ ← Α[i, 1] όταν υπάρχει συνθήκη φίλτρου',
      description:
        'Αν ψάχνουμε το ελάχιστο ΜΟΝΟ των θετικών στοιχείων, το Α[1, 1] μπορεί να είναι αρνητικό (-4). Τότε το -4 θα επικρατούσε! Χρησιμοποιούμε λογική σημαία βρέθηκε ← ΨΕΥΔΗΣ.',
      badCode: `μικ ← Α[1, 1] ! Κι αν Α[1,1] = -4;\nΑΝ Α[i, j] > 0 ΚΑΙ Α[i, j] < μικ`,
      goodCode: `βρέθηκε ← ΨΕΥΔΗΣ\nΑΝ Α[i, j] > 0 ΤΟΤΕ\n  ΑΝ ΟΧΙ βρέθηκε Ή Α[i, j] < μικ ΤΟΤΕ ...`,
    },
    {
      title: 'Παγίδα 3: Εξωτερικό ΑΝ / ΑΛΛΙΩΣ ΑΝ για ταυτόχρονο min και max',
      description:
        'Αν και εδώ συνήθως αρκεί, σε πίνακες μικρού μεγέθους (όπως Α[1,1] αρχή) καλό είναι να γράφουμε δύο ανεξάρτητα ΑΝ ώστε να παραμένει καθαρή η λογική.',
      badCode: `! Αν χρησιμοποιήσουμε λανθασμένα μικ ← 0 και μεγ ← 0\n! σε ΑΝ...ΑΛΛΙΩΣ`,
      goodCode: `ΑΝ Α[i, j] < μικ ΤΟΤΕ\n  μικ ← Α[i, j]\nΤΕΛΟΣ_ΑΝ\nΑΝ Α[i, j] > μεγ ΤΟΤΕ\n  μεγ ← Α[i, j]\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 4: Σύγχυση i = 1 Ή σ < μικ_σ με βρόχο',
      description:
        'Στη γραμμή με το ελάχιστο άθροισμα (μικ_σ), το ΑΝ i = 1 Ή σ < μικ_σ λειτουργεί χάρη στην προτεραιότητα αξιολόγησης (ή αρχικοποιούμε στην 1η γραμμή πριν το ΓΙΑ i ΑΠΟ 2).',
      badCode: `μικ_σ ← 0\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3 ...`,
      goodCode: `ΑΝ i = 1 Ή σ < μικ_σ ΤΟΤΕ\n  μικ_σ ← σ\n  θεσ ← i\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 5: Πολλαπλές εμφανίσεις ελαχίστου — εκτύπωση όλων των θέσεων (i, j)',
      description:
        'Αν ζητηθούν ΟΛΕΣ οι θέσεις που περιέχουν το ελάχιστο του πίνακα, πρώτα βρίσκουμε το ελάχιστο (1ο διπλό ΓΙΑ) και μετά ελέγχουμε ποια κελιά ισούνται με αυτό (2ο διπλό ΓΙΑ).',
      badCode: `ΑΝ Α[i, j] <= μικ ΤΟΤΕ\n  μικ ← Α[i, j]\n  ΓΡΑΨΕ i, j  ! Τυπώνει προσωρινά min`,
      goodCode: `! 1ος διπλός βρόχος -> βρίσκει μικ\n! 2ος διπλός βρόχος:\nΑΝ Α[i, j] = μικ ΤΟΤΕ\n  ΓΡΑΨΕ i, j\nΤΕΛΟΣ_ΑΝ`,
    },
  ],
};
