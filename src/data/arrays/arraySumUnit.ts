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

function makeSumEx(cfg: {
  id: string;
  title: string;
  summary: string;
  inputsSpec: CodeExample['inputsSpec'];
  presets: CodeExample['presets'];
  lines: string[];
  getLines?: CodeExample['getLines'];
  labels: CodeExample['labels'];
  run: (values: Record<string, number>) => {
    arrayName: string;
    arr: number[];
    declaredLen?: number;
    extraVarName?: string;
    extraVarVal?: number;
    stepMode?: 'for' | 'odd-idx';
    includeFn: (val: number, idx: number) => boolean;
    secondaryName?: string;
    secondaryArr?: number[];
    transformFn?: (val: number, sVal: number, acc: number) => { nextAcc: number; note: string; secOut?: number };
  };
}): CodeExample {
  return {
    id: cfg.id,
    title: cfg.title,
    summary: cfg.summary,
    inputsSpec: cfg.inputsSpec,
    presets: cfg.presets,
    lines: cfg.lines,
    ...(cfg.getLines ? { getLines: cfg.getLines } : {}),
    labels: cfg.labels,
    buildSteps(values) {
      const {
        arrayName,
        arr,
        declaredLen,
        extraVarName,
        extraVarVal,
        stepMode,
        includeFn,
        secondaryName,
        secondaryArr,
        transformFn,
      } = cfg.run(values);
      const n = arr.length;
      const fullLen = declaredLen && declaredLen > n ? declaredLen : n;
      const displayArr: Array<number | string> =
        fullLen > n ? [...arr, ...Array(fullLen - n).fill('—')] : arr;
      const secOutArr: Array<number | string> = secondaryArr
        ? fullLen > secondaryArr.length
          ? [...secondaryArr, ...Array(fullLen - secondaryArr.length).fill('—')]
          : [...secondaryArr]
        : [];
      let sum = 0;
      const added = new Set<number>();
      const baseVars = (): Record<string, string | number> =>
        extraVarName ? { [extraVarName]: extraVarVal ?? 0, σ: sum } : { σ: sum };

      const hasInputNode = Boolean(cfg.labels.input && cfg.labels.input.trim());
      const isForIf = cfg.labels.kind === 'for-if-loop';
      const inOff = hasInputNode ? 50 : 0;
      const condLabelText = cfg.labels.cond2 ?? 'συνθήκη';

      const P_START: [number, number][] = isForIf ? [[190, 23]] : LOOP_START_PATH;
      const P_INPUT: [number, number][] = isForIf ? [[190, 23], [190, 74]] : LOOP_INPUT_PATH;
      const P_PREP: [number, number][] = isForIf
        ? hasInputNode
          ? [[190, 74], [190, 126]]
          : [[190, 23], [190, 76]]
        : hasInputNode
          ? LOOP_PREP_PATH
          : LOOP_START_TO_PREP_PATH;
      const P_ENTRY: [number, number][] = isForIf
        ? [[190, 76 + inOff], [190, 152 + inOff]]
        : LOOP_COND_ENTRY_PATH;
      const P_BACK: [number, number][] = isForIf
        ? [
            [190, 384 + inOff],
            [190, 424 + inOff],
            [46, 424 + inOff],
            [46, 108 + inOff],
            [190, 108 + inOff],
            [190, 152 + inOff],
          ]
        : LOOP_COND_BACK_PATH;
      const P_EXIT: [number, number][] = isForIf
        ? [
            [190, 152 + inOff],
            [434, 152 + inOff],
            [434, 448 + inOff],
            [190, 448 + inOff],
            [190, 488 + inOff],
          ]
        : LOOP_EXIT_PATH;
      const P_END: [number, number][] = isForIf
        ? [[190, 488 + inOff], [190, 542 + inOff]]
        : LOOP_END_PATH;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: P_START,
          vars: { ...(extraVarName ? { [extraVarName]: '?' } : {}), σ: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Εκκίνηση υπολογισμού αθροίσματος.',
          arrayState: makeTraversalState({
            arrayName,
            values: displayArr,
            statusFn: fullLen > n ? (idx) => (idx > n ? 'discarded' : 'default') : undefined,
            secondaryArrayName: secondaryName,
            secondaryValues: secOutArr.length ? secOutArr : undefined,
            secondaryStatusFn: secOutArr.length && fullLen > n ? (idx) => (idx > n ? 'discarded' : 'default') : undefined,
          }),
        },
        ...(hasInputNode
          ? [
              {
                lineIndex: 4,
                stateKind: 'neutral' as const,
                activeNodeId: 'node-input',
                condLabel: extraVarName ? `${extraVarName} = ${extraVarVal}` : `Πίνακας ${arrayName}`,
                path: P_INPUT,
                vars: { ...(extraVarName ? { [extraVarName]: extraVarVal ?? 0 } : {}), σ: '?', i: '?' },
                outputs: [],
                explanation: extraVarName
                  ? `ΔΙΑΒΑΣΕ ${extraVarName}: Παράμετρος ${extraVarName} = ${extraVarVal}.`
                  : `Δεδομένα πίνακα ${arrayName} = [${arr.join(', ')}].`,
                arrayState: makeTraversalState({
                  arrayName,
                  values: displayArr,
                  statusFn: fullLen > n ? (idx) => (idx > n ? 'discarded' : 'default') : undefined,
                  secondaryArrayName: secondaryName,
                  secondaryValues: secOutArr.length ? secOutArr : undefined,
                  secondaryStatusFn: secOutArr.length && fullLen > n ? (idx) => (idx > n ? 'discarded' : 'default') : undefined,
                }),
              },
            ]
          : []),
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'σ ← 0, i ← 1',
          path: P_PREP,
          vars: { ...baseVars(), i: 1 },
          outputs: [],
          explanation: 'Αρχικοποίηση αθροιστή σ ← 0 και δείκτη i ← 1.',
          arrayState: makeTraversalState({
            arrayName,
            values: displayArr,
            statusFn: fullLen > n ? (idx) => (idx > n ? 'discarded' : idx === 1 ? 'active' : 'default') : undefined,
            activeIndex: fullLen > n ? undefined : 1,
            pointers: fullLen > n ? [{ label: 'i', index: 1, tone: 'sky' }] : undefined,
            secondaryArrayName: secondaryName,
            secondaryValues: secOutArr.length ? secOutArr : undefined,
            secondaryStatusFn: secOutArr.length && fullLen > n ? (idx) => (idx > n ? 'discarded' : 'default') : undefined,
          }),
        },
      ];

      const inc = stepMode === 'odd-idx' ? 2 : 1;
      let i = 1;
      for (; i <= n; i += inc) {
        const val = arr[i - 1];
        const sVal = secondaryArr ? secondaryArr[i - 1] : 0;
        const ok = includeFn(val, i);

        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= ${n}`,
          path: i === 1 ? P_ENTRY : P_BACK,
          vars: { ...baseVars(), i: i, [`${arrayName}[i]`]: val },
          outputs: [],
          explanation: `Έλεγχος ${i} <= ${n} → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName,
            values: displayArr,
            statusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'compare' : added.has(idx) ? 'found' : idx < i ? 'discarded' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
            secondaryArrayName: secondaryName,
            secondaryValues: secOutArr.length ? [...secOutArr] : undefined,
            secondaryStatusFn: secOutArr.length && fullLen > n ? (idx) => (idx > n ? 'discarded' : 'default') : undefined,
          }),
        });

        if (isForIf) {
          steps.push({
            lineIndex: 7,
            stateKind: ok ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${condLabelText}: ${ok ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
            path: [[190, 152 + inOff], [190, 248 + inOff]],
            vars: { ...baseVars(), i: i, [`${arrayName}[i]`]: val },
            outputs: [],
            explanation: ok
              ? `Έλεγχος ΑΝ (${condLabelText}) για ${arrayName}[${i}] = ${val} → ΑΛΗΘΗΣ.`
              : `Έλεγχος ΑΝ (${condLabelText}) για ${arrayName}[${i}] = ${val} → ΨΕΥΔΗΣ (παράλειψη).`,
            arrayState: makeTraversalState({
              arrayName,
              values: displayArr,
              statusFn: (idx) =>
                idx > n ? 'discarded' : idx === i ? (ok ? 'found' : 'discarded') : added.has(idx) ? 'found' : idx < i ? 'discarded' : 'default',
              pointers: [{ label: 'i', index: i, tone: ok ? 'emerald' : 'rose' }],
              secondaryArrayName: secondaryName,
              secondaryValues: secOutArr.length ? [...secOutArr] : undefined,
              secondaryStatusFn: secOutArr.length && fullLen > n ? (idx) => (idx > n ? 'discarded' : 'default') : undefined,
              statusText: `Τρέχον άθροισμα σ = ${sum}`,
            }),
          });

          if (ok) {
            added.add(i);
            sum += val;
            steps.push({
              lineIndex: 8,
              stateKind: 'true',
              activeNodeId: 'node-true',
              condLabel: `σ ← ${sum}`,
              path: [
                [190, 248 + inOff],
                [342, 248 + inOff],
                [342, 302 + inOff],
              ],
              vars: { ...baseVars(), i: i, [`${arrayName}[i]`]: val },
              outputs: [],
              explanation: `Προσθήκη ${arrayName}[${i}] = ${val} → σ = ${sum}.`,
              arrayState: makeTraversalState({
                arrayName,
                values: displayArr,
                statusFn: (idx) => (idx > n ? 'discarded' : added.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default'),
                pointers: [{ label: 'i', index: i, tone: 'emerald' }],
                secondaryArrayName: secondaryName,
                secondaryValues: secOutArr.length ? [...secOutArr] : undefined,
                secondaryStatusFn: secOutArr.length && fullLen > n ? (idx) => (idx > n ? 'discarded' : 'default') : undefined,
                statusText: `Τρέχον άθροισμα σ = ${sum}`,
              }),
            });
          }

          steps.push({
            lineIndex: cfg.lines.length - 3,
            stateKind: 'true',
            activeNodeId: 'node-step',
            condLabel: `i ← ${i + inc}`,
            path: ok
              ? [
                  [342, 302 + inOff],
                  [342, 348 + inOff],
                  [190, 348 + inOff],
                  [190, 384 + inOff],
                ]
              : [
                  [190, 248 + inOff],
                  [190, 384 + inOff],
                ],
            vars: { ...baseVars(), i: i + inc },
            outputs: [],
            explanation: `Αύξηση δείκτη i σε ${i + inc}.`,
            arrayState: makeTraversalState({
              arrayName,
              values: displayArr,
              statusFn: (idx) => (idx > n ? 'discarded' : added.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default'),
              secondaryArrayName: secondaryName,
              secondaryValues: secOutArr.length ? [...secOutArr] : undefined,
              secondaryStatusFn: secOutArr.length && fullLen > n ? (idx) => (idx > n ? 'discarded' : 'default') : undefined,
            }),
          });
        } else {
          let note = '';
          if (ok) {
            added.add(i);
            if (transformFn) {
              const res = transformFn(val, sVal, sum);
              sum = res.nextAcc;
              note = res.note;
              if (res.secOut !== undefined && secOutArr.length) {
                secOutArr[i - 1] = res.secOut;
              }
            } else {
              sum += val;
              note = `Προσθήκη ${arrayName}[${i}] = ${val} → σ = ${sum}.`;
            }
          } else {
            note = `Το ${arrayName}[${i}] = ${val} δεν προστίθεται (σ = ${sum}).`;
          }

          steps.push({
            lineIndex: 7,
            stateKind: ok ? 'true' : 'false',
            activeNodeId: 'node-body',
            condLabel: ok ? `σ ← ${sum}` : 'Παράλειψη',
            path: LOOP_BODY_PATH,
            vars: { ...baseVars(), i: i, [`${arrayName}[i]`]: val },
            outputs: [],
            explanation: note,
            arrayState: makeTraversalState({
              arrayName,
              values: displayArr,
              statusFn: (idx) => (idx > n ? 'discarded' : added.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default'),
              pointers: [{ label: 'i', index: i, tone: ok ? 'emerald' : 'rose' }],
              secondaryArrayName: secondaryName,
              secondaryValues: secOutArr.length ? [...secOutArr] : undefined,
              secondaryStatusFn: secOutArr.length && fullLen > n ? (idx) => (idx > n ? 'discarded' : 'default') : undefined,
              statusText: `Τρέχον άθροισμα σ = ${sum}`,
            }),
          });

          steps.push({
            lineIndex: cfg.lines.length - 3,
            stateKind: 'true',
            activeNodeId: 'node-step',
            condLabel: `i ← ${i + inc}`,
            path: LOOP_STEP_PATH,
            vars: { ...baseVars(), i: i + inc },
            outputs: [],
            explanation: `Αύξηση δείκτη i σε ${i + inc}.`,
            arrayState: makeTraversalState({
              arrayName,
              values: displayArr,
              statusFn: (idx) => (idx > n ? 'discarded' : added.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default'),
              secondaryArrayName: secondaryName,
              secondaryValues: secOutArr.length ? [...secOutArr] : undefined,
              secondaryStatusFn: secOutArr.length && fullLen > n ? (idx) => (idx > n ? 'discarded' : 'default') : undefined,
            }),
          });
        }
      }

      steps.push(
        {
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= ${n}: ΨΕΥΔΗΣ`,
          path: P_BACK,
          vars: { ...baseVars(), i: i },
          outputs: [],
          explanation: 'Τέλος επαναλήψεων.',
          arrayState: makeTraversalState({
            arrayName,
            values: displayArr,
            statusFn: (idx) => (idx > n ? 'discarded' : added.has(idx) ? 'found' : 'discarded'),
            secondaryArrayName: secondaryName,
            secondaryValues: secOutArr.length ? [...secOutArr] : undefined,
            secondaryStatusFn: secOutArr.length && fullLen > n ? (idx) => (idx > n ? 'discarded' : 'default') : undefined,
          }),
        },
        {
          lineIndex: cfg.lines.length - 2,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `σ = ${sum}`,
          path: P_EXIT,
          vars: { ...baseVars() },
          outputs: [String(sum)],
          explanation: `ΓΡΑΨΕ σ: Το συνολικό άθροισμα είναι ${sum}.`,
          arrayState: makeTraversalState({
            arrayName,
            values: displayArr,
            statusFn: (idx) => (idx > n ? 'discarded' : added.has(idx) ? 'found' : 'discarded'),
            secondaryArrayName: secondaryName,
            secondaryValues: secOutArr.length ? [...secOutArr] : undefined,
            secondaryStatusFn: secOutArr.length && fullLen > n ? (idx) => (idx > n ? 'discarded' : 'default') : undefined,
          }),
        },
        {
          lineIndex: cfg.lines.length - 1,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: P_END,
          vars: { ...baseVars() },
          outputs: [String(sum)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({
            arrayName,
            values: displayArr,
            statusFn: (idx) => (idx > n ? 'discarded' : added.has(idx) ? 'found' : 'discarded'),
            secondaryArrayName: secondaryName,
            secondaryValues: secOutArr.length ? [...secOutArr] : undefined,
            secondaryStatusFn: secOutArr.length && fullLen > n ? (idx) => (idx > n ? 'discarded' : 'default') : undefined,
          }),
        }
      );
      return steps;
    },
  };
}

const SUM_EXAMPLES: CodeExample[] = [
  makeSumEx({
    id: 'sum-total',
    title: 'Συνολικό άθροισμα πίνακα',
    summary: 'Κλασικός αθροιστής σ ← σ + Α[i] για όλα τα στοιχεία του πίνακα.',
    inputsSpec: [{ name: 'ν', min: 3, max: 5, step: 1 }],
    presets: [
      { label: 'ν = 5', values: { ν: 5 } },
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 3', values: { ν: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Πίνακα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], ν, σ, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
      '    σ ← σ + Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'σ ← 0, i ← 1',
      cond1: 'i <= ν',
      bodyBox: 'σ ← σ + Α[i]',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ σ',
    },
    run(v) {
      const n = Math.max(3, Math.min(5, Math.trunc(v.ν ?? 5)));
      return {
        arrayName: 'Α',
        arr: [12, 8, 15, 5, 20].slice(0, n),
        declaredLen: 5,
        extraVarName: 'ν',
        extraVarVal: n,
        includeFn: () => true,
      };
    },
  }),
  makeSumEx({
    id: 'sum-even-vals',
    title: 'Άθροισμα άρτιων τιμών',
    summary: 'Επιλεκτική άθροιση μόνο όσων στοιχείων έχουν Α[i] MOD 2 = 0.',
    inputsSpec: [{ name: 'Α1', min: 2, max: 15, step: 1 }],
    presets: [
      { label: 'Α1 = 10', values: { Α1: 10 } },
      { label: 'Α1 = 7', values: { Α1: 7 } },
      { label: 'Α1 = 14', values: { Α1: 14 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Άρτιων',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], σ, i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [10, 7, 12, 9, 6]',
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] MOD 2 = 0 ΤΟΤΕ',
      '      σ ← σ + Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Άρτιων',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], σ, i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [${Math.trunc(v.Α1 ?? 10)}, 7, 12, 9, 6]`,
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] MOD 2 = 0 ΤΟΤΕ',
      '      σ ← σ + Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-if-loop',
      prepBox: 'σ ← 0, i ← 1',
      cond1: 'i <= 5',
      cond2: 'Α[i] MOD 2 = 0',
      trueBox: 'σ ← σ + Α[i]',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ σ',
    },
    run(v) {
      const a1 = Math.trunc(v.Α1 ?? 10);
      return {
        arrayName: 'Α',
        arr: [a1, 7, 12, 9, 6],
        includeFn: (val) => val % 2 === 0,
      };
    },
  }),
  makeSumEx({
    id: 'sum-positives',
    title: 'Άθροισμα θετικών στοιχείων',
    summary: 'Πρόσθεση μόνο των Α[i] > 0 αγνοώντας αρνητικούς και μηδενικά στοιχεία.',
    inputsSpec: [{ name: 'Α3', min: -10, max: 15, step: 5 }],
    presets: [
      { label: 'Α3 = 10', values: { Α3: 10 } },
      { label: 'Α3 = -5', values: { Α3: -5 } },
      { label: 'Α3 = 0', values: { Α3: 0 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Θετικών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], σ, i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [8, -4, 10, 0, 12]',
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > 0 ΤΟΤΕ',
      '      σ ← σ + Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Θετικών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], σ, i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [8, -4, ${Math.trunc(v.Α3 ?? 10)}, 0, 12]`,
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > 0 ΤΟΤΕ',
      '      σ ← σ + Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-if-loop',
      prepBox: 'σ ← 0, i ← 1',
      cond1: 'i <= 5',
      cond2: 'Α[i] > 0',
      trueBox: 'σ ← σ + Α[i]',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ σ',
    },
    run(v) {
      const a3 = Math.trunc(v.Α3 ?? 10);
      return {
        arrayName: 'Α',
        arr: [8, -4, a3, 0, 12],
        includeFn: (val) => val > 0,
      };
    },
  }),
  makeSumEx({
    id: 'sum-odd-indices',
    title: 'Άθροισμα περιττών θέσεων',
    summary: 'Άθροιση μόνο των θέσεων 1, 3, 5 με ΜΕ_ΒΗΜΑ 2.',
    inputsSpec: [{ name: 'ν', min: 4, max: 6, step: 1 }],
    presets: [
      { label: 'ν = 6', values: { ν: 6 } },
      { label: 'ν = 5', values: { ν: 5 } },
      { label: 'ν = 4', values: { ν: 4 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Περιττών_Θέσεων',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[6], ν, σ, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν ΜΕ_ΒΗΜΑ 2',
      '    σ ← σ + Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'σ ← 0, i ← 1',
      cond1: 'i <= ν',
      bodyBox: 'σ ← σ + Α[i]',
      stepBox: 'i ← i + 2',
      out: 'ΓΡΑΨΕ σ',
    },
    run(v) {
      const n = Math.max(4, Math.min(6, Math.trunc(v.ν ?? 6)));
      return {
        arrayName: 'Α',
        arr: [10, 50, 20, 60, 30, 70].slice(0, n),
        declaredLen: 6,
        extraVarName: 'ν',
        extraVarVal: n,
        stepMode: 'odd-idx',
        includeFn: () => true,
      };
    },
  }),
  makeSumEx({
    id: 'sum-threshold',
    title: 'Άθροισμα όσων >= όριο',
    summary: 'Πρόσθεση στοιχείων που υπερβαίνουν ή ισούνται με δοσμένο όριο.',
    inputsSpec: [{ name: 'όριο', min: 10, max: 30, step: 5 }],
    presets: [
      { label: 'όριο = 20', values: { όριο: 20 } },
      { label: 'όριο = 10', values: { όριο: 10 } },
      { label: 'όριο = 25', values: { όριο: 25 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Υπό_Συνθήκη',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], όριο, σ, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ όριο',
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] >= όριο ΤΟΤΕ',
      '      σ ← σ + Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-if-loop',
      input: 'ΔΙΑΒΑΣΕ όριο',
      prepBox: 'σ ← 0, i ← 1',
      cond1: 'i <= 5',
      cond2: 'Α[i] >= όριο',
      trueBox: 'σ ← σ + Α[i]',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ σ',
    },
    run(v) {
      const lim = Math.trunc(v.όριο ?? 20);
      return {
        arrayName: 'Α',
        arr: [15, 25, 10, 30, 20],
        extraVarName: 'όριο',
        extraVarVal: lim,
        includeFn: (val) => val >= lim,
      };
    },
  }),
  makeSumEx({
    id: 'sum-dot-product',
    title: 'Εσωτερικό γινόμενο Α[i]*Β[i]',
    summary: 'Άθροισμα γινομένων παράλληλων πινάκων (π.χ. ποσότητα × τιμή = τζίρος).',
    inputsSpec: [{ name: 'ν', min: 3, max: 5, step: 1 }],
    presets: [
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 5', values: { ν: 5 } },
      { label: 'ν = 3', values: { ν: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Συνολικό_Κόστος',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Π[5], Τ[5], ν, σ, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
      '    σ ← σ + Π[i] * Τ[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'σ ← 0, i ← 1',
      cond1: 'i <= ν',
      bodyBox: 'σ ← σ + Π[i] * Τ[i]',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ σ',
    },
    run(v) {
      const n = Math.max(3, Math.min(5, Math.trunc(v.ν ?? 4)));
      return {
        arrayName: 'Π',
        arr: [2, 3, 1, 4, 2].slice(0, n),
        declaredLen: 5,
        secondaryName: 'Τ',
        secondaryArr: [10, 5, 20, 4, 15].slice(0, n),
        extraVarName: 'ν',
        extraVarVal: n,
        includeFn: () => true,
        transformFn(val, sVal, acc) {
          const nextAcc = acc + val * sVal;
          return { nextAcc, note: `Προσθήκη ${val} * ${sVal} = ${val * sVal} → σ = ${nextAcc}.` };
        },
      };
    },
  }),
  makeSumEx({
    id: 'sum-prefix-array',
    title: 'Πίνακας μερικών αθροισμάτων',
    summary: 'Κατασκευή πίνακα Σ όπου Σ[i] είναι το σωρευτικό άθροισμα των πρώτων i στοιχείων του Α.',
    inputsSpec: [{ name: 'ν', min: 3, max: 5, step: 1 }],
    presets: [
      { label: 'ν = 5', values: { ν: 5 } },
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 3', values: { ν: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μερικά_Αθροίσματα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], Σ[5], ν, σ, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
      '    σ ← σ + Α[i]',
      '    Σ[i] ← σ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Σ[ν]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'σ ← 0, i ← 1',
      cond1: 'i <= ν',
      bodyBox: 'σ←σ+Α[i], Σ[i]←σ',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ Σ[ν]',
    },
    run(v) {
      const n = Math.max(3, Math.min(5, Math.trunc(v.ν ?? 5)));
      return {
        arrayName: 'Α',
        arr: [5, 10, 3, 7, 15].slice(0, n),
        declaredLen: 5,
        secondaryName: 'Σ',
        secondaryArr: Array(n).fill(0),
        extraVarName: 'ν',
        extraVarVal: n,
        includeFn: () => true,
        transformFn(val, _s, acc) {
          const nextAcc = acc + val;
          return { nextAcc, secOut: nextAcc, note: `σ = ${nextAcc}, Σ[i] ← ${nextAcc}.` };
        },
      };
    },
  }),
  {
    id: 'sum-while-budget',
    title: 'Άθροισμα ΟΣΟ δεν ξεπερνά όριο',
    summary: 'Πρόσθεση στοιχείων πίνακα έως ότου το άθροισμα φτάσει ή υπερβεί διαθέσιμο όριο.',
    inputsSpec: [{ name: 'όριο', min: 15, max: 45, step: 5 }],
    presets: [
      { label: 'όριο = 25', values: { όριο: 25 } },
      { label: 'όριο = 40', values: { όριο: 40 } },
      { label: 'όριο = 15', values: { όριο: 15 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Με_Όριο',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], όριο, σ, i',
      '  ΛΟΓΙΚΕΣ: στοπ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ όριο',
      '  σ ← 0',
      '  i ← 1',
      '  στοπ ← ΨΕΥΔΗΣ',
      '  ΟΣΟ i <= 5 ΚΑΙ ΟΧΙ στοπ ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ σ + Α[i] <= όριο ΤΟΤΕ',
      '      σ ← σ + Α[i]',
      '      i ← i + 1',
      '    ΑΛΛΙΩΣ',
      '      στοπ ← ΑΛΗΘΗΣ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'while-loop',
      input: 'ΔΙΑΒΑΣΕ όριο',
      prepBox: 'σ←0, i←1, στοπ←ΨΕΥΔΗΣ',
      cond1: 'i<=5 ΚΑΙ ΟΧΙ στοπ',
      bodyBox: 'ΑΝ σ+Α[i]<=όριο: σ←σ+Α[i]',
      stepBox: 'i←i+1 / στοπ←ΑΛΗΘΗΣ',
      out: 'ΓΡΑΨΕ σ',
    },
    buildSteps(values) {
      const lim = Math.trunc(values.όριο ?? 25);
      const arr = [10, 12, 8, 15, 20];
      let sum = 0;
      let i = 1;
      let stop = false;
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { όριο: '?', σ: '?', i: '?', στοπ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `όριο = ${lim}`,
          path: LOOP_INPUT_PATH,
          vars: { όριο: lim, σ: '?', i: '?', στοπ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ όριο = ${lim}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr }),
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'σ←0, i←1, στοπ←ΨΕΥΔΗΣ',
          path: LOOP_PREP_PATH,
          vars: { όριο: lim, σ: 0, i: 1, στοπ: 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: 'σ ← 0, i ← 1, στοπ ← ΨΕΥΔΗΣ (ασφαλής διακοπή χωρίς κίνδυνο εκτός ορίων).',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, activeIndex: 1 }),
        },
      ];

      while (i <= 5 && !stop) {
        steps.push({
          lineIndex: 9,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i=${i}<=5 ΚΑΙ ΟΧΙ στοπ`,
          path: i === 1 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { όριο: lim, σ: sum, i: i, 'Α[i]': arr[i - 1], στοπ: 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: `i = ${i} <= 5 ΚΑΙ ΟΧΙ στοπ → ΑΛΗΘΗΣ. Είσοδος για έλεγχο σ + Α[${i}].`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? 'compare' : idx < i ? 'found' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        if (sum + arr[i - 1] <= lim) {
          sum += arr[i - 1];
          steps.push({
            lineIndex: 11,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: `σ ← ${sum}`,
            path: LOOP_BODY_PATH,
            vars: { όριο: lim, σ: sum, i: i, στοπ: 'ΨΕΥΔΗΣ' },
            outputs: [],
            explanation: `ΑΝ σ + Α[${i}] <= ${lim} → ΑΛΗΘΗΣ. σ ← ${sum}.`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (idx <= i ? 'found' : 'default'),
              pointers: [{ label: 'i', index: i, tone: 'emerald' }],
            }),
          });
          i += 1;
          steps.push({
            lineIndex: 12,
            stateKind: 'true',
            activeNodeId: 'node-step',
            condLabel: `i ← ${i}`,
            path: LOOP_STEP_PATH,
            vars: { όριο: lim, σ: sum, i: i, στοπ: 'ΨΕΥΔΗΣ' },
            outputs: [],
            explanation: `i ← ${i}.`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (idx < i ? 'found' : 'default'),
            }),
          });
        } else {
          steps.push({
            lineIndex: 10,
            stateKind: 'false',
            activeNodeId: 'node-body',
            condLabel: `${sum}+${arr[i - 1]} > ${lim}`,
            path: LOOP_BODY_PATH,
            vars: { όριο: lim, σ: sum, i: i, 'Α[i]': arr[i - 1], στοπ: 'ΨΕΥΔΗΣ' },
            outputs: [],
            explanation: `ΑΝ ${sum} + ${arr[i - 1]} = ${sum + arr[i - 1]} <= ${lim} → ΨΕΥΔΗΣ (υπέρβαση ορίου).`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (idx === i ? 'discarded' : idx < i ? 'found' : 'default'),
              pointers: [{ label: 'i', index: i, tone: 'rose' }],
            }),
          });
          stop = true;
          steps.push({
            lineIndex: 14,
            stateKind: 'false',
            activeNodeId: 'node-step',
            condLabel: 'στοπ ← ΑΛΗΘΗΣ',
            path: LOOP_STEP_PATH,
            vars: { όριο: lim, σ: sum, i: i, στοπ: 'ΑΛΗΘΗΣ' },
            outputs: [],
            explanation: 'ΑΛΛΙΩΣ: στοπ ← ΑΛΗΘΗΣ (διακοπή πριν ξεπεράσει το όριο).',
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (idx < i ? 'found' : 'discarded'),
            }),
          });
        }
      }

      steps.push(
        {
          lineIndex: 9,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: stop ? 'ΟΧΙ στοπ: ΨΕΥΔΗΣ' : 'i = 6 <= 5: ΨΕΥΔΗΣ',
          path: LOOP_COND_BACK_PATH,
          vars: { όριο: lim, σ: sum, i: i, στοπ: stop ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: stop
            ? `Η σημαία στοπ έγινε ΑΛΗΘΗΣ → έξοδος από την ΟΣΟ πριν ξεπεράσει το όριο!`
            : 'Ολοκληρώθηκαν όλα τα στοιχεία.',
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx < i ? 'found' : 'discarded'),
          }),
        },
        {
          lineIndex: 17,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `σ = ${sum}`,
          path: LOOP_EXIT_PATH,
          vars: { όριο: lim, σ: sum },
          outputs: [String(sum)],
          explanation: `ΓΡΑΨΕ σ: ${sum}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx < i ? 'found' : 'discarded') }),
        },
        {
          lineIndex: 18,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { σ: sum },
          outputs: [String(sum)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx < i ? 'found' : 'discarded') }),
        }
      );
      return steps;
    },
  },
];

export const ARRAY_SUM_UNIT: UnitContent = {
  id: 'array-sum',
  shortTitle: 'Άθροισμα τιμών',
  title: 'Άθροισμα Τιμών Πίνακα',
  subtitle:
    'Υπολογισμός ολικού, επιλεκτικού (υπό συνθήκη), εναλλασσόμενου (ΜΕ_ΒΗΜΑ) και σωρευτικού αθροίσματος στοιχείων πίνακα.',
  syntaxTitle: '1. Πρότυπος Αλγόριθμος Αθροίσματος Πίνακα',
  syntaxCode: `σ ← 0
ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν
  σ ← σ + Α[i]
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
ΓΡΑΨΕ σ`,
  syntaxDescription:
    'Η μεταβλητή-αθροιστής σ μηδενίζεται ΥΠΟΧΡΕΩΤΙΚΑ πριν από την έναρξη της επανάληψης. Σε κάθε επανάληψη προστίθεται το στοιχείο Α[i] στο μέχρι τότε άθροισμα σ.',
  secondaryTheory: {
    title: '2. Παραλλαγές Αθροίσματος στις Πανελλαδικές',
    headers: ['Περίπτωση', 'Κώδικας ΓΛΩΣΣΑ', 'Σημείωση'],
    rows: [
      { cells: ['Συνολικό άθροισμα', 'σ ← σ + Α[i]', 'σ ← 0 πριν τον βρόχο'], monoColumns: [1] },
      { cells: ['Επιλεκτικό άθροισμα', 'ΑΝ Α[i] > 0 ΤΟΤΕ ... σ ← σ + Α[i] ... ΤΕΛΟΣ_ΑΝ', 'Συνδυάζεται με δομή επιλογής ΑΝ'], monoColumns: [1] },
      { cells: ['Εσωτερικό γινόμενο', 'σ ← σ + Π[i] * Τ[i]', 'Π.χ. ποσότητα × τιμή μονάδας'], monoColumns: [1] },
      { cells: ['Άθροισμα μέχρι όριο', 'ΟΣΟ i<=Ν ΚΑΙ ΟΧΙ στοπ (με ΑΝ εντός)', 'Ασφαλής πρόληψη υπέρβασης ορίου χωρίς Α[Ν+1]'], monoColumns: [1] },
      { cells: ['Συχνότητα / Κατανομή', 'ΣΥΧ[Β[i]] ← ΣΥΧ[Β[i]] + 1', 'Μηδενισμός του ΣΥΧ πριν τον βρόχο'], monoColumns: [1] },
    ],
  },
  examples: SUM_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Αρχικοποίηση του αθροιστή ΜΕΣΑ στον βρόχο',
      description: 'Αν γράψουμε «σ ← 0» μέσα στη ΓΙΑ, το άθροισμα χάνεται σε κάθε επανάληψη και μένει μόνο το τελευταίο στοιχείο.',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  σ ← 0\n  σ ← σ + Α[i]\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `σ ← 0\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  σ ← σ + Α[i]\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: Ξεχασμένη αρχικοποίηση σ ← 0',
      description: 'Στη ΓΛΩΣΣΑ οι μεταβλητές δεν μηδενίζονται αυτόματα. Το «σ ← σ + Α[i]» χωρίς «σ ← 0» αποτελεί λογικό σφάλμα.',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  σ ← σ + Α[i]  ! Το σ δεν αρχικοποιήθηκε\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `σ ← 0\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  σ ← σ + Α[i]\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 3: σ ← σ + i αντί σ ← σ + Α[i]',
      description: 'Πολύ συχνό λάθος βιασύνης: προστίθεται ο δείκτης θέσης i (1+2+3+...) αντί της τιμής Α[i]!',
      badCode: `σ ← σ + i`,
      goodCode: `σ ← σ + Α[i]`,
    },
    {
      title: 'Παγίδα 4: Λάθος τύπος μεταβλητής αθροιστή σε πραγματικούς',
      description: 'Αν ο πίνακας Α είναι ΠΡΑΓΜΑΤΙΚΕΣ (π.χ. ποσά, θερμοκρασίες), τότε και το σ πρέπει να δηλωθεί ΠΡΑΓΜΑΤΙΚΕΣ.',
      badCode: `ΑΚΕΡΑΙΕΣ: σ\nΠΡΑΓΜΑΤΙΚΕΣ: Α[10]`,
      goodCode: `ΠΡΑΓΜΑΤΙΚΕΣ: Α[10], σ`,
    },
    {
      title: 'Παγίδα 5: Έμμεση δεικτοδότηση χωρίς προηγούμενο μηδενισμό του ΣΥΧ',
      description: 'Όταν μετράμε συχνότητες εμφάνισης (π.χ. ψήφων 1..5) με ΣΥΧ[Α[i]] ← ΣΥΧ[Α[i]] + 1, αν ξεχάσουμε να μηδενίσουμε πρώτα τον ΣΥΧ, οι μετρητές ξεκινούν από τυχαίες τιμές.',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΣΥΧ[Α[i]] ← ΣΥΧ[Α[i]] + 1\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ κ ΑΠΟ 1 ΜΕΧΡΙ 5\n  ΣΥΧ[κ] ← 0\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΣΥΧ[Α[i]] ← ΣΥΧ[Α[i]] + 1\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
  ],
};
