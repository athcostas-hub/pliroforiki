import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { makeTraversalState } from './arrayHelpers';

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
      const startIdx = outMode === 'second' ? 3 : 2;
      let minVal = outMode === 'second' ? Math.min(arr[0], arr[1]) : arr[0];
      let minPos = outMode === 'second' ? (arr[0] <= arr[1] ? 1 : 2) : 1;
      let maxVal = arr[0];
      let secMin = outMode === 'second' ? Math.max(arr[0], arr[1]) : arr[0];

      const buildVars = (iVal: number | string): Record<string, string | number> => {
        if (outMode === 'pos') return { θεσ: minPos, [`${arrName}[θεσ]`]: minVal, i: iVal };
        if (outMode === 'parallel') return { θεσ: minPos, μικ: minVal, 'Κ[θεσ]': secArr ? secArr[minPos - 1] : '-', i: iVal };
        if (outMode === 'range') return { μικ: minVal, μεγ: maxVal, i: iVal };
        if (outMode === 'second') return { μικ1: minVal, μικ2: secMin, i: iVal };
        return { μικ: minVal, θεσ: minPos, i: iVal };
      };

      const isRange = outMode === 'range';
      const isMulti = outMode === 'second';
      const loopCondLine = outMode === 'second' ? 12 : isRange ? 7 : 6;
      const P_START: [number, number][] = isRange || isMulti ? [[185, 22]] : [[190, 23]];
      const P_PREP: [number, number][] = isRange || isMulti ? [[185, 22], [185, 70]] : [[190, 23], [190, 76]];
      const P_ENTRY: [number, number][] = isRange || isMulti ? [[185, 70], [185, 140]] : [[190, 76], [190, 152]];
      const P_BACK: [number, number][] = isRange
        ? [[185, 416], [185, 456], [42, 456], [42, 100], [185, 100], [185, 140]]
        : isMulti
          ? [[185, 424], [185, 464], [42, 464], [42, 100], [185, 100], [185, 140]]
          : [[190, 384], [190, 424], [46, 424], [46, 108], [190, 108], [190, 152]];
      const P_EXIT: [number, number][] = isRange
        ? [[185, 140], [430, 140], [430, 478], [185, 478], [185, 514]]
        : isMulti
          ? [[185, 140], [444, 140], [444, 486], [185, 486], [185, 522]]
          : [[190, 152], [434, 152], [434, 448], [190, 448], [190, 488]];
      const P_END: [number, number][] = isRange
        ? [[185, 514], [185, 566]]
        : isMulti
          ? [[185, 522], [185, 572]]
          : [[190, 488], [190, 542]];

      const startVars: Record<string, string | number> =
        outMode === 'range'
          ? { μικ: '?', μεγ: '?', i: '?' }
          : outMode === 'second'
            ? { μικ1: '?', μικ2: '?', i: '?' }
            : { μικ: '?', θεσ: '?', i: '?' };

      const prepCondLabel =
        outMode === 'range'
          ? `μικ ← ${arrName}[1] (${minVal}), μεγ ← ${arrName}[1] (${maxVal})`
          : outMode === 'second'
            ? `μικ1 ← ${minVal}, μικ2 ← ${secMin}`
            : `μικ ← ${arrName}[1] (${minVal})`;

      const prepExplanation =
        outMode === 'range'
          ? `Αρχικοποίηση με το 1ο στοιχείο: μικ ← ${arrName}[1] (${minVal}) και μεγ ← ${arrName}[1] (${maxVal}).`
          : outMode === 'second'
            ? `Αρχικοποίηση από τα δύο πρώτα στοιχεία (${arrName}[1]=${arr[0]}, ${arrName}[2]=${arr[1]}) χωρίς «μαγικούς» αριθμούς: μικ1 ← ${minVal}, μικ2 ← ${secMin}.`
            : `Αρχικοποίηση με το 1ο στοιχείο: μικ = ${minVal} (θέση 1).`;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: P_START,
          vars: startVars,
          outputs: [],
          explanation: 'ΑΡΧΗ: Εκκίνηση εύρεσης ελάχιστου.',
          arrayState: makeTraversalState({ arrayName: arrName, values: arr, secondaryArrayName: secName, secondaryValues: secArr }),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: prepCondLabel,
          path: P_PREP,
          vars: buildVars(startIdx),
          outputs: [],
          explanation: prepExplanation,
          arrayState: makeTraversalState({
            arrayName: arrName,
            values: arr,
            statusFn: (idx) => (idx === minPos ? 'found' : outMode === 'second' && idx <= 2 ? 'sorted' : 'default'),
            pointers: [{ label: 'min', index: minPos, tone: 'emerald' }],
            secondaryArrayName: secName,
            secondaryValues: secArr,
            secondaryStatusFn: (idx) => (idx === 1 ? 'found' : 'default'),
          }),
        },
      ];

      for (let i = startIdx; i <= n; i++) {
        const cur = arr[i - 1];
        steps.push({
          lineIndex: loopCondLine,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `i = ${i} <= ${n}`,
          path: i === startIdx ? P_ENTRY : P_BACK,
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

        let stepPath: [number, number][];
        if (outMode === 'second') {
          const isSmaller1 = cur < minVal;
          steps.push({
            lineIndex: 13,
            stateKind: isSmaller1 ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${cur} < ${minVal}: ${isSmaller1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
            path: [[185, 140], [185, 232]],
            vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
            outputs: [],
            explanation: isSmaller1
              ? `ΑΝ ${arrName}[${i}] < μικ1: ${cur} < ${minVal} → ΑΛΗΘΗΣ.`
              : `ΑΝ ${arrName}[${i}] < μικ1: ${cur} >= ${minVal} → ΨΕΥΔΗΣ. Έλεγχος μικ2.`,
            arrayState: makeTraversalState({
              arrayName: arrName,
              values: arr,
              statusFn: (idx) => (idx === i ? 'compare' : idx === minPos ? 'found' : idx < i ? 'sorted' : 'default'),
              pointers: [
                { label: 'min', index: minPos, tone: 'emerald' },
                { label: 'i', index: i, tone: isSmaller1 ? 'emerald' : 'amber' },
              ],
            }),
          });
          if (isSmaller1) {
            secMin = minVal;
            minVal = cur;
            minPos = i;
            steps.push({
              lineIndex: 14,
              stateKind: 'true',
              activeNodeId: 'node-true',
              condLabel: `μικ2←${secMin}, μικ1←${minVal}`,
              path: [[185, 232], [342, 232]],
              vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
              outputs: [],
              explanation: `Νέο μικ1 = ${minVal} και 2ο ελάχιστο μικ2 = ${secMin}.`,
              arrayState: makeTraversalState({
                arrayName: arrName,
                values: arr,
                statusFn: (idx) => (idx === minPos ? 'found' : idx <= i ? 'sorted' : 'default'),
                pointers: [{ label: 'min', index: minPos, tone: 'emerald' }],
                statusText: `μικ1 = ${minVal}, μικ2 = ${secMin}`,
              }),
            });
            stepPath = [[342, 232], [416, 232], [416, 386], [185, 386], [185, 424]];
          } else {
            const isSmaller2 = cur < secMin && cur > minVal;
            steps.push({
              lineIndex: 16,
              stateKind: isSmaller2 ? 'true' : 'false',
              activeNodeId: 'node-cond3',
              condLabel: `${cur} < ${secMin} ΚΑΙ ${cur} > ${minVal}: ${isSmaller2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
              path: [[185, 232], [185, 326]],
              vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
              outputs: [],
              explanation: isSmaller2
                ? `ΑΛΛΙΩΣ_ΑΝ ${arrName}[${i}] < μικ2 ΚΑΙ ${arrName}[${i}] > μικ1: ${cur} < ${secMin} ΚΑΙ ${cur} > ${minVal} → ΑΛΗΘΗΣ.`
                : `ΑΛΛΙΩΣ_ΑΝ ${arrName}[${i}] < μικ2 ΚΑΙ ${arrName}[${i}] > μικ1 → ΨΕΥΔΗΣ. Καμία αλλαγή.`,
              arrayState: makeTraversalState({
                arrayName: arrName,
                values: arr,
                statusFn: (idx) => (idx === minPos ? 'found' : idx <= i ? 'sorted' : 'default'),
                pointers: [{ label: 'min', index: minPos, tone: 'emerald' }],
              }),
            });
            if (isSmaller2) {
              secMin = cur;
              steps.push({
                lineIndex: 17,
                stateKind: 'true',
                activeNodeId: 'node-c2',
                condLabel: `μικ2 ← ${secMin}`,
                path: [[185, 326], [342, 326]],
                vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
                outputs: [],
                explanation: `Νέο 2ο ελάχιστο: μικ2 ← ${secMin}.`,
                arrayState: makeTraversalState({
                  arrayName: arrName,
                  values: arr,
                  statusFn: (idx) => (idx === minPos ? 'found' : idx <= i ? 'sorted' : 'default'),
                  pointers: [{ label: 'min', index: minPos, tone: 'emerald' }],
                  statusText: `μικ1 = ${minVal}, μικ2 = ${secMin}`,
                }),
              });
              stepPath = [[342, 326], [416, 326], [416, 386], [185, 386], [185, 424]];
            } else {
              stepPath = [[185, 326], [185, 424]];
            }
          }
        } else if (outMode === 'range') {
          const isSmaller = cur < minVal;
          steps.push({
            lineIndex: 8,
            stateKind: isSmaller ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${cur} < ${minVal}: ${isSmaller ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
            path: [[185, 140], [185, 228]],
            vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
            outputs: [],
            explanation: isSmaller
              ? `1η ΑΝ: ${cur} < ${minVal} → ΑΛΗΘΗΣ.`
              : `1η ΑΝ: ${cur} >= ${minVal} → ΨΕΥΔΗΣ.`,
            arrayState: makeTraversalState({
              arrayName: arrName,
              values: arr,
              statusFn: (idx) => (idx === i ? 'compare' : idx === minPos ? 'found' : idx < i ? 'sorted' : 'default'),
              pointers: [
                { label: 'min', index: minPos, tone: 'emerald' },
                { label: 'i', index: i, tone: isSmaller ? 'emerald' : 'amber' },
              ],
            }),
          });
          let cond3Path: [number, number][];
          if (isSmaller) {
            minVal = cur;
            minPos = i;
            steps.push({
              lineIndex: 9,
              stateKind: 'true',
              activeNodeId: 'node-true',
              condLabel: `μικ ← ${minVal}`,
              path: [[185, 228], [338, 228]],
              vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
              outputs: [],
              explanation: `Νέο ελάχιστο: μικ ← ${minVal}.`,
              arrayState: makeTraversalState({
                arrayName: arrName,
                values: arr,
                statusFn: (idx) => (idx === minPos ? 'found' : idx <= i ? 'sorted' : 'default'),
                pointers: [{ label: 'min', index: minPos, tone: 'emerald' }],
                statusText: `μικ = ${minVal}, μεγ = ${maxVal}`,
              }),
            });
            cond3Path = [[338, 228], [338, 276], [185, 276], [185, 326]];
          } else {
            cond3Path = [[185, 228], [185, 326]];
          }

          const isGreater = cur > maxVal;
          steps.push({
            lineIndex: 11,
            stateKind: isGreater ? 'true' : 'false',
            activeNodeId: 'node-cond3',
            condLabel: `${cur} > ${maxVal}: ${isGreater ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
            path: cond3Path,
            vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
            outputs: [],
            explanation: isGreater
              ? `2η ΑΝ: ${cur} > ${maxVal} → ΑΛΗΘΗΣ.`
              : `2η ΑΝ: ${cur} <= ${maxVal} → ΨΕΥΔΗΣ.`,
            arrayState: makeTraversalState({
              arrayName: arrName,
              values: arr,
              statusFn: (idx) => (idx === minPos ? 'found' : idx <= i ? 'sorted' : 'default'),
              pointers: [{ label: 'min', index: minPos, tone: 'emerald' }],
              statusText: `μικ = ${minVal}, μεγ = ${maxVal}`,
            }),
          });
          if (isGreater) {
            maxVal = cur;
            steps.push({
              lineIndex: 12,
              stateKind: 'true',
              activeNodeId: 'node-c2',
              condLabel: `μεγ ← ${maxVal}`,
              path: [[185, 326], [338, 326]],
              vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
              outputs: [],
              explanation: `Νέο μέγιστο: μεγ ← ${maxVal}.`,
              arrayState: makeTraversalState({
                arrayName: arrName,
                values: arr,
                statusFn: (idx) => (idx === minPos ? 'found' : idx <= i ? 'sorted' : 'default'),
                pointers: [{ label: 'min', index: minPos, tone: 'emerald' }],
                statusText: `μικ = ${minVal}, μεγ = ${maxVal}`,
              }),
            });
            stepPath = [[338, 326], [338, 378], [185, 378], [185, 416]];
          } else {
            stepPath = [[185, 326], [185, 416]];
          }
        } else {
          const cond = useLte ? cur <= minVal : cur < minVal;
          const op = useLte ? '<=' : '<';
          steps.push({
            lineIndex: 7,
            stateKind: cond ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${cur} ${op} ${minVal}: ${cond ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
            path: [[190, 152], [190, 248]],
            vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
            outputs: [],
            explanation: cond
              ? `ΑΝ ${arrName}[${i}] ${op} ${minVal}: ${cur} ${op} ${minVal} → ΑΛΗΘΗΣ.`
              : `ΑΝ ${arrName}[${i}] ${op} ${minVal}: ${cur} ${useLte ? '>' : '>='} ${minVal} → ΨΕΥΔΗΣ (παραμένει μικ = ${minVal}).`,
            arrayState: makeTraversalState({
              arrayName: arrName,
              values: arr,
              statusFn: (idx) => (idx === i ? (cond ? 'found' : 'sorted') : idx === minPos ? 'found' : idx < i ? 'sorted' : 'default'),
              pointers: [
                { label: 'min', index: minPos, tone: 'emerald' },
                { label: 'i', index: i, tone: cond ? 'emerald' : 'rose' },
              ],
              secondaryArrayName: secName,
              secondaryValues: secArr,
              secondaryStatusFn: (idx) => (idx === minPos ? 'found' : 'default'),
              statusText: `Τρέχον min = ${minVal} (θέση ${minPos})`,
            }),
          });
          if (cond) {
            minVal = cur;
            minPos = i;
            steps.push({
              lineIndex: 8,
              stateKind: 'true',
              activeNodeId: 'node-true',
              condLabel: `Νέο min=${minVal} [@${minPos}]`,
              path: [[190, 248], [342, 248], [342, 302]],
              vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
              outputs: [],
              explanation: `Ενημέρωση: μικ ← ${minVal}, θεσ ← ${minPos}.`,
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
            stepPath = [[342, 302], [342, 348], [190, 348], [190, 384]];
          } else {
            stepPath = [[190, 248], [190, 384]];
          }
        }

        steps.push({
          lineIndex: cfg.lines.length - 3,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: stepPath,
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
          lineIndex: loopCondLine,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: `i = ${n + 1} <= ${n}: ΨΕΥΔΗΣ`,
          path: P_BACK,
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
          path: P_EXIT,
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
          path: P_END,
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
      kind: 'for-if-loop',
      prepBox: 'μικ ← Α[1], i ← 2',
      cond1: 'i <= 5',
      cond2: 'Α[i] < μικ',
      trueBox: 'μικ ← Α[i]',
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
      kind: 'for-if-loop',
      prepBox: 'θεσ ← 1, i ← 2',
      cond1: 'i <= 5',
      cond2: 'Α[i] < Α[θεσ]',
      trueBox: 'θεσ ← i',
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
      kind: 'for-if-loop',
      prepBox: 'μικ ← Α[1], i ← 2',
      cond1: 'i <= 5',
      cond2: 'Α[i] < μικ',
      trueBox: 'μικ ← Α[i]',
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
      kind: 'for-if-loop',
      prepBox: 'θεσ ← 1, i ← 2',
      cond1: 'i <= 5',
      cond2: 'Τ[i] < Τ[θεσ]',
      trueBox: 'θεσ ← i',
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
      { label: 'Α5 = 20 (μένει θέση 4)', values: { Α5: 20 } },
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
      kind: 'for-if-loop',
      prepBox: 'θεσ ← 1, i ← 2',
      cond1: 'i <= 5',
      cond2: 'Α[i] <= Α[θεσ]',
      trueBox: 'θεσ ← i',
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
      '  μεγ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] < μικ ΤΟΤΕ',
      '      μικ ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '    ΑΝ Α[i] > μεγ ΤΟΤΕ',
      '      μεγ ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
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
      '  μεγ ← Α[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] < μικ ΤΟΤΕ',
      '      μικ ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '    ΑΝ Α[i] > μεγ ΤΟΤΕ',
      '      μεγ ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ - μικ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-double-if-loop',
      prepBox: 'μικ ← Α[1], μεγ ← Α[1], i ← 2',
      cond1: 'i <= 5',
      cond2: 'Α[i] < μικ',
      trueBox: 'μικ ← Α[i]',
      cond3: 'Α[i] > μεγ',
      c2Box: 'μεγ ← Α[i]',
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
      '  ΑΝ Α[1] < Α[2] ΤΟΤΕ',
      '    μικ1 ← Α[1]',
      '    μικ2 ← Α[2]',
      '  ΑΛΛΙΩΣ',
      '    μικ1 ← Α[2]',
      '    μικ2 ← Α[1]',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΙΑ i ΑΠΟ 3 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] < μικ1 ΤΟΤΕ',
      '      μικ2 ← μικ1',
      '      μικ1 ← Α[i]',
      '    ΑΛΛΙΩΣ_ΑΝ Α[i] < μικ2 ΚΑΙ Α[i] > μικ1 ΤΟΤΕ',
      '      μικ2 ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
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
      '  ΑΝ Α[1] < Α[2] ΤΟΤΕ',
      '    μικ1 ← Α[1]',
      '    μικ2 ← Α[2]',
      '  ΑΛΛΙΩΣ',
      '    μικ1 ← Α[2]',
      '    μικ2 ← Α[1]',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΙΑ i ΑΠΟ 3 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] < μικ1 ΤΟΤΕ',
      '      μικ2 ← μικ1',
      '      μικ1 ← Α[i]',
      '    ΑΛΛΙΩΣ_ΑΝ Α[i] < μικ2 ΚΑΙ Α[i] > μικ1 ΤΟΤΕ',
      '      μικ2 ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μικ2',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-multi-if-loop',
      prepBox: 'μικ1, μικ2 από Α[1], Α[2], i ← 3',
      cond1: 'i <= 5',
      cond2: 'Α[i] < μικ1',
      trueBox: 'μικ2 ← μικ1, μικ1 ← Α[i]',
      cond3: 'Α[i] < μικ2 ΚΑΙ\nΑ[i] > μικ1',
      c2Box: 'μικ2 ← Α[i]',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ μικ2',
    },
    run: (v) => ({ arr: [30, 10, Math.trunc(v.Α3 ?? 14), 25, 40], outMode: 'second' }),
  }),
  {
    id: 'min-positive-filtered',
    title: 'Ελάχιστος θετικός αριθμός',
    summary: 'Εύρεση ελάχιστου Α[i] > 0 όταν υπάρχουν αρνητικοί/μηδέν στην αρχή (χρήση βρέθηκε και ΑΛΛΙΩΣ_ΑΝ χωρίς short-circuit).',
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
      '      ΑΝ ΟΧΙ βρέθηκε ΤΟΤΕ',
      '        μικ ← Α[i]',
      '        βρέθηκε ← ΑΛΗΘΗΣ',
      '      ΑΛΛΙΩΣ_ΑΝ Α[i] < μικ ΤΟΤΕ',
      '        μικ ← Α[i]',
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
      '      ΑΝ ΟΧΙ βρέθηκε ΤΟΤΕ',
      '        μικ ← Α[i]',
      '        βρέθηκε ← ΑΛΗΘΗΣ',
      '      ΑΛΛΙΩΣ_ΑΝ Α[i] < μικ ΤΟΤΕ',
      '        μικ ← Α[i]',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ μικ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-if-post-if-loop',
      prepBox: 'βρέθηκε ← ΨΕΥΔΗΣ, i ← 1',
      cond1: 'i <= 5',
      cond2: 'Α[i] > 0',
      cond3: 'ΟΧΙ βρέθηκε /\nΑ[i] < μικ',
      trueBox: 'μικ ← Α[i], βρέθηκε ← ΑΛΗΘΗΣ',
      stepBox: 'i ← i + 1',
      postCond: 'βρέθηκε',
      postTrueBox: 'ΓΡΑΨΕ μικ',
      out: '',
    },
    buildSteps(values) {
      const a3 = Math.trunc(values.Α3 ?? 7);
      const arr = [-8, 0, a3, 12, -2];
      let found = false;
      let minVal: number | string = '?';
      let minIdx = 0;

      const ENTRY: [number, number][] = [[176, 64], [176, 130]];
      const BACK: [number, number][] = [
        [176, 414],
        [176, 450],
        [38, 450],
        [38, 92],
        [176, 92],
        [176, 130],
      ];

      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: [[176, 20]],
          vars: { βρέθηκε: '?', μικ: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr }),
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'βρέθηκε ← ΨΕΥΔΗΣ, i ← 1',
          path: [[176, 20], [176, 64]],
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
          path: i === 1 ? ENTRY : BACK,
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

        steps.push({
          lineIndex: 8,
          stateKind: pos ? 'true' : 'false',
          activeNodeId: 'node-cond2',
          condLabel: `${cur} > 0: ${pos ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          path: [[176, 130], [176, 212]],
          vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μικ: minVal, i: i, 'Α[i]': cur },
          outputs: [],
          explanation: pos
            ? `ΑΝ Α[${i}] > 0: ${cur} > 0 → ΑΛΗΘΗΣ. Έλεγχος εσωτερικής ΑΝ.`
            : `ΑΝ Α[${i}] > 0: ${cur} <= 0 → ΨΕΥΔΗΣ (παραλείπεται).`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? (pos ? 'compare' : 'discarded') : idx === minIdx ? 'found' : idx < i ? 'discarded' : 'default'),
            pointers: [{ label: 'i', index: i, tone: pos ? 'amber' : 'rose' }],
          }),
        });

        let stepPath: [number, number][];
        if (pos) {
          const wasFound = found;
          const shouldUpdate = !wasFound || cur < Number(minVal);
          steps.push({
            lineIndex: !wasFound ? 9 : 12,
            stateKind: shouldUpdate ? 'true' : 'false',
            activeNodeId: 'node-cond3',
            condLabel: shouldUpdate ? 'Νέο θετικό min: ΑΛΗΘΗΣ' : `${cur} >= ${minVal}: ΨΕΥΔΗΣ`,
            path: [[176, 212], [336, 212], [336, 268]],
            vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μικ: minVal, i: i, 'Α[i]': cur },
            outputs: [],
            explanation: shouldUpdate
              ? !wasFound
                ? `ΑΝ ΟΧΙ βρέθηκε → ΑΛΗΘΗΣ (πρώτος θετικός αριθμός, αρχικοποιούμε το μικ χωρίς σύγκριση!).`
                : `ΑΛΛΙΩΣ_ΑΝ Α[${i}] (${cur}) < μικ (${minVal}) → ΑΛΗΘΗΣ.`
              : `ΑΛΛΙΩΣ_ΑΝ ${cur} < ${minVal} → ΨΕΥΔΗΣ (παραμένει μικ = ${minVal}).`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (idx === i ? (shouldUpdate ? 'found' : 'discarded') : idx === minIdx ? 'found' : idx < i ? 'discarded' : 'default'),
              pointers: [{ label: 'i', index: i, tone: shouldUpdate ? 'emerald' : 'rose' }],
            }),
          });

          if (shouldUpdate) {
            found = true;
            minVal = cur;
            minIdx = i;
            steps.push({
              lineIndex: !wasFound ? 10 : 13,
              stateKind: 'true',
              activeNodeId: 'node-true',
              condLabel: !wasFound ? `μικ ← ${minVal}, βρέθηκε ← ΑΛΗΘΗΣ` : `μικ ← ${minVal}`,
              path: [[336, 268], [336, 348]],
              vars: { βρέθηκε: 'ΑΛΗΘΗΣ', μικ: minVal, i: i },
              outputs: [],
              explanation: !wasFound
                ? `Ενημέρωση: μικ ← ${minVal}, βρέθηκε ← ΑΛΗΘΗΣ.`
                : `Ενημέρωση: μικ ← ${minVal}.`,
              arrayState: makeTraversalState({
                arrayName: 'Α',
                values: arr,
                statusFn: (idx) => (idx === minIdx ? 'found' : idx <= i ? 'discarded' : 'default'),
                pointers: [{ label: 'min', index: minIdx, tone: 'emerald' }],
              }),
            });
            stepPath = [[336, 348], [336, 386], [176, 386], [176, 414]];
          } else {
            stepPath = [[336, 268], [216, 268], [216, 386], [176, 386], [176, 414]];
          }
        } else {
          stepPath = [[176, 212], [176, 414]];
        }

        steps.push({
          lineIndex: 16,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i + 1}`,
          path: stepPath,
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
          path: BACK,
          vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μικ: minVal, i: 6 },
          outputs: [],
          explanation: 'Τέλος επανάληψης.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === minIdx ? 'found' : 'discarded') }),
        },
        {
          lineIndex: 17,
          stateKind: found ? 'true' : 'false',
          activeNodeId: 'node-post-cond',
          condLabel: `βρέθηκε = ${found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          path: [[176, 130], [454, 130], [454, 470], [176, 470], [176, 512]],
          vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μικ: minVal },
          outputs: [],
          explanation: found
            ? 'ΑΝ βρέθηκε → ΑΛΗΘΗΣ. Εμφάνιση του ελάχιστου θετικού.'
            : 'ΑΝ βρέθηκε → ΨΕΥΔΗΣ. Δεν βρέθηκε κανένας θετικός.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === minIdx ? 'found' : 'discarded') }),
        }
      );

      if (found) {
        steps.push({
          lineIndex: 18,
          stateKind: 'true',
          activeNodeId: 'node-post-true',
          condLabel: `min θετικός = ${minVal}`,
          path: [[176, 512], [336, 512]],
          vars: { μικ: minVal },
          outputs: [String(minVal)],
          explanation: `ΓΡΑΨΕ μικ: ${minVal}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === minIdx ? 'found' : 'discarded') }),
        });
      }

      steps.push({
        lineIndex: 20,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: found
          ? [[336, 512], [336, 560], [176, 560], [176, 592]]
          : [[176, 512], [176, 592]],
        vars: { μικ: minVal },
        outputs: found ? [String(minVal)] : [],
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
        arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === minIdx ? 'found' : 'discarded') }),
      });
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
      title: 'Παγίδα 4: Απλό μικ ← Α[1] ή μη ασφαλές «ΟΧΙ βρέθηκε Ή Α[i] < μικ» σε ελάχιστο υπό συνθήκη',
      description: 'Αν ζητείται ο ελάχιστος θετικός και το Α[1] είναι -8, το «μικ ← Α[1]» χαλάει το αποτέλεσμα. Επίσης η ΓΛΩΣΣΑ δεν κάνει short-circuit, άρα στο «ΟΧΙ βρέθηκε Ή Α[i] < μικ» θα προσπαθούσε να διαβάσει απροσδιόριστο μικ! Χρησιμοποιούμε σημαία «βρέθηκε» και ξεχωριστό ΑΝ ... ΑΛΛΙΩΣ_ΑΝ.',
      badCode: `μικ ← Α[1]\nΑΝ Α[i] > 0 ΚΑΙ Α[i] < μικ ΤΟΤΕ ...`,
      goodCode: `βρέθηκε ← ΨΕΥΔΗΣ\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΑΝ Α[i] > 0 ΤΟΤΕ\n    ΑΝ ΟΧΙ βρέθηκε ΤΟΤΕ\n      μικ ← Α[i]\n      βρέθηκε ← ΑΛΗΘΗΣ\n    ΑΛΛΙΩΣ_ΑΝ Α[i] < μικ ΤΟΤΕ\n      μικ ← Α[i]\n    ΤΕΛΟΣ_ΑΝ\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 5: Κριτήριο ισοβαθμίας (tie-breaker) σε παράλληλους πίνακες',
      description: 'Όταν ζητείται το φθηνότερο προϊόν (Τ) και σε ισοπαλία (Τ[i] = Τ[θεσ]) προτιμάται το αλφαβητικά μικρότερο όνομα (ΟΝ[i] < ΟΝ[θεσ]), χρησιμοποιούμε ΑΛΛΙΩΣ_ΑΝ ή σύνθετο Ή.',
      badCode: `ΑΝ Τ[i] < Τ[θεσ] ΤΟΤΕ\n  θεσ ← i  ! Αγνοεί το 2ο κριτήριο στην ισοπαλία`,
      goodCode: `ΑΝ (Τ[i] < Τ[θεσ]) Ή (Τ[i] = Τ[θεσ] ΚΑΙ ΟΝ[i] < ΟΝ[θεσ]) ΤΟΤΕ\n  θεσ ← i\nΤΕΛΟΣ_ΑΝ`,
    },
  ],
};
