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
  run: (values: Record<string, number>) => { arr: number[]; secArr?: number[] };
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
      const { arr, secArr } = cfg.run(values);
      const n = arr.length;
      const work: TokenItem[] = arr.map((v, idx) => ({ id: idx + 1, value: v }));
      const secWork: TokenItem[] | undefined = secArr
        ? secArr.map((v, idx) => ({ id: 101 + idx, value: v }))
        : undefined;

      const snapshot = (
        statusAt: (slot1Based: number) => ArrayCellStatus
      ): { primary: ArrayVisItem[]; secondary?: ArrayVisItem[] } => ({
        primary: work.map((it, idx) => ({ id: it.id, value: it.value, status: statusAt(idx + 1) })),
        secondary: secWork
          ? secWork.map((it, idx) => ({ id: it.id, value: it.value, status: statusAt(idx + 1) }))
          : undefined,
      });

      let comps = 0;
      let swaps = 0;
      const startLineIdx = Math.max(0, cfg.lines.findIndex((l) => l.trim() === 'ΑΡΧΗ'));
      const cmpLineIdx = Math.max(0, cfg.lines.findIndex((l) => l.trim().startsWith('ΑΝ ')));
      const swapLineIdx =
        cfg.variant === 'early-stop' && cfg.lines[cmpLineIdx]?.includes('αντιμετάθεση')
          ? cmpLineIdx
          : cmpLineIdx + 1;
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
              lineIndex: 7,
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
                lineIndex: 8,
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
    title: 'Κλασική αύξουσα (σχολικό)',
    summary: 'Κλασικός αλγόριθμος σχολικού βιβλίου σε 10 στοιχεία: σε κάθε πέρασμα i το μικρότερο «ανεβαίνει» στη θέση i-1.',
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
      '        temp <- Α[j - 1] ! Α[j-1] <- Α[j], Α[j] <- temp',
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
      '        temp <- Α[j - 1] ! Α[j-1] <- Α[j], Α[j] <- temp',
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
      '        temp <- Α[j - 1] ! Α[j-1] <- Α[j], Α[j] <- temp',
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
      '        temp <- Α[j - 1] ! Α[j-1] <- Α[j], Α[j] <- temp',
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
    summary: 'Αν σε ένα πέρασμα στα 10 στοιχεία δεν γίνει καμία αντιμετάθεση (σημαία = ΨΕΥΔΗΣ), σταματά αμέσως!',
    inputsSpec: [{ name: 'Α10', min: 5, max: 99, step: 5 }],
    presets: [
      { label: 'Α10 = 45 (πάει στη μέση)', values: { Α10: 45 } },
      { label: 'Α10 = 99 (ήδη έτοιμος!)', values: { Α10: 99 } },
      { label: 'Α10 = 5 (πάει στην αρχή)', values: { Α10: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Βελτιωμένη_Φυσαλίδα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[10], i, j, temp',
      '  ΛΟΓΙΚΕΣ: έγινε_αντιμετάθεση',
      'ΑΡΧΗ',
      '  i <- 2',
      '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
      '    έγινε_αντιμετάθεση <- ΨΕΥΔΗΣ',
      '    ΓΙΑ j ΑΠΟ 10 ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[j - 1] > Α[j] ΤΟΤΕ',
      '        αντιμετάθεση & έγινε_αντιμετάθεση <- ΑΛΗΘΗΣ',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    i <- i + 1',
      '  ΜΕΧΡΙΣ_ΟΤΟΥ i > 10 Η ΟΧΙ έγινε_αντιμετάθεση',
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
      '  ΑΚΕΡΑΙΕΣ: Α[10], i, j',
      '  ΛΟΓΙΚΕΣ: έγινε_αντιμετάθεση',
      'ΑΡΧΗ',
      '  ! Έστω Α = [8, 16, 24, 32, 40, 48, 56, 64, 72, 80]',
      '  i <- 2',
      '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
      '    έγινε_αντιμετάθεση <- ΨΕΥΔΗΣ',
      '    ΓΙΑ j ΑΠΟ 10 ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[j-1] > Α[j] ΤΟΤΕ αντιμετάθεση',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    i <- i + 1',
      '  ΜΕΧΡΙΣ_ΟΤΟΥ i > 10 Η ΟΧΙ έγινε_αντιμετάθεση',
      '  ΓΡΑΨΕ Α[1], Α[10]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (v) => {
      const k = Math.max(1, Math.min(3, Math.trunc(v.κ ?? 1)));
      const vals = [8, 16, 24, 32, 40, 48, 56, 64, 72, 80].map((x) => x * k);
      return [
        'ΠΡΟΓΡΑΜΜΑ Καλύτερη_Περίπτωση',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: Α[10], i, j',
        '  ΛΟΓΙΚΕΣ: έγινε_αντιμετάθεση',
        'ΑΡΧΗ',
        `  ! Έστω Α = [${vals.join(', ')}]`,
        '  i <- 2',
        '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
        '    έγινε_αντιμετάθεση <- ΨΕΥΔΗΣ',
        '    ΓΙΑ j ΑΠΟ 10 ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
        '      ΑΝ Α[j-1] > Α[j] ΤΟΤΕ αντιμετάθεση',
        '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '    i <- i + 1',
        '  ΜΕΧΡΙΣ_ΟΤΟΥ i > 10 Η ΟΧΙ έγινε_αντιμετάθεση',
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
      '        temp <- Α[j - 1] ! Α[j-1]<-Α[j], Α[j]<-temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[1], Α[ν]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'textbook-asc',
    run(v) {
      const n = Math.max(6, Math.min(10, Math.trunc(v.ν ?? 10)));
      return { arr: Array.from({ length: n }, (_, i) => (n - i) * 10) };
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
      '        αντιμετάθεση Β[j-1]<->Β[j] & Κ[j-1]<->Κ[j]',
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
    summary: 'Εναλλακτική μορφή: j <- 1 έως 10-i· το ΜΕΓΑΛΥΤΕΡΟ στοιχείο βυθίζεται στο τέλος κάθε περάσματος.',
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
      '        temp <- Α[j] ! Α[j] <- Α[j+1], Α[j+1] <- temp',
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
      '        temp <- Α[j - 1] ! Α[j-1]<-Α[j], Α[j]<-temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ Α[1], Α[10]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'textbook-asc',
    run: (v) => ({ arr: [35, 20, 50, 20, 40, 15, 35, Math.trunc(v.Α8 ?? 20), 50, 10] }),
  }),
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
      temp <- Α[j - 1]
      Α[j - 1] <- Α[j]
      Α[j] <- temp
    ΤΕΛΟΣ_ΑΝ
  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Η μέθοδος φυσαλίδας συγκρίνει διαδοχικά ζεύγη γειτονικών στοιχείων και τα αντιμεταθέτει όταν βρίσκονται σε λάθος σειρά. Σε Ν στοιχεία εκτελούνται Ν·(Ν-1)/2 συγκρίσεις (στην απλή μορφή).',
  secondaryTheory: {
    title: '2. Χαρακτηριστικά Ταξινόμησης Φυσαλίδας (Ν στοιχεία)',
    headers: ['Ιδιότητα', 'Απλή Φυσαλίδα', 'Βελτιωμένη (με σημαία)'],
    rows: [
      { cells: ['Συγκρίσεις (καλύτερη περ.)', 'Ν·(Ν - 1) / 2  [O(n^2)]', 'Ν - 1  [O(n) — 1 πέρασμα]'], monoColumns: [1, 2] },
      { cells: ['Συγκρίσεις (χειρότερη περ.)', 'Ν·(Ν - 1) / 2  [O(n^2)]', 'Ν·(Ν - 1) / 2  [O(n^2)]'], monoColumns: [1, 2] },
      { cells: ['Αντιμεταθέσεις (χειρότερη)', 'Ν·(Ν - 1) / 2', 'Ν·(Ν - 1) / 2'], monoColumns: [1, 2] },
      { cells: ['Μετατροπή σε φθίνουσα', 'Α[j - 1] < Α[j]', 'Α[j - 1] < Α[j]'], monoColumns: [1, 2] },
    ],
  },
  examples: BUBBLE_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Αντιμετάθεση ΧΩΡΙΣ βοηθητική μεταβλητή temp',
      description: 'Αν γράψουμε Α[j-1] <- Α[j] και μετά Α[j] <- Α[j-1], χάνεται η αρχική τιμή του Α[j-1] και τα δύο στοιχεία γίνονται ίσα!',
      badCode: `Α[j - 1] <- Α[j]\nΑ[j] <- Α[j - 1]`,
      goodCode: `temp <- Α[j - 1]\nΑ[j - 1] <- Α[j]\nΑ[j] <- temp`,
    },
    {
      title: 'Παγίδα 2: Ξεχασμένη αντιμετάθεση παράλληλου πίνακα',
      description: 'Όταν ταξινομούμε έναν πίνακα (π.χ. βαθμοί Β) που σχετίζεται με άλλον (π.χ. ονόματα ΟΝ), ΠΡΕΠΕΙ μέσα στο ίδιο ΑΝ να αντιμεταθέτουμε ΚΑΙ τον ΟΝ!',
      badCode: `ΑΝ Β[j - 1] > Β[j] ΤΟΤΕ\n  temp <- Β[j - 1]; Β[j - 1] <- Β[j]; Β[j] <- temp\n! Χάθηκε η αντιστοιχία με τον ΟΝ!`,
      goodCode: `ΑΝ Β[j - 1] > Β[j] ΤΟΤΕ\n  temp <- Β[j - 1]; Β[j - 1] <- Β[j]; Β[j] <- temp\n  tempO <- ΟΝ[j - 1]; ΟΝ[j - 1] <- ΟΝ[j]; ΟΝ[j] <- tempO`,
    },
    {
      title: 'Παγίδα 3: Λάθος όριο j ΑΠΟ 1 ΜΕΧΡΙ Ν (εκτός ορίων Α[0])',
      description: 'Όταν συγκρίνουμε Α[j - 1] με Α[j], ο δείκτης j ΔΕΝ πρέπει ποτέ να πάρει τιμή 1 (γιατί το Α[0] δεν υπάρχει στη ΓΛΩΣΣΑ).',
      badCode: `ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -1\n  ΑΝ Α[j - 1] > Α[j] ...`,
      goodCode: `ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1  ! όπου i >= 2`,
    },
    {
      title: 'Παγίδα 4: Σύγχυση αύξουσας (>) με φθίνουσα (<)',
      description: 'Για αύξουσα διάταξη αντιμεταθέτουμε όταν το αριστερό είναι μεγαλύτερο (Α[j-1] > Α[j]). Για φθίνουσα όταν Α[j-1] < Α[j].',
      badCode: `! Θέλω φθίνουσα:\nΑΝ Α[j - 1] > Α[j] ΤΟΤΕ αντιμετάθεση`,
      goodCode: `! Φθίνουσα σειρά:\nΑΝ Α[j - 1] < Α[j] ΤΟΤΕ αντιμετάθεση`,
    },
    {
      title: 'Παγίδα 5: Ταξινόμηση με 2ο κριτήριο ισοβαθμίας (tie-breaker)',
      description: 'Συχνό θέμα Πανελλαδικών: «Φθίνουσα κατά βαθμό Β και σε ισοβαθμία αύξουσα κατά όνομα ΟΝ». Δεν γράφουμε Β[j-1] <= Β[j], αλλά Β[j-1] < Β[j] Ή (Β[j-1] = Β[j] ΚΑΙ ΟΝ[j-1] > ΟΝ[j])!',
      badCode: `ΑΝ Β[j - 1] <= Β[j] ΤΟΤΕ  ! Χαλάει την ευστάθεια!`,
      goodCode: `ΑΝ (Β[j - 1] < Β[j]) Ή (Β[j - 1] = Β[j] ΚΑΙ ΟΝ[j - 1] > ΟΝ[j]) ΤΟΤΕ\n  ! Αντιμετάθεση και στους 2 πίνακες`,
    },
  ],
};
