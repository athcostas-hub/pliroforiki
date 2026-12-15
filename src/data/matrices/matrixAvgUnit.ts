import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { buildMatrixState, MATRIX_DUMMY_PATH } from './matrixHelpers';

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
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: '?', σ: '?' },
          outputs: [],
          explanation: 'Κάθε γραμμή έχει Ν = 4 στήλες (μαθήματα), άρα ΜΟΓ[i] ← σ / 4.',
          matrixState: buildMatrixState({
            arrayName: 'Β',
            values: mat,
            mode: 'aggregate',
            rowSummaries: [...avgs],
            rowSummaryLabel: 'ΜΟΓ[i]',
            statusText: 'Έτοιμος υπολογισμός μέσου όρου ανά γραμμή',
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        let s = 0;
        for (let c = 1; c <= 4; c++) {
          const val = mat[r - 1][c - 1];
          s += val;
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Β[i,j]': val, σ: s },
            outputs: [],
            explanation: `Γραμμή ${r}, στήλη ${c}: σ ← ${s}.`,
            matrixState: buildMatrixState({
              arrayName: 'Β',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              rowSummaries: [...avgs],
              rowSummaryLabel: 'ΜΟΓ[i]',
              statusFn: (rr, cc) => {
                if (rr < r) return 'sorted';
                if (rr === r && cc === c) return 'active';
                if (rr === r && cc < c) return 'found';
                return 'default';
              },
              statusText: `Μαθητής ${r}: άθροισμα σ = ${s}`,
            }),
          });
        }
        const avg = Number((s / 4).toFixed(2));
        avgs[r - 1] = avg;
        steps.push({
          lineIndex: 10,
          stateKind: 'true',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: r, σ: s, [`ΜΟΓ[${r}]`]: avg },
          outputs: [],
          explanation: `ΜΟΓ[${r}] ← ${s} / 4 = ${avg}.`,
          matrixState: buildMatrixState({
            arrayName: 'Β',
            values: mat,
            activeRow: r,
            mode: 'aggregate',
            rowSummaries: [...avgs],
            rowSummaryLabel: 'ΜΟΓ[i]',
            statusFn: (rr) => (rr <= r ? 'sorted' : 'default'),
            statusText: `ΜΟΓ[${r}] = ${avg}`,
          }),
        });
      }
      steps.push({
        lineIndex: 12,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { ΜΟ1: avgs[0], ΜΟ2: avgs[1], ΜΟ3: avgs[2] },
        outputs: [avgs.join(' ')],
        explanation: `ΓΡΑΨΕ ΜΟΓ: Οι μέσοι όροι των 3 γραμμών είναι ${avgs.join(', ')}.`,
        matrixState: buildMatrixState({
          arrayName: 'Β',
          values: mat,
          mode: 'aggregate',
          rowSummaries: [...avgs],
          rowSummaryLabel: 'ΜΟΓ[i]',
          statusFn: () => 'sorted',
          statusText: `Μέσοι όροι γραμμών: [${avgs.join(', ')}]`,
        }),
      });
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
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { j: '?', i: '?', σ: '?' },
          outputs: [],
          explanation: 'Σάρωση ανά στήλη (j = 1..4) και διαίρεση με το πλήθος των γραμμών Μ = 3.',
          matrixState: buildMatrixState({
            arrayName: 'Β',
            values: mat,
            mode: 'aggregate',
            colSummaries: [...avgs],
            colSummaryLabel: 'ΜΟΣ[j]',
            statusText: 'Έτοιμος Μ.Ο. ανά στήλη',
          }),
        },
      ];
      for (let c = 1; c <= 4; c++) {
        let s = 0;
        for (let r = 1; r <= 3; r++) {
          const val = mat[r - 1][c - 1];
          s += val;
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { j: c, i: r, 'Β[i,j]': val, σ: s },
            outputs: [],
            explanation: `Στήλη ${c}, γραμμή ${r}: σ ← ${s}.`,
            matrixState: buildMatrixState({
              arrayName: 'Β',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              colSummaries: [...avgs],
              colSummaryLabel: 'ΜΟΣ[j]',
              statusFn: (rr, cc) => {
                if (cc < c) return 'sorted';
                if (cc === c && rr === r) return 'active';
                if (cc === c && rr < r) return 'found';
                return 'default';
              },
              statusText: `Μάθημα ${c}: άθροισμα σ = ${s}`,
            }),
          });
        }
        const avg = Number((s / 3).toFixed(2));
        avgs[c - 1] = avg;
        steps.push({
          lineIndex: 10,
          stateKind: 'true',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { j: c, σ: s, [`ΜΟΣ[${c}]`]: avg },
          outputs: [],
          explanation: `ΜΟΣ[${c}] ← ${s} / 3 = ${avg}.`,
          matrixState: buildMatrixState({
            arrayName: 'Β',
            values: mat,
            activeCol: c,
            mode: 'aggregate',
            colSummaries: [...avgs],
            colSummaryLabel: 'ΜΟΣ[j]',
            statusFn: (_rr, cc) => (cc <= c ? 'sorted' : 'default'),
            statusText: `ΜΟΣ[${c}] = ${avg}`,
          }),
        });
      }
      steps.push({
        lineIndex: 12,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { ΜΟΣ: avgs.join(', ') },
        outputs: [avgs.join(' ')],
        explanation: `Μέσοι όροι στηλών: ${avgs.join(', ')}.`,
        matrixState: buildMatrixState({
          arrayName: 'Β',
          values: mat,
          mode: 'aggregate',
          colSummaries: [...avgs],
          colSummaryLabel: 'ΜΟΣ[j]',
          statusFn: () => 'sorted',
          statusText: `Τέλος: ΜΟΣ = [${avgs.join(', ')}]`,
        }),
      });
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
      const steps: SimStep[] = [
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { σ: 0, μο: '?' },
          outputs: [],
          explanation: 'σ ← 0: Συγκεντρώνουμε όλα τα 3 × 3 = 9 στοιχεία και διαιρούμε στο τέλος.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            statusText: 'Υπολογισμός γενικού Μ.Ο. για 9 κελιά',
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          sum += val;
          visited.add(`${r}-${c}`);
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, j: c, 'Α[i,j]': val, σ: sum },
            outputs: [],
            explanation: `σ ← ${sum} (Α[${r}, ${c}] = ${val}).`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              statusFn: (rr, cc) =>
                rr === r && cc === c ? 'active' : visited.has(`${rr}-${cc}`) ? 'found' : 'default',
              statusText: `Μερικό άθροισμα σ = ${sum}`,
              stats: [{ label: 'σ', value: sum }],
            }),
          });
        }
      }
      const avg = Number((sum / 9).toFixed(2));
      steps.push({
        lineIndex: 12,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { σ: sum, μο: avg },
        outputs: [String(avg)],
        explanation: `μο ← ${sum} / 9 = ${avg}. ΓΡΑΨΕ μο.`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          mode: 'aggregate',
          statusFn: () => 'sorted',
          statusText: `Συνολικός Μ.Ο. = ${avg}`,
          stats: [
            { label: 'σ', value: sum },
            { label: 'Μ.Ο.', value: avg },
          ],
        }),
      });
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
      const steps: SimStep[] = [
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { βάση: limit },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ βάση = ${limit}. Έλεγχος πλ > 0 πριν τη διαίρεση σ / πλ σε κάθε γραμμή.`,
          matrixState: buildMatrixState({
            arrayName: 'Β',
            values: mat,
            mode: 'aggregate',
            rowSummaries: [...summaries],
            rowSummaryLabel: 'Μ.Ο. (>=)',
            statusText: `Μέσος όρος τιμών >= ${limit} ανά γραμμή`,
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        let s = 0;
        let cnt = 0;
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          const ok = val >= limit;
          if (ok) {
            s += val;
            cnt++;
          }
          steps.push({
            lineIndex: ok ? 11 : 10,
            stateKind: ok ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { βάση: limit, i: r, j: c, 'Β[i,j]': val, σ: s, πλ: cnt },
            outputs: [...outs],
            explanation: ok
              ? `Β[${r}, ${c}]=${val} >= ${limit} → σ=${s}, πλ=${cnt}.`
              : `Β[${r}, ${c}]=${val} < ${limit} → αγνοείται.`,
            matrixState: buildMatrixState({
              arrayName: 'Β',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              rowSummaries: [...summaries],
              rowSummaryLabel: 'Μ.Ο. (>=)',
              statusFn: (rr, cc) =>
                rr === r && cc === c ? (ok ? 'found' : 'discarded') : rr < r ? 'sorted' : 'default',
              statusText: `Γραμμή ${r}: σ=${s}, πλ=${cnt}`,
            }),
          });
        }
        if (cnt > 0) {
          const avg = Number((s / cnt).toFixed(2));
          summaries[r - 1] = avg;
          outs.push(`${r} ${avg}`);
          steps.push({
            lineIndex: 16,
            stateKind: 'true',
            activeNodeId: 'node-out',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, πλ: cnt, μο: avg },
            outputs: [...outs],
            explanation: `πλ=${cnt} > 0 → μο = ${s} / ${cnt} = ${avg}.`,
            matrixState: buildMatrixState({
              arrayName: 'Β',
              values: mat,
              activeRow: r,
              mode: 'aggregate',
              rowSummaries: [...summaries],
              rowSummaryLabel: 'Μ.Ο. (>=)',
              statusFn: (rr) => (rr <= r ? 'sorted' : 'default'),
              statusText: `Γραμμή ${r}: Ασφαλής Μ.Ο. = ${avg}`,
            }),
          });
        } else {
          summaries[r - 1] = '—';
          outs.push(`${r} Κανένας`);
          steps.push({
            lineIndex: 19,
            stateKind: 'false',
            activeNodeId: 'node-out',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { i: r, πλ: 0 },
            outputs: [...outs],
            explanation: `πλ = 0 → Αποφυγή διαίρεσης με μηδέν! Εμφανίζεται 'Κανένας'.`,
            matrixState: buildMatrixState({
              arrayName: 'Β',
              values: mat,
              activeRow: r,
              mode: 'aggregate',
              rowSummaries: [...summaries],
              rowSummaryLabel: 'Μ.Ο. (>=)',
              statusFn: (rr) => (rr === r ? 'compare' : rr < r ? 'sorted' : 'default'),
              statusText: `Γραμμή ${r}: πλ = 0 — Δεν γίνεται διαίρεση!`,
            }),
          });
        }
      }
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
      const steps: SimStep[] = [
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { βάση: limit, πλ: 0 },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ βάση = ${limit}, πλ ← 0.`,
          matrixState: buildMatrixState({
            arrayName: 'Β',
            values: mat,
            mode: 'aggregate',
            rowSummaries: [...avgs],
            rowSummaryLabel: 'Μ.Ο.',
            statusText: `Καταμέτρηση γραμμών με Μ.Ο. >= ${limit}`,
            stats: [{ label: 'Επιτυχόντες πλ', value: 0 }],
          }),
        },
      ];
      for (let r = 1; r <= 4; r++) {
        const s = mat[r - 1].reduce((a, b) => a + b, 0);
        const avg = Number((s / 3).toFixed(2));
        avgs[r - 1] = avg;
        const ok = avg >= limit;
        if (ok) passCount++;
        steps.push({
          lineIndex: ok ? 14 : 13,
          stateKind: ok ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: r, σ: s, μο: avg, πλ: passCount },
          outputs: [],
          explanation: ok
            ? `Μαθητής ${r}: Μ.Ο. = ${avg} >= ${limit} → ΑΛΗΘΗΣ! πλ ← ${passCount}.`
            : `Μαθητής ${r}: Μ.Ο. = ${avg} < ${limit} → ΨΕΥΔΗΣ.`,
          matrixState: buildMatrixState({
            arrayName: 'Β',
            values: mat,
            activeRow: r,
            mode: 'aggregate',
            rowSummaries: [...avgs],
            rowSummaryLabel: 'Μ.Ο.',
            statusFn: (rr) => (rr === r ? (ok ? 'found' : 'discarded') : rr < r ? 'sorted' : 'default'),
            statusText: `Μαθητής ${r}: Μ.Ο.=${avg} ${ok ? '>=' : '<'} ${limit}`,
            stats: [{ label: 'Επιτυχόντες πλ', value: passCount }],
          }),
        });
      }
      steps.push({
        lineIndex: 17,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { πλ: passCount },
        outputs: [String(passCount)],
        explanation: `ΓΡΑΨΕ πλ: ${passCount} γραμμές έχουν Μ.Ο. >= ${limit}.`,
        matrixState: buildMatrixState({
          arrayName: 'Β',
          values: mat,
          mode: 'aggregate',
          rowSummaries: [...avgs],
          rowSummaryLabel: 'Μ.Ο.',
          statusFn: (r) => (Number(avgs[r - 1]) >= limit ? 'sorted' : 'discarded'),
          statusText: `Επιτυχόντες: ${passCount} / 4`,
          stats: [{ label: 'Επιτυχόντες πλ', value: passCount }],
        }),
      });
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
      const total = mat.flat().reduce((a, b) => a + b, 0);
      const avg = Number((total / 9).toFixed(2));
      let cnt = 0;
      const above = new Set<string>();
      const steps: SimStep[] = [
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { σ: total, μο: avg, πλ: 0 },
          outputs: [],
          explanation: `1ο Πέρασμα: Γενικό άθροισμα σ = ${total}, άρα μο = ${total} / 9 = ${avg}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            mode: 'aggregate',
            statusText: `1ο Πέρασμα έτοιμο: Γενικός Μ.Ο. = ${avg}`,
            stats: [{ label: 'Μ.Ο.', value: avg }],
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 3; c++) {
          const val = mat[r - 1][c - 1];
          const ok = val > avg;
          if (ok) {
            cnt++;
            above.add(`${r}-${c}`);
          }
          steps.push({
            lineIndex: ok ? 16 : 15,
            stateKind: ok ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: MATRIX_DUMMY_PATH,
            vars: { μο: avg, i: r, j: c, 'Α[i,j]': val, πλ: cnt },
            outputs: [],
            explanation: ok
              ? `Α[${r}, ${c}] = ${val} > ${avg} → ΑΛΗΘΗΣ! πλ ← ${cnt}.`
              : `Α[${r}, ${c}] = ${val} <= ${avg} → ΨΕΥΔΗΣ.`,
            matrixState: buildMatrixState({
              arrayName: 'Α',
              values: mat,
              activeRow: r,
              activeCol: c,
              mode: 'aggregate',
              statusFn: (rr, cc) => {
                if (rr === r && cc === c) return ok ? 'found' : 'discarded';
                if (above.has(`${rr}-${cc}`)) return 'sorted';
                if (rr < r || (rr === r && cc < c)) return 'discarded';
                return 'default';
              },
              statusText: `Α[${r},${c}]=${val} vs Μ.Ο.=${avg} (πλ=${cnt})`,
              stats: [
                { label: 'Μ.Ο.', value: avg },
                { label: 'πλ > Μ.Ο.', value: cnt },
              ],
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
        vars: { μο: avg, πλ: cnt },
        outputs: [`${avg} ${cnt}`],
        explanation: `ΓΡΑΨΕ μο, πλ: Βρέθηκαν ${cnt} στοιχεία πάνω από τον μέσο όρο ${avg}.`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          mode: 'aggregate',
          statusFn: (r, c) => (above.has(`${r}-${c}`) ? 'sorted' : 'discarded'),
          statusText: `${cnt} στοιχεία > ${avg}`,
          stats: [
            { label: 'Μ.Ο.', value: avg },
            { label: 'πλ > Μ.Ο.', value: cnt },
          ],
        }),
      });
      return steps;
    },
  },
  {
    id: 'mat-avg-best-row',
    title: 'Καλύτερη γραμμή βάσει Μ.Ο.',
    summary: 'Εντοπισμός της γραμμής με τον υψηλότερο μέσο όρο (max_μο, θέσ_γρ).',
    inputsSpec: [{ name: 'ενίσχυση', min: 0, max: 6, step: 2 }],
    presets: [
      { label: 'κανονικά (3η καλύτερη)', values: { ενίσχυση: 0 } },
      { label: '2η +4 (2η καλύτερη)', values: { ενίσχυση: 4 } },
      { label: '2η +6 (2η καλύτερη)', values: { ενίσχυση: 6 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Καλύτερη_Γραμμή',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: Β[3, 4], σ, μο, max_μο',
      '  ΑΚΕΡΑΙΕΣ: i, j, θεσ',
      'ΑΡΧΗ',
      '  max_μο ← -1',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    σ ← 0',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '      σ ← σ + Β[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    μο ← σ / 4',
      '    ΑΝ μο > max_μο ΤΟΤΕ',
      '      max_μο ← μο',
      '      θεσ ← i',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ θεσ, max_μο',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Β[3, 4]', out: 'θεσ, max_μο' },
    buildSteps(values) {
      const boost = Math.trunc(values.ενίσχυση ?? 0);
      const mat = [
        [14, 15, 13, 14],
        [13 + boost, 14 + boost, 15 + boost, 14 + boost],
        [17, 16, 18, 17],
      ];
      const avgs: Array<string | number> = ['?', '?', '?'];
      let maxAvg = -1;
      let bestRow = 1;
      const steps: SimStep[] = [
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { max_μο: -1, θεσ: '?' },
          outputs: [],
          explanation: 'Αρχικοποίηση max_μο ← -1 (μικρότερο από κάθε δυνατό βαθμό).',
          matrixState: buildMatrixState({
            arrayName: 'Β',
            values: mat,
            mode: 'aggregate',
            rowSummaries: [...avgs],
            rowSummaryLabel: 'Μ.Ο.',
            statusText: 'Εύρεση γραμμής με τον μέγιστο Μ.Ο.',
          }),
        },
      ];
      for (let r = 1; r <= 3; r++) {
        const s = mat[r - 1].reduce((a, b) => a + b, 0);
        const avg = Number((s / 4).toFixed(2));
        avgs[r - 1] = avg;
        const beat = avg > maxAvg;
        if (beat) {
          maxAvg = avg;
          bestRow = r;
        }
        steps.push({
          lineIndex: beat ? 13 : 12,
          stateKind: beat ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: r, μο: avg, max_μο: maxAvg, θεσ: bestRow },
          outputs: [],
          explanation: beat
            ? `Γραμμή ${r}: Μ.Ο.=${avg} > προηγούμενου max → Νέο ρεκόρ! θεσ ← ${bestRow}.`
            : `Γραμμή ${r}: Μ.Ο.=${avg} <= ${maxAvg} → Το max_μο παραμένει.`,
          matrixState: buildMatrixState({
            arrayName: 'Β',
            values: mat,
            activeRow: r,
            mode: 'aggregate',
            rowSummaries: [...avgs],
            rowSummaryLabel: 'Μ.Ο.',
            statusFn: (rr) => (rr === bestRow ? 'found' : rr === r ? 'compare' : 'default'),
            statusText: `Γραμμή ${r} (Μ.Ο.=${avg}) · Καλύτερη έως τώρα: Γραμμή ${bestRow}`,
            stats: [
              { label: 'θεσ', value: bestRow },
              { label: 'max_μο', value: maxAvg },
            ],
          }),
        });
      }
      steps.push({
        lineIndex: 17,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { θεσ: bestRow, max_μο: maxAvg },
        outputs: [`${bestRow} ${maxAvg}`],
        explanation: `ΓΡΑΨΕ θεσ, max_μο: Καλύτερη είναι η γραμμή ${bestRow} με Μ.Ο. ${maxAvg}.`,
        matrixState: buildMatrixState({
          arrayName: 'Β',
          values: mat,
          activeRow: bestRow,
          mode: 'aggregate',
          rowSummaries: [...avgs],
          rowSummaryLabel: 'Μ.Ο.',
          statusFn: (rr) => (rr === bestRow ? 'sorted' : 'discarded'),
          statusText: `Καλύτερη γραμμή: ${bestRow} (Μ.Ο. = ${maxAvg})`,
        }),
      });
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
      const steps: SimStep[] = [
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { σ: 0, μο: '?' },
          outputs: [],
          explanation: 'σ ← 0. Αθροίζουμε τα 4 στοιχεία της κύριας διαγωνίου και διαιρούμε με 4.',
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            highlightPattern: 'main-diag',
            mode: 'aggregate',
            statusFn: (r, c) => (r === c ? 'default' : 'discarded'),
            statusText: 'Μέσος όρος κύριας διαγωνίου Α[i, i]',
          }),
        },
      ];
      for (let i = 1; i <= 4; i++) {
        const val = mat[i - 1][i - 1];
        sum += val;
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: '',
          path: MATRIX_DUMMY_PATH,
          vars: { i: i, 'Α[i,i]': val, σ: sum },
          outputs: [],
          explanation: `i=${i}: σ ← σ + Α[${i}, ${i}] (${val}) = ${sum}.`,
          matrixState: buildMatrixState({
            arrayName: 'Α',
            values: mat,
            activeRow: i,
            activeCol: i,
            highlightPattern: 'main-diag',
            mode: 'aggregate',
            statusFn: (r, c) =>
              r === i && c === i ? 'active' : r === c && r < i ? 'found' : r !== c ? 'discarded' : 'default',
            statusText: `Διαγώνιος i=${i}: μερικό σ = ${sum}`,
            stats: [{ label: 'σ', value: sum }],
          }),
        });
      }
      const avg = Number((sum / 4).toFixed(2));
      steps.push({
        lineIndex: 10,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: MATRIX_DUMMY_PATH,
        vars: { σ: sum, μο: avg },
        outputs: [String(avg)],
        explanation: `μο ← ${sum} / 4 = ${avg}.`,
        matrixState: buildMatrixState({
          arrayName: 'Α',
          values: mat,
          highlightPattern: 'main-diag',
          mode: 'aggregate',
          statusFn: (r, c) => (r === c ? 'sorted' : 'discarded'),
          statusText: `Μ.Ο. κύριας διαγωνίου = ${avg}`,
          stats: [
            { label: 'σ', value: sum },
            { label: 'Μ.Ο.', value: avg },
          ],
        }),
      });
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
      badCode: `πλ ← 0\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  σ ← 0\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν ...`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  σ ← 0\n  πλ ← 0\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν ...`,
    },
  ],
};
