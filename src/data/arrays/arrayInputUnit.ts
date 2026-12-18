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

function makeForInputEx(cfg: {
  id: string;
  title: string;
  summary: string;
  inputsSpec: CodeExample['inputsSpec'];
  presets: CodeExample['presets'];
  lines: string[];
  labels: CodeExample['labels'];
  run: (values: Record<string, number>) => {
    n: number;
    declaredLen?: number;
    arrayName: string;
    initArr: Array<number | string>;
    stepValues: Array<{ val: number; note: string }>;
    outText: string;
  };
}): CodeExample {
  return {
    id: cfg.id,
    title: cfg.title,
    summary: cfg.summary,
    inputsSpec: cfg.inputsSpec,
    presets: cfg.presets,
    lines: cfg.lines,
    labels: cfg.labels,
    buildSteps(values) {
      const { n, declaredLen, arrayName, initArr, stepValues, outText } = cfg.run(values);
      const totalLen = Math.max(declaredLen ?? initArr.length, initArr.length);
      const arr: Array<number | string> = [...initArr];
      while (arr.length < totalLen) arr.push('—');
      const hasInputNode = Boolean(cfg.labels.input && cfg.labels.input.trim());
      const startIdx = Math.max(0, cfg.lines.findIndex((l) => l.trim() === 'ΑΡΧΗ'));
      const inputIdx = hasInputNode
        ? Math.max(0, cfg.lines.findIndex((l) => l.trim().startsWith('ΔΙΑΒΑΣΕ ')))
        : -1;
      const forIdx = Math.max(0, cfg.lines.findIndex((l) => l.trim().startsWith('ΓΙΑ ')));
      const endLoopIdx = Math.max(
        forIdx + 2,
        cfg.lines.findIndex((l) => l.trim().startsWith('ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ'))
      );
      const bodyIdx = endLoopIdx - 1;
      const outIdx = cfg.lines.length - 2;
      const endIdx = cfg.lines.length - 1;

      const steps: SimStep[] = [
        {
          lineIndex: startIdx,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { ...(hasInputNode ? { ν: '?' } : {}), i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Εκκίνηση καταχώρισης στον πίνακα.',
          arrayState: makeTraversalState({ arrayName, values: [...arr], statusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
        },
        ...(hasInputNode && inputIdx >= 0
          ? [
              {
                lineIndex: inputIdx,
                stateKind: 'neutral' as const,
                activeNodeId: 'node-input',
                condLabel: `ν = ${n}`,
                path: LOOP_INPUT_PATH,
                vars: { ν: n, i: '?' },
                outputs: [],
                explanation: `ΔΙΑΒΑΣΕ ν: Θα συμπληρωθούν ${n} θέσεις του πίνακα.`,
                arrayState: makeTraversalState({ arrayName, values: [...arr], statusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
              },
            ]
          : []),
        {
          lineIndex: forIdx,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'i ← 1',
          path: hasInputNode ? LOOP_PREP_PATH : LOOP_START_TO_PREP_PATH,
          vars: { ...(hasInputNode ? { ν: n } : {}), i: 1 },
          outputs: [],
          explanation: 'Αρχικοποίηση δείκτη i ← 1.',
          arrayState: makeTraversalState({ arrayName, values: [...arr], statusFn: (idx) => (idx > n ? 'discarded' : idx === 1 ? 'active' : 'default'), pointers: [{ label: 'i', index: 1, tone: 'sky' }] }),
        },
      ];

      for (let i = 1; i <= n; i++) {
        steps.push({
          lineIndex: forIdx,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= ${n}`,
          path: i === 1 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { ν: n, i: i },
          outputs: [],
          explanation: `Έλεγχος ${i} <= ${n} → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName,
            values: [...arr],
            statusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'active' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        arr[i - 1] = stepValues[i - 1].val;
        steps.push({
          lineIndex: bodyIdx,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `${arrayName}[${i}] ← ${arr[i - 1]}`,
          path: LOOP_BODY_PATH,
          vars: { ν: n, i: i, [`${arrayName}[i]`]: arr[i - 1] },
          outputs: [],
          explanation: stepValues[i - 1].note,
          arrayState: makeTraversalState({
            arrayName,
            values: [...arr],
            statusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'found' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'emerald' }],
            statusText: `Καταχωρήθηκε ${arrayName}[${i}] = ${arr[i - 1]}`,
          }),
        });
        steps.push({
          lineIndex: endLoopIdx,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: LOOP_STEP_PATH,
          vars: { ν: n, i: i + 1 },
          outputs: [],
          explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Αύξηση i σε ${i + 1}.`,
          arrayState: makeTraversalState({
            arrayName,
            values: [...arr],
            statusFn: (idx) => (idx > n ? 'discarded' : idx <= i ? 'sorted' : 'default'),
          }),
        });
      }

      steps.push(
        {
          lineIndex: forIdx,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: `i = ${n + 1} <= ${n}: ΨΕΥΔΗΣ`,
          path: LOOP_COND_BACK_PATH,
          vars: { ν: n, i: n + 1 },
          outputs: [],
          explanation: 'Ο πίνακας συμπληρώθηκε πλήρως.',
          arrayState: makeTraversalState({ arrayName, values: [...arr], statusFn: (idx) => (idx > n ? 'discarded' : 'sorted') }),
        },
        {
          lineIndex: outIdx,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος',
          path: LOOP_EXIT_PATH,
          vars: { ν: n },
          outputs: [outText],
          explanation: `ΓΡΑΨΕ: ${outText}.`,
          arrayState: makeTraversalState({ arrayName, values: [...arr], statusFn: (idx) => (idx > n ? 'discarded' : 'sorted') }),
        },
        {
          lineIndex: endIdx,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { ν: n },
          outputs: [outText],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName, values: [...arr], statusFn: (idx) => (idx > n ? 'discarded' : 'sorted') }),
        }
      );
      return steps;
    },
  };
}

const INPUT_EXAMPLES: CodeExample[] = [
  makeForInputEx({
    id: 'inp-read-seq',
    title: 'Σειριακή είσοδος ΔΙΑΒΑΣΕ',
    summary: 'Κλασική ανάγνωση ν στοιχείων από το πληκτρολόγιο στις θέσεις του πίνακα Α[ν].',
    inputsSpec: [{ name: 'ν', min: 3, max: 5, step: 1 }],
    presets: [
      { label: 'ν = 5', values: { ν: 5 } },
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 3', values: { ν: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Είσοδος_Πίνακα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], ν, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
      '    ΔΙΑΒΑΣΕ Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[1], Α[ν]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'i ← 1',
      cond1: 'i <= ν',
      bodyBox: 'ΔΙΑΒΑΣΕ Α[i]',
      bodyShape: 'parallelogram',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ Α[1], Α[ν]',
    },
    run(v) {
      const n = Math.max(3, Math.min(5, Math.trunc(v.ν ?? 5)));
      const src = [14, 27, 9, 31, 18].slice(0, n);
      return {
        n,
        declaredLen: 5,
        arrayName: 'Α',
        initArr: src.map(() => '?'),
        stepValues: src.map((val, idx) => ({ val, note: `ΔΙΑΒΑΣΕ Α[${idx + 1}]: Διαβάστηκε η τιμή ${val}.` })),
        outText: `${src[0]} ${src[n - 1]}`,
      };
    },
  }),
  makeForInputEx({
    id: 'inp-init-const',
    title: 'Αρχικοποίηση με σταθερή τιμή',
    summary: 'Μηδενισμός ή αρχικοποίηση όλων των θέσεων με τιμή κ (π.χ. πίνακας συχνοτήτων).',
    inputsSpec: [{ name: 'κ', min: 0, max: 10, step: 1 }],
    presets: [
      { label: 'κ = 0', values: { κ: 0 } },
      { label: 'κ = 1', values: { κ: 1 } },
      { label: 'κ = 5', values: { κ: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αρχικοποίηση_Σταθερά',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], κ, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ κ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    Α[i] ← κ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[5]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ κ',
      prepBox: 'i ← 1',
      cond1: 'i <= 5',
      bodyBox: 'Α[i] ← κ',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ Α[5]',
    },
    run(v) {
      const k = Math.trunc(v.κ ?? 0);
      return {
        n: 5,
        arrayName: 'Α',
        initArr: Array(5).fill('?'),
        stepValues: Array.from({ length: 5 }, (_, idx) => ({
          val: k,
          note: `Α[${idx + 1}] ← ${k}: Ορίστηκε η σταθερή τιμή ${k}.`,
        })),
        outText: String(k),
      };
    },
  }),
  makeForInputEx({
    id: 'inp-formula-fill',
    title: 'Καταχώριση με τύπο (i * β)',
    summary: 'Παραγωγή στοιχείων πίνακα βάσει του δείκτη i: Α[i] ← i * β.',
    inputsSpec: [{ name: 'β', min: 2, max: 5, step: 1 }],
    presets: [
      { label: 'β = 3', values: { β: 3 } },
      { label: 'β = 2', values: { β: 2 } },
      { label: 'β = 5', values: { β: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Πολλαπλάσια_Πίνακα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], β, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ β',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    Α[i] ← i * β',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[5]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ β',
      prepBox: 'i ← 1',
      cond1: 'i <= 5',
      bodyBox: 'Α[i] ← i * β',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ Α[5]',
    },
    run(v) {
      const b = Math.trunc(v.β ?? 3);
      return {
        n: 5,
        arrayName: 'Α',
        initArr: Array(5).fill('?'),
        stepValues: Array.from({ length: 5 }, (_, idx) => ({
          val: (idx + 1) * b,
          note: `Α[${idx + 1}] ← ${idx + 1} * ${b} = ${(idx + 1) * b}.`,
        })),
        outText: String(5 * b),
      };
    },
  }),
  {
    id: 'inp-validated-grade',
    title: 'Έλεγχος εγκυρότητας εισόδου',
    summary: 'Καταχώριση 4 βαθμών [0..20] απορρίπτοντας λανθασμένη τιμή με ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ.',
    inputsSpec: [{ name: 'β1', min: -3, max: 22, step: 1 }],
    presets: [
      { label: 'β1 = 22 (λάθος → 18)', values: { β1: 22 } },
      { label: 'β1 = 15 (έγκυρο)', values: { β1: 15 } },
      { label: 'β1 = -2 (λάθος → 12)', values: { β1: -2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έγκυροι_Βαθμοί',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Β[4], i',
      'ΑΡΧΗ',
      '  ! Εισαγωγή έγκυρων τιμών [0..20]',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
      '      ΔΙΑΒΑΣΕ Β[i]',
      '    ΜΕΧΡΙΣ_ΟΤΟΥ Β[i] >= 0 ΚΑΙ Β[i] <= 20',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Β[1], Β[4]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-repeat-loop',
      prepBox: 'i ← 1',
      cond1: 'i <= 4',
      bodyBox: 'ΔΙΑΒΑΣΕ Β[i]',
      bodyShape: 'parallelogram',
      cond2: 'Β[i] >= 0 ΚΑΙ\nΒ[i] <= 20',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ Β[1], Β[4]',
    },
    buildSteps(values) {
      const b1 = Math.trunc(values.β1 ?? 22);
      const valid1 = b1 >= 0 && b1 <= 20;
      const fixed1 = b1 < 0 ? 12 : 18;
      const rest = [17, 14, 19];
      const arr: Array<number | string> = ['?', '?', '?', '?'];

      const FR_START: Array<[number, number]> = [[225, 23]];
      const FR_PREP: Array<[number, number]> = [[225, 23], [225, 72]];
      const FR_COND_ENTRY: Array<[number, number]> = [[225, 72], [225, 146]];
      const FR_COND_BACK: Array<[number, number]> = [
        [225, 406],
        [225, 448],
        [42, 448],
        [42, 104],
        [225, 104],
        [225, 146],
      ];
      const FR_BODY: Array<[number, number]> = [[225, 146], [225, 232]];
      const FR_COND2: Array<[number, number]> = [[225, 232], [225, 312]];
      const FR_RETRY_BODY: Array<[number, number]> = [
        [225, 312],
        [82, 312],
        [82, 200],
        [225, 200],
        [225, 232],
      ];
      const FR_STEP: Array<[number, number]> = [[225, 312], [225, 406]];
      const FR_EXIT: Array<[number, number]> = [
        [225, 146],
        [398, 146],
        [398, 474],
        [225, 474],
        [225, 514],
      ];
      const FR_END: Array<[number, number]> = [[225, 514], [225, 572]];

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: FR_START,
          vars: { i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Β', values: [...arr] }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'i ← 1',
          path: FR_PREP,
          vars: { i: 1 },
          outputs: [],
          explanation: 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4: i ← 1.',
          arrayState: makeTraversalState({ arrayName: 'Β', values: [...arr], activeIndex: 1 }),
        },
      ];

      // First element shows rejection loop when invalid
      steps.push({
        lineIndex: 5,
        stateKind: 'true',
        activeNodeId: 'node-cond',
        condLabel: 'i = 1 <= 4',
        path: FR_COND_ENTRY,
        vars: { i: 1 },
        outputs: [],
        explanation: 'Έλεγχος 1 <= 4 → ΑΛΗΘΗΣ.',
        arrayState: makeTraversalState({ arrayName: 'Β', values: [...arr], activeIndex: 1 }),
      });
      arr[0] = b1;
      steps.push({
        lineIndex: 7,
        stateKind: 'neutral',
        activeNodeId: 'node-body',
        condLabel: `ΔΙΑΒΑΣΕ Β[1] = ${b1}`,
        path: FR_BODY,
        vars: { i: 1, 'Β[1]': b1 },
        outputs: [],
        explanation: `ΔΙΑΒΑΣΕ Β[1]: Δίνεται η τιμή ${b1}.`,
        arrayState: makeTraversalState({
          arrayName: 'Β',
          values: [...arr],
          statusFn: (idx) => (idx === 1 ? 'active' : 'default'),
          pointers: [{ label: 'i', index: 1, tone: 'sky' }],
        }),
      });
      steps.push({
        lineIndex: 8,
        stateKind: valid1 ? 'true' : 'false',
        activeNodeId: 'node-cond2',
        condLabel: valid1 ? `${b1} έγκυρο: ΑΛΗΘΗΣ` : `${b1} εκτός ορίων: ΨΕΥΔΗΣ`,
        path: FR_COND2,
        vars: { i: 1, 'Β[1]': b1 },
        outputs: [],
        explanation: valid1
          ? `ΜΕΧΡΙΣ_ΟΤΟΥ 0 <= ${b1} <= 20 → ΑΛΗΘΗΣ (έξοδος από τον εσωτερικό βρόχο).`
          : `ΜΕΧΡΙΣ_ΟΤΟΥ 0 <= ${b1} <= 20 → ΨΕΥΔΗΣ! Επιστροφή για νέα ανάγνωση του Β[1].`,
        arrayState: makeTraversalState({
          arrayName: 'Β',
          values: [...arr],
          statusFn: (idx) => (idx === 1 ? (valid1 ? 'found' : 'discarded') : 'default'),
          pointers: [{ label: 'i', index: 1, tone: valid1 ? 'emerald' : 'rose' }],
        }),
      });
      if (!valid1) {
        arr[0] = fixed1;
        steps.push({
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-body',
          condLabel: `Νέα είσοδος: Β[1] = ${fixed1}`,
          path: FR_RETRY_BODY,
          vars: { i: 1, 'Β[1]': fixed1 },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ Β[1]: Επανάληψη εισόδου, δίνεται ${fixed1}.`,
          arrayState: makeTraversalState({
            arrayName: 'Β',
            values: [...arr],
            statusFn: (idx) => (idx === 1 ? 'active' : 'default'),
            pointers: [{ label: 'i', index: 1, tone: 'sky' }],
          }),
        });
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-cond2',
          condLabel: `${fixed1} έγκυρο: ΑΛΗΘΗΣ`,
          path: FR_COND2,
          vars: { i: 1, 'Β[1]': fixed1 },
          outputs: [],
          explanation: `ΜΕΧΡΙΣ_ΟΤΟΥ 0 <= ${fixed1} <= 20 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Β',
            values: [...arr],
            statusFn: (idx) => (idx === 1 ? 'found' : 'default'),
            pointers: [{ label: 'i', index: 1, tone: 'emerald' }],
          }),
        });
      }
      steps.push({
        lineIndex: 9,
        stateKind: 'true',
        activeNodeId: 'node-step',
        condLabel: 'i ← 2',
        path: FR_STEP,
        vars: { i: 2 },
        outputs: [],
        explanation: 'Αύξηση i σε 2.',
        arrayState: makeTraversalState({ arrayName: 'Β', values: [...arr], statusFn: (idx) => (idx === 1 ? 'sorted' : 'default') }),
      });

      for (let i = 2; i <= 4; i++) {
        steps.push({
          lineIndex: 5,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= 4`,
          path: FR_COND_BACK,
          vars: { i: i },
          outputs: [],
          explanation: `Έλεγχος ${i} <= 4 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Β',
            values: [...arr],
            statusFn: (idx) => (idx === i ? 'active' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        arr[i - 1] = rest[i - 2];
        steps.push({
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-body',
          condLabel: `ΔΙΑΒΑΣΕ Β[${i}] = ${arr[i - 1]}`,
          path: FR_BODY,
          vars: { i: i, [`Β[${i}]`]: arr[i - 1] },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ Β[${i}] = ${arr[i - 1]}.`,
          arrayState: makeTraversalState({
            arrayName: 'Β',
            values: [...arr],
            statusFn: (idx) => (idx === i ? 'active' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-cond2',
          condLabel: `${arr[i - 1]} έγκυρο: ΑΛΗΘΗΣ`,
          path: FR_COND2,
          vars: { i: i, [`Β[${i}]`]: arr[i - 1] },
          outputs: [],
          explanation: `ΜΕΧΡΙΣ_ΟΤΟΥ 0 <= ${arr[i - 1]} <= 20 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Β',
            values: [...arr],
            statusFn: (idx) => (idx === i ? 'found' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'emerald' }],
          }),
        });
        steps.push({
          lineIndex: 9,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: FR_STEP,
          vars: { i: i + 1 },
          outputs: [],
          explanation: `Αύξηση i σε ${i + 1}.`,
          arrayState: makeTraversalState({ arrayName: 'Β', values: [...arr], statusFn: (idx) => (idx <= i ? 'sorted' : 'default') }),
        });
      }

      const outText = `${arr[0]} ${arr[3]}`;
      steps.push(
        {
          lineIndex: 5,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'i = 5 <= 4: ΨΕΥΔΗΣ',
          path: FR_COND_BACK,
          vars: { i: 5 },
          outputs: [],
          explanation: 'Τερματισμός.',
          arrayState: makeTraversalState({ arrayName: 'Β', values: [...arr], statusFn: () => 'sorted' }),
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος',
          path: FR_EXIT,
          vars: { 'Β[1]': arr[0], 'Β[4]': arr[3] },
          outputs: [outText],
          explanation: `ΓΡΑΨΕ Β[1], Β[4]: ${outText}.`,
          arrayState: makeTraversalState({ arrayName: 'Β', values: [...arr], statusFn: () => 'sorted' }),
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: FR_END,
          vars: { 'Β[1]': arr[0], 'Β[4]': arr[3] },
          outputs: [outText],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Β', values: [...arr], statusFn: () => 'sorted' }),
        }
      );
      return steps;
    },
  },
  {
    id: 'inp-reverse-fill',
    title: 'Αντίστροφη καταχώριση',
    summary: 'Γέμισμα πίνακα από τη θέση ν προς τη θέση 1 (π.χ. αποθήκευση ψηφίων αριθμού).',
    inputsSpec: [{ name: 'ν', min: 3, max: 5, step: 1 }],
    presets: [
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 5', values: { ν: 5 } },
      { label: 'ν = 3', values: { ν: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αντίστροφο_Γέμισμα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], ν, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  ΓΙΑ i ΑΠΟ ν ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -1',
      '    ΔΙΑΒΑΣΕ Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[1]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'i ← ν',
      cond1: 'i >= 1',
      bodyBox: 'ΔΙΑΒΑΣΕ Α[i]',
      bodyShape: 'parallelogram',
      stepBox: 'i ← i - 1',
      out: 'ΓΡΑΨΕ Α[1]',
    },
    buildSteps(values) {
      const n = Math.max(3, Math.min(5, Math.trunc(values.ν ?? 4)));
      const src = [50, 40, 30, 20, 10];
      const arr: Array<number | string> = Array.from({ length: 5 }, (_, idx) => (idx < n ? '?' : '—'));
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { ν: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], statusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `ν = ${n}`,
          path: LOOP_INPUT_PATH,
          vars: { ν: n, i: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν = ${n}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], statusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: `i ← ${n}`,
          path: LOOP_PREP_PATH,
          vars: { ν: n, i: n },
          outputs: [],
          explanation: `Εκκίνηση από το τέλος i = ${n}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], statusFn: (idx) => (idx > n ? 'discarded' : idx === n ? 'active' : 'default'), pointers: [{ label: 'i', index: n, tone: 'sky' }] }),
        },
      ];

      for (let i = n; i >= 1; i--) {
        steps.push({
          lineIndex: 5,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} >= 1`,
          path: i === n ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { ν: n, i: i },
          outputs: [],
          explanation: `Έλεγχος ${i} >= 1 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'active' : idx > i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        arr[i - 1] = src[n - i];
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Α[${i}] ← ${arr[i - 1]}`,
          path: LOOP_BODY_PATH,
          vars: { ν: n, i: i, 'Α[i]': arr[i - 1] },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ Α[${i}]: Αποθηκεύτηκε το ${arr[i - 1]}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'found' : idx > i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'emerald' }],
          }),
        });
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i - 1}`,
          path: LOOP_STEP_PATH,
          vars: { ν: n, i: i - 1 },
          outputs: [],
          explanation: `ΜΕ_ΒΗΜΑ -1: i = ${i - 1}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], statusFn: (idx) => (idx > n ? 'discarded' : idx >= i ? 'sorted' : 'default') }),
        });
      }

      steps.push(
        {
          lineIndex: 5,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'i = 0 >= 1: ΨΕΥΔΗΣ',
          path: LOOP_COND_BACK_PATH,
          vars: { ν: n, i: 0 },
          outputs: [],
          explanation: 'Τέλος.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], statusFn: (idx) => (idx > n ? 'discarded' : 'sorted') }),
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Α[1] = ${arr[0]}`,
          path: LOOP_EXIT_PATH,
          vars: { 'Α[1]': arr[0] },
          outputs: [String(arr[0])],
          explanation: `ΓΡΑΨΕ Α[1]: ${arr[0]}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], statusFn: (idx) => (idx > n ? 'discarded' : 'sorted') }),
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { 'Α[1]': arr[0] },
          outputs: [String(arr[0])],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], statusFn: (idx) => (idx > n ? 'discarded' : 'sorted') }),
        }
      );
      return steps;
    },
  },
  {
    id: 'inp-sentinel-while',
    title: 'Εισαγωγή έως φρουρό (0)',
    summary: 'Μερική συμπλήρωση πίνακα Α[5] με ΟΣΟ όσο ο χρήστης δεν δίνει 0.',
    inputsSpec: [{ name: 'πληθος', min: 2, max: 5, step: 1 }],
    presets: [
      { label: '3 τιμές + 0', values: { πληθος: 3 } },
      { label: '5 τιμές (πλήρης)', values: { πληθος: 5 } },
      { label: '2 τιμές + 0', values: { πληθος: 2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Εισαγωγή_Μέχρι_Μηδέν',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], ν, χ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ χ',
      '  ν ← 0',
      '  ΟΣΟ χ <> 0 ΚΑΙ ν < 5 ΕΠΑΝΑΛΑΒΕ',
      '    ν ← ν + 1',
      '    Α[ν] ← χ',
      '    ΑΝ ν < 5 ΤΟΤΕ',
      '      ΔΙΑΒΑΣΕ χ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ ν',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'while-loop',
      input: 'ΔΙΑΒΑΣΕ χ',
      prepBox: 'ν ← 0',
      cond1: 'χ<>0 ΚΑΙ ν<5',
      bodyBox: 'ν←ν+1, Α[ν]←χ',
      stepBox: 'ΑΝ ν<5: ΔΙΑΒΑΣΕ χ',
      stepShape: 'parallelogram',
      out: 'ΓΡΑΨΕ ν',
    },
    buildSteps(values) {
      const k = Math.max(2, Math.min(5, Math.trunc(values.πληθος ?? 3)));
      const stream = [14, 29, 8, 41, 17].slice(0, k);
      if (k < 5) stream.push(0);
      const arr: Array<number | string> = ['?', '?', '?', '?', '?'];
      let x = stream[0];
      let n = 0;
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { χ: '?', ν: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr] }),
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `χ = ${x}`,
          path: LOOP_INPUT_PATH,
          vars: { χ: x, ν: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ χ: Πρώτη τιμή ${x}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr] }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'ν ← 0',
          path: LOOP_PREP_PATH,
          vars: { χ: x, ν: 0 },
          outputs: [],
          explanation: 'Αρχικοποίηση πλήθους ν ← 0.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr] }),
        },
      ];

      let sIdx = 0;
      while (x !== 0 && n < 5) {
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `χ=${x}<>0 ΚΑΙ ν=${n}<5`,
          path: sIdx === 0 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { χ: x, ν: n },
          outputs: [],
          explanation: `Συνθήκη ΑΛΗΘΗΣ (χ=${x}, ν=${n}).`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx <= n ? 'sorted' : 'default'),
            pointers: n > 0 ? [{ label: 'ν', index: n, tone: 'emerald' }] : [],
          }),
        });
        n += 1;
        arr[n - 1] = x;
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Α[${n}] ← ${x}`,
          path: LOOP_BODY_PATH,
          vars: { χ: x, ν: n, [`Α[${n}]`]: x },
          outputs: [],
          explanation: `ν ← ${n}, Α[${n}] ← ${x}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx === n ? 'found' : idx < n ? 'sorted' : 'default'),
            pointers: [{ label: 'ν', index: n, tone: 'emerald' }],
          }),
        });
        sIdx += 1;
        if (n < 5) {
          x = stream[sIdx] ?? 0;
          steps.push({
            lineIndex: 10,
            stateKind: 'true',
            activeNodeId: 'node-step',
            condLabel: `ΔΙΑΒΑΣΕ χ=${x}`,
            path: LOOP_STEP_PATH,
            vars: { χ: x, ν: n },
            outputs: [],
            explanation: `ΑΝ ν < 5 ΑΛΗΘΗΣ → ΔΙΑΒΑΣΕ χ: Επόμενη τιμή ${x}.`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: [...arr],
              statusFn: (idx) => (idx <= n ? 'sorted' : 'default'),
            }),
          });
        } else {
          steps.push({
            lineIndex: 9,
            stateKind: 'false',
            activeNodeId: 'node-step',
            condLabel: 'ν = 5: πλήρης',
            path: LOOP_STEP_PATH,
            vars: { χ: x, ν: n },
            outputs: [],
            explanation: 'ΑΝ ν < 5 ΨΕΥΔΗΣ: Ο πίνακας γέμισε (ν = 5), οπότε δεν ζητείται νέα είσοδος.',
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: [...arr],
              statusFn: (idx) => (idx <= n ? 'sorted' : 'default'),
            }),
          });
        }
      }

      steps.push(
        {
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: x === 0 ? 'χ = 0: ΨΕΥΔΗΣ' : 'ν = 5: Πλήρης',
          path: LOOP_COND_BACK_PATH,
          vars: { χ: x, ν: n },
          outputs: [],
          explanation: x === 0 ? 'Δόθηκε ο φρουρός 0 → έξοδος.' : 'Γέμισε ο πίνακας (ν = 5) → έξοδος.',
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx <= n ? 'sorted' : 'discarded'),
          }),
        },
        {
          lineIndex: 13,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `ν = ${n}`,
          path: LOOP_EXIT_PATH,
          vars: { ν: n },
          outputs: [String(n)],
          explanation: `ΓΡΑΨΕ ν: Καταχωρίστηκαν ${n} στοιχεία.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx <= n ? 'sorted' : 'discarded'),
          }),
        },
        {
          lineIndex: 14,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { ν: n },
          outputs: [String(n)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx <= n ? 'sorted' : 'discarded'),
          }),
        }
      );
      return steps;
    },
  },
  {
    id: 'inp-parallel-read',
    title: 'Παράλληλη καταχώριση Κ, Β',
    summary: 'Ταυτόχρονη ανάγνωση ζεύγους τιμών (Κωδικός, Βαθμός) στην ίδια θέση i δύο πινάκων.',
    inputsSpec: [{ name: 'ν', min: 2, max: 4, step: 1 }],
    presets: [
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 3', values: { ν: 3 } },
      { label: 'ν = 2', values: { ν: 2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Είσοδος_Παράλληλων',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Κ[4], Β[4], ν, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
      '    ΔΙΑΒΑΣΕ Κ[i], Β[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Κ[ν], Β[ν]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'i ← 1',
      cond1: 'i <= ν',
      bodyBox: 'ΔΙΑΒΑΣΕ Κ[i], Β[i]',
      bodyShape: 'parallelogram',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ Κ[ν], Β[ν]',
    },
    buildSteps(values) {
      const n = Math.max(2, Math.min(4, Math.trunc(values.ν ?? 4)));
      const srcK = [101, 102, 103, 104];
      const srcB = [17, 19, 14, 20];
      const kArr: Array<number | string> = Array.from({ length: 4 }, (_, idx) => (idx < n ? '?' : '—'));
      const bArr: Array<number | string> = Array.from({ length: 4 }, (_, idx) => (idx < n ? '?' : '—'));
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { ν: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Κ', values: [...kArr], statusFn: (idx) => (idx > n ? 'discarded' : 'default'), secondaryArrayName: 'Β', secondaryValues: [...bArr], secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `ν = ${n}`,
          path: LOOP_INPUT_PATH,
          vars: { ν: n, i: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν = ${n}.`,
          arrayState: makeTraversalState({ arrayName: 'Κ', values: [...kArr], statusFn: (idx) => (idx > n ? 'discarded' : 'default'), secondaryArrayName: 'Β', secondaryValues: [...bArr], secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'i ← 1',
          path: LOOP_PREP_PATH,
          vars: { ν: n, i: 1 },
          outputs: [],
          explanation: 'i ← 1.',
          arrayState: makeTraversalState({ arrayName: 'Κ', values: [...kArr], statusFn: (idx) => (idx > n ? 'discarded' : idx === 1 ? 'active' : 'default'), pointers: [{ label: 'i', index: 1, tone: 'sky' }], secondaryArrayName: 'Β', secondaryValues: [...bArr], secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
        },
      ];

      for (let i = 1; i <= n; i++) {
        steps.push({
          lineIndex: 5,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= ${n}`,
          path: i === 1 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { ν: n, i: i },
          outputs: [],
          explanation: `Έλεγχος ${i} <= ${n} → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Κ',
            values: [...kArr],
            statusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'active' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
            secondaryArrayName: 'Β',
            secondaryValues: [...bArr],
            secondaryStatusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'active' : idx < i ? 'sorted' : 'default'),
          }),
        });
        kArr[i - 1] = srcK[i - 1];
        bArr[i - 1] = srcB[i - 1];
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Κ[${i}]=${kArr[i - 1]}, Β[${i}]=${bArr[i - 1]}`,
          path: LOOP_BODY_PATH,
          vars: { ν: n, i: i, 'Κ[i]': kArr[i - 1], 'Β[i]': bArr[i - 1] },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ Κ[${i}], Β[${i}]: (${kArr[i - 1]}, ${bArr[i - 1]}).`,
          arrayState: makeTraversalState({
            arrayName: 'Κ',
            values: [...kArr],
            statusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'found' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'emerald' }],
            secondaryArrayName: 'Β',
            secondaryValues: [...bArr],
            secondaryStatusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'found' : idx < i ? 'sorted' : 'default'),
          }),
        });
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: LOOP_STEP_PATH,
          vars: { ν: n, i: i + 1 },
          outputs: [],
          explanation: `i ← ${i + 1}.`,
          arrayState: makeTraversalState({
            arrayName: 'Κ',
            values: [...kArr],
            statusFn: (idx) => (idx > n ? 'discarded' : idx <= i ? 'sorted' : 'default'),
            secondaryArrayName: 'Β',
            secondaryValues: [...bArr],
            secondaryStatusFn: (idx) => (idx > n ? 'discarded' : idx <= i ? 'sorted' : 'default'),
          }),
        });
      }

      const outText = `${kArr[n - 1]} ${bArr[n - 1]}`;
      steps.push(
        {
          lineIndex: 5,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: `i = ${n + 1} <= ${n}: ΨΕΥΔΗΣ`,
          path: LOOP_COND_BACK_PATH,
          vars: { ν: n, i: n + 1 },
          outputs: [],
          explanation: 'Τέλος εισόδου παράλληλων πινάκων.',
          arrayState: makeTraversalState({ arrayName: 'Κ', values: [...kArr], statusFn: (idx) => (idx > n ? 'discarded' : 'sorted'), secondaryArrayName: 'Β', secondaryValues: [...bArr], secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'sorted') }),
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος',
          path: LOOP_EXIT_PATH,
          vars: { 'Κ[ν]': kArr[n - 1], 'Β[ν]': bArr[n - 1] },
          outputs: [outText],
          explanation: `ΓΡΑΨΕ Κ[${n}], Β[${n}]: ${outText}.`,
          arrayState: makeTraversalState({ arrayName: 'Κ', values: [...kArr], statusFn: (idx) => (idx > n ? 'discarded' : 'sorted'), secondaryArrayName: 'Β', secondaryValues: [...bArr], secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'sorted') }),
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { 'Κ[ν]': kArr[n - 1], 'Β[ν]': bArr[n - 1] },
          outputs: [outText],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Κ', values: [...kArr], statusFn: (idx) => (idx > n ? 'discarded' : 'sorted'), secondaryArrayName: 'Β', secondaryValues: [...bArr], secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'sorted') }),
        }
      );
      return steps;
    },
  },
  {
    id: 'inp-clamp-negative',
    title: 'Καταχώριση με διόρθωση < 0',
    summary: 'Εισαγωγή τιμών στον πίνακα Α όπου κάθε αρνητική είσοδος καταχωρίζεται ως 0.',
    inputsSpec: [{ name: 'χ2', min: -10, max: 15, step: 5 }],
    presets: [
      { label: 'χ2 = -5 (γίνεται 0)', values: { χ2: -5 } },
      { label: 'χ2 = 10 (μένει 10)', values: { χ2: 10 } },
      { label: 'χ2 = -10 (γίνεται 0)', values: { χ2: -10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Καταχώριση_Μη_Αρνητικών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], χ, i',
      'ΑΡΧΗ',
      '  ! 5 είσοδοι: αν χ < 0 τότε Α[i] ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΔΙΑΒΑΣΕ χ',
      '    Α[i] ← χ',
      '    ΑΝ Α[i] < 0 ΤΟΤΕ',
      '      Α[i] ← 0',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[2]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-if-loop',
      prepBox: 'i ← 1',
      cond1: 'i <= 5',
      proc1: 'ΔΙΑΒΑΣΕ χ',
      proc1Shape: 'parallelogram',
      proc2: 'Α[i] ← χ',
      proc2Shape: 'rect',
      cond2: 'Α[i] < 0',
      trueBox: 'Α[i] ← 0',
      trueShape: 'rect',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ Α[2]',
    },
    buildSteps(v) {
      const x2 = Math.trunc(v.χ2 ?? -5);
      const raw = [8, x2, 14, -3, 11];
      const arr: Array<number | string> = ['?', '?', '?', '?', '?'];

      const FI_START: Array<[number, number]> = [[190, 23]];
      const FI_PREP: Array<[number, number]> = [[190, 23], [190, 72]];
      const FI_COND_ENTRY: Array<[number, number]> = [[190, 72], [190, 146]];
      const FI_COND_BACK: Array<[number, number]> = [
        [190, 461],
        [190, 498],
        [46, 498],
        [46, 104],
        [190, 104],
        [190, 146],
      ];
      const FI_PROC1: Array<[number, number]> = [[190, 146], [190, 217]];
      const FI_PROC2: Array<[number, number]> = [[190, 217], [190, 268]];
      const FI_COND2: Array<[number, number]> = [[190, 268], [190, 333]];
      const FI_TRUE: Array<[number, number]> = [[190, 333], [336, 333], [336, 385]];
      const FI_STEP_TRUE: Array<[number, number]> = [[336, 385], [336, 426], [190, 426], [190, 461]];
      const FI_STEP_FALSE: Array<[number, number]> = [[190, 333], [190, 461]];
      const FI_EXIT: Array<[number, number]> = [
        [190, 146],
        [428, 146],
        [428, 520],
        [190, 520],
        [190, 556],
      ];
      const FI_END: Array<[number, number]> = [[190, 556], [190, 607]];

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: FI_START,
          vars: { χ: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr] }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'i ← 1',
          path: FI_PREP,
          vars: { χ: '?', i: 1 },
          outputs: [],
          explanation: 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5: Αρχικοποίηση i ← 1.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], activeIndex: 1 }),
        },
      ];

      for (let i = 1; i <= 5; i++) {
        const val = raw[i - 1];
        const isNeg = val < 0;
        steps.push({
          lineIndex: 5,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= 5`,
          path: i === 1 ? FI_COND_ENTRY : FI_COND_BACK,
          vars: { i: i },
          outputs: [],
          explanation: `Έλεγχος ${i} <= 5 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx === i ? 'active' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        steps.push({
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-proc1',
          condLabel: `ΔΙΑΒΑΣΕ χ = ${val}`,
          path: FI_PROC1,
          vars: { i: i, χ: val },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ χ: Ανάγνωση τιμής χ = ${val}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx === i ? 'active' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        arr[i - 1] = val;
        steps.push({
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-proc2',
          condLabel: `Α[${i}] ← ${val}`,
          path: FI_PROC2,
          vars: { i: i, χ: val, [`Α[${i}]`]: val },
          outputs: [],
          explanation: `Α[${i}] ← ${val}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx === i ? 'active' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'amber' }],
          }),
        });
        steps.push({
          lineIndex: 8,
          stateKind: isNeg ? 'true' : 'false',
          activeNodeId: 'node-cond2',
          condLabel: `${val} < 0: ${isNeg ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          path: FI_COND2,
          vars: { i: i, χ: val, [`Α[${i}]`]: val },
          outputs: [],
          explanation: isNeg
            ? `ΑΝ Α[${i}] (${val}) < 0 → ΑΛΗΘΗΣ: Θα διορθωθεί σε 0.`
            : `ΑΝ Α[${i}] (${val}) < 0 → ΨΕΥΔΗΣ: Διατηρείται το ${val}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx === i ? (isNeg ? 'discarded' : 'found') : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: isNeg ? 'rose' : 'emerald' }],
          }),
        });
        if (isNeg) {
          arr[i - 1] = 0;
          steps.push({
            lineIndex: 9,
            stateKind: 'true',
            activeNodeId: 'node-true',
            condLabel: `Α[${i}] ← 0`,
            path: FI_TRUE,
            vars: { i: i, χ: val, [`Α[${i}]`]: 0 },
            outputs: [],
            explanation: `Α[${i}] ← 0: Η αρνητική τιμή ${val} διορθώθηκε σε 0.`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: [...arr],
              statusFn: (idx) => (idx === i ? 'found' : idx < i ? 'sorted' : 'default'),
              pointers: [{ label: 'i', index: i, tone: 'emerald' }],
            }),
          });
        }
        steps.push({
          lineIndex: 11,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: isNeg ? FI_STEP_TRUE : FI_STEP_FALSE,
          vars: { i: i + 1 },
          outputs: [],
          explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: i ← ${i + 1}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx <= i ? 'sorted' : 'default'),
          }),
        });
      }

      const outText = String(arr[1]);
      steps.push(
        {
          lineIndex: 5,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'i = 6 <= 5: ΨΕΥΔΗΣ',
          path: FI_COND_BACK,
          vars: { i: 6 },
          outputs: [],
          explanation: 'Έλεγχος 6 <= 5 → ΨΕΥΔΗΣ. Τερματισμός βρόχου.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], statusFn: () => 'sorted' }),
        },
        {
          lineIndex: 12,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${outText}`,
          path: FI_EXIT,
          vars: { 'Α[2]': arr[1] },
          outputs: [outText],
          explanation: `ΓΡΑΨΕ Α[2]: Εμφανίζεται το ${outText}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], statusFn: () => 'sorted' }),
        },
        {
          lineIndex: 13,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: FI_END,
          vars: { 'Α[2]': arr[1] },
          outputs: [outText],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], statusFn: () => 'sorted' }),
        }
      );
      return steps;
    },
  },
];

