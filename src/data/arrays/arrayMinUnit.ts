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

function makeStdMinEx(cfg: {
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
    useLte?: boolean;
    outMode: 'val' | 'pos' | 'both' | 'parallel' | 'range' | 'second';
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
      const { arr, arrName = 'Α', secName, secArr, useLte = false, outMode } = cfg.run(values);
      const n = arr.length;
      let minVal = arr[0];
      let minPos = 1;
      let maxVal = arr[0];
      let secMin = 9999;

      const buildVars = (iVal: number | string): Record<string, string | number> => {
        if (outMode === 'pos') return { θεσ: minPos, [`${arrName}[θεσ]`]: minVal, i: iVal };
        if (outMode === 'parallel') return { θεσ: minPos, μικ: minVal, 'Κ[θεσ]': secArr ? secArr[minPos - 1] : '-', i: iVal };
        if (outMode === 'range') return { μικ: minVal, μεγ: maxVal, i: iVal };
        if (outMode === 'second') return { μικ1: minVal, μικ2: secMin === 9999 ? '?' : secMin, i: iVal };
        return { μικ: minVal, θεσ: minPos, i: iVal };
      };

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { μικ: '?', θεσ: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Εκκίνηση εύρεσης ελάχιστου.',
          arrayState: makeTraversalState({ arrayName: arrName, values: arr, secondaryArrayName: secName, secondaryValues: secArr }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: `μικ ← ${arrName}[1] (${minVal})`,
          path: LOOP_START_TO_PREP_PATH,
          vars: buildVars(2),
          outputs: [],
          explanation: `Αρχικοποίηση με το 1ο στοιχείο: μικ = ${minVal} (θέση 1).`,
          arrayState: makeTraversalState({
            arrayName: arrName,
            values: arr,
            statusFn: (idx) => (idx === 1 ? 'found' : 'default'),
            pointers: [{ label: 'min', index: 1, tone: 'emerald' }],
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
            statusFn: (idx) => (idx === i ? 'compare' : idx === minPos ? 'found' : idx < i ? 'sorted' : 'default'),
            pointers: [
              { label: 'min', index: minPos, tone: 'emerald' },
              { label: 'i', index: i, tone: 'amber' },
            ],
            secondaryArrayName: secName,
            secondaryValues: secArr,
            secondaryStatusFn: (idx) => (idx === minPos ? 'found' : 'default'),
          }),
        });

        let updated = false;
        let note = '';
        if (outMode === 'second') {
          if (cur < minVal) {
            secMin = minVal;
            minVal = cur;
            minPos = i;
            updated = true;
            note = `${cur} < μικ1: Νέο μικ1 = ${minVal} και 2ο ελάχιστο μικ2 = ${secMin}.`;
          } else if (cur < secMin && cur > minVal) {
            secMin = cur;
            updated = true;
            note = `${cur} > μικ1 αλλά < μικ2: Νέο 2ο ελάχιστο μικ2 = ${secMin}.`;
          } else {
            note = `Δεν αλλάζουν τα μικ1=${minVal}, μικ2=${secMin === 9999 ? '?' : secMin}.`;
          }
        } else if (outMode === 'range') {
          if (cur < minVal) {
            minVal = cur;
            minPos = i;
            updated = true;
            note = `Νέο μικ ← ${minVal} (μεγ=${maxVal}).`;
          } else if (cur > maxVal) {
            maxVal = cur;
            updated = true;
            note = `Νέο μεγ ← ${maxVal} (μικ=${minVal}).`;
          } else {
            note = `Εντός [${minVal}, ${maxVal}]: Καμία αλλαγή.`;
          }
        } else {
          const cond = useLte ? cur <= minVal : cur < minVal;
          if (cond) {
            minVal = cur;
            minPos = i;
            updated = true;
            note = `${cur} ${useLte ? '<=' : '<'} προηγ. μικ: Ενημέρωση μικ ← ${minVal}, θεσ ← ${minPos}.`;
          } else {
            note = `${cur} ${useLte ? '>' : '>='} ${minVal}: Παραμένει μικ = ${minVal} (θέση ${minPos}).`;
          }
        }

        steps.push({
          lineIndex: 7,
          stateKind: updated ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: updated ? `Νέο min=${minVal}` : `Μένει min=${minVal}`,
          path: LOOP_BODY_PATH,
          vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
          outputs: [],
          explanation: note,
          arrayState: makeTraversalState({
            arrayName: arrName,
            values: arr,
            statusFn: (idx) => (idx === minPos ? 'found' : idx <= i ? 'sorted' : 'default'),
            pointers: [{ label: 'min', index: minPos, tone: 'emerald' }],
            secondaryArrayName: secName,
            secondaryValues: secArr,
            secondaryStatusFn: (idx) => (idx === minPos ? 'found' : 'default'),
            statusText: `Τρέχον min = ${minVal} (θέση ${minPos})`,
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
            statusFn: (idx) => (idx === minPos ? 'found' : idx <= i ? 'sorted' : 'default'),
            pointers: [{ label: 'min', index: minPos, tone: 'emerald' }],
            secondaryArrayName: secName,
            secondaryValues: secArr,
            secondaryStatusFn: (idx) => (idx === minPos ? 'found' : 'default'),
          }),
        });
      }

      const finalOut =
        outMode === 'pos'
          ? String(minPos)
          : outMode === 'both'
            ? `${minVal} ${minPos}`
            : outMode === 'parallel'
              ? `${secArr ? secArr[minPos - 1] : ''} ${minVal}`
              : outMode === 'range'
                ? String(maxVal - minVal)
                : outMode === 'second'
                  ? String(secMin)
                  : String(minVal);

      steps.push(
        {
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: `i = ${n + 1} <= ${n}: ΨΕΥΔΗΣ`,
          path: LOOP_COND_BACK_PATH,
          vars: buildVars(n + 1),
          outputs: [],
          explanation: 'Τέλος.',
          arrayState: makeTraversalState({
            arrayName: arrName,
            values: arr,
            statusFn: (idx) => (idx === minPos ? 'found' : 'discarded'),
            pointers: [{ label: 'min', index: minPos, tone: 'emerald' }],
            secondaryArrayName: secName,
            secondaryValues: secArr,
            secondaryStatusFn: (idx) => (idx === minPos ? 'found' : 'discarded'),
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
            statusFn: (idx) => (idx === minPos ? 'found' : 'discarded'),
            pointers: [{ label: 'min', index: minPos, tone: 'emerald' }],
            secondaryArrayName: secName,
            secondaryValues: secArr,
            secondaryStatusFn: (idx) => (idx === minPos ? 'found' : 'discarded'),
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
            statusFn: (idx) => (idx === minPos ? 'found' : 'discarded'),
            pointers: [{ label: 'min', index: minPos, tone: 'emerald' }],
            secondaryArrayName: secName,
            secondaryValues: secArr,
            secondaryStatusFn: (idx) => (idx === minPos ? 'found' : 'discarded'),
          }),
        }
      );
      return steps;
    },
  };
}

