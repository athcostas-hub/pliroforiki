import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import {
  LOOP_BODY_PATH,
  LOOP_COND_BACK_PATH,
  LOOP_COND_ENTRY_PATH,
  LOOP_END_PATH,
  LOOP_EXIT_PATH,
  LOOP_START_PATH,
  LOOP_START_TO_PREP_PATH,
  LOOP_STEP_PATH,
  makeTraversalState,
} from './arrayHelpers';

function makeStdMaxEx(cfg: {
  id: string;
  title: string;
  summary: string;
  inputsSpec: CodeExample['inputsSpec'];
  presets: CodeExample['presets'];
  lines: string[];
  getLines?: CodeExample['getLines'];
  labels: CodeExample['labels'];
  run: (values: Record<string, number>) => {
    arr: number[];
    arrName?: string;
    secName?: string;
    secArr?: Array<number | string>;
    useGte?: boolean;
    trackPos?: boolean;
    outMode: 'val' | 'pos' | 'both' | 'parallel' | 'count' | 'second';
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
        arr,
        arrName = 'Α',
        secName,
        secArr,
        useGte = false,
        outMode,
      } = cfg.run(values);
      const n = arr.length;
      let maxVal = arr[0];
      let maxPos = 1;
      let secMax = -9999;
      let tieCount = 1;

      const buildVars = (iVal: number | string): Record<string, string | number> => {
        if (outMode === 'pos') return { θεσ: maxPos, [`${arrName}[θεσ]`]: maxVal, i: iVal };
        if (outMode === 'parallel') return { θεσ: maxPos, μεγ: maxVal, 'Κ[θεσ]': secArr ? secArr[maxPos - 1] : '-', i: iVal };
        if (outMode === 'count') return { μεγ: maxVal, πλ: tieCount, i: iVal };
        if (outMode === 'second') return { μεγ1: maxVal, μεγ2: secMax === -9999 ? '?' : secMax, i: iVal };
        return { μεγ: maxVal, θεσ: maxPos, i: iVal };
      };

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { μεγ: '?', θεσ: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Εκκίνηση εύρεσης μέγιστου.',
          arrayState: makeTraversalState({ arrayName: arrName, values: arr, secondaryArrayName: secName, secondaryValues: secArr }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: `μεγ ← ${arrName}[1] (${maxVal})`,
          path: LOOP_START_TO_PREP_PATH,
          vars: buildVars(2),
          outputs: [],
          explanation: `Αρχικοποίηση με το 1ο στοιχείο: μεγ = ${maxVal} (θέση 1).`,
          arrayState: makeTraversalState({
            arrayName: arrName,
            values: arr,
            statusFn: (idx) => (idx === 1 ? 'found' : 'default'),
            pointers: [{ label: 'max', index: 1, tone: 'emerald' }],
            secondaryArrayName: secName,
            secondaryValues: secArr,
            secondaryStatusFn: (idx) => (idx === 1 ? 'found' : 'default'),
          }),
        },
      ];

      for (let i = 2; i <= n; i++) {
        const cur = arr[i - 1];
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= ${n}`,
          path: i === 2 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
          outputs: [],
          explanation: `Έλεγχος ${i} <= ${n} → ΑΛΗΘΗΣ. Εξετάζεται το ${arrName}[${i}] = ${cur}.`,
          arrayState: makeTraversalState({
            arrayName: arrName,
            values: arr,
            statusFn: (idx) => (idx === i ? 'compare' : idx === maxPos ? 'found' : idx < i ? 'sorted' : 'default'),
            pointers: [
              { label: 'max', index: maxPos, tone: 'emerald' },
              { label: 'i', index: i, tone: 'amber' },
            ],
            secondaryArrayName: secName,
            secondaryValues: secArr,
            secondaryStatusFn: (idx) => (idx === maxPos ? 'found' : 'default'),
          }),
        });

        let updated = false;
        let note = '';
        if (outMode === 'second') {
          if (cur > maxVal) {
            secMax = maxVal;
            maxVal = cur;
            maxPos = i;
            updated = true;
            note = `${cur} > μεγ1: Το 2ο μέγιστο γίνεται ${secMax} και νέο μεγ1 = ${maxVal}.`;
          } else if (cur > secMax && cur < maxVal) {
            secMax = cur;
            updated = true;
            note = `${cur} < μεγ1 αλλά > μεγ2: Νέο 2ο μέγιστο μεγ2 = ${secMax}.`;
          } else {
            note = `Το ${cur} δεν αλλάζει τα μεγ1=${maxVal}, μεγ2=${secMax === -9999 ? '?' : secMax}.`;
          }
        } else if (outMode === 'count') {
          if (cur > maxVal) {
            maxVal = cur;
            maxPos = i;
            tieCount = 1;
            updated = true;
            note = `Νέο μέγιστο ${cur}! Επαναφορά μετρητή πλ ← 1.`;
          } else if (cur === maxVal) {
            tieCount += 1;
            updated = true;
            note = `Ίσο με το μέγιστο (${cur}): Ο μετρητής γίνεται πλ = ${tieCount}.`;
          } else {
            note = `${cur} < ${maxVal}: Δεν αλλάζει το μέγιστο ούτε το πλήθος (${tieCount}).`;
          }
        } else {
          const cond = useGte ? cur >= maxVal : cur > maxVal;
          if (cond) {
            maxVal = cur;
            maxPos = i;
            updated = true;
            note = `${cur} ${useGte ? '>=' : '>'} προηγ. μεγ: Ενημέρωση μεγ ← ${maxVal}, θεσ ← ${maxPos}.`;
          } else {
            note = `${cur} ${useGte ? '<' : '<='} ${maxVal}: Παραμένει μεγ = ${maxVal} (θέση ${maxPos}).`;
          }
        }

        steps.push({
          lineIndex: 7,
          stateKind: updated ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: updated ? `Νέο max=${maxVal} [@${maxPos}]` : `Μένει max=${maxVal}`,
          path: LOOP_BODY_PATH,
          vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
          outputs: [],
          explanation: note,
          arrayState: makeTraversalState({
            arrayName: arrName,
            values: arr,
            statusFn: (idx) => (idx === maxPos ? 'found' : idx <= i ? 'sorted' : 'default'),
            pointers: [{ label: 'max', index: maxPos, tone: 'emerald' }],
            secondaryArrayName: secName,
            secondaryValues: secArr,
            secondaryStatusFn: (idx) => (idx === maxPos ? 'found' : 'default'),
            statusText: `Τρέχον max = ${maxVal} (θέση ${maxPos})`,
          }),
        });

        steps.push({
          lineIndex: cfg.lines.length - 3,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: LOOP_STEP_PATH,
          vars: buildVars(i + 1),
          outputs: [],
          explanation: `Αύξηση i σε ${i + 1}.`,
          arrayState: makeTraversalState({
            arrayName: arrName,
            values: arr,
            statusFn: (idx) => (idx === maxPos ? 'found' : idx <= i ? 'sorted' : 'default'),
            pointers: [{ label: 'max', index: maxPos, tone: 'emerald' }],
            secondaryArrayName: secName,
            secondaryValues: secArr,
            secondaryStatusFn: (idx) => (idx === maxPos ? 'found' : 'default'),
          }),
        });
      }

      const finalOut =
        outMode === 'pos'
          ? String(maxPos)
          : outMode === 'both'
            ? `${maxVal} ${maxPos}`
            : outMode === 'parallel'
              ? `${secArr ? secArr[maxPos - 1] : ''} ${maxVal}`
              : outMode === 'count'
                ? `${maxVal} ${tieCount}`
                : outMode === 'second'
                  ? String(secMax)
                  : String(maxVal);

      steps.push(
        {
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: `i = ${n + 1} <= ${n}: ΨΕΥΔΗΣ`,
          path: LOOP_COND_BACK_PATH,
          vars: buildVars(n + 1),
          outputs: [],
          explanation: 'Τέλος επανάληψης.',
          arrayState: makeTraversalState({
            arrayName: arrName,
            values: arr,
            statusFn: (idx) => (idx === maxPos ? 'found' : 'discarded'),
            pointers: [{ label: 'max', index: maxPos, tone: 'emerald' }],
            secondaryArrayName: secName,
            secondaryValues: secArr,
            secondaryStatusFn: (idx) => (idx === maxPos ? 'found' : 'discarded'),
          }),
        },
        {
          lineIndex: cfg.lines.length - 2,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${finalOut}`,
          path: LOOP_EXIT_PATH,
          vars: buildVars('-'),
          outputs: [finalOut],
          explanation: `ΓΡΑΨΕ: ${finalOut}.`,
          arrayState: makeTraversalState({
            arrayName: arrName,
            values: arr,
            statusFn: (idx) => (idx === maxPos ? 'found' : 'discarded'),
            pointers: [{ label: 'max', index: maxPos, tone: 'emerald' }],
            secondaryArrayName: secName,
            secondaryValues: secArr,
            secondaryStatusFn: (idx) => (idx === maxPos ? 'found' : 'discarded'),
          }),
        },
        {
          lineIndex: cfg.lines.length - 1,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: buildVars('-'),
          outputs: [finalOut],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({
            arrayName: arrName,
            values: arr,
            statusFn: (idx) => (idx === maxPos ? 'found' : 'discarded'),
            pointers: [{ label: 'max', index: maxPos, tone: 'emerald' }],
            secondaryArrayName: secName,
            secondaryValues: secArr,
            secondaryStatusFn: (idx) => (idx === maxPos ? 'found' : 'discarded'),
          }),
        }
      );
      return steps;
    },
  };
}

