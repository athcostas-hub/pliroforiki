import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { buildMatrixState, makeMatrixStep } from './matrixHelpers';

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
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Εύρεση ελάχιστης τιμής κάθε γραμμής'
      ) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          rowSummaries: [...minArr],
          rowSummaryLabel: 'ΜΝ[i]',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          3,
          'neutral',
          { i: '?', j: '?', μικ: '?' },
          [],
          'ΑΡΧΗ: Σε κάθε γραμμή θέτουμε μικ ← Α[i, 1] και ελέγχουμε j = 2..4.',
          snap(),
          'node-start'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            4,
            'true',
            { i: r, j: '?', μικ: '?' },
            [],
            `Εξωτερικός βρόχος: i = ${r} (από 1 μέχρι 3).`,
            snap(r, undefined, (rr) => (rr < r ? 'sorted' : rr === r ? 'active' : 'default'), `Έναρξη γραμμής ${r}`),
            'node-loop-i'
          )
        );
        let curMin = mat[r - 1][0];
        let bestC = 1;
        steps.push(
          makeMatrixStep(
            5,
            'neutral',
            { i: r, j: 1, 'Α[i,1]': curMin, μικ: curMin },
            [],
            `Γραμμή ${r}: μικ ← Α[${r}, 1] = ${curMin}.`,
            snap(r, 1, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === 1 ? 'found' : 'default'), `Γραμμή ${r}: αρχικό min = ${curMin}`),
            'node-prep'
          )
        );
        for (let c = 2; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          const beat = val < curMin;
          steps.push(
            makeMatrixStep(
              6,
              'true',
              { i: r, j: c, 'Α[i,j]': val, μικ: curMin },
              [],
              `Εσωτερικός βρόχος: j = ${c} (από 2 μέχρι 4).`,
              snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === bestC ? 'found' : rr === r && cc === c ? 'active' : 'default'), `Έλεγχος Α[${r}, ${c}] = ${val}`),
              'node-loop-j'
            )
          );
          steps.push(
            makeMatrixStep(
              7,
              beat ? 'true' : 'false',
              { i: r, j: c, 'Α[i,j]': val, μικ: curMin },
              [],
              beat ? `ΑΝ Α[${r}, ${c}] (${val}) < μικ (${curMin}) → ΑΛΗΘΗΣ!` : `ΑΝ Α[${r}, ${c}] (${val}) < μικ (${curMin}) → ΨΕΥΔΗΣ.`,
              snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === bestC ? 'found' : rr === r && cc === c ? 'compare' : 'default'), `Γραμμή ${r}: σύγκριση ${val} vs ${curMin}`),
              'node-cond'
            )
          );
          if (beat) {
            curMin = val;
            bestC = c;
            steps.push(
              makeMatrixStep(
                8,
                'true',
                { i: r, j: c, 'Α[i,j]': val, μικ: curMin },
                [],
                `μικ ← Α[${r}, ${c}] = ${curMin}.`,
                snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === bestC ? 'found' : 'default'), `Γραμμή ${r}: νέο min = ${curMin}`),
                'node-body'
              )
            );
          }
          steps.push(
            makeMatrixStep(
              10,
              'neutral',
              { i: r, j: c, μικ: curMin },
              [],
              c < 4 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): τέλος γραμμής ${r}.`,
              snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === bestC ? 'found' : 'default'), `Γραμμή ${r}: τρέχον min = ${curMin}`),
              'node-loop-j'
            )
          );
        }
        minArr[r - 1] = curMin;
        steps.push(
          makeMatrixStep(
            11,
            'true',
            { i: r, μικ: curMin, [`ΜΝ[${r}]`]: curMin },
            [],
            `ΜΝ[${r}] ← ${curMin}.`,
            snap(r, bestC, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === bestC ? 'sorted' : 'default'), `ΜΝ[${r}] = ${curMin}`),
            'node-prep'
          )
        );
        steps.push(
          makeMatrixStep(
            12,
            'neutral',
            { i: r, μικ: curMin, [`ΜΝ[${r}]`]: curMin },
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
          { ΜΝ: minArr.join(', ') },
          [minArr.join(' ')],
          `ΓΡΑΨΕ ΜΝ: Ελάχιστα ανά γραμμή = [${minArr.join(', ')}].`,
          snap(undefined, undefined, (r, c) => (mat[r - 1][c - 1] === minArr[r - 1] ? 'sorted' : 'default'), `ΜΝ = [${minArr.join(', ')}]`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          14,
          'neutral',
          { ΜΝ: minArr.join(', ') },
          [minArr.join(' ')],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εύρεση ελαχίστου γραμμών.',
          snap(undefined, undefined, (r, c) => (mat[r - 1][c - 1] === minArr[r - 1] ? 'sorted' : 'default'), `ΜΝ = [${minArr.join(', ')}]`),
          'node-end'
        )
      );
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
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Εύρεση ελάχιστου ανά στήλη'
      ) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          colSummaries: [...minCols],
          colSummaryLabel: 'ΜΣ[j]',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          3,
          'neutral',
          { j: '?', i: '?', μικ: '?' },
          [],
          'ΑΡΧΗ: Για κάθε στήλη j θέτουμε μικ ← Α[1, j] και ελέγχουμε i = 2..3.',
          snap(),
          'node-start'
        )
      );
      for (let c = 1; c <= 4; c++) {
        steps.push(
          makeMatrixStep(
            4,
            'true',
            { j: c, i: '?', μικ: '?' },
            [],
            `Εξωτερικός βρόχος: j = ${c} (από 1 μέχρι 4).`,
            snap(undefined, c, (_rr, cc) => (cc < c ? 'sorted' : cc === c ? 'active' : 'default'), `Έναρξη στήλης ${c}`),
            'node-loop-j'
          )
        );
        let curMin = mat[0][c - 1];
        let bestR = 1;
        steps.push(
          makeMatrixStep(
            5,
            'neutral',
            { j: c, i: 1, 'Α[1,j]': curMin, μικ: curMin },
            [],
            `Στήλη ${c}: μικ ← Α[1, ${c}] = ${curMin}.`,
            snap(1, c, (rr, cc) => (cc < c ? 'sorted' : rr === 1 && cc === c ? 'found' : 'default'), `Στήλη ${c}: αρχικό min = ${curMin}`),
            'node-prep'
          )
        );
        for (let r = 2; r <= 3; r++) {
          const val = mat[r - 1][c - 1];
          const beat = val < curMin;
          steps.push(
            makeMatrixStep(
              6,
              'true',
              { j: c, i: r, 'Α[i,j]': val, μικ: curMin },
              [],
              `Εσωτερικός βρόχος: i = ${r} (από 2 μέχρι 3).`,
              snap(r, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === bestR ? 'found' : cc === c && rr === r ? 'active' : 'default'), `Έλεγχος Α[${r}, ${c}] = ${val}`),
              'node-loop-i'
            )
          );
          steps.push(
            makeMatrixStep(
              7,
              beat ? 'true' : 'false',
              { j: c, i: r, 'Α[i,j]': val, μικ: curMin },
              [],
              beat ? `ΑΝ Α[${r}, ${c}] (${val}) < μικ (${curMin}) → ΑΛΗΘΗΣ!` : `ΑΝ Α[${r}, ${c}] (${val}) < μικ (${curMin}) → ΨΕΥΔΗΣ.`,
              snap(r, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === bestR ? 'found' : cc === c && rr === r ? 'compare' : 'default'), `Στήλη ${c}: σύγκριση ${val} vs ${curMin}`),
              'node-cond'
            )
          );
          if (beat) {
            curMin = val;
            bestR = r;
            steps.push(
              makeMatrixStep(
                8,
                'true',
                { j: c, i: r, 'Α[i,j]': val, μικ: curMin },
                [],
                `μικ ← Α[${r}, ${c}] = ${curMin}.`,
                snap(r, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === bestR ? 'found' : 'default'), `Στήλη ${c}: νέο min = ${curMin}`),
                'node-body'
              )
            );
          }
          steps.push(
            makeMatrixStep(
              10,
              'neutral',
              { j: c, i: r, μικ: curMin },
              [],
              r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): τέλος στήλης ${c}.`,
              snap(r, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === bestR ? 'found' : 'default'), `Στήλη ${c}: min = ${curMin}`),
              'node-loop-i'
            )
          );
        }
        minCols[c - 1] = curMin;
        steps.push(
          makeMatrixStep(
            11,
            'true',
            { j: c, μικ: curMin, [`ΜΣ[${c}]`]: curMin },
            [],
            `ΜΣ[${c}] ← ${curMin}.`,
            snap(bestR, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === bestR ? 'sorted' : 'default'), `ΜΣ[${c}] = ${curMin}`),
            'node-prep'
          )
        );
        steps.push(
          makeMatrixStep(
            12,
            'neutral',
            { j: c, μικ: curMin, [`ΜΣ[${c}]`]: curMin },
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
          { ΜΣ: minCols.join(', ') },
          [minCols.join(' ')],
          `ΓΡΑΨΕ ΜΣ: Ελάχιστα ανά στήλη = [${minCols.join(', ')}].`,
          snap(undefined, undefined, (r, c) => (mat[r - 1][c - 1] === minCols[c - 1] ? 'sorted' : 'default'), `ΜΣ = [${minCols.join(', ')}]`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          14,
          'neutral',
          { ΜΣ: minCols.join(', ') },
          [minCols.join(' ')],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εύρεση ελαχίστου στηλών.',
          snap(undefined, undefined, (r, c) => (mat[r - 1][c - 1] === minCols[c - 1] ? 'sorted' : 'default'), `ΜΣ = [${minCols.join(', ')}]`),
          'node-end'
        )
      );
      return steps;
    },
  },
  {
    id: 'mat-min-global',
    title: 'Ολικό min & συντεταγμένες',
    summary: 'Εύρεση συνολικού ελαχίστου και θέσης (γρ, στ) στον πίνακα.',
    inputsSpec: [{ name: 'ελάχιστο', min: 1, max: 30, step: 1 }],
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
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = `Τρέχον ολικό min = ${minVal} στο [${bestR}, ${bestC}]`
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
          { μικ: '?', γρ: '?', στ: '?' },
          [],
          'ΑΡΧΗ: Αναζήτηση ολικού ελαχίστου και θέσης (γρ, στ).',
          snap(undefined, undefined, undefined, 'Έναρξη αναζήτησης ολικού min'),
          'node-start'
        )
      );
      steps.push(
        makeMatrixStep(
          4,
          'neutral',
          { μικ: minVal, γρ: '?', στ: '?' },
          [],
          `μικ ← Α[1, 1] (= ${minVal}).`,
          snap(1, 1, (r, c) => (r === 1 && c === 1 ? 'found' : 'default'), `Αρχικό min = ${minVal}`),
          'node-prep'
        )
      );
      steps.push(
        makeMatrixStep(
          5,
          'neutral',
          { μικ: minVal, γρ: 1, στ: '?' },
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
          { μικ: minVal, γρ: 1, στ: 1 },
          [],
          'στ ← 1 (θέση [1, 1]).',
          snap(1, 1, (r, c) => (r === 1 && c === 1 ? 'found' : 'default'), `Αρχικό min = ${minVal} στο [1, 1]`),
          'node-prep'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            7,
            'true',
            { i: r, j: '?', μικ: minVal, γρ: bestR, στ: bestC },
            [],
            `Εξωτερικός βρόχος: i = ${r} (από 1 μέχρι 3).`,
            snap(r, undefined, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : 'default'), `Σάρωση γραμμής ${r}`),
            'node-loop-i'
          )
        );
        for (let c = 1; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          const beat = val < minVal;
          steps.push(
            makeMatrixStep(
              8,
              'true',
              { i: r, j: c, 'Α[i,j]': val, μικ: minVal, γρ: bestR, στ: bestC },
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
              { i: r, j: c, 'Α[i,j]': val, μικ: minVal, γρ: bestR, στ: bestC },
              [],
              beat ? `ΑΝ Α[${r}, ${c}] (${val}) < μικ (${minVal}) → ΑΛΗΘΗΣ!` : `ΑΝ Α[${r}, ${c}] (${val}) < μικ (${minVal}) → ΨΕΥΔΗΣ.`,
              snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : rr === r && cc === c ? 'compare' : 'default')),
              'node-cond'
            )
          );
          if (beat) {
            minVal = val;
            steps.push(
              makeMatrixStep(
                10,
                'true',
                { i: r, j: c, 'Α[i,j]': val, μικ: minVal, γρ: bestR, στ: bestC },
                [],
                `μικ ← Α[${r}, ${c}] = ${minVal}.`,
                snap(r, c, (rr, cc) => (rr === r && cc === c ? 'found' : 'default'), `Νέο min = ${minVal}`),
                'node-body'
              )
            );
            bestR = r;
            steps.push(
              makeMatrixStep(
                11,
                'true',
                { i: r, j: c, μικ: minVal, γρ: bestR, στ: bestC },
                [],
                `γρ ← ${bestR}.`,
                snap(r, c, (rr, cc) => (rr === r && cc === c ? 'found' : 'default')),
                'node-body'
              )
            );
            bestC = c;
            steps.push(
              makeMatrixStep(
                12,
                'true',
                { i: r, j: c, μικ: minVal, γρ: bestR, στ: bestC },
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
              { i: r, j: c, μικ: minVal, γρ: bestR, στ: bestC },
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
            { i: r, μικ: minVal, γρ: bestR, στ: bestC },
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
          { μικ: minVal, γρ: bestR, στ: bestC },
          [`${minVal} ${bestR} ${bestC}`],
          `ΓΡΑΨΕ μικ, γρ, στ: Ελάχιστο = ${minVal} στη θέση [${bestR}, ${bestC}].`,
          snap(bestR, bestC, (r, c) => (r === bestR && c === bestC ? 'sorted' : 'discarded'), `Ολικό min: ${minVal} στο [${bestR}, ${bestC}]`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          17,
          'neutral',
          { μικ: minVal, γρ: bestR, στ: bestC },
          [`${minVal} ${bestR} ${bestC}`],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εύρεση ολικού ελαχίστου.',
          snap(bestR, bestC, (r, c) => (r === bestR && c === bestC ? 'sorted' : 'discarded'), `Ολικό min: ${minVal} στο [${bestR}, ${bestC}]`),
          'node-end'
        )
      );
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
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = `Δευτ. διαγώνιος: τρέχον min = ${minVal}`
      ) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow,
          activeCol,
          highlightPattern: 'sec-diag',
          mode: 'aggregate',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          3,
          'neutral',
          { μικ: '?', γρ: '?', στ: '?' },
          [],
          'ΑΡΧΗ: Αναζήτηση ελαχίστου στη δευτερεύουσα διαγώνιο Α[i, 4 - i + 1].',
          snap(undefined, undefined, (r, c) => (r + c === 5 ? 'default' : 'discarded'), 'Δευτερεύουσα διαγώνιος Α[i, 5-i]'),
          'node-start'
        )
      );
      steps.push(
        makeMatrixStep(
          4,
          'neutral',
          { μικ: minVal, γρ: '?', στ: '?' },
          [],
          `μικ ← Α[1, 4] (= ${minVal}).`,
          snap(1, 4, (r, c) => (r === 1 && c === 4 ? 'found' : r + c === 5 ? 'default' : 'discarded'), `Αρχικό min = ${minVal}`),
          'node-prep'
        )
      );
      steps.push(
        makeMatrixStep(
          5,
          'neutral',
          { μικ: minVal, γρ: 1, στ: '?' },
          [],
          'γρ ← 1.',
          snap(1, 4, (r, c) => (r === 1 && c === 4 ? 'found' : r + c === 5 ? 'default' : 'discarded')),
          'node-prep'
        )
      );
      steps.push(
        makeMatrixStep(
          6,
          'neutral',
          { μικ: minVal, γρ: 1, στ: 4 },
          [],
          'στ ← 4 (θέση [1, 4]).',
          snap(1, 4, (r, c) => (r === 1 && c === 4 ? 'found' : r + c === 5 ? 'default' : 'discarded'), `Δευτερεύουσα διαγώνιος: αρχικό min = ${minVal}`),
          'node-prep'
        )
      );
      for (let i = 2; i <= 4; i++) {
        const j = 5 - i;
        const val = mat[i - 1][j - 1];
        const beat = val < minVal;
        steps.push(
          makeMatrixStep(
            7,
            'true',
            { i, j, 'Α[i,j]': val, μικ: minVal, γρ: bestR, στ: bestC },
            [],
            `Βρόχος ΓΙΑ: i = ${i} (στήλη 4 - ${i} + 1 = ${j}).`,
            snap(i, j, (r, c) => (r === bestR && c === bestC ? 'found' : r === i && c === j ? 'active' : r + c !== 5 ? 'discarded' : 'default'), `Έλεγχος Α[${i}, ${j}] = ${val}`),
            'node-loop-i'
          )
        );
        steps.push(
          makeMatrixStep(
            8,
            beat ? 'true' : 'false',
            { i, j, 'Α[i,j]': val, μικ: minVal, γρ: bestR, στ: bestC },
            [],
            beat ? `ΑΝ Α[${i}, ${j}] (${val}) < μικ (${minVal}) → ΑΛΗΘΗΣ!` : `ΑΝ Α[${i}, ${j}] (${val}) < μικ (${minVal}) → ΨΕΥΔΗΣ.`,
            snap(i, j, (r, c) => (r === bestR && c === bestC ? 'found' : r === i && c === j ? 'compare' : r + c !== 5 ? 'discarded' : 'default')),
            'node-cond'
          )
        );
        if (beat) {
          minVal = val;
          steps.push(
            makeMatrixStep(
              9,
              'true',
              { i, j, 'Α[i,j]': val, μικ: minVal, γρ: bestR, στ: bestC },
              [],
              `μικ ← Α[${i}, ${j}] = ${minVal}.`,
              snap(i, j, (r, c) => (r === i && c === j ? 'found' : r + c !== 5 ? 'discarded' : 'default'), `Νέο min = ${minVal}`),
              'node-body'
            )
          );
          bestR = i;
          steps.push(
            makeMatrixStep(
              10,
              'true',
              { i, j, μικ: minVal, γρ: bestR, στ: bestC },
              [],
              `γρ ← ${bestR}.`,
              snap(i, j, (r, c) => (r === i && c === j ? 'found' : r + c !== 5 ? 'discarded' : 'default')),
              'node-body'
            )
          );
          bestC = j;
          steps.push(
            makeMatrixStep(
              11,
              'true',
              { i, j, μικ: minVal, γρ: bestR, στ: bestC },
              [],
              `στ ← ${bestC} (νέα θέση [${bestR}, ${bestC}]).`,
              snap(i, j, (r, c) => (r === bestR && c === bestC ? 'found' : r + c !== 5 ? 'discarded' : 'default')),
              'node-body'
            )
          );
        }
        steps.push(
          makeMatrixStep(
            13,
            'neutral',
            { i, j, μικ: minVal, γρ: bestR, στ: bestC },
            [],
            i < 4 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενος δείκτης i = ${i + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ελέγχθηκε όλη η δευτ. διαγώνιος.`,
            snap(i, j, (r, c) => (r === bestR && c === bestC ? 'found' : r + c !== 5 ? 'discarded' : 'default')),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          14,
          'true',
          { μικ: minVal, γρ: bestR, στ: bestC },
          [`${minVal} ${bestR} ${bestC}`],
          `ΓΡΑΨΕ μικ, γρ, στ: Ελάχιστο = ${minVal} στο [${bestR}, ${bestC}].`,
          snap(bestR, bestC, (r, c) => (r === bestR && c === bestC ? 'sorted' : 'discarded'), `Ελάχιστο δευτ. διαγωνίου: ${minVal} στο [${bestR}, ${bestC}]`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          15,
          'neutral',
          { μικ: minVal, γρ: bestR, στ: bestC },
          [`${minVal} ${bestR} ${bestC}`],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εύρεση ελαχίστου δευτ. διαγωνίου.',
          snap(bestR, bestC, (r, c) => (r === bestR && c === bestC ? 'sorted' : 'discarded'), `Ελάχιστο δευτ. διαγωνίου: ${minVal} στο [${bestR}, ${bestC}]`),
          'node-end'
        )
      );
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
      '        ΑΝ ΟΧΙ βρέθηκε ΤΟΤΕ',
      '          μικ ← Α[i, j]',
      '          βρέθηκε ← ΑΛΗΘΗΣ',
      '        ΑΛΛΙΩΣ_ΑΝ Α[i, j] < μικ ΤΟΤΕ',
      '          μικ ← Α[i, j]',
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
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = found ? `Ελάχιστος θετικός = ${minPos}` : 'Δεν βρέθηκε θετικός ακόμη'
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
          4,
          'neutral',
          { βρέθηκε: '?', μικ: '?' },
          [],
          'ΑΡΧΗ: Αναζήτηση ελαχίστου ΜΟΝΟ ανάμεσα στα θετικά στοιχεία (> 0).',
          snap(undefined, undefined, undefined, 'Αναζήτηση του μικρότερου θετικού (> 0)'),
          'node-start'
        )
      );
      steps.push(
        makeMatrixStep(
          5,
          'neutral',
          { βρέθηκε: 'ΨΕΥΔΗΣ', μικ: '?' },
          [],
          'βρέθηκε ← ΨΕΥΔΗΣ (το Α[1, 1] = -4 δεν είναι θετικό).',
          snap(undefined, undefined, undefined, 'βρέθηκε ← ΨΕΥΔΗΣ'),
          'node-prep'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            6,
            'true',
            { i: r, j: '?', βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μικ: found ? minPos : '?' },
            [],
            `Εξωτερικός βρόχος: i = ${r} (από 1 μέχρι 3).`,
            snap(r, undefined, (rr, cc) => (found && rr === bestR && cc === bestC ? 'found' : mat[rr - 1][cc - 1] <= 0 ? 'discarded' : 'default')),
            'node-loop-i'
          )
        );
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          const isPos = val > 0;
          steps.push(
            makeMatrixStep(
              7,
              'true',
              { i: r, j: c, 'Α[i,j]': val, βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μικ: found ? minPos : '?' },
              [],
              `Εσωτερικός βρόχος: j = ${c} (από 1 μέχρι 3).`,
              snap(r, c, (rr, cc) => {
                if (found && rr === bestR && cc === bestC) return 'found';
                if (rr === r && cc === c) return 'active';
                if (mat[rr - 1][cc - 1] <= 0) return 'discarded';
                return 'default';
              }),
              'node-loop-j'
            )
          );
          steps.push(
            makeMatrixStep(
              8,
              isPos ? 'true' : 'false',
              { i: r, j: c, 'Α[i,j]': val, βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μικ: found ? minPos : '?' },
              [],
              isPos ? `ΑΝ Α[${r}, ${c}] (${val}) > 0 → ΑΛΗΘΗΣ (θετικός).` : `ΑΝ Α[${r}, ${c}] (${val}) > 0 → ΨΕΥΔΗΣ (αγνοείται).`,
              snap(r, c, (rr, cc) => {
                if (found && rr === bestR && cc === bestC) return 'found';
                if (rr === r && cc === c) return isPos ? 'compare' : 'discarded';
                if (mat[rr - 1][cc - 1] <= 0) return 'discarded';
                return 'default';
              }),
              'node-cond'
            )
          );
          if (isPos) {
            if (!found) {
              steps.push(
                makeMatrixStep(
                  9,
                  'true',
                  { i: r, j: c, 'Α[i,j]': val, βρέθηκε: 'ΨΕΥΔΗΣ', μικ: '?' },
                  [],
                  `ΑΝ ΟΧΙ βρέθηκε → ΑΛΗΘΗΣ (πρώτος θετικός)!`,
                  snap(r, c, (rr, cc) => {
                    if (rr === r && cc === c) return 'compare';
                    if (mat[rr - 1][cc - 1] <= 0) return 'discarded';
                    return 'default';
                  }),
                  'node-cond'
                )
              );
              minPos = val;
              bestR = r;
              bestC = c;
              steps.push(
                makeMatrixStep(
                  10,
                  'true',
                  { i: r, j: c, 'Α[i,j]': val, βρέθηκε: 'ΨΕΥΔΗΣ', μικ: minPos },
                  [],
                  `μικ ← Α[${r}, ${c}] = ${minPos}.`,
                  snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : mat[rr - 1][cc - 1] <= 0 ? 'discarded' : 'default'), `Ελάχιστος θετικός = ${minPos}`),
                  'node-body'
                )
              );
              found = true;
              steps.push(
                makeMatrixStep(
                  11,
                  'true',
                  { i: r, j: c, βρέθηκε: 'ΑΛΗΘΗΣ', μικ: minPos },
                  [],
                  'βρέθηκε ← ΑΛΗΘΗΣ.',
                  snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : mat[rr - 1][cc - 1] <= 0 ? 'discarded' : 'default'), `Ελάχιστος θετικός = ${minPos}`),
                  'node-body'
                )
              );
            } else {
              steps.push(
                makeMatrixStep(
                  9,
                  'false',
                  { i: r, j: c, 'Α[i,j]': val, βρέθηκε: 'ΑΛΗΘΗΣ', μικ: minPos },
                  [],
                  `ΑΝ ΟΧΙ βρέθηκε → ΨΕΥΔΗΣ (έχει ήδη βρεθεί θετικός). Έλεγχος ΑΛΛΙΩΣ_ΑΝ.`,
                  snap(r, c, (rr, cc) => {
                    if (rr === bestR && cc === bestC) return 'found';
                    if (rr === r && cc === c) return 'compare';
                    if (mat[rr - 1][cc - 1] <= 0) return 'discarded';
                    return 'default';
                  }),
                  'node-cond'
                )
              );
              const isSmaller = val < minPos;
              steps.push(
                makeMatrixStep(
                  12,
                  isSmaller ? 'true' : 'false',
                  { i: r, j: c, 'Α[i,j]': val, βρέθηκε: 'ΑΛΗΘΗΣ', μικ: minPos },
                  [],
                  isSmaller
                    ? `ΑΛΛΙΩΣ_ΑΝ Α[${r}, ${c}] (${val}) < μικ (${minPos}) → ΑΛΗΘΗΣ!`
                    : `ΑΛΛΙΩΣ_ΑΝ Α[${r}, ${c}] (${val}) < μικ (${minPos}) → ΨΕΥΔΗΣ.`,
                  snap(r, c, (rr, cc) => {
                    if (rr === bestR && cc === bestC) return 'found';
                    if (rr === r && cc === c) return 'compare';
                    if (mat[rr - 1][cc - 1] <= 0) return 'discarded';
                    return 'default';
                  }),
                  'node-cond'
                )
              );
              if (isSmaller) {
                minPos = val;
                bestR = r;
                bestC = c;
                steps.push(
                  makeMatrixStep(
                    13,
                    'true',
                    { i: r, j: c, 'Α[i,j]': val, βρέθηκε: 'ΑΛΗΘΗΣ', μικ: minPos },
                    [],
                    `μικ ← Α[${r}, ${c}] = ${minPos}.`,
                    snap(r, c, (rr, cc) => (rr === bestR && cc === bestC ? 'found' : mat[rr - 1][cc - 1] <= 0 ? 'discarded' : 'default'), `Ελάχιστος θετικός = ${minPos}`),
                    'node-body'
                  )
                );
              }
            }
          }
          steps.push(
            makeMatrixStep(
              16,
              'neutral',
              { i: r, j: c, βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μικ: found ? minPos : '?' },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): τέλος γραμμής ${r}.`,
              snap(r, c, (rr, cc) => (found && rr === bestR && cc === bestC ? 'found' : mat[rr - 1][cc - 1] <= 0 ? 'discarded' : 'default')),
              'node-loop-j'
            )
          );
        }
        steps.push(
          makeMatrixStep(
            17,
            'neutral',
            { i: r, βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μικ: found ? minPos : '?' },
            [],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ελέγχθηκε όλος ο πίνακας.`,
            snap(r, undefined, (rr, cc) => (found && rr === bestR && cc === bestC ? 'found' : mat[rr - 1][cc - 1] <= 0 ? 'discarded' : 'default')),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          18,
          found ? 'true' : 'false',
          { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μικ: found ? minPos : '?' },
          [],
          found ? 'ΑΝ βρέθηκε → ΑΛΗΘΗΣ: υπάρχει θετικός αριθμός.' : 'ΑΝ βρέθηκε → ΨΕΥΔΗΣ.',
          snap(bestR, bestC, (r, c) => (r === bestR && c === bestC ? 'sorted' : 'discarded')),
          'node-cond'
        )
      );
      if (found) {
        steps.push(
          makeMatrixStep(
            19,
            'true',
            { μικ: minPos },
            [String(minPos)],
            `ΓΡΑΨΕ μικ: Ο ελάχιστος θετικός αριθμός είναι ${minPos} στο [${bestR}, ${bestC}].`,
            snap(bestR, bestC, (r, c) => (r === bestR && c === bestC ? 'sorted' : 'discarded'), `Ελάχιστος θετικός: ${minPos}`),
            'node-out'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          21,
          'neutral',
          { μικ: found ? minPos : '?' },
          found ? [String(minPos)] : [],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εύρεση ελαχίστου θετικού.',
          snap(bestR, bestC, (r, c) => (r === bestR && c === bestC ? 'sorted' : 'discarded'), `Ελάχιστος θετικός: ${minPos}`),
          'node-end'
        )
      );
      return steps;
    },
  },
  {
    id: 'mat-min-cheapest-row',
    title: 'Γραμμή με το μικρότερο άθροισμα',
    summary: 'Εντοπισμός τμήματος/γραμμής με το ελάχιστο κόστος (μικ_σ, θεσ).',
    inputsSpec: [{ name: 'κόστος1', min: 5, max: 30, step: 5 }],
    presets: [
      { label: 'Κ[1,2] = 10', values: { κόστος1: 10 } },
      { label: 'Κ[1,2] = 5 (1η min)', values: { κόστος1: 5 } },
      { label: 'Κ[1,2] = 25', values: { κόστος1: 25 } },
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
      '    ΑΝ i = 1 ΤΟΤΕ',
      '      μικ_σ ← σ',
      '      θεσ ← 1',
      '    ΑΛΛΙΩΣ_ΑΝ σ < μικ_σ ΤΟΤΕ',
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
      let minSum: number | string = '?';
      let bestRow: number | string = '?';
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Αναζήτηση γραμμής με το μικρότερο άθροισμα'
      ) =>
        buildMatrixState({
          arrayName: 'Κ',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          rowSummaries: [...sums],
          rowSummaryLabel: 'Κόστος',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          3,
          'neutral',
          { μικ_σ: '?', θεσ: '?' },
          [],
          'ΑΡΧΗ: Υπολογίζουμε το άθροισμα κάθε γραμμής. Στην 1η γραμμή (i = 1) αρχικοποιούμε τα μικ_σ και θεσ.',
          snap(),
          'node-start'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            4,
            'true',
            { i: r, σ: '?', μικ_σ: minSum, θεσ: bestRow },
            [],
            `Εξωτερικός βρόχος: i = ${r} (από 1 μέχρι 3).`,
            snap(r, undefined, (rr) => (rr === bestRow ? 'found' : rr === r ? 'active' : 'default'), `Έναρξη γραμμής ${r}`),
            'node-loop-i'
          )
        );
        let s = 0;
        steps.push(
          makeMatrixStep(
            5,
            'neutral',
            { i: r, σ: 0, μικ_σ: minSum, θεσ: bestRow },
            [],
            `Γραμμή ${r}: σ ← 0.`,
            snap(r, undefined, (rr) => (rr === bestRow ? 'found' : 'default'), `Γραμμή ${r}: σ ← 0`),
            'node-prep'
          )
        );
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          steps.push(
            makeMatrixStep(
              6,
              'true',
              { i: r, j: c, 'Κ[i,j]': val, σ: s, μικ_σ: minSum, θεσ: bestRow },
              [],
              `Εσωτερικός βρόχος: j = ${c} (από 1 μέχρι 3).`,
              snap(r, c, (rr, cc) => (rr === r && cc === c ? 'active' : rr === bestRow ? 'found' : 'default'), `Γραμμή ${r}, στήλη ${c}`),
              'node-loop-j'
            )
          );
          s += val;
          steps.push(
            makeMatrixStep(
              7,
              'true',
              { i: r, j: c, 'Κ[i,j]': val, σ: s, μικ_σ: minSum, θεσ: bestRow },
              [],
              `σ ← σ + Κ[${r}, ${c}] (${val}) = ${s}.`,
              snap(r, c, (rr, cc) => (rr === r && cc === c ? 'active' : rr === bestRow ? 'found' : 'default'), `Γραμμή ${r}: μερικό σ = ${s}`),
              'node-body'
            )
          );
          steps.push(
            makeMatrixStep(
              8,
              'neutral',
              { i: r, j: c, σ: s, μικ_σ: minSum, θεσ: bestRow },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): κόστος γραμμής ${r} = ${s}.`,
              snap(r, c, (rr) => (rr === bestRow ? 'found' : 'default'), `Γραμμή ${r}: κόστος σ = ${s}`),
              'node-loop-j'
            )
          );
        }
        sums[r - 1] = s;
        if (r === 1) {
          steps.push(
            makeMatrixStep(
              9,
              'true',
              { i: r, σ: s, μικ_σ: minSum, θεσ: bestRow },
              [],
              `ΑΝ i = 1 → ΑΛΗΘΗΣ (η 1η γραμμή αρχικοποιεί το μικ_σ).`,
              snap(r, undefined, (rr) => (rr === r ? 'compare' : 'default'), `Γραμμή 1: αρχικοποίηση μικ_σ = ${s}`),
              'node-cond'
            )
          );
          minSum = s;
          steps.push(
            makeMatrixStep(
              10,
              'true',
              { i: r, σ: s, μικ_σ: minSum, θεσ: bestRow },
              [],
              `μικ_σ ← ${minSum}.`,
              snap(r, undefined, (rr) => (rr === r ? 'found' : 'default'), `Αρχικό μικ_σ = ${minSum}`),
              'node-body'
            )
          );
          bestRow = 1;
          steps.push(
            makeMatrixStep(
              11,
              'true',
              { i: r, σ: s, μικ_σ: minSum, θεσ: bestRow },
              [],
              `θεσ ← 1.`,
              snap(r, undefined, (rr) => (rr === bestRow ? 'found' : 'default'), `Ελάχιστη έως τώρα: Γραμμή 1 (${minSum})`),
              'node-body'
            )
          );
        } else {
          steps.push(
            makeMatrixStep(
              9,
              'false',
              { i: r, σ: s, μικ_σ: minSum, θεσ: bestRow },
              [],
              `ΑΝ i = 1 → ΨΕΥΔΗΣ (i = ${r}). Έλεγχος ΑΛΛΙΩΣ_ΑΝ.`,
              snap(r, undefined, (rr) => (rr === bestRow ? 'found' : rr === r ? 'compare' : 'default'), `Γραμμή ${r}: σ=${s} vs μικ_σ=${minSum}`),
              'node-cond'
            )
          );
          const beat = s < Number(minSum);
          steps.push(
            makeMatrixStep(
              12,
              beat ? 'true' : 'false',
              { i: r, σ: s, μικ_σ: minSum, θεσ: bestRow },
              [],
              beat
                ? `ΑΛΛΙΩΣ_ΑΝ σ (${s}) < μικ_σ (${minSum}) → ΑΛΗΘΗΣ!`
                : `ΑΛΛΙΩΣ_ΑΝ σ (${s}) < μικ_σ (${minSum}) → ΨΕΥΔΗΣ.`,
              snap(r, undefined, (rr) => (rr === bestRow ? 'found' : rr === r ? 'compare' : 'default'), `Γραμμή ${r}: σ=${s} vs μικ_σ=${minSum}`),
              'node-cond'
            )
          );
          if (beat) {
            minSum = s;
            steps.push(
              makeMatrixStep(
                13,
                'true',
                { i: r, σ: s, μικ_σ: minSum, θεσ: bestRow },
                [],
                `μικ_σ ← ${minSum}.`,
                snap(r, undefined, (rr) => (rr === r ? 'found' : 'default'), `Νέο μικ_σ = ${minSum}`),
                'node-body'
              )
            );
            bestRow = r;
            steps.push(
              makeMatrixStep(
                14,
                'true',
                { i: r, σ: s, μικ_σ: minSum, θεσ: bestRow },
                [],
                `θεσ ← ${bestRow}.`,
                snap(r, undefined, (rr) => (rr === bestRow ? 'found' : 'default'), `Ελάχιστη έως τώρα: Γραμμή ${bestRow} (${minSum})`),
                'node-body'
              )
            );
          }
        }
        steps.push(
          makeMatrixStep(
            16,
            'neutral',
            { i: r, σ: s, μικ_σ: minSum, θεσ: bestRow },
            [],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ελέγχθηκαν όλες οι γραμμές.`,
            snap(r, undefined, (rr) => (rr === bestRow ? 'found' : 'default'), `Ελάχιστη έως τώρα: Γραμμή ${bestRow} (${minSum})`),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          17,
          'true',
          { θεσ: bestRow, μικ_σ: minSum },
          [`${bestRow} ${minSum}`],
          `ΓΡΑΨΕ θεσ, μικ_σ: Η γραμμή ${bestRow} έχει το μικρότερο σύνολο (${minSum}).`,
          snap(Number(bestRow), undefined, (r) => (r === bestRow ? 'sorted' : 'discarded'), `Ελάχιστη Γραμμή ${bestRow}: Σύνολο = ${minSum}`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          18,
          'neutral',
          { θεσ: bestRow, μικ_σ: minSum },
          [`${bestRow} ${minSum}`],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εύρεση φθηνότερης γραμμής.',
          snap(Number(bestRow), undefined, (r) => (r === bestRow ? 'sorted' : 'discarded'), `Ελάχιστη Γραμμή ${bestRow}: Σύνολο = ${minSum}`),
          'node-end'
        )
      );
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
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Υπολογισμός εύρους (max - min) ανά γραμμή'
      ) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          rowSummaries: [...ranges],
          rowSummaryLabel: 'Εύρος',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          3,
          'neutral',
          { μικ: '?', μεγ: '?' },
          [],
          'ΑΡΧΗ: Σε 1 πέρασμα βρίσκουμε ταυτόχρονα μικ και μεγ κάθε γραμμής για το εύρος μεγ - μικ.',
          snap(),
          'node-start'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            4,
            'true',
            { i: r, μικ: '?', μεγ: '?' },
            [],
            `Εξωτερικός βρόχος: i = ${r} (από 1 μέχρι 3).`,
            snap(r, undefined, (rr) => (rr < r ? 'sorted' : rr === r ? 'active' : 'default'), `Έναρξη γραμμής ${r}`),
            'node-loop-i'
          )
        );
        let curMin = mat[r - 1][0];
        steps.push(
          makeMatrixStep(
            5,
            'neutral',
            { i: r, μικ: curMin, μεγ: '?' },
            [],
            `Γραμμή ${r}: μικ ← Α[${r}, 1] (= ${curMin}).`,
            snap(r, 1, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === 1 ? 'found' : 'default'), `Γραμμή ${r}: μικ ← ${curMin}`),
            'node-prep'
          )
        );
        let curMax = mat[r - 1][0];
        steps.push(
          makeMatrixStep(
            6,
            'neutral',
            { i: r, μικ: curMin, μεγ: curMax },
            [],
            `Γραμμή ${r}: μεγ ← Α[${r}, 1] (= ${curMax}).`,
            snap(r, 1, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === 1 ? 'found' : 'default'), `Γραμμή ${r}: min=${curMin}, max=${curMax}`),
            'node-prep'
          )
        );
        for (let c = 2; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          steps.push(
            makeMatrixStep(
              7,
              'true',
              { i: r, j: c, 'Α[i,j]': val, μικ: curMin, μεγ: curMax },
              [],
              `Εσωτερικός βρόχος: j = ${c} (από 2 μέχρι 4).`,
              snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === c ? 'active' : 'default'), `Έλεγχος Α[${r}, ${c}] = ${val}`),
              'node-loop-j'
            )
          );
          const isMin = val < curMin;
          steps.push(
            makeMatrixStep(
              8,
              isMin ? 'true' : 'false',
              { i: r, j: c, 'Α[i,j]': val, μικ: curMin, μεγ: curMax },
              [],
              isMin ? `ΑΝ Α[${r}, ${c}] (${val}) < μικ (${curMin}) → ΑΛΗΘΗΣ.` : `ΑΝ Α[${r}, ${c}] (${val}) < μικ (${curMin}) → ΨΕΥΔΗΣ.`,
              snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === c ? 'compare' : 'default'), `Γραμμή ${r}: min=${curMin}, max=${curMax}`),
              'node-cond'
            )
          );
          if (isMin) {
            curMin = val;
            steps.push(
              makeMatrixStep(
                9,
                'true',
                { i: r, j: c, 'Α[i,j]': val, μικ: curMin, μεγ: curMax },
                [],
                `μικ ← Α[${r}, ${c}] = ${curMin}.`,
                snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === c ? 'found' : 'default'), `Γραμμή ${r}: νέο min=${curMin}, max=${curMax}`),
                'node-body'
              )
            );
          }
          const isMax = val > curMax;
          steps.push(
            makeMatrixStep(
              11,
              isMax ? 'true' : 'false',
              { i: r, j: c, 'Α[i,j]': val, μικ: curMin, μεγ: curMax },
              [],
              isMax ? `ΑΝ Α[${r}, ${c}] (${val}) > μεγ (${curMax}) → ΑΛΗΘΗΣ.` : `ΑΝ Α[${r}, ${c}] (${val}) > μεγ (${curMax}) → ΨΕΥΔΗΣ.`,
              snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === c ? 'compare' : 'default'), `Γραμμή ${r}: min=${curMin}, max=${curMax}`),
              'node-cond'
            )
          );
          if (isMax) {
            curMax = val;
            steps.push(
              makeMatrixStep(
                12,
                'true',
                { i: r, j: c, 'Α[i,j]': val, μικ: curMin, μεγ: curMax },
                [],
                `μεγ ← Α[${r}, ${c}] = ${curMax}.`,
                snap(r, c, (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === c ? 'found' : 'default'), `Γραμμή ${r}: min=${curMin}, νέο max=${curMax}`),
                'node-body'
              )
            );
          }
          steps.push(
            makeMatrixStep(
              14,
              'neutral',
              { i: r, j: c, μικ: curMin, μεγ: curMax },
              [],
              c < 4 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): τέλος γραμμής ${r}.`,
              snap(r, c, (rr) => (rr < r ? 'sorted' : 'default'), `Γραμμή ${r}: min=${curMin}, max=${curMax}`),
              'node-loop-j'
            )
          );
        }
        const diff = curMax - curMin;
        ranges[r - 1] = diff;
        steps.push(
          makeMatrixStep(
            15,
            'true',
            { i: r, μικ: curMin, μεγ: curMax, [`Ε[${r}]`]: diff },
            [],
            `Ε[${r}] ← ${curMax} - ${curMin} = ${diff}.`,
            snap(r, undefined, (rr) => (rr <= r ? 'sorted' : 'default'), `Εύρος γραμμής ${r} = ${diff}`),
            'node-prep'
          )
        );
        steps.push(
          makeMatrixStep(
            16,
            'neutral',
            { i: r, [`Ε[${r}]`]: diff },
            [],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ολοκληρώθηκαν όλες οι γραμμές.`,
            snap(r, undefined, (rr) => (rr <= r ? 'sorted' : 'default'), `Ολοκλήρωση γραμμής ${r}`),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          17,
          'true',
          { Ε: ranges.join(', ') },
          [ranges.join(' ')],
          `ΓΡΑΨΕ Ε: Τα εύρη των γραμμών είναι [${ranges.join(', ')}].`,
          snap(undefined, undefined, () => 'sorted', `Εύρη γραμμών: [${ranges.join(', ')}]`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          18,
          'neutral',
          { Ε: ranges.join(', ') },
          [ranges.join(' ')],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε ο υπολογισμός εύρους γραμμών.',
          snap(undefined, undefined, () => 'sorted', `Εύρη γραμμών: [${ranges.join(', ')}]`),
          'node-end'
        )
      );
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
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Υπολογισμός (min..max) ανά στήλη'
      ) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          colSummaries: [...colPair],
          colSummaryLabel: 'min..max',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          3,
          'neutral',
          { j: '?', i: '?' },
          [],
          'ΑΡΧΗ: Αρχικοποιούμε ΜΙΝ[j] και ΜΑΧ[j] στο Α[1, j] και ενημερώνουμε για i = 2..3.',
          snap(),
          'node-start'
        )
      );
      for (let c = 1; c <= 4; c++) {
        steps.push(
          makeMatrixStep(
            4,
            'true',
            { j: c, i: '?' },
            [],
            `Εξωτερικός βρόχος: j = ${c} (από 1 μέχρι 4).`,
            snap(undefined, c, (_rr, cc) => (cc < c ? 'sorted' : cc === c ? 'active' : 'default'), `Έναρξη στήλης ${c}`),
            'node-loop-j'
          )
        );
        let mn = mat[0][c - 1];
        steps.push(
          makeMatrixStep(
            5,
            'neutral',
            { j: c, [`ΜΙΝ[${c}]`]: mn },
            [],
            `ΜΙΝ[${c}] ← Α[1, ${c}] (= ${mn}).`,
            snap(1, c, (rr, cc) => (cc < c ? 'sorted' : rr === 1 && cc === c ? 'found' : 'default'), `Στήλη ${c}: ΜΙΝ ← ${mn}`),
            'node-prep'
          )
        );
        let mx = mat[0][c - 1];
        colPair[c - 1] = `${mn}..${mx}`;
        steps.push(
          makeMatrixStep(
            6,
            'neutral',
            { j: c, [`ΜΙΝ[${c}]`]: mn, [`ΜΑΧ[${c}]`]: mx },
            [],
            `ΜΑΧ[${c}] ← Α[1, ${c}] (= ${mx}).`,
            snap(1, c, (rr, cc) => (cc < c ? 'sorted' : rr === 1 && cc === c ? 'found' : 'default'), `Στήλη ${c}: διάστημα ${mn}..${mx}`),
            'node-prep'
          )
        );
        for (let r = 2; r <= 3; r++) {
          const val = mat[r - 1][c - 1];
          steps.push(
            makeMatrixStep(
              7,
              'true',
              { j: c, i: r, 'Α[i,j]': val, [`ΜΙΝ[${c}]`]: mn, [`ΜΑΧ[${c}]`]: mx },
              [],
              `Εσωτερικός βρόχος: i = ${r} (από 2 μέχρι 3).`,
              snap(r, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === r ? 'active' : 'default'), `Έλεγχος Α[${r}, ${c}] = ${val}`),
              'node-loop-i'
            )
          );
          const isMin = val < mn;
          steps.push(
            makeMatrixStep(
              8,
              isMin ? 'true' : 'false',
              { j: c, i: r, 'Α[i,j]': val, [`ΜΙΝ[${c}]`]: mn, [`ΜΑΧ[${c}]`]: mx },
              [],
              isMin ? `ΑΝ Α[${r}, ${c}] (${val}) < ΜΙΝ[${c}] (${mn}) → ΑΛΗΘΗΣ.` : `ΑΝ Α[${r}, ${c}] (${val}) < ΜΙΝ[${c}] (${mn}) → ΨΕΥΔΗΣ.`,
              snap(r, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === r ? 'compare' : 'default'), `Στήλη ${c}: διάστημα ${mn}..${mx}`),
              'node-cond'
            )
          );
          if (isMin) {
            mn = val;
            colPair[c - 1] = `${mn}..${mx}`;
            steps.push(
              makeMatrixStep(
                9,
                'true',
                { j: c, i: r, 'Α[i,j]': val, [`ΜΙΝ[${c}]`]: mn, [`ΜΑΧ[${c}]`]: mx },
                [],
                `ΜΙΝ[${c}] ← ${mn}.`,
                snap(r, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === r ? 'found' : 'default'), `Στήλη ${c}: διάστημα ${mn}..${mx}`),
                'node-body'
              )
            );
          }
          const isMax = val > mx;
          steps.push(
            makeMatrixStep(
              11,
              isMax ? 'true' : 'false',
              { j: c, i: r, 'Α[i,j]': val, [`ΜΙΝ[${c}]`]: mn, [`ΜΑΧ[${c}]`]: mx },
              [],
              isMax ? `ΑΝ Α[${r}, ${c}] (${val}) > ΜΑΧ[${c}] (${mx}) → ΑΛΗΘΗΣ.` : `ΑΝ Α[${r}, ${c}] (${val}) > ΜΑΧ[${c}] (${mx}) → ΨΕΥΔΗΣ.`,
              snap(r, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === r ? 'compare' : 'default'), `Στήλη ${c}: διάστημα ${mn}..${mx}`),
              'node-cond'
            )
          );
          if (isMax) {
            mx = val;
            colPair[c - 1] = `${mn}..${mx}`;
            steps.push(
              makeMatrixStep(
                12,
                'true',
                { j: c, i: r, 'Α[i,j]': val, [`ΜΙΝ[${c}]`]: mn, [`ΜΑΧ[${c}]`]: mx },
                [],
                `ΜΑΧ[${c}] ← ${mx}.`,
                snap(r, c, (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === r ? 'found' : 'default'), `Στήλη ${c}: διάστημα ${mn}..${mx}`),
                'node-body'
              )
            );
          }
          steps.push(
            makeMatrixStep(
              14,
              'neutral',
              { j: c, i: r, [`ΜΙΝ[${c}]`]: mn, [`ΜΑΧ[${c}]`]: mx },
              [],
              r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): τέλος στήλης ${c}.`,
              snap(r, c, (_rr, cc) => (cc < c ? 'sorted' : 'default'), `Στήλη ${c}: διάστημα ${mn}..${mx}`),
              'node-loop-i'
            )
          );
        }
        steps.push(
          makeMatrixStep(
            15,
            'neutral',
            { j: c, [`ΜΙΝ[${c}]`]: mn, [`ΜΑΧ[${c}]`]: mx },
            [],
            c < 4 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): ολοκληρώθηκαν όλες οι στήλες.`,
            snap(undefined, c, (_rr, cc) => (cc <= c ? 'sorted' : 'default'), `Ολοκλήρωση στήλης ${c}: ${mn}..${mx}`),
            'node-loop-j'
          )
        );
      }
      const [minCol1, maxCol1] = String(colPair[0]).split('..');
      steps.push(
        makeMatrixStep(
          16,
          'true',
          { 'ΜΙΝ[1]': minCol1, 'ΜΑΧ[1]': maxCol1 },
          [`${minCol1} ${maxCol1}`],
          `ΓΡΑΨΕ ΜΙΝ[1], ΜΑΧ[1]: Ολοκληρώθηκαν τα ζευγάρια (min..max): ${colPair.join(', ')}.`,
          snap(undefined, undefined, () => 'sorted', `min..max στηλών: [${colPair.join(' | ')}]`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          17,
          'neutral',
          { 'ΜΙΝ[1]': minCol1, 'ΜΑΧ[1]': maxCol1 },
          [`${minCol1} ${maxCol1}`],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε ο υπολογισμός εύρους στηλών.',
          snap(undefined, undefined, () => 'sorted', `min..max στηλών: [${colPair.join(' | ')}]`),
          'node-end'
        )
      );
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
        cells: ['min υπό συνθήκη', 'βρέθηκε ← ΨΕΥΔΗΣ', 'Εμφωλευμένο ΑΝ <συνθ> με ΑΝ ΟΧΙ βρέθηκε ΤΟΤΕ ... ΑΛΛΙΩΣ_ΑΝ Α[i, j] < μικ'],
        monoColumns: [1],
      },
      {
        cells: ['Εύρος (max - min)', 'μικ ← Α[i, 1] και μεγ ← Α[i, 1]', 'Δύο ανεξάρτητα ΑΝ (ή ΑΝ...ΑΛΛΙΩΣ_ΑΝ, αφού αν Α[i, j] < μικ αποκλείεται να είναι > μεγ) από j = 2 έως Ν'],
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
      badCode: `μικ ← 0\nΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΑΝ Α[i, j] < μικ ΤΟΤΕ\n    μικ ← Α[i, j]\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `μικ ← Α[i, 1]\nΓΙΑ j ΑΠΟ 2 ΜΕΧΡΙ Ν\n  ΑΝ Α[i, j] < μικ ΤΟΤΕ\n    μικ ← Α[i, j]\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: Χρήση μικ ← Α[i, 1] όταν υπάρχει συνθήκη φίλτρου',
      description:
        'Αν ψάχνουμε το ελάχιστο ΜΟΝΟ των θετικών στοιχείων, το Α[1, 1] μπορεί να είναι αρνητικό (-4). Τότε το -4 θα επικρατούσε! Χρησιμοποιούμε λογική σημαία βρέθηκε ← ΨΕΥΔΗΣ.',
      badCode: `μικ ← Α[1, 1] ! Κι αν Α[1,1] = -4;\nΑΝ Α[i, j] > 0 ΚΑΙ Α[i, j] < μικ`,
      goodCode: `βρέθηκε ← ΨΕΥΔΗΣ\nΑΝ Α[i, j] > 0 ΤΟΤΕ\n  ΑΝ ΟΧΙ βρέθηκε ΤΟΤΕ\n    μικ ← Α[i, j]\n    βρέθηκε ← ΑΛΗΘΗΣ\n  ΑΛΛΙΩΣ_ΑΝ Α[i, j] < μικ ΤΟΤΕ\n    μικ ← Α[i, j]\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 3: Μηδενική αρχικοποίηση (μικ ← 0, μεγ ← 0) σε ταυτόχρονο min και max',
      description:
        'Όταν υπολογίζουμε ταυτόχρονα ελάχιστο και μέγιστο, δεν τα αρχικοποιούμε στο 0 (αν όλα τα στοιχεία είναι θετικά το μικ μένει 0, αν είναι αρνητικά το μεγ μένει 0). Αρχικοποιούμε και τα δύο στο Α[1, 1] — τότε δουλεύουν σωστά τόσο δύο ανεξάρτητα ΑΝ όσο και ΑΝ...ΑΛΛΙΩΣ_ΑΝ.',
      badCode: `μικ ← 0\nμεγ ← 0\nΑΝ Α[i, j] < μικ ΤΟΤΕ\n  μικ ← Α[i, j]\nΑΛΛΙΩΣ_ΑΝ Α[i, j] > μεγ ΤΟΤΕ\n  μεγ ← Α[i, j]\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `μικ ← Α[1, 1]\nμεγ ← Α[1, 1]\n! Μέσα στον διπλό βρόχο:\nΑΝ Α[i, j] < μικ ΤΟΤΕ\n  μικ ← Α[i, j]\nΤΕΛΟΣ_ΑΝ\nΑΝ Α[i, j] > μεγ ΤΟΤΕ\n  μεγ ← Α[i, j]\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 4: Σύνθετη συνθήκη i = 1 Ή σ < μικ_σ χωρίς βραχυκύκλωση',
      description:
        'Στη ΓΛΩΣΣΑ δεν υπάρχει βραχυκύκλωση (short-circuit): στο ΑΝ i = 1 Ή σ < μικ_σ αποτιμώνται και τα δύο μέλη, οπότε για i = 1 το μικ_σ δεν έχει ακόμη τιμή! Χρησιμοποιούμε ΑΝ i = 1 ΤΟΤΕ ... ΑΛΛΙΩΣ_ΑΝ σ < μικ_σ ΤΟΤΕ (ή αρχικοποιούμε πριν το ΓΙΑ i ΑΠΟ 2).',
      badCode: `ΑΝ i = 1 Ή σ < μικ_σ ΤΟΤΕ ! μικ_σ απροσδιόριστο όταν i = 1!\n  μικ_σ ← σ\n  θεσ ← i\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ i = 1 ΤΟΤΕ\n  μικ_σ ← σ\n  θεσ ← 1\nΑΛΛΙΩΣ_ΑΝ σ < μικ_σ ΤΟΤΕ\n  μικ_σ ← σ\n  θεσ ← i\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 5: Πολλαπλές εμφανίσεις ελαχίστου — εκτύπωση όλων των θέσεων (i, j)',
      description:
        'Αν ζητηθούν ΟΛΕΣ οι θέσεις που περιέχουν το ελάχιστο του πίνακα, πρώτα βρίσκουμε το ελάχιστο (1ο διπλό ΓΙΑ) και μετά ελέγχουμε ποια κελιά ισούνται με αυτό (2ο διπλό ΓΙΑ).',
      badCode: `ΑΝ Α[i, j] <= μικ ΤΟΤΕ\n  μικ ← Α[i, j]\n  ΓΡΑΨΕ i, j  ! Τυπώνει προσωρινά min`,
      goodCode: `! 1ος διπλός βρόχος → βρίσκει μικ\n! 2ος διπλός βρόχος:\nΑΝ Α[i, j] = μικ ΤΟΤΕ\n  ΓΡΑΨΕ i, j\nΤΕΛΟΣ_ΑΝ`,
    },
  ],
};