const MIN_EXAMPLES: CodeExample[] = [
  makeStdMinEx({
    id: 'min-basic',
    title: 'Κλασική εύρεση ελαχίστου',
    summary: 'Αρχικοποίηση μικ ← Α[1] και σύγκριση από i = 2 έως 5 με Α[i] < μικ.',
    inputsSpec: [{ name: 'Α3', min: 1, max: 50, step: 1 }],
    presets: [
      { label: 'Α3 = 9', values: { Α3: 9 } },
      { label: 'Α3 = 35', values: { Α3: 35 } },
      { label: 'Α3 = 4', values: { Α3: 4 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ελάχιστο_Πίνακα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μικ, i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [28, 17, 9, 41, 14]',
      '  μικ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] < μικ ΤΟΤΕ',
      '      μικ ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μικ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Ελάχιστο_Πίνακα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μικ, i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [28, 17, ${Math.trunc(v.Α3 ?? 9)}, 41, 14]`,
      '  μικ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] < μικ ΤΟΤΕ',
      '      μικ ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μικ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'μικ←Α[1], i←2',
      cond1: 'i <= 5',
      bodyBox: 'ΑΝ Α[i]<μικ: μικ←Α[i]',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ μικ',
    },
    run: (v) => ({ arr: [28, 17, Math.trunc(v.Α3 ?? 9), 41, 14], outMode: 'val' }),
  }),
  makeStdMinEx({
    id: 'min-position',
    title: 'Θέση ελαχίστου (θεσ)',
    summary: 'Εντοπισμός της θέσης του ελάχιστου στοιχείου με θεσ ← 1 και Α[i] < Α[θεσ].',
    inputsSpec: [{ name: 'Α4', min: 2, max: 50, step: 2 }],
    presets: [
      { label: 'Α4 = 6', values: { Α4: 6 } },
      { label: 'Α4 = 30', values: { Α4: 30 } },
      { label: 'Α4 = 2', values: { Α4: 2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Θέση_Ελαχίστου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], θεσ, i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [19, 12, 27, 6, 15]',
      '  θεσ ← 1',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] < Α[θεσ] ΤΟΤΕ',
      '      θεσ ← i',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ θεσ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Θέση_Ελαχίστου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], θεσ, i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [19, 12, 27, ${Math.trunc(v.Α4 ?? 6)}, 15]`,
      '  θεσ ← 1',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] < Α[θεσ] ΤΟΤΕ',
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
      bodyBox: 'ΑΝ Α[i]<Α[θεσ]: θεσ←i',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ θεσ',
    },
    run: (v) => ({ arr: [19, 12, 27, Math.trunc(v.Α4 ?? 6), 15], outMode: 'pos' }),
  }),
  makeStdMinEx({
    id: 'min-large-values',
    title: 'Μεγάλες τιμές (όχι μικ←100)',
    summary: 'Γιατί αρχικοποιούμε μικ ← Α[1] και ΠΟΤΕ αυθαίρετη τιμή (π.χ. μικ ← 100).',
    inputsSpec: [{ name: 'Α2', min: 150, max: 600, step: 50 }],
    presets: [
      { label: 'Α2 = 250', values: { Α2: 250 } },
      { label: 'Α2 = 450', values: { Α2: 450 } },
      { label: 'Α2 = 150', values: { Α2: 150 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ελάχιστο_Μεγάλων_Τιμών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μικ, i',
      'ΑΡΧΗ',
      '  ! Όλες οι τιμές > 100: Α = [380, 250, 510, 290, 420]',
      '  μικ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] < μικ ΤΟΤΕ',
      '      μικ ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μικ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Ελάχιστο_Μεγάλων_Τιμών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μικ, i',
      'ΑΡΧΗ',
      `  ! Όλες οι τιμές > 100: Α = [380, ${Math.trunc(v.Α2 ?? 250)}, 510, 290, 420]`,
      '  μικ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] < μικ ΤΟΤΕ',
      '      μικ ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μικ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'μικ←Α[1], i←2',
      cond1: 'i <= 5',
      bodyBox: 'ΑΝ Α[i]<μικ: μικ←Α[i]',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ μικ',
    },
    run: (v) => ({ arr: [380, Math.trunc(v.Α2 ?? 250), 510, 290, 420], outMode: 'val' }),
  }),
  makeStdMinEx({
    id: 'min-parallel-cheapest',
    title: 'Φθηνότερο προϊόν (παράλληλος)',
    summary: 'Αναζήτηση θέσης ελάχιστης τιμής στον Τ και εμφάνιση του παράλληλου κωδικού Κ[θεσ].',
    inputsSpec: [{ name: 'Τ3', min: 5, max: 40, step: 5 }],
    presets: [
      { label: 'Τ3 = 10', values: { Τ3: 10 } },
      { label: 'Τ3 = 30', values: { Τ3: 30 } },
      { label: 'Τ3 = 5', values: { Τ3: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φθηνότερο_Προϊόν',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Τ[5], Κ[5], θεσ, i',
      'ΑΡΧΗ',
      '  ! Παράλληλοι Κ (κωδικοί) & Τ (τιμές €)',
      '  θεσ ← 1',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Τ[i] < Τ[θεσ] ΤΟΤΕ',
      '      θεσ ← i',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Κ[θεσ], Τ[θεσ]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'θεσ ← 1, i ← 2',
      cond1: 'i <= 5',
      bodyBox: 'ΑΝ Τ[i]<Τ[θεσ]: θεσ←i',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ Κ[θεσ], Τ[θεσ]',
    },
    run: (v) => ({
      arrName: 'Τ',
      arr: [35, 22, Math.trunc(v.Τ3 ?? 10), 40, 18],
      secName: 'Κ',
      secArr: [201, 202, 203, 204, 205],
      outMode: 'parallel',
    }),
  }),
  makeStdMinEx({
    id: 'min-tie-last',
    title: 'Τελευταία εμφάνιση min (<=)',
    summary: 'Με τη συνθήκη Α[i] <= Α[θεσ] επιλέγεται η τελευταία θέση σε περίπτωση ισοπαλίας.',
    inputsSpec: [{ name: 'Α5', min: 5, max: 20, step: 5 }],
    presets: [
      { label: 'Α5 = 10 (ισοπαλία)', values: { Α5: 10 } },
      { label: 'Α5 = 5 (νέο min)', values: { Α5: 5 } },
      { label: 'Α5 = 20 (μένει θέση 2)', values: { Α5: 20 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Τελευταία_Θέση_Μιν',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], θεσ, i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [25, 10, 18, 10, 10] — χρήση <=',
      '  θεσ ← 1',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] <= Α[θεσ] ΤΟΤΕ',
      '      θεσ ← i',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[θεσ], θεσ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Τελευταία_Θέση_Μιν',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], θεσ, i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [25, 10, 18, 10, ${Math.trunc(v.Α5 ?? 10)}] — χρήση <=`,
      '  θεσ ← 1',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] <= Α[θεσ] ΤΟΤΕ',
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
      bodyBox: 'ΑΝ Α[i]<=Α[θεσ]: θεσ←i',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ Α[θεσ], θεσ',
    },
    run: (v) => ({ arr: [25, 10, 18, 10, Math.trunc(v.Α5 ?? 10)], useLte: true, outMode: 'both' }),
  }),
  makeStdMinEx({
    id: 'min-max-range',
    title: 'Ταυτόχρονο min, max & εύρος',
    summary: 'Σε ένα μόνο πέρασμα βρίσκουμε ελάχιστο, μέγιστο και το εύρος (μεγ - μικ).',
    inputsSpec: [{ name: 'Α4', min: 2, max: 50, step: 2 }],
    presets: [
      { label: 'Α4 = 48', values: { Α4: 48 } },
      { label: 'Α4 = 4', values: { Α4: 4 } },
      { label: 'Α4 = 20', values: { Α4: 20 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ελάχιστο_Μέγιστο_Εύρος',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μικ, μεγ, i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [18, 12, 30, 48, 24]',
      '  μικ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    Ενημέρωση μικ (ΑΝ <) & μεγ (ΑΝ >)',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ - μικ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Ελάχιστο_Μέγιστο_Εύρος',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μικ, μεγ, i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [18, 12, 30, ${Math.trunc(v.Α4 ?? 48)}, 24]`,
      '  μικ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    Ενημέρωση μικ (ΑΝ <) & μεγ (ΑΝ >)',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ - μικ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'μικ←Α[1], μεγ←Α[1]',
      cond1: 'i <= 5',
      bodyBox: 'Έλεγχος μικ & μεγ',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ μεγ - μικ',
    },
    run: (v) => ({ arr: [18, 12, 30, Math.trunc(v.Α4 ?? 48), 24], outMode: 'range' }),
  }),
  makeStdMinEx({
    id: 'min-second-smallest',
    title: '2ο μικρότερο στοιχείο',
    summary: 'Διατήρηση μικ1 και μικ2 με μετάθεση μικ2 ← μικ1 όταν βρεθεί μικρότερη τιμή.',
    inputsSpec: [{ name: 'Α3', min: 3, max: 40, step: 1 }],
    presets: [
      { label: 'Α3 = 14', values: { Α3: 14 } },
      { label: 'Α3 = 5', values: { Α3: 5 } },
      { label: 'Α3 = 35', values: { Α3: 35 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Δεύτερο_Ελάχιστο',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μικ1, μικ2, i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [30, 10, 14, 25, 40]',
      '  μικ1 ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    Ενημέρωση μικ1 και μικ2 με Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μικ2',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Δεύτερο_Ελάχιστο',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μικ1, μικ2, i',
      'ΑΡΧΗ',
      `  ! Έστω Α = [30, 10, ${Math.trunc(v.Α3 ?? 14)}, 25, 40]`,
      '  μικ1 ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    Ενημέρωση μικ1 και μικ2 με Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μικ2',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'μικ1←Α[1], i←2',
      cond1: 'i <= 5',
      bodyBox: 'Ενημέρωση μικ1, μικ2',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ μικ2',
    },
    run: (v) => ({ arr: [30, 10, Math.trunc(v.Α3 ?? 14), 25, 40], outMode: 'second' }),
  }),
  {
    id: 'min-positive-filtered',
    title: 'Ελάχιστος θετικός αριθμός',
    summary: 'Εύρεση ελάχιστου Α[i] > 0 όταν υπάρχουν αρνητικοί/μηδέν στην αρχή (χρήση βρέθηκε).',
    inputsSpec: [{ name: 'Α3', min: -5, max: 25, step: 1 }],
    presets: [
      { label: 'Α3 = 7 (θετικός)', values: { Α3: 7 } },
      { label: 'Α3 = -3 (αρνητικός)', values: { Α3: -3 } },
      { label: 'Α3 = 20', values: { Α3: 20 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ελάχιστος_Θετικός',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μικ, i',
      '  ΛΟΓΙΚΕΣ: βρέθηκε',
      'ΑΡΧΗ',
      '  ! Έστω Α = [-8, 0, 7, 12, -2]',
      '  βρέθηκε ← ΨΕΥΔΗΣ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > 0 ΤΟΤΕ',
      '      ΑΝ ΟΧΙ βρέθηκε Ή Α[i] < μικ ΤΟΤΕ',
      '        μικ ← Α[i]',
      '        βρέθηκε ← ΑΛΗΘΗΣ',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ μικ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (values) => [
      'ΠΡΟΓΡΑΜΜΑ Ελάχιστος_Θετικός',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μικ, i',
      '  ΛΟΓΙΚΕΣ: βρέθηκε',
      'ΑΡΧΗ',
      `  ! Έστω Α = [-8, 0, ${Math.trunc(values.Α3 ?? 7)}, 12, -2]`,
      '  βρέθηκε ← ΨΕΥΔΗΣ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > 0 ΤΟΤΕ',
      '      ΑΝ ΟΧΙ βρέθηκε Ή Α[i] < μικ ΤΟΤΕ',
      '        μικ ← Α[i]',
      '        βρέθηκε ← ΑΛΗΘΗΣ',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ μικ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      prepBox: 'βρέθηκε ← ΨΕΥΔΗΣ',
      cond1: 'i <= 5',
      bodyBox: 'ΑΝ Α[i]>0 & < μικ',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ μικ',
    },
    buildSteps(values) {
      const a3 = Math.trunc(values.Α3 ?? 7);
      const arr = [-8, 0, a3, 12, -2];
      let found = false;
      let minVal: number | string = '?';
      let minIdx = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: LOOP_START_PATH,
          vars: { βρέθηκε: '?', μικ: '?', i: '?' },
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
          vars: { βρέθηκε: 'ΨΕΥΔΗΣ', μικ: '?', i: 1 },
          outputs: [],
          explanation: 'βρέθηκε ← ΨΕΥΔΗΣ (το Α[1]=-8 είναι αρνητικό!).',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, activeIndex: 1 }),
        },
      ];

      for (let i = 1; i <= 5; i++) {
        const cur = arr[i - 1];
        const pos = cur > 0;
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= 5`,
          path: i === 1 ? LOOP_COND_ENTRY_PATH : LOOP_COND_BACK_PATH,
          vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μικ: minVal, i: i, 'Α[i]': cur },
          outputs: [],
          explanation: `Έλεγχος ${i} <= 5 → ΑΛΗΘΗΣ.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? 'compare' : idx === minIdx ? 'found' : idx < i ? 'discarded' : 'default'),
            pointers: [{ label: 'i', index: i, tone: 'sky' }],
          }),
        });

        let updated = false;
        if (pos && (!found || cur < Number(minVal))) {
          found = true;
          minVal = cur;
          minIdx = i;
          updated = true;
        }
        steps.push({
          lineIndex: 8,
          stateKind: updated ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: pos ? `${cur} > 0` : `${cur} <= 0`,
          path: LOOP_BODY_PATH,
          vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μικ: minVal, i: i },
          outputs: [],
          explanation: updated
            ? `Α[${i}] = ${cur} > 0 → νέο μικ = ${minVal}.`
            : pos
              ? `Α[${i}] = ${cur} >= ${minVal}.`
              : `Α[${i}] = ${cur} <= 0 → παραλείπεται.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === minIdx ? 'found' : idx <= i ? 'discarded' : 'default'),
            pointers: minIdx > 0 ? [{ label: 'min', index: minIdx, tone: 'emerald' }] : [],
          }),
        });
        steps.push({
          lineIndex: 14,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: LOOP_STEP_PATH,
          vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μικ: minVal, i: i + 1 },
          outputs: [],
          explanation: `i ← ${i + 1}.`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === minIdx ? 'found' : idx <= i ? 'discarded' : 'default'),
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
          vars: { βρέθηκε: 'ΑΛΗΘΗΣ', μικ: minVal, i: 6 },
          outputs: [],
          explanation: 'Τέλος.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === minIdx ? 'found' : 'discarded') }),
        },
        {
          lineIndex: 16,
          stateKind: 'true',
          activeNodeId: 'node-out',
          condLabel: `min θετικός = ${minVal}`,
          path: LOOP_EXIT_PATH,
          vars: { μικ: minVal },
          outputs: [String(minVal)],
          explanation: `ΓΡΑΨΕ μικ: ${minVal}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === minIdx ? 'found' : 'discarded') }),
        },
        {
          lineIndex: 18,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: LOOP_END_PATH,
          vars: { μικ: minVal },
          outputs: [String(minVal)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === minIdx ? 'found' : 'discarded') }),
        }
      );
      return steps;
    },
  },
];

