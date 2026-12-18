import type { ArrayCellStatus, ArrayVisItem, CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { ANIM_DUMMY_PATH } from './arrayHelpers';

interface TokenItem {
  id: number;
  value: number;
}

function makeBubbleEx(cfg: {
  id: string;
  title: string;
  summary: string;
  inputsSpec: CodeExample['inputsSpec'];
  presets: CodeExample['presets'];
  lines: string[];
  getLines?: CodeExample['getLines'];
  variant: 'textbook-asc' | 'desc' | 'early-stop' | 'parallel' | 'forward';
  run: (values: Record<string, number>) => { arr: number[]; secArr?: number[]; declaredLen?: number };
}): CodeExample {
  return {
    id: cfg.id,
    title: cfg.title,
    summary: cfg.summary,
    inputsSpec: cfg.inputsSpec,
    presets: cfg.presets,
    lines: cfg.lines,
    ...(cfg.getLines ? { getLines: cfg.getLines } : {}),
    labels: { kind: 'array-animation', input: 'Δεδομένα', out: 'Ταξινομημένος' },
    buildSteps(values) {
      const { arr, secArr, declaredLen } = cfg.run(values);
      const n = arr.length;
      const fullLen = declaredLen && declaredLen > n ? declaredLen : n;
      const work: TokenItem[] = arr.map((v, idx) => ({ id: idx + 1, value: v }));
      const secWork: TokenItem[] | undefined = secArr
        ? secArr.map((v, idx) => ({ id: 101 + idx, value: v }))
        : undefined;

      const snapshot = (
        statusAt: (slot1Based: number) => ArrayCellStatus
      ): { primary: ArrayVisItem[]; secondary?: ArrayVisItem[] } => {
        const primary: ArrayVisItem[] = work.map((it, idx) => ({ id: it.id, value: it.value, status: statusAt(idx + 1) }));
        for (let slot = n + 1; slot <= fullLen; slot++) {
          primary.push({ id: 1000 + slot, value: '—', status: 'discarded' });
        }
        const secondary: ArrayVisItem[] | undefined = secWork
          ? secWork.map((it, idx) => ({ id: it.id, value: it.value, status: statusAt(idx + 1) }))
          : undefined;
        return { primary, secondary };
      };

      let comps = 0;
      let swaps = 0;
      const startLineIdx = Math.max(0, cfg.lines.findIndex((l) => l.trim() === 'ΑΡΧΗ'));
      const cmpLineIdx = Math.max(0, cfg.lines.findIndex((l) => l.trim().startsWith('ΑΝ ')));
      const swapLineIdx =
        cfg.variant === 'early-stop' && cfg.lines[cmpLineIdx]?.includes('αντιμετάθεση')
          ? cmpLineIdx
          : cmpLineIdx + 1;
      const innerEndIdx = Math.max(
        swapLineIdx + 1,
        cfg.lines.findIndex((l, idx) => idx > cmpLineIdx && l.trim() === 'ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ')
      );
      const steps: SimStep[] = [
        {
          lineIndex: startLineIdx,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { Συγκρ: 0, Αντιμετ: 0 },
          outputs: [],
          explanation: `Αρχικός πίνακας [${arr.join(', ')}]. Εκκίνηση ταξινόμησης φυσαλίδας.`,
          arrayState: {
            arrayName: cfg.variant === 'parallel' ? 'Β' : 'Α',
            mode: 'bubble-sort',
            items: snapshot(() => 'default').primary,
            secondaryArrayName: cfg.variant === 'parallel' ? 'Κ' : undefined,
            secondaryItems: snapshot(() => 'default').secondary,
            statusText: `Αρχικά δεδομένα: [${arr.join(', ')}]`,
            stats: [
              { label: 'Συγκρίσεις', value: 0 },
              { label: 'Αντιμεταθέσεις', value: 0 },
            ],
          },
        },
      ];

      if (cfg.variant === 'forward') {
        // Forward passes: j = 1 .. n - pass
        for (let pass = 1; pass <= n - 1; pass++) {
          const sortedBoundary = n - pass + 1;
          for (let j = 1; j <= n - pass; j++) {
            comps += 1;
            const left = work[j - 1];
            const right = work[j];
            const shouldSwap = left.value > right.value;

            const cmpSnap = snapshot((slot) =>
              slot > sortedBoundary ? 'sorted' : slot === j || slot === j + 1 ? 'compare' : 'default'
            );
            steps.push({
              lineIndex: cmpLineIdx,
              stateKind: shouldSwap ? 'true' : 'false',
              activeNodeId: 'node-body',
              condLabel: '',
              path: ANIM_DUMMY_PATH,
              vars: { Πέρασμα: pass, j, [`Α[${j}]`]: left.value, [`Α[${j + 1}]`]: right.value, Αντιμετ: swaps },
              outputs: [],
              explanation: shouldSwap
                ? `Σύγκριση Α[${j}]=${left.value} > Α[${j + 1}]=${right.value} → ΑΛΗΘΗΣ (θα γίνει αντιμετάθεση).`
                : `Σύγκριση Α[${j}]=${left.value} > Α[${j + 1}]=${right.value} → ΨΕΥΔΗΣ (σωστή σχετική σειρά).`,
              arrayState: {
                arrayName: 'Α',
                mode: 'bubble-sort',
                items: cmpSnap.primary,
                pointers: [
                  { label: 'j', index: j, tone: 'sky' },
                  { label: 'j+1', index: j + 1, tone: 'amber' },
                ],
                comparePair: [j, j + 1],
                swapped: false,
                statusText: shouldSwap
                  ? `${left.value} > ${right.value}: Χρειάζεται αντιμετάθεση`
                  : `${left.value} <= ${right.value}: Παραμένουν στη θέση τους`,
                stats: [
                  { label: 'Πέρασμα', value: pass },
                  { label: 'Συγκρίσεις', value: comps },
                  { label: 'Αντιμεταθέσεις', value: swaps },
                ],
              },
            });

            if (shouldSwap) {
              swaps += 1;
              [work[j - 1], work[j]] = [work[j], work[j - 1]];
              const swSnap = snapshot((slot) =>
                slot > sortedBoundary ? 'sorted' : slot === j || slot === j + 1 ? 'swap' : 'default'
              );
              steps.push({
                lineIndex: swapLineIdx,
                stateKind: 'true',
                activeNodeId: 'node-body',
                condLabel: '',
                path: ANIM_DUMMY_PATH,
                vars: { Πέρασμα: pass, j, temp: left.value, Αντιμετ: swaps },
                outputs: [],
                explanation: `Αντιμετάθεση Α[${j}] ⇄ Α[${j + 1}]: Το ${right.value} περνά αριστερά και το ${left.value} δεξιά.`,
                arrayState: {
                  arrayName: 'Α',
                  mode: 'bubble-sort',
                  items: swSnap.primary,
                  pointers: [
                    { label: 'j', index: j, tone: 'amber' },
                    { label: 'j+1', index: j + 1, tone: 'amber' },
                  ],
                  comparePair: [j, j + 1],
                  swapped: true,
                  statusText: `Αντιμετάθεση θέσεων [${j}] ⇄ [${j + 1}]`,
                  stats: [
                    { label: 'Πέρασμα', value: pass },
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                },
              });
            } else {
              steps.push({
                lineIndex: innerEndIdx,
                stateKind: 'neutral',
                activeNodeId: 'node-step',
                condLabel: '',
                path: ANIM_DUMMY_PATH,
                vars: { Πέρασμα: pass, j, Αντιμετ: swaps },
                outputs: [],
                explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): Καμία αντιμετάθεση, προχωράμε στον επόμενο έλεγχο.`,
                arrayState: {
                  arrayName: 'Α',
                  mode: 'bubble-sort',
                  items: snapshot((slot) => (slot > sortedBoundary ? 'sorted' : 'default')).primary,
                  pointers: j < n - pass ? [{ label: 'j', index: j + 1, tone: 'sky' }] : [],
                  statusText: j < n - pass ? `Επόμενο ζεύγος j = ${j + 1}` : `Ολοκλήρωση περάσματος ${pass}`,
                  stats: [
                    { label: 'Πέρασμα', value: pass },
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                },
              });
            }
          }
        }
      } else {
        // Greek textbook Bubble Sort: ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ ν / ΓΙΑ j ΑΠΟ ν ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1
        let earlyDone = false;
        let i = 2;
        while (i <= n && !earlyDone) {
          let swappedInPass = false;
          for (let j = n; j >= i; j--) {
            comps += 1;
            const prev = work[j - 2];
            const cur = work[j - 1];
            const shouldSwap = cfg.variant === 'desc' ? prev.value < cur.value : prev.value > cur.value;

            const cmpSnap = snapshot((slot) =>
              slot < i - 1 ? 'sorted' : slot === j - 1 || slot === j ? 'compare' : 'default'
            );
            steps.push({
              lineIndex: cmpLineIdx,
              stateKind: shouldSwap ? 'true' : 'false',
              activeNodeId: 'node-body',
              condLabel: '',
              path: ANIM_DUMMY_PATH,
              vars: {
                i: i,
                j,
                [`[${j - 1}]`]: prev.value,
                [`[${j}]`]: cur.value,
                Αντιμετ: swaps,
              },
              outputs: [],
              explanation: shouldSwap
                ? `Σύγκριση [${j - 1}]=${prev.value} ${cfg.variant === 'desc' ? '<' : '>'} [${j}]=${cur.value} → ΑΛΗΘΗΣ: Θα γίνει αντιμετάθεση.`
                : `Σύγκριση [${j - 1}]=${prev.value} ${cfg.variant === 'desc' ? '<' : '>'} [${j}]=${cur.value} → ΨΕΥΔΗΣ: Σωστή σειρά.`,
              arrayState: {
                arrayName: cfg.variant === 'parallel' ? 'Β' : 'Α',
                mode: 'bubble-sort',
                items: cmpSnap.primary,
                secondaryArrayName: cfg.variant === 'parallel' ? 'Κ' : undefined,
                secondaryItems: cmpSnap.secondary,
                pointers: [
                  { label: 'j-1', index: j - 1, tone: 'sky' },
                  { label: 'j', index: j, tone: 'amber' },
                ],
                comparePair: [j - 1, j],
                swapped: false,
                statusText: shouldSwap
                  ? `${prev.value} και ${cur.value} χρειάζονται αντιμετάθεση`
                  : `${prev.value} και ${cur.value} είναι ήδη σωστά`,
                stats: [
                  { label: 'Συγκρίσεις', value: comps },
                  { label: 'Αντιμεταθέσεις', value: swaps },
                ],
              },
            });

            if (shouldSwap) {
              swaps += 1;
              swappedInPass = true;
              [work[j - 2], work[j - 1]] = [work[j - 1], work[j - 2]];
              if (secWork) {
                [secWork[j - 2], secWork[j - 1]] = [secWork[j - 1], secWork[j - 2]];
              }
              const swSnap = snapshot((slot) =>
                slot < i - 1 ? 'sorted' : slot === j - 1 || slot === j ? 'swap' : 'default'
              );
              steps.push({
                lineIndex: swapLineIdx,
                stateKind: 'true',
                activeNodeId: 'node-body',
                condLabel: '',
                path: ANIM_DUMMY_PATH,
                vars: { i: i, j, temp: prev.value, Αντιμετ: swaps },
                outputs: [],
                explanation:
                  cfg.variant === 'parallel'
                    ? `Αντιμετάθεση Β[${j - 1}]⇄Β[${j}] ΚΑΙ παράλληλα Κ[${j - 1}]⇄Κ[${j}].`
                    : `Αντιμετάθεση [${j - 1}] ⇄ [${j}] με βοηθητική μεταβλητή temp.`,
                arrayState: {
                  arrayName: cfg.variant === 'parallel' ? 'Β' : 'Α',
                  mode: 'bubble-sort',
                  items: swSnap.primary,
                  secondaryArrayName: cfg.variant === 'parallel' ? 'Κ' : undefined,
                  secondaryItems: swSnap.secondary,
                  pointers: [
                    { label: 'j-1', index: j - 1, tone: 'amber' },
                    { label: 'j', index: j, tone: 'amber' },
                  ],
                  comparePair: [j - 1, j],
                  swapped: true,
                  statusText: `Αντιμετάθεση θέσεων [${j - 1}] ⇄ [${j}]`,
                  stats: [
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                },
              });
            } else {
              steps.push({
                lineIndex: innerEndIdx,
                stateKind: 'neutral',
                activeNodeId: 'node-step',
                condLabel: '',
                path: ANIM_DUMMY_PATH,
                vars: { i: i, j, Αντιμετ: swaps },
                outputs: [],
                explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j): Καμία αντιμετάθεση, προχωράμε στον επόμενο έλεγχο.`,
                arrayState: {
                  arrayName: cfg.variant === 'parallel' ? 'Β' : 'Α',
                  mode: 'bubble-sort',
                  items: snapshot((slot) => (slot < i - 1 ? 'sorted' : 'default')).primary,
                  secondaryArrayName: cfg.variant === 'parallel' ? 'Κ' : undefined,
                  secondaryItems: snapshot((slot) => (slot < i - 1 ? 'sorted' : 'default')).secondary,
                  pointers: j > i ? [{ label: 'j', index: j - 1, tone: 'amber' }] : [],
                  statusText: j > i ? `Επόμενο ζεύγος j = ${j - 1}` : `Ολοκλήρωση περάσματος i = ${i}`,
                  stats: [
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                },
              });
            }
          }

          if (cfg.variant === 'early-stop' && !swappedInPass) {
            earlyDone = true;
          } else {
            i += 1;
          }
        }
      }

      const doneSnap = snapshot(() => 'sorted');
      const finalStr = work.map((it) => it.value).join(', ');
      const finalOut =
        cfg.variant === 'parallel' && secWork
          ? `${secWork[0].value} ${work[0].value}`
          : `${work[0].value} ${work[work.length - 1].value}`;
      steps.push({
        lineIndex: cfg.lines.length - 2,
        stateKind: 'true',
        activeNodeId: 'node-out',
        condLabel: '',
        path: ANIM_DUMMY_PATH,
        vars: { Συγκρ: comps, Αντιμετ: swaps },
        outputs: [finalOut],
        explanation: `Ταξινόμηση ολοκληρώθηκε! Τελικός πίνακας [${finalStr}] με ${comps} συγκρίσεις και ${swaps} αντιμεταθέσεις.`,
        arrayState: {
          arrayName: cfg.variant === 'parallel' ? 'Β' : 'Α',
          mode: 'bubble-sort',
          items: doneSnap.primary,
          secondaryArrayName: cfg.variant === 'parallel' ? 'Κ' : undefined,
          secondaryItems: doneSnap.secondary,
          statusText: `Ολοκληρώθηκε: [${finalStr}] (${comps} συγκρ., ${swaps} αντιμετ.)`,
          stats: [
            { label: 'Συγκρίσεις', value: comps },
            { label: 'Αντιμεταθέσεις', value: swaps },
          ],
        },
      });
      return steps;
    },
  };
}

const BUBBLE_EXAMPLES: CodeExample[] = [
  makeBubbleEx({
    id: 'sort-asc-textbook',
    title: 'Κλασική αύξουσα',
    summary: 'Κλασικός αλγόριθμος φυσαλίδας σε 10 στοιχεία: σε κάθε πέρασμα i το μικρότερο «ανεβαίνει» στη θέση i-1.',
    inputsSpec: [{ name: 'Α1', min: 10, max: 95, step: 5 }],
    presets: [
      { label: 'Α1 = 75', values: { Α1: 75 } },
      { label: 'Α1 = 15', values: { Α1: 15 } },
      { label: 'Α1 = 95', values: { Α1: 95 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φυσαλίδα_Αύξουσα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[10], i, j, temp',
      'ΑΡΧΗ',
      '  ! Έστω Α = [75, 22, 64, 14, 52, 38, 86, 19, 45, 31]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 10',
      '    ΓΙΑ j ΑΠΟ 10 ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[j - 1] > Α[j] ΤΟΤΕ',
      '        temp ← Α[j - 1]',
      '        Α[j - 1] ← Α[j]',
      '        Α[j] ← temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[1], Α[10]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Φυσαλίδα_Αύξουσα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[10], i, j, temp',
      'ΑΡΧΗ',
      `  ! Έστω Α = [${Math.trunc(v.Α1 ?? 75)}, 22, 64, 14, 52, 38, 86, 19, 45, 31]`,
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 10',
      '    ΓΙΑ j ΑΠΟ 10 ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[j - 1] > Α[j] ΤΟΤΕ',
      '        temp ← Α[j - 1]',
      '        Α[j - 1] ← Α[j]',
      '        Α[j] ← temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[1], Α[10]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'textbook-asc',
    run: (v) => ({ arr: [Math.trunc(v.Α1 ?? 75), 22, 64, 14, 52, 38, 86, 19, 45, 31] }),
  }),
  makeBubbleEx({
    id: 'sort-desc',
    title: 'Φθίνουσα ταξινόμηση (<)',
    summary: 'Για φθίνουσα σειρά σε 10 στοιχεία αλλάζουμε μόνο το σύμβολο σύγκρισης από > σε < (Α[j-1] < Α[j]).',
    inputsSpec: [{ name: 'Α10', min: 5, max: 95, step: 5 }],
    presets: [
      { label: 'Α10 = 85', values: { Α10: 85 } },
      { label: 'Α10 = 10', values: { Α10: 10 } },
      { label: 'Α10 = 55', values: { Α10: 55 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φυσαλίδα_Φθίνουσα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[10], i, j, temp',
      'ΑΡΧΗ',
      '  ! Έστω Α = [24, 58, 16, 42, 71, 33, 62, 19, 48, 85]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 10',
      '    ΓΙΑ j ΑΠΟ 10 ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[j - 1] < Α[j] ΤΟΤΕ',
      '        temp ← Α[j - 1]',
      '        Α[j - 1] ← Α[j]',
      '        Α[j] ← temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[1], Α[10]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Φυσαλίδα_Φθίνουσα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[10], i, j, temp',
      'ΑΡΧΗ',
      `  ! Έστω Α = [24, 58, 16, 42, 71, 33, 62, 19, 48, ${Math.trunc(v.Α10 ?? 85)}]`,
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 10',
      '    ΓΙΑ j ΑΠΟ 10 ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[j - 1] < Α[j] ΤΟΤΕ',
      '        temp ← Α[j - 1]',
      '        Α[j - 1] ← Α[j]',
      '        Α[j] ← temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[1], Α[10]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'desc',
    run: (v) => ({ arr: [24, 58, 16, 42, 71, 33, 62, 19, 48, Math.trunc(v.Α10 ?? 85)] }),
  }),
  makeBubbleEx({
    id: 'sort-early-stop',
    title: 'Βελτιωμένη (με σημαία)',
    summary: 'Αν σε ένα πέρασμα στα 10 στοιχεία δεν γίνει καμία αντιμετάθεση (done = ΑΛΗΘΗΣ), σταματά αμέσως!',
    inputsSpec: [{ name: 'Α10', min: 5, max: 99, step: 1 }],
    presets: [
      { label: 'Α10 = 45 (πάει στη μέση)', values: { Α10: 45 } },
      { label: 'Α10 = 99 (ήδη έτοιμος!)', values: { Α10: 99 } },
      { label: 'Α10 = 5 (πάει στην αρχή)', values: { Α10: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Βελτιωμένη_Φυσαλίδα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[10], i, j, temp',
      '  ΛΟΓΙΚΕΣ: done',
      'ΑΡΧΗ',
      '  i ← 2',
      '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
      '    done ← ΑΛΗΘΗΣ',
      '    ΓΙΑ j ΑΠΟ 10 ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[j - 1] > Α[j] ΤΟΤΕ',
      '        temp ← Α[j - 1]',
      '        Α[j - 1] ← Α[j]',
      '        Α[j] ← temp',
      '        done ← ΨΕΥΔΗΣ',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    i ← i + 1',
      '  ΜΕΧΡΙΣ_ΟΤΟΥ done = ΑΛΗΘΗΣ Ή i > 10',
      '  ΓΡΑΨΕ Α[1], Α[10]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'early-stop',
    run: (v) => ({ arr: [12, 20, 28, 36, 44, 54, 62, 74, 86, Math.trunc(v.Α10 ?? 45)] }),
  }),
  makeBubbleEx({
    id: 'sort-already-sorted',
    title: 'Ήδη ταξινομημένος (1 πέρασμα)',
    summary: 'Καλύτερη περίπτωση σε 10 στοιχεία: 9 συγκρίσεις, 0 αντιμεταθέσεις και πρόωρος τερματισμός!',
    inputsSpec: [{ name: 'κ', min: 1, max: 3, step: 1 }],
    presets: [
      { label: 'κ = 1 (αύξων)', values: { κ: 1 } },
      { label: 'κ = 2 (×2)', values: { κ: 2 } },
      { label: 'κ = 3 (×3)', values: { κ: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Καλύτερη_Περίπτωση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[10], i, j, temp',
      '  ΛΟΓΙΚΕΣ: done',
      'ΑΡΧΗ',
      '  ! Έστω Α = [8, 16, 24, 32, 40, 48, 56, 64, 72, 80]',
      '  i ← 2',
      '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
      '    done ← ΑΛΗΘΗΣ',
      '    ΓΙΑ j ΑΠΟ 10 ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[j - 1] > Α[j] ΤΟΤΕ',
      '        temp ← Α[j - 1]',
      '        Α[j - 1] ← Α[j]',
      '        Α[j] ← temp',
      '        done ← ΨΕΥΔΗΣ',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    i ← i + 1',
      '  ΜΕΧΡΙΣ_ΟΤΟΥ done = ΑΛΗΘΗΣ Ή i > 10',
      '  ΓΡΑΨΕ Α[1], Α[10]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => {
      const k = Math.max(1, Math.min(3, Math.trunc(v.κ ?? 1)));
      const vals = [8, 16, 24, 32, 40, 48, 56, 64, 72, 80].map((x) => x * k);
      return [
        'ΠΡΟΓΡΑΜΜΑ Καλύτερη_Περίπτωση',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: Α[10], i, j, temp',
        '  ΛΟΓΙΚΕΣ: done',
        'ΑΡΧΗ',
        `  ! Έστω Α = [${vals.join(', ')}]`,
        '  i ← 2',
        '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
        '    done ← ΑΛΗΘΗΣ',
        '    ΓΙΑ j ΑΠΟ 10 ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
        '      ΑΝ Α[j - 1] > Α[j] ΤΟΤΕ',
        '        temp ← Α[j - 1]',
        '        Α[j - 1] ← Α[j]',
        '        Α[j] ← temp',
        '        done ← ΨΕΥΔΗΣ',
        '      ΤΕΛΟΣ_ΑΝ',
        '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '    i ← i + 1',
        '  ΜΕΧΡΙΣ_ΟΤΟΥ done = ΑΛΗΘΗΣ Ή i > 10',
        '  ΓΡΑΨΕ Α[1], Α[10]',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ];
    },
    variant: 'early-stop',
    run(v) {
      const k = Math.max(1, Math.min(3, Math.trunc(v.κ ?? 1)));
      return { arr: [8 * k, 16 * k, 24 * k, 32 * k, 40 * k, 48 * k, 56 * k, 64 * k, 72 * k, 80 * k] };
    },
  }),
  makeBubbleEx({
    id: 'sort-worst-case',
    title: 'Χειρότερη περίπτωση (ανάποδος)',
    summary: 'Όταν 10 στοιχεία είναι φθίνοντα [100,90,...,10], γίνονται 45 συγκρίσεις ΚΑΙ 45 αντιμεταθέσεις!',
    inputsSpec: [{ name: 'ν', min: 6, max: 10, step: 2 }],
    presets: [
      { label: 'ν = 10 (45 αντιμετ.)', values: { ν: 10 } },
      { label: 'ν = 8 (28 αντιμετ.)', values: { ν: 8 } },
      { label: 'ν = 6 (15 αντιμετ.)', values: { ν: 6 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Χειρότερη_Περίπτωση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[10], ν, i, j, temp',
      'ΑΡΧΗ',
      '  ! Αντίστροφα ταξινομημένος πίνακας ν στοιχείων',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ ν',
      '    ΓΙΑ j ΑΠΟ ν ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[j - 1] > Α[j] ΤΟΤΕ',
      '        temp ← Α[j - 1]',
      '        Α[j - 1] ← Α[j]',
      '        Α[j] ← temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[1], Α[ν]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'textbook-asc',
    run(v) {
      const n = Math.max(6, Math.min(10, Math.trunc(v.ν ?? 10)));
      return { arr: Array.from({ length: n }, (_, i) => (n - i) * 10), declaredLen: 10 };
    },
  }),
  makeBubbleEx({
    id: 'sort-parallel-grades',
    title: 'Παράλληλοι πίνακες (Β & Κ)',
    summary: 'Όταν ταξινομούμε 10 βαθμούς στον Β, ΠΡΕΠΕΙ να αντιμεταθέτουμε ταυτόχρονα και τους κωδικούς στον Κ!',
    inputsSpec: [{ name: 'Β1', min: 10, max: 20, step: 2 }],
    presets: [
      { label: 'Β1 = 16', values: { Β1: 16 } },
      { label: 'Β1 = 20', values: { Β1: 20 } },
      { label: 'Β1 = 10', values: { Β1: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Παράλληλη_Φυσαλίδα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Β[10], Κ[10], i, j, temp',
      'ΑΡΧΗ',
      '  ! Β (βαθμοί) & Κ (κωδικοί 10 μαθητών)',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 10',
      '    ΓΙΑ j ΑΠΟ 10 ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Β[j - 1] > Β[j] ΤΟΤΕ',
      '        temp ← Β[j - 1]',
      '        Β[j - 1] ← Β[j]',
      '        Β[j] ← temp',
      '        temp ← Κ[j - 1]',
      '        Κ[j - 1] ← Κ[j]',
      '        Κ[j] ← temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Κ[1], Β[1]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'parallel',
    run: (v) => ({
      arr: [Math.trunc(v.Β1 ?? 16), 19, 12, 18, 11, 15, 20, 13, 17, 14],
      secArr: [101, 102, 103, 104, 105, 106, 107, 108, 109, 110],
    }),
  }),
  makeBubbleEx({
    id: 'sort-forward-right',
    title: 'Φυσαλίδα προς τα δεξιά',
    summary: 'Εναλλακτική μορφή: j ← 1 έως 10-i· το ΜΕΓΑΛΥΤΕΡΟ στοιχείο βυθίζεται στο τέλος κάθε περάσματος.',
    inputsSpec: [{ name: 'Α1', min: 15, max: 90, step: 15 }],
    presets: [
      { label: 'Α1 = 75', values: { Α1: 75 } },
      { label: 'Α1 = 30', values: { Α1: 30 } },
      { label: 'Α1 = 90', values: { Α1: 90 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φυσαλίδα_Δεξιά',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[10], i, j, temp',
      'ΑΡΧΗ',
      '  ! Το μεγαλύτερο στοιχείο φτάνει στο τέλος',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 9',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 10 - i',
      '      ΑΝ Α[j] > Α[j + 1] ΤΟΤΕ',
      '        temp ← Α[j]',
      '        Α[j] ← Α[j + 1]',
      '        Α[j + 1] ← temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[1], Α[10]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'forward',
    run: (v) => ({ arr: [Math.trunc(v.Α1 ?? 75), 25, 55, 15, 85, 40, 65, 20, 50, 35] }),
  }),
  makeBubbleEx({
    id: 'sort-duplicates',
    title: 'Ταξινόμηση με ίσα στοιχεία',
    summary: 'Έλεγχος ευστάθειας σε 10 κολώνες: με αυστηρή σύγκριση >, ίσα στοιχεία ΔΕΝ αντιμετατίθενται άσκοπα.',
    inputsSpec: [{ name: 'Α8', min: 10, max: 50, step: 10 }],
    presets: [
      { label: 'Α8 = 20', values: { Α8: 20 } },
      { label: 'Α8 = 10', values: { Α8: 10 } },
      { label: 'Α8 = 50', values: { Α8: 50 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φυσαλίδα_Με_Ίσα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[10], i, j, temp',
      'ΑΡΧΗ',
      '  ! Με > αποφεύγονται άσκοπες αντιμεταθέσεις ίσων',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 10',
      '    ΓΙΑ j ΑΠΟ 10 ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[j - 1] > Α[j] ΤΟΤΕ',
      '        temp ← Α[j - 1]',
      '        Α[j - 1] ← Α[j]',
      '        Α[j] ← temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[1], Α[10]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'textbook-asc',
    run: (v) => ({ arr: [35, 20, 50, 20, 40, 15, 35, Math.trunc(v.Α8 ?? 20), 50, 10] }),
  }),
  {
    id: 'sort-flag-check',
    title: 'Έλεγχος ταξινόμησης (flag)',
    summary:
      'Έλεγχος αν ένας πίνακας Α[6] είναι ήδη αύξουσα ταξινομημένος με λογική σημαία (flag) και πρόωρη διακοπή μόλις βρεθεί παράβαση.',
    inputsSpec: [{ name: 'Α3', min: 10, max: 50, step: 5 }],
    presets: [
      { label: 'Α3 = 30 (Ταξινομ.)', values: { Α3: 30 } },
      { label: 'Α3 = 15 (Άκυρο στη θ.2)', values: { Α3: 15 } },
      { label: 'Α3 = 45 (Άκυρο στη θ.3)', values: { Α3: 45 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Ταξινόμησης',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[6], i',
      '  ΛΟΓΙΚΕΣ: flag',
      'ΑΡΧΗ',
      '  ! Α = [10, 20, Α3, 40, 50, 60]',
      '  flag ← ΑΛΗΘΗΣ',
      '  i ← 1',
      '  ΟΣΟ i < 6 ΚΑΙ flag = ΑΛΗΘΗΣ ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ Α[i] > Α[i + 1] ΤΟΤΕ',
      '      flag ← ΨΕΥΔΗΣ',
      '    ΑΛΛΙΩΣ',
      '      i ← i + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ flag = ΑΛΗΘΗΣ ΤΟΤΕ',
      '    ΓΡΑΨΕ \'Ταξινομημένος\'',
      '  ΑΛΛΙΩΣ',
      '    ΓΡΑΨΕ \'Αταξινόμητος στη θέση\', i',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => [
      'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Ταξινόμησης',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[6], i',
      '  ΛΟΓΙΚΕΣ: flag',
      'ΑΡΧΗ',
      `  ! Α = [10, 20, ${Math.trunc(v.Α3 ?? 30)}, 40, 50, 60]`,
      '  flag ← ΑΛΗΘΗΣ',
      '  i ← 1',
      '  ΟΣΟ i < 6 ΚΑΙ flag = ΑΛΗΘΗΣ ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ Α[i] > Α[i + 1] ΤΟΤΕ',
      '      flag ← ΨΕΥΔΗΣ',
      '    ΑΛΛΙΩΣ',
      '      i ← i + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ flag = ΑΛΗΘΗΣ ΤΟΤΕ',
      '    ΓΡΑΨΕ \'Ταξινομημένος\'',
      '  ΑΛΛΙΩΣ',
      '    ΓΡΑΨΕ \'Αταξινόμητος στη θέση\', i',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Πίνακας Α[6]', out: 'flag' },
    buildSteps(values) {
      const a3 = Math.trunc(values.Α3 ?? 30);
      const arr = [10, 20, a3, 40, 50, 60];
      let flag = true;
      let i = 1;
      let comps = 0;

      const buildItems = (
        statusFn: (slot: number) => ArrayCellStatus
      ): ArrayVisItem[] =>
        arr.map((v, idx) => ({ id: idx + 1, value: v, status: statusFn(idx + 1) }));

      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { flag: '?', i: '?', Συγκρ: 0 },
          outputs: [],
          explanation: `ΑΡΧΗ: Εκκίνηση ελέγχου ταξινόμησης για τον πίνακα Α = [${arr.join(', ')}].`,
          arrayState: {
            arrayName: 'Α',
            mode: 'bubble-sort',
            items: buildItems(() => 'default'),
            statusText: 'Εκκίνηση ελέγχου ταξινόμησης',
            stats: [
              { label: 'flag', value: '?' },
              { label: 'Συγκρίσεις', value: 0 },
            ],
          },
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { flag: 'ΑΛΗΘΗΣ', i: 1, Συγκρ: 0 },
          outputs: [],
          explanation: `Αρχικοποίηση flag ← ΑΛΗΘΗΣ, i ← 1 για έλεγχο του Α = [${arr.join(', ')}].`,
          arrayState: {
            arrayName: 'Α',
            mode: 'bubble-sort',
            items: buildItems((s) => (s === 1 ? 'active' : 'default')),
            pointers: [{ label: 'i', index: 1, tone: 'sky' }],
            statusText: 'Έναρξη ελέγχου ταξινόμησης (flag = ΑΛΗΘΗΣ)',
            stats: [
              { label: 'flag', value: 'ΑΛΗΘΗΣ' },
              { label: 'Συγκρίσεις', value: 0 },
            ],
          },
        },
      ];

      while (i < arr.length && flag) {
        comps += 1;
        const left = arr[i - 1];
        const right = arr[i];
        const violation = left > right;
        steps.push({
          lineIndex: 9,
          stateKind: violation ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { i, [`Α[${i}]`]: left, [`Α[${i + 1}]`]: right, flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: violation
            ? `Σύγκριση Α[${i}]=${left} > Α[${i + 1}]=${right} → ΑΛΗΘΗΣ! Εντοπίστηκε παράβαση αύξουσας σειράς.`
            : `Σύγκριση Α[${i}]=${left} > Α[${i + 1}]=${right} → ΨΕΥΔΗΣ. Το ζεύγος είναι σε αύξουσα σειρά.`,
          arrayState: {
            arrayName: 'Α',
            mode: 'bubble-sort',
            items: buildItems((s) =>
              s === i || s === i + 1 ? (violation ? 'swap' : 'compare') : s < i ? 'sorted' : 'default'
            ),
            pointers: [
              { label: 'i', index: i, tone: violation ? 'rose' : 'sky' },
              { label: 'i+1', index: i + 1, tone: 'amber' },
            ],
            comparePair: [i, i + 1],
            swapped: violation,
            statusText: violation
              ? `Παράβαση: Α[${i}]=${left} > Α[${i + 1}]=${right}`
              : `Εντάξει: Α[${i}]=${left} <= Α[${i + 1}]=${right}`,
            stats: [
              { label: 'flag', value: 'ΑΛΗΘΗΣ' },
              { label: 'Συγκρίσεις', value: comps },
            ],
          },
        });

        if (violation) {
          flag = false;
          steps.push({
            lineIndex: 10,
            stateKind: 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { i, flag: 'ΨΕΥΔΗΣ' },
            outputs: [],
            explanation: `flag ← ΨΕΥΔΗΣ! Η συνθήκη του ΟΣΟ γίνεται αμέσως ΨΕΥΔΗΣ και ο έλεγχος διακόπτεται πρόωρα.`,
            arrayState: {
              arrayName: 'Α',
              mode: 'bubble-sort',
              items: buildItems((s) => (s === i || s === i + 1 ? 'discarded' : s < i ? 'sorted' : 'discarded')),
              pointers: [{ label: 'i', index: i, tone: 'rose' }],
              statusText: `flag ← ΨΕΥΔΗΣ · Πρόωρη διακοπή στη θέση ${i}`,
              stats: [
                { label: 'flag', value: 'ΨΕΥΔΗΣ' },
                { label: 'Συγκρίσεις', value: comps },
              ],
            },
          });
        } else {
          i += 1;
          steps.push({
            lineIndex: 12,
            stateKind: 'true',
            activeNodeId: 'node-step',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { i, flag: 'ΑΛΗΘΗΣ' },
            outputs: [],
            explanation: `Ο δείκτης i αυξάνεται σε ${i}.`,
            arrayState: {
              arrayName: 'Α',
              mode: 'bubble-sort',
              items: buildItems((s) => (s < i ? 'sorted' : 'default')),
              pointers: [{ label: 'i', index: Math.min(arr.length, i), tone: 'sky' }],
              statusText: `Μετάβαση στον επόμενο έλεγχο (i=${i})`,
              stats: [
                { label: 'flag', value: 'ΑΛΗΘΗΣ' },
                { label: 'Συγκρίσεις', value: comps },
              ],
            },
          });
        }
      }

      const finalOut = flag ? ['Ταξινομημένος'] : [`Αταξινόμητος στη θέση ${i}`];
      steps.push({
        lineIndex: flag ? 16 : 18,
        stateKind: flag ? 'true' : 'false',
        activeNodeId: 'node-out',
        condLabel: '',
        path: ANIM_DUMMY_PATH,
        vars: { flag: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', Συγκρ: comps },
        outputs: finalOut,
        explanation: flag
          ? `Τέλος ελέγχου: Το flag έμεινε ΑΛΗΘΗΣ (εκτελέστηκαν ${comps} συγκρίσεις). Ο πίνακας είναι ταξινομημένος!`
          : `Τέλος ελέγχου: flag = ΨΕΥΔΗΣ. Βρέθηκε παράβαση στη θέση ${i} έπειτα από μόλις ${comps} συγκρίσεις.`,
        arrayState: {
          arrayName: 'Α',
          mode: 'bubble-sort',
          items: buildItems(() => (flag ? 'found' : 'discarded')),
          statusText: flag
            ? `Ο πίνακας Α[6] είναι ταξινομημένος (${comps} συγκρίσεις)`
            : `Μη ταξινομημένος στη θέση ${i} (πρόωρη διακοπή)`,
          stats: [
            { label: 'flag', value: flag ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
            { label: 'Συγκρίσεις', value: comps },
          ],
        },
      });

      return steps;
    },
  },
  {
    id: 'merge-sorted-arrays',
    title: 'Συγχώνευση 2 ταξινομημένων',
    summary:
      'Συγχώνευση δύο αύξοντα ταξινομημένων πινάκων Α[4] και Β[4] σε νέο ταξινομημένο Γ[8] με δείκτες i, j, λ.',
    inputsSpec: [{ name: 'Α1', min: 5, max: 35, step: 5 }],
    presets: [
      { label: 'Α1 = 10 (Ανάμεικτα)', values: { Α1: 10 } },
      { label: 'Α1 = 5 (Α πιο μικρό)', values: { Α1: 5 } },
      { label: 'Α1 = 35 (Β προηγείται)', values: { Α1: 35 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Συγχώνευση_Ταξινομημένων',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[4], Β[4], Γ[8], i, j, λ',
      'ΑΡΧΗ',
      '  ! Α=[10, 25, 45, 70], Β=[15, 30, 50, 80]',
      '  i ← 1',
      '  j ← 1',
      '  λ ← 1',
      '  ΟΣΟ i <= 4 ΚΑΙ j <= 4 ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ Α[i] <= Β[j] ΤΟΤΕ',
      '      Γ[λ] ← Α[i]',
      '      i ← i + 1',
      '    ΑΛΛΙΩΣ',
      '      Γ[λ] ← Β[j]',
      '      j ← j + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '    λ ← λ + 1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΟΣΟ i <= 4 ΕΠΑΝΑΛΑΒΕ  ! Υπόλοιπα Α',
      '    Γ[λ] ← Α[i]',
      '    i ← i + 1',
      '    λ ← λ + 1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΟΣΟ j <= 4 ΕΠΑΝΑΛΑΒΕ  ! Υπόλοιπα Β',
      '    Γ[λ] ← Β[j]',
      '    j ← j + 1',
      '    λ ← λ + 1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => {
      const a1 = Math.trunc(v.Α1 ?? 10);
      const a2 = Math.max(a1 + 5, 25);
      const a3 = Math.max(a1 + 10, 45);
      return [
        'ΠΡΟΓΡΑΜΜΑ Συγχώνευση_Ταξινομημένων',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: Α[4], Β[4], Γ[8], i, j, λ',
        'ΑΡΧΗ',
        `  ! Α=[${a1}, ${a2}, ${a3}, 70], Β=[15, 30, 50, 80]`,
        '  i ← 1',
        '  j ← 1',
        '  λ ← 1',
        '  ΟΣΟ i <= 4 ΚΑΙ j <= 4 ΕΠΑΝΑΛΑΒΕ',
        '    ΑΝ Α[i] <= Β[j] ΤΟΤΕ',
        '      Γ[λ] ← Α[i]',
        '      i ← i + 1',
        '    ΑΛΛΙΩΣ',
        '      Γ[λ] ← Β[j]',
        '      j ← j + 1',
        '    ΤΕΛΟΣ_ΑΝ',
        '    λ ← λ + 1',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '  ΟΣΟ i <= 4 ΕΠΑΝΑΛΑΒΕ  ! Υπόλοιπα Α',
        '    Γ[λ] ← Α[i]',
        '    i ← i + 1',
        '    λ ← λ + 1',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '  ΟΣΟ j <= 4 ΕΠΑΝΑΛΑΒΕ  ! Υπόλοιπα Β',
        '    Γ[λ] ← Β[j]',
        '    j ← j + 1',
        '    λ ← λ + 1',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ];
    },
    labels: { kind: 'array-animation', input: 'Α[4], Β[4]', out: 'Γ[8]' },
    buildSteps(values) {
      const a1 = Math.trunc(values.Α1 ?? 10);
      const a = [a1, Math.max(a1 + 5, 25), Math.max(a1 + 10, 45), 70];
      const b = [15, 30, 50, 80];
      const c: Array<number | string> = Array.from({ length: 8 }, () => '—');

      let i = 1;
      let j = 1;
      let k = 1;
      let comps = 0;

      const buildMergeState = (
        statusText: string,
        opts?: { activeTarget?: number; compareInputs?: boolean }
      ) => ({
        arrayName: 'Γ',
        mode: 'bubble-sort' as const,
        items: c.map((val, idx) => {
          const slot = idx + 1;
          const status: ArrayCellStatus =
            opts?.activeTarget === slot
              ? 'found'
              : val !== '—'
                ? 'sorted'
                : slot === k
                  ? 'active'
                  : 'default';
          return { id: slot, value: val, status };
        }),
        extraArrays: [
          {
            name: 'Α',
            items: a.map((val, idx): ArrayVisItem => ({
              id: 100 + idx,
              value: val,
              status:
                idx + 1 < i
                  ? 'discarded'
                  : idx + 1 === i
                    ? opts?.compareInputs
                      ? 'compare'
                      : 'active'
                    : 'default',
            })),
            pointer: i <= a.length ? { label: 'i', index: i, tone: 'sky' as const } : undefined,
          },
          {
            name: 'Β',
            items: b.map((val, idx): ArrayVisItem => ({
              id: 200 + idx,
              value: val,
              status:
                idx + 1 < j
                  ? 'discarded'
                  : idx + 1 === j
                    ? opts?.compareInputs
                      ? 'compare'
                      : 'active'
                    : 'default',
            })),
            pointer: j <= b.length ? { label: 'j', index: j, tone: 'amber' as const } : undefined,
          },
        ],
        pointers: k <= c.length ? [{ label: 'λ', index: k, tone: 'emerald' as const }] : [],
        statusText,
        stats: [
          { label: 'i', value: i },
          { label: 'j', value: j },
          { label: 'λ', value: k },
          { label: 'Συγκρ.', value: comps },
        ],
      });

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { i: '?', j: '?', λ: '?', Συγκρ: 0 },
          outputs: [],
          explanation: `ΑΡΧΗ: Εκκίνηση συγχώνευσης των ταξινομημένων πινάκων Α[4] και Β[4] στον Γ[8].`,
          arrayState: buildMergeState('Εκκίνηση συγχώνευσης Α και Β'),
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { i: 1, j: 1, λ: 1, Συγκρ: 0 },
          outputs: [],
          explanation: `Αρχικοποίηση δεικτών i ← 1 (στον Α), j ← 1 (στον Β) και λ ← 1 (στον Γ[8]).`,
          arrayState: buildMergeState('Αρχικοποίηση i=1, j=1, λ=1'),
        },
      ];

      while (i <= a.length && j <= b.length) {
        comps += 1;
        const va = a[i - 1];
        const vb = b[j - 1];
        const pickA = va <= vb;
        steps.push({
          lineIndex: 9,
          stateKind: pickA ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { i, j, λ: k, [`Α[${i}]`]: va, [`Β[${j}]`]: vb },
          outputs: [],
          explanation: `Σύγκριση Α[${i}]=${va} <= Β[${j}]=${vb} → ${pickA ? 'ΑΛΗΘΗΣ (μικρότερο από τον Α)' : 'ΨΕΥΔΗΣ (μικρότερο από τον Β)'}.`,
          arrayState: buildMergeState(`Σύγκριση Α[${i}]=${va} με Β[${j}]=${vb}`, { compareInputs: true }),
        });

        if (pickA) {
          c[k - 1] = va;
          const prevK = k;
          const prevI = i;
          i += 1;
          k += 1;
          steps.push({
            lineIndex: 10,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { i, j, λ: k, [`Γ[${prevK}]`]: va },
            outputs: [],
            explanation: `Αντιγραφή Γ[${prevK}] ← Α[${prevI}] (${va}), αύξηση i ← ${i} και λ ← ${k}.`,
            arrayState: buildMergeState(`Γ[${prevK}] ← Α[${prevI}] = ${va}`, { activeTarget: prevK }),
          });
        } else {
          c[k - 1] = vb;
          const prevK = k;
          const prevJ = j;
          j += 1;
          k += 1;
          steps.push({
            lineIndex: 13,
            stateKind: 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { i, j, λ: k, [`Γ[${prevK}]`]: vb },
            outputs: [],
            explanation: `Αντιγραφή Γ[${prevK}] ← Β[${prevJ}] (${vb}), αύξηση j ← ${j} και λ ← ${k}.`,
            arrayState: buildMergeState(`Γ[${prevK}] ← Β[${prevJ}] = ${vb}`, { activeTarget: prevK }),
          });
        }
      }

      while (i <= a.length) {
        const val = a[i - 1];
        c[k - 1] = val;
        const prevK = k;
        const prevI = i;
        i += 1;
        k += 1;
        steps.push({
          lineIndex: 19,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { i, j, λ: k, [`Γ[${prevK}]`]: val },
          outputs: [],
          explanation: `Ο Β εξαντλήθηκε! Αντιγραφή υπολοίπου Γ[${prevK}] ← Α[${prevI}] (${val}).`,
          arrayState: buildMergeState(`Υπόλοιπο Α: Γ[${prevK}] ← ${val}`, { activeTarget: prevK }),
        });
      }

      while (j <= b.length) {
        const val = b[j - 1];
        c[k - 1] = val;
        const prevK = k;
        const prevJ = j;
        j += 1;
        k += 1;
        steps.push({
          lineIndex: 24,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { i, j, λ: k, [`Γ[${prevK}]`]: val },
          outputs: [],
          explanation: `Ο Α εξαντλήθηκε! Αντιγραφή υπολοίπου Γ[${prevK}] ← Β[${prevJ}] (${val}).`,
          arrayState: buildMergeState(`Υπόλοιπο Β: Γ[${prevK}] ← ${val}`, { activeTarget: prevK }),
        });
      }

      steps.push({
        lineIndex: 28,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: '',
        path: ANIM_DUMMY_PATH,
        vars: { i, j, λ: k, Συγκρ: comps },
        outputs: [],
        explanation: `ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο Γ[8] περιέχει τα 8 ταξινομημένα στοιχεία (${c.join(', ')}) με μόλις ${comps} συγκρίσεις (συμπληρωματικά: O(Ν+Μ))!`,
        arrayState: buildMergeState(`Ολοκληρώθηκε η συγχώνευση Γ[8] (${comps} συγκρίσεις)`),
      });

      return steps;
    },
  },
];

export const ARRAY_BUBBLE_SORT_UNIT: UnitContent = {
  id: 'array-bubble-sort',
  shortTitle: 'Ταξινόμηση φυσαλίδας',
  title: 'Ταξινόμηση Φυσαλίδας (Bubble Sort)',
  subtitle:
    'Αύξουσα και φθίνουσα ταξινόμηση με διπλό βρόχο, βελτιωμένη φυσαλίδα με σημαία πρόωρου τερματισμού, παράλληλη αντιμετάθεση πινάκων και ανάλυση συγκρίσεων.',
  syntaxTitle: '1. Πρότυπος Αλγόριθμος Ταξινόμησης Φυσαλίδας (Αύξων)',
  syntaxCode: `ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Ν
  ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1
    ΑΝ Α[j - 1] > Α[j] ΤΟΤΕ
      temp ← Α[j - 1]
      Α[j - 1] ← Α[j]
      Α[j] ← temp
    ΤΕΛΟΣ_ΑΝ
  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Η μέθοδος φυσαλίδας συγκρίνει διαδοχικά ζεύγη γειτονικών στοιχείων και τα αντιμεταθέτει όταν βρίσκονται σε λάθος σειρά. Σε Ν στοιχεία εκτελούνται Ν·(Ν-1)/2 συγκρίσεις (στην απλή μορφή).',
  secondaryTheory: {
    title: '2. Χαρακτηριστικά Ταξινόμησης Φυσαλίδας, Ελέγχου & Συγχώνευσης',
    headers: ['Μέθοδος / Ιδιότητα', 'Κύρια Μορφή / Συνθήκη', 'Πολυπλοκότητα / Σημείωση'],
    rows: [
      { cells: ['Συγκρίσεις (καλύτερη περ.)', 'Ν·(Ν - 1) / 2  [συμπλ.: O(n²)]', 'Βελτιωμένη με flag: Ν - 1  [συμπλ.: O(n)]'], monoColumns: [1, 2] },
      { cells: ['Συγκρίσεις (χειρότερη περ.)', 'Ν·(Ν - 1) / 2  [συμπλ.: O(n²)]', 'Αντίστροφα ταξινομημένος πίνακας'], monoColumns: [1] },
      { cells: ['Μετατροπή σε φθίνουσα', 'Α[j - 1] < Α[j]', 'Αντίστροφη ανισότητα στη σύγκριση'], monoColumns: [1] },
      { cells: ['Έλεγχος ταξινόμησης (flag)', 'ΟΣΟ i < Ν ΚΑΙ flag = ΑΛΗΘΗΣ', 'Πρόωρη διακοπή με flag ← ΨΕΥΔΗΣ'], monoColumns: [1] },
      { cells: ['Συγχώνευση Α[Ν], Β[Μ] → Γ[Ν+Μ]', 'ΟΣΟ i <= Ν ΚΑΙ j <= Μ ...', 'Γραμμικός χρόνος (συμπλ.: O(Ν + Μ)) + υπόλοιπα'], monoColumns: [1] },
    ],
  },
  examples: BUBBLE_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Αντιμετάθεση ΧΩΡΙΣ βοηθητική μεταβλητή temp',
      description: 'Αν γράψουμε Α[j-1] ← Α[j] και μετά Α[j] ← Α[j-1], χάνεται η αρχική τιμή του Α[j-1] και τα δύο στοιχεία γίνονται ίσα!',
      badCode: `Α[j - 1] ← Α[j]\nΑ[j] ← Α[j - 1]`,
      goodCode: `temp ← Α[j - 1]\nΑ[j - 1] ← Α[j]\nΑ[j] ← temp`,
    },
    {
      title: 'Παγίδα 2: Ξεχασμένη αντιμετάθεση παράλληλου πίνακα',
      description: 'Όταν ταξινομούμε έναν πίνακα (π.χ. βαθμοί Β) που σχετίζεται με άλλον (π.χ. ονόματα ΟΝ), ΠΡΕΠΕΙ μέσα στο ίδιο ΑΝ να αντιμεταθέτουμε ΚΑΙ τον ΟΝ!',
      badCode: `ΑΝ Β[j - 1] > Β[j] ΤΟΤΕ\n  temp ← Β[j - 1]\n  Β[j - 1] ← Β[j]\n  Β[j] ← temp\nΤΕΛΟΣ_ΑΝ\n! Χάθηκε η αντιστοιχία με τον ΟΝ!`,
      goodCode: `ΑΝ Β[j - 1] > Β[j] ΤΟΤΕ\n  temp ← Β[j - 1]\n  Β[j - 1] ← Β[j]\n  Β[j] ← temp\n  tempO ← ΟΝ[j - 1]\n  ΟΝ[j - 1] ← ΟΝ[j]\n  ΟΝ[j] ← tempO\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 3: Λάθος όριο j ΑΠΟ 1 ΜΕΧΡΙ Ν (εκτός ορίων Α[0])',
      description: 'Όταν συγκρίνουμε Α[j - 1] με Α[j], ο δείκτης j ΔΕΝ πρέπει ποτέ να πάρει τιμή 1 (γιατί το Α[0] δεν υπάρχει στη ΓΛΩΣΣΑ).',
      badCode: `ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -1\n  ΑΝ Α[j - 1] > Α[j] ΤΟΤΕ\n    ! Όταν j = 1 → σφάλμα Α[0]!\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1  ! όπου i >= 2\n  ΑΝ Α[j - 1] > Α[j] ΤΟΤΕ\n    ! Αντιμετάθεση Α[j - 1] ⇄ Α[j]\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 4: Σύγχυση αύξουσας (>) με φθίνουσα (<)',
      description: 'Για αύξουσα διάταξη αντιμεταθέτουμε όταν το αριστερό είναι μεγαλύτερο (Α[j-1] > Α[j]). Για φθίνουσα όταν Α[j-1] < Α[j].',
      badCode: `! Θέλω φθίνουσα:\nΑΝ Α[j - 1] > Α[j] ΤΟΤΕ\n  ! Αντιμετάθεση\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `! Φθίνουσα σειρά:\nΑΝ Α[j - 1] < Α[j] ΤΟΤΕ\n  ! Αντιμετάθεση\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 5: Ταξινόμηση με 2ο κριτήριο ισοβαθμίας (tie-breaker)',
      description: 'Συχνό θέμα Πανελλαδικών: «Φθίνουσα κατά βαθμό Β και σε ισοβαθμία αύξουσα κατά όνομα ΟΝ». Δεν γράφουμε Β[j-1] <= Β[j], αλλά Β[j-1] < Β[j] Ή (Β[j-1] = Β[j] ΚΑΙ ΟΝ[j-1] > ΟΝ[j])!',
      badCode: `ΑΝ Β[j - 1] <= Β[j] ΤΟΤΕ  ! Χαλάει την ευστάθεια!\n  ! Αντιμετάθεση\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ (Β[j - 1] < Β[j]) Ή (Β[j - 1] = Β[j] ΚΑΙ ΟΝ[j - 1] > ΟΝ[j]) ΤΟΤΕ\n  ! Αντιμετάθεση και στους 2 πίνακες\nΤΕΛΟΣ_ΑΝ`,
    },
  ],
};