const MAX_EXAMPLES: CodeExample[] = [
  makeStdMaxEx({
    id: 'max-basic',
    title: 'Κλασική εύρεση μεγίστου',
    summary: 'Αρχικοποίηση μεγ ← Α[1] και σύγκριση από τη θέση 2 έως το τέλος του πίνακα.',
    inputsSpec: [{ name: 'Α3', min: 10, max: 90, step: 5 }],
    presets: [
      { label: 'Α3 = 65', values: { Α3: 65 } },
      { label: 'Α3 = 20', values: { Α3: 20 } },
      { label: 'Α3 = 90', values: { Α3: 90 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μέγιστο_Πίνακα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μεγ, i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [24, 42, 65, 38, 55]',
      '  μεγ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > μεγ ΤΟΤΕ',
      '      μεγ ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Μέγιστο_Πίνακα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μεγ, i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [24, 42, ${Math.trunc(v.Α3 ?? 65)}, 38, 55]`,
      '  μεγ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > μεγ ΤΟΤΕ',
      '      μεγ ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'μεγ←Α[1], i←2',
      cond1: 'i <= 5',
      bodyBox: 'ΑΝ Α[i]>μεγ: μεγ←Α[i]',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ μεγ',
    },
    run: (v) => ({ arr: [24, 42, Math.trunc(v.Α3 ?? 65), 38, 55], outMode: 'val' }),
  }),
  makeStdMaxEx({
    id: 'max-position',
    title: 'Θέση μέγιστου (θεσ)',
    summary: 'Εύρεση της θέσης θεσ του μέγιστου στοιχείου χωρίς επιπλέον μεταβλητή μεγ: Α[i] > Α[θεσ].',
    inputsSpec: [{ name: 'Α4', min: 10, max: 95, step: 5 }],
    presets: [
      { label: 'Α4 = 85', values: { Α4: 85 } },
      { label: 'Α4 = 15', values: { Α4: 15 } },
      { label: 'Α4 = 50', values: { Α4: 50 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Θέση_Μεγίστου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], θεσ, i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [30, 50, 40, 85, 25]',
      '  θεσ ← 1',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > Α[θεσ] ΤΟΤΕ',
      '      θεσ ← i',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ θεσ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Θέση_Μεγίστου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], θεσ, i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [30, 50, 40, ${Math.trunc(v.Α4 ?? 85)}, 25]`,
      '  θεσ ← 1',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > Α[θεσ] ΤΟΤΕ',
      '      θεσ ← i',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ θεσ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'θεσ ← 1, i ← 2',
      cond1: 'i <= 5',
      bodyBox: 'ΑΝ Α[i]>Α[θεσ]: θεσ←i',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ θεσ',
    },
    run: (v) => ({ arr: [30, 50, 40, Math.trunc(v.Α4 ?? 85), 25], trackPos: true, outMode: 'pos' }),
  }),
  makeStdMaxEx({
    id: 'max-negatives',
    title: 'Μέγιστο αρνητικών αριθμών',
    summary: 'Απόδειξη γιατί αρχικοποιούμε μεγ ← Α[1] και ΠΟΤΕ μεγ ← 0 όταν οι τιμές είναι αρνητικές.',
    inputsSpec: [{ name: 'Α2', min: -30, max: -1, step: 1 }],
    presets: [
      { label: 'Α2 = -4', values: { Α2: -4 } },
      { label: 'Α2 = -20', values: { Α2: -20 } },
      { label: 'Α2 = -2', values: { Α2: -2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μέγιστο_Αρνητικών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μεγ, i',
      'ΑΡΧΗ',
      '  ! Όλοι αρνητικοί: Α = [-15, -4, -12, -8, -22]',
      '  μεγ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > μεγ ΤΟΤΕ',
      '      μεγ ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Μέγιστο_Αρνητικών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μεγ, i',
      'ΑΡΧΗ',
      `  ! Όλοι αρνητικοί: Α = [-15, ${Math.trunc(v.Α2 ?? -4)}, -12, -8, -22]`,
      '  μεγ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > μεγ ΤΟΤΕ',
      '      μεγ ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'μεγ←Α[1], i←2',
      cond1: 'i <= 5',
      bodyBox: 'ΑΝ Α[i]>μεγ: μεγ←Α[i]',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ μεγ',
    },
    run: (v) => ({ arr: [-15, Math.trunc(v.Α2 ?? -4), -12, -8, -22], outMode: 'val' }),
  }),
  makeStdMaxEx({
    id: 'max-parallel-student',
    title: 'Κωδικός μέγιστου (παράλληλος)',
    summary: 'Εύρεση της θέσης θεσ του υψηλότερου βαθμού Β[θεσ] για εμφάνιση του παράλληλου Κ[θεσ].',
    inputsSpec: [{ name: 'Β5', min: 10, max: 20, step: 1 }],
    presets: [
      { label: 'Β5 = 20', values: { Β5: 20 } },
      { label: 'Β5 = 12', values: { Β5: 12 } },
      { label: 'Β5 = 19', values: { Β5: 19 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Καλύτερος_Μαθητής',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Β[5], Κ[5], θεσ, i',
      'ΑΡΧΗ',
      '  ! Παράλληλοι Κ (κωδικοί) & Β (βαθμοί)',
      '  θεσ ← 1',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Β[i] > Β[θεσ] ΤΟΤΕ',
      '      θεσ ← i',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Κ[θεσ], Β[θεσ]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'θεσ ← 1, i ← 2',
      cond1: 'i <= 5',
      bodyBox: 'ΑΝ Β[i]>Β[θεσ]: θεσ←i',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ Κ[θεσ], Β[θεσ]',
    },
    run: (v) => ({
      arrName: 'Β',
      arr: [14, 18, 16, 17, Math.trunc(v.Β5 ?? 20)],
      secName: 'Κ',
      secArr: [101, 102, 103, 104, 105],
      outMode: 'parallel',
    }),
  }),
  makeStdMaxEx({
    id: 'max-tie-last',
    title: 'Τελευταία εμφάνιση max (>=)',
    summary: 'Όταν υπάρχουν ίσα μέγιστα, η συνθήκη >= κρατά την ΤΕΛΕΥΤΑΙΑ θέση αντί της 1ης.',
    inputsSpec: [{ name: 'Α5', min: 20, max: 50, step: 10 }],
    presets: [
      { label: 'Α5 = 40 (ισοπαλία)', values: { Α5: 40 } },
      { label: 'Α5 = 50 (νέο max)', values: { Α5: 50 } },
      { label: 'Α5 = 20', values: { Α5: 20 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Τελευταία_Θέση_Μαξ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], θεσ, i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [10, 40, 25, 40, 40] — χρήση >=',
      '  θεσ ← 1',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] >= Α[θεσ] ΤΟΤΕ',
      '      θεσ ← i',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[θεσ], θεσ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Τελευταία_Θέση_Μαξ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], θεσ, i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [10, 40, 25, 40, ${Math.trunc(v.Α5 ?? 40)}] — χρήση >=`,
      '  θεσ ← 1',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] >= Α[θεσ] ΤΟΤΕ',
      '      θεσ ← i',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[θεσ], θεσ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'θεσ ← 1, i ← 2',
      cond1: 'i <= 5',
      bodyBox: 'ΑΝ Α[i]>=Α[θεσ]: θεσ←i',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ Α[θεσ], θεσ',
    },
    run: (v) => ({ arr: [10, 40, 25, 40, Math.trunc(v.Α5 ?? 40)], useGte: true, outMode: 'both' }),
  }),
  makeStdMaxEx({
    id: 'max-count-ties',
    title: 'Πλήθος εμφανίσεων μεγίστου',
    summary: 'Μέτρηση σε ένα μόνο πέρασμα: αν Α[i]>μεγ γίνεται πλ←1, αν Α[i]=μεγ γίνεται πλ←πλ+1.',
    inputsSpec: [{ name: 'Α4', min: 15, max: 35, step: 5 }],
    presets: [
      { label: 'Α4 = 30 (3 φορές)', values: { Α4: 30 } },
      { label: 'Α4 = 35 (1 φορά)', values: { Α4: 35 } },
      { label: 'Α4 = 15 (2 φορές)', values: { Α4: 15 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Πλήθος_Μεγίστου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μεγ, πλ, i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [30, 12, 30, 30, 18]',
      '  μεγ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i]>μεγ -> πλ←1, ΑΛΛΙΩΣ_ΑΝ Α[i]=μεγ -> πλ+1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ, πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Πλήθος_Μεγίστου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μεγ, πλ, i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [30, 12, 30, ${Math.trunc(v.Α4 ?? 30)}, 18]`,
      '  μεγ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i]>μεγ -> πλ←1, ΑΛΛΙΩΣ_ΑΝ Α[i]=μεγ -> πλ+1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ, πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'μεγ←Α[1], πλ←1',
      cond1: 'i <= 5',
      bodyBox: 'Έλεγχος > ή = μεγ',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ μεγ, πλ',
    },
    run: (v) => ({ arr: [30, 12, 30, Math.trunc(v.Α4 ?? 30), 18], outMode: 'count' }),
  }),
  makeStdMaxEx({
    id: 'max-second-largest',
    title: '2ο μεγαλύτερο στοιχείο',
    summary: 'Εύρεση μεγ1 και μεγ2 με μετατόπιση μεγ2 ← μεγ1 όταν βρεθεί μεγαλύτερο στοιχείο.',
    inputsSpec: [{ name: 'Α3', min: 10, max: 60, step: 5 }],
    presets: [
      { label: 'Α3 = 45', values: { Α3: 45 } },
      { label: 'Α3 = 60', values: { Α3: 60 } },
      { label: 'Α3 = 25', values: { Α3: 25 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Δεύτερο_Μέγιστο',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μεγ1, μεγ2, i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [20, 50, 45, 35, 15]',
      '  μεγ1 ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    Ενημέρωση μεγ1 και μεγ2 με Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ2',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Δεύτερο_Μέγιστο',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μεγ1, μεγ2, i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [20, 50, ${Math.trunc(v.Α3 ?? 45)}, 35, 15]`,
      '  μεγ1 ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    Ενημέρωση μεγ1 και μεγ2 με Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ2',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'μεγ1←Α[1], i←2',
      cond1: 'i <= 5',
      bodyBox: 'Ενημέρωση μεγ1, μεγ2',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ μεγ2',
    },
    run: (v) => ({ arr: [20, 50, Math.trunc(v.Α3 ?? 45), 35, 15], outMode: 'second' }),
  }),
  {
    id: 'max-filtered-even',
    title: 'Μέγιστο υπό συνθήκη (άρτιος)',
    summary: 'Όταν ψάχνουμε μέγιστο με περιορισμό, ΔΕΝ αρκεί μεγ←Α[1]· χρησιμοποιούμε σημαία βρέθηκε.',
    inputsSpec: [{ name: 'Α2', min: 3, max: 40, step: 1 }],
    presets: [
      { label: 'Α2 = 28 (άρτιος)', values: { Α2: 28 } },
      { label: 'Α2 = 15 (περιττός)', values: { Α2: 15 } },
      { label: 'Α2 = 36 (άρτιος)', values: { Α2: 36 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μέγιστος_Άρτιος',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μεγ, i',
      '  ΛΟΓΙΚΕΣ: βρέθηκε',
      'ΑΡΧΗ',
      '  ! Έστω Α = [19, 28, 11, 22, 9]',
      '  βρέθηκε ← ΨΕΥΔΗΣ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] MOD 2 = 0 ΤΟΤΕ',
      '      ΑΝ ΟΧΙ βρέθηκε Ή Α[i] > μεγ ΤΟΤΕ',
      '        μεγ ← Α[i]',
      '        βρέθηκε ← ΑΛΗΘΗΣ',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ μεγ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (values) => [
      'ΠΡΟΓΡΑΜΜΑ Μέγιστος_Άρτιος',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μεγ, i',
      '  ΛΟΓΙΚΕΣ: βρέθηκε',
      'ΑΡΧΗ',
      `  ! Έστω Α = [19, ${Math.trunc(values.Α2 ?? 28)}, 11, 22, 9]`,
      '  βρέθηκε ← ΨΕΥΔΗΣ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] MOD 2 = 0 ΤΟΤΕ',
      '      ΑΝ ΟΧΙ βρέθηκε Ή Α[i] > μεγ ΤΟΤΕ',
      '        μεγ ← Α[i]',
      '        βρέθηκε ← ΑΛΗΘΗΣ',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ μεγ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'βρέθηκε ← ΨΕΥΔΗΣ',
      cond1: 'i <= 5',
      bodyBox: 'ΑΝ άρτιος & > μεγ',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ μεγ',
    },
    buildSteps(values) {
      const a2 = Math.trunc(values.Α2 ?? 28);
      const arr = [19, a2, 11, 22, 9];
      let found = false;
      let maxVal: number | string = '?';
      let maxIdx = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { βρέθηκε: '?', μεγ: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr }),
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'βρέθηκε ← ΨΕΥΔΗΣ',
          path: LOOP_START_TO_PREP_PATH,
          vars: { βρέθηκε: 'ΨΕΥΔΗΣ', μεγ: '?', i: 1 },
          outputs: [],
          explanation: 'Αρχικοποίηση σημαίας βρέθηκε ← ΨΕΥΔΗΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, activeIndex: 1 }),
        },
      ];

      for (let i = 1; i <= 5; i++) {
        const cur = arr[i - 1];
        const isEven = cur % 2 === 0;
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= 5`,
          path: i === 1 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μεγ: maxVal, i: i, 'Α[i]': cur },
          outputs: [],
          explanation: `Έλεγχος ${i} <= 5 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? 'compare' : idx === maxIdx ? 'found' : idx < i ? 'discarded' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });

        let updated = false;
        if (isEven && (!found || cur > Number(maxVal))) {
          found = true;
          maxVal = cur;
          maxIdx = i;
          updated = true;
        }
        steps.push({
          lineIndex: 8,
          stateKind: updated ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: isEven ? `${cur} άρτιος` : `${cur} περιττός`,
          path: LOOP_BODY_PATH,
          vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μεγ: maxVal, i: i },
          outputs: [],
          explanation: updated
            ? `Το ${cur} είναι άρτιο & μεγαλύτερο → μεγ = ${maxVal}, βρέθηκε = ΑΛΗΘΗΣ.`
            : isEven
              ? `Το ${cur} είναι άρτιο αλλά <= ${maxVal}.`
              : `Το ${cur} είναι περιττό → παραλείπεται.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === maxIdx ? 'found' : idx <= i ? 'discarded' : 'default'),
            pointers: maxIdx > 0 ? [{ label: 'max', index: maxIdx, tone: 'emerald' }] : [],
          }),
        });
        steps.push({
          lineIndex: 14,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: LOOP_STEP_PATH,
          vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μεγ: maxVal, i: i + 1 },
          outputs: [],
          explanation: `i ← ${i + 1}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === maxIdx ? 'found' : idx <= i ? 'discarded' : 'default'),
          }),
        });
      }

      steps.push(
        {
          lineIndex: 7,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'i = 6 <= 5: ΨΕΥΔΗΣ',
          path: LOOP_COND_BACK_PATH,
          vars: { βρέθηκε: 'ΑΛΗΘΗΣ', μεγ: maxVal, i: 6 },
          outputs: [],
          explanation: 'Τέλος.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === maxIdx ? 'found' : 'discarded') }),
        },
        {
          lineIndex: 16,
          stateKind: 'true',
          activeNodeId: 'node-out',
          condLabel: `max άρτιος = ${maxVal}`,
          path: LOOP_EXIT_PATH,
          vars: { μεγ: maxVal },
          outputs: [String(maxVal)],
          explanation: `ΓΡΑΨΕ μεγ: ${maxVal}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === maxIdx ? 'found' : 'discarded') }),
        },
        {
          lineIndex: 18,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { μεγ: maxVal },
          outputs: [String(maxVal)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === maxIdx ? 'found' : 'discarded') }),
        }
      );
      return steps;
    },
  },
];

export const ARRAY_MAX_UNIT: UnitContent = {
  id: 'array-max',
  shortTitle: 'Εύρεση max',
  title: 'Εύρεση Μεγίστου Πίνακα (max)',
  subtitle:
    'Υπολογισμός μέγιστης τιμής, θέσης μέγιστου, παραλλήλων δεδομένων, πλήθους ισοπαλιών και μέγιστου υπό συνθήκη.',
  syntaxTitle: '1. Πρότυπος Αλγόριθμος Εύρεσης Μεγίστου',
  syntaxCode: `μεγ ← Α[1]
θεσ ← 1
ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Ν
  ΑΝ Α[i] > μεγ ΤΟΤΕ
    μεγ ← Α[i]
    θεσ ← i
  ΤΕΛΟΣ_ΑΝ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Αρχικοποιούμε ΠΑΝΤΑ το μεγ με το πρώτο στοιχείο Α[1] (και τη θέση θεσ ← 1) και ελέγχουμε τα υπόλοιπα στοιχεία από i = 2 έως Ν. Έτσι ο αλγόριθμος λειτουργεί σωστά και για αρνητικούς αριθμούς.',
  secondaryTheory: {
    title: '2. Τεχνικές & Παραλλαγές Εύρεσης Μεγίστου',
    headers: ['Παραλλαγή', 'Συνθήκη / Δομή', 'Χρήση'],
    rows: [
      { cells: ['Τιμή & 1η θέση max', 'ΑΝ Α[i] > μεγ ΤΟΤΕ ...', 'Αγνοεί μεταγενέστερες ισοπαλίες'], monoColumns: [1] },
      { cells: ['Τελευταία θέση max', 'ΑΝ Α[i] >= μεγ ΤΟΤΕ ...', 'Επιλέγει τη μεγαλύτερη θέση σε ισοπαλία'], monoColumns: [1] },
      { cells: ['Μόνο με δείκτη θεσ', 'θεσ ← 1, ΑΝ Α[i] > Α[θεσ]', 'Αποφεύγει την έξτρα μεταβλητή μεγ'], monoColumns: [1] },
      { cells: ['Υπό συνθήκη (φίλτρο)', 'βρέθηκε ← ΨΕΥΔΗΣ', 'Όταν το Α[1] μπορεί να μην πληροί το κριτήριο'], monoColumns: [1] },
    ],
  },
  examples: MAX_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Αρχικοποίηση μεγ ← 0 αντί για μεγ ← Α[1]',
      description: 'Αν όλα τα στοιχεία του πίνακα είναι αρνητικά (π.χ. θερμοκρασίες -5, -12, -3), το μεγ ← 0 θα δώσει λανθασμένα απάντηση 0!',
      badCode: `μεγ ← 0\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΑΝ Α[i] > μεγ ΤΟΤΕ\n    μεγ ← Α[i]\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `μεγ ← Α[1]\nΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Ν\n  ΑΝ Α[i] > μεγ ΤΟΤΕ\n    μεγ ← Α[i]\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: Μη επαναφορά μετρητή σε πλήθος ισοπαλιών max',
      description: 'Όταν μετράμε πόσες φορές εμφανίζεται το μέγιστο σε ένα πέρασμα, αν βρεθεί ΝΕΟ αυστηρά μεγαλύτερο στοιχείο πρέπει ο μετρητής να ξαναγίνει 1.',
      badCode: `ΑΝ Α[i] >= μεγ ΤΟΤΕ\n  μεγ ← Α[i]\n  πλ ← πλ + 1`,
      goodCode: `ΑΝ Α[i] > μεγ ΤΟΤΕ\n  μεγ ← Α[i]\n  πλ ← 1\nΑΛΛΙΩΣ_ΑΝ Α[i] = μεγ ΤΟΤΕ\n  πλ ← πλ + 1\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 3: Λάθος αρχικοποίηση θεσ ← Α[1]',
      description: 'Η θέση θεσ είναι ΔΕΙΚΤΗΣ (από 1 έως Ν), ενώ το μεγ είναι ΤΙΜΗ. Μην συγχέετε θεσ ← 1 με μεγ ← Α[1].',
      badCode: `θεσ ← Α[1]`,
      goodCode: `θεσ ← 1\nμεγ ← Α[1]`,
    },
    {
      title: 'Παγίδα 4: Απλό μεγ ← Α[1] σε μέγιστο υπό συνθήκη',
      description: 'Αν ζητείται ο μέγιστος άρτιος και το Α[1] είναι περιττό (π.χ. 99), το μεγ ← Α[1] καταστρέφει το αποτέλεσμα. Χρησιμοποιήστε λογική μεταβλητή-σημαία (π.χ. βρέθηκε ← ΨΕΥΔΗΣ).',
      badCode: `μεγ ← Α[1]\nΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Ν\n  ΑΝ Α[i] MOD 2 = 0 ΚΑΙ Α[i] > μεγ ...`,
      goodCode: `βρέθηκε ← ΨΕΥΔΗΣ\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΑΝ Α[i] MOD 2 = 0 ΚΑΙ (ΟΧΙ βρέθηκε Η Α[i] > μεγ) ΤΟΤΕ ...`,
    },
    {
      title: 'Παγίδα 5: Υποβιβασμός στον αλγόριθμο 2ου μεγίστου',
      description: 'Όταν βρίσκουμε νέο μέγιστο (Α[i] > μεγ1), ΠΡΩΤΑ μεταφέρουμε το παλιό μέγιστο στο μεγ2 (μεγ2 ← μεγ1) και ΜΕΤΑ ενημερώνουμε το μεγ1 ← Α[i].',
      badCode: `ΑΝ Α[i] > μεγ1 ΤΟΤΕ\n  μεγ1 ← Α[i]\n  μεγ2 ← μεγ1  ! Τα δύο γίνονται ίσα!`,
      goodCode: `ΑΝ Α[i] > μεγ1 ΤΟΤΕ\n  μεγ2 ← μεγ1\n  μεγ1 ← Α[i]`,
    },
  ],
};
