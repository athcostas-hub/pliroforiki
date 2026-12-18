import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { buildMatrixState, makeMatrixStep } from './matrixHelpers';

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
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Εύρεση μέγιστου ανά γραμμή'
      ) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          rowSummaries: [...maxArr],
          rowSummaryLabel: 'ΜΧ[i]',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          3,
          'neutral',
          { i: '?', j: '?', μεγ: '?' },
          [],
          'ΑΡΧΗ: Σε κάθε γραμμή i ορίζουμε υποψήφιο μέγιστο το Α[i, 1] και ελέγχουμε j = 2..4.',
          snap(undefined, undefined, undefined, 'Εύρεση μέγιστου στοιχείου ανά γραμμή'),
          'node-start'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            4,
            'true',
            { i: r, j: '?', μεγ: '?' },
            [],
            `Εξωτερικός βρόχος: i = ${r} (από 1 μέχρι 3).`,
            snap(r, undefined, (rr) => (rr < r ? 'sorted' : rr === r ? 'active' : 'default'), `Έναρξη γραμμής ${r}`),
            'node-loop-i'
          )
        );
        let curMax = mat[r - 1][0];
        let maxCol = 1;
        steps.push(
          makeMatrixStep(
            5,
            'neutral',
            { i: r, j: 1, 'Α[i,1]': curMax, μεγ: curMax },
            [],
            `Γραμμή i=${r}: μεγ ← Α[${r}, 1] (= ${curMax}).`,
            snap(r, 1, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === 1 ? 'found' : 'default'), `Γραμμή ${r}: Αρχικό μεγ ← Α[${r}, 1] = ${curMax}`),
            'node-prep'
          )
        );
        for (let c = 2; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          const beat = val > curMax;
          steps.push(
            makeMatrixStep(
              6,
              'true',
              { i: r, j: c, 'Α[i,j]': val, μεγ: curMax },
              [],
              `Εσωτερικός βρόχος: j = ${c} (από 2 μέχρι 4).`,
              snap(
                r,
                c,
                (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === maxCol ? 'found' : rr === r && cc === c ? 'active' : 'default'),
                `Γραμμή ${r}: έλεγχος Α[${r}, ${c}] = ${val}`
              ),
              'node-loop-j'
            )
          );
          steps.push(
            makeMatrixStep(
              7,
              beat ? 'true' : 'false',
              { i: r, j: c, 'Α[i,j]': val, μεγ: curMax },
              [],
              beat ? `ΑΝ Α[${r}, ${c}] (${val}) > μεγ (${curMax}) → ΑΛΗΘΗΣ.` : `ΑΝ Α[${r}, ${c}] (${val}) > μεγ (${curMax}) → ΨΕΥΔΗΣ.`,
              snap(
                r,
                c,
                (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === maxCol ? 'found' : rr === r && cc === c ? 'compare' : 'default'),
                `Γραμμή ${r}: σύγκριση ${val} vs ${curMax}`
              ),
              'node-cond'
            )
          );
          if (beat) {
            curMax = val;
            maxCol = c;
            steps.push(
              makeMatrixStep(
                8,
                'true',
                { i: r, j: c, 'Α[i,j]': val, μεγ: curMax },
                [],
                `μεγ ← Α[${r}, ${c}] = ${curMax}.`,
                snap(
                  r,
                  c,
                  (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === maxCol ? 'found' : 'default'),
                  `Γραμμή ${r}: νέο max = ${curMax}`
                ),
                'node-body'
              )
            );
          }
          steps.push(
            makeMatrixStep(
              10,
              'neutral',
              { i: r, j: c, μεγ: curMax },
              [],
              c < 4 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): ολοκληρώθηκε η αναζήτηση στη γραμμή ${r}.`,
              snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === maxCol ? 'found' : 'default'), `Γραμμή ${r}: τρέχον max = ${curMax}`),
              'node-loop-j'
            )
          );
        }
        maxArr[r - 1] = curMax;
        steps.push(
          makeMatrixStep(
            11,
            'true',
            { i: r, μεγ: curMax, [`ΜΧ[${r}]`]: curMax },
            [],
            `ΜΧ[${r}] ← ${curMax}.`,
            snap(r, maxCol, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === maxCol ? 'sorted' : 'default'), `ΜΧ[${r}] = ${curMax}`),
            'node-prep'
          )
        );
        steps.push(
          makeMatrixStep(
            12,
            'neutral',
            { i: r, μεγ: curMax, [`ΜΧ[${r}]`]: curMax },
            [],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ολοκληρώθηκαν όλες οι γραμμές.`,
            snap(r, undefined, (rr) => (rr <= r ? 'sorted' : 'default'), `Ολοκλήρωση γραμμής ${r}`),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          13,
          'true',
          { ΜΧ: maxArr.join(', ') },
          [maxArr.join(' ')],
          `ΓΡΑΨΕ ΜΧ: Μέγιστα ανά γραμμή = [${maxArr.join(', ')}].`,
          snap(undefined, undefined, (r, c) => (mat[r - 1][c - 1] === maxArr[r - 1] ? 'sorted' : 'default'), `Μέγιστα γραμμών ΜΧ = [${maxArr.join(', ')}]`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          14,
          'neutral',
          { ΜΧ: maxArr.join(', ') },
          [maxArr.join(' ')],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εύρεση μέγιστου γραμμών.',
          snap(undefined, undefined, (r, c) => (mat[r - 1][c - 1] === maxArr[r - 1] ? 'sorted' : 'default'), `Μέγιστα γραμμών ΜΧ = [${maxArr.join(', ')}]`),
          'node-end'
        )
      );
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
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Εύρεση μέγιστου κάθε στήλης'
      ) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          colSummaries: [...maxCols],
          colSummaryLabel: 'ΜΣ[j]',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          3,
          'neutral',
          { j: '?', i: '?', μεγ: '?' },
          [],
          'ΑΡΧΗ: Σάρωση ανά στήλη j=1..4: μεγ ← Α[1, j] και έλεγχος i = 2..3.',
          snap(undefined, undefined, undefined, 'Εύρεση μέγιστου κάθε στήλης'),
          'node-start'
        )
      );
      for (let c = 1; c <= 4; c++) {
        steps.push(
          makeMatrixStep(
            4,
            'true',
            { j: c, i: '?', μεγ: '?' },
            [],
            `Εξωτερικός βρόχος: j = ${c} (από 1 μέχρι 4).`,
            snap(undefined, c, (_rr, cc) => (cc < c ? 'sorted' : cc === c ? 'active' : 'default'), `Έναρξη στήλης ${c}`),
            'node-loop-j'
          )
        );
        let curMax = mat[0][c - 1];
        let maxRow = 1;
        steps.push(
          makeMatrixStep(
            5,
            'neutral',
            { j: c, i: 1, 'Α[1,j]': curMax, μεγ: curMax },
            [],
            `Στήλη ${c}: μεγ ← Α[1, ${c}] = ${curMax}.`,
            snap(1, c, (rr, cc) => (cc < c ? 'sorted' : rr === 1 && cc === c ? 'found' : 'default'), `Στήλη ${c}: Αρχικό μεγ = ${curMax}`),
            'node-prep'
          )
        );
        for (let r = 2; r <= 3; r++) {
          const val = mat[r - 1][c - 1];
          const beat = val > curMax;
          steps.push(
            makeMatrixStep(
              6,
              'true',
              { j: c, i: r, 'Α[i,j]': val, μεγ: curMax },
              [],
              `Εσωτερικός βρόχος: i = ${r} (από 2 μέχρι 3).`,
              snap(
                r,
                c,
                (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === maxRow ? 'found' : cc === c && rr === r ? 'active' : 'default'),
                `Στήλη ${c}: έλεγχος Α[${r}, ${c}] = ${val}`
              ),
              'node-loop-i'
            )
          );
          steps.push(
            makeMatrixStep(
              7,
              beat ? 'true' : 'false',
              { j: c, i: r, 'Α[i,j]': val, μεγ: curMax },
              [],
              beat ? `ΑΝ Α[${r}, ${c}] (${val}) > μεγ (${curMax}) → ΑΛΗΘΗΣ.` : `ΑΝ Α[${r}, ${c}] (${val}) > μεγ (${curMax}) → ΨΕΥΔΗΣ.`,
              snap(
                r,
                c,
                (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === maxRow ? 'found' : cc === c && rr === r ? 'compare' : 'default'),
                `Στήλη ${c}: σύγκριση ${val} vs ${curMax}`
              ),
              'node-cond'
            )
          );
          if (beat) {
            curMax = val;
            maxRow = r;
            steps.push(
              makeMatrixStep(
                8,
                'true',
                { j: c, i: r, 'Α[i,j]': val, μεγ: curMax },
                [],
                `μεγ ← Α[${r}, ${c}] = ${curMax}.`,
                snap(
                  r,
                  c,
                  (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === maxRow ? 'found' : 'default'),
                  `Στήλη ${c}: νέο max = ${curMax}`
                ),
                'node-body'
              )
            );
          }
          steps.push(
            makeMatrixStep(
              10,
              'neutral',
              { j: c, i: r, μεγ: curMax },
              [],
              r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): τέλος αναζήτησης στήλης ${c}.`,
              snap(r, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === maxRow ? 'found' : 'default'), `Στήλη ${c}: τρέχον max = ${curMax}`),
              'node-loop-i'
            )
          );
        }
        maxCols[c - 1] = curMax;
        steps.push(
          makeMatrixStep(
            11,
            'true',
            { j: c, μεγ: curMax, [`ΜΣ[${c}]`]: curMax },
            [],
            `ΜΣ[${c}] ← ${curMax}.`,
            snap(maxRow, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === maxRow ? 'sorted' : 'default'), `ΜΣ[${c}] = ${curMax}`),
            'node-prep'
          )
        );
        steps.push(
          makeMatrixStep(
            12,
            'neutral',
            { j: c, μεγ: curMax, [`ΜΣ[${c}]`]: curMax },
            [],
            c < 4 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): ολοκληρώθηκαν όλες οι στήλες.`,
            snap(undefined, c, (_rr, cc) => (cc <= c ? 'sorted' : 'default'), `Ολοκλήρωση στήλης ${c}`),
            'node-loop-j'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          13,
          'true',
          { ΜΣ: maxCols.join(', ') },
          [maxCols.join(' ')],
          `ΓΡΑΨΕ ΜΣ: Μέγιστα στηλών = [${maxCols.join(', ')}].`,
          snap(undefined, undefined, (r, c) => (mat[r - 1][c - 1] === maxCols[c - 1] ? 'sorted' : 'default'), `Μέγιστα στηλών ΜΣ = [${maxCols.join(', ')}]`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          14,
          'neutral',
          { ΜΣ: maxCols.join(', ') },
          [maxCols.join(' ')],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εύρεση μέγιστου στηλών.',
          snap(undefined, undefined, (r, c) => (mat[r - 1][c - 1] === maxCols[c - 1] ? 'sorted' : 'default'), `Μέγιστα στηλών ΜΣ = [${maxCols.join(', ')}]`),
          'node-end'
        )
      );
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
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = `Τρέχον ολικό max = ${maxVal} στο [${bestR}, ${bestC}]`
      ) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          statusFn,
          statusText,
          stats: [
            { label: 'μεγ', value: maxVal },
            { label: 'Θέση', value: `[${bestR},${bestC}]` },
          ],
        });

      steps.push(
        makeMatrixStep(
          3,
          'neutral',
          { μεγ: '?', γρ: '?', στ: '?' },
          [],
          'ΑΡΧΗ: Αναζήτηση ολικού μεγίστου και των συντεταγμένων (γρ, στ).',
          buildMatrixState({ arrayName: 'Α', values: mat, mode: 'aggregate', statusText: 'Έναρξη αναζήτησης ολικού max' }),
          'node-start'
        )
      );
      steps.push(
        makeMatrixStep(
          4,
          'neutral',
          { μεγ: maxVal, γρ: '?', στ: '?' },
          [],
          `μεγ ← Α[1, 1] (= ${maxVal}).`,
          snap(1, 1, (r, c) => (r === 1 && c === 1 ? 'found' : 'default'), `Αρχικό max = ${maxVal}`),
          'node-prep'
        )
      );
      steps.push(
        makeMatrixStep(
          5,
          'neutral',
          { μεγ: maxVal, γρ: 1, στ: '?' },
          [],
          'γρ ← 1.',
          snap(1, 1, (r, c) => (r === 1 && c === 1 ? 'found' : 'default'), `Αρχική γραμμή γρ = 1`),
          'node-prep'
        )
      );
      steps.push(
        makeMatrixStep(
          6,
          'neutral',
          { μεγ: maxVal, γρ: 1, στ: 1 },
          [],
          `στ ← 1 (αρχική θέση [1, 1]).`,
          snap(1, 1, (r, c) => (r === 1 && c === 1 ? 'found' : 'default'), `Αρχικό max = ${maxVal} στη θέση [1, 1]`),
          'node-prep'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            7,
            'true',
            { i: r, j: '?', μεγ: maxVal, γρ: bestR, στ: bestC },
            [],
            `Εξωτερικός βρόχος: i = ${r} (από 1 μέχρι 3).`,
            snap(r, undefined, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default'), `Σάρωση γραμμής ${r}`),
            'node-loop-i'
          )
        );
        for (let c = 1; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          const beat = val > maxVal;
          steps.push(
            makeMatrixStep(
              8,
              'true',
              { i: r, j: c, 'Α[i,j]': val, μεγ: maxVal, γρ: bestR, στ: bestC },
              [],
              `Εσωτερικός βρόχος: j = ${c} (από 1 μέχρι 4).`,
              snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : rr === r && cc === c ? 'active' : 'default'), `Έλεγχος Α[${r}, ${c}] = ${val}`),
              'node-loop-j'
            )
          );
          steps.push(
            makeMatrixStep(
              9,
              beat ? 'true' : 'false',
              { i: r, j: c, 'Α[i,j]': val, μεγ: maxVal, γρ: bestR, στ: bestC },
              [],
              beat ? `ΑΝ Α[${r}, ${c}] (${val}) > μεγ (${maxVal}) → ΑΛΗΘΗΣ!` : `ΑΝ Α[${r}, ${c}] (${val}) > μεγ (${maxVal}) → ΨΕΥΔΗΣ.`,
              snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : rr === r && cc === c ? 'compare' : 'default')),
              'node-cond'
            )
          );
          if (beat) {
            maxVal = val;
            steps.push(
              makeMatrixStep(
                10,
                'true',
                { i: r, j: c, 'Α[i,j]': val, μεγ: maxVal, γρ: bestR, στ: bestC },
                [],
                `μεγ ← Α[${r}, ${c}] = ${maxVal}.`,
                snap(r, c, (rr, cc) => (rr === r && cc === c ? 'found' : 'default'), `Νέο ολικό max = ${maxVal}`),
                'node-body'
              )
            );
            bestR = r;
            steps.push(
              makeMatrixStep(
                11,
                'true',
                { i: r, j: c, μεγ: maxVal, γρ: bestR, στ: bestC },
                [],
                `γρ ← ${bestR}.`,
                snap(r, c, (rr, cc) => (rr === r && cc === c ? 'found' : 'default'), `Ενημέρωση γραμμής γρ = ${bestR}`),
                'node-body'
              )
            );
            bestC = c;
            steps.push(
              makeMatrixStep(
                12,
                'true',
                { i: r, j: c, μεγ: maxVal, γρ: bestR, στ: bestC },
                [],
                `στ ← ${bestC} (νέα θέση [${bestR}, ${bestC}]).`,
                snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default')),
                'node-body'
              )
            );
          }
          steps.push(
            makeMatrixStep(
              14,
              'neutral',
              { i: r, j: c, μεγ: maxVal, γρ: bestR, στ: bestC },
              [],
              c < 4 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): τέλος γραμμής ${r}.`,
              snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default')),
              'node-loop-j'
            )
          );
        }
        steps.push(
          makeMatrixStep(
            15,
            'neutral',
            { i: r, μεγ: maxVal, γρ: bestR, στ: bestC },
            [],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ολοκληρώθηκε η σάρωση όλου του πίνακα.`,
            snap(r, undefined, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default')),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          16,
          'true',
          { μεγ: maxVal, γρ: bestR, στ: bestC },
          [`${maxVal} ${bestR} ${bestC}`],
          `ΓΡΑΨΕ μεγ, γρ, στ: Μέγιστο = ${maxVal} στη γραμμή ${bestR}, στήλη ${bestC}.`,
          snap(bestR, bestC, (r, c) => (r === bestR && c === bestC ? 'sorted' : 'discarded'), `Ολικό max: ${maxVal} στη θέση [${bestR}, ${bestC}]`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          17,
          'neutral',
          { μεγ: maxVal, γρ: bestR, στ: bestC },
          [`${maxVal} ${bestR} ${bestC}`],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εύρεση ολικού μεγίστου.',
          snap(bestR, bestC, (r, c) => (r === bestR && c === bestC ? 'sorted' : 'discarded'), `Ολικό max: ${maxVal} στη θέση [${bestR}, ${bestC}]`),
          'node-end'
        )
      );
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
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Αρνητικοί αριθμοί — ασφαλής αρχικοποίηση Θ[i, 1]'
      ) =>
        buildMatrixState({
          arrayName: 'Θ',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          rowSummaries: [...maxRows],
          rowSummaryLabel: 'max',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          3,
          'neutral',
          { i: '?', j: '?', μεγ: '?' },
          [],
          'ΑΡΧΗ: Επειδή τα δεδομένα είναι αρνητικά, ΔΕΝ βάζουμε μεγ ← 0! Βάζουμε μεγ ← Θ[i, 1].',
          snap(),
          'node-start'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            4,
            'true',
            { i: r, j: '?', μεγ: '?' },
            [...outs],
            `Εξωτερικός βρόχος: i = ${r} (από 1 μέχρι 3).`,
            snap(r, undefined, (rr) => (rr < r ? 'sorted' : rr === r ? 'active' : 'default'), `Έναρξη γραμμής ${r}`),
            'node-loop-i'
          )
        );
        let curMax = mat[r - 1][0];
        let bestC = 1;
        maxRows[r - 1] = curMax;
        steps.push(
          makeMatrixStep(
            5,
            'neutral',
            { i: r, j: 1, 'Θ[i,1]': curMax, μεγ: curMax },
            [...outs],
            `Γραμμή ${r}: μεγ ← Θ[${r}, 1] (= ${curMax}).`,
            snap(r, 1, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === 1 ? 'found' : 'default'), `Γραμμή ${r}: αρχικό max = ${curMax}`),
            'node-prep'
          )
        );
        for (let c = 2; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          const beat = val > curMax;
          steps.push(
            makeMatrixStep(
              6,
              'true',
              { i: r, j: c, 'Θ[i,j]': val, μεγ: curMax },
              [...outs],
              `Εσωτερικός βρόχος: j = ${c} (από 2 μέχρι 3).`,
              snap(
                r,
                c,
                (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === bestC ? 'found' : rr === r && cc === c ? 'active' : 'default'),
                `Έλεγχος Θ[${r}, ${c}] = ${val}`
              ),
              'node-loop-j'
            )
          );
          steps.push(
            makeMatrixStep(
              7,
              beat ? 'true' : 'false',
              { i: r, j: c, 'Θ[i,j]': val, μεγ: curMax },
              [...outs],
              beat ? `ΑΝ Θ[${r}, ${c}] (${val}) > μεγ (${curMax}) → ΑΛΗΘΗΣ.` : `ΑΝ Θ[${r}, ${c}] (${val}) > μεγ (${curMax}) → ΨΕΥΔΗΣ.`,
              snap(
                r,
                c,
                (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === bestC ? 'found' : rr === r && cc === c ? 'compare' : 'default'),
                `Γραμμή ${r}: σύγκριση ${val} vs ${curMax}`
              ),
              'node-cond'
            )
          );
          if (beat) {
            curMax = val;
            bestC = c;
            maxRows[r - 1] = curMax;
            steps.push(
              makeMatrixStep(
                8,
                'true',
                { i: r, j: c, 'Θ[i,j]': val, μεγ: curMax },
                [...outs],
                `μεγ ← Θ[${r}, ${c}] = ${curMax}.`,
                snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === bestC ? 'found' : 'default'), `Γραμμή ${r}: μεγαλύτερη τιμή = ${curMax}`),
                'node-body'
              )
            );
          }
          steps.push(
            makeMatrixStep(
              10,
              'neutral',
              { i: r, j: c, μεγ: curMax },
              [...outs],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): τέλος γραμμής ${r}.`,
              snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === bestC ? 'found' : 'default'), `Γραμμή ${r}: μεγαλύτερη τιμή = ${curMax}`),
              'node-loop-j'
            )
          );
        }
        outs.push(`${r} ${curMax}`);
        steps.push(
          makeMatrixStep(
            11,
            'true',
            { i: r, μεγ: curMax },
            [...outs],
            `ΓΡΑΨΕ ${r}, ${curMax}: Εκτύπωση μέγιστου γραμμής ${r}.`,
            snap(r, undefined, (rr, cc) => (rr <= r && mat[rr - 1][cc - 1] === maxRows[rr - 1] ? 'sorted' : 'default'), `Γραμμή ${r}: ΓΡΑΨΕ ${r}, ${curMax}`),
            'node-out'
          )
        );
        steps.push(
          makeMatrixStep(
            12,
            'neutral',
            { i: r, μεγ: curMax },
            [...outs],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ολοκληρώθηκαν όλες οι γραμμές.`,
            snap(r, undefined, (rr, cc) => (rr <= r && mat[rr - 1][cc - 1] === maxRows[rr - 1] ? 'sorted' : 'default'), `Ολοκλήρωση γραμμής ${r}`),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          13,
          'neutral',
          { max: maxRows.join(', ') },
          [...outs],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Εντοπίστηκαν με ακρίβεια τα μέγιστα κάθε γραμμής, παρότι όλες οι τιμές ήταν αρνητικές.',
          snap(undefined, undefined, (r, c) => (mat[r - 1][c - 1] === maxRows[r - 1] ? 'sorted' : 'default'), `Μέγιστα: [${maxRows.join(', ')}]`),
          'node-end'
        )
      );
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
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = `Διαγώνιος max = ${maxVal} (θέση [${pos}, ${pos}])`
      ) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow,
          activeCol,
          highlightPattern: 'main-diag',
          mode: 'aggregate',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          3,
          'neutral',
          { μεγ: '?', θεσ: '?' },
          [],
          'ΑΡΧΗ: Αναζήτηση μέγιστου στοιχείου στην κύρια διαγώνιο Α[i, i].',
          snap(undefined, undefined, (r, c) => (r === c ? 'default' : 'discarded'), 'Κύρια διαγώνιος Α[i, i]'),
          'node-start'
        )
      );
      steps.push(
        makeMatrixStep(
          4,
          'neutral',
          { μεγ: maxVal, θεσ: '?' },
          [],
          `μεγ ← Α[1, 1] (= ${maxVal}).`,
          snap(1, 1, (r, c) => (r === 1 && c === 1 ? 'found' : r === c ? 'default' : 'discarded'), `Αρχικό max = ${maxVal}`),
          'node-prep'
        )
      );
      steps.push(
        makeMatrixStep(
          5,
          'neutral',
          { μεγ: maxVal, θεσ: 1 },
          [],
          `θεσ ← 1 (θέση [1, 1]).`,
          snap(1, 1, (r, c) => (r === 1 && c === 1 ? 'found' : r === c ? 'default' : 'discarded'), `Κύρια διαγώνιος: αρχικό max = ${maxVal} (i=1)`),
          'node-prep'
        )
      );
      for (let i = 2; i <= 4; i++) {
        const val = mat[i - 1][i - 1];
        const beat = val > maxVal;
        steps.push(
          makeMatrixStep(
            6,
            'true',
            { i, 'Α[i,i]': val, μεγ: maxVal, θεσ: pos },
            [],
            `Βρόχος ΓΙΑ: i = ${i} (από 2 μέχρι 4).`,
            snap(i, i, (r, c) => (r === pos && c === pos ? 'found' : r === i && c === i ? 'active' : r !== c ? 'discarded' : 'default'), `Έλεγχος Α[${i}, ${i}] = ${val}`),
            'node-loop-i'
          )
        );
        steps.push(
          makeMatrixStep(
            7,
            beat ? 'true' : 'false',
            { i, 'Α[i,i]': val, μεγ: maxVal, θεσ: pos },
            [],
            beat ? `ΑΝ Α[${i}, ${i}] (${val}) > μεγ (${maxVal}) → ΑΛΗΘΗΣ!` : `ΑΝ Α[${i}, ${i}] (${val}) > μεγ (${maxVal}) → ΨΕΥΔΗΣ.`,
            snap(i, i, (r, c) => (r === pos && c === pos ? 'found' : r === i && c === i ? 'compare' : r !== c ? 'discarded' : 'default')),
            'node-cond'
          )
        );
        if (beat) {
          maxVal = val;
          steps.push(
            makeMatrixStep(
              8,
              'true',
              { i, 'Α[i,i]': val, μεγ: maxVal, θεσ: pos },
              [],
              `μεγ ← Α[${i}, ${i}] = ${maxVal}.`,
              snap(i, i, (r, c) => (r === i && c === i ? 'found' : r !== c ? 'discarded' : 'default'), `Νέο max = ${maxVal}`),
              'node-body'
            )
          );
          pos = i;
          steps.push(
            makeMatrixStep(
              9,
              'true',
              { i, μεγ: maxVal, θεσ: pos },
              [],
              `θεσ ← ${pos}.`,
              snap(i, i, (r, c) => (r === pos && c === pos ? 'found' : r !== c ? 'discarded' : 'default')),
              'node-body'
            )
          );
        }
        steps.push(
          makeMatrixStep(
            11,
            'neutral',
            { i, μεγ: maxVal, θεσ: pos },
            [],
            i < 4 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενος δείκτης i = ${i + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ελέγχθηκε όλη η διαγώνιος.`,
            snap(i, i, (r, c) => (r === pos && c === pos ? 'found' : r !== c ? 'discarded' : 'default')),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          12,
          'true',
          { μεγ: maxVal, θεσ: pos },
          [`${maxVal} ${pos}`],
          `ΓΡΑΨΕ μεγ, θεσ: Μέγιστο κύριας διαγωνίου = ${maxVal} στο Α[${pos}, ${pos}].`,
          snap(pos, pos, (r, c) => (r === pos && c === pos ? 'sorted' : 'discarded'), `Μέγιστο διαγωνίου: ${maxVal} στο [${pos}, ${pos}]`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          13,
          'neutral',
          { μεγ: maxVal, θεσ: pos },
          [`${maxVal} ${pos}`],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εύρεση μέγιστου διαγωνίου.',
          snap(pos, pos, (r, c) => (r === pos && c === pos ? 'sorted' : 'discarded'), `Μέγιστο διαγωνίου: ${maxVal} στο [${pos}, ${pos}]`),
          'node-end'
        )
      );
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
      '  ΑΚΕΡΑΙΕΣ: Π[3, 4], i, j, σ, μεγ_σ, καλ_στ',
      'ΑΡΧΗ',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    σ ← 0',
      '    ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      σ ← σ + Π[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΑΝ j = 1 ΤΟΤΕ',
      '      μεγ_σ ← σ',
      '      καλ_στ ← 1',
      '    ΑΛΛΙΩΣ_ΑΝ σ > μεγ_σ ΤΟΤΕ',
      '      μεγ_σ ← σ',
      '      καλ_στ ← j',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ καλ_στ, μεγ_σ',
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
      let maxSum: number | string = '?';
      let bestCol: number | string = '?';
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Αναζήτηση στήλης με το μέγιστο άθροισμα'
      ) =>
        buildMatrixState({
          arrayName: 'Π',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          colSummaries: [...colSums],
          colSummaryLabel: 'Σύνολο',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          3,
          'neutral',
          { μεγ_σ: '?', καλ_στ: '?' },
          [],
          'ΑΡΧΗ: Υπολογίζουμε το άθροισμα κάθε στήλης με ασφαλή αρχικοποίηση στην 1η στήλη (j = 1).',
          snap(),
          'node-start'
        )
      );
      for (let c = 1; c <= 4; c++) {
        steps.push(
          makeMatrixStep(
            4,
            'true',
            { j: c, σ: '?', μεγ_σ: maxSum, καλ_στ: bestCol },
            [],
            `Εξωτερικός βρόχος: j = ${c} (από 1 μέχρι 4).`,
            snap(undefined, c, (_rr, cc) => (cc === bestCol ? 'found' : cc === c ? 'active' : 'default'), `Έναρξη στήλης ${c}`),
            'node-loop-j'
          )
        );
        let s = 0;
        steps.push(
          makeMatrixStep(
            5,
            'neutral',
            { j: c, σ: 0, μεγ_σ: maxSum, καλ_στ: bestCol },
            [],
            `Στήλη ${c}: σ ← 0.`,
            snap(undefined, c, (_rr, cc) => (cc === bestCol ? 'found' : 'default'), `Στήλη ${c}: σ ← 0`),
            'node-prep'
          )
        );
        for (let r = 1; r <= 3; r++) {
          const val = mat[r - 1][c - 1];
          steps.push(
            makeMatrixStep(
              6,
              'true',
              { j: c, i: r, 'Π[i,j]': val, σ: s, μεγ_σ: maxSum, καλ_στ: bestCol },
              [],
              `Εσωτερικός βρόχος: i = ${r} (από 1 μέχρι 3).`,
              snap(r, c, (rr, cc) => (rr === r && cc === c ? 'active' : cc === bestCol ? 'found' : 'default'), `Στήλη ${c}, γραμμή ${r}`),
              'node-loop-i'
            )
          );
          s += val;
          steps.push(
            makeMatrixStep(
              7,
              'true',
              { j: c, i: r, 'Π[i,j]': val, σ: s, μεγ_σ: maxSum, καλ_στ: bestCol },
              [],
              `σ ← σ + Π[${r}, ${c}] (${val}) = ${s}.`,
              snap(r, c, (rr, cc) => (rr === r && cc === c ? 'active' : cc === bestCol ? 'found' : 'default'), `Στήλη ${c}: μερικό σ = ${s}`),
              'node-body'
            )
          );
          steps.push(
            makeMatrixStep(
              8,
              'neutral',
              { j: c, i: r, σ: s, μεγ_σ: maxSum, καλ_στ: bestCol },
              [],
              r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): σύνολο στήλης ${c} = ${s}.`,
              snap(r, c, (_rr, cc) => (cc === bestCol ? 'found' : 'default'), `Στήλη ${c}: σύνολο σ = ${s}`),
              'node-loop-i'
            )
          );
        }
        colSums[c - 1] = s;
        if (c === 1) {
          steps.push(
            makeMatrixStep(
              9,
              'true',
              { j: c, σ: s, μεγ_σ: maxSum, καλ_στ: bestCol },
              [],
              'ΑΝ j = 1 ΤΟΤΕ → ΑΛΗΘΗΣ! Η 1η στήλη αρχικοποιεί το μεγ_σ (λειτουργεί και για αρνητικά αθροίσματα).',
              snap(undefined, c, (_rr, cc) => (cc === c ? 'compare' : 'default'), `Αρχικοποίηση με 1η στήλη (σ = ${s})`),
              'node-cond'
            )
          );
          maxSum = s;
          steps.push(
            makeMatrixStep(
              10,
              'true',
              { j: c, σ: s, μεγ_σ: maxSum, καλ_στ: bestCol },
              [],
              `μεγ_σ ← ${maxSum}.`,
              snap(undefined, c, (_rr, cc) => (cc === c ? 'found' : 'default'), `Αρχικό μεγ_σ = ${maxSum}`),
              'node-body'
            )
          );
          bestCol = 1;
          steps.push(
            makeMatrixStep(
              11,
              'true',
              { j: c, σ: s, μεγ_σ: maxSum, καλ_στ: bestCol },
              [],
              'καλ_στ ← 1.',
              snap(undefined, c, (_rr, cc) => (cc === bestCol ? 'found' : 'default'), `Κορυφαία: Στήλη 1 (${maxSum})`),
              'node-body'
            )
          );
        } else {
          const beat = s > Number(maxSum);
          steps.push(
            makeMatrixStep(
              12,
              beat ? 'true' : 'false',
              { j: c, σ: s, μεγ_σ: maxSum, καλ_στ: bestCol },
              [],
              beat ? `ΑΛΛΙΩΣ_ΑΝ σ (${s}) > μεγ_σ (${maxSum}) → ΑΛΗΘΗΣ! Νέα καλύτερη στήλη.` : `ΑΛΛΙΩΣ_ΑΝ σ (${s}) > μεγ_σ (${maxSum}) → ΨΕΥΔΗΣ.`,
              snap(undefined, c, (_rr, cc) => (cc === bestCol ? 'found' : cc === c ? 'compare' : 'default'), `Στήλη ${c} (σ=${s}) vs μεγ_σ=${maxSum}`),
              'node-cond'
            )
          );
          if (beat) {
            maxSum = s;
            steps.push(
              makeMatrixStep(
                13,
                'true',
                { j: c, σ: s, μεγ_σ: maxSum, καλ_στ: bestCol },
                [],
                `μεγ_σ ← ${maxSum}.`,
                snap(undefined, c, (_rr, cc) => (cc === c ? 'found' : 'default'), `Νέο μεγ_σ = ${maxSum}`),
                'node-body'
              )
            );
            bestCol = c;
            steps.push(
              makeMatrixStep(
                14,
                'true',
                { j: c, σ: s, μεγ_σ: maxSum, καλ_στ: bestCol },
                [],
                `καλ_στ ← ${bestCol}.`,
                snap(undefined, c, (_rr, cc) => (cc === bestCol ? 'found' : 'default'), `Κορυφαία: Στήλη ${bestCol} (${maxSum})`),
                'node-body'
              )
            );
          }
        }
        steps.push(
          makeMatrixStep(
            16,
            'neutral',
            { j: c, σ: s, μεγ_σ: maxSum, καλ_στ: bestCol },
            [],
            c < 4 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): ελέγχθηκαν όλες οι στήλες.`,
            snap(undefined, c, (_rr, cc) => (cc === bestCol ? 'found' : 'default'), `Κορυφαία: Στήλη ${bestCol} (${maxSum})`),
            'node-loop-j'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          17,
          'true',
          { καλ_στ: bestCol, μεγ_σ: maxSum },
          [`${bestCol} ${maxSum}`],
          `ΓΡΑΨΕ καλ_στ, μεγ_σ: Νικήτρια είναι η στήλη ${bestCol} με σύνολο ${maxSum}.`,
          snap(undefined, Number(bestCol), (_r, c) => (c === bestCol ? 'sorted' : 'discarded'), `Νικήτρια Στήλη ${bestCol} (Σύνολο = ${maxSum})`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          18,
          'neutral',
          { καλ_στ: bestCol, μεγ_σ: maxSum },
          [`${bestCol} ${maxSum}`],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εύρεση καλύτερης στήλης.',
          snap(undefined, Number(bestCol), (_r, c) => (c === bestCol ? 'sorted' : 'discarded'), `Νικήτρια Στήλη ${bestCol} (Σύνολο = ${maxSum})`),
          'node-end'
        )
      );
      return steps;
    },
  },
  {
    id: 'mat-max-count-ties',
    title: 'Πλήθος εμφανίσεων του ολικού max',
    summary: 'Εντοπίζει το ολικό max και μετράει σε πόσα κελιά εμφανίζεται (ισοβαθμίες).',
    inputsSpec: [{ name: 'τιμή', min: 20, max: 50, step: 10 }],
    presets: [
      { label: 'τιμή = 40 (4 ισοβαθμίες)', values: { τιμή: 40 } },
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
      let maxVal = mat[0][0];
      let bestR = 1;
      let bestC = 1;
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Εύρεση ολικού max και ισοβαθμιών'
      ) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          3,
          'neutral',
          { μεγ: '?', πλ: '?' },
          [],
          'ΑΡΧΗ: 1ο πέρασμα για εύρεση ολικού max, 2ο πέρασμα για καταμέτρηση ισοβαθμιών.',
          snap(),
          'node-start'
        )
      );
      steps.push(
        makeMatrixStep(
          4,
          'neutral',
          { μεγ: maxVal, πλ: '?' },
          [],
          `μεγ ← Α[1, 1] (= ${maxVal}).`,
          snap(1, 1, (r, c) => (r === 1 && c === 1 ? 'found' : 'default'), `1ο Πέρασμα: αρχικό μεγ = ${maxVal}`),
          'node-prep'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            5,
            'true',
            { i: r, j: '?', μεγ: maxVal },
            [],
            `1ο Πέρασμα — ΓΙΑ i = ${r}.`,
            snap(r, undefined, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default'), `1ο Πέρασμα: γραμμή ${r}`),
            'node-loop-i'
          )
        );
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          const beat = val > maxVal;
          steps.push(
            makeMatrixStep(
              6,
              'true',
              { i: r, j: c, 'Α[i,j]': val, μεγ: maxVal },
              [],
              `1ο Πέρασμα — ΓΙΑ j = ${c}.`,
              snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : rr === r && cc === c ? 'active' : 'default'), `1ο Πέρασμα: Α[${r}, ${c}] = ${val}`),
              'node-loop-j'
            )
          );
          steps.push(
            makeMatrixStep(
              7,
              beat ? 'true' : 'false',
              { i: r, j: c, 'Α[i,j]': val, μεγ: maxVal },
              [],
              beat ? `ΑΝ Α[${r}, ${c}] (${val}) > μεγ (${maxVal}) → ΑΛΗΘΗΣ.` : `ΑΝ Α[${r}, ${c}] (${val}) > μεγ (${maxVal}) → ΨΕΥΔΗΣ.`,
              snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : rr === r && cc === c ? 'compare' : 'default'), `1ο Πέρασμα: ${val} vs ${maxVal}`),
              'node-cond'
            )
          );
          if (beat) {
            maxVal = val;
            bestR = r;
            bestC = c;
            steps.push(
              makeMatrixStep(
                8,
                'true',
                { i: r, j: c, 'Α[i,j]': val, μεγ: maxVal },
                [],
                `μεγ ← Α[${r}, ${c}] = ${maxVal}.`,
                snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default'), `1ο Πέρασμα: νέο μεγ = ${maxVal}`),
                'node-body'
              )
            );
          }
          steps.push(
            makeMatrixStep(
              10,
              'neutral',
              { i: r, j: c, μεγ: maxVal },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): τέλος γραμμής ${r}.`,
              snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default'), `1ο Πέρασμα: μεγ = ${maxVal}`),
              'node-loop-j'
            )
          );
        }
        steps.push(
          makeMatrixStep(
            11,
            'neutral',
            { i: r, μεγ: maxVal },
            [],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ολοκληρώθηκε το 1ο πέρασμα (μεγ = ${maxVal}).`,
            snap(r, undefined, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default'), `1ο Πέρασμα: ολικό max = ${maxVal}`),
            'node-loop-i'
          )
        );
      }
      let cnt = 0;
      const ties = new Set<string>();
      steps.push(
        makeMatrixStep(
          12,
          'neutral',
          { μεγ: maxVal, πλ: 0 },
          [],
          `πλ ← 0: Ξεκινάμε το 2ο πέρασμα για καταμέτρηση εμφανίσεων του ${maxVal}.`,
          snap(undefined, undefined, undefined, `Ολικό max = ${maxVal} — Αναζήτηση όλων των εμφανίσεων`),
          'node-prep'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            13,
            'true',
            { μεγ: maxVal, i: r, j: '?', πλ: cnt },
            [],
            `2ο Πέρασμα — ΓΙΑ i = ${r}.`,
            snap(r, undefined, (rr, cc) => (ties.has(`${rr}-${cc}`) ? 'sorted' : rr < r ? 'discarded' : 'default'), `2ο Πέρασμα: γραμμή ${r}`),
            'node-loop-i'
          )
        );
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          const isTie = val === maxVal;
          steps.push(
            makeMatrixStep(
              14,
              'true',
              { μεγ: maxVal, i: r, j: c, 'Α[i,j]': val, πλ: cnt },
              [],
              `2ο Πέρασμα — ΓΙΑ j = ${c}.`,
              snap(
                r,
                c,
                (rr, cc) => {
                  if (rr === r && cc === c) return 'active';
                  if (ties.has(`${rr}-${cc}`)) return 'sorted';
                  if (rr < r || (rr === r && cc < c)) return 'discarded';
                  return 'default';
                },
                `Έλεγχος Α[${r}, ${c}] = ${val}`
              ),
              'node-loop-j'
            )
          );
          steps.push(
            makeMatrixStep(
              15,
              isTie ? 'true' : 'false',
              { μεγ: maxVal, i: r, j: c, 'Α[i,j]': val, πλ: cnt },
              [],
              isTie ? `ΑΝ Α[${r}, ${c}] (${val}) = μεγ (${maxVal}) → ΑΛΗΘΗΣ!` : `ΑΝ Α[${r}, ${c}] (${val}) = μεγ (${maxVal}) → ΨΕΥΔΗΣ.`,
              snap(
                r,
                c,
                (rr, cc) => {
                  if (rr === r && cc === c) return isTie ? 'found' : 'discarded';
                  if (ties.has(`${rr}-${cc}`)) return 'sorted';
                  if (rr < r || (rr === r && cc < c)) return 'discarded';
                  return 'default';
                },
                `Εύρεση ισοβαθμιών (${maxVal}): πλ = ${cnt}`
              ),
              'node-cond'
            )
          );
          if (isTie) {
            cnt++;
            ties.add(`${r}-${c}`);
            steps.push(
              makeMatrixStep(
                16,
                'true',
                { μεγ: maxVal, i: r, j: c, 'Α[i,j]': val, πλ: cnt },
                [],
                `πλ ← πλ + 1 = ${cnt}.`,
                snap(
                  r,
                  c,
                  (rr, cc) => {
                    if (rr === r && cc === c) return 'found';
                    if (ties.has(`${rr}-${cc}`)) return 'sorted';
                    if (rr < r || (rr === r && cc < c)) return 'discarded';
                    return 'default';
                  },
                  `Ισοβαθμία στο [${r}, ${c}]! πλ = ${cnt}`
                ),
                'node-body'
              )
            );
          }
          steps.push(
            makeMatrixStep(
              18,
              'neutral',
              { μεγ: maxVal, i: r, j: c, πλ: cnt },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): τέλος γραμμής ${r}.`,
              snap(
                r,
                c,
                (rr, cc) => {
                  if (ties.has(`${rr}-${cc}`)) return 'sorted';
                  if (rr < r || (rr === r && cc <= c)) return 'discarded';
                  return 'default';
                },
                `Εύρεση ισοβαθμιών (${maxVal}): πλ = ${cnt}`
              ),
              'node-loop-j'
            )
          );
        }
        steps.push(
          makeMatrixStep(
            19,
            'neutral',
            { μεγ: maxVal, i: r, πλ: cnt },
            [],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ολοκληρώθηκε το 2ο πέρασμα.`,
            snap(
              r,
              undefined,
              (rr, cc) => (ties.has(`${rr}-${cc}`) ? 'sorted' : rr <= r ? 'discarded' : 'default'),
              `Μέγιστο ${maxVal} · Πλήθος: ${cnt}`
            ),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          20,
          'true',
          { μεγ: maxVal, πλ: cnt },
          [`${maxVal} ${cnt}`],
          `ΓΡΑΨΕ μεγ, πλ: Το μέγιστο ${maxVal} εμφανίστηκε ${cnt} φορές.`,
          snap(undefined, undefined, (r, c) => (ties.has(`${r}-${c}`) ? 'sorted' : 'discarded'), `Μέγιστο ${maxVal} · Πλήθος: ${cnt}`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          21,
          'neutral',
          { μεγ: maxVal, πλ: cnt },
          [`${maxVal} ${cnt}`],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η καταμέτρηση ισοβαθμιών.',
          snap(undefined, undefined, (r, c) => (ties.has(`${r}-${c}`) ? 'sorted' : 'discarded'), `Μέγιστο ${maxVal} · Πλήθος: ${cnt}`),
          'node-end'
        )
      );
      return steps;
    },
  },
  {
    id: 'mat-max-row-names',
    title: 'Καλύτερη επίδοση & Παράλληλο Όνομα',
    summary: 'Εντοπισμός γραμμής με το υψηλότερο στοιχείο και εμφάνιση ονόματος από παράλληλο ΟΝ[i].',
    inputsSpec: [{ name: 'σκορ2', min: 10, max: 100, step: 1 }],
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
      let bestC = 1;
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = `Κορυφαίος έως τώρα: ${names[bestR - 1]} (${maxVal})`
      ) =>
        buildMatrixState({
          arrayName: 'Σ',
          values: mat,
          rowLabels: names,
          activeRow,
          activeCol,
          mode: 'aggregate',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          4,
          'neutral',
          { μεγ: '?', θεσ_γρ: '?' },
          [],
          'ΑΡΧΗ: Αναζήτηση καλύτερης επίδοσης και του παράλληλου ονόματος ΟΝ[θεσ_γρ].',
          snap(undefined, undefined, undefined, 'Έναρξη αναζήτησης κορυφαίου αθλητή'),
          'node-start'
        )
      );
      steps.push(
        makeMatrixStep(
          5,
          'neutral',
          { μεγ: maxVal, θεσ_γρ: '?' },
          [],
          `μεγ ← Σ[1, 1] (= ${maxVal}).`,
          snap(1, 1, (r, c) => (r === 1 && c === 1 ? 'found' : 'default'), `Αρχικό max = ${maxVal}`),
          'node-prep'
        )
      );
      steps.push(
        makeMatrixStep(
          6,
          'neutral',
          { μεγ: maxVal, θεσ_γρ: 1, ΟΝ: names[0] },
          [],
          `θεσ_γρ ← 1 (${names[0]}).`,
          snap(1, 1, (r, c) => (r === 1 && c === 1 ? 'found' : 'default'), `Αρχικό max = ${maxVal} (${names[0]})`),
          'node-prep'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            7,
            'true',
            { i: r, j: '?', μεγ: maxVal, θεσ_γρ: bestR, Νικητής: names[bestR - 1] },
            [],
            `Εξωτερικός βρόχος: i = ${r} (${names[r - 1]}).`,
            snap(r, undefined, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default'), `Αθλητής ${names[r - 1]}`),
            'node-loop-i'
          )
        );
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          const beat = val > maxVal;
          steps.push(
            makeMatrixStep(
              8,
              'true',
              { i: r, j: c, 'Σ[i,j]': val, μεγ: maxVal, θεσ_γρ: bestR, Νικητής: names[bestR - 1] },
              [],
              `Εσωτερικός βρόχος: j = ${c} (προσπάθεια ${c}).`,
              snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : rr === r && cc === c ? 'active' : 'default'), `Έλεγχος Σ[${r}, ${c}] = ${val}`),
              'node-loop-j'
            )
          );
          steps.push(
            makeMatrixStep(
              9,
              beat ? 'true' : 'false',
              { i: r, j: c, 'Σ[i,j]': val, μεγ: maxVal, θεσ_γρ: bestR, Νικητής: names[bestR - 1] },
              [],
              beat ? `ΑΝ Σ[${r}, ${c}] (${val}) > μεγ (${maxVal}) → ΑΛΗΘΗΣ!` : `ΑΝ Σ[${r}, ${c}] (${val}) > μεγ (${maxVal}) → ΨΕΥΔΗΣ.`,
              snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : rr === r && cc === c ? 'compare' : 'default')),
              'node-cond'
            )
          );
          if (beat) {
            maxVal = val;
            bestC = c;
            steps.push(
              makeMatrixStep(
                10,
                'true',
                { i: r, j: c, 'Σ[i,j]': val, μεγ: maxVal, θεσ_γρ: bestR },
                [],
                `μεγ ← Σ[${r}, ${c}] = ${maxVal}.`,
                snap(r, c, (rr, cc) => (rr === r && cc === c ? 'found' : 'default'), `Νέα κορυφαία επίδοση: ${maxVal}`),
                'node-body'
              )
            );
            bestR = r;
            steps.push(
              makeMatrixStep(
                11,
                'true',
                { i: r, j: c, μεγ: maxVal, θεσ_γρ: bestR, Νικητής: names[bestR - 1] },
                [],
                `θεσ_γρ ← ${bestR} (${names[bestR - 1]}).`,
                snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default')),
                'node-body'
              )
            );
          }
          steps.push(
            makeMatrixStep(
              13,
              'neutral',
              { i: r, j: c, μεγ: maxVal, θεσ_γρ: bestR, Νικητής: names[bestR - 1] },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη προσπάθεια j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): τέλος προσπαθειών για ${names[r - 1]}.`,
              snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default')),
              'node-loop-j'
            )
          );
        }
        steps.push(
          makeMatrixStep(
            14,
            'neutral',
            { i: r, μεγ: maxVal, θεσ_γρ: bestR, Νικητής: names[bestR - 1] },
            [],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενος αθλητής i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ελέγχθηκαν όλοι οι αθλητές.`,
            snap(r, undefined, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default')),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          15,
          'true',
          { Νικητής: names[bestR - 1], μεγ: maxVal },
          [`${names[bestR - 1]} ${maxVal}`],
          `ΓΡΑΨΕ ΟΝ[θεσ_γρ], μεγ: Πρώτος/η ${names[bestR - 1]} με επίδοση ${maxVal}.`,
          snap(bestR, undefined, (r) => (r === bestR ? 'sorted' : 'discarded'), `Νικητής: ${names[bestR - 1]} (${maxVal})`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          16,
          'neutral',
          { Νικητής: names[bestR - 1], μεγ: maxVal },
          [`${names[bestR - 1]} ${maxVal}`],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εύρεση κορυφαίου αθλητή.',
          snap(bestR, undefined, (r) => (r === bestR ? 'sorted' : 'discarded'), `Νικητής: ${names[bestR - 1]} (${maxVal})`),
          'node-end'
        )
      );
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
        cells: ['Μέγιστο υπό συνθήκη', 'βρέθηκε ← ΨΕΥΔΗΣ (ασφαλέστερο από -1)', 'Εμφωλευμένο ΑΝ <συνθ> με ΑΝ ΟΧΙ βρέθηκε ΤΟΤΕ ... ΑΛΛΙΩΣ_ΑΝ Α[i, j] > μεγ'],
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
      badCode: `μεγ ← 0\nΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΑΝ Α[i, j] > μεγ ΤΟΤΕ\n    μεγ ← Α[i, j]\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `μεγ ← Α[i, 1]\nΓΙΑ j ΑΠΟ 2 ΜΕΧΡΙ Ν\n  ΑΝ Α[i, j] > μεγ ΤΟΤΕ\n    μεγ ← Α[i, j]\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: Μη επανα-αρχικοποίηση του μεγ σε κάθε γραμμή',
      description:
        'Αν θέσουμε μεγ ← Α[1, 1] έξω από το ΓΙΑ i και ξεχάσουμε μεγ ← Α[i, 1] μέσα, το ΜΧ[2] θα κληρονομήσει το μέγιστο της 1ης γραμμής!',
      badCode: `μεγ ← Α[1, 1]\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    ! ... σύγκριση με μεγ\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  μεγ ← Α[i, 1]\n  ΓΙΑ j ΑΠΟ 2 ΜΕΧΡΙ Ν\n    ! ... σύγκριση με μεγ\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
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
      badCode: `ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n  μεγ ← Α[j, 1] ! Λάθος!\n  ! ... έλεγχος στήλης j\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n  μεγ ← Α[1, j]\n  ! ... έλεγχος στήλης j\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 5: Μέγιστο υπό συνθήκη ανά γραμμή — επαναφορά σημαίας',
      description:
        'Όταν ζητείται το μεγαλύτερο άρτιο (ή θετικό) στοιχείο ΚΑΘΕ γραμμής, η σημαία βρέθηκε ← ΨΕΥΔΗΣ πρέπει να μηδενίζεται στην αρχή ΚΑΘΕ γραμμής (μέσα στο ΓΙΑ i).',
      badCode: `βρέθηκε ← ΨΕΥΔΗΣ\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    ! ... έλεγχος συνθήκης\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  βρέθηκε ← ΨΕΥΔΗΣ\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    ! ... έλεγχος συνθήκης\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
  ],
};
