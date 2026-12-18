import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { makeTraversalState } from './arrayHelpers';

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
      const startIdx = outMode === 'second' ? 3 : 2;
      let maxVal = outMode === 'second' ? Math.max(arr[0], arr[1]) : arr[0];
      let maxPos = outMode === 'second' ? (arr[0] >= arr[1] ? 1 : 2) : 1;
      let secMax = outMode === 'second' ? Math.min(arr[0], arr[1]) : arr[0];
      let tieCount = 1;

      const buildVars = (iVal: number | string): Record<string, string | number> => {
        if (outMode === 'pos') return { θεσ: maxPos, [`${arrName}[θεσ]`]: maxVal, i: iVal };
        if (outMode === 'parallel') return { θεσ: maxPos, μεγ: maxVal, 'Κ[θεσ]': secArr ? secArr[maxPos - 1] : '-', i: iVal };
        if (outMode === 'count') return { μεγ: maxVal, πλ: tieCount, i: iVal };
        if (outMode === 'second') return { μεγ1: maxVal, μεγ2: secMax, i: iVal };
        return { μεγ: maxVal, θεσ: maxPos, i: iVal };
      };

      const isMulti = outMode === 'count' || outMode === 'second';
      const loopCondLine = outMode === 'second' ? 12 : isMulti ? 7 : 6;
      const P_START: [number, number][] = isMulti ? [[185, 22]] : [[190, 23]];
      const P_PREP: [number, number][] = isMulti ? [[185, 22], [185, 70]] : [[190, 23], [190, 76]];
      const P_ENTRY: [number, number][] = isMulti ? [[185, 70], [185, 140]] : [[190, 76], [190, 152]];
      const P_BACK: [number, number][] = isMulti
        ? [[185, 424], [185, 464], [42, 464], [42, 100], [185, 100], [185, 140]]
        : [[190, 384], [190, 424], [46, 424], [46, 108], [190, 108], [190, 152]];
      const P_EXIT: [number, number][] = isMulti
        ? [[185, 140], [444, 140], [444, 486], [185, 486], [185, 522]]
        : [[190, 152], [434, 152], [434, 448], [190, 448], [190, 488]];
      const P_END: [number, number][] = isMulti ? [[185, 522], [185, 572]] : [[190, 488], [190, 542]];

      const startVars: Record<string, string | number> =
        outMode === 'count'
          ? { μεγ: '?', πλ: '?', i: '?' }
          : outMode === 'second'
            ? { μεγ1: '?', μεγ2: '?', i: '?' }
            : { μεγ: '?', θεσ: '?', i: '?' };

      const prepCondLabel =
        outMode === 'count'
          ? `μεγ ← ${arrName}[1] (${maxVal}), πλ ← 1`
          : outMode === 'second'
            ? `μεγ1 ← ${maxVal}, μεγ2 ← ${secMax}`
            : `μεγ ← ${arrName}[1] (${maxVal})`;

      const prepExplanation =
        outMode === 'count'
          ? `Αρχικοποίηση: μεγ ← ${arrName}[1] (${maxVal}) και μετρητής πλ ← 1.`
          : outMode === 'second'
            ? `Αρχικοποίηση από τα δύο πρώτα στοιχεία (${arrName}[1]=${arr[0]}, ${arrName}[2]=${arr[1]}) χωρίς «μαγικούς» αριθμούς: μεγ1 ← ${maxVal}, μεγ2 ← ${secMax}.`
            : `Αρχικοποίηση με το 1ο στοιχείο: μεγ = ${maxVal} (θέση 1).`;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη',
          path: P_START,
          vars: startVars,
          outputs: [],
          explanation: 'ΑΡΧΗ: Εκκίνηση εύρεσης μέγιστου.',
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
            statusFn: (idx) => (idx === maxPos ? 'found' : outMode === 'second' && idx <= 2 ? 'sorted' : 'default'),
            pointers: [{ label: 'max', index: maxPos, tone: 'emerald' }],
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

        let stepPath: [number, number][];
        if (outMode === 'second') {
          const isGreater1 = cur > maxVal;
          steps.push({
            lineIndex: 13,
            stateKind: isGreater1 ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${cur} > ${maxVal}: ${isGreater1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
            path: [[185, 140], [185, 232]],
            vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
            outputs: [],
            explanation: isGreater1
              ? `ΑΝ ${arrName}[${i}] > μεγ1: ${cur} > ${maxVal} → ΑΛΗΘΗΣ.`
              : `ΑΝ ${arrName}[${i}] > μεγ1: ${cur} <= ${maxVal} → ΨΕΥΔΗΣ. Έλεγχος μεγ2.`,
            arrayState: makeTraversalState({
              arrayName: arrName,
              values: arr,
              statusFn: (idx) => (idx === i ? 'compare' : idx === maxPos ? 'found' : idx < i ? 'sorted' : 'default'),
              pointers: [
                { label: 'max', index: maxPos, tone: 'emerald' },
                { label: 'i', index: i, tone: isGreater1 ? 'emerald' : 'amber' },
              ],
            }),
          });
          if (isGreater1) {
            secMax = maxVal;
            maxVal = cur;
            maxPos = i;
            steps.push({
              lineIndex: 14,
              stateKind: 'true',
              activeNodeId: 'node-true',
              condLabel: `μεγ2←${secMax}, μεγ1←${maxVal}`,
              path: [[185, 232], [342, 232]],
              vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
              outputs: [],
              explanation: `Το 2ο μέγιστο γίνεται ${secMax} και νέο μεγ1 = ${maxVal}.`,
              arrayState: makeTraversalState({
                arrayName: arrName,
                values: arr,
                statusFn: (idx) => (idx === maxPos ? 'found' : idx <= i ? 'sorted' : 'default'),
                pointers: [{ label: 'max', index: maxPos, tone: 'emerald' }],
                statusText: `μεγ1 = ${maxVal}, μεγ2 = ${secMax}`,
              }),
            });
            stepPath = [[342, 232], [416, 232], [416, 386], [185, 386], [185, 424]];
          } else {
            const isGreater2 = cur > secMax && cur < maxVal;
            steps.push({
              lineIndex: 16,
              stateKind: isGreater2 ? 'true' : 'false',
              activeNodeId: 'node-cond3',
              condLabel: `${cur} > ${secMax} ΚΑΙ ${cur} < ${maxVal}: ${isGreater2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
              path: [[185, 232], [185, 326]],
              vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
              outputs: [],
              explanation: isGreater2
                ? `ΑΛΛΙΩΣ_ΑΝ ${arrName}[${i}] > μεγ2 ΚΑΙ ${arrName}[${i}] < μεγ1: ${cur} > ${secMax} ΚΑΙ ${cur} < ${maxVal} → ΑΛΗΘΗΣ.`
                : `ΑΛΛΙΩΣ_ΑΝ ${arrName}[${i}] > μεγ2 ΚΑΙ ${arrName}[${i}] < μεγ1 → ΨΕΥΔΗΣ. Καμία αλλαγή.`,
              arrayState: makeTraversalState({
                arrayName: arrName,
                values: arr,
                statusFn: (idx) => (idx === maxPos ? 'found' : idx <= i ? 'sorted' : 'default'),
                pointers: [{ label: 'max', index: maxPos, tone: 'emerald' }],
              }),
            });
            if (isGreater2) {
              secMax = cur;
              steps.push({
                lineIndex: 17,
                stateKind: 'true',
                activeNodeId: 'node-c2',
                condLabel: `μεγ2 ← ${secMax}`,
                path: [[185, 326], [342, 326]],
                vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
                outputs: [],
                explanation: `Νέο 2ο μέγιστο: μεγ2 ← ${secMax}.`,
                arrayState: makeTraversalState({
                  arrayName: arrName,
                  values: arr,
                  statusFn: (idx) => (idx === maxPos ? 'found' : idx <= i ? 'sorted' : 'default'),
                  pointers: [{ label: 'max', index: maxPos, tone: 'emerald' }],
                  statusText: `μεγ1 = ${maxVal}, μεγ2 = ${secMax}`,
                }),
              });
              stepPath = [[342, 326], [416, 326], [416, 386], [185, 386], [185, 424]];
            } else {
              stepPath = [[185, 326], [185, 424]];
            }
          }
        } else if (outMode === 'count') {
          const isGreater = cur > maxVal;
          steps.push({
            lineIndex: 8,
            stateKind: isGreater ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${cur} > ${maxVal}: ${isGreater ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
            path: [[185, 140], [185, 232]],
            vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
            outputs: [],
            explanation: isGreater
              ? `ΑΝ ${arrName}[${i}] > μεγ: ${cur} > ${maxVal} → ΑΛΗΘΗΣ.`
              : `ΑΝ ${arrName}[${i}] > μεγ: ${cur} <= ${maxVal} → ΨΕΥΔΗΣ. Έλεγχος ισοφάρισης.`,
            arrayState: makeTraversalState({
              arrayName: arrName,
              values: arr,
              statusFn: (idx) => (idx === i ? 'compare' : idx === maxPos ? 'found' : idx < i ? 'sorted' : 'default'),
              pointers: [
                { label: 'max', index: maxPos, tone: 'emerald' },
                { label: 'i', index: i, tone: isGreater ? 'emerald' : 'amber' },
              ],
            }),
          });
          if (isGreater) {
            maxVal = cur;
            maxPos = i;
            tieCount = 1;
            steps.push({
              lineIndex: 9,
              stateKind: 'true',
              activeNodeId: 'node-true',
              condLabel: `μεγ ← ${maxVal}, πλ ← 1`,
              path: [[185, 232], [342, 232]],
              vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
              outputs: [],
              explanation: `Νέο μέγιστο ${cur}! Επαναφορά μετρητή πλ ← 1.`,
              arrayState: makeTraversalState({
                arrayName: arrName,
                values: arr,
                statusFn: (idx) => (idx === maxPos ? 'found' : idx <= i ? 'sorted' : 'default'),
                pointers: [{ label: 'max', index: maxPos, tone: 'emerald' }],
                statusText: `μεγ = ${maxVal}, πλ = ${tieCount}`,
              }),
            });
            stepPath = [[342, 232], [416, 232], [416, 386], [185, 386], [185, 424]];
          } else {
            const isEqual = cur === maxVal;
            steps.push({
              lineIndex: 11,
              stateKind: isEqual ? 'true' : 'false',
              activeNodeId: 'node-cond3',
              condLabel: `${cur} = ${maxVal}: ${isEqual ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
              path: [[185, 232], [185, 326]],
              vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
              outputs: [],
              explanation: isEqual
                ? `ΑΛΛΙΩΣ_ΑΝ ${arrName}[${i}] = μεγ: ${cur} = ${maxVal} → ΑΛΗΘΗΣ.`
                : `ΑΛΛΙΩΣ_ΑΝ ${arrName}[${i}] = μεγ: ${cur} <> ${maxVal} → ΨΕΥΔΗΣ.`,
              arrayState: makeTraversalState({
                arrayName: arrName,
                values: arr,
                statusFn: (idx) => (idx === maxPos ? 'found' : idx <= i ? 'sorted' : 'default'),
                pointers: [{ label: 'max', index: maxPos, tone: 'emerald' }],
              }),
            });
            if (isEqual) {
              tieCount += 1;
              steps.push({
                lineIndex: 12,
                stateKind: 'true',
                activeNodeId: 'node-c2',
                condLabel: `πλ ← ${tieCount}`,
                path: [[185, 326], [342, 326]],
                vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
                outputs: [],
                explanation: `Ίσο με το μέγιστο (${cur}): Ο μετρητής γίνεται πλ = ${tieCount}.`,
                arrayState: makeTraversalState({
                  arrayName: arrName,
                  values: arr,
                  statusFn: (idx) => (idx === maxPos ? 'found' : idx <= i ? 'sorted' : 'default'),
                  pointers: [{ label: 'max', index: maxPos, tone: 'emerald' }],
                  statusText: `μεγ = ${maxVal}, πλ = ${tieCount}`,
                }),
              });
              stepPath = [[342, 326], [416, 326], [416, 386], [185, 386], [185, 424]];
            } else {
              stepPath = [[185, 326], [185, 424]];
            }
          }
        } else {
          const cond = useGte ? cur >= maxVal : cur > maxVal;
          const op = useGte ? '>=' : '>';
          steps.push({
            lineIndex: 7,
            stateKind: cond ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${cur} ${op} ${maxVal}: ${cond ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
            path: [[190, 152], [190, 248]],
            vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
            outputs: [],
            explanation: cond
              ? `ΑΝ ${arrName}[${i}] ${op} ${maxVal}: ${cur} ${op} ${maxVal} → ΑΛΗΘΗΣ.`
              : `ΑΝ ${arrName}[${i}] ${op} ${maxVal}: ${cur} ${useGte ? '<' : '<='} ${maxVal} → ΨΕΥΔΗΣ (παραμένει μεγ = ${maxVal}).`,
            arrayState: makeTraversalState({
              arrayName: arrName,
              values: arr,
              statusFn: (idx) => (idx === i ? (cond ? 'found' : 'sorted') : idx === maxPos ? 'found' : idx < i ? 'sorted' : 'default'),
              pointers: [
                { label: 'max', index: maxPos, tone: 'emerald' },
                { label: 'i', index: i, tone: cond ? 'emerald' : 'rose' },
              ],
              secondaryArrayName: secName,
              secondaryValues: secArr,
              secondaryStatusFn: (idx) => (idx === maxPos ? 'found' : 'default'),
              statusText: `Τρέχον max = ${maxVal} (θέση ${maxPos})`,
            }),
          });
          if (cond) {
            maxVal = cur;
            maxPos = i;
            steps.push({
              lineIndex: 8,
              stateKind: 'true',
              activeNodeId: 'node-true',
              condLabel: `Νέο max=${maxVal} [@${maxPos}]`,
              path: [[190, 248], [342, 248], [342, 302]],
              vars: { ...buildVars(i), [`${arrName}[i]`]: cur },
              outputs: [],
              explanation: `Ενημέρωση: μεγ ← ${maxVal}, θεσ ← ${maxPos}.`,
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
          lineIndex: loopCondLine,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: `i = ${n + 1} <= ${n}: ΨΕΥΔΗΣ`,
          path: P_BACK,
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
          path: P_EXIT,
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
          path: P_END,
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
      kind: 'for-if-loop',
      prepBox: 'μεγ ← Α[1], i ← 2',
      cond1: 'i <= 5',
      cond2: 'Α[i] > μεγ',
      trueBox: 'μεγ ← Α[i]',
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
      kind: 'for-if-loop',
      prepBox: 'θεσ ← 1, i ← 2',
      cond1: 'i <= 5',
      cond2: 'Α[i] > Α[θεσ]',
      trueBox: 'θεσ ← i',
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
      kind: 'for-if-loop',
      prepBox: 'μεγ ← Α[1], i ← 2',
      cond1: 'i <= 5',
      cond2: 'Α[i] > μεγ',
      trueBox: 'μεγ ← Α[i]',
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
      kind: 'for-if-loop',
      prepBox: 'θεσ ← 1, i ← 2',
      cond1: 'i <= 5',
      cond2: 'Β[i] > Β[θεσ]',
      trueBox: 'θεσ ← i',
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
      kind: 'for-if-loop',
      prepBox: 'θεσ ← 1, i ← 2',
      cond1: 'i <= 5',
      cond2: 'Α[i] >= Α[θεσ]',
      trueBox: 'θεσ ← i',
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
      '  πλ ← 1',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > μεγ ΤΟΤΕ',
      '      μεγ ← Α[i]',
      '      πλ ← 1',
      '    ΑΛΛΙΩΣ_ΑΝ Α[i] = μεγ ΤΟΤΕ',
      '      πλ ← πλ + 1',
      '    ΤΕΛΟΣ_ΑΝ',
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
      '  πλ ← 1',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > μεγ ΤΟΤΕ',
      '      μεγ ← Α[i]',
      '      πλ ← 1',
      '    ΑΛΛΙΩΣ_ΑΝ Α[i] = μεγ ΤΟΤΕ',
      '      πλ ← πλ + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ, πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-multi-if-loop',
      prepBox: 'μεγ ← Α[1], πλ ← 1, i ← 2',
      cond1: 'i <= 5',
      cond2: 'Α[i] > μεγ',
      trueBox: 'μεγ ← Α[i], πλ ← 1',
      cond3: 'Α[i] = μεγ',
      c2Box: 'πλ ← πλ + 1',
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
      '  ΑΝ Α[1] > Α[2] ΤΟΤΕ',
      '    μεγ1 ← Α[1]',
      '    μεγ2 ← Α[2]',
      '  ΑΛΛΙΩΣ',
      '    μεγ1 ← Α[2]',
      '    μεγ2 ← Α[1]',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΙΑ i ΑΠΟ 3 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > μεγ1 ΤΟΤΕ',
      '      μεγ2 ← μεγ1',
      '      μεγ1 ← Α[i]',
      '    ΑΛΛΙΩΣ_ΑΝ Α[i] > μεγ2 ΚΑΙ Α[i] < μεγ1 ΤΟΤΕ',
      '      μεγ2 ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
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
      '  ΑΝ Α[1] > Α[2] ΤΟΤΕ',
      '    μεγ1 ← Α[1]',
      '    μεγ2 ← Α[2]',
      '  ΑΛΛΙΩΣ',
      '    μεγ1 ← Α[2]',
      '    μεγ2 ← Α[1]',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΙΑ i ΑΠΟ 3 ΜΕΧΡΙ 5',
      '    ΑΝ Α[i] > μεγ1 ΤΟΤΕ',
      '      μεγ2 ← μεγ1',
      '      μεγ1 ← Α[i]',
      '    ΑΛΛΙΩΣ_ΑΝ Α[i] > μεγ2 ΚΑΙ Α[i] < μεγ1 ΤΟΤΕ',
      '      μεγ2 ← Α[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ μεγ2',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-multi-if-loop',
      prepBox: 'μεγ1, μεγ2 από Α[1], Α[2], i ← 3',
      cond1: 'i <= 5',
      cond2: 'Α[i] > μεγ1',
      trueBox: 'μεγ2 ← μεγ1, μεγ1 ← Α[i]',
      cond3: 'Α[i] > μεγ2 ΚΑΙ\nΑ[i] < μεγ1',
      c2Box: 'μεγ2 ← Α[i]',
      stepBox: 'i ← i + 1',
      out: 'ΓΡΑΨΕ μεγ2',
    },
    run: (v) => ({ arr: [20, 50, Math.trunc(v.Α3 ?? 45), 35, 15], outMode: 'second' }),
  }),
  {
    id: 'max-filtered-even',
    title: 'Μέγιστο υπό συνθήκη (άρτιος)',
    summary: 'Όταν ψάχνουμε μέγιστο με περιορισμό, ΔΕΝ αρκεί μεγ←Α[1]· χρησιμοποιούμε σημαία βρέθηκε και ΑΛΛΙΩΣ_ΑΝ (χωρίς short-circuit).',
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
      '      ΑΝ ΟΧΙ βρέθηκε ΤΟΤΕ',
      '        μεγ ← Α[i]',
      '        βρέθηκε ← ΑΛΗΘΗΣ',
      '      ΑΛΛΙΩΣ_ΑΝ Α[i] > μεγ ΤΟΤΕ',
      '        μεγ ← Α[i]',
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
      '      ΑΝ ΟΧΙ βρέθηκε ΤΟΤΕ',
      '        μεγ ← Α[i]',
      '        βρέθηκε ← ΑΛΗΘΗΣ',
      '      ΑΛΛΙΩΣ_ΑΝ Α[i] > μεγ ΤΟΤΕ',
      '        μεγ ← Α[i]',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ μεγ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-if-post-if-loop',
      prepBox: 'βρέθηκε ← ΨΕΥΔΗΣ, i ← 1',
      cond1: 'i <= 5',
      cond2: 'Α[i] MOD 2 = 0',
      cond3: 'ΟΧΙ βρέθηκε /\nΑ[i] > μεγ',
      trueBox: 'μεγ ← Α[i], βρέθηκε ← ΑΛΗΘΗΣ',
      stepBox: 'i ← i + 1',
      postCond: 'βρέθηκε',
      postTrueBox: 'ΓΡΑΨΕ μεγ',
      out: '',
    },
    buildSteps(values) {
      const a2 = Math.trunc(values.Α2 ?? 28);
      const arr = [19, a2, 11, 22, 9];
      let found = false;
      let maxVal: number | string = '?';
      let maxIdx = 0;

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
          vars: { βρέθηκε: '?', μεγ: '?', i: '?' },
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
          path: i === 1 ? ENTRY : BACK,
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

        steps.push({
          lineIndex: 8,
          stateKind: isEven ? 'true' : 'false',
          activeNodeId: 'node-cond2',
          condLabel: `${cur} MOD 2 = ${cur % 2}: ${isEven ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          path: [[176, 130], [176, 212]],
          vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μεγ: maxVal, i: i, 'Α[i]': cur },
          outputs: [],
          explanation: isEven
            ? `ΑΝ Α[${i}] MOD 2 = 0: ${cur} άρτιος → ΑΛΗΘΗΣ. Έλεγχος εσωτερικής ΑΝ.`
            : `ΑΝ Α[${i}] MOD 2 = 0: ${cur} περιττός → ΨΕΥΔΗΣ (παραλείπεται).`,
          arrayState: makeTraversalState({
            arrayName: 'Α',
            values: arr,
            statusFn: (idx) => (idx === i ? (isEven ? 'compare' : 'discarded') : idx === maxIdx ? 'found' : idx < i ? 'discarded' : 'default'),
            pointers: [{ label: 'i', index: i, tone: isEven ? 'amber' : 'rose' }],
          }),
        });

        let stepPath: [number, number][];
        if (isEven) {
          const wasFound = found;
          const shouldUpdate = !wasFound || cur > Number(maxVal);
          steps.push({
            lineIndex: !wasFound ? 9 : 12,
            stateKind: shouldUpdate ? 'true' : 'false',
            activeNodeId: 'node-cond3',
            condLabel: shouldUpdate ? 'Νέο άρτιο max: ΑΛΗΘΗΣ' : `${cur} <= ${maxVal}: ΨΕΥΔΗΣ`,
            path: [[176, 212], [336, 212], [336, 268]],
            vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μεγ: maxVal, i: i, 'Α[i]': cur },
            outputs: [],
            explanation: shouldUpdate
              ? !wasFound
                ? `ΑΝ ΟΧΙ βρέθηκε → ΑΛΗΘΗΣ (πρώτος άρτιος που συναντάμε, αρχικοποιούμε το μεγ χωρίς σύγκριση!).`
                : `ΑΛΛΙΩΣ_ΑΝ Α[${i}] (${cur}) > μεγ (${maxVal}) → ΑΛΗΘΗΣ.`
              : `ΑΛΛΙΩΣ_ΑΝ ${cur} > ${maxVal} → ΨΕΥΔΗΣ (παραμένει μεγ = ${maxVal}).`,
            arrayState: makeTraversalState({
              arrayName: 'Α',
              values: arr,
              statusFn: (idx) => (idx === i ? (shouldUpdate ? 'found' : 'discarded') : idx === maxIdx ? 'found' : idx < i ? 'discarded' : 'default'),
              pointers: [{ label: 'i', index: i, tone: shouldUpdate ? 'emerald' : 'rose' }],
            }),
          });

          if (shouldUpdate) {
            found = true;
            maxVal = cur;
            maxIdx = i;
            steps.push({
              lineIndex: !wasFound ? 10 : 13,
              stateKind: 'true',
              activeNodeId: 'node-true',
              condLabel: !wasFound ? `μεγ ← ${maxVal}, βρέθηκε ← ΑΛΗΘΗΣ` : `μεγ ← ${maxVal}`,
              path: [[336, 268], [336, 348]],
              vars: { βρέθηκε: 'ΑΛΗΘΗΣ', μεγ: maxVal, i: i },
              outputs: [],
              explanation: !wasFound
                ? `Ενημέρωση: μεγ ← ${maxVal}, βρέθηκε ← ΑΛΗΘΗΣ.`
                : `Ενημέρωση: μεγ ← ${maxVal}.`,
              arrayState: makeTraversalState({
                arrayName: 'Α',
                values: arr,
                statusFn: (idx) => (idx === maxIdx ? 'found' : idx <= i ? 'discarded' : 'default'),
                pointers: [{ label: 'max', index: maxIdx, tone: 'emerald' }],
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
          path: BACK,
          vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μεγ: maxVal, i: 6 },
          outputs: [],
          explanation: 'Τέλος επανάληψης.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === maxIdx ? 'found' : 'discarded') }),
        },
        {
          lineIndex: 17,
          stateKind: found ? 'true' : 'false',
          activeNodeId: 'node-post-cond',
          condLabel: `βρέθηκε = ${found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          path: [[176, 130], [454, 130], [454, 470], [176, 470], [176, 512]],
          vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', μεγ: maxVal },
          outputs: [],
          explanation: found
            ? 'ΑΝ βρέθηκε → ΑΛΗΘΗΣ. Εμφάνιση του μέγιστου άρτιου.'
            : 'ΑΝ βρέθηκε → ΨΕΥΔΗΣ. Δεν βρέθηκε κανένας άρτιος.',
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === maxIdx ? 'found' : 'discarded') }),
        }
      );

      if (found) {
        steps.push({
          lineIndex: 18,
          stateKind: 'true',
          activeNodeId: 'node-post-true',
          condLabel: `max άρτιος = ${maxVal}`,
          path: [[176, 512], [336, 512]],
          vars: { μεγ: maxVal },
          outputs: [String(maxVal)],
          explanation: `ΓΡΑΨΕ μεγ: ${maxVal}.`,
          arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === maxIdx ? 'found' : 'discarded') }),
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
        vars: { μεγ: maxVal },
        outputs: found ? [String(maxVal)] : [],
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
        arrayState: makeTraversalState({ arrayName: 'Α', values: arr, statusFn: (idx) => (idx === maxIdx ? 'found' : 'discarded') }),
      });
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
      title: 'Παγίδα 4: Απλό μεγ ← Α[1] ή μη ασφαλές «ΟΧΙ βρέθηκε Ή Α[i] > μεγ» σε μέγιστο υπό συνθήκη',
      description: 'Αν ζητείται ο μέγιστος άρτιος και το Α[1] είναι περιττό (π.χ. 99), το μεγ ← Α[1] καταστρέφει το αποτέλεσμα. Επίσης η ΓΛΩΣΣΑ δεν κάνει short-circuit, άρα στο «ΟΧΙ βρέθηκε Ή Α[i] > μεγ» θα προσπαθούσε να διαβάσει απροσδιόριστο μεγ! Χρησιμοποιούμε σημαία βρέθηκε και ξεχωριστό ΑΝ ... ΑΛΛΙΩΣ_ΑΝ.',
      badCode: `μεγ ← Α[1]\nΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Ν\n  ΑΝ Α[i] MOD 2 = 0 ΚΑΙ Α[i] > μεγ ΤΟΤΕ ...`,
      goodCode: `βρέθηκε ← ΨΕΥΔΗΣ\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν\n  ΑΝ Α[i] MOD 2 = 0 ΤΟΤΕ\n    ΑΝ ΟΧΙ βρέθηκε ΤΟΤΕ\n      μεγ ← Α[i]\n      βρέθηκε ← ΑΛΗΘΗΣ\n    ΑΛΛΙΩΣ_ΑΝ Α[i] > μεγ ΤΟΤΕ\n      μεγ ← Α[i]\n    ΤΕΛΟΣ_ΑΝ\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 5: Υποβιβασμός στον αλγόριθμο 2ου μεγίστου',
      description: 'Όταν βρίσκουμε νέο μέγιστο (Α[i] > μεγ1), ΠΡΩΤΑ μεταφέρουμε το παλιό μέγιστο στο μεγ2 (μεγ2 ← μεγ1) και ΜΕΤΑ ενημερώνουμε το μεγ1 ← Α[i].',
      badCode: `ΑΝ Α[i] > μεγ1 ΤΟΤΕ\n  μεγ1 ← Α[i]\n  μεγ2 ← μεγ1  ! Τα δύο γίνονται ίσα!\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ Α[i] > μεγ1 ΤΟΤΕ\n  μεγ2 ← μεγ1\n  μεγ1 ← Α[i]\nΤΕΛΟΣ_ΑΝ`,
    },
  ],
};
