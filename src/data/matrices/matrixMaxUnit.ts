import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { buildMatrixState, MATRIX_DUMMY_PATH } from './matrixHelpers';

const MAX_EXAMPLES: CodeExample[] = [
  {
    id: 'mat-max-rows',
    title: 'Μέγιστο κάθε γραμμής',
    summary: 'Αρχικοποίηση μεγ ← Α[i, 1] και έλεγχος από j = 2 έως 4 για κάθε γραμμή.',
    inputsSpec: [{ name: 'ενίσχυση', min: 0, max: 25, step: 5 }],
    presets: [
      { label: 'βασικά δεδομένα', values: { ενίσχυση: 0 } },
      { label: 'Α[2,2] + 15', values: { ενίσχυση: 15 } },
      { label: 'Α[2,2] + 25', values: { ενίσχυση: 25 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μέγιστο_Γραμμών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], ΜΧ[3], i, j, μεγ',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    μεγ ← Α[i, 1]',
      '    ΓΙΑ j ΑΠΟ 2 ΜΕΧΡΙ 4',
      '      ΑΝ Α[i, j] > μεγ ΤΟΤΕ',
      '        μεγ ← Α[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΜΧ[i] ← μεγ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ ΜΧ[1], ΜΧ[2], ΜΧ[3]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 4]', out: 'ΜΧ[i]' },
    buildSteps(values) {
      const boost = Math.trunc(values.ενίσχυση ?? 0);
      const mat = [
        [14, 29, 18, 22],
        [16, 12 + boost, 31, 19],
        [42, 25, 37, 28],
      ];
      const maxArr: Array<string | number> = ['?', '?', '?'];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', j: '?', μεγ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Σε κάθε γραμμή i ορίζουμε υποψήφιο μέγιστο το Α[i, 1] και ελέγχουμε j = 2..4.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            rowSummaries: [...maxArr],
            rowSummaryLabel: 'ΜΧ[i]',
            statusText: 'Εύρεση μέγιστου στοιχείου ανά γραμμή',
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        let curMax = mat[r - 1][0];
        let maxCol = 1;
        maxArr[r - 1] = curMax;
        steps.push({
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: r, j: 1, 'Α[i,1]': curMax, μεγ: curMax },
          outputs: [],
          explanation: `Γραμμή i=${r}: μεγ ← Α[${r}, 1] (= ${curMax}).`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: r,
            activeCol: 1,
            mode: 'aggregate',
            rowSummaries: [...maxArr],
            rowSummaryLabel: 'ΜΧ[i]',
            statusFn: (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === 1 ? 'found' : 'default'),
            statusText: `Γραμμή ${r}: Αρχικό μεγ ← Α[${r}, 1] = ${curMax}`,
          }),
        });
        for (let c = 2; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          const beat = val > curMax;
          if (beat) {
            curMax = val;
            maxCol = c;
            maxArr[r - 1] = curMax;
          }
          steps.push({
            lineIndex: beat ? 8 : 7,
            stateKind: beat ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val, μεγ: curMax },
            outputs: [],
            explanation: beat
              ? `Α[${r}, ${c}]=${val} > μεγ → Νέο μεγ ← ${curMax}!`
              : `Α[${r}, ${c}]=${val} <= ${curMax} → Παραμένει μεγ = ${curMax}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              rowSummaries: [...maxArr],
              rowSummaryLabel: 'ΜΧ[i]',
              statusFn: (rr, cc) => {
                if (rr < r) return 'sorted';
                if (rr === r && cc === maxCol) return 'found';
                if (rr === r && cc === c) return 'compare';
                return 'default';
              },
              statusText: `Γραμμή ${r}: τρέχον max = ${curMax}`,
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
        vars: { ΜΧ: maxArr.join(', ') },
        outputs: [maxArr.join(' ')],
        explanation: `ΓΡΑΨΕ ΜΧ: Μέγιστα ανά γραμμή = [${maxArr.join(', ')}].`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          mode: 'aggregate',
          rowSummaries: [...maxArr],
          rowSummaryLabel: 'ΜΧ[i]',
          statusFn: (r, c) => (mat[r - 1][c - 1] === maxArr[r - 1] ? 'sorted' : 'default'),
          statusText: `Μέγιστα γραμμών ΜΧ = [${maxArr.join(', ')}]`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-max-cols',
    title: 'Μέγιστο κάθε στήλης',
    summary: 'Αρχικοποίηση μεγ ← Α[1, j] και σάρωση γραμμών i = 2..3 ανά στήλη.',
    inputsSpec: [{ name: 'έξτρα', min: 0, max: 20, step: 5 }],
    presets: [
      { label: 'βασικά δεδομένα', values: { έξτρα: 0 } },
      { label: 'Α[2,1] + 15', values: { έξτρα: 15 } },
      { label: 'Α[2,1] + 20', values: { έξτρα: 20 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μέγιστο_Στηλών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], ΜΣ[4], i, j, μεγ',
      'ΑΡΧΗ',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    μεγ ← Α[1, j]',
      '    ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 3',
      '      ΑΝ Α[i, j] > μεγ ΤΟΤΕ',
      '        μεγ ← Α[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΜΣ[j] ← μεγ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ ΜΣ[1], ΜΣ[2], ΜΣ[3], ΜΣ[4]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 4]', out: 'ΜΣ[j]' },
    buildSteps(values) {
      const ex = Math.trunc(values.έξτρα ?? 0);
      const mat = [
        [20, 15, 32, 18],
        [14 + ex, 29, 17, 24],
        [27, 19, 30, 11],
      ];
      const maxCols: Array<string | number> = ['?', '?', '?', '?'];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { j: '?', i: '?', μεγ: '?' },
          outputs: [],
          explanation: 'Σάρωση ανά στήλη j=1..4: μεγ ← Α[1, j] και έλεγχος i = 2..3.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            colSummaries: [...maxCols],
            colSummaryLabel: 'ΜΣ[j]',
            statusText: 'Εύρεση μέγιστου κάθε στήλης',
          }),
        },
      ];
      for (let c = 1; c <= 4; c++) {
        let curMax = mat[0][c - 1];
        let maxRow = 1;
        maxCols[c - 1] = curMax;
        steps.push({
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { j: c, i: 1, 'Α[1,j]': curMax, μεγ: curMax },
          outputs: [],
          explanation: `Στήλη ${c}: μεγ ← Α[1, ${c}] = ${curMax}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: 1,
            activeCol: c,
            mode: 'aggregate',
            colSummaries: [...maxCols],
            colSummaryLabel: 'ΜΣ[j]',
            statusFn: (rr, cc) => (cc < c ? 'sorted' : rr === 1 && cc === c ? 'found' : 'default'),
            statusText: `Στήλη ${c}: Αρχικό μεγ = ${curMax}`,
          }),
        });
        for (let r = 2; r <= 3; r++) {
          const val = mat[r - 1][c - 1];
          const beat = val > curMax;
          if (beat) {
            curMax = val;
            maxRow = r;
            maxCols[c - 1] = curMax;
          }
          steps.push({
            lineIndex: beat ? 8 : 7,
            stateKind: beat ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { j: c, i: r, 'Α[i,j]': val, μεγ: curMax },
            outputs: [],
            explanation: beat
              ? `Α[${r}, ${c}]=${val} > ${curMax === val ? 'προηγούμενου' : curMax} → Νέο μεγ ← ${curMax}!`
              : `Α[${r}, ${c}]=${val} <= ${curMax}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              colSummaries: [...maxCols],
              colSummaryLabel: 'ΜΣ[j]',
              statusFn: (rr, cc) => {
                if (cc < c) return 'sorted';
                if (cc === c && rr === maxRow) return 'found';
                if (cc === c && rr === r) return 'compare';
                return 'default';
              },
              statusText: `Στήλη ${c}: ΜΣ[${c}] = ${curMax}`,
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
        vars: { ΜΣ: maxCols.join(', ') },
        outputs: [maxCols.join(' ')],
        explanation: `ΓΡΑΨΕ ΜΣ: Μέγιστα στηλών = [${maxCols.join(', ')}].`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          mode: 'aggregate',
          colSummaries: [...maxCols],
          colSummaryLabel: 'ΜΣ[j]',
          statusFn: (r, c) => (mat[r - 1][c - 1] === maxCols[c - 1] ? 'sorted' : 'default'),
          statusText: `Μέγιστα στηλών ΜΣ = [${maxCols.join(', ')}]`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-max-global',
    title: 'Ολικό max & συντεταγμένες',
    summary: 'Εύρεση συνολικού μεγίστου με αρχικοποίηση μεγ ← Α[1, 1], γρ ← 1, στ ← 1.',
    inputsSpec: [{ name: 'κορυφή', min: 25, max: 99, step: 5 }],
    presets: [
      { label: 'κορυφή = 65', values: { κορυφή: 65 } },
      { label: 'κορυφή = 35 (άλλο max)', values: { κορυφή: 35 } },
      { label: 'κορυφή = 95', values: { κορυφή: 95 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ολικό_Μέγιστο',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 4], i, j, μεγ, γρ, στ',
      'ΑΡΧΗ',
      '  μεγ ← Α[1, 1]',
      '  γρ ← 1',
      '  στ ← 1',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      ΑΝ Α[i, j] > μεγ ΤΟΤΕ',
      '        μεγ ← Α[i, j]',
      '        γρ ← i',
      '        στ ← j',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ, γρ, στ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 4]', out: 'μεγ, (γρ, στ)' },
    buildSteps(values) {
      const peak = Math.trunc(values.κορυφή ?? 65);
      const mat = [
        [22, 41, 19, 34],
        [48, 17, peak, 29],
        [31, 52, 26, 40],
      ];
      let maxVal = mat[0][0];
      let bestR = 1;
      let bestC = 1;
      const steps: SimStep[] = [
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { μεγ: maxVal, γρ: 1, στ: 1 },
          outputs: [],
          explanation: `Αρχικοποίηση μεγ ← Α[1, 1] (${maxVal}), γρ ← 1, στ ← 1.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: 1,
            activeCol: 1,
            mode: 'aggregate',
            statusFn: (r, c) => (r === 1 && c === 1 ? 'found' : 'default'),
            statusText: `Αρχικό max = ${maxVal} στη θέση [1, 1]`,
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          const beat = val > maxVal;
          if (beat) {
            maxVal = val;
            bestR = r;
            bestC = c;
          }
          steps.push({
            lineIndex: beat ? 10 : 9,
            stateKind: beat ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val, μεγ: maxVal, γρ: bestR, στ: bestC },
            outputs: [],
            explanation: beat
              ? `Α[${r}, ${c}]=${val} > μεγ → Νέο ολικό μέγιστο ${maxVal} στη θέση [${r}, ${c}]!`
              : `Α[${r}, ${c}]=${val} <= ${maxVal}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              statusFn: (rr, cc) => {
                if (rr === bestR && cc === bestC) return 'found';
                if (rr === r && cc === c) return 'compare';
                return 'default';
              },
              statusText: `Τρέχον ολικό max = ${maxVal} στο [${bestR}, ${bestC}]`,
              stats: [
                { label: 'μεγ', value: maxVal },
                { label: 'Θέση', value: `[${bestR},${bestC}]` },
              ],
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
        vars: { μεγ: maxVal, γρ: bestR, στ: bestC },
        outputs: [`${maxVal} ${bestR} ${bestC}`],
        explanation: `ΓΡΑΨΕ μεγ, γρ, στ: Μέγιστο = ${maxVal} στη γραμμή ${bestR}, στήλη ${bestC}.`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow: bestR,
          activeCol: bestC,
          mode: 'aggregate',
          statusFn: (r, c) => (r === bestR && c === bestC ? 'sorted' : 'discarded'),
          statusText: `Ολικό max: ${maxVal} στη θέση [${bestR}, ${bestC}]`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-max-row-neg',
    title: 'Μέγιστο με αρνητικές τιμές',
    summary: 'Η αρχικοποίηση μεγ ← Α[i, 1] λειτουργεί σωστά ακόμη και όταν όλα τα στοιχεία είναι αρνητικά.',
    inputsSpec: [{ name: 'μετατόπ', min: -30, max: -5, step: 5 }],
    presets: [
      { label: 'θερμοκρασίες (-10..)', values: { μετατόπ: -10 } },
      { label: 'πολικές (-25..)', values: { μετατόπ: -25 } },
      { label: 'ήπιες (-5..)', values: { μετατόπ: -5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μέγιστη_Αρνητική_Θερμοκρασία',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Θ[3, 3], i, j, μεγ',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    μεγ ← Θ[i, 1]',
      '    ΓΙΑ j ΑΠΟ 2 ΜΕΧΡΙ 3',
      '      ΑΝ Θ[i, j] > μεγ ΤΟΤΕ',
      '        μεγ ← Θ[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΓΡΑΨΕ i, μεγ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Θ[3, 3] < 0', out: 'μεγ' },
    buildSteps(values) {
      const sh = Math.trunc(values.μετατόπ ?? -10);
      const mat = [
        [sh - 4, sh + 2, sh - 1],
        [sh - 8, sh - 3, sh - 6],
        [sh + 1, sh - 5, sh - 2],
      ];
      const maxRows: Array<string | number> = ['?', '?', '?'];
      const outs: string[] = [];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { μεγ: '?' },
          outputs: [],
          explanation: 'Επειδή τα δεδομένα είναι αρνητικά, ΔΕΝ βάζουμε μεγ ← 0! Βάζουμε μεγ ← Θ[i, 1].',
          matrixState: buildMatrixState({
            arrayName: 'Θ',
            values: mat,
            mode: 'aggregate',
            rowSummaries: [...maxRows],
            rowSummaryLabel: 'max',
            statusText: 'Αρνητικοί αριθμοί — ασφαλής αρχικοποίηση Θ[i, 1]',
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        let curMax = mat[r - 1][0];
        let bestC = 1;
        maxRows[r - 1] = curMax;
        for (let c = 2; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          const beat = val > curMax;
          if (beat) {
            curMax = val;
            bestC = c;
            maxRows[r - 1] = curMax;
          }
          steps.push({
            lineIndex: 7,
            stateKind: beat ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Θ[i,j]': val, μεγ: curMax },
            outputs: [...outs],
            explanation: beat
              ? `Θ[${r}, ${c}] (${val}) > μεγ → μεγ ← ${curMax}.`
              : `Θ[${r}, ${c}] (${val}) <= ${curMax}.`,
            matrixState: buildMatrixState({
              arrayName: 'Θ',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              rowSummaries: [...maxRows],
              rowSummaryLabel: 'max',
              statusFn: (rr, cc) =>
                rr < r ? 'sorted' : rr === r && cc === bestC ? 'found' : rr === r && cc === c ? 'compare' : 'default',
              statusText: `Γραμμή ${r}: μεγαλύτερη τιμή = ${curMax}`,
            }),
          });
        }
        outs.push(`${r} ${curMax}`);
        steps.push({
          lineIndex: 11,
          stateKind: 'true',
          activeNodeId: 'node-out',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: r, μεγ: curMax },
          outputs: [...outs],
          explanation: `ΓΡΑΨΕ ${r}, ${curMax}: Εκτύπωση μέγιστου γραμμής ${r}.`,
          matrixState: buildMatrixState({
            arrayName: 'Θ',
            values: mat,
            activeRow: r,
            mode: 'aggregate',
            rowSummaries: [...maxRows],
            rowSummaryLabel: 'max',
            statusFn: (rr, cc) => (rr <= r && mat[rr - 1][cc - 1] === maxRows[rr - 1] ? 'sorted' : rr <= r ? 'default' : 'default'),
            statusText: `Γραμμή ${r}: ΓΡΑΨΕ ${r}, ${curMax}`,
          }),
        });
      }
      steps.push({
        lineIndex: 13,
        stateKind: 'true',
        activeNodeId: 'node-end',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { max: maxRows.join(', ') },
        outputs: [...outs],
        explanation: 'Εντοπίστηκαν με ακρίβεια τα μέγιστα κάθε γραμμής, παρότι όλες οι τιμές ήταν αρνητικές.',
        matrixState: buildMatrixState({
          arrayName: 'Θ',
          values: mat,
          mode: 'aggregate',
          rowSummaries: [...maxRows],
          rowSummaryLabel: 'max',
          statusFn: (r, c) => (mat[r - 1][c - 1] === maxRows[r - 1] ? 'sorted' : 'default'),
          statusText: `Μέγιστα: [${maxRows.join(', ')}]`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-max-diag',
    title: 'Μέγιστο κύριας διαγωνίου',
    summary: 'Αρχικοποίηση μεγ ← Α[1, 1] και έλεγχος Α[i, i] για i = 2..4.',
    inputsSpec: [{ name: 'τιμή33', min: 15, max: 90, step: 15 }],
    presets: [
      { label: 'Α[3,3] = 45', values: { τιμή33: 45 } },
      { label: 'Α[3,3] = 90', values: { τιμή33: 90 } },
      { label: 'Α[3,3] = 15', values: { τιμή33: 15 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μέγιστο_Διαγωνίου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[4, 4], i, μεγ, θεσ',
      'ΑΡΧΗ',
      '  μεγ ← Α[1, 1]',
      '  θεσ ← 1',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 4',
      '    ΑΝ Α[i, i] > μεγ ΤΟΤΕ',
      '      μεγ ← Α[i, i]',
      '      θεσ ← i',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ, θεσ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[4, 4]', out: 'max Α[i,i]' },
    buildSteps(values) {
      const v33 = Math.trunc(values.τιμή33 ?? 45);
      const mat = [
        [25, 1, 2, 3],
        [4, 38, 5, 6],
        [7, 8, v33, 9],
        [10, 11, 12, 32],
      ];
      let maxVal = mat[0][0];
      let pos = 1;
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { μεγ: maxVal, θεσ: 1 },
          outputs: [],
          explanation: `μεγ ← Α[1, 1] (= ${maxVal}), θεσ ← 1.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: 1,
            activeCol: 1,
            highlightPattern: 'main-diag',
            mode: 'aggregate',
            statusFn: (r, c) => (r === 1 && c === 1 ? 'found' : r === c ? 'default' : 'discarded'),
            statusText: `Κύρια διαγώνιος: αρχικό max = ${maxVal} (i=1)`,
          }),
        },
      ];
      for (let i = 2; i <= 4; i++) {
        const val = mat[i - 1][i - 1];
        const beat = val > maxVal;
        if (beat) {
          maxVal = val;
          pos = i;
        }
        steps.push({
          lineIndex: beat ? 8 : 7,
          stateKind: beat ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: i, 'Α[i,i]': val, μεγ: maxVal, θεσ: pos },
          outputs: [],
          explanation: beat
            ? `Α[${i}, ${i}] = ${val} > μεγ → Νέο max = ${maxVal} στη θέση [${i}, ${i}]!`
            : `Α[${i}, ${i}] = ${val} <= ${maxVal}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: i,
            activeCol: i,
            highlightPattern: 'main-diag',
            mode: 'aggregate',
            statusFn: (r, c) =>
              r === pos && c === pos ? 'found' : r === i && c === i ? 'compare' : r !== c ? 'discarded' : 'default',
            statusText: `Διαγώνιος max = ${maxVal} (θέση [${pos}, ${pos}])`,
          }),
        });
      }
      steps.push({
        lineIndex: 12,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { μεγ: maxVal, θεσ: pos },
        outputs: [`${maxVal} ${pos}`],
        explanation: `ΓΡΑΨΕ μεγ, θεσ: Μέγιστο κύριας διαγωνίου = ${maxVal} στο Α[${pos}, ${pos}].`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          highlightPattern: 'main-diag',
          mode: 'aggregate',
          statusFn: (r, c) => (r === pos && c === pos ? 'sorted' : 'discarded'),
          statusText: `Μέγιστο διαγωνίου: ${maxVal} στο [${pos}, ${pos}]`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-max-best-col-sum',
    title: 'Στήλη με το μέγιστο άθροισμα',
    summary: 'Εύρεση του τμήματος/στήλης που συγκέντρωσε το μεγαλύτερο σύνολο πόντων.',
    inputsSpec: [{ name: 'μπόνους2', min: 0, max: 30, step: 10 }],
    presets: [
      { label: 'μπόνους 2ης = 0', values: { μπόνους2: 0 } },
      { label: 'μπόνους 2ης = 10', values: { μπόνους2: 10 } },
      { label: 'μπόνους 2ης = 30', values: { μπόνους2: 30 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Καλύτερη_Στήλη',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Π[3, 4], i, j, σ, max_σ, καλ_στ',
      'ΑΡΧΗ',
      '  max_σ ← -1',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    σ ← 0',
      '    ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      σ ← σ + Π[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΑΝ σ > max_σ ΤΟΤΕ',
      '      max_σ ← σ',
      '      καλ_στ ← j',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ καλ_στ, max_σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Π[3, 4]', out: 'καλ_στ' },
    buildSteps(values) {
      const b2 = Math.trunc(values.μπόνους2 ?? 0);
      const mat = [
        [10, 12 + b2, 18, 9],
        [15, 8, 12, 14],
        [12, 10, 14, 11],
      ];
      const colSums: Array<string | number> = ['?', '?', '?', '?'];
      let maxSum = -1;
      let bestCol = 1;
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { max_σ: -1, καλ_στ: '?' },
          outputs: [],
          explanation: 'Υπολογίζουμε το άθροισμα κάθε στήλης και κρατάμε τη στήλη με το μεγαλύτερο.',
          matrixState: buildMatrixState({
            arrayName: 'Π',
            values: mat,
            mode: 'aggregate',
            colSummaries: [...colSums],
            colSummaryLabel: 'Σύνολο',
            statusText: 'Αναζήτηση στήλης με το μέγιστο άθροισμα',
          }),
        },
      ];
      for (let c = 1; c <= 4; c++) {
        const s = mat[0][c - 1] + mat[1][c - 1] + mat[2][c - 1];
        colSums[c - 1] = s;
        const beat = s > maxSum;
        if (beat) {
          maxSum = s;
          bestCol = c;
        }
        steps.push({
          lineIndex: 10,
          stateKind: beat ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { j: c, σ: s, max_σ: maxSum, καλ_στ: bestCol },
          outputs: [],
          explanation: beat
            ? `Στήλη ${c}: άθροισμα ${s} > προηγούμενου max → Νέα καλύτερη στήλη ${c}!`
            : `Στήλη ${c}: άθροισμα ${s} <= ${maxSum}.`,
          matrixState: buildMatrixState({
            arrayName: 'Π',
            values: mat,
            activeCol: c,
            mode: 'aggregate',
            colSummaries: [...colSums],
            colSummaryLabel: 'Σύνολο',
            statusFn: (_rr, cc) => (cc === bestCol ? 'found' : cc === c ? 'compare' : 'default'),
            statusText: `Στήλη ${c} (σ=${s}) · Κορυφαία: Στήλη ${bestCol} (${maxSum})`,
          }),
        });
      }
      steps.push({
        lineIndex: 15,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { καλ_στ: bestCol, max_σ: maxSum },
        outputs: [`${bestCol} ${maxSum}`],
        explanation: `ΓΡΑΨΕ καλ_στ, max_σ: Νικήτρια είναι η στήλη ${bestCol} με σύνολο ${maxSum}.`,
        matrixState: buildMatrixState({
          arrayName: 'Π',
          values: mat,
          activeCol: bestCol,
          mode: 'aggregate',
          colSummaries: [...colSums],
          colSummaryLabel: 'Σύνολο',
          statusFn: (_r, c) => (c === bestCol ? 'sorted' : 'discarded'),
          statusText: `Νικήτρια Στήλη ${bestCol} (Σύνολο = ${maxSum})`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-max-count-ties',
    title: 'Πλήθος εμφανίσεων του ολικού max',
    summary: 'Εντοπίζει το ολικό max και μετράει σε πόσα κελιά εμφανίζεται (ισοβαθμίες).',
    inputsSpec: [{ name: 'τιμή', min: 20, max: 50, step: 10 }],
    presets: [
      { label: 'τιμή = 40 (3 ισοβαθμίες)', values: { τιμή: 40 } },
      { label: 'τιμή = 50 (2 ισοβαθμίες)', values: { τιμή: 50 } },
      { label: 'τιμή = 30', values: { τιμή: 30 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Πλήθος_Μέγιστου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 3], i, j, μεγ, πλ',
      'ΑΡΧΗ',
      '  μεγ ← Α[1, 1]',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΑΝ Α[i, j] > μεγ ΤΟΤΕ',
      '        μεγ ← Α[i, j]',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  πλ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΑΝ Α[i, j] = μεγ ΤΟΤΕ',
      '        πλ ← πλ + 1',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ, πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 3]', out: 'μεγ, πλ' },
    buildSteps(values) {
      const v = Math.trunc(values.τιμή ?? 40);
      const mat = [
        [25, 40, 15],
        [v, 30, 40],
        [18, v, 22],
      ];
      const maxVal = Math.max(...mat.flat());
      let cnt = 0;
      const ties = new Set<string>();
      const steps: SimStep[] = [
        {
          lineIndex: 12,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { μεγ: maxVal, πλ: 0 },
          outputs: [],
          explanation: `1ο Πέρασμα: Το ολικό μέγιστο είναι μεγ = ${maxVal}. Ξεκινάμε πλ ← 0 για καταμέτρηση ισοβαθμιών.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            statusText: `Ολικό max = ${maxVal} — Αναζήτηση όλων των εμφανίσεων`,
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          const isTie = val === maxVal;
          if (isTie) {
            cnt++;
            ties.add(`${r}-${c}`);
          }
          steps.push({
            lineIndex: isTie ? 16 : 15,
            stateKind: isTie ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { μεγ: maxVal, i: r, j: c, 'Α[i,j]': val, πλ: cnt },
            outputs: [],
            explanation: isTie
              ? `Α[${r}, ${c}] = ${maxVal} → Ισοβαθμία! πλ ← ${cnt}.`
              : `Α[${r}, ${c}] = ${val} <> ${maxVal}.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              statusFn: (rr, cc) => {
                if (rr === r && cc === c) return isTie ? 'found' : 'discarded';
                if (ties.has(`${rr}-${cc}`)) return 'sorted';
                if (rr < r || (rr === r && cc < c)) return 'discarded';
                return 'default';
              },
              statusText: `Εύρεση ισοβαθμιών (${maxVal}): πλ = ${cnt}`,
            }),
          });
        }
      }
      steps.push({
        lineIndex: 20,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { μεγ: maxVal, πλ: cnt },
        outputs: [`${maxVal} ${cnt}`],
        explanation: `ΓΡΑΨΕ μεγ, πλ: Το μέγιστο ${maxVal} εμφανίστηκε ${cnt} φορές.`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          mode: 'aggregate',
          statusFn: (r, c) => (ties.has(`${r}-${c}`) ? 'sorted' : 'discarded'),
          statusText: `Μέγιστο ${maxVal} · Πλήθος: ${cnt}`,
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-max-row-names',
    title: 'Καλύτερη επίδοση & Παράλληλο Όνομα',
    summary: 'Εντοπισμός γραμμής με το υψηλότερο στοιχείο και εμφάνιση ονόματος από παράλληλο ΟΝ[i].',
    inputsSpec: [{ name: 'σκορ2', min: 10, max: 100, step: 15 }],
    presets: [
      { label: 'Ελένη = 85', values: { σκορ2: 85 } },
      { label: 'Ελένη = 98 (1η)', values: { σκορ2: 98 } },
      { label: 'Ελένη = 40', values: { σκορ2: 40 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Καλύτερος_Αθλητής',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Σ[3, 3], i, j, μεγ, θεσ_γρ',
      '  ΧΑΡΑΚΤΗΡΕΣ: ΟΝ[3]',
      'ΑΡΧΗ',
      '  μεγ ← Σ[1, 1]',
      '  θεσ_γρ ← 1',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΑΝ Σ[i, j] > μεγ ΤΟΤΕ',
      '        μεγ ← Σ[i, j]',
      '        θεσ_γρ ← i',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ ΟΝ[θεσ_γρ], μεγ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Σ[3,3] & ΟΝ[3]', out: 'ΟΝ[θεσ_γρ]' },
    buildSteps(values) {
      const s2 = Math.trunc(values.σκορ2 ?? 85);
      const names = ['Άρης', 'Ελένη', 'Νίκος'];
      const mat = [
        [72, 88, 65],
        [79, s2, 81],
        [91, 60, 74],
      ];
      let maxVal = mat[0][0];
      let bestR = 1;
      const steps: SimStep[] = [
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { μεγ: maxVal, θεσ_γρ: 1, ΟΝ: names[0] },
          outputs: [],
          explanation: `μεγ ← Σ[1, 1] (${maxVal}), θεσ_γρ ← 1 (${names[0]}).`,
          matrixState: buildMatrixState({
            arrayName: 'Σ',
            values: mat,
            rowLabels: names,
            mode: 'aggregate',
            statusFn: (r, c) => (r === 1 && c === 1 ? 'found' : 'default'),
            statusText: `Αρχικό max = ${maxVal} (${names[0]})`,
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          const beat = val > maxVal;
          if (beat) {
            maxVal = val;
            bestR = r;
          }
          steps.push({
            lineIndex: 9,
            stateKind: beat ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Σ[i,j]': val, μεγ: maxVal, θεσ_γρ: bestR, Νικητής: names[bestR - 1] },
            outputs: [],
            explanation: beat
              ? `Νέα κορυφαία επίδοση! Σ[${r}, ${c}]=${val} (${names[r - 1]}).`
              : `Σ[${r}, ${c}]=${val} <= ${maxVal} (${names[bestR - 1]}).`,
            matrixState: buildMatrixState({
              arrayName: 'Σ',
              values: mat,
              rowLabels: names,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              statusFn: (rr, cc) => (rr === bestR && mat[rr - 1][cc - 1] === maxVal ? 'found' : rr === r && cc === c ? 'compare' : 'default'),
              statusText: `Κορυφαίος έως τώρα: ${names[bestR - 1]} (${maxVal})`,
            }),
          });
        }
      }
      steps.push({
        lineIndex: 15,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { Νικητής: names[bestR - 1], μεγ: maxVal },
        outputs: [`${names[bestR - 1]} ${maxVal}`],
        explanation: `ΓΡΑΨΕ ΟΝ[θεσ_γρ], μεγ: Πρώτος/η ${names[bestR - 1]} με επίδοση ${maxVal}.`,
        matrixState: buildMatrixState({
          arrayName: 'Σ',
          values: mat,
          rowLabels: names,
          activeRow: bestR,
          mode: 'aggregate',
          statusFn: (r) => (r === bestR ? 'sorted' : 'discarded'),
          statusText: `Νικητής: ${names[bestR - 1]} (${maxVal})`,
        }),
      });
      return steps;
    },
  },
];

export const MATRIX_MAX_UNIT: UnitContent = {
  id: 'matrix-max',
  shortTitle: 'Εύρεση max γραμμής/στήλης',
  title: 'Εύρεση Μέγιστου (max) Γραμμής & Στήλης στη ΓΛΩΣΣΑ',
  subtitle:
    'Εύρεση μέγιστου στοιχείου ανά γραμμή (μεγ ← Α[i, 1]), ανά στήλη (μεγ ← Α[1, j]), ολικού μεγίστου με συντεταγμένες και ισοβαθμιών.',
  syntaxTitle: '1. Μέγιστο Κάθε Γραμμής vs Ολικό Μέγιστο',
  syntaxCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ
  μεγ ← Α[i, 1]              ! ΠΡΩΤΟ στοιχείο της γραμμής i
  ΓΙΑ j ΑΠΟ 2 ΜΕΧΡΙ Ν         ! Έλεγχος από τη 2η στήλη!
    ΑΝ Α[i, j] > μεγ ΤΟΤΕ
      μεγ ← Α[i, j]
    ΤΕΛΟΣ_ΑΝ
  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
  ΜΧ[i] ← μεγ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Για το μέγιστο κάθε γραμμής, η μεταβλητή μεγ αρχικοποιείται μέσα στον εξωτερικό βρόχο με το Α[i, 1] (ώστε να λειτουργεί σωστά και με αρνητικούς αριθμούς!) και ο εσωτερικός βρόχος ξεκινά από j = 2. Για το μέγιστο στήλης j, αρχικοποιούμε μεγ ← Α[1, j] και ελέγχουμε i = 2..Μ. Για ολικό max αρχικοποιούμε μεγ ← Α[1, 1] έξω από τους βρόχους.',
  secondaryTheory: {
    title: '2. Αρχικοποίηση & Όρια Εσωτερικού Βρόχου για max',
    headers: ['Περίπτωση max', 'Αρχικοποίηση μεγ', 'Εσωτερικός Βρόχος'],
    rows: [
      {
        cells: ['Μέγιστο γραμμής i', 'μεγ ← Α[i, 1]', 'ΓΙΑ j ΑΠΟ 2 ΜΕΧΡΙ Ν'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Μέγιστο στήλης j', 'μεγ ← Α[1, j]', 'ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Μ'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Ολικό μέγιστο Α[Μ, Ν]', 'μεγ ← Α[1, 1], γρ ← 1, στ ← 1', 'Διπλός βρόχος 1..Μ, 1..Ν'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Μέγιστο υπό συνθήκη', 'μεγ ← μικρότερη δυνατή τιμή (π.χ. -1) ή σημαία', 'Έλεγχος συνθήκης ΚΑΙ Α[i,j] > μεγ'],
        monoColumns: [1],
      },
    ],
  },
  examples: MAX_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: μεγ ← 0 σε πίνακα με αρνητικά στοιχεία',
      description:
        'Αν όλα τα στοιχεία μίας γραμμής είναι αρνητικά (π.χ. θερμοκρασίες -5, -8, -3), η αρχικοποίηση μεγ ← 0 θα δώσει λανθασμένα 0 αντί -3. Αρχικοποιούμε πάντα με Α[i, 1].',
      badCode: `μεγ ← 0\nΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν`,
      goodCode: `μεγ ← Α[i, 1]\nΓΙΑ j ΑΠΟ 2 ΜΕΧΡΙ Ν`,
    },
    {
      title: 'Παγίδα 2: Μη επανα-αρχικοποίηση του μεγ σε κάθε γραμμή',
      description:
        'Αν θέσουμε μεγ ← Α[1, 1] έξω από το ΓΙΑ i και ξεχάσουμε μεγ ← Α[i, 1] μέσα, το ΜΧ[2] θα κληρονομήσει το μέγιστο της 1ης γραμμής!',
      badCode: `μεγ ← Α[1, 1]\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν ...`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  μεγ ← Α[i, 1]\n  ΓΙΑ j ΑΠΟ 2 ΜΕΧΡΙ Ν ...`,
    },
    {
      title: 'Παγίδα 3: Ξεχασμένες συντεταγμένες γρ, στ κατά την αρχικοποίηση',
      description:
        'Αν το ολικό max βρίσκεται τελικά στο Α[1, 1], το ΑΝ Α[i, j] > μεγ δεν θα γίνει ποτέ ΑΛΗΘΗΣ. Άρα πρέπει από την αρχή να αρχικοποιήσουμε γρ ← 1 και στ ← 1.',
      badCode: `μεγ ← Α[1, 1]\n! Ξεχάστηκαν γρ ← 1, στ ← 1`,
      goodCode: `μεγ ← Α[1, 1]\nγρ ← 1\nστ ← 1`,
    },
    {
      title: 'Παγίδα 4: Διατήρηση παλιού μεγ στο Α[i, 1] κατά το max στήλης',
      description:
        'Στο max στήλης j η αρχικοποίηση είναι Α[1, j] (σταθερή 1η γραμμή), ΟΧΙ Α[j, 1]!',
      badCode: `ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n  μεγ ← Α[j, 1] ! Λάθος!`,
      goodCode: `ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n  μεγ ← Α[1, j]`,
    },
    {
      title: 'Παγίδα 5: Μέγιστο υπό συνθήκη ανά γραμμή — επαναφορά σημαίας',
      description:
        'Όταν ζητείται το μεγαλύτερο άρτιο (ή θετικό) στοιχείο ΚΑΘΕ γραμμής, η σημαία βρέθηκε ← ΨΕΥΔΗΣ πρέπει να μηδενίζεται στην αρχή ΚΑΘΕ γραμμής (μέσα στο ΓΙΑ i).',
      badCode: `βρέθηκε ← ΨΕΥΔΗΣ\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν ...`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  βρέθηκε ← ΨΕΥΔΗΣ\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν ...`,
    },
  ],
};
