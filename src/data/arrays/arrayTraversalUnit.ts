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

const FOR_IF_START: Array<[number, number]> = [[190, 23]];
const FOR_IF_INPUT: Array<[number, number]> = [[190, 23], [190, 74]];
const FOR_IF_PREP: Array<[number, number]> = [[190, 74], [190, 130]];
const FOR_IF_COND_ENTRY: Array<[number, number]> = [[190, 130], [190, 208]];
const FOR_IF_COND_BACK: Array<[number, number]> = [
  [190, 440],
  [190, 480],
  [46, 480],
  [46, 164],
  [190, 164],
  [190, 208],
];
const FOR_IF_COND2: Array<[number, number]> = [[190, 208], [190, 304]];
const FOR_IF_TRUE: Array<[number, number]> = [[190, 304], [342, 304], [342, 358]];
const FOR_IF_STEP_FROM_TRUE: Array<[number, number]> = [[342, 358], [342, 404], [190, 404], [190, 440]];
const FOR_IF_STEP_FROM_FALSE: Array<[number, number]> = [[190, 304], [190, 440]];
const FOR_IF_EXIT_END: Array<[number, number]> = [
  [190, 208],
  [434, 208],
  [434, 504],
  [190, 504],
  [190, 542],
];

const TRAV_EXAMPLES: CodeExample[] = [
  {
    id: 'trav-print-all',
    title: 'Εκτύπωση όλων των στοιχείων',
    summary: 'Βασική σειριακή προσπέλαση πίνακα Α[5] με βρόχο ΓΙΑ από την αρχή έως το τέλος.',
    inputsSpec: [{ name: 'Α1', min: 1, max: 99, step: 1 }],
    presets: [
      { label: 'Α1 = 10', values: { Α1: 10 } },
      { label: 'Α1 = 25', values: { Α1: 25 } },
      { label: 'Α1 = 7', values: { Α1: 7 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Προσπέλαση_Απλή',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [10, 20, 30, 40, 50]',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΓΡΑΨΕ Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (values) => [
      'ΠΡΟΓΡΑΜΜΑ Προσπέλαση_Απλή',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [${Math.trunc(values.Α1 ?? 10)}, 20, 30, 40, 50]`,
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΓΡΑΨΕ Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'i ← 1',
      cond1: 'i <= 5',
      bodyBox: 'ΓΡΑΨΕ Α[i]',
      stepBox: 'i ← i + 1',
      out: 'Τέλος εμφάνισης',
    },
    buildSteps(values) {
      const a1 = Math.trunc(values.Α1 ?? 10);
      const arr = [a1, 20, 30, 40, 50];
      const out: string[] = [];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { 'Α[1]': a1, i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Εκκίνηση αλγορίθμου προσπέλασης πίνακα 5 θέσεων.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusText: 'Αρχική κατάσταση Α[5]' }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση i',
          path: LOOP_START_TO_PREP_PATH,
          vars: { 'Α[1]': a1, i: 1 },
          outputs: [],
          explanation: 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5: Ο δείκτης i παίρνει την τιμή 1.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, activeIndex: 1, statusText: 'Αρχικοποίηση δείκτη i = 1' }),
        },
      ];

      for (let i = 1; i <= 5; i++) {
        steps.push({
          lineIndex: 5,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= 5: ΑΛΗΘΗΣ`,
          path: i === 1 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { i: i, 'Α[i]': arr[i - 1] },
          outputs: [...out],
          explanation: `Έλεγχος ${i} <= 5 → ΑΛΗΘΗΣ. Προσπέλαση θέσης Α[${i}].`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, activeIndex: i, statusText: `Δείκτης i = ${i} (τιμή ${arr[i - 1]})` }),
        });
        out.push(String(arr[i - 1]));
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Εκτύπωση Α[${i}]`,
          path: LOOP_BODY_PATH,
          vars: { i: i, 'Α[i]': arr[i - 1] },
          outputs: [...out],
          explanation: `ΓΡΑΨΕ Α[${i}]: Εμφανίζεται το στοιχείο ${arr[i - 1]}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? 'found' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'emerald' }],
            statusText: `Εμφανίστηκε το Α[${i}] = ${arr[i - 1]}`,
          }),
        });
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `Βήμα: i ← ${i + 1}`,
          path: LOOP_STEP_PATH,
          vars: { i: i + 1, 'Α[i]': i < 5 ? arr[i] : '-' },
          outputs: [...out],
          explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Ο δείκτης i αυξάνεται σε ${i + 1}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx <= i ? 'sorted' : 'default'),
            pointers: i < 5 ? [{ label: 'i', index: i + 1, tone: 'sky' }] : [],
            statusText: `Μετάβαση σε i = ${i + 1}`,
          }),
        });
      }

      steps.push(
        {
          lineIndex: 5,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'i = 6 <= 5: ΨΕΥΔΗΣ',
          path: LOOP_COND_BACK_PATH,
          vars: { i: 6 },
          outputs: [...out],
          explanation: 'Έλεγχος 6 <= 5 → ΨΕΥΔΗΣ. Τερματισμός προσπέλασης.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: () => 'sorted', statusText: 'Ολοκληρώθηκαν και οι 5 θέσεις' }),
        },
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος βρόχου',
          path: LOOP_EXIT_PATH,
          vars: { Πλήθος: 5 },
          outputs: [...out],
          explanation: 'Έξοδος από τον βρόχο ΓΙΑ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: () => 'sorted' }),
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { Πλήθος: 5 },
          outputs: [...out],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: () => 'sorted' }),
        }
      );
      return steps;
    },
  },
  {
    id: 'trav-reverse',
    title: 'Αντίστροφη προσπέλαση',
    summary: 'Εμφάνιση των στοιχείων του πίνακα από το τελευταίο προς το πρώτο με ΜΕ_ΒΗΜΑ -1.',
    inputsSpec: [{ name: 'ν', min: 3, max: 6, step: 1 }],
    presets: [
      { label: 'ν = 5', values: { ν: 5 } },
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 6', values: { ν: 6 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αντίστροφη_Προσπέλαση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[6], ν, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  ΓΙΑ i ΑΠΟ ν ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -1',
      '    ΓΡΑΨΕ Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'i ← ν',
      cond1: 'i >= 1',
      bodyBox: 'ΓΡΑΨΕ Α[i]',
      stepBox: 'i ← i - 1',
      out: 'Αντίστροφη έξοδος',
    },
    buildSteps(values) {
      const n = Math.max(3, Math.min(6, Math.trunc(values.ν ?? 5)));
      const base: Array<number | string> = [11, 22, 33, 44, 55, 66].map((val, idx) => (idx < n ? val : '—'));
      const out: string[] = [];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { ν: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Εκκίνηση αντίστροφης προσπέλασης.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: base, statusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Είσοδος ν',
          path: LOOP_INPUT_PATH,
          vars: { ν: n, i: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν: Ενεργές θέσεις 1..${n} στον πίνακα Α[6].`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: base,
            statusFn: (idx) => (idx > n ? 'discarded' : 'default'),
            statusText: `Πίνακας Α[6] (ενεργές θέσεις 1..${n})`,
          }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: `i ← ${n}`,
          path: LOOP_PREP_PATH,
          vars: { ν: n, i: n },
          outputs: [],
          explanation: `Ο δείκτης i ξεκινά από το τέλος (i = ${n}).`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: base,
            statusFn: (idx) => (idx > n ? 'discarded' : idx === n ? 'active' : 'default'),
            pointers: [{ label: 'i', index: n, tone: 'sky' }],
            statusText: `Εκκίνηση από Α[${n}]`,
          }),
        },
      ];

      for (let i = n; i >= 1; i--) {
        steps.push({
          lineIndex: 5,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} >= 1: ΑΛΗΘΗΣ`,
          path: i === n ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { ν: n, i: i, 'Α[i]': base[i - 1] },
          outputs: [...out],
          explanation: `Έλεγχος ${i} >= 1 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: base,
            statusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'active' : idx > i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        out.push(String(base[i - 1]));
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `ΓΡΑΨΕ Α[${i}]`,
          path: LOOP_BODY_PATH,
          vars: { ν: n, i: i, 'Α[i]': base[i - 1] },
          outputs: [...out],
          explanation: `ΓΡΑΨΕ Α[${i}]: Εμφανίζεται το ${base[i - 1]}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: base,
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
          outputs: [...out],
          explanation: `ΜΕ_ΒΗΜΑ -1: Ο δείκτης i μειώνεται σε ${i - 1}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: base,
            statusFn: (idx) => (idx > n ? 'discarded' : idx >= i ? 'sorted' : 'default'),
            pointers: i > 1 ? [{ label: 'i', index: i - 1, tone: 'sky' }] : [],
          }),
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
          outputs: [...out],
          explanation: 'Έλεγχος 0 >= 1 → ΨΕΥΔΗΣ. Τερματισμός.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: base, statusFn: (idx) => (idx > n ? 'discarded' : 'sorted') }),
        },
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Ολοκλήρωση',
          path: LOOP_EXIT_PATH,
          vars: { ν: n, i: 0 },
          outputs: [...out],
          explanation: 'Ολοκλήρωση αντίστροφης εμφάνισης.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: base, statusFn: (idx) => (idx > n ? 'discarded' : 'sorted') }),
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { ν: n, i: 0 },
          outputs: [...out],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: base, statusFn: (idx) => (idx > n ? 'discarded' : 'sorted') }),
        }
      );
      return steps;
    },
  },
  {
    id: 'trav-even-indices',
    title: 'Άρτιες θέσεις (ΜΕ_ΒΗΜΑ 2)',
    summary: 'Επιλεκτική επίσκεψη μόνο των άρτιων δεικτών 2, 4, 6 ενός πίνακα.',
    inputsSpec: [{ name: 'ν', min: 4, max: 6, step: 1 }],
    presets: [
      { label: 'ν = 6', values: { ν: 6 } },
      { label: 'ν = 5', values: { ν: 5 } },
      { label: 'ν = 4', values: { ν: 4 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άρτιες_Θέσεις',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[6], ν, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ ν ΜΕ_ΒΗΜΑ 2',
      '    ΓΡΑΨΕ Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'i ← 2',
      cond1: 'i <= ν',
      bodyBox: 'ΓΡΑΨΕ Α[i]',
      stepBox: 'i ← i + 2',
      out: 'Τέλος',
    },
    buildSteps(values) {
      const n = Math.max(4, Math.min(6, Math.trunc(values.ν ?? 6)));
      const arr: Array<number | string> = [10, 25, 30, 45, 50, 65].map((val, idx) => (idx < n ? val : '—'));
      const out: string[] = [];
      const visited = new Set<number>();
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
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Είσοδος ν',
          path: LOOP_INPUT_PATH,
          vars: { ν: n, i: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν: ν = ${n} (ενεργές θέσεις 1..${n} στον Α[6]).`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx > n ? 'discarded' : 'default') }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'i ← 2',
          path: LOOP_PREP_PATH,
          vars: { ν: n, i: 2 },
          outputs: [],
          explanation: 'Ξεκινάμε από την πρώτη άρτια θέση i = 2.',
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx > n ? 'discarded' : idx === 2 ? 'active' : 'default'),
            pointers: [{ label: 'i', index: 2, tone: 'sky' }],
          }),
        },
      ];

      let i = 2;
      for (; i <= n; i += 2) {
        steps.push({
          lineIndex: 5,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= ${n}: ΑΛΗΘΗΣ`,
          path: i === 2 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { ν: n, i: i, 'Α[i]': arr[i - 1] },
          outputs: [...out],
          explanation: `Έλεγχος ${i} <= ${n} → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? 'active' : visited.has(idx) ? 'sorted' : 'discarded'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        out.push(String(arr[i - 1]));
        visited.add(i);
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Άρτια θέση [${i}]`,
          path: LOOP_BODY_PATH,
          vars: { ν: n, i: i, 'Α[i]': arr[i - 1] },
          outputs: [...out],
          explanation: `ΓΡΑΨΕ Α[${i}]: Εμφανίζεται το ${arr[i - 1]}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? 'found' : visited.has(idx) ? 'sorted' : 'discarded'),
            pointers: [{ label: 'i', index: i, tone: 'emerald' }],
          }),
        });
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 2}`,
          path: LOOP_STEP_PATH,
          vars: { ν: n, i: i + 2 },
          outputs: [...out],
          explanation: `ΜΕ_ΒΗΜΑ 2: Άλμα κατά 2 θέσεις, i = ${i + 2}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (visited.has(idx) ? 'sorted' : 'discarded'),
            pointers: i + 2 <= n ? [{ label: 'i', index: i + 2, tone: 'sky' }] : [],
          }),
        });
      }

      steps.push(
        {
          lineIndex: 5,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= ${n}: ΨΕΥΔΗΣ`,
          path: LOOP_COND_BACK_PATH,
          vars: { ν: n, i: i },
          outputs: [...out],
          explanation: `Έλεγχος ${i} <= ${n} → ΨΕΥΔΗΣ. Τερματισμός.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (visited.has(idx) ? 'sorted' : 'discarded') }),
        },
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Ολοκλήρωση',
          path: LOOP_EXIT_PATH,
          vars: { ν: n, i: i },
          outputs: [...out],
          explanation: 'Τέλος εμφάνισης άρτιων θέσεων.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (visited.has(idx) ? 'sorted' : 'discarded') }),
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { ν: n, i: i },
          outputs: [...out],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (visited.has(idx) ? 'sorted' : 'discarded') }),
        }
      );
      return steps;
    },
  },
  {
    id: 'trav-filter-greater',
    title: 'Εκτύπωση όσων >= όριο',
    summary: 'Φιλτράρισμα στοιχείων πίνακα με συνθήκη ΑΝ μέσα στον βρόχο προσπέλασης.',
    inputsSpec: [{ name: 'όριο', min: 10, max: 45, step: 5 }],
    presets: [
      { label: 'όριο = 25', values: { όριο: 25 } },
      { label: 'όριο = 15', values: { όριο: 15 } },
      { label: 'όριο = 40', values: { όριο: 40 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φιλτράρισμα_Πίνακα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], όριο, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ όριο',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] >= όριο ΤΟΤΕ',
      '      ΓΡΑΨΕ Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-if-loop',
      input: 'ΔΙΑΒΑΣΕ όριο',
      prepBox: 'i ← 1',
      cond1: 'i <= 5',
      cond2: 'Α[i] >= όριο',
      trueBox: 'ΓΡΑΨΕ Α[i]',
      trueShape: 'parallelogram',
      stepBox: 'i ← i + 1',
      out: '',
    },
    buildSteps(values) {
      const lim = Math.trunc(values.όριο ?? 25);
      const arr = [12, 30, 18, 42, 25];
      const out: string[] = [];
      const matched = new Set<number>();
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: FOR_IF_START,
          vars: { όριο: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr }),
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `όριο = ${lim}`,
          path: FOR_IF_INPUT,
          vars: { όριο: lim, i: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ όριο: Θα εκτυπωθούν τα Α[i] >= ${lim}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusText: `Φίλτρο: τιμή >= ${lim}` }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'i ← 1',
          path: FOR_IF_PREP,
          vars: { όριο: lim, i: 1 },
          outputs: [],
          explanation: 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5: i ← 1.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, activeIndex: 1 }),
        },
      ];

      for (let i = 1; i <= 5; i++) {
        const val = arr[i - 1];
        const pass = val >= lim;
        steps.push({
          lineIndex: 5,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= 5`,
          path: i === 1 ? FOR_IF_COND_ENTRY : FOR_IF_COND_BACK,
          vars: { όριο: lim, i: i, 'Α[i]': val },
          outputs: [...out],
          explanation: `Έλεγχος βρόχου ${i} <= 5 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? 'compare' : matched.has(idx) ? 'found' : idx < i ? 'discarded' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'amber' }],
          }),
        });
        steps.push({
          lineIndex: 6,
          stateKind: pass ? 'true' : 'false',
          activeNodeId: 'node-cond2',
          condLabel: `${val} >= ${lim}: ${pass ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          path: FOR_IF_COND2,
          vars: { όριο: lim, i: i, 'Α[i]': val },
          outputs: [...out],
          explanation: `ΑΝ ${val} >= ${lim} → ${pass ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? (pass ? 'found' : 'discarded') : matched.has(idx) ? 'found' : idx < i ? 'discarded' : 'default'),
            pointers: [{ label: 'i', index: i, tone: pass ? 'emerald' : 'rose' }],
          }),
        });
        if (pass) {
          out.push(String(val));
          matched.add(i);
          steps.push({
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-true',
            condLabel: `Εκτύπωση ${val}`,
            path: FOR_IF_TRUE,
            vars: { όριο: lim, i: i, 'Α[i]': val },
            outputs: [...out],
            explanation: `ΓΡΑΨΕ Α[${i}]: Εμφανίζεται το ${val}.`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (matched.has(idx) ? 'found' : idx < i ? 'discarded' : 'default'),
              pointers: [{ label: 'i', index: i, tone: 'emerald' }],
            }),
          });
        }
        steps.push({
          lineIndex: 9,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: pass ? FOR_IF_STEP_FROM_TRUE : FOR_IF_STEP_FROM_FALSE,
          vars: { όριο: lim, i: i + 1 },
          outputs: [...out],
          explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: i ← ${i + 1}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (matched.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default'),
          }),
        });
      }

      steps.push(
        {
          lineIndex: 5,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'i = 6 <= 5: ΨΕΥΔΗΣ',
          path: FOR_IF_COND_BACK,
          vars: { όριο: lim, i: 6 },
          outputs: [...out],
          explanation: 'Έλεγχος 6 <= 5 → ΨΕΥΔΗΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (matched.has(idx) ? 'found' : 'discarded') }),
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: FOR_IF_EXIT_END,
          vars: { Βρέθηκαν: out.length },
          outputs: [...out],
          explanation: `ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ. Βρέθηκαν ${out.length} στοιχεία >= ${lim}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (matched.has(idx) ? 'found' : 'discarded') }),
        }
      );
      return steps;
    },
  },
  {
    id: 'trav-transform',
    title: 'Ενημέρωση στοιχείων (+κ)',
    summary: 'Ανάγνωση και τροποποίηση κάθε στοιχείου Α[i] ← Α[i] + κ στη θέση του (in-place).',
    inputsSpec: [{ name: 'κ', min: 1, max: 10, step: 1 }],
    presets: [
      { label: 'κ = 5', values: { κ: 5 } },
      { label: 'κ = 2', values: { κ: 2 } },
      { label: 'κ = 10', values: { κ: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ενημέρωση_Πίνακα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], κ, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ κ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    Α[i] ← Α[i] + κ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[1], Α[5]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ κ',
      prepBox: 'i ← 1',
      cond1: 'i <= 5',
      bodyBox: 'Α[i] ← Α[i] + κ',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ Α[1], Α[5]',
    },
    buildSteps(values) {
      const k = Math.trunc(values.κ ?? 5);
      const arr = [10, 15, 20, 25, 30];
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { κ: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr] }),
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `κ = ${k}`,
          path: LOOP_INPUT_PATH,
          vars: { κ: k, i: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ κ: Κάθε στοιχείο θα αυξηθεί κατά ${k}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr] }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'i ← 1',
          path: LOOP_PREP_PATH,
          vars: { κ: k, i: 1 },
          outputs: [],
          explanation: 'Αρχικοποίηση δείκτη i = 1.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], activeIndex: 1 }),
        },
      ];

      for (let i = 1; i <= 5; i++) {
        steps.push({
          lineIndex: 5,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= 5`,
          path: i === 1 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { κ: k, i: i, 'Α[i]': arr[i - 1] },
          outputs: [],
          explanation: `Έλεγχος ${i} <= 5 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx === i ? 'active' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        const oldVal = arr[i - 1];
        arr[i - 1] = oldVal + k;
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Α[${i}] ← ${arr[i - 1]}`,
          path: LOOP_BODY_PATH,
          vars: { κ: k, i: i, 'Α[i]': arr[i - 1] },
          outputs: [],
          explanation: `Α[${i}] ← ${oldVal} + ${k} = ${arr[i - 1]}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx === i ? 'swap' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'amber' }],
            statusText: `Ενημερώθηκε το Α[${i}]: ${oldVal} → ${arr[i - 1]}`,
          }),
        });
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: LOOP_STEP_PATH,
          vars: { κ: k, i: i + 1 },
          outputs: [],
          explanation: `Αύξηση i σε ${i + 1}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: [...arr],
            statusFn: (idx) => (idx <= i ? 'sorted' : 'default'),
          }),
        });
      }

      const finalOut = [`${arr[0]} ${arr[4]}`];
      steps.push(
        {
          lineIndex: 5,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'i = 6 <= 5: ΨΕΥΔΗΣ',
          path: LOOP_COND_BACK_PATH,
          vars: { κ: k, i: 6 },
          outputs: [],
          explanation: 'Έλεγχος 6 <= 5 → ΨΕΥΔΗΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], statusFn: () => 'sorted' }),
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος',
          path: LOOP_EXIT_PATH,
          vars: { 'Α[1]': arr[0], 'Α[5]': arr[4] },
          outputs: finalOut,
          explanation: `ΓΡΑΨΕ Α[1], Α[5]: Εμφανίζει ${arr[0]} και ${arr[4]}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], statusFn: () => 'sorted' }),
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { 'Α[1]': arr[0], 'Α[5]': arr[4] },
          outputs: finalOut,
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: [...arr], statusFn: () => 'sorted' }),
        }
      );
      return steps;
    },
  },
  {
    id: 'trav-parallel',
    title: 'Παράλληλοι πίνακες',
    summary: 'Κοινή προσπέλαση δύο παράλληλων πινάκων Α (κωδικός) και Β (ποσότητα) με τον ίδιο δείκτη i.',
    inputsSpec: [{ name: 'όριο', min: 5, max: 15, step: 5 }],
    presets: [
      { label: 'όριο = 10', values: { όριο: 10 } },
      { label: 'όριο = 5', values: { όριο: 5 } },
      { label: 'όριο = 15', values: { όριο: 15 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Παράλληλοι_Πίνακες',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Κ[5], Π[5], όριο, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ όριο',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Π[i] >= όριο ΤΟΤΕ',
      '      ΓΡΑΨΕ Κ[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-if-loop',
      input: 'ΔΙΑΒΑΣΕ όριο',
      prepBox: 'i ← 1',
      cond1: 'i <= 5',
      cond2: 'Π[i] >= όριο',
      trueBox: 'ΓΡΑΨΕ Κ[i]',
      trueShape: 'parallelogram',
      stepBox: 'i ← i + 1',
      out: '',
    },
    buildSteps(values) {
      const lim = Math.trunc(values.όριο ?? 10);
      const codes = [101, 102, 103, 104, 105];
      const qtys = [4, 12, 9, 18, 10];
      const out: string[] = [];
      const matched = new Set<number>();
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: FOR_IF_START,
          vars: { όριο: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Παράλληλοι πίνακες Κ (κωδικοί) και Π (ποσότητες).',
          arrayState: makeTraversalState({
            arrayName: 'Κ',
            values: codes,
            secondaryArrayName: 'Π',
            secondaryValues: qtys,
          }),
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `όριο = ${lim}`,
          path: FOR_IF_INPUT,
          vars: { όριο: lim, i: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ όριο: Αναζήτηση κωδικών με Π[i] >= ${lim}.`,
          arrayState: makeTraversalState({
            arrayName: 'Κ',
            values: codes,
            secondaryArrayName: 'Π',
            secondaryValues: qtys,
          }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'i ← 1',
          path: FOR_IF_PREP,
          vars: { όριο: lim, i: 1 },
          outputs: [],
          explanation: 'Αρχικοποίηση δείκτη i = 1.',
          arrayState: makeTraversalState({
            arrayName: 'Κ',
            values: codes,
            activeIndex: 1,
            secondaryArrayName: 'Π',
            secondaryValues: qtys,
            secondaryStatusFn: (idx) => (idx === 1 ? 'active' : 'default'),
          }),
        },
      ];

      for (let i = 1; i <= 5; i++) {
        const pass = qtys[i - 1] >= lim;
        steps.push({
          lineIndex: 5,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= 5`,
          path: i === 1 ? FOR_IF_COND_ENTRY : FOR_IF_COND_BACK,
          vars: { i: i, 'Κ[i]': codes[i - 1], 'Π[i]': qtys[i - 1] },
          outputs: [...out],
          explanation: `Έλεγχος ${i} <= 5 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Κ',
            values: codes,
            statusFn: (idx) => (idx === i ? 'compare' : matched.has(idx) ? 'found' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
            secondaryArrayName: 'Π',
            secondaryValues: qtys,
            secondaryStatusFn: (idx) => (idx === i ? 'compare' : matched.has(idx) ? 'found' : 'default'),
          }),
        });
        steps.push({
          lineIndex: 6,
          stateKind: pass ? 'true' : 'false',
          activeNodeId: 'node-cond2',
          condLabel: `Π[${i}]=${qtys[i - 1]} >= ${lim}`,
          path: FOR_IF_COND2,
          vars: { i: i, 'Κ[i]': codes[i - 1], 'Π[i]': qtys[i - 1] },
          outputs: [...out],
          explanation: `ΑΝ Π[${i}] (${qtys[i - 1]}) >= ${lim} → ${pass ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
          arrayState: makeTraversalState({
            arrayName: 'Κ',
            values: codes,
            statusFn: (idx) => (idx === i ? (pass ? 'found' : 'discarded') : matched.has(idx) ? 'found' : 'default'),
            pointers: [{ label: 'i', index: i, tone: pass ? 'emerald' : 'rose' }],
            secondaryArrayName: 'Π',
            secondaryValues: qtys,
            secondaryStatusFn: (idx) => (idx === i ? (pass ? 'found' : 'discarded') : matched.has(idx) ? 'found' : 'default'),
          }),
        });
        if (pass) {
          matched.add(i);
          out.push(String(codes[i - 1]));
          steps.push({
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-true',
            condLabel: `ΓΡΑΨΕ Κ[${i}]`,
            path: FOR_IF_TRUE,
            vars: { i: i, 'Κ[i]': codes[i - 1], 'Π[i]': qtys[i - 1] },
            outputs: [...out],
            explanation: `ΓΡΑΨΕ Κ[${i}]: Ο παράλληλος κωδικός είναι ${codes[i - 1]}.`,
            arrayState: makeTraversalState({
              arrayName: 'Κ',
              values: codes,
              statusFn: (idx) => (matched.has(idx) ? 'found' : 'default'),
              pointers: [{ label: 'i', index: i, tone: 'emerald' }],
              secondaryArrayName: 'Π',
              secondaryValues: qtys,
              secondaryStatusFn: (idx) => (matched.has(idx) ? 'found' : 'default'),
            }),
          });
        }
        steps.push({
          lineIndex: 9,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: pass ? FOR_IF_STEP_FROM_TRUE : FOR_IF_STEP_FROM_FALSE,
          vars: { i: i + 1 },
          outputs: [...out],
          explanation: `Αύξηση i σε ${i + 1}.`,
          arrayState: makeTraversalState({
            arrayName: 'Κ',
            values: codes,
            statusFn: (idx) => (matched.has(idx) ? 'found' : 'default'),
            secondaryArrayName: 'Π',
            secondaryValues: qtys,
            secondaryStatusFn: (idx) => (matched.has(idx) ? 'found' : 'default'),
          }),
        });
      }

      steps.push(
        {
          lineIndex: 5,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'i = 6 <= 5: ΨΕΥΔΗΣ',
          path: FOR_IF_COND_BACK,
          vars: { i: 6 },
          outputs: [...out],
          explanation: 'Τερματισμός βρόχου.',
          arrayState: makeTraversalState({
            arrayName: 'Κ',
            values: codes,
            statusFn: (idx) => (matched.has(idx) ? 'found' : 'discarded'),
            secondaryArrayName: 'Π',
            secondaryValues: qtys,
            secondaryStatusFn: (idx) => (matched.has(idx) ? 'found' : 'discarded'),
          }),
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: FOR_IF_EXIT_END,
          vars: { Σύνολο: out.length },
          outputs: [...out],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ. Ολοκλήρωση ελέγχου παράλληλων πινάκων.',
          arrayState: makeTraversalState({
            arrayName: 'Κ',
            values: codes,
            statusFn: (idx) => (matched.has(idx) ? 'found' : 'discarded'),
            secondaryArrayName: 'Π',
            secondaryValues: qtys,
            secondaryStatusFn: (idx) => (matched.has(idx) ? 'found' : 'discarded'),
          }),
        }
      );
      return steps;
    },
  },
  {
    id: 'trav-copy-square',
    title: 'Αντιγραφή & τετράγωνο Β[i]',
    summary: 'Προσπέλαση πίνακα Α για τη δημιουργία νέου πίνακα Β με Β[i] ← Α[i] * Α[i].',
    inputsSpec: [{ name: 'ν', min: 3, max: 5, step: 1 }],
    presets: [
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 5', values: { ν: 5 } },
      { label: 'ν = 3', values: { ν: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Δημιουργία_Τετραγώνων',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], Β[5], ν, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
      '    Β[i] ← Α[i] * Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Β[ν]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'i ← 1',
      cond1: 'i <= ν',
      bodyBox: 'Β[i] ← Α[i] * Α[i]',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ Β[ν]',
    },
    buildSteps(values) {
      const n = Math.max(3, Math.min(5, Math.trunc(values.ν ?? 4)));
      const aNums = [2, 3, 5, 4, 6];
      const a: Array<number | string> = aNums.map((val, idx) => (idx < n ? val : '—'));
      const b: Array<number | string> = Array.from({ length: 5 }, (_, idx) => (idx < n ? '?' : '—'));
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
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: a,
            statusFn: (idx) => (idx > n ? 'discarded' : 'default'),
            secondaryArrayName: 'Β',
            secondaryValues: [...b],
            secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'default'),
          }),
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `ν = ${n}`,
          path: LOOP_INPUT_PATH,
          vars: { ν: n, i: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν: Υπολογισμός Β[1..${n}] (δηλωμένοι πίνακες Α[5], Β[5]).`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: a,
            statusFn: (idx) => (idx > n ? 'discarded' : 'default'),
            secondaryArrayName: 'Β',
            secondaryValues: [...b],
            secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'default'),
          }),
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
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: a,
            statusFn: (idx) => (idx > n ? 'discarded' : idx === 1 ? 'active' : 'default'),
            pointers: [{ label: 'i', index: 1, tone: 'sky' }],
            secondaryArrayName: 'Β',
            secondaryValues: [...b],
            secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'default'),
          }),
        },
      ];

      for (let i = 1; i <= n; i++) {
        steps.push({
          lineIndex: 5,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= ${n}`,
          path: i === 1 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { ν: n, i: i, 'Α[i]': aNums[i - 1] },
          outputs: [],
          explanation: `Έλεγχος ${i} <= ${n} → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: a,
            statusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'active' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
            secondaryArrayName: 'Β',
            secondaryValues: [...b],
            secondaryStatusFn: (idx) => (idx > n ? 'discarded' : idx < i ? 'sorted' : 'default'),
          }),
        });
        b[i - 1] = aNums[i - 1] * aNums[i - 1];
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Β[${i}] ← ${b[i - 1]}`,
          path: LOOP_BODY_PATH,
          vars: { ν: n, i: i, 'Β[i]': b[i - 1] },
          outputs: [],
          explanation: `Β[${i}] ← ${aNums[i - 1]} * ${aNums[i - 1]} = ${b[i - 1]}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: a,
            statusFn: (idx) => (idx > n ? 'discarded' : idx === i ? 'active' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
            secondaryArrayName: 'Β',
            secondaryValues: [...b],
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
          explanation: `Αύξηση i σε ${i + 1}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: a,
            statusFn: (idx) => (idx > n ? 'discarded' : 'default'),
            secondaryArrayName: 'Β',
            secondaryValues: [...b],
            secondaryStatusFn: (idx) => (idx > n ? 'discarded' : idx <= i ? 'sorted' : 'default'),
          }),
        });
      }

      const lastB = String(b[n - 1]);
      steps.push(
        {
          lineIndex: 5,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: `i = ${n + 1} <= ${n}: ΨΕΥΔΗΣ`,
          path: LOOP_COND_BACK_PATH,
          vars: { ν: n, i: n + 1 },
          outputs: [],
          explanation: 'Τερματισμός βρόχου.',
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: a,
            statusFn: (idx) => (idx > n ? 'discarded' : 'default'),
            secondaryArrayName: 'Β',
            secondaryValues: [...b],
            secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'sorted'),
          }),
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Β[${n}] = ${lastB}`,
          path: LOOP_EXIT_PATH,
          vars: { [`Β[${n}]`]: lastB },
          outputs: [lastB],
          explanation: `ΓΡΑΨΕ Β[${n}]: Εμφανίζεται ${lastB}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: a,
            statusFn: (idx) => (idx > n ? 'discarded' : 'default'),
            secondaryArrayName: 'Β',
            secondaryValues: [...b],
            secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'sorted'),
          }),
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { [`Β[${n}]`]: lastB },
          outputs: [lastB],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: a,
            statusFn: (idx) => (idx > n ? 'discarded' : 'default'),
            secondaryArrayName: 'Β',
            secondaryValues: [...b],
            secondaryStatusFn: (idx) => (idx > n ? 'discarded' : 'sorted'),
          }),
        }
      );
      return steps;
    },
  },
  {
    id: 'trav-while-sentinel',
    title: 'Προσπέλαση ΟΣΟ έως 0',
    summary: 'Διακοπή προσπέλασης πριν το τέλος του πίνακα όταν συναντηθεί στοιχείο-φρουρός (0).',
    inputsSpec: [{ name: 'π4', min: 0, max: 35, step: 5 }],
    presets: [
      { label: 'π4 = 0 (στοπ)', values: { π4: 0 } },
      { label: 'π4 = 20 (όχι)', values: { π4: 20 } },
      { label: 'π4 = 35 (όχι)', values: { π4: 35 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Προσπέλαση_ΟΣΟ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], i',
      '  ΛΟΓΙΚΕΣ: στοπ',
      'ΑΡΧΗ',
      '  ! Έστω Α = [12, 24, 18, 0, 0]',
      '  i ← 1',
      '  στοπ ← ΨΕΥΔΗΣ',
      '  ΟΣΟ i <= 5 ΚΑΙ ΟΧΙ στοπ ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ Α[i] <> 0 ΤΟΤΕ',
      '      ΓΡΑΨΕ Α[i]',
      '      i ← i + 1',
      '    ΑΛΛΙΩΣ',
      '      στοπ ← ΑΛΗΘΗΣ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (values) => [
      'ΠΡΟΓΡΑΜΜΑ Προσπέλαση_ΟΣΟ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], i',
      '  ΛΟΓΙΚΕΣ: στοπ',
      'ΑΡΧΗ',
      `  ! Έστω Α = [12, 24, 18, ${Math.trunc(values.π4 ?? 0)}, 0]`,
      '  i ← 1',
      '  στοπ ← ΨΕΥΔΗΣ',
      '  ΟΣΟ i <= 5 ΚΑΙ ΟΧΙ στοπ ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ Α[i] <> 0 ΤΟΤΕ',
      '      ΓΡΑΨΕ Α[i]',
      '      i ← i + 1',
      '    ΑΛΛΙΩΣ',
      '      στοπ ← ΑΛΗΘΗΣ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'while-loop',
      prepBox: 'i ← 1, στοπ ← ΨΕΥΔΗΣ',
      cond1: 'i<=5 ΚΑΙ ΟΧΙ στοπ',
      bodyBox: 'ΑΝ Α[i]<>0: ΓΡΑΨΕ Α[i]',
      stepBox: 'i←i+1 / στοπ←ΑΛΗΘΗΣ',
      out: 'Στάση στον φρουρό',
    },
    buildSteps(values) {
      const p4 = Math.trunc(values.π4 ?? 0);
      const arr = [12, 24, 18, p4, 0];
      const out: string[] = [];
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { 'Α[4]': p4, i: '?', στοπ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr }),
        },
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'i ← 1, στοπ ← ΨΕΥΔΗΣ',
          path: LOOP_START_TO_PREP_PATH,
          vars: { 'Α[4]': p4, i: 1, στοπ: 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: 'Αρχικοποίηση δείκτη i ← 1 και λογικής σημαίας στοπ ← ΨΕΥΔΗΣ (ασφαλής έλεγχος χωρίς υπέρβαση ορίων).',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, activeIndex: 1 }),
        },
      ];

      let i = 1;
      let stop = false;
      while (i <= 5 && !stop) {
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i=${i}<=5 ΚΑΙ ΟΧΙ στοπ`,
          path: i === 1 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { i: i, 'Α[i]': arr[i - 1], στοπ: 'ΨΕΥΔΗΣ' },
          outputs: [...out],
          explanation: `i = ${i} <= 5 ΚΑΙ ΟΧΙ στοπ → ΑΛΗΘΗΣ. Είσοδος στον βρόχο για έλεγχο του Α[${i}].`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? 'active' : idx < i ? 'sorted' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });
        if (arr[i - 1] !== 0) {
          out.push(String(arr[i - 1]));
          steps.push({
            lineIndex: 10,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: `ΓΡΑΨΕ ${arr[i - 1]}`,
            path: LOOP_BODY_PATH,
            vars: { i: i, 'Α[i]': arr[i - 1], στοπ: 'ΨΕΥΔΗΣ' },
            outputs: [...out],
            explanation: `ΑΝ Α[${i}] (${arr[i - 1]}) <> 0 → ΑΛΗΘΗΣ. ΓΡΑΨΕ Α[${i}]: ${arr[i - 1]}.`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (idx === i ? 'found' : idx < i ? 'sorted' : 'default'),
              pointers: [{ label: 'i', index: i, tone: 'emerald' }],
            }),
          });
          i += 1;
          steps.push({
            lineIndex: 11,
            stateKind: 'true',
            activeNodeId: 'node-step',
            condLabel: `i ← ${i}`,
            path: LOOP_STEP_PATH,
            vars: { i: i, 'Α[i]': i <= 5 ? arr[i - 1] : '-', στοπ: 'ΨΕΥΔΗΣ' },
            outputs: [...out],
            explanation: `i ← ${i}.`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (idx < i ? 'sorted' : 'default'),
              pointers: i <= 5 ? [{ label: 'i', index: i, tone: 'sky' }] : [],
            }),
          });
        } else {
          steps.push({
            lineIndex: 9,
            stateKind: 'false',
            activeNodeId: 'node-body',
            condLabel: `Α[${i}]=0: ΨΕΥΔΗΣ`,
            path: LOOP_BODY_PATH,
            vars: { i: i, 'Α[i]': 0, στοπ: 'ΨΕΥΔΗΣ' },
            outputs: [...out],
            explanation: `ΑΝ Α[${i}] (0) <> 0 → ΨΕΥΔΗΣ: συναντήθηκε ο φρουρός 0.`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (idx === i ? 'discarded' : idx < i ? 'sorted' : 'default'),
              pointers: [{ label: 'i', index: i, tone: 'rose' }],
            }),
          });
          stop = true;
          steps.push({
            lineIndex: 13,
            stateKind: 'false',
            activeNodeId: 'node-step',
            condLabel: 'στοπ ← ΑΛΗΘΗΣ',
            path: LOOP_STEP_PATH,
            vars: { i: i, 'Α[i]': 0, στοπ: 'ΑΛΗΘΗΣ' },
            outputs: [...out],
            explanation: 'ΑΛΛΙΩΣ: στοπ ← ΑΛΗΘΗΣ ώστε να διακοπεί με ασφάλεια η ΟΣΟ.',
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (idx === i ? 'discarded' : idx < i ? 'sorted' : 'default'),
              pointers: [{ label: 'i', index: i, tone: 'rose' }],
            }),
          });
        }
      }

      steps.push(
        {
          lineIndex: 8,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: stop ? 'ΟΧΙ στοπ: ΨΕΥΔΗΣ' : 'i = 6 <= 5: ΨΕΥΔΗΣ',
          path: LOOP_COND_BACK_PATH,
          vars: { i: i, στοπ: stop ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          outputs: [...out],
          explanation: stop
            ? `Η σημαία στοπ είναι ΑΛΗΘΗΣ, άρα η συνθήκη της ΟΣΟ γίνεται ΨΕΥΔΗΣ και ο βρόχος σταματά!`
            : 'Ολοκληρώθηκαν και οι 5 θέσεις του πίνακα.',
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx < i ? 'sorted' : 'discarded'),
            pointers: i <= 5 ? [{ label: 'i', index: i, tone: 'rose' }] : [],
          }),
        },
        {
          lineIndex: 15,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Τέλος ΟΣΟ',
          path: LOOP_EXIT_PATH,
          vars: { i: i, στοπ: stop ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          outputs: [...out],
          explanation: 'Έξοδος από την ΟΣΟ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx < i ? 'sorted' : 'discarded') }),
        },
        {
          lineIndex: 16,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { i: i, στοπ: stop ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          outputs: [...out],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx < i ? 'sorted' : 'discarded') }),
        }
      );
      return steps;
    },
  },
];