export const ARRAY_MIN_UNIT: UnitContent = {
  id: 'array-min',
  shortTitle: 'Εύρεση min',
  title: 'Εύρεση Ελαχίστου Πίνακα (min)',
  subtitle:
    'Αναζήτηση ελάχιστης τιμής και θέσης της, αποφυγή αυθαίρετης αρχικοποίησης, ταυτόχρονη εύρεση min-max-εύρους και ελάχιστο υπό συνθήκη.',
  syntaxTitle: '1. Πρότυπος Αλγόριθμος Εύρεσης Ελαχίστου',
  syntaxCode: `μικ ← Α[1]
θεσ ← 1
ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Ν
  ΑΝ Α[i] < μικ ΤΟΤΕ
    μικ ← Α[i]
    θεσ ← i
  ΤΕΛΟΣ_ΑΝ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Όπως και στο μέγιστο, αρχικοποιούμε μικ ← Α[1] (και θεσ ← 1) και ελέγχουμε από i = 2 έως Ν. Έτσι δεν εξαρτόμαστε ποτέ από το πόσο μεγάλοι είναι οι αριθμοί του πίνακα.',
  secondaryTheory: {
    title: '2. Σύγκριση Εύρεσης min & max',
    headers: ['Χαρακτηριστικό', 'Ελάχιστο (min)', 'Μέγιστο (max)'],
    rows: [
      { cells: ['Αρχικοποίηση τιμής', 'μικ ← Α[1]', 'μεγ ← Α[1]'], monoColumns: [1, 2] },
      { cells: ['Συνθήκη (1η εμφάνιση)', 'ΑΝ Α[i] < μικ ΤΟΤΕ', 'ΑΝ Α[i] > μεγ ΤΟΤΕ'], monoColumns: [1, 2] },
      { cells: ['Συνθήκη (τελευταία εμφάνιση)', 'ΑΝ Α[i] <= μικ ΤΟΤΕ', 'ΑΝ Α[i] >= μεγ ΤΟΤΕ'], monoColumns: [1, 2] },
      { cells: ['Αρχικοποίηση βρόχου', 'ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Ν', 'ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Ν'], monoColumns: [1, 2] },
    ],
  },
  examples: MIN_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Αρχικοποίηση μικ ← 0 ή μικ ← 100',
      description: 'Αν αρχικοποιήσετε μικ ← 0 και όλοι οι αριθμοί είναι θετικοί, το 0 θα παραμείνει για πάντα μικρότερο! Αν αρχικοποιήσετε μικ ← 100 και όλες οι τιμές είναι > 100 (π.χ. 250, 380), το 100 είναι λάθος.',
      badCode: `μικ ← 100\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΑΝ Α[i] < μικ ΤΟΤΕ\n    μικ ← Α[i]\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `μικ ← Α[1]\nΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Ν\n  ΑΝ Α[i] < μικ ΤΟΤΕ\n    μικ ← Α[i]\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: Σύγχυση του θεσ με το Α[θεσ]',
      description: 'Όταν θέλουμε το στοιχείο ενός παράλληλου πίνακα (π.χ. το όνομα του φθηνότερου προϊόντος Κ[θεσ]), κρατάμε τον ΔΕΙΚΤΗ θεσ και όχι μόνο την τιμή μικ.',
      badCode: `ΑΝ Τ[i] < μικ ΤΟΤΕ\n  μικ ← Τ[i]\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ Κ[μικ]  ! Λάθος: το μικ είναι τιμή, όχι θέση!`,
      goodCode: `ΑΝ Τ[i] < Τ[θεσ] ΤΟΤΕ\n  θεσ ← i\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ Κ[θεσ]`,
    },
    {
      title: 'Παγίδα 3: Λανθασμένη διακοπή στη μέση',
      description: 'Για να είμαστε βέβαιοι για το ελάχιστο ενός αταξινόμητου πίνακα, ΠΡΕΠΕΙ να ελέγξουμε όλα τα στοιχεία έως το Ν.',
      badCode: `ΟΣΟ Α[i] < μικ ΕΠΑΝΑΛΑΒΕ ...`,
      goodCode: `ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Ν\n  ΑΝ Α[i] < μικ ΤΟΤΕ\n    μικ ← Α[i]\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 4: Απλό μικ ← Α[1] σε ελάχιστο υπό συνθήκη',
      description: 'Αν ζητείται ο ελάχιστος θετικός και το Α[1] είναι -8, το «μικ ← Α[1]» χαλάει το αποτέλεσμα. Χρησιμοποιούμε σημαία «βρέθηκε».',
      badCode: `μικ ← Α[1]\nΑΝ Α[i] > 0 ΚΑΙ Α[i] < μικ ...`,
      goodCode: `βρέθηκε ← ΨΕΥΔΗΣ\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΑΝ Α[i] > 0 ΚΑΙ (ΟΧΙ βρέθηκε Η Α[i] < μικ) ...`,
    },
    {
      title: 'Παγίδα 5: Κριτήριο ισοβαθμίας (tie-breaker) σε παράλληλους πίνακες',
      description: 'Όταν ζητείται το φθηνότερο προϊόν (Τ) και σε ισοπαλία (Τ[i] = Τ[θεσ]) προτιμάται το αλφαβητικά μικρότερο όνομα (ΟΝ[i] < ΟΝ[θεσ]), χρησιμοποιούμε ΑΛΛΙΩΣ_ΑΝ ή σύνθετο Ή.',
      badCode: `ΑΝ Τ[i] < Τ[θεσ] ΤΟΤΕ\n  θεσ ← i  ! Αγνοεί το 2ο κριτήριο στην ισοπαλία`,
      goodCode: `ΑΝ (Τ[i] < Τ[θεσ]) Ή (Τ[i] = Τ[θεσ] ΚΑΙ ΟΝ[i] < ΟΝ[θεσ]) ΤΟΤΕ\n  θεσ ← i\nΤΕΛΟΣ_ΑΝ`,
    },
  ],
};
