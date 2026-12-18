import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { buildMatrixState, makeMatrixStep } from './matrixHelpers';

const AVG_EXAMPLES: CodeExample[] = [
  {
    id: 'mat-avg-rows',
    title: 'Μ.Ο. κάθε γραμμής',
    summary: 'Μέσος όρος βαθμών κάθε μαθητή (γραμμή) δια Ν μαθήματα: ΜΟΓ[i] ← σ / Ν.',
    inputsSpec: [{ name: 'μπόνους', min: 0, max: 3, step: 1 }],
    presets: [
      { label: 'μπόνους = 0', values: { μπόνους: 0 } },
      { label: 'μπόνους = 1', values: { μπόνους: 1 } },
      { label: 'μπόνους = 2', values: { μπόνους: 2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μέσος_Όρος_Γραμμών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: Β[3, 4], ΜΟΓ[3], σ',
      '  ΑΚΕΡΑΙΕΣ: i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    σ ← 0',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      σ ← σ + Β[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΜΟΓ[i] ← σ / 4',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ ΜΟΓ[1], ΜΟΓ[2], ΜΟΓ[3]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Β[3, 4]', out: 'ΜΟΓ[i]' },
    buildSteps(values) {
      const b = Math.trunc(values.μπόνους ?? 0);
      const mat = [
        [14 + b, 16 + b, 12 + b, 18 + b],
        [10 + b, 12 + b, 14 + b, 12 + b],
        [17 + b, 15 + b, 18 + b, 16 + b],
      ];
      const avgs: Array<string | number> = ['?', '?', '?'];
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Μέσος όρος ανά γραμμή'
      ) =>
        buildMatrixState({
          arrayName: 'Β',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          rowSummaries: [...avgs],
          rowSummaryLabel: 'ΜΟΓ[i]',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          4,
          'neutral',
          { i: '?', j: '?', σ: '?' },
          [],
          'ΑΡΧΗ: Κάθε γραμμή έχει Ν = 4 στήλες (μαθήματα), άρα ΜΟΓ[i] ← σ / 4.',
          snap(undefined, undefined, undefined, 'Έτοιμος υπολογισμός μέσου όρου ανά γραμμή'),
          'node-start'
        )
      );
      for (let r = 1; r <= 3; r++) {
        const prevDone = (rr: number): 'sorted' | 'default' => (rr < r ? 'sorted' : 'default');
        steps.push(
          makeMatrixStep(
            5,
            'true',
            { i: r, j: '?', σ: '?' },
            [],
            `Εξωτερικός βρόχος: i = ${r} (από 1 μέχρι 3).`,
            snap(r, undefined, (rr) => (rr < r ? 'sorted' : rr === r ? 'active' : 'default'), `Έναρξη γραμμής ${r}`),
            'node-loop-i'
          )
        );
        let s = 0;
        steps.push(
          makeMatrixStep(
            6,
            'neutral',
            { i: r, j: '?', σ: 0 },
            [],
            `Γραμμή ${r}: μηδενισμός αθροίσματος σ ← 0.`,
            snap(r, undefined, prevDone, `Γραμμή ${r}: σ ← 0`),
            'node-prep'
          )
        );
        for (let c = 1; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          steps.push(
            makeMatrixStep(
              7,
              'true',
              { i: r, j: c, 'Β[i,j]': val, σ: s },
              [],
              `Εσωτερικός βρόχος: j = ${c} (από 1 μέχρι 4).`,
              snap(
                r,
                c,
                (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === c ? 'active' : rr === r && cc < c ? 'found' : 'default'),
                `Μαθητής ${r}, μάθημα ${c}`
              ),
              'node-loop-j'
            )
          );
          s += val;
          steps.push(
            makeMatrixStep(
              8,
              'true',
              { i: r, j: c, 'Β[i,j]': val, σ: s },
              [],
              `Γραμμή ${r}, στήλη ${c}: σ ← σ + ${val} = ${s}.`,
              snap(
                r,
                c,
                (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === c ? 'active' : rr === r && cc < c ? 'found' : 'default'),
                `Μαθητής ${r}: άθροισμα σ = ${s}`
              ),
              'node-body'
            )
          );
          steps.push(
            makeMatrixStep(
              9,
              'neutral',
              { i: r, j: c, σ: s },
              [],
              c < 4 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): ολοκληρώθηκε το άθροισμα γραμμής ${r}.`,
              snap(
                r,
                c,
                (rr, cc) => (rr < r ? 'sorted' : rr === r && cc <= c ? 'found' : 'default'),
                `Μαθητής ${r}: άθροισμα σ = ${s}`
              ),
              'node-loop-j'
            )
          );
        }
        const avg = Number((s / 4).toFixed(2));
        avgs[r - 1] = avg;
        steps.push(
          makeMatrixStep(
            10,
            'true',
            { i: r, σ: s, [`ΜΟΓ[${r}]`]: avg },
            [],
            `ΜΟΓ[${r}] ← ${s} / 4 = ${avg}.`,
            snap(r, undefined, (rr) => (rr <= r ? 'sorted' : 'default'), `ΜΟΓ[${r}] = ${avg}`),
            'node-prep'
          )
        );
        steps.push(
          makeMatrixStep(
            11,
            'neutral',
            { i: r, σ: s, [`ΜΟΓ[${r}]`]: avg },
            [],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ολοκληρώθηκαν όλες οι γραμμές.`,
            snap(r, undefined, (rr) => (rr <= r ? 'sorted' : 'default'), `Ολοκλήρωση γραμμής ${r}`),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          12,
          'true',
          { ΜΟ1: avgs[0], ΜΟ2: avgs[1], ΜΟ3: avgs[2] },
          [avgs.join(' ')],
          `ΓΡΑΨΕ ΜΟΓ: Οι μέσοι όροι των 3 γραμμών είναι ${avgs.join(', ')}.`,
          snap(undefined, undefined, () => 'sorted', `Μέσοι όροι γραμμών: [${avgs.join(', ')}]`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          13,
          'neutral',
          { ΜΟ1: avgs[0], ΜΟ2: avgs[1], ΜΟ3: avgs[2] },
          [avgs.join(' ')],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε ο υπολογισμός μέσου όρου γραμμών.',
          snap(undefined, undefined, () => 'sorted', `Μέσοι όροι γραμμών: [${avgs.join(', ')}]`),
          'node-end'
        )
      );
      return steps;
    },
  },
  {
    id: 'mat-avg-cols',
    title: 'Μ.Ο. κάθε στήλης',
    summary: 'Μέσος όρος ανά μάθημα (στήλη j) διαιρώντας δια Μ = 3 μαθητές.',
    inputsSpec: [{ name: 'μπόνους', min: 0, max: 3, step: 1 }],
    presets: [
      { label: 'μπόνους = 0', values: { μπόνους: 0 } },
      { label: 'μπόνους = 1', values: { μπόνους: 1 } },
      { label: 'μπόνους = 2', values: { μπόνους: 2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μέσος_Όρος_Στηλών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: Β[3, 4], ΜΟΣ[4], σ',
      '  ΑΚΕΡΑΙΕΣ: i, j',
      'ΑΡΧΗ',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    σ ← 0',
      '    ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      σ ← σ + Β[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΜΟΣ[j] ← σ / 3',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ ΜΟΣ[1], ΜΟΣ[2], ΜΟΣ[3], ΜΟΣ[4]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Β[3, 4]', out: 'ΜΟΣ[j]' },
    buildSteps(values) {
      const b = Math.trunc(values.μπόνους ?? 0);
      const mat = [
        [12 + b, 15 + b, 18 + b, 11 + b],
        [15 + b, 12 + b, 15 + b, 14 + b],
        [18 + b, 18 + b, 12 + b, 17 + b],
      ];
      const avgs: Array<string | number> = ['?', '?', '?', '?'];
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Μέσος όρος ανά στήλη'
      ) =>
        buildMatrixState({
          arrayName: 'Β',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          colSummaries: [...avgs],
          colSummaryLabel: 'ΜΟΣ[j]',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          4,
          'neutral',
          { j: '?', i: '?', σ: '?' },
          [],
          'ΑΡΧΗ: Σάρωση ανά στήλη (j = 1..4) και διαίρεση με το πλήθος των γραμμών Μ = 3.',
          snap(undefined, undefined, undefined, 'Έτοιμος Μ.Ο. ανά στήλη'),
          'node-start'
        )
      );
      for (let c = 1; c <= 4; c++) {
        steps.push(
          makeMatrixStep(
            5,
            'true',
            { j: c, i: '?', σ: '?' },
            [],
            `Εξωτερικός βρόχος: j = ${c} (από 1 μέχρι 4).`,
            snap(undefined, c, (_rr, cc) => (cc < c ? 'sorted' : cc === c ? 'active' : 'default'), `Έναρξη στήλης ${c}`),
            'node-loop-j'
          )
        );
        let s = 0;
        steps.push(
          makeMatrixStep(
            6,
            'neutral',
            { j: c, i: '?', σ: 0 },
            [],
            `Στήλη ${c}: μηδενισμός αθροίσματος σ ← 0.`,
            snap(undefined, c, (_rr, cc) => (cc < c ? 'sorted' : 'default'), `Στήλη ${c}: σ ← 0`),
            'node-prep'
          )
        );
        for (let r = 1; r <= 3; r++) {
          const val = mat[r - 1][c - 1];
          steps.push(
            makeMatrixStep(
              7,
              'true',
              { j: c, i: r, 'Β[i,j]': val, σ: s },
              [],
              `Εσωτερικός βρόχος: i = ${r} (από 1 μέχρι 3).`,
              snap(
                r,
                c,
                (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === r ? 'active' : cc === c && rr < r ? 'found' : 'default'),
                `Μάθημα ${c}, μαθητής ${r}`
              ),
              'node-loop-i'
            )
          );
          s += val;
          steps.push(
            makeMatrixStep(
              8,
              'true',
              { j: c, i: r, 'Β[i,j]': val, σ: s },
              [],
              `Στήλη ${c}, γραμμή ${r}: σ ← σ + ${val} = ${s}.`,
              snap(
                r,
                c,
                (rr, cc) => (cc < c ? 'sorted' : cc === c && rr === r ? 'active' : cc === c && rr < r ? 'found' : 'default'),
                `Μάθημα ${c}: άθροισμα σ = ${s}`
              ),
              'node-body'
            )
          );
          steps.push(
            makeMatrixStep(
              9,
              'neutral',
              { j: c, i: r, σ: s },
              [],
              r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ολοκληρώθηκε το άθροισμα στήλης ${c}.`,
              snap(
                r,
                c,
                (rr, cc) => (cc < c ? 'sorted' : cc === c && rr <= r ? 'found' : 'default'),
                `Μάθημα ${c}: άθροισμα σ = ${s}`
              ),
              'node-loop-i'
            )
          );
        }
        const avg = Number((s / 3).toFixed(2));
        avgs[c - 1] = avg;
        steps.push(
          makeMatrixStep(
            10,
            'true',
            { j: c, σ: s, [`ΜΟΣ[${c}]`]: avg },
            [],
            `ΜΟΣ[${c}] ← ${s} / 3 = ${avg}.`,
            snap(undefined, c, (_rr, cc) => (cc <= c ? 'sorted' : 'default'), `ΜΟΣ[${c}] = ${avg}`),
            'node-prep'
          )
        );
        steps.push(
          makeMatrixStep(
            11,
            'neutral',
            { j: c, σ: s, [`ΜΟΣ[${c}]`]: avg },
            [],
            c < 4 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): ολοκληρώθηκαν όλες οι στήλες.`,
            snap(undefined, c, (_rr, cc) => (cc <= c ? 'sorted' : 'default'), `Ολοκλήρωση στήλης ${c}`),
            'node-loop-j'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          12,
          'true',
          { ΜΟΣ: avgs.join(', ') },
          [avgs.join(' ')],
          `ΓΡΑΨΕ ΜΟΣ: Μέσοι όροι στηλών = ${avgs.join(', ')}.`,
          snap(undefined, undefined, () => 'sorted', `Τέλος: ΜΟΣ = [${avgs.join(', ')}]`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          13,
          'neutral',
          { ΜΟΣ: avgs.join(', ') },
          [avgs.join(' ')],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε ο υπολογισμός μέσου όρου στηλών.',
          snap(undefined, undefined, () => 'sorted', `Τέλος: ΜΟΣ = [${avgs.join(', ')}]`),
          'node-end'
        )
      );
      return steps;
    },
  },
  {
    id: 'mat-avg-total',
    title: 'Συνολικός Μ.Ο. (Μ * Ν)',
    summary: 'Διαίρεση γενικού αθροίσματος δια Μ * Ν (σύνολο κελιών πίνακα).',
    inputsSpec: [{ name: 'βάση', min: 10, max: 16, step: 2 }],
    presets: [
      { label: 'βάση = 10', values: { βάση: 10 } },
      { label: 'βάση = 12', values: { βάση: 12 } },
      { label: 'βάση = 14', values: { βάση: 14 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Συνολικός_ΜΟ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: Α[3, 3], σ, μο',
      '  ΑΚΕΡΑΙΕΣ: i, j',
      'ΑΡΧΗ',
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      σ ← σ + Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  μο ← σ / (3 * 3)',
      '  ΓΡΑΨΕ μο',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 3]', out: 'μο' },
    buildSteps(values) {
      const b = Math.trunc(values.βάση ?? 10);
      const mat = [
        [b, b + 2, b + 4],
        [b + 1, b + 3, b + 5],
        [b + 2, b + 4, b + 6],
      ];
      let sum = 0;
      const visited = new Set<string>();
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Υπολογισμός γενικού Μ.Ο.',
        stats?: Array<{ label: string; value: string | number }>
      ) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          statusFn,
          statusText,
          stats,
        });

      steps.push(
        makeMatrixStep(
          4,
          'neutral',
          { σ: '?', μο: '?' },
          [],
          'ΑΡΧΗ: Θα αθροίσουμε και τα 3 × 3 = 9 στοιχεία του πίνακα Α.',
          snap(undefined, undefined, undefined, 'Υπολογισμός γενικού Μ.Ο. για 9 κελιά'),
          'node-start'
        )
      );
      steps.push(
        makeMatrixStep(
          5,
          'neutral',
          { σ: 0, μο: '?' },
          [],
          'σ ← 0: Αρχικοποίηση γενικού αθροιστή πριν τους βρόχους.',
          snap(undefined, undefined, undefined, 'σ ← 0', [{ label: 'σ', value: 0 }]),
          'node-prep'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            6,
            'true',
            { i: r, j: '?', σ: sum },
            [],
            `Εξωτερικός βρόχος: i = ${r} (από 1 μέχρι 3).`,
            snap(r, undefined, (rr, cc) => (visited.has(`${rr}-${cc}`) ? 'found' : 'default'), `Γραμμή ${r}`, [
              { label: 'σ', value: sum },
            ]),
            'node-loop-i'
          )
        );
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          steps.push(
            makeMatrixStep(
              7,
              'true',
              { i: r, j: c, 'Α[i,j]': val, σ: sum },
              [],
              `Εσωτερικός βρόχος: j = ${c} (από 1 μέχρι 3).`,
              snap(
                r,
                c,
                (rr, cc) => (rr === r && cc === c ? 'active' : visited.has(`${rr}-${cc}`) ? 'found' : 'default'),
                `Έλεγχος Α[${r}, ${c}] = ${val}`,
                [{ label: 'σ', value: sum }]
              ),
              'node-loop-j'
            )
          );
          sum += val;
          visited.add(`${r}-${c}`);
          steps.push(
            makeMatrixStep(
              8,
              'true',
              { i: r, j: c, 'Α[i,j]': val, σ: sum },
              [],
              `σ ← σ + Α[${r}, ${c}] (${val}) = ${sum}.`,
              snap(
                r,
                c,
                (rr, cc) => (rr === r && cc === c ? 'active' : visited.has(`${rr}-${cc}`) ? 'found' : 'default'),
                `Μερικό άθροισμα σ = ${sum}`,
                [{ label: 'σ', value: sum }]
              ),
              'node-body'
            )
          );
          steps.push(
            makeMatrixStep(
              9,
              'neutral',
              { i: r, j: c, σ: sum },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): τέλος γραμμής ${r}.`,
              snap(r, c, (rr, cc) => (visited.has(`${rr}-${cc}`) ? 'found' : 'default'), `Μερικό άθροισμα σ = ${sum}`, [
                { label: 'σ', value: sum },
              ]),
              'node-loop-j'
            )
          );
        }
        steps.push(
          makeMatrixStep(
            10,
            'neutral',
            { i: r, σ: sum },
            [],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ολοκληρώθηκε η άθροιση και των 9 κελιών.`,
            snap(r, undefined, (rr, cc) => (visited.has(`${rr}-${cc}`) ? 'found' : 'default'), `Γενικό άθροισμα σ = ${sum}`, [
              { label: 'σ', value: sum },
            ]),
            'node-loop-i'
          )
        );
      }
      const avg = Number((sum / 9).toFixed(2));
      steps.push(
        makeMatrixStep(
          11,
          'true',
          { σ: sum, μο: avg },
          [],
          `μο ← ${sum} / (3 * 3) = ${avg}.`,
          snap(undefined, undefined, () => 'sorted', `μο = ${avg}`, [
            { label: 'σ', value: sum },
            { label: 'Μ.Ο.', value: avg },
          ]),
          'node-prep'
        )
      );
      steps.push(
        makeMatrixStep(
          12,
          'true',
          { σ: sum, μο: avg },
          [String(avg)],
          `ΓΡΑΨΕ μο: Εμφάνιση συνολικού μέσου όρου ${avg}.`,
          snap(undefined, undefined, () => 'sorted', `Συνολικός Μ.Ο. = ${avg}`, [
            { label: 'σ', value: sum },
            { label: 'Μ.Ο.', value: avg },
          ]),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          13,
          'neutral',
          { σ: sum, μο: avg },
          [String(avg)],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε ο υπολογισμός συνολικού Μ.Ο.',
          snap(undefined, undefined, () => 'sorted', `Συνολικός Μ.Ο. = ${avg}`, [
            { label: 'σ', value: sum },
            { label: 'Μ.Ο.', value: avg },
          ]),
          'node-end'
        )
      );
      return steps;
    },
  },
  {
    id: 'mat-avg-cond-safe',
    title: 'Μ.Ο. γραμμής υπό συνθήκη (πλ > 0)',
    summary: 'Αποφυγή διαίρεσης με 0 όταν κανένα στοιχείο της γραμμής δεν ικανοποιεί το όριο.',
    inputsSpec: [{ name: 'βάση', min: 10, max: 18, step: 2 }],
    presets: [
      { label: 'βάση = 12', values: { βάση: 12 } },
      { label: 'βάση = 16', values: { βάση: 16 } },
      { label: 'βάση = 18 (κενή 1η/2η)', values: { βάση: 18 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ασφαλής_ΜΟ_Γραμμής',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: Β[3, 3], σ, μο',
      '  ΑΚΕΡΑΙΕΣ: i, j, βάση, πλ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ βάση',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    σ ← 0',
      '    πλ ← 0',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΑΝ Β[i, j] >= βάση ΤΟΤΕ',
      '        σ ← σ + Β[i, j]',
      '        πλ ← πλ + 1',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΑΝ πλ > 0 ΤΟΤΕ',
      '      μο ← σ / πλ',
      '      ΓΡΑΨΕ i, μο',
      '    ΑΛΛΙΩΣ',
      '      ΓΡΑΨΕ i, \'Κανένας\'',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'ΔΙΑΒΑΣΕ βάση', out: 'πλ > 0' },
    buildSteps(values) {
      const limit = Math.trunc(values.βάση ?? 12);
      const mat = [
        [10, 14, 16],
        [8, 11, 9],
        [18, 19, 13],
      ];
      const summaries: Array<string | number> = ['?', '?', '?'];
      const outs: string[] = [];
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = `Μέσος όρος τιμών >= ${limit}`
      ) =>
        buildMatrixState({
          arrayName: 'Β',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          rowSummaries: [...summaries],
          rowSummaryLabel: 'Μ.Ο. (>=)',
          statusFn,
          statusText,
        });

      steps.push(
        makeMatrixStep(
          4,
          'neutral',
          { βάση: '?' },
          [],
          'ΑΡΧΗ: Έναρξη προγράμματος ασφαλούς μέσου όρου γραμμής με έλεγχο πλ > 0.',
          snap(undefined, undefined, undefined, 'Έτοιμο για είσοδο βάσης'),
          'node-start'
        )
      );
      steps.push(
        makeMatrixStep(
          5,
          'neutral',
          { βάση: limit },
          [],
          `ΔΙΑΒΑΣΕ βάση = ${limit}. Έλεγχος πλ > 0 πριν τη διαίρεση σ / πλ σε κάθε γραμμή.`,
          snap(undefined, undefined, undefined, `Μέσος όρος τιμών >= ${limit} ανά γραμμή`),
          'node-input'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            6,
            'true',
            { βάση: limit, i: r, σ: '?', πλ: '?' },
            [...outs],
            `Εξωτερικός βρόχος: i = ${r} (από 1 μέχρι 3).`,
            snap(r, undefined, (rr) => (rr < r ? 'sorted' : rr === r ? 'active' : 'default'), `Έναρξη γραμμής ${r}`),
            'node-loop-i'
          )
        );
        let s = 0;
        steps.push(
          makeMatrixStep(
            7,
            'neutral',
            { βάση: limit, i: r, σ: 0, πλ: '?' },
            [...outs],
            `Γραμμή ${r}: σ ← 0.`,
            snap(r, undefined, (rr) => (rr < r ? 'sorted' : 'default'), `Γραμμή ${r}: σ ← 0`),
            'node-prep'
          )
        );
        let cnt = 0;
        steps.push(
          makeMatrixStep(
            8,
            'neutral',
            { βάση: limit, i: r, σ: 0, πλ: 0 },
            [...outs],
            `Γραμμή ${r}: πλ ← 0.`,
            snap(r, undefined, (rr) => (rr < r ? 'sorted' : 'default'), `Γραμμή ${r}: σ=0, πλ=0`),
            'node-prep'
          )
        );
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          const ok = val >= limit;
          steps.push(
            makeMatrixStep(
              9,
              'true',
              { βάση: limit, i: r, j: c, 'Β[i,j]': val, σ: s, πλ: cnt },
              [...outs],
              `Εσωτερικός βρόχος: j = ${c} (από 1 μέχρι 3).`,
              snap(r, c, (rr, cc) => (rr === r && cc === c ? 'active' : rr < r ? 'sorted' : 'default'), `Έλεγχος Β[${r}, ${c}] = ${val}`),
              'node-loop-j'
            )
          );
          steps.push(
            makeMatrixStep(
              10,
              ok ? 'true' : 'false',
              { βάση: limit, i: r, j: c, 'Β[i,j]': val, σ: s, πλ: cnt },
              [...outs],
              ok ? `ΑΝ Β[${r}, ${c}] (${val}) >= ${limit} → ΑΛΗΘΗΣ.` : `ΑΝ Β[${r}, ${c}] (${val}) >= ${limit} → ΨΕΥΔΗΣ (αγνοείται).`,
              snap(
                r,
                c,
                (rr, cc) => (rr === r && cc === c ? (ok ? 'found' : 'discarded') : rr < r ? 'sorted' : 'default'),
                `Γραμμή ${r}: σ=${s}, πλ=${cnt}`
              ),
              'node-cond'
            )
          );
          if (ok) {
            s += val;
            steps.push(
              makeMatrixStep(
                11,
                'true',
                { βάση: limit, i: r, j: c, 'Β[i,j]': val, σ: s, πλ: cnt },
                [...outs],
                `σ ← σ + Β[${r}, ${c}] (${val}) = ${s}.`,
                snap(r, c, (rr, cc) => (rr === r && cc === c ? 'found' : rr < r ? 'sorted' : 'default'), `Γραμμή ${r}: σ=${s}, πλ=${cnt}`),
                'node-body'
              )
            );
            cnt++;
            steps.push(
              makeMatrixStep(
                12,
                'true',
                { βάση: limit, i: r, j: c, 'Β[i,j]': val, σ: s, πλ: cnt },
                [...outs],
                `πλ ← πλ + 1 = ${cnt}.`,
                snap(r, c, (rr, cc) => (rr === r && cc === c ? 'found' : rr < r ? 'sorted' : 'default'), `Γραμμή ${r}: σ=${s}, πλ=${cnt}`),
                'node-body'
              )
            );
          }
          steps.push(
            makeMatrixStep(
              14,
              'neutral',
              { βάση: limit, i: r, j: c, σ: s, πλ: cnt },
              [...outs],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): τέλος σάρωσης γραμμής ${r}.`,
              snap(r, c, (rr) => (rr < r ? 'sorted' : 'default'), `Γραμμή ${r}: σ=${s}, πλ=${cnt}`),
              'node-loop-j'
            )
          );
        }
        steps.push(
          makeMatrixStep(
            15,
            cnt > 0 ? 'true' : 'false',
            { i: r, σ: s, πλ: cnt },
            [...outs],
            cnt > 0 ? `ΑΝ πλ (${cnt}) > 0 → ΑΛΗΘΗΣ: επιτρέπεται η διαίρεση σ / πλ.` : `ΑΝ πλ (0) > 0 → ΨΕΥΔΗΣ: αποφυγή διαίρεσης με 0!`,
            snap(r, undefined, (rr) => (rr === r ? (cnt > 0 ? 'found' : 'compare') : rr < r ? 'sorted' : 'default'), `Γραμμή ${r}: έλεγχος πλ=${cnt} > 0`),
            'node-cond'
          )
        );
        if (cnt > 0) {
          const avg = Number((s / cnt).toFixed(2));
          summaries[r - 1] = avg;
          steps.push(
            makeMatrixStep(
              16,
              'true',
              { i: r, σ: s, πλ: cnt, μο: avg },
              [...outs],
              `μο ← ${s} / ${cnt} = ${avg}.`,
              snap(r, undefined, (rr) => (rr <= r ? 'sorted' : 'default'), `Γραμμή ${r}: μο = ${avg}`),
              'node-prep'
            )
          );
          outs.push(`${r} ${avg}`);
          steps.push(
            makeMatrixStep(
              17,
              'true',
              { i: r, πλ: cnt, μο: avg },
              [...outs],
              `ΓΡΑΨΕ ${r}, ${avg}: Εμφάνιση ασφαλούς Μ.Ο. γραμμής ${r}.`,
              snap(r, undefined, (rr) => (rr <= r ? 'sorted' : 'default'), `Γραμμή ${r}: Ασφαλής Μ.Ο. = ${avg}`),
              'node-out'
            )
          );
        } else {
          summaries[r - 1] = '—';
          outs.push(`${r} Κανένας`);
          steps.push(
            makeMatrixStep(
              19,
              'false',
              { i: r, πλ: 0 },
              [...outs],
              `ΑΛΛΙΩΣ: ΓΡΑΨΕ ${r}, 'Κανένας' (πλ = 0, δεν έγινε διαίρεση).`,
              snap(r, undefined, (rr) => (rr === r ? 'compare' : rr < r ? 'sorted' : 'default'), `Γραμμή ${r}: πλ = 0 — Δεν γίνεται διαίρεση!`),
              'node-out'
            )
          );
        }
        steps.push(
          makeMatrixStep(
            21,
            'neutral',
            { i: r, πλ: cnt },
            [...outs],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ελέγχθηκαν όλες οι γραμμές.`,
            snap(r, undefined, (rr) => (rr <= r ? 'sorted' : 'default'), `Ολοκλήρωση γραμμής ${r}`),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          22,
          'neutral',
          { βάση: limit },
          [...outs],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε ο ασφαλής υπολογισμός Μ.Ο.',
          snap(undefined, undefined, () => 'sorted', 'Ολοκλήρωση ασφαλούς Μ.Ο.'),
          'node-end'
        )
      );
      return steps;
    },
  },
  {
    id: 'mat-avg-pass-count',
    title: 'Πλήθος γραμμών με Μ.Ο. >= όριο',
    summary: 'Μέτρηση πόσοι μαθητές (γραμμές) περνούν με μέσο όρο >= βάση.',
    inputsSpec: [{ name: 'βάση', min: 10, max: 17, step: 1 }],
    presets: [
      { label: 'βάση = 12', values: { βάση: 12 } },
      { label: 'βάση = 14', values: { βάση: 14 } },
      { label: 'βάση = 16', values: { βάση: 16 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Επιτυχόντες_Βάσει_ΜΟ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: Β[4, 3], σ, μο',
      '  ΑΚΕΡΑΙΕΣ: i, j, βάση, πλ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ βάση',
      '  πλ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    σ ← 0',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      σ ← σ + Β[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    μο ← σ / 3',
      '    ΑΝ μο >= βάση ΤΟΤΕ',
      '      πλ ← πλ + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Β[4, 3]', out: 'πλ' },
    buildSteps(values) {
      const limit = Math.trunc(values.βάση ?? 14);
      const mat = [
        [15, 16, 14],
        [10, 12, 11],
        [17, 15, 16],
        [13, 14, 15],
      ];
      const avgs: Array<string | number> = ['?', '?', '?', '?'];
      let passCount = 0;
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = `Καταμέτρηση γραμμών με Μ.Ο. >= ${limit}`
      ) =>
        buildMatrixState({
          arrayName: 'Β',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          rowSummaries: [...avgs],
          rowSummaryLabel: 'Μ.Ο.',
          statusFn,
          statusText,
          stats: [{ label: 'Επιτυχόντες πλ', value: passCount }],
        });

      steps.push(
        makeMatrixStep(
          4,
          'neutral',
          { βάση: '?', πλ: '?' },
          [],
          'ΑΡΧΗ: Θα υπολογίσουμε τον Μ.Ο. κάθε μαθητή και θα μετρήσουμε όσους έχουν Μ.Ο. >= βάση.',
          snap(undefined, undefined, undefined, 'Έτοιμο για είσοδο βάσης'),
          'node-start'
        )
      );
      steps.push(
        makeMatrixStep(
          5,
          'neutral',
          { βάση: limit, πλ: '?' },
          [],
          `ΔΙΑΒΑΣΕ βάση = ${limit}.`,
          snap(undefined, undefined, undefined, `Όριο επιτυχίας: βάση = ${limit}`),
          'node-input'
        )
      );
      steps.push(
        makeMatrixStep(
          6,
          'neutral',
          { βάση: limit, πλ: 0 },
          [],
          'πλ ← 0: Αρχικοποίηση μετρητή επιτυχόντων.',
          snap(undefined, undefined, undefined, `Καταμέτρηση γραμμών με Μ.Ο. >= ${limit}`),
          'node-prep'
        )
      );
      for (let r = 1; r <= 4; r++) {
        steps.push(
          makeMatrixStep(
            7,
            'true',
            { βάση: limit, i: r, σ: '?', πλ: passCount },
            [],
            `Εξωτερικός βρόχος: i = ${r} (από 1 μέχρι 4).`,
            snap(r, undefined, (rr) => (rr < r ? 'sorted' : rr === r ? 'active' : 'default'), `Μαθητής ${r}`),
            'node-loop-i'
          )
        );
        let s = 0;
        steps.push(
          makeMatrixStep(
            8,
            'neutral',
            { βάση: limit, i: r, σ: 0, πλ: passCount },
            [],
            `Γραμμή ${r}: σ ← 0.`,
            snap(r, undefined, (rr) => (rr < r ? 'sorted' : 'default'), `Μαθητής ${r}: σ ← 0`),
            'node-prep'
          )
        );
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          steps.push(
            makeMatrixStep(
              9,
              'true',
              { i: r, j: c, 'Β[i,j]': val, σ: s, πλ: passCount },
              [],
              `Εσωτερικός βρόχος: j = ${c} (από 1 μέχρι 3).`,
              snap(
                r,
                c,
                (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === c ? 'active' : rr === r && cc < c ? 'found' : 'default'),
                `Μαθητής ${r}, μάθημα ${c}`
              ),
              'node-loop-j'
            )
          );
          s += val;
          steps.push(
            makeMatrixStep(
              10,
              'true',
              { i: r, j: c, 'Β[i,j]': val, σ: s, πλ: passCount },
              [],
              `σ ← σ + Β[${r}, ${c}] (${val}) = ${s}.`,
              snap(
                r,
                c,
                (rr, cc) => (rr < r ? 'sorted' : rr === r && cc === c ? 'active' : rr === r && cc < c ? 'found' : 'default'),
                `Μαθητής ${r}: άθροισμα σ = ${s}`
              ),
              'node-body'
            )
          );
          steps.push(
            makeMatrixStep(
              11,
              'neutral',
              { i: r, j: c, σ: s, πλ: passCount },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενο μάθημα j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): ολοκληρώθηκε το άθροισμα σ = ${s}.`,
              snap(
                r,
                c,
                (rr, cc) => (rr < r ? 'sorted' : rr === r && cc <= c ? 'found' : 'default'),
                `Μαθητής ${r}: άθροισμα σ = ${s}`
              ),
              'node-loop-j'
            )
          );
        }
        const avg = Number((s / 3).toFixed(2));
        avgs[r - 1] = avg;
        steps.push(
          makeMatrixStep(
            12,
            'true',
            { i: r, σ: s, μο: avg, πλ: passCount },
            [],
            `μο ← ${s} / 3 = ${avg}.`,
            snap(r, undefined, (rr) => (rr === r ? 'active' : rr < r ? 'sorted' : 'default'), `Μαθητής ${r}: Μ.Ο. = ${avg}`),
            'node-prep'
          )
        );
        const ok = avg >= limit;
        steps.push(
          makeMatrixStep(
            13,
            ok ? 'true' : 'false',
            { i: r, μο: avg, βάση: limit, πλ: passCount },
            [],
            ok ? `ΑΝ μο (${avg}) >= βάση (${limit}) → ΑΛΗΘΗΣ.` : `ΑΝ μο (${avg}) >= βάση (${limit}) → ΨΕΥΔΗΣ.`,
            snap(r, undefined, (rr) => (rr === r ? (ok ? 'found' : 'discarded') : rr < r ? 'sorted' : 'default'), `Μαθητής ${r}: Μ.Ο.=${avg} ${ok ? '>=' : '<'} ${limit}`),
            'node-cond'
          )
        );
        if (ok) {
          passCount++;
          steps.push(
            makeMatrixStep(
              14,
              'true',
              { i: r, μο: avg, πλ: passCount },
              [],
              `πλ ← πλ + 1 = ${passCount}.`,
              snap(r, undefined, (rr) => (rr === r ? 'found' : rr < r ? 'sorted' : 'default'), `Επιτυχών μαθητής ${r}! πλ = ${passCount}`),
              'node-body'
            )
          );
        }
        steps.push(
          makeMatrixStep(
            16,
            'neutral',
            { i: r, μο: avg, πλ: passCount },
            [],
            r < 4 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενος μαθητής i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ελέγχθηκαν και οι 4 μαθητές.`,
            snap(r, undefined, (rr) => (rr <= r ? 'sorted' : 'default'), `Ολοκλήρωση μαθητή ${r}`),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          17,
          'true',
          { πλ: passCount },
          [String(passCount)],
          `ΓΡΑΨΕ πλ: ${passCount} γραμμές έχουν Μ.Ο. >= ${limit}.`,
          snap(undefined, undefined, (r) => (Number(avgs[r - 1]) >= limit ? 'sorted' : 'discarded'), `Επιτυχόντες: ${passCount} / 4`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          18,
          'neutral',
          { πλ: passCount },
          [String(passCount)],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η καταμέτρηση επιτυχόντων.',
          snap(undefined, undefined, (r) => (Number(avgs[r - 1]) >= limit ? 'sorted' : 'discarded'), `Επιτυχόντες: ${passCount} / 4`),
          'node-end'
        )
      );
      return steps;
    },
  },
  {
    id: 'mat-avg-above-overall',
    title: 'Κελιά άνω του συνολικού Μ.Ο.',
    summary: 'Δύο περάσματα: 1ο εύρεση γενικού Μ.Ο., 2ο μέτρηση στοιχείων > Μ.Ο.',
    inputsSpec: [{ name: 'έξτρα', min: 0, max: 5, step: 1 }],
    presets: [
      { label: 'έξτρα = 0', values: { έξτρα: 0 } },
      { label: 'έξτρα = 2', values: { έξτρα: 2 } },
      { label: 'έξτρα = 5', values: { έξτρα: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άνω_Του_Γενικού_ΜΟ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: Α[3, 3], σ, μο',
      '  ΑΚΕΡΑΙΕΣ: i, j, πλ',
      'ΑΡΧΗ',
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      σ ← σ + Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  μο ← σ / 9',
      '  πλ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      ΑΝ Α[i, j] > μο ΤΟΤΕ',
      '        πλ ← πλ + 1',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μο, πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[3, 3]', out: 'πλ > μο' },
    buildSteps(values) {
      const ex = Math.trunc(values.έξτρα ?? 0);
      const mat = [
        [10 + ex, 18 + ex, 12 + ex],
        [14 + ex, 20 + ex, 8 + ex],
        [16 + ex, 9 + ex, 19 + ex],
      ];
      let total = 0;
      const visited1 = new Set<string>();
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Δύο περάσματα για Μ.Ο. και μέτρηση',
        stats?: Array<{ label: string; value: string | number }>
      ) =>
        buildMatrixState({
          arrayName: 'Α',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          statusFn,
          statusText,
          stats,
        });

      steps.push(
        makeMatrixStep(
          4,
          'neutral',
          { σ: '?', μο: '?', πλ: '?' },
          [],
          'ΑΡΧΗ: 1ο πέρασμα για γενικό Μ.Ο., 2ο πέρασμα για καταμέτρηση στοιχείων > μο.',
          snap(undefined, undefined, undefined, 'Έτοιμο για 1ο πέρασμα (άθροισμα)'),
          'node-start'
        )
      );
      steps.push(
        makeMatrixStep(
          5,
          'neutral',
          { σ: 0, μο: '?', πλ: '?' },
          [],
          'σ ← 0: Αρχικοποίηση αθροίσματος για το 1ο πέρασμα.',
          snap(undefined, undefined, undefined, '1ο Πέρασμα: σ ← 0', [{ label: 'σ', value: 0 }]),
          'node-prep'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            6,
            'true',
            { i: r, j: '?', σ: total },
            [],
            `1ο Πέρασμα — ΓΙΑ i = ${r}.`,
            snap(r, undefined, (rr, cc) => (visited1.has(`${rr}-${cc}`) ? 'found' : 'default'), `1ο Πέρασμα: γραμμή ${r}`, [
              { label: 'σ', value: total },
            ]),
            'node-loop-i'
          )
        );
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          steps.push(
            makeMatrixStep(
              7,
              'true',
              { i: r, j: c, 'Α[i,j]': val, σ: total },
              [],
              `1ο Πέρασμα — ΓΙΑ j = ${c}.`,
              snap(
                r,
                c,
                (rr, cc) => (rr === r && cc === c ? 'active' : visited1.has(`${rr}-${cc}`) ? 'found' : 'default'),
                `1ο Πέρασμα: Α[${r}, ${c}] = ${val}`,
                [{ label: 'σ', value: total }]
              ),
              'node-loop-j'
            )
          );
          total += val;
          visited1.add(`${r}-${c}`);
          steps.push(
            makeMatrixStep(
              8,
              'true',
              { i: r, j: c, 'Α[i,j]': val, σ: total },
              [],
              `σ ← σ + Α[${r}, ${c}] (${val}) = ${total}.`,
              snap(
                r,
                c,
                (rr, cc) => (rr === r && cc === c ? 'active' : visited1.has(`${rr}-${cc}`) ? 'found' : 'default'),
                `1ο Πέρασμα: μερικό σ = ${total}`,
                [{ label: 'σ', value: total }]
              ),
              'node-body'
            )
          );
          steps.push(
            makeMatrixStep(
              9,
              'neutral',
              { i: r, j: c, σ: total },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): τέλος γραμμής ${r}.`,
              snap(r, c, (rr, cc) => (visited1.has(`${rr}-${cc}`) ? 'found' : 'default'), `1ο Πέρασμα: σ = ${total}`, [
                { label: 'σ', value: total },
              ]),
              'node-loop-j'
            )
          );
        }
        steps.push(
          makeMatrixStep(
            10,
            'neutral',
            { i: r, σ: total },
            [],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ολοκληρώθηκε το 1ο πέρασμα.`,
            snap(r, undefined, (rr, cc) => (visited1.has(`${rr}-${cc}`) ? 'found' : 'default'), `1ο Πέρασμα: σύνολο σ = ${total}`, [
              { label: 'σ', value: total },
            ]),
            'node-loop-i'
          )
        );
      }
      const avg = Number((total / 9).toFixed(2));
      steps.push(
        makeMatrixStep(
          11,
          'true',
          { σ: total, μο: avg, πλ: '?' },
          [],
          `μο ← ${total} / 9 = ${avg}.`,
          snap(undefined, undefined, undefined, `Γενικός Μ.Ο. = ${avg}`, [{ label: 'Μ.Ο.', value: avg }]),
          'node-prep'
        )
      );
      let cnt = 0;
      const above = new Set<string>();
      steps.push(
        makeMatrixStep(
          12,
          'neutral',
          { σ: total, μο: avg, πλ: 0 },
          [],
          'πλ ← 0: Αρχικοποίηση μετρητή για το 2ο πέρασμα.',
          snap(undefined, undefined, undefined, `2ο Πέρασμα: μέτρηση στοιχείων > ${avg}`, [
            { label: 'Μ.Ο.', value: avg },
            { label: 'πλ > Μ.Ο.', value: 0 },
          ]),
          'node-prep'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            13,
            'true',
            { μο: avg, i: r, j: '?', πλ: cnt },
            [],
            `2ο Πέρασμα — ΓΙΑ i = ${r}.`,
            snap(
              r,
              undefined,
              (rr, cc) => (above.has(`${rr}-${cc}`) ? 'sorted' : rr < r ? 'discarded' : 'default'),
              `2ο Πέρασμα: γραμμή ${r}`,
              [
                { label: 'Μ.Ο.', value: avg },
                { label: 'πλ > Μ.Ο.', value: cnt },
              ]
            ),
            'node-loop-i'
          )
        );
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          const ok = val > avg;
          steps.push(
            makeMatrixStep(
              14,
              'true',
              { μο: avg, i: r, j: c, 'Α[i,j]': val, πλ: cnt },
              [],
              `2ο Πέρασμα — ΓΙΑ j = ${c}.`,
              snap(
                r,
                c,
                (rr, cc) => {
                  if (rr === r && cc === c) return 'active';
                  if (above.has(`${rr}-${cc}`)) return 'sorted';
                  if (rr < r || (rr === r && cc < c)) return 'discarded';
                  return 'default';
                },
                `Έλεγχος Α[${r}, ${c}] = ${val} vs Μ.Ο. = ${avg}`,
                [
                  { label: 'Μ.Ο.', value: avg },
                  { label: 'πλ > Μ.Ο.', value: cnt },
                ]
              ),
              'node-loop-j'
            )
          );
          steps.push(
            makeMatrixStep(
              15,
              ok ? 'true' : 'false',
              { μο: avg, i: r, j: c, 'Α[i,j]': val, πλ: cnt },
              [],
              ok ? `ΑΝ Α[${r}, ${c}] (${val}) > ${avg} → ΑΛΗΘΗΣ.` : `ΑΝ Α[${r}, ${c}] (${val}) > ${avg} → ΨΕΥΔΗΣ.`,
              snap(
                r,
                c,
                (rr, cc) => {
                  if (rr === r && cc === c) return ok ? 'found' : 'discarded';
                  if (above.has(`${rr}-${cc}`)) return 'sorted';
                  if (rr < r || (rr === r && cc < c)) return 'discarded';
                  return 'default';
                },
                `Α[${r},${c}]=${val} vs Μ.Ο.=${avg} (πλ=${cnt})`,
                [
                  { label: 'Μ.Ο.', value: avg },
                  { label: 'πλ > Μ.Ο.', value: cnt },
                ]
              ),
              'node-cond'
            )
          );
          if (ok) {
            cnt++;
            above.add(`${r}-${c}`);
            steps.push(
              makeMatrixStep(
                16,
                'true',
                { μο: avg, i: r, j: c, 'Α[i,j]': val, πλ: cnt },
                [],
                `πλ ← πλ + 1 = ${cnt}.`,
                snap(
                  r,
                  c,
                  (rr, cc) => {
                    if (rr === r && cc === c) return 'found';
                    if (above.has(`${rr}-${cc}`)) return 'sorted';
                    if (rr < r || (rr === r && cc < c)) return 'discarded';
                    return 'default';
                  },
                  `Α[${r},${c}]=${val} > ${avg} (πλ=${cnt})`,
                  [
                    { label: 'Μ.Ο.', value: avg },
                    { label: 'πλ > Μ.Ο.', value: cnt },
                  ]
                ),
                'node-body'
              )
            );
          }
          steps.push(
            makeMatrixStep(
              18,
              'neutral',
              { μο: avg, i: r, j: c, πλ: cnt },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): τέλος γραμμής ${r}.`,
              snap(
                r,
                c,
                (rr, cc) => {
                  if (above.has(`${rr}-${cc}`)) return 'sorted';
                  if (rr < r || (rr === r && cc <= c)) return 'discarded';
                  return 'default';
                },
                `2ο Πέρασμα: πλ = ${cnt}`,
                [
                  { label: 'Μ.Ο.', value: avg },
                  { label: 'πλ > Μ.Ο.', value: cnt },
                ]
              ),
              'node-loop-j'
            )
          );
        }
        steps.push(
          makeMatrixStep(
            19,
            'neutral',
            { μο: avg, i: r, πλ: cnt },
            [],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ολοκληρώθηκε το 2ο πέρασμα.`,
            snap(
              r,
              undefined,
              (rr, cc) => (above.has(`${rr}-${cc}`) ? 'sorted' : rr <= r ? 'discarded' : 'default'),
              `2ο Πέρασμα: πλ = ${cnt}`,
              [
                { label: 'Μ.Ο.', value: avg },
                { label: 'πλ > Μ.Ο.', value: cnt },
              ]
            ),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          20,
          'true',
          { μο: avg, πλ: cnt },
          [`${avg} ${cnt}`],
          `ΓΡΑΨΕ μο, πλ: Βρέθηκαν ${cnt} στοιχεία πάνω από τον μέσο όρο ${avg}.`,
          snap(undefined, undefined, (r, c) => (above.has(`${r}-${c}`) ? 'sorted' : 'discarded'), `${cnt} στοιχεία > ${avg}`, [
            { label: 'Μ.Ο.', value: avg },
            { label: 'πλ > Μ.Ο.', value: cnt },
          ]),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          21,
          'neutral',
          { μο: avg, πλ: cnt },
          [`${avg} ${cnt}`],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
          snap(undefined, undefined, (r, c) => (above.has(`${r}-${c}`) ? 'sorted' : 'discarded'), `${cnt} στοιχεία > ${avg}`, [
            { label: 'Μ.Ο.', value: avg },
            { label: 'πλ > Μ.Ο.', value: cnt },
          ]),
          'node-end'
        )
      );
      return steps;
    },
  },
  {
    id: 'mat-avg-best-row',
    title: 'Καλύτερη γραμμή βάσει Μ.Ο.',
    summary: 'Εντοπισμός της γραμμής με τον υψηλότερο μέσο όρο (μεγ_μο, θεσ) με ασφαλή αρχικοποίηση στην 1η γραμμή.',
    inputsSpec: [{ name: 'ενίσχυση', min: 0, max: 6, step: 2 }],
    presets: [
      { label: 'κανονικά (3η καλύτερη)', values: { ενίσχυση: 0 } },
      { label: '2η +4 (2η καλύτερη)', values: { ενίσχυση: 4 } },
      { label: '2η +6 (2η καλύτερη)', values: { ενίσχυση: 6 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Καλύτερη_Γραμμή',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: Β[3, 4], σ, μο, μεγ_μο',
      '  ΑΚΕΡΑΙΕΣ: i, j, θεσ',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    σ ← 0',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      σ ← σ + Β[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    μο ← σ / 4',
      '    ΑΝ i = 1 ΤΟΤΕ',
      '      μεγ_μο ← μο',
      '      θεσ ← 1',
      '    ΑΛΛΙΩΣ_ΑΝ μο > μεγ_μο ΤΟΤΕ',
      '      μεγ_μο ← μο',
      '      θεσ ← i',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ θεσ, μεγ_μο',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Β[3, 4]', out: 'θεσ, μεγ_μο' },
    buildSteps(values) {
      const boost = Math.trunc(values.ενίσχυση ?? 0);
      const mat = [
        [14, 15, 13, 14],
        [13 + boost, 14 + boost, 15 + boost, 14 + boost],
        [17, 16, 18, 17],
      ];
      const avgs: Array<string | number> = ['?', '?', '?'];
      let maxAvg: number | string = '?';
      let bestRow: number | string = '?';
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Εύρεση γραμμής με τον μέγιστο Μ.Ο.'
      ) =>
        buildMatrixState({
          arrayName: 'Β',
          values: mat,
          activeRow,
          activeCol,
          mode: 'aggregate',
          rowSummaries: [...avgs],
          rowSummaryLabel: 'Μ.Ο.',
          statusFn,
          statusText,
          stats: [
            { label: 'θεσ', value: bestRow },
            { label: 'μεγ_μο', value: maxAvg },
          ],
        });

      steps.push(
        makeMatrixStep(
          4,
          'neutral',
          { μεγ_μο: '?', θεσ: '?' },
          [],
          'ΑΡΧΗ: Θα υπολογίσουμε τον Μ.Ο. κάθε γραμμής με ασφαλή αρχικοποίηση στην 1η γραμμή (i = 1).',
          snap(undefined, undefined, undefined, 'Εύρεση γραμμής με τον μέγιστο Μ.Ο.'),
          'node-start'
        )
      );
      for (let r = 1; r <= 3; r++) {
        steps.push(
          makeMatrixStep(
            5,
            'true',
            { i: r, σ: '?', μεγ_μο: maxAvg, θεσ: bestRow },
            [],
            `Εξωτερικός βρόχος: i = ${r} (από 1 μέχρι 3).`,
            snap(r, undefined, (rr) => (rr === bestRow ? 'found' : rr === r ? 'active' : 'default'), `Έναρξη γραμμής ${r}`),
            'node-loop-i'
          )
        );
        let s = 0;
        steps.push(
          makeMatrixStep(
            6,
            'neutral',
            { i: r, σ: 0, μεγ_μο: maxAvg, θεσ: bestRow },
            [],
            `Γραμμή ${r}: σ ← 0.`,
            snap(r, undefined, (rr) => (rr === bestRow ? 'found' : 'default'), `Γραμμή ${r}: σ ← 0`),
            'node-prep'
          )
        );
        for (let c = 1; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          steps.push(
            makeMatrixStep(
              7,
              'true',
              { i: r, j: c, 'Β[i,j]': val, σ: s, μεγ_μο: maxAvg, θεσ: bestRow },
              [],
              `Εσωτερικός βρόχος: j = ${c} (από 1 μέχρι 4).`,
              snap(
                r,
                c,
                (rr, cc) => (rr === r && cc === c ? 'active' : rr === bestRow ? 'found' : 'default'),
                `Γραμμή ${r}, στήλη ${c}`
              ),
              'node-loop-j'
            )
          );
          s += val;
          steps.push(
            makeMatrixStep(
              8,
              'true',
              { i: r, j: c, 'Β[i,j]': val, σ: s, μεγ_μο: maxAvg, θεσ: bestRow },
              [],
              `σ ← σ + Β[${r}, ${c}] (${val}) = ${s}.`,
              snap(
                r,
                c,
                (rr, cc) => (rr === r && cc === c ? 'active' : rr === bestRow ? 'found' : 'default'),
                `Γραμμή ${r}: μερικό σ = ${s}`
              ),
              'node-body'
            )
          );
          steps.push(
            makeMatrixStep(
              9,
              'neutral',
              { i: r, j: c, σ: s, μεγ_μο: maxAvg, θεσ: bestRow },
              [],
              c < 4 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): επόμενη στήλη j = ${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): ολοκληρώθηκε το άθροισμα σ = ${s}.`,
              snap(r, c, (rr) => (rr === bestRow ? 'found' : 'default'), `Γραμμή ${r}: σ = ${s}`),
              'node-loop-j'
            )
          );
        }
        const avg = Number((s / 4).toFixed(2));
        avgs[r - 1] = avg;
        steps.push(
          makeMatrixStep(
            10,
            'true',
            { i: r, σ: s, μο: avg, μεγ_μο: maxAvg, θεσ: bestRow },
            [],
            `μο ← ${s} / 4 = ${avg}.`,
            snap(r, undefined, (rr) => (rr === bestRow ? 'found' : rr === r ? 'active' : 'default'), `Γραμμή ${r}: Μ.Ο. = ${avg}`),
            'node-prep'
          )
        );
        if (r === 1) {
          steps.push(
            makeMatrixStep(
              11,
              'true',
              { i: r, μο: avg, μεγ_μο: maxAvg, θεσ: bestRow },
              [],
              'ΑΝ i = 1 ΤΟΤΕ → ΑΛΗΘΗΣ! Η 1η γραμμή αρχικοποιεί το μεγ_μο (λειτουργεί και για αρνητικές τιμές).',
              snap(r, undefined, (rr) => (rr === r ? 'compare' : 'default'), `Αρχικοποίηση με 1η γραμμή (Μ.Ο. = ${avg})`),
              'node-cond'
            )
          );
          maxAvg = avg;
          steps.push(
            makeMatrixStep(
              12,
              'true',
              { i: r, μο: avg, μεγ_μο: maxAvg, θεσ: bestRow },
              [],
              `μεγ_μο ← ${maxAvg}.`,
              snap(r, undefined, (rr) => (rr === r ? 'found' : 'default'), `Αρχικό μεγ_μο = ${maxAvg}`),
              'node-body'
            )
          );
          bestRow = 1;
          steps.push(
            makeMatrixStep(
              13,
              'true',
              { i: r, μο: avg, μεγ_μο: maxAvg, θεσ: bestRow },
              [],
              'θεσ ← 1.',
              snap(r, undefined, (rr) => (rr === bestRow ? 'found' : 'default'), 'Καλύτερη έως τώρα: Γραμμή 1'),
              'node-body'
            )
          );
        } else {
          const beat = avg > Number(maxAvg);
          steps.push(
            makeMatrixStep(
              14,
              beat ? 'true' : 'false',
              { i: r, μο: avg, μεγ_μο: maxAvg, θεσ: bestRow },
              [],
              beat ? `ΑΛΛΙΩΣ_ΑΝ μο (${avg}) > μεγ_μο (${maxAvg}) → ΑΛΗΘΗΣ! Νέο ρεκόρ.` : `ΑΛΛΙΩΣ_ΑΝ μο (${avg}) > μεγ_μο (${maxAvg}) → ΨΕΥΔΗΣ.`,
              snap(r, undefined, (rr) => (rr === bestRow ? 'found' : rr === r ? 'compare' : 'default'), `Σύγκριση Μ.Ο.=${avg} vs μεγ_μο=${maxAvg}`),
              'node-cond'
            )
          );
          if (beat) {
            maxAvg = avg;
            steps.push(
              makeMatrixStep(
                15,
                'true',
                { i: r, μο: avg, μεγ_μο: maxAvg, θεσ: bestRow },
                [],
                `μεγ_μο ← ${maxAvg}.`,
                snap(r, undefined, (rr) => (rr === r ? 'found' : 'default'), `Νέο μεγ_μο = ${maxAvg}`),
                'node-body'
              )
            );
            bestRow = r;
            steps.push(
              makeMatrixStep(
                16,
                'true',
                { i: r, μο: avg, μεγ_μο: maxAvg, θεσ: bestRow },
                [],
                `θεσ ← ${bestRow}.`,
                snap(r, undefined, (rr) => (rr === bestRow ? 'found' : 'default'), `Καλύτερη έως τώρα: Γραμμή ${bestRow}`),
                'node-body'
              )
            );
          }
        }
        steps.push(
          makeMatrixStep(
            18,
            'neutral',
            { i: r, μο: avg, μεγ_μο: maxAvg, θεσ: bestRow },
            [],
            r < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενη γραμμή i = ${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ελέγχθηκαν όλες οι γραμμές.`,
            snap(r, undefined, (rr) => (rr === bestRow ? 'found' : 'default'), `Καλύτερη έως τώρα: Γραμμή ${bestRow}`),
            'node-loop-i'
          )
        );
      }
      steps.push(
        makeMatrixStep(
          19,
          'true',
          { θεσ: bestRow, μεγ_μο: maxAvg },
          [`${bestRow} ${maxAvg}`],
          `ΓΡΑΨΕ θεσ, μεγ_μο: Καλύτερη είναι η γραμμή ${bestRow} με Μ.Ο. ${maxAvg}.`,
          snap(Number(bestRow), undefined, (rr) => (rr === bestRow ? 'sorted' : 'discarded'), `Καλύτερη γραμμή: ${bestRow} (Μ.Ο. = ${maxAvg})`),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          20,
          'neutral',
          { θεσ: bestRow, μεγ_μο: maxAvg },
          [`${bestRow} ${maxAvg}`],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εύρεση καλύτερης γραμμής.',
          snap(Number(bestRow), undefined, (rr) => (rr === bestRow ? 'sorted' : 'discarded'), `Καλύτερη γραμμή: ${bestRow} (Μ.Ο. = ${maxAvg})`),
          'node-end'
        )
      );
      return steps;
    },
  },
  {
    id: 'mat-avg-diag',
    title: 'Μ.Ο. κύριας διαγωνίου',
    summary: 'Μέσος όρος των Ν στοιχείων της κύριας διαγωνίου σε ένα βρόχο.',
    inputsSpec: [{ name: 'πολλαπλ', min: 1, max: 4, step: 1 }],
    presets: [
      { label: '× 1', values: { πολλαπλ: 1 } },
      { label: '× 2', values: { πολλαπλ: 2 } },
      { label: '× 3', values: { πολλαπλ: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ ΜΟ_Κύριας_Διαγωνίου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: Α[4, 4], σ, μο',
      '  ΑΚΕΡΑΙΕΣ: i',
      'ΑΡΧΗ',
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    σ ← σ + Α[i, i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  μο ← σ / 4',
      '  ΓΡΑΨΕ μο',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[4, 4]', out: 'ΜΟ[i,i]' },
    buildSteps(values) {
      const m = Math.trunc(values.πολλαπλ ?? 1);
      const mat = [
        [4 * m, 1, 2, 3],
        [5, 8 * m, 4, 2],
        [6, 7, 12 * m, 9],
        [1, 3, 2, 16 * m],
      ];
      let sum = 0;
      const steps: SimStep[] = [];
      const snap = (
        activeRow?: number,
        activeCol?: number,
        statusFn?: (r: number, c: number) => 'default' | 'active' | 'found' | 'sorted' | 'compare' | 'discarded',
        statusText = 'Μέσος όρος κύριας διαγωνίου Α[i, i]',
        stats?: Array<{ label: string; value: string | number }>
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
          stats,
        });

      steps.push(
        makeMatrixStep(
          4,
          'neutral',
          { σ: '?', μο: '?' },
          [],
          'ΑΡΧΗ: Θα αθροίσουμε τα 4 στοιχεία της κύριας διαγωνίου και θα διαιρέσουμε με 4.',
          snap(undefined, undefined, (r, c) => (r === c ? 'default' : 'discarded'), 'Μέσος όρος κύριας διαγωνίου Α[i, i]'),
          'node-start'
        )
      );
      steps.push(
        makeMatrixStep(
          5,
          'neutral',
          { σ: 0, μο: '?' },
          [],
          'σ ← 0: Αρχικοποίηση αθροίσματος διαγωνίου.',
          snap(undefined, undefined, (r, c) => (r === c ? 'default' : 'discarded'), 'σ ← 0', [{ label: 'σ', value: 0 }]),
          'node-prep'
        )
      );
      for (let i = 1; i <= 4; i++) {
        const val = mat[i - 1][i - 1];
        steps.push(
          makeMatrixStep(
            6,
            'true',
            { i, 'Α[i,i]': val, σ: sum },
            [],
            `Βρόχος ΓΙΑ: i = ${i} (από 1 μέχρι 4).`,
            snap(
              i,
              i,
              (r, c) => (r === i && c === i ? 'active' : r === c && r < i ? 'found' : r !== c ? 'discarded' : 'default'),
              `Διαγώνιος i=${i}: Α[${i}, ${i}] = ${val}`,
              [{ label: 'σ', value: sum }]
            ),
            'node-loop-i'
          )
        );
        sum += val;
        steps.push(
          makeMatrixStep(
            7,
            'true',
            { i, 'Α[i,i]': val, σ: sum },
            [],
            `i=${i}: σ ← σ + Α[${i}, ${i}] (${val}) = ${sum}.`,
            snap(
              i,
              i,
              (r, c) => (r === i && c === i ? 'active' : r === c && r < i ? 'found' : r !== c ? 'discarded' : 'default'),
              `Διαγώνιος i=${i}: μερικό σ = ${sum}`,
              [{ label: 'σ', value: sum }]
            ),
            'node-body'
          )
        );
        steps.push(
          makeMatrixStep(
            8,
            'neutral',
            { i, σ: sum },
            [],
            i < 4 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): επόμενος δείκτης i = ${i + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i): ολοκληρώθηκε η άθροιση διαγωνίου.`,
            snap(
              i,
              i,
              (r, c) => (r === c && r <= i ? 'found' : r !== c ? 'discarded' : 'default'),
              `Διαγώνιος: σ = ${sum}`,
              [{ label: 'σ', value: sum }]
            ),
            'node-loop-i'
          )
        );
      }
      const avg = Number((sum / 4).toFixed(2));
      steps.push(
        makeMatrixStep(
          9,
          'true',
          { σ: sum, μο: avg },
          [],
          `μο ← ${sum} / 4 = ${avg}.`,
          snap(undefined, undefined, (r, c) => (r === c ? 'sorted' : 'discarded'), `μο = ${avg}`, [
            { label: 'σ', value: sum },
            { label: 'Μ.Ο.', value: avg },
          ]),
          'node-prep'
        )
      );
      steps.push(
        makeMatrixStep(
          10,
          'true',
          { σ: sum, μο: avg },
          [String(avg)],
          `ΓΡΑΨΕ μο: Μ.Ο. κύριας διαγωνίου = ${avg}.`,
          snap(undefined, undefined, (r, c) => (r === c ? 'sorted' : 'discarded'), `Μ.Ο. κύριας διαγωνίου = ${avg}`, [
            { label: 'σ', value: sum },
            { label: 'Μ.Ο.', value: avg },
          ]),
          'node-out'
        )
      );
      steps.push(
        makeMatrixStep(
          11,
          'neutral',
          { σ: sum, μο: avg },
          [String(avg)],
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε ο υπολογισμός Μ.Ο. διαγωνίου.',
          snap(undefined, undefined, (r, c) => (r === c ? 'sorted' : 'discarded'), `Μ.Ο. κύριας διαγωνίου = ${avg}`, [
            { label: 'σ', value: sum },
            { label: 'Μ.Ο.', value: avg },
          ]),
          'node-end'
        )
      );
      return steps;
    },
  },
];

export const MATRIX_AVG_UNIT: UnitContent = {
  id: 'matrix-avg',
  shortTitle: 'Μέσος όρος γραμμής/στήλης',
  title: 'Μέσος Όρος Γραμμής & Στήλης στη ΓΛΩΣΣΑ',
  subtitle:
    'Υπολογισμός μέσου όρου ανά γραμμή (σ / Ν), ανά στήλη (σ / Μ), συνολικού Μ.Ο. (σ / (Μ*Ν)), υπό συνθήκη με έλεγχο πλ > 0 και εντοπισμός βέλτιστης γραμμής.',
  syntaxTitle: '1. Υπολογισμός Μ.Ο. Γραμμής & Αποθήκευση σε Πίνακα ΜΟΓ[i]',
  syntaxCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ
  σ ← 0
  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν
    σ ← σ + Β[i, j]
  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
  ΜΟΓ[i] ← σ / Ν          ! Η διαίρεση ΑΜΕΣΩΣ μετά το εσωτερικό ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Αφού ολοκληρωθεί το εσωτερικό άθροισμα μίας γραμμής (ή στήλης), υπολογίζουμε τον μέσο όρο διαιρώντας δια Ν (πλήθος στηλών για γραμμή) ή δια Μ (πλήθος γραμμών για στήλη). Οι μεταβλητές μέσου όρου δηλώνονται ΠΑΝΤΑ ΠΡΑΓΜΑΤΙΚΕΣ. Όταν αθροίζουμε υπό συνθήκη, προστατεύουμε τη διαίρεση με ΑΝ πλ > 0 ΤΟΤΕ.',
  secondaryTheory: {
    title: '2. Διαιρέτης στον Μέσο Όρο Δισδιάστατου Πίνακα Α[Μ, Ν]',
    headers: ['Μέσος Όρος', 'Πλήθος Στοιχείων', 'Τύπος στη ΓΛΩΣΣΑ'],
    rows: [
      {
        cells: ['Μ.Ο. γραμμής i', 'Ν (στήλες της γραμμής)', 'ΜΟΓ[i] ← σ / Ν'],
        monoColumns: [2],
      },
      {
        cells: ['Μ.Ο. στήλης j', 'Μ (γραμμές της στήλης)', 'ΜΟΣ[j] ← σ / Μ'],
        monoColumns: [2],
      },
      {
        cells: ['Συνολικός Μ.Ο. πίνακα', 'Μ * Ν (όλα τα κελιά)', 'μο ← σ / (Μ * Ν)'],
        monoColumns: [2],
      },
      {
        cells: ['Μ.Ο. υπό συνθήκη', 'πλ (μετρητής επιτυχόντων)', 'μο ← σ / πλ (μόνο αν πλ > 0)'],
        monoColumns: [2],
      },
    ],
  },
  examples: AVG_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Διαίρεση με το Μ αντί με το Ν (και αντίστροφα)',
      description:
        'Κάθε γραμμή περιέχει Ν στοιχεία (τόσα όσες και οι στήλες), άρα ο Μ.Ο. γραμμής διαιρείται με το Ν. Ο Μ.Ο. στήλης περιέχει Μ στοιχεία, άρα διαιρείται με το Μ.',
      badCode: `! Α[10, 4] (10 μαθητές, 4 μαθήματα)\nΜΟ_μαθητή ← σ / 10 ! Λάθος!`,
      goodCode: `! Κάθε μαθητής (γραμμή) έχει 4 μαθήματα:\nΜΟ_μαθητή ← σ / 4`,
    },
    {
      title: 'Παγίδα 2: Δήλωση του Μ.Ο. ως ΑΚΕΡΑΙΑΣ αντί ΠΡΑΓΜΑΤΙΚΗΣ',
      description:
        'Ο τελεστής / παράγει πραγματικό αποτέλεσμα. Η μεταβλητή ΜΟΓ / μο πρέπει να δηλώνεται ΠΡΑΓΜΑΤΙΚΕΣ.',
      badCode: `ΑΚΕΡΑΙΕΣ: μο\nμο ← σ / 4`,
      goodCode: `ΠΡΑΓΜΑΤΙΚΕΣ: μο\nμο ← σ / 4`,
    },
    {
      title: 'Παγίδα 3: Διαίρεση χωρίς παρενθέσεις στον συνολικό Μ.Ο.',
      description:
        'Το σ / Μ * Ν υπολογίζεται ως (σ / Μ) * Ν! Χρειάζονται παρενθέσεις: σ / (Μ * Ν).',
      badCode: `μο ← σ / Μ * Ν`,
      goodCode: `μο ← σ / (Μ * Ν)`,
    },
    {
      title: 'Παγίδα 4: Διαίρεση σ / πλ χωρίς έλεγχο πλ > 0',
      description:
        'Σε επιλεκτικό μέσο όρο, αν καμία τιμή της γραμμής δεν ικανοποιεί τη συνθήκη, το πλ είναι 0 και η διαίρεση προκαλεί σφάλμα εκτέλεσης.',
      badCode: `μο ← σ / πλ`,
      goodCode: `ΑΝ πλ > 0 ΤΟΤΕ\n  μο ← σ / πλ\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Κανένα στοιχείο'\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 5: Μηδενισμός του πλ έξω από το ΓΙΑ i σε επιλεκτικό Μ.Ο. ανά γραμμή',
      description:
        'Όταν υπολογίζουμε επιλεκτικό μέσο όρο ΚΑΘΕ γραμμής (π.χ. θετικών), τόσο το σ ← 0 όσο ΚΑΙ το πλ ← 0 πρέπει να μπαίνουν μέσα στο ΓΙΑ i, πριν το ΓΙΑ j.',
      badCode: `πλ ← 0\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  σ ← 0\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    ! ... υπολογισμός σ, πλ\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  σ ← 0\n  πλ ← 0\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    ! ... υπολογισμός σ, πλ\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
  ],
};