export const ARRAY_INPUT_UNIT: UnitContent = {
  id: 'array-input',
  shortTitle: 'Καταχώριση τιμών',
  title: 'Καταχώριση Τιμών σε Πίνακα',
  subtitle:
    'Ανάγνωση δεδομένων (ΔΙΑΒΑΣΕ Α[i]), αρχικοποίηση με σταθερή τιμή ή τύπο, έλεγχος εγκυρότητας εισόδου και μερική συμπλήρωση με φρουρό.',
  syntaxTitle: '1. Καταχώριση Στοιχείων σε Πίνακα Α[Ν]',
  syntaxCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν
  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ
    ΔΙΑΒΑΣΕ Α[i]
  ΜΕΧΡΙΣ_ΟΤΟΥ Α[i] >= 0
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Η καταχώριση τιμών γεμίζει τις θέσεις μνήμης του πίνακα. Μπορεί να γίνει μαζικά με ΔΙΑΒΑΣΕ Α[i], με ανάθεση τιμών (Α[i] ← ...), ή ελεγχόμενα με ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ ... ΜΕΧΡΙΣ_ΟΤΟΥ.',
  secondaryTheory: {
    title: '2. Τεχνικές Καταχώρισης Τιμών',
    headers: ['Τεχνική', 'Σύνταξη ΓΛΩΣΣΑ', 'Πότε χρησιμοποιείται'],
    rows: [
      { cells: ['Σειριακή είσοδος', 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν / ΔΙΑΒΑΣΕ Α[i]', 'Γνωστό πλήθος Ν στοιχείων'], monoColumns: [1] },
      { cells: ['Αρχικοποίηση', 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν / Α[i] ← 0', 'Μηδενισμός μετρητών / αθροιστών'], monoColumns: [1] },
      { cells: ['Με έλεγχο ορίων', 'ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ ΔΙΑΒΑΣΕ Α[i] ΜΕΧΡΙΣ_ΟΤΟΥ ...', 'Αποτροπή άκυρων τιμών εισόδου'], monoColumns: [1] },
      { cells: ['Με φρουρό (ΟΣΟ)', 'ν ← 0, ΟΣΟ χ<>0 ΚΑΙ ν<Ν ...', 'Άγνωστο πλήθος έως Ν στοιχεία'], monoColumns: [1] },
    ],
  },
  examples: INPUT_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: ΔΙΑΒΑΣΕ Α χωρίς δείκτη [i]',
      description: 'Στη ΓΛΩΣΣΑ δεν επιτρέπεται μαζική είσοδος ολόκληρου πίνακα με «ΔΙΑΒΑΣΕ Α». Πρέπει πάντα να δίνεται δείκτης Α[i] μέσα σε βρόχο.',
      badCode: `ΔΙΑΒΑΣΕ Α`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΔΙΑΒΑΣΕ Α[i]\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: Χρήση πίνακα πριν καταχωριστούν τιμές',
      description: 'Αν προσπαθήσουμε να προσθέσουμε ή να εκτυπώσουμε το Α[i] πριν διαβαστεί ή αρχικοποιηθεί, η θέση έχει σκουπίδια (απροσδιόριστη τιμή).',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5\n  σ ← σ + Α[i]  ! Ακαθόριστο Α[i]\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5\n  ΔΙΑΒΑΣΕ Α[i]\n  σ ← σ + Α[i]\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 3: Λάθος συνθήκη ελέγχου εγκυρότητας',
      description: 'Στη ΜΕΧΡΙΣ_ΟΤΟΥ γράφουμε τη συνθήκη ΕΓΚΥΡΟΤΗΤΑΣ (για να βγει), όχι τη συνθήκη σφάλματος.',
      badCode: `ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  ΔΙΑΒΑΣΕ Α[i]\nΜΕΧΡΙΣ_ΟΤΟΥ Α[i] < 0 Ή Α[i] > 20`,
      goodCode: `ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  ΔΙΑΒΑΣΕ Α[i]\nΜΕΧΡΙΣ_ΟΤΟΥ Α[i] >= 0 ΚΑΙ Α[i] <= 20`,
    },
    {
      title: 'Παγίδα 4: Υπερχείλιση σε εισαγωγή με φρουρό',
      description: 'Όταν διαβάζουμε μέχρι τιμή-φρουρό, πρέπει πάντα να ελέγχουμε ν < μέγεθος_πίνακα πριν γράψουμε Α[ν] και πριν διαβάσουμε την επόμενη τιμή.',
      badCode: `ΟΣΟ χ <> 0 ΕΠΑΝΑΛΑΒΕ\n  ν ← ν + 1\n  Α[ν] ← χ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΟΣΟ χ <> 0 ΚΑΙ ν < 100 ΕΠΑΝΑΛΑΒΕ\n  ν ← ν + 1\n  Α[ν] ← χ\n  ΑΝ ν < 100 ΤΟΤΕ\n    ΔΙΑΒΑΣΕ χ\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 5: Μεταβλητό μέγεθος στη δήλωση ή μαζική αντιγραφή Α ← Β',
      description: 'Το μέγεθος πίνακα στις ΜΕΤΑΒΛΗΤΕΣ πρέπει να είναι σταθερά (π.χ. Α[100], όχι Α[ν] αφού το ν διαβάζεται αργότερα). Επίσης η αντιγραφή/μηδενισμός γίνεται στοιχείο-στοιχείο.',
      badCode: `ΜΕΤΑΒΛΗΤΕΣ\n  ΑΚΕΡΑΙΕΣ: ν, Α[ν]\nΑ ← 0`,
      goodCode: `ΜΕΤΑΒΛΗΤΕΣ\n  ΑΚΕΡΑΙΕΣ: ν, Α[100], i\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 100\n  Α[i] ← 0\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
  ],
};