export const ARRAY_TRAVERSAL_UNIT: UnitContent = {
  id: 'array-traversal',
  shortTitle: 'Προσπέλαση πίνακα',
  title: 'Προσπέλαση Μονοδιάστατου Πίνακα',
  subtitle:
    'Σειριακή, αντίστροφη και επιλεκτική επίσκεψη στοιχείων Α[i] με βρόχο ΓΙΑ ή ΟΣΟ, καθώς και επεξεργασία παράλληλων πινάκων.',
  syntaxTitle: '1. Δήλωση & Βασική Προσπέλαση Πίνακα',
  syntaxCode: `ΜΕΤΑΒΛΗΤΕΣ
  ΑΚΕΡΑΙΕΣ: Α[10], i
ΑΡΧΗ
  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 10
    ΓΡΑΨΕ Α[i]
  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Στη ΓΛΩΣΣΑ οι θέσεις ενός μονοδιάστατου πίνακα Α[Ν] αριθμούνται υποχρεωτικά από το 1 έως το Ν. Ο δείκτης i πρέπει να είναι ακέραια έκφραση εντός των ορίων [1, Ν].',
  secondaryTheory: {
    title: '2. Μορφές Προσπέλασης Πίνακα Α[Ν]',
    headers: ['Τύπος Προσπέλασης', 'Εντολή Βρόχου', 'Εφαρμογή'],
    rows: [
      { cells: ['Πλήρης σειριακή', 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν', 'Εκτύπωση, έλεγχος όλων των στοιχείων'], monoColumns: [1] },
      { cells: ['Αντίστροφη', 'ΓΙΑ i ΑΠΟ Ν ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -1', 'Εμφάνιση από το τέλος προς την αρχή'], monoColumns: [1] },
      { cells: ['Με βήμα > 1', 'ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Ν ΜΕ_ΒΗΜΑ 2', 'Μόνο άρτιες (ή περιττές) θέσεις'], monoColumns: [1] },
      { cells: ['Υπό συνθήκη', 'ΟΣΟ i <= Ν ΚΑΙ ... ΕΠΑΝΑΛΑΒΕ', 'Πρόωρη διακοπή όταν βρεθεί φρουρός'], monoColumns: [1] },
      { cells: ['Έμμεση δεικτοδότηση', 'ΣΥΧ[Α[i]] ← ΣΥΧ[Α[i]] + 1', 'Απαρίθμηση συχνοτήτων χωρίς εμφώλευση'], monoColumns: [1] },
    ],
  },
  examples: TRAV_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Αρίθμηση από το 0 αντί για το 1',
      description: 'Στη ΓΛΩΣΣΑ δεν υπάρχει θέση Α[0]. Οι δείκτες ξεκινούν πάντα από 1 έως το δηλωμένο μέγεθος Ν.',
      badCode: `ΓΙΑ i ΑΠΟ 0 ΜΕΧΡΙ Ν - 1\n  ΓΡΑΨΕ Α[i]\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΓΡΑΨΕ Α[i]\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: Έξοδος εκτός ορίων (Α[i+1] στο τέλος)',
      description: 'Όταν εξετάζουμε γειτονικά στοιχεία Α[i] και Α[i+1], το ανώτατο όριο του i πρέπει να είναι Ν-1 και όχι Ν.',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΑΝ Α[i] = Α[i + 1] ΤΟΤΕ\n    πλ ← πλ + 1\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν - 1\n  ΑΝ Α[i] = Α[i + 1] ΤΟΤΕ\n    πλ ← πλ + 1\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 3: Σύνθετη συνθήκη ΟΣΟ i <= Ν ΚΑΙ Α[i] <> 0 (χωρίς βραχυκύκλωμα)',
      description: 'Στη ΓΛΩΣΣΑ δεν υπάρχει αποτίμηση βραχυκυκλώματος (short-circuit): αξιολογούνται και οι δύο όροι του ΚΑΙ, οπότε όταν i = Ν + 1 το Α[Ν + 1] προκαλεί σφάλμα εκτός ορίων! Χρησιμοποιούμε λογική σημαία (στοπ) και έλεγχο ΑΝ μέσα στον βρόχο.',
      badCode: `ΟΣΟ i <= Ν ΚΑΙ Α[i] <> 0 ΕΠΑΝΑΛΑΒΕ\n  ! Κίνδυνος Α[Ν+1] όταν δεν υπάρχει 0!`,
      goodCode: `στοπ ← ΨΕΥΔΗΣ\nΟΣΟ i <= Ν ΚΑΙ ΟΧΙ στοπ ΕΠΑΝΑΛΑΒΕ\n  ΑΝ Α[i] <> 0 ΤΟΤΕ\n    ...\n    i ← i + 1\n  ΑΛΛΙΩΣ\n    στοπ ← ΑΛΗΘΗΣ\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 4: Σύγχυση τιμής Α[i] με δείκτη i',
      description: 'Το i είναι η θέση (δείκτης) στον πίνακα, ενώ το Α[i] είναι το περιεχόμενο της θέσης i.',
      badCode: `ΑΝ i >= 10 ΤΟΤΕ   ! Ελέγχει τη θέση, όχι την τιμή\n  πλ ← πλ + 1\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ Α[i] >= 10 ΤΟΤΕ ! Ελέγχει το περιεχόμενο\n  πλ ← πλ + 1\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 5: Συνολικές πράξεις σε όνομα πίνακα (ΓΡΑΨΕ Α, Β ← Α)',
      description: 'Το Α[20] στις ΜΕΤΑΒΛΗΤΕΣ δηλώνει 20 θέσεις, ενώ στην ΑΡΧΗ είναι το 20ό στοιχείο. Επίσης, στη ΓΛΩΣΣΑ απαγορεύεται να γράψουμε «ΓΡΑΨΕ Α» ή «Β ← Α» χωρίς δείκτη.',
      badCode: `ΓΡΑΨΕ Α\nΒ ← Α\nΑ ← Α + 1`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  Β[i] ← Α[i]\n  ΓΡΑΨΕ Α[i]\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
  ],
};
