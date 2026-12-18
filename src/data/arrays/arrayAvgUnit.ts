import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import {
  LOOP_BODY_PATH,
  LOOP_COND_BACK_PATH,
  LOOP_COND_ENTRY_PATH,
  LOOP_END_PATH,
  LOOP_EXIT_PATH,
  LOOP_INPUT_PATH,
  LOOP_PREP_PATH,
  LOOP_START_PATH,
  LOOP_START_TO_PREP_PATH,
  LOOP_STEP_PATH,
  makeTraversalState,
} from './arrayHelpers';

function fmtAvg(val: number): string {
  return String(Number(val.toFixed(2)));
}

const AVG_EXAMPLES: CodeExample[] = [
  {
    id: 'avg-total',
    title: 'Κλασικός μέσος όρος Α[ν]',
    summary: 'Άθροιση όλων των στοιχείων και διαίρεση μ ← σ / ν μετά το τέλος του βρόχου.',
    inputsSpec: [{ name: 'ν', min: 3, max: 5, step: 1 }],
    presets: [
      { label: 'ν = 5', values: { ν: 5 } },
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 3', values: { ν: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μέσος_Όρος_Απλός',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], ν, σ, i',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: μ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
      '    σ ← σ + Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  μ ← σ / ν',
      '  ΓΡΑΨΕ μ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'σ ← 0, i ← 1',
      cond1: 'i <= ν',
      bodyBox: 'σ ← σ + Α[i]',
      stepBox: 'i ← i + 1',
      out: 'μ ← σ/ν, ΓΡΑΨΕ μ',
    },
    buildSteps(values) {
      const n = Math.max(3, Math.min(5, Math.trunc(values.ν ?? 5)));
      const fullArr = [12, 16, 14, 18, 10];
      const arr = fullArr.slice(0, n);
      const visArr: Array<number | string> = fullArr.map((val, idx) => (idx < n ? val : '—'));
      let sum = 0;
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { ν: '?', σ: '?', μ: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: visArr, statusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `ν = ${n}`,
          path: LOOP_INPUT_PATH,
          vars: { ν: n, σ: '?', μ: '?', i: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν = ${n}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: visArr, statusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'σ ← 0, i ← 1',
          path: LOOP_PREP_PATH,
          vars: { ν: n, σ: 0, μ: '?', i: 1 },
          outputs: [],
          explanation: 'Μηδενισμός αθροιστή σ ← 0.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: visArr, statusFn: (idx) => (idx > n ? 'discarded' : idx === 1 ? 'active' : 'default'), pointers: [{ label: 'i', index: 1, tone: 'sky' }] }),
        },
      ];

      for (let i = 1; i <= n; i++) {
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= ${n}`,
          path: i === 1 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { ν: n, σ: sum, μ: '?', i: i },
          outputs: [],
          explanation: `Έλεγχος ${i} <= ${n} → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: visArr,
            statusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'active' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        sum += arr[i - 1];
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `σ ← ${sum}`,
          path: LOOP_BODY_PATH,
          vars: { ν: n, σ: sum, μ: '?', i: i },
          outputs: [],
          explanation: `σ ← σ + Α[${i}] (${arr[i - 1]}) = ${sum}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: visArr,
            statusFn: (idx) => (idx > n ? 'discarded' : idx <= i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'emerald' }],
          }),
        });
        steps.push({
          lineIndex: 9,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: LOOP_STEP_PATH,
          vars: { ν: n, σ: sum, μ: '?', i: i + 1 },
          outputs: [],
          explanation: `Αύξηση i σε ${i + 1}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: visArr, statusFn: (idx) => (idx > n ? 'discarded' : idx <= i ? 'sorted' : 'default') }),
        });
      }

      const avg = fmtAvg(sum / n);
      steps.push(
        {
          lineIndex: 7,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: `i = ${n + 1} <= ${n}: ΨΕΥΔΗΣ`,
          path: LOOP_COND_BACK_PATH,
          vars: { ν: n, σ: sum, μ: '?', i: n + 1 },
          outputs: [],
          explanation: 'Τέλος άθροισης. Τώρα γίνεται η διαίρεση.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: visArr, statusFn: (idx) => (idx > n ? 'discarded' : 'sorted') }),
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `μ = ${avg}`,
          path: LOOP_EXIT_PATH,
          vars: { ν: n, σ: sum, μ: avg },
          outputs: [avg],
          explanation: `μ ← ${sum} / ${n} = ${avg}. ΓΡΑΨΕ ${avg}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: visArr, statusFn: (idx) => (idx > n ? 'discarded' : 'found'), statusText: `Μ.Ο. = ${avg}` }),
        },
        {
          lineIndex: 12,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { σ: sum, μ: avg },
          outputs: [avg],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: visArr, statusFn: (idx) => (idx > n ? 'discarded' : 'found') }),
        }
      );
      return steps;
    },
  },
  {
    id: 'avg-filtered-safe',
    title: 'Μ.Ο. υπό συνθήκη (πλ > 0)',
    summary: 'Μέσος όρος βαθμών >= βάση με υποχρεωτικό έλεγχο πλ > 0 πριν τη διαίρεση!',
    inputsSpec: [{ name: 'βάση', min: 10, max: 20, step: 2 }],
    presets: [
      { label: 'βάση = 10', values: { βάση: 10 } },
      { label: 'βάση = 16', values: { βάση: 16 } },
      { label: 'βάση = 20 (κανένας)', values: { βάση: 20 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μέσος_Όρος_Επιτυχόντων',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Β[5], βάση, σ, πλ, i',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: μ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ βάση',
      '  σ ← 0',
      '  πλ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Β[i] >= βάση ΤΟΤΕ',
      '      σ ← σ + Β[i]',
      '      πλ ← πλ + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ πλ > 0 ΤΟΤΕ',
      '    μ ← σ / πλ',
      '    ΓΡΑΨΕ μ',
      '  ΑΛΛΙΩΣ',
      '    ΓΡΑΨΕ \'Κανένας\'',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-if-post-if-loop',
      input: 'ΔΙΑΒΑΣΕ βάση',
      prepBox: 'σ ← 0, πλ ← 0, i ← 1',
      cond1: 'i <= 5',
      cond2: 'Β[i] >= βάση',
      trueBox: 'σ ← σ + Β[i], πλ ← πλ + 1',
      stepBox: 'i ← i + 1',
      postCond: 'πλ > 0',
      postTrueBox: 'μ ← σ / πλ, ΓΡΑΨΕ μ',
      postFalseBox: "ΓΡΑΨΕ 'Κανένας'",
      out: '',
    },
    buildSteps(values) {
      const base = Math.trunc(values.βάση ?? 10);
      const arr = [8, 14, 18, 9, 16];
      let sum = 0;
      let cnt = 0;
      const picked = new Set<number>();

      const ENTRY: [number, number][] = [[185, 108], [185, 176]];
      const BACK: [number, number][] = [
        [185, 352],
        [185, 388],
        [42, 388],
        [42, 136],
        [185, 136],
        [185, 176],
      ];

      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: [[185, 20]],
          vars: { βάση: '?', σ: '?', πλ: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Β', values: arr }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `βάση = ${base}`,
          path: [[185, 20], [185, 64]],
          vars: { βάση: base, σ: '?', πλ: '?', i: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ βάση = ${base}.`,
          arrayState: makeTraversalState({ arrayName: 'Β', values: arr }),
        },
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'σ ← 0, πλ ← 0, i ← 1',
          path: [[185, 64], [185, 108]],
          vars: { βάση: base, σ: 0, πλ: 0, i: 1 },
          outputs: [],
          explanation: 'Μηδενισμός αθροιστή σ και μετρητή πλ.',
          arrayState: makeTraversalState({ arrayName: 'Β', values: arr, activeIndex: 1 }),
        },
      ];

      for (let i = 1; i <= 5; i++) {
        const ok = arr[i - 1] >= base;
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= 5`,
          path: i === 1 ? ENTRY : BACK,
          vars: { βάση: base, σ: sum, πλ: cnt, i: i, 'Β[i]': arr[i - 1] },
          outputs: [],
          explanation: `Έλεγχος ${i} <= 5 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Β',
            values: arr,
            statusFn: (idx) => (idx === i ? 'compare' : picked.has(idx) ? 'found' : idx < i ? 'discarded' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        steps.push({
          lineIndex: 9,
          stateKind: ok ? 'true' : 'false',
          activeNodeId: 'node-cond2',
          condLabel: `Β[${i}]=${arr[i - 1]} >= ${base}: ${ok ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          path: [[185, 176], [185, 260]],
          vars: { βάση: base, σ: sum, πλ: cnt, i: i, 'Β[i]': arr[i - 1] },
          outputs: [],
          explanation: ok
            ? `ΑΝ Β[${i}] >= βάση: ${arr[i - 1]} >= ${base} → ΑΛΗΘΗΣ.`
            : `ΑΝ Β[${i}] >= βάση: ${arr[i - 1]} < ${base} → ΨΕΥΔΗΣ (παράλειψη).`,
          arrayState: makeTraversalState({
            arrayName: 'Β',
            values: arr,
            statusFn: (idx) => (idx === i ? (ok ? 'found' : 'discarded') : picked.has(idx) ? 'found' : idx < i ? 'discarded' : 'default'),
            pointers: [{ label: 'i', index: i, tone: ok ? 'emerald' : 'rose' }],
          }),
        });
        if (ok) {
          sum += arr[i - 1];
          cnt += 1;
          picked.add(i);
          steps.push({
            lineIndex: 10,
            stateKind: 'true',
            activeNodeId: 'node-true',
            condLabel: `σ ← ${sum}, πλ ← ${cnt}`,
            path: [[185, 260], [340, 260]],
            vars: { βάση: base, σ: sum, πλ: cnt, i: i },
            outputs: [],
            explanation: `Ενημέρωση: σ ← ${sum}, πλ ← ${cnt}.`,
            arrayState: makeTraversalState({
              arrayName: 'Β',
              values: arr,
              statusFn: (idx) => (picked.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default'),
              pointers: [{ label: 'i', index: i, tone: 'emerald' }],
            }),
          });
        }
        steps.push({
          lineIndex: 13,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: ok
            ? [[340, 260], [340, 318], [185, 318], [185, 352]]
            : [[185, 260], [185, 352]],
          vars: { βάση: base, σ: sum, πλ: cnt, i: i + 1 },
          outputs: [],
          explanation: `i ← ${i + 1}.`,
          arrayState: makeTraversalState({
            arrayName: 'Β',
            values: arr,
            statusFn: (idx) => (picked.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default'),
          }),
        });
      }

      const resultText = cnt > 0 ? fmtAvg(sum / cnt) : 'Κανένας';
      steps.push(
        {
          lineIndex: 8,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'i = 6 <= 5: ΨΕΥΔΗΣ',
          path: BACK,
          vars: { βάση: base, σ: sum, πλ: cnt, i: 6 },
          outputs: [],
          explanation: 'Τέλος επανάληψης.',
          arrayState: makeTraversalState({ arrayName: 'Β', values: arr, statusFn: (idx) => (picked.has(idx) ? 'found' : 'discarded') }),
        },
        {
          lineIndex: 14,
          stateKind: cnt > 0 ? 'true' : 'false',
          activeNodeId: 'node-post-cond',
          condLabel: `πλ = ${cnt} > 0: ${cnt > 0 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          path: [[185, 176], [432, 176], [432, 410], [185, 410], [185, 454]],
          vars: { βάση: base, σ: sum, πλ: cnt },
          outputs: [],
          explanation:
            cnt > 0
              ? `ΑΝ πλ > 0: ${cnt} > 0 → ΑΛΗΘΗΣ. Ασφαλής διαίρεση σ / πλ.`
              : 'ΑΝ πλ > 0: 0 > 0 → ΨΕΥΔΗΣ. Αποτρέπεται διαίρεση με το μηδέν!',
          arrayState: makeTraversalState({ arrayName: 'Β', values: arr, statusFn: (idx) => (picked.has(idx) ? 'found' : 'discarded') }),
        },
        ...(cnt > 0
          ? [
              {
                lineIndex: 15,
                stateKind: 'true' as const,
                activeNodeId: 'node-post-true',
                condLabel: `μ ← ${resultText}`,
                path: [[185, 454], [316, 454], [316, 518]] as [number, number][],
                vars: { σ: sum, πλ: cnt, μ: resultText },
                outputs: [],
                explanation: `μ ← σ / πλ: ${sum} / ${cnt} = ${resultText}.`,
                arrayState: makeTraversalState({ arrayName: 'Β', values: arr, statusFn: (idx) => (picked.has(idx) ? 'found' : 'discarded') }),
              },
              {
                lineIndex: 16,
                stateKind: 'true' as const,
                activeNodeId: 'node-post-true',
                condLabel: `ΓΡΑΨΕ μ (${resultText})`,
                path: [[185, 454], [316, 454], [316, 518]] as [number, number][],
                vars: { σ: sum, πλ: cnt, μ: resultText },
                outputs: [resultText],
                explanation: `ΓΡΑΨΕ μ: Εμφανίζεται ο μέσος όρος ${resultText}.`,
                arrayState: makeTraversalState({ arrayName: 'Β', values: arr, statusFn: (idx) => (picked.has(idx) ? 'found' : 'discarded') }),
              },
            ]
          : [
              {
                lineIndex: 18,
                stateKind: 'false' as const,
                activeNodeId: 'node-post-false',
                condLabel: "ΓΡΑΨΕ 'Κανένας'",
                path: [[185, 454], [96, 454], [96, 518]] as [number, number][],
                vars: { σ: sum, πλ: cnt, μ: '-' },
                outputs: [resultText],
                explanation: 'ΑΛΛΙΩΣ: Εμφανίζεται «Κανένας».',
                arrayState: makeTraversalState({ arrayName: 'Β', values: arr, statusFn: (idx) => (picked.has(idx) ? 'found' : 'discarded') }),
              },
            ]),
        {
          lineIndex: 20,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path:
            cnt > 0
              ? [[316, 518], [316, 556], [185, 556], [185, 586]]
              : [[96, 518], [96, 556], [185, 556], [185, 586]],
          vars: cnt > 0 ? { σ: sum, πλ: cnt, μ: resultText } : { σ: sum, πλ: cnt },
          outputs: [resultText],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Β', values: arr, statusFn: (idx) => (picked.has(idx) ? 'found' : 'discarded') }),
        }
      );
      return steps;
    },
  },
  {
    id: 'avg-even-values',
    title: 'Μ.Ο. άρτιων στοιχείων',
    summary: 'Μέσος όρος μόνο των άρτιων αριθμών (Α[i] MOD 2 = 0) στον πίνακα.',
    inputsSpec: [{ name: 'Α1', min: 3, max: 14, step: 1 }],
    presets: [
      { label: 'Α1 = 8 (άρτιος)', values: { Α1: 8 } },
      { label: 'Α1 = 5 (περιττός)', values: { Α1: 5 } },
      { label: 'Α1 = 12 (άρτιος)', values: { Α1: 12 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μέσος_Άρτιων',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], σ, πλ, i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [8, 7, 10, 3, 6]',
      '  σ ← 0',
      '  πλ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] MOD 2 = 0 ΤΟΤΕ',
      '      σ ← σ + Α[i]',
      '      πλ ← πλ + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ πλ > 0 ΤΟΤΕ',
      '    ΓΡΑΨΕ σ / πλ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (values) => [
      'ΠΡΟΓΡΑΜΜΑ Μέσος_Άρτιων',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], σ, πλ, i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [${Math.trunc(values.Α1 ?? 8)}, 7, 10, 3, 6]`,
      '  σ ← 0',
      '  πλ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] MOD 2 = 0 ΤΟΤΕ',
      '      σ ← σ + Α[i]',
      '      πλ ← πλ + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ πλ > 0 ΤΟΤΕ',
      '    ΓΡΑΨΕ σ / πλ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-if-post-if-loop',
      prepBox: 'σ ← 0, πλ ← 0, i ← 1',
      cond1: 'i <= 5',
      cond2: 'Α[i] MOD 2 = 0',
      trueBox: 'σ ← σ + Α[i], πλ ← πλ + 1',
      stepBox: 'i ← i + 1',
      postCond: 'πλ > 0',
      postTrueBox: 'ΓΡΑΨΕ σ / πλ',
      out: '',
    },
    buildSteps(values) {
      const a1 = Math.trunc(values.Α1 ?? 8);
      const arr = [a1, 7, 10, 3, 6];
      let sum = 0;
      let cnt = 0;
      const evenSet = new Set<number>();

      const ENTRY: [number, number][] = [[185, 64], [185, 132]];
      const BACK: [number, number][] = [
        [185, 308],
        [185, 344],
        [42, 344],
        [42, 92],
        [185, 92],
        [185, 132],
      ];

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: [[185, 20]],
          vars: { 'Α[1]': a1, σ: '?', πλ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr }),
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'σ ← 0, πλ ← 0, i ← 1',
          path: [[185, 20], [185, 64]],
          vars: { σ: 0, πλ: 0, i: 1 },
          outputs: [],
          explanation: 'Μηδενισμός σ και πλ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, activeIndex: 1 }),
        },
      ];

      for (let i = 1; i <= 5; i++) {
        const ok = arr[i - 1] % 2 === 0;
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= 5`,
          path: i === 1 ? ENTRY : BACK,
          vars: { σ: sum, πλ: cnt, i: i, 'Α[i]': arr[i - 1] },
          outputs: [],
          explanation: `Έλεγχος ${i} <= 5 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? 'compare' : evenSet.has(idx) ? 'found' : idx < i ? 'discarded' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        steps.push({
          lineIndex: 8,
          stateKind: ok ? 'true' : 'false',
          activeNodeId: 'node-cond2',
          condLabel: `${arr[i - 1]} MOD 2 = ${arr[i - 1] % 2}`,
          path: [[185, 132], [185, 216]],
          vars: { σ: sum, πλ: cnt, i: i, 'Α[i]': arr[i - 1] },
          outputs: [],
          explanation: ok
            ? `ΑΝ Α[${i}] MOD 2 = 0: ${arr[i - 1]} άρτιος → ΑΛΗΘΗΣ.`
            : `ΑΝ Α[${i}] MOD 2 = 0: ${arr[i - 1]} περιττός → ΨΕΥΔΗΣ (αγνοείται).`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? (ok ? 'found' : 'discarded') : evenSet.has(idx) ? 'found' : idx < i ? 'discarded' : 'default'),
            pointers: [{ label: 'i', index: i, tone: ok ? 'emerald' : 'rose' }],
          }),
        });
        if (ok) {
          sum += arr[i - 1];
          cnt += 1;
          evenSet.add(i);
          steps.push({
            lineIndex: 9,
            stateKind: 'true',
            activeNodeId: 'node-true',
            condLabel: `σ ← ${sum}, πλ ← ${cnt}`,
            path: [[185, 216], [340, 216]],
            vars: { σ: sum, πλ: cnt, i: i },
            outputs: [],
            explanation: `Ενημέρωση: σ ← ${sum}, πλ ← ${cnt}.`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (evenSet.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default'),
              pointers: [{ label: 'i', index: i, tone: 'emerald' }],
            }),
          });
        }
        steps.push({
          lineIndex: 12,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: ok
            ? [[340, 216], [340, 274], [185, 274], [185, 308]]
            : [[185, 216], [185, 308]],
          vars: { σ: sum, πλ: cnt, i: i + 1 },
          outputs: [],
          explanation: `i ← ${i + 1}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (evenSet.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default') }),
        });
      }

      const avg = cnt > 0 ? fmtAvg(sum / cnt) : '-';
      steps.push(
        {
          lineIndex: 7,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'i = 6 <= 5: ΨΕΥΔΗΣ',
          path: BACK,
          vars: { σ: sum, πλ: cnt, i: 6 },
          outputs: [],
          explanation: 'Τέλος επανάληψης.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (evenSet.has(idx) ? 'found' : 'discarded') }),
        },
        {
          lineIndex: 13,
          stateKind: cnt > 0 ? 'true' : 'false',
          activeNodeId: 'node-post-cond',
          condLabel: `πλ = ${cnt} > 0: ${cnt > 0 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          path: [[185, 132], [432, 132], [432, 366], [185, 366], [185, 410]],
          vars: { σ: sum, πλ: cnt },
          outputs: [],
          explanation:
            cnt > 0
              ? `ΑΝ πλ > 0: ${cnt} > 0 → ΑΛΗΘΗΣ. Εκτέλεση ΓΡΑΨΕ σ / πλ.`
              : 'ΑΝ πλ > 0: 0 > 0 → ΨΕΥΔΗΣ. Παράλειψη διαίρεσης.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (evenSet.has(idx) ? 'found' : 'discarded') }),
        }
      );

      if (cnt > 0) {
        steps.push({
          lineIndex: 14,
          stateKind: 'true',
          activeNodeId: 'node-post-true',
          condLabel: `Μ.Ο. = ${avg}`,
          path: [[185, 410], [334, 410], [334, 464]],
          vars: { σ: sum, πλ: cnt, μ: avg },
          outputs: [avg],
          explanation: `ΓΡΑΨΕ σ / πλ: ${sum} / ${cnt} = ${avg}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (evenSet.has(idx) ? 'found' : 'discarded') }),
        });
      }

      steps.push({
        lineIndex: 16,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path:
          cnt > 0
            ? [[334, 464], [334, 502], [185, 502], [185, 532]]
            : [[185, 410], [185, 532]],
        vars: { μ: avg },
        outputs: cnt > 0 ? [avg] : [],
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
        arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (evenSet.has(idx) ? 'found' : 'discarded') }),
      });
      return steps;
    },
  },
  {
    id: 'avg-above-count',
    title: 'Πλήθος άνω του μέσου όρου',
    summary: 'Κλασικό Πανελλαδικό μοτίβο 2 βρόχων: 1ος βρίσκει τον μ, 2ος μετρά Α[i] > μ.',
    inputsSpec: [{ name: 'Α5', min: 10, max: 30, step: 5 }],
    presets: [
      { label: 'Α5 = 25', values: { Α5: 25 } },
      { label: 'Α5 = 10', values: { Α5: 10 } },
      { label: 'Α5 = 30', values: { Α5: 30 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άνω_Του_Μέσου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], σ, πλ, i',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: μ',
      'ΑΡΧΗ',
      '  ! Έστω Α = [10, 14, 16, 12, 25]',
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    σ ← σ + Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  μ ← σ / 5',
      '  πλ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > μ ΤΟΤΕ',
      '      πλ ← πλ + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (values) => [
      'ΠΡΟΓΡΑΜΜΑ Άνω_Του_Μέσου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], σ, πλ, i',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: μ',
      'ΑΡΧΗ',
      `  ! Έστω Α = [10, 14, 16, 12, ${Math.trunc(values.Α5 ?? 25)}]`,
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    σ ← σ + Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  μ ← σ / 5',
      '  πλ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > μ ΤΟΤΕ',
      '      πλ ← πλ + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-if-loop',
      prepBox: '1ος βρόχος → μ, πλ ← 0',
      cond1: 'i <= 5',
      cond2: 'Α[i] > μ',
      trueBox: 'πλ ← πλ + 1',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ πλ',
    },
    buildSteps(values) {
      const a5 = Math.trunc(values.Α5 ?? 25);
      const arr = [10, 14, 16, 12, a5];
      const total = arr.reduce((a, b) => a + b, 0);
      const avgNum = total / 5;
      const avgStr = fmtAvg(avgNum);
      let cnt = 0;
      const above = new Set<number>();

      const ENTRY: [number, number][] = [[190, 76], [190, 152]];
      const BACK: [number, number][] = [
        [190, 384],
        [190, 424],
        [46, 424],
        [46, 108],
        [190, 108],
        [190, 152],
      ];

      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: [[190, 23]],
          vars: { 'Α[5]': a5, σ: '?', μ: '?', πλ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr }),
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '1ος βρόχος: σ ← 0',
          path: [[190, 23], [190, 76]],
          vars: { σ: 0, μ: '?', πλ: '?' },
          outputs: [],
          explanation: 'Αρχικοποίηση αθροιστή σ ← 0 για τον 1ο βρόχο υπολογισμού μέσου όρου.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr }),
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: `σ = ${total}`,
          path: [[190, 23], [190, 76]],
          vars: { σ: total, μ: '?', πλ: '?' },
          outputs: [],
          explanation: `1ος βρόχος ΓΙΑ (i=1..5): αθροίζονται τα 5 στοιχεία → σ = ${arr.join(' + ')} = ${total}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: () => 'sorted', statusText: `Άθροισμα σ = ${total}` }),
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: `μ = ${avgStr}`,
          path: [[190, 23], [190, 76]],
          vars: { σ: total, μ: avgStr, πλ: '?' },
          outputs: [],
          explanation: `μ ← σ / 5 = ${total} / 5 = ${avgStr}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusText: `Μέσος όρος μ = ${avgStr}` }),
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: `μ = ${avgStr}, πλ ← 0`,
          path: [[190, 23], [190, 76]],
          vars: { σ: total, μ: avgStr, πλ: 0, i: 1 },
          outputs: [],
          explanation: `Αρχικοποίηση πλ ← 0. Ξεκινά ο 2ος βρόχος για καταμέτρηση Α[i] > ${avgStr}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, activeIndex: 1, statusText: `Μέσος όρος μ = ${avgStr}` }),
        },
      ];

      for (let i = 1; i <= 5; i++) {
        const ok = arr[i - 1] > avgNum;
        steps.push({
          lineIndex: 12,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= 5`,
          path: i === 1 ? ENTRY : BACK,
          vars: { μ: avgStr, πλ: cnt, i: i, 'Α[i]': arr[i - 1] },
          outputs: [],
          explanation: `Έλεγχος ${i} <= 5 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? 'compare' : above.has(idx) ? 'found' : idx < i ? 'discarded' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        steps.push({
          lineIndex: 13,
          stateKind: ok ? 'true' : 'false',
          activeNodeId: 'node-cond2',
          condLabel: `${arr[i - 1]} > ${avgStr}: ${ok ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          path: [[190, 152], [190, 248]],
          vars: { μ: avgStr, πλ: cnt, i: i, 'Α[i]': arr[i - 1] },
          outputs: [],
          explanation: ok
            ? `ΑΝ Α[${i}] > μ: ${arr[i - 1]} > ${avgStr} → ΑΛΗΘΗΣ.`
            : `ΑΝ Α[${i}] > μ: ${arr[i - 1]} <= ${avgStr} → ΨΕΥΔΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? (ok ? 'found' : 'discarded') : above.has(idx) ? 'found' : idx < i ? 'discarded' : 'default'),
            pointers: [{ label: 'i', index: i, tone: ok ? 'emerald' : 'rose' }],
          }),
        });
        if (ok) {
          cnt += 1;
          above.add(i);
          steps.push({
            lineIndex: 14,
            stateKind: 'true',
            activeNodeId: 'node-true',
            condLabel: `πλ ← ${cnt}`,
            path: [[190, 248], [342, 248], [342, 302]],
            vars: { μ: avgStr, πλ: cnt, i: i },
            outputs: [],
            explanation: `Αύξηση μετρητή: πλ ← ${cnt}.`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (above.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default'),
              pointers: [{ label: 'i', index: i, tone: 'emerald' }],
            }),
          });
        }
        steps.push({
          lineIndex: 16,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: ok
            ? [[342, 302], [342, 348], [190, 348], [190, 384]]
            : [[190, 248], [190, 384]],
          vars: { μ: avgStr, πλ: cnt, i: i + 1 },
          outputs: [],
          explanation: `i ← ${i + 1}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (above.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default') }),
        });
      }

      steps.push(
        {
          lineIndex: 12,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'i = 6 <= 5: ΨΕΥΔΗΣ',
          path: BACK,
          vars: { μ: avgStr, πλ: cnt, i: 6 },
          outputs: [],
          explanation: 'Τέλος 2ου βρόχου.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (above.has(idx) ? 'found' : 'discarded') }),
        },
        {
          lineIndex: 17,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `πλ = ${cnt}`,
          path: [[190, 152], [434, 152], [434, 448], [190, 448], [190, 488]],
          vars: { μ: avgStr, πλ: cnt },
          outputs: [String(cnt)],
          explanation: `ΓΡΑΨΕ πλ: ${cnt} στοιχεία είναι > ${avgStr}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (above.has(idx) ? 'found' : 'discarded') }),
        },
        {
          lineIndex: 18,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [[190, 488], [190, 542]],
          vars: { πλ: cnt },
          outputs: [String(cnt)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (above.has(idx) ? 'found' : 'discarded') }),
        }
      );
      return steps;
    },
  },
  {
    id: 'avg-weighted',
    title: 'Σταθμισμένος μέσος όρος',
    summary: 'Μέσος όρος με παράλληλο πίνακα συντελεστών Σ[i]: (Β[i]*Σ[i]) / άθροισμα Σ[i].',
    inputsSpec: [{ name: 'ν', min: 2, max: 4, step: 1 }],
    presets: [
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 3', values: { ν: 3 } },
      { label: 'ν = 2', values: { ν: 2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Σταθμισμένος_ΜΟ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Β[4], Σ[4], ν, άθρ, βάρ, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  άθρ ← 0',
      '  βάρ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
      '    άθρ ← άθρ + Β[i] * Σ[i]',
      '    βάρ ← βάρ + Σ[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ άθρ / βάρ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'άθρ←0, βάρ←0',
      cond1: 'i <= ν',
      bodyBox: 'άθρ ← άθρ + Β[i]*Σ[i], βάρ ← βάρ + Σ[i]',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ άθρ / βάρ',
    },
    buildSteps(values) {
      const n = Math.max(2, Math.min(4, Math.trunc(values.ν ?? 4)));
      const fullGrades = [15, 18, 12, 20];
      const fullWeights = [2, 3, 1, 4];
      const grades = fullGrades.slice(0, n);
      const weights = fullWeights.slice(0, n);
      const visGrades: Array<number | string> = fullGrades.map((v, idx) => (idx < n ? v : '—'));
      const visWeights: Array<number | string> = fullWeights.map((v, idx) => (idx < n ? v : '—'));
      let sNum = 0;
      let sW = 0;
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { ν: '?', άθρ: '?', βάρ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Β', values: visGrades, statusFn: (idx) => (idx > n ? 'discarded' : 'default'), secondaryArrayName: 'Σ', secondaryValues: visWeights, secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `ν = ${n}`,
          path: LOOP_INPUT_PATH,
          vars: { ν: n, άθρ: '?', βάρ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν = ${n}.`,
          arrayState: makeTraversalState({ arrayName: 'Β', values: visGrades, statusFn: (idx) => (idx > n ? 'discarded' : 'default'), secondaryArrayName: 'Σ', secondaryValues: visWeights, secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'άθρ←0, βάρ←0',
          path: LOOP_PREP_PATH,
          vars: { ν: n, άθρ: 0, βάρ: 0, i: 1 },
          outputs: [],
          explanation: 'Μηδενισμός αριθμητή άθρ και παρονομαστή βάρ.',
          arrayState: makeTraversalState({ arrayName: 'Β', values: visGrades, statusFn: (idx) => (idx > n ? 'discarded' : idx === 1 ? 'active' : 'default'), pointers: [{ label: 'i', index: 1, tone: 'sky' }], secondaryArrayName: 'Σ', secondaryValues: visWeights, secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
        },
      ];

      for (let i = 1; i <= n; i++) {
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= ${n}`,
          path: i === 1 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { άθρ: sNum, βάρ: sW, i: i },
          outputs: [],
          explanation: `Έλεγχος ${i} <= ${n} → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Β',
            values: visGrades,
            statusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'active' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
            secondaryArrayName: 'Σ',
            secondaryValues: visWeights,
            secondaryStatusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'active' : idx < i ? 'sorted' : 'default'),
          }),
        });
        sNum += grades[i - 1] * weights[i - 1];
        sW += weights[i - 1];
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `άθρ=${sNum}, βάρ=${sW}`,
          path: LOOP_BODY_PATH,
          vars: { άθρ: sNum, βάρ: sW, i: i },
          outputs: [],
          explanation: `+ ${grades[i - 1]}*${weights[i - 1]} → άθρ = ${sNum}, βάρ = ${sW}.`,
          arrayState: makeTraversalState({
            arrayName: 'Β',
            values: visGrades,
            statusFn: (idx) => (idx > n ? 'discarded' : idx <= i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'emerald' }],
            secondaryArrayName: 'Σ',
            secondaryValues: visWeights,
            secondaryStatusFn: (idx) => (idx > n ? 'discarded' : idx <= i ? 'sorted' : 'default'),
          }),
        });
        steps.push({
          lineIndex: 10,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: LOOP_STEP_PATH,
          vars: { άθρ: sNum, βάρ: sW, i: i + 1 },
          outputs: [],
          explanation: `i ← ${i + 1}.`,
          arrayState: makeTraversalState({
            arrayName: 'Β',
            values: visGrades,
            statusFn: (idx) => (idx > n ? 'discarded' : idx <= i ? 'sorted' : 'default'),
            secondaryArrayName: 'Σ',
            secondaryValues: visWeights,
            secondaryStatusFn: (idx) => (idx > n ? 'discarded' : idx <= i ? 'sorted' : 'default'),
          }),
        });
      }

      const res = fmtAvg(sNum / sW);
      steps.push(
        {
          lineIndex: 7,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: `i = ${n + 1} <= ${n}: ΨΕΥΔΗΣ`,
          path: LOOP_COND_BACK_PATH,
          vars: { άθρ: sNum, βάρ: sW, i: n + 1 },
          outputs: [],
          explanation: 'Τέλος.',
          arrayState: makeTraversalState({ arrayName: 'Β', values: visGrades, statusFn: (idx) => (idx > n ? 'discarded' : 'sorted'), secondaryArrayName: 'Σ', secondaryValues: visWeights, secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'sorted') }),
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Μ.Ο. = ${res}`,
          path: LOOP_EXIT_PATH,
          vars: { άθρ: sNum, βάρ: sW, ΜΟ: res },
          outputs: [res],
          explanation: `ΓΡΑΨΕ ${sNum} / ${sW} = ${res}.`,
          arrayState: makeTraversalState({ arrayName: 'Β', values: visGrades, statusFn: (idx) => (idx > n ? 'discarded' : 'found'), secondaryArrayName: 'Σ', secondaryValues: visWeights, secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'found') }),
        },
        {
          lineIndex: 12,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { ΜΟ: res },
          outputs: [res],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Β', values: visGrades, statusFn: (idx) => (idx > n ? 'discarded' : 'found'), secondaryArrayName: 'Σ', secondaryValues: visWeights, secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'found') }),
        }
      );
      return steps;
    },
  },
  {
    id: 'avg-trimmed-max',
    title: 'Μ.Ο. χωρίς το μέγιστο',
    summary: 'Εύρεση αθροίσματος σ και μέγιστου μεγ στον ίδιο βρόχο, και Μ.Ο. ← (σ - μεγ) / 4.',
    inputsSpec: [{ name: 'Α3', min: 15, max: 50, step: 5 }],
    presets: [
      { label: 'Α3 = 40', values: { Α3: 40 } },
      { label: 'Α3 = 20', values: { Α3: 20 } },
      { label: 'Α3 = 50', values: { Α3: 50 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ ΜΟ_Χωρίς_Μέγιστο',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], σ, μεγ, i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [10, 15, 40, 25, 20]',
      '  σ ← Α[1]',
      '  μεγ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    σ ← σ + Α[i]',
      '    ΑΝ Α[i] > μεγ ΤΟΤΕ',
      '      μεγ ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ (σ - μεγ) / 4',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (values) => [
      'ΠΡΟΓΡΑΜΜΑ ΜΟ_Χωρίς_Μέγιστο',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], σ, μεγ, i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [10, 15, ${Math.trunc(values.Α3 ?? 40)}, 25, 20]`,
      '  σ ← Α[1]',
      '  μεγ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    σ ← σ + Α[i]',
      '    ΑΝ Α[i] > μεγ ΤΟΤΕ',
      '      μεγ ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ (σ - μεγ) / 4',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-if-loop',
      prepBox: 'σ ← Α[1], μεγ ← Α[1], i ← 2',
      cond1: 'i <= 5',
      proc1: 'σ ← σ + Α[i]',
      proc1Shape: 'rect',
      cond2: 'Α[i] > μεγ',
      trueBox: 'μεγ ← Α[i]',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ (σ - μεγ) / 4',
    },
    buildSteps(values) {
      const a3 = Math.trunc(values.Α3 ?? 40);
      const arr = [10, 15, a3, 25, 20];
      let sum = arr[0];
      let maxVal = arr[0];
      let maxIdx = 1;

      const ENTRY: [number, number][] = [[190, 74], [190, 150]];
      const BACK: [number, number][] = [
        [190, 428],
        [190, 468],
        [46, 468],
        [46, 106],
        [190, 106],
        [190, 150],
      ];

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: [[190, 23]],
          vars: { 'Α[3]': a3, σ: '?', μεγ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr }),
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: `σ←${sum}, μεγ←${maxVal}, i←2`,
          path: [[190, 23], [190, 74]],
          vars: { σ: sum, μεγ: maxVal, i: 2 },
          outputs: [],
          explanation: `Αρχικοποίηση με το 1ο στοιχείο: σ = ${sum}, μεγ = ${maxVal}, i = 2.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, activeIndex: 1 }),
        },
      ];

      for (let i = 2; i <= 5; i++) {
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= 5`,
          path: i === 2 ? ENTRY : BACK,
          vars: { σ: sum, μεγ: maxVal, i: i, 'Α[i]': arr[i - 1] },
          outputs: [],
          explanation: `Έλεγχος ${i} <= 5 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? 'compare' : idx === maxIdx ? 'found' : 'default'),
            pointers: [
              { label: 'i', index: i, tone: 'sky' },
              { label: 'max', index: maxIdx, tone: 'emerald' },
            ],
          }),
        });
        sum += arr[i - 1];
        steps.push({
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-proc1',
          condLabel: `σ ← ${sum}`,
          path: [[190, 150], [190, 222]],
          vars: { σ: sum, μεγ: maxVal, i: i, 'Α[i]': arr[i - 1] },
          outputs: [],
          explanation: `Άθροιση: σ ← σ + Α[${i}] (${arr[i - 1]}) = ${sum}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? 'compare' : idx === maxIdx ? 'found' : idx < i ? 'sorted' : 'default'),
            pointers: [
              { label: 'i', index: i, tone: 'sky' },
              { label: 'max', index: maxIdx, tone: 'emerald' },
            ],
          }),
        });
        const isGreater = arr[i - 1] > maxVal;
        steps.push({
          lineIndex: 9,
          stateKind: isGreater ? 'true' : 'false',
          activeNodeId: 'node-cond2',
          condLabel: `${arr[i - 1]} > ${maxVal}: ${isGreater ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          path: [[190, 222], [190, 296]],
          vars: { σ: sum, μεγ: maxVal, i: i, 'Α[i]': arr[i - 1] },
          outputs: [],
          explanation: isGreater
            ? `ΑΝ Α[${i}] > μεγ: ${arr[i - 1]} > ${maxVal} → ΑΛΗΘΗΣ.`
            : `ΑΝ Α[${i}] > μεγ: ${arr[i - 1]} <= ${maxVal} → ΨΕΥΔΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? (isGreater ? 'found' : 'sorted') : idx === maxIdx ? 'found' : idx < i ? 'sorted' : 'default'),
            pointers: [
              { label: 'i', index: i, tone: isGreater ? 'emerald' : 'rose' },
              { label: 'max', index: maxIdx, tone: 'emerald' },
            ],
          }),
        });
        if (isGreater) {
          maxVal = arr[i - 1];
          maxIdx = i;
          steps.push({
            lineIndex: 10,
            stateKind: 'true',
            activeNodeId: 'node-true',
            condLabel: `μεγ ← ${maxVal}`,
            path: [[190, 296], [340, 296], [340, 348]],
            vars: { σ: sum, μεγ: maxVal, i: i },
            outputs: [],
            explanation: `Νέο μέγιστο: μεγ ← ${maxVal}.`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (idx === maxIdx ? 'found' : idx <= i ? 'sorted' : 'default'),
              pointers: [{ label: 'max', index: maxIdx, tone: 'emerald' }],
            }),
          });
        }
        steps.push({
          lineIndex: 12,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: isGreater
            ? [[340, 348], [340, 392], [190, 392], [190, 428]]
            : [[190, 296], [190, 428]],
          vars: { σ: sum, μεγ: maxVal, i: i + 1 },
          outputs: [],
          explanation: `i ← ${i + 1}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === maxIdx ? 'found' : idx <= i ? 'sorted' : 'default') }),
        });
      }

      const trimmed = fmtAvg((sum - maxVal) / 4);
      steps.push(
        {
          lineIndex: 7,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'i = 6 <= 5: ΨΕΥΔΗΣ',
          path: BACK,
          vars: { σ: sum, μεγ: maxVal, i: 6 },
          outputs: [],
          explanation: 'Τέλος βρόχου.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === maxIdx ? 'discarded' : 'sorted') }),
        },
        {
          lineIndex: 13,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `(${sum}-${maxVal})/4 = ${trimmed}`,
          path: [[190, 150], [430, 150], [430, 492], [190, 492], [190, 532]],
          vars: { σ: sum, μεγ: maxVal, ΜΟ: trimmed },
          outputs: [trimmed],
          explanation: `Αφαιρούμε το μέγιστο ${maxVal}: (${sum} - ${maxVal}) / 4 = ${trimmed}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === maxIdx ? 'discarded' : 'found') }),
        },
        {
          lineIndex: 14,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [[190, 532], [190, 584]],
          vars: { ΜΟ: trimmed },
          outputs: [trimmed],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === maxIdx ? 'discarded' : 'found') }),
        }
      );
      return steps;
    },
  },
  {
    id: 'avg-deviations',
    title: 'Αποκλίσεις από μέσο όρο',
    summary: 'Αποθήκευση στον πίνακα Δ[i] ← Α[i] - μ της απόκλισης κάθε τιμής από τον Μ.Ο.',
    inputsSpec: [{ name: 'Α1', min: 4, max: 16, step: 4 }],
    presets: [
      { label: 'Α1 = 8', values: { Α1: 8 } },
      { label: 'Α1 = 4', values: { Α1: 4 } },
      { label: 'Α1 = 16', values: { Α1: 16 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αποκλίσεις_Πίνακα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: Α[4], Δ[4], μ',
      '  ΑΚΕΡΑΙΕΣ: i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [8, 10, 12, 14] και μ γνωστό',
      '  μ ← (Α[1] + Α[2] + Α[3] + Α[4]) / 4',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    Δ[i] ← Α[i] - μ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Δ[4]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (values) => [
      'ΠΡΟΓΡΑΜΜΑ Αποκλίσεις_Πίνακα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: Α[4], Δ[4], μ',
      '  ΑΚΕΡΑΙΕΣ: i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [${Math.trunc(values.Α1 ?? 8)}, 10, 12, 14] και μ γνωστό`,
      '  μ ← (Α[1] + Α[2] + Α[3] + Α[4]) / 4',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    Δ[i] ← Α[i] - μ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Δ[4]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'Υπολογισμός μ, i←1',
      cond1: 'i <= 4',
      bodyBox: 'Δ[i] ← Α[i] - μ',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ Δ[4]',
    },
    buildSteps(values) {
      const a1 = Math.trunc(values.Α1 ?? 8);
      const arr = [a1, 10, 12, 14];
      const avgNum = arr.reduce((a, b) => a + b, 0) / 4;
      const avgStr = fmtAvg(avgNum);
      const dev: Array<number | string> = ['?', '?', '?', '?'];
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { 'Α[1]': a1, μ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, secondaryArrayName: 'Δ', secondaryValues: [...dev] }),
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: `μ = ${avgStr}`,
          path: LOOP_START_TO_PREP_PATH,
          vars: { μ: avgStr, i: 1 },
          outputs: [],
          explanation: `Υπολογίστηκε μ = ${avgStr}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, activeIndex: 1, secondaryArrayName: 'Δ', secondaryValues: [...dev] }),
        },
      ];

      for (let i = 1; i <= 4; i++) {
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= 4`,
          path: i === 1 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { μ: avgStr, i: i, 'Α[i]': arr[i - 1] },
          outputs: [],
          explanation: `Έλεγχος ${i} <= 4 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            activeIndex: i,
            secondaryArrayName: 'Δ',
            secondaryValues: [...dev],
            secondaryStatusFn: (idx) => (idx < i ? 'sorted' : 'default'),
          }),
        });
        dev[i - 1] = fmtAvg(arr[i - 1] - avgNum);
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Δ[${i}] ← ${dev[i - 1]}`,
          path: LOOP_BODY_PATH,
          vars: { μ: avgStr, i: i, 'Δ[i]': dev[i - 1] },
          outputs: [],
          explanation: `Δ[${i}] ← ${arr[i - 1]} - ${avgStr} = ${dev[i - 1]}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            activeIndex: i,
            secondaryArrayName: 'Δ',
            secondaryValues: [...dev],
            secondaryStatusFn: (idx) => (idx === i ? 'found' : idx < i ? 'sorted' : 'default'),
          }),
        });
        steps.push({
          lineIndex: 9,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: LOOP_STEP_PATH,
          vars: { μ: avgStr, i: i + 1 },
          outputs: [],
          explanation: `i ← ${i + 1}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, secondaryArrayName: 'Δ', secondaryValues: [...dev], secondaryStatusFn: (idx) => (idx <= i ? 'sorted' : 'default') }),
        });
      }

      const outStr = String(dev[3]);
      steps.push(
        {
          lineIndex: 7,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'i = 5 <= 4: ΨΕΥΔΗΣ',
          path: LOOP_COND_BACK_PATH,
          vars: { μ: avgStr, i: 5 },
          outputs: [],
          explanation: 'Τέλος.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, secondaryArrayName: 'Δ', secondaryValues: [...dev], secondaryStatusFn: () => 'sorted' }),
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Δ[4] = ${outStr}`,
          path: LOOP_EXIT_PATH,
          vars: { 'Δ[4]': outStr },
          outputs: [outStr],
          explanation: `ΓΡΑΨΕ Δ[4]: ${outStr}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, secondaryArrayName: 'Δ', secondaryValues: [...dev], secondaryStatusFn: () => 'sorted' }),
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { 'Δ[4]': outStr },
          outputs: [outStr],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, secondaryArrayName: 'Δ', secondaryValues: [...dev], secondaryStatusFn: () => 'sorted' }),
        }
      );
      return steps;
    },
  },
  {
    id: 'avg-while-sentinel',
    title: 'Μ.Ο. με φρουρό (-1)',
    summary: 'Μέσος όρος μερικώς συμπληρωμένου πίνακα με ΟΣΟ Α[i] <> -1.',
    inputsSpec: [{ name: 'Α4', min: -1, max: 20, step: 1 }],
    presets: [
      { label: 'Α4 = -1 (στοπ στο 3)', values: { Α4: -1 } },
      { label: 'Α4 = 17 (στοπ στο 4)', values: { Α4: 17 } },
      { label: 'Α4 = 10 (στοπ στο 4)', values: { Α4: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ ΜΟ_Με_Φρουρό',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], σ, i',
      '  ΛΟΓΙΚΕΣ: στοπ',
      'ΑΡΧΗ',
      '  ! Έστω Α = [12, 16, 14, -1, -1]',
      '  σ ← 0',
      '  i ← 1',
      '  στοπ ← ΨΕΥΔΗΣ',
      '  ΟΣΟ i <= 5 ΚΑΙ ΟΧΙ στοπ ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ Α[i] <> -1 ΤΟΤΕ',
      '      σ ← σ + Α[i]',
      '      i ← i + 1',
      '    ΑΛΛΙΩΣ',
      '      στοπ ← ΑΛΗΘΗΣ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ i > 1 ΤΟΤΕ',
      '    ΓΡΑΨΕ σ / (i - 1)',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (values) => [
      'ΠΡΟΓΡΑΜΜΑ ΜΟ_Με_Φρουρό',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], σ, i',
      '  ΛΟΓΙΚΕΣ: στοπ',
      'ΑΡΧΗ',
      `  ! Έστω Α = [12, 16, 14, ${Math.trunc(values.Α4 ?? -1)}, -1]`,
      '  σ ← 0',
      '  i ← 1',
      '  στοπ ← ΨΕΥΔΗΣ',
      '  ΟΣΟ i <= 5 ΚΑΙ ΟΧΙ στοπ ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ Α[i] <> -1 ΤΟΤΕ',
      '      σ ← σ + Α[i]',
      '      i ← i + 1',
      '    ΑΛΛΙΩΣ',
      '      στοπ ← ΑΛΗΘΗΣ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ i > 1 ΤΟΤΕ',
      '    ΓΡΑΨΕ σ / (i - 1)',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'while-post-if-loop',
      prepBox: 'σ←0, i←1, στοπ←Ψ',
      cond1: 'i<=5 ΚΑΙ\nΟΧΙ στοπ',
      bodyBox: 'ΑΝ Α[i]<>-1: σ←σ+Α[i]',
      stepBox: 'i←i+1 / στοπ←Α',
      postCond: 'i > 1',
      postTrueBox: 'ΓΡΑΨΕ σ / (i - 1)',
      out: '',
    },
    buildSteps(values) {
      const a4 = Math.trunc(values.Α4 ?? -1);
      const arr = [12, 16, 14, a4, -1];
      let sum = 0;
      let i = 1;
      let stop = false;

      const ENTRY: [number, number][] = [[190, 72], [190, 146]];
      const BACK: [number, number][] = [
        [190, 288],
        [190, 330],
        [46, 330],
        [46, 102],
        [190, 102],
        [190, 146],
      ];

      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: [[190, 22]],
          vars: { 'Α[4]': a4, σ: '?', i: '?', στοπ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr }),
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'σ←0, i←1, στοπ←Ψ',
          path: [[190, 22], [190, 72]],
          vars: { σ: 0, i: 1, στοπ: 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: 'σ ← 0, i ← 1, στοπ ← ΨΕΥΔΗΣ (ασφαλής έλεγχος χωρίς βραχυκύκλωση).',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, activeIndex: 1 }),
        },
      ];

      let iter = 0;
      while (i <= 5 && !stop) {
        steps.push({
          lineIndex: 9,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i=${i}<=5 ΚΑΙ ΟΧΙ στοπ`,
          path: iter === 0 ? ENTRY : BACK,
          vars: { σ: sum, i: i, στοπ: 'ΨΕΥΔΗΣ', 'Α[i]': arr[i - 1] },
          outputs: [],
          explanation: `i = ${i} <= 5 ΚΑΙ ΟΧΙ στοπ → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? 'active' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        if (arr[i - 1] !== -1) {
          sum += arr[i - 1];
          steps.push({
            lineIndex: 11,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: `Α[${i}]<>-1 → σ ← ${sum}`,
            path: [[190, 146], [190, 228]],
            vars: { σ: sum, i: i, στοπ: 'ΨΕΥΔΗΣ' },
            outputs: [],
            explanation: `Α[${i}] = ${arr[i - 1]} <> -1 → σ ← ${sum}.`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (idx <= i ? 'sorted' : 'default'),
              pointers: [{ label: 'i', index: i, tone: 'emerald' }],
            }),
          });
          i += 1;
          steps.push({
            lineIndex: 12,
            stateKind: 'true',
            activeNodeId: 'node-step',
            condLabel: `i ← ${i}`,
            path: [[190, 228], [190, 288]],
            vars: { σ: sum, i: i, στοπ: 'ΨΕΥΔΗΣ' },
            outputs: [],
            explanation: `i ← ${i}.`,
            arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx < i ? 'sorted' : 'default') }),
          });
        } else {
          steps.push({
            lineIndex: 10,
            stateKind: 'false',
            activeNodeId: 'node-body',
            condLabel: `Α[${i}] = -1: ΑΛΛΙΩΣ`,
            path: [[190, 146], [190, 228]],
            vars: { σ: sum, i: i, στοπ: 'ΨΕΥΔΗΣ', 'Α[i]': -1 },
            outputs: [],
            explanation: `Βρέθηκε ο φρουρός Α[${i}] = -1 → εκτέλεση ΑΛΛΙΩΣ.`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (idx < i ? 'sorted' : 'discarded'),
              pointers: [{ label: 'i', index: i, tone: 'rose' }],
            }),
          });
          stop = true;
          steps.push({
            lineIndex: 14,
            stateKind: 'false',
            activeNodeId: 'node-step',
            condLabel: 'στοπ ← ΑΛΗΘΗΣ',
            path: [[190, 228], [190, 288]],
            vars: { σ: sum, i: i, στοπ: 'ΑΛΗΘΗΣ' },
            outputs: [],
            explanation: `στοπ ← ΑΛΗΘΗΣ για τερματισμό του βρόχου.`,
            arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx < i ? 'sorted' : 'discarded') }),
          });
        }
        iter += 1;
      }

      const hasItems = i > 1;
      const avg = hasItems ? fmtAvg(sum / (i - 1)) : '-';
      steps.push(
        {
          lineIndex: 9,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: stop ? 'ΟΧΙ στοπ: ΨΕΥΔΗΣ' : 'i = 6 <= 5: ΨΕΥΔΗΣ',
          path: iter === 0 ? ENTRY : BACK,
          vars: { σ: sum, i: i, στοπ: stop ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: `Έξοδος από τον βρόχο. Πλήθος έγκυρων στοιχείων: i - 1 = ${i - 1}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx < i ? 'sorted' : 'discarded') }),
        },
        {
          lineIndex: 17,
          stateKind: hasItems ? 'true' : 'false',
          activeNodeId: 'node-post-cond',
          condLabel: `i = ${i} > 1: ${hasItems ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          path: [[190, 146], [408, 146], [408, 354], [190, 354], [190, 404]],
          vars: { σ: sum, i: i },
          outputs: [],
          explanation: hasItems
            ? `ΑΝ i > 1: ${i} > 1 → ΑΛΗΘΗΣ. Εκτέλεση ΓΡΑΨΕ σ / (i - 1).`
            : 'ΑΝ i > 1: ΨΕΥΔΗΣ. Δεν υπάρχουν έγκυρα στοιχεία.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx < i ? 'sorted' : 'discarded') }),
        }
      );

      if (hasItems) {
        steps.push({
          lineIndex: 18,
          stateKind: 'true',
          activeNodeId: 'node-post-true',
          condLabel: `Μ.Ο. = ${avg}`,
          path: [[190, 404], [334, 404], [334, 456]],
          vars: { σ: sum, 'i-1': i - 1, ΜΟ: avg },
          outputs: [avg],
          explanation: `ΓΡΑΨΕ ${sum} / ${i - 1} = ${avg}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx < i ? 'found' : 'discarded') }),
        });
      }

      steps.push({
        lineIndex: 20,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: hasItems
          ? [[334, 456], [334, 496], [190, 496], [190, 530]]
          : [[190, 404], [190, 530]],
        vars: { ΜΟ: avg },
        outputs: hasItems ? [avg] : [],
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
        arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx < i ? 'found' : 'discarded') }),
      });
      return steps;
    },
  },
];

export const ARRAY_AVG_UNIT: UnitContent = {
  id: 'array-avg',
  shortTitle: 'Μέσος όρος',
  title: 'Μέσος Όρος Τιμών Πίνακα',
  subtitle:
    'Υπολογισμός απλού, υπό συνθήκη (με προστασία πλ > 0), σταθμισμένου και αποκεκομμένου μέσου όρου, καθώς και πλήθους στοιχείων άνω του μέσου όρου.',
  syntaxTitle: '1. Πρότυπος Αλγόριθμος Μέσου Όρου Υπό Συνθήκη',
  syntaxCode: `σ ← 0
πλ ← 0
ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν
  ΑΝ Α[i] > 0 ΤΟΤΕ
    σ ← σ + Α[i]
    πλ ← πλ + 1
  ΤΕΛΟΣ_ΑΝ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
ΑΝ πλ > 0 ΤΟΤΕ
  ΓΡΑΨΕ σ / πλ
ΑΛΛΙΩΣ
  ΓΡΑΨΕ 'Κανένα στοιχείο'
ΤΕΛΟΣ_ΑΝ`,
  syntaxDescription:
    'Ο μέσος όρος υπολογίζεται ΠΑΝΤΑ μετά την ολοκλήρωση της άθροισης. Όταν αθροίζουμε υπό συνθήκη, είναι υποχρεωτικό να ελέγχουμε «ΑΝ πλ > 0» πριν τη διαίρεση σ / πλ.',
  secondaryTheory: {
    title: '2. Βασικοί Τύποι Μέσου Όρου',
    headers: ['Τύπος Μέσου Όρου', 'Μαθηματική Έκφραση', 'Προσοχή στην εξέταση'],
    rows: [
      { cells: ['Συνολικός', 'μ ← σ / Ν', 'Τύπος μεταβλητής μ: ΠΡΑΓΜΑΤΙΚΕΣ'], monoColumns: [1] },
      { cells: ['Υπό συνθήκη', 'Έλεγχος πλ > 0 πριν το μ ← σ / πλ', 'Πάντα έλεγχος διαίρεσης με το 0'], monoColumns: [1] },
      { cells: ['Σταθμισμένος', 'Σ(Β[i]*Σ[i]) / Σ(Σ[i])', 'Διαίρεση με το άθροισμα βαρών, όχι Ν'], monoColumns: [1] },
      { cells: ['Άνω του Μ.Ο.', '1ος βρόχος: μ, 2ος: ΑΝ Α[i]>μ', 'Δεν γίνεται σε ένα πέρασμα!'], monoColumns: [1] },
    ],
  },
  examples: AVG_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Διαίρεση με το μηδέν (πλ = 0)',
      description: 'Αν κανένα στοιχείο δεν ικανοποιεί τη συνθήκη, τότε πλ = 0 και η πράξη σ / πλ προκαλεί σφάλμα εκτέλεσης.',
      badCode: `μ ← σ / πλ\nΓΡΑΨΕ μ`,
      goodCode: `ΑΝ πλ > 0 ΤΟΤΕ\n  μ ← σ / πλ\n  ΓΡΑΨΕ μ\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Δεν υπάρχουν στοιχεία'\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 2: Διαίρεση με Ν αντί για πλ στον επιλεκτικό Μ.Ο.',
      description: 'Όταν υπολογίζουμε μέσο όρο μόνο για όσα στοιχεία ικανοποιούν συνθήκη (π.χ. Α[i] >= 10), διαιρούμε με πλ και ΟΧΙ με το Ν!',
      badCode: `ΑΝ Α[i] >= 10 ΤΟΤΕ\n  σ ← σ + Α[i]\nΤΕΛΟΣ_ΑΝ\n! ...\nμ ← σ / Ν  ! Λάθος παρονομαστής`,
      goodCode: `ΑΝ Α[i] >= 10 ΤΟΤΕ\n  σ ← σ + Α[i]\n  πλ ← πλ + 1\nΤΕΛΟΣ_ΑΝ\n! ...\nΑΝ πλ > 0 ΤΟΤΕ\n  μ ← σ / πλ\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 3: Υπολογισμός Μ.Ο. ΜΕΣΑ στον βρόχο',
      description: 'Η διαίρεση σ / ν εκτελείται μία φορά ΜΕΤΑ το ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ, όχι σε κάθε επανάληψη.',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  σ ← σ + Α[i]\n  μ ← σ / Ν\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  σ ← σ + Α[i]\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nμ ← σ / Ν`,
    },
    {
      title: 'Παγίδα 4: Δήλωση της μεταβλητής μ ως ΑΚΕΡΑΙΕΣ',
      description: 'Το πηλίκο «/» στη ΓΛΩΣΣΑ επιστρέφει ΠΡΑΓΜΑΤΙΚΟ αποτέλεσμα. Αν η μ δηλωθεί ΑΚΕΡΑΙΕΣ έχουμε ασυμβατότητα τύπων.',
      badCode: `ΑΚΕΡΑΙΕΣ: σ, Ν, μ\nμ ← σ / Ν`,
      goodCode: `ΑΚΕΡΑΙΕΣ: σ, Ν\nΠΡΑΓΜΑΤΙΚΕΣ: μ\nμ ← σ / Ν`,
    },
    {
      title: 'Παγίδα 5: Χρήση DIV αντί για / στον υπολογισμό Μέσου Όρου',
      description: 'Ο τελεστής DIV δίνει μόνο το ακέραιο μέρος (π.χ. 35 DIV 4 = 8 αντί 8.75) χάνοντας τα δεκαδικά. Ο μέσος όρος υπολογίζεται ΠΑΝΤΑ με /.',
      badCode: `μ ← σ DIV Ν  ! Χάνει τα δεκαδικά`,
      goodCode: `μ ← σ / Ν  ! Πραγματική διαίρεση`,
    },
  ],
};
