import type { ArrayPointer, CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { ANIM_DUMMY_PATH, buildVisItems } from './arrayHelpers';

function makeBinPointers(
  low: number,
  mid: number | null,
  high: number,
  n: number,
  found = false
): ArrayPointer[] {
  const ptrs: ArrayPointer[] = [];
  if (low >= 1 && low <= n) ptrs.push({ label: 'αρχή', index: low, tone: 'sky' });
  if (mid !== null && mid >= 1 && mid <= n) {
    ptrs.push({ label: 'μέσο', index: mid, tone: found ? 'emerald' : 'amber' });
  }
  if (high >= 1 && high <= n) ptrs.push({ label: 'τέλος', index: high, tone: 'rose' });
  return ptrs;
}

function makeStandardBinEx(cfg: {
  id: string;
  title: string;
  summary: string;
  inputsSpec: CodeExample['inputsSpec'];
  presets: CodeExample['presets'];
  lines: string[];
  run: (values: Record<string, number>) => {
    target: number;
    arr: number[];
    desc?: boolean;
    secName?: string;
    secArr?: number[];
    outMode?: 'pos' | 'parallel' | 'comps';
  };
}): CodeExample {
  return {
    id: cfg.id,
    title: cfg.title,
    summary: cfg.summary,
    inputsSpec: cfg.inputsSpec,
    presets: cfg.presets,
    lines: cfg.lines,
    labels: { kind: 'array-animation', input: 'ΔΙΑΒΑΣΕ κλειδί', out: 'Έξοδος' },
    buildSteps(values) {
      const { target, arr, desc = false, secName, secArr, outMode = 'pos' } = cfg.run(values);
      const n = arr.length;
      let low = 1;
      let high = n;
      let found = false;
      let mid = 0;
      let comps = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, αρχή: 1, τέλος: n, μέσο: '?', βρέθηκε: 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: `Αρχικό διάστημα [1..${n}]. Όλα τα στοιχεία είναι ενεργά για αναζήτηση του ${target}.`,
          arrayState: {
            arrayName: secName ? 'Κ' : 'Α',
            mode: 'bin-search',
            target,
            items: buildVisItems(arr),
            secondaryArrayName: secName,
            secondaryItems: secArr ? buildVisItems(secArr, undefined, 101) : undefined,
            pointers: makeBinPointers(low, null, high, n),
            statusText: `Διάστημα αναζήτησης: [1 .. ${n}]`,
            stats: [{ label: 'Συγκρίσεις', value: 0 }],
          },
        },
      ];

      while (low <= high && !found) {
        mid = Math.floor((low + high) / 2);
        comps += 1;
        const midVal = arr[mid - 1];

        steps.push({
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-body',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, αρχή: low, τέλος: high, μέσο: mid, 'Α[μέσο]': midVal },
          outputs: [],
          explanation: `μέσο ← (${low} + ${high}) DIV 2 = ${mid}. Εξετάζουμε το μεσαίο στοιχείο ${midVal}.`,
          arrayState: {
            arrayName: secName ? 'Κ' : 'Α',
            mode: 'bin-search',
            target,
            items: buildVisItems(arr, (idx) =>
              idx < low || idx > high ? 'discarded' : idx === mid ? 'compare' : 'default'
            ),
            secondaryArrayName: secName,
            secondaryItems: secArr
              ? buildVisItems(
                  secArr,
                  (idx) => (idx < low || idx > high ? 'discarded' : idx === mid ? 'compare' : 'default'),
                  101
                )
              : undefined,
            pointers: makeBinPointers(low, mid, high, n),
            statusText: `Υπολογισμός μέσο = (${low}+${high}) DIV 2 = ${mid} → τιμή ${midVal}`,
            stats: [{ label: 'Συγκρίσεις', value: comps }],
          },
        });

        if (midVal === target) {
          found = true;
          steps.push({
            lineIndex: 12,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { κλειδί: target, μέσο: mid, βρέθηκε: 'ΑΛΗΘΗΣ', Συγκρίσεις: comps },
            outputs: [],
            explanation: `${midVal} = ${target} → ΑΛΗΘΗΣ! Το στοιχείο βρέθηκε στη θέση ${mid}.`,
            arrayState: {
              arrayName: secName ? 'Κ' : 'Α',
              mode: 'bin-search',
              target,
              items: buildVisItems(arr, (idx) => (idx === mid ? 'found' : 'discarded')),
              secondaryArrayName: secName,
              secondaryItems: secArr
                ? buildVisItems(secArr, (idx) => (idx === mid ? 'found' : 'discarded'), 101)
                : undefined,
              pointers: [{ label: 'μέσο', index: mid, tone: 'emerald' }],
              statusText: `Επιτυχία! Βρέθηκε στη θέση ${mid} σε ${comps} σύγκριση/εις`,
              stats: [{ label: 'Συγκρίσεις', value: comps }],
            },
          });
        } else {
          const goRight = desc ? midVal > target : midVal < target;
          const prevLow = low;
          const prevHigh = high;
          if (goRight) {
            low = mid + 1;
          } else {
            high = mid - 1;
          }
          steps.push({
            lineIndex: goRight ? 14 : 16,
            stateKind: 'false',
            activeNodeId: 'node-step',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { κλειδί: target, αρχή: low, τέλος: high, μέσο: mid, Συγκρίσεις: comps },
            outputs: [],
            explanation: goRight
              ? `${midVal} ${desc ? '>' : '<'} ${target}: Απορρίπτεται το αριστερό μισό [${prevLow}..${mid}]. Νέο διάστημα [${low}..${high}].`
              : `${midVal} ${desc ? '<' : '>'} ${target}: Απορρίπτεται το δεξί μισό [${mid}..${prevHigh}]. Νέο διάστημα [${low}..${high}].`,
            arrayState: {
              arrayName: secName ? 'Κ' : 'Α',
              mode: 'bin-search',
              target,
              items: buildVisItems(arr, (idx) => (idx < low || idx > high ? 'discarded' : 'active')),
              secondaryArrayName: secName,
              secondaryItems: secArr
                ? buildVisItems(secArr, (idx) => (idx < low || idx > high ? 'discarded' : 'active'), 101)
                : undefined,
              pointers: low <= high ? makeBinPointers(low, null, high, n) : [],
              statusText:
                low <= high
                  ? `Απόρριψη μισού πίνακα → Νέο διάστημα [${low} .. ${high}]`
                  : `Διασταύρωση δεικτών (αρχή=${low} > τέλος=${high})`,
              stats: [{ label: 'Συγκρίσεις', value: comps }],
            },
          });
        }
      }

      const outText = found
        ? outMode === 'parallel' && secArr
          ? String(secArr[mid - 1])
          : String(mid)
        : outMode === 'parallel'
          ? 'Άγνωστος'
          : 'Όχι';

      steps.push({
        lineIndex: found ? cfg.lines.length - 5 : cfg.lines.length - 3,
        stateKind: found ? 'true' : 'false',
        activeNodeId: 'node-out',
        condLabel: '',
        path: ANIM_DUMMY_PATH,
        vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', αρχή: low, τέλος: high, Αποτέλεσμα: outText },
        outputs: [outText],
        explanation: found
          ? `Ολοκλήρωση: ${outText}.`
          : `Η συνθήκη αρχή <= τέλος (${low} <= ${high}) έγινε ΨΕΥΔΗΣ → Δεν βρέθηκε.`,
        arrayState: {
          arrayName: secName ? 'Κ' : 'Α',
          mode: 'bin-search',
          target,
          items: buildVisItems(arr, (idx) => (found && idx === mid ? 'found' : 'discarded')),
          secondaryArrayName: secName,
          secondaryItems: secArr
            ? buildVisItems(secArr, (idx) => (found && idx === mid ? 'found' : 'discarded'), 101)
            : undefined,
          pointers: found ? [{ label: 'θέση', index: mid, tone: 'emerald' }] : [],
          statusText: found ? `Βρέθηκε: ${outText}` : `Αποτυχία μετά από ${comps} συγκρίσεις`,
          stats: [{ label: 'Συγκρίσεις', value: comps }],
        },
      });
      return steps;
    },
  };
}

const STANDARD_LINES_ASC = [
  'ΠΡΟΓΡΑΜΜΑ Δυαδική_Αναζήτηση',
  'ΜΕΤΑΒΛΗΤΕΣ',
  '  ΑΚΕΡΑΙΕΣ: Α[15], κλειδί, αρχή, τέλος, μέσο',
  '  ΛΟΓΙΚΕΣ: βρέθηκε',
  'ΑΡΧΗ',
  '  ΔΙΑΒΑΣΕ κλειδί',
  '  αρχή ← 1',
  '  τέλος ← 15',
  '  βρέθηκε ← ΨΕΥΔΗΣ',
  '  ΟΣΟ αρχή <= τέλος ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ',
  '    μέσο ← (αρχή + τέλος) DIV 2',
  '    ΑΝ Α[μέσο] = κλειδί ΤΟΤΕ',
  '      βρέθηκε ← ΑΛΗΘΗΣ',
  '    ΑΛΛΙΩΣ_ΑΝ Α[μέσο] < κλειδί ΤΟΤΕ',
  '      αρχή ← μέσο + 1',
  '    ΑΛΛΙΩΣ',
  '      τέλος ← μέσο - 1',
  '    ΤΕΛΟΣ_ΑΝ',
  '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
  '  ΑΝ βρέθηκε ΤΟΤΕ',
  '    ΓΡΑΨΕ μέσο',
  '  ΑΛΛΙΩΣ',
  '    ΓΡΑΨΕ \'Όχι\'',
  '  ΤΕΛΟΣ_ΑΝ',
  'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
];

const BIN_EXAMPLES: CodeExample[] = [
  makeStandardBinEx({
    id: 'bin-asc-7',
    title: 'Κλασική δυαδική (15 στοιχεία)',
    summary: 'Εύρεση στοιχείου σε 15 ταξινομημένα στοιχεία υποδιπλασιάζοντας το διάστημα [αρχή..τέλος].',
    inputsSpec: [{ name: 'κλειδί', min: 5, max: 75, step: 1 }],
    presets: [
      { label: 'κλειδί = 55 (δεξιά)', values: { κλειδί: 55 } },
      { label: 'κλειδί = 20 (αριστερά)', values: { κλειδί: 20 } },
      { label: 'κλειδί = 75 (τέλος)', values: { κλειδί: 75 } },
    ],
    lines: STANDARD_LINES_ASC,
    run: (v) => ({
      target: Math.trunc(v.κλειδί ?? 55),
      arr: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75],
    }),
  }),
  makeStandardBinEx({
    id: 'bin-not-found',
    title: 'Αποτυχία (αρχή > τέλος)',
    summary: 'Όταν το στοιχείο λείπει σε 15 στοιχεία, οι δείκτες διασταυρώνονται σε το πολύ 4 βήματα.',
    inputsSpec: [{ name: 'κλειδί', min: 2, max: 80, step: 1 }],
    presets: [
      { label: 'κλειδί = 33 (λείπει)', values: { κλειδί: 33 } },
      { label: 'κλειδί = 2 (κάτω άκρο)', values: { κλειδί: 2 } },
      { label: 'κλειδί = 80 (άνω άκρο)', values: { κλειδί: 80 } },
    ],
    lines: STANDARD_LINES_ASC,
    run: (v) => ({
      target: Math.trunc(v.κλειδί ?? 33),
      arr: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75],
    }),
  }),
  makeStandardBinEx({
    id: 'bin-best-case',
    title: 'Καλύτερη περίπτωση (1 βήμα)',
    summary: 'Όταν το κλειδί συμπίπτει με το 1ο μέσο (Α[8] = 40), αρκεί μία μόνο σύγκριση!',
    inputsSpec: [{ name: 'κλειδί', min: 5, max: 75, step: 5 }],
    presets: [
      { label: 'κλειδί = 40 (1η δοκιμή!)', values: { κλειδί: 40 } },
      { label: 'κλειδί = 20 (2 δοκιμές)', values: { κλειδί: 20 } },
      { label: 'κλειδί = 60 (2 δοκιμές)', values: { κλειδί: 60 } },
    ],
    lines: STANDARD_LINES_ASC,
    run: (v) => ({
      target: Math.trunc(v.κλειδί ?? 40),
      arr: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75],
      outMode: 'comps',
    }),
  }),
  makeStandardBinEx({
    id: 'bin-descending',
    title: 'Φθίνων πίνακας (αντίστροφα)',
    summary: 'Συχνό Πανελλαδικό θέμα: σε ΦΘΙΝΟΥΣΑ ταξινόμηση, αν Α[μέσο] > κλειδί τότε αρχή ← μέσο + 1!',
    inputsSpec: [{ name: 'κλειδί', min: 10, max: 95, step: 5 }],
    presets: [
      { label: 'κλειδί = 75', values: { κλειδί: 75 } },
      { label: 'κλειδί = 20', values: { κλειδί: 20 } },
      { label: 'κλειδί = 55 (λείπει)', values: { κλειδί: 55 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Δυαδική_Φθίνων_Πίνακας',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[15], κλειδί, αρχή, τέλος, μέσο',
      '  ΛΟΓΙΚΕΣ: βρέθηκε',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ κλειδί',
      '  αρχή ← 1',
      '  τέλος ← 15  ! Πίνακας ΦΘΙΝΩΝ',
      '  βρέθηκε ← ΨΕΥΔΗΣ',
      '  ΟΣΟ αρχή <= τέλος ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ',
      '    μέσο ← (αρχή + τέλος) DIV 2',
      '    ΑΝ Α[μέσο] = κλειδί ΤΟΤΕ',
      '      βρέθηκε ← ΑΛΗΘΗΣ',
      '    ΑΛΛΙΩΣ_ΑΝ Α[μέσο] > κλειδί ΤΟΤΕ',
      '      αρχή ← μέσο + 1',
      '    ΑΛΛΙΩΣ',
      '      τέλος ← μέσο - 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ μέσο',
      '  ΑΛΛΙΩΣ',
      '    ΓΡΑΨΕ \'Όχι\'',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    run: (v) => ({
      target: Math.trunc(v.κλειδί ?? 75),
      arr: [95, 90, 85, 75, 70, 65, 60, 50, 45, 40, 35, 25, 20, 15, 10],
      desc: true,
    }),
  }),
  makeStandardBinEx({
    id: 'bin-even-len',
    title: 'Άρτιο μέγεθος (14 στοιχεία)',
    summary: 'Επίδραση ακέραιας διαίρεσης DIV 2 όταν το πλήθος στοιχείων είναι άρτιο: (1+14) DIV 2 = 7.',
    inputsSpec: [{ name: 'κλειδί', min: 10, max: 75, step: 5 }],
    presets: [
      { label: 'κλειδί = 55', values: { κλειδί: 55 } },
      { label: 'κλειδί = 15', values: { κλειδί: 15 } },
      { label: 'κλειδί = 40', values: { κλειδί: 40 } },
    ],
    lines: STANDARD_LINES_ASC.map((l) => l.replace('Α[15]', 'Α[14]').replace('τέλος ← 15', 'τέλος ← 14')),
    run: (v) => ({
      target: Math.trunc(v.κλειδί ?? 55),
      arr: [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75],
    }),
  }),
  makeStandardBinEx({
    id: 'bin-parallel-code',
    title: 'Παράλληλοι πίνακες (Κ → Τ)',
    summary: 'Δυαδική αναζήτηση στον ταξινομημένο κωδικό Κ[μέσο] (12 στοιχεία) για εύρεση τιμής Τ[μέσο].',
    inputsSpec: [{ name: 'κωδ', min: 101, max: 135, step: 1 }],
    presets: [
      { label: 'κωδ = 108', values: { κωδ: 108 } },
      { label: 'κωδ = 124', values: { κωδ: 124 } },
      { label: 'κωδ = 106 (δεν υπάρχει)', values: { κωδ: 106 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Δυαδική_Παράλληλοι',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Κ[12], Τ[12], κωδ, αρχή, τέλος, μέσο',
      '  ΛΟΓΙΚΕΣ: βρέθηκε',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ κωδ',
      '  αρχή ← 1',
      '  τέλος ← 12  ! Κ ταξινομημένος',
      '  βρέθηκε ← ΨΕΥΔΗΣ',
      '  ΟΣΟ αρχή <= τέλος ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ',
      '    μέσο ← (αρχή + τέλος) DIV 2',
      '    ΑΝ Κ[μέσο] = κωδ ΤΟΤΕ',
      '      βρέθηκε ← ΑΛΗΘΗΣ',
      '    ΑΛΛΙΩΣ_ΑΝ Κ[μέσο] < κωδ ΤΟΤΕ',
      '      αρχή ← μέσο + 1',
      '    ΑΛΛΙΩΣ',
      '      τέλος ← μέσο - 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ Τ[μέσο]',
      '  ΑΛΛΙΩΣ',
      '    ΓΡΑΨΕ \'Άγνωστος\'',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    run: (v) => ({
      target: Math.trunc(v.κωδ ?? 108),
      arr: [101, 103, 105, 108, 110, 112, 115, 118, 120, 124, 128, 130],
      secName: 'Τ',
      secArr: [15, 22, 9, 40, 18, 30, 25, 12, 45, 28, 36, 50],
      outMode: 'parallel',
    }),
  }),
  makeStandardBinEx({
    id: 'bin-comps-benchmark',
    title: 'Καταμέτρηση συγκρίσεων (DIV 2)',
    summary: 'Πόσες λίγες συγκρίσεις χρειάζεται η δυαδική (το πολύ 4 για 15 στοιχεία) έναντι 15 της σειριακής.',
    inputsSpec: [{ name: 'κλειδί', min: 1, max: 99, step: 1 }],
    presets: [
      { label: 'κλειδί = 88 (3 συγκρ.)', values: { κλειδί: 88 } },
      { label: 'κλειδί = 11 (4 συγκρ.)', values: { κλειδί: 11 } },
      { label: 'κλειδί = 29 (2 συγκρ.)', values: { κλειδί: 29 } },
    ],
    lines: STANDARD_LINES_ASC,
    run: (v) => ({
      target: Math.trunc(v.κλειδί ?? 88),
      arr: [11, 17, 22, 29, 33, 38, 44, 49, 55, 61, 68, 77, 83, 88, 94],
      outMode: 'comps',
    }),
  }),
  {
    id: 'bin-first-duplicate',
    title: 'Πρώτη εμφάνιση σε διπλότυπα',
    summary: 'Όταν υπάρχουν επαναλήψεις τιμών (π.χ. τέσσερα 30), αποθήκευση θεσ←μέσο και συνέχιση αριστερά!',
    inputsSpec: [{ name: 'κλειδί', min: 10, max: 65, step: 5 }],
    presets: [
      { label: 'κλειδί = 30 (4 θέσεις → 1η!)', values: { κλειδί: 30 } },
      { label: 'κλειδί = 15', values: { κλειδί: 15 } },
      { label: 'κλειδί = 50', values: { κλειδί: 50 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Πρώτη_Θέση_Δυαδικής',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[15], κλειδί, αρχή, τέλος, μέσο, θεσ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ κλειδί',
      '  αρχή ← 1',
      '  τέλος ← 15',
      '  θεσ ← 0',
      '  ΟΣΟ αρχή <= τέλος ΕΠΑΝΑΛΑΒΕ',
      '    μέσο ← (αρχή + τέλος) DIV 2',
      '    ΑΝ Α[μέσο] = κλειδί ΤΟΤΕ',
      '      θεσ ← μέσο',
      '      τέλος ← μέσο - 1  ! ψάχνουμε πιο αριστερά',
      '    ΑΛΛΙΩΣ_ΑΝ Α[μέσο] < κλειδί ΤΟΤΕ',
      '      αρχή ← μέσο + 1',
      '    ΑΛΛΙΩΣ',
      '      τέλος ← μέσο - 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ θεσ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'ΔΙΑΒΑΣΕ κλειδί', out: 'Έξοδος' },
    buildSteps(values) {
      const target = Math.trunc(values.κλειδί ?? 30);
      const arr = [10, 15, 20, 25, 30, 30, 30, 30, 35, 40, 45, 50, 55, 60, 65];
      let low = 1;
      let high = arr.length;
      let ans = 0;
      const steps: SimStep[] = [
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, αρχή: 1, τέλος: arr.length, θεσ: 0 },
          outputs: [],
          explanation: `Παραλλαγή για την ΠΡΩΤΗ εμφάνιση του ${target} (θεσ ← 0).`,
          arrayState: {
            arrayName: 'Α',
            mode: 'bin-search',
            target,
            items: buildVisItems(arr),
            pointers: makeBinPointers(low, null, high, arr.length),
            statusText: `Εύρεση πρώτης εμφάνισης του ${target}`,
          },
        },
      ];

      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const val = arr[mid - 1];
        steps.push({
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-body',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, αρχή: low, τέλος: high, μέσο: mid, θεσ: ans },
          outputs: [],
          explanation: `μέσο ← (${low} + ${high}) DIV 2 = ${mid} (Α[${mid}] = ${val}).`,
          arrayState: {
            arrayName: 'Α',
            mode: 'bin-search',
            target,
            items: buildVisItems(arr, (idx) => (idx === mid ? 'compare' : idx === ans ? 'found' : idx < low || idx > high ? 'discarded' : 'default')),
            pointers: makeBinPointers(low, mid, high, arr.length),
            statusText: `Έλεγχος μέσου Α[${mid}] = ${val}`,
          },
        });

        if (val === target) {
          ans = mid;
          high = mid - 1;
          steps.push({
            lineIndex: 12,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { αρχή: low, τέλος: high, θεσ: ans },
            outputs: [],
            explanation: `Βρέθηκε στη θέση ${mid}! Αποθηκεύουμε θεσ ← ${mid} και συνεχίζουμε αριστερά (τέλος ← ${high}).`,
            arrayState: {
              arrayName: 'Α',
              mode: 'bin-search',
              target,
              items: buildVisItems(arr, (idx) => (idx === ans ? 'found' : idx < low || idx > high ? 'discarded' : 'active')),
              pointers: low <= high ? makeBinPointers(low, null, high, arr.length) : [{ label: 'θεσ', index: ans, tone: 'emerald' }],
              statusText: `Αποθήκευση θεσ=${ans} & αναζήτηση αριστερότερα [${low}..${high}]`,
            },
          });
        } else if (val < target) {
          low = mid + 1;
          steps.push({
            lineIndex: 14,
            stateKind: 'false',
            activeNodeId: 'node-step',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { αρχή: low, τέλος: high, θεσ: ans },
            outputs: [],
            explanation: `${val} < ${target} → αρχή ← ${low}.`,
            arrayState: {
              arrayName: 'Α',
              mode: 'bin-search',
              target,
              items: buildVisItems(arr, (idx) => (idx === ans ? 'found' : idx < low || idx > high ? 'discarded' : 'active')),
              pointers: low <= high ? makeBinPointers(low, null, high, arr.length) : [],
              statusText: `Μετακίνηση αρχή = ${low}`,
            },
          });
        } else {
          high = mid - 1;
          steps.push({
            lineIndex: 16,
            stateKind: 'false',
            activeNodeId: 'node-step',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { αρχή: low, τέλος: high, θεσ: ans },
            outputs: [],
            explanation: `${val} > ${target} → τέλος ← ${high}.`,
            arrayState: {
              arrayName: 'Α',
              mode: 'bin-search',
              target,
              items: buildVisItems(arr, (idx) => (idx === ans ? 'found' : idx < low || idx > high ? 'discarded' : 'active')),
              pointers: low <= high ? makeBinPointers(low, null, high, arr.length) : [],
              statusText: `Μετακίνηση τέλος = ${high}`,
            },
          });
        }
      }

      steps.push({
        lineIndex: 19,
        stateKind: ans > 0 ? 'true' : 'false',
        activeNodeId: 'node-out',
        condLabel: '',
        path: ANIM_DUMMY_PATH,
        vars: { θεσ: ans },
        outputs: [String(ans)],
        explanation: `ΓΡΑΨΕ θεσ: Πρώτη θέση = ${ans}.`,
        arrayState: {
          arrayName: 'Α',
          mode: 'bin-search',
          target,
          items: buildVisItems(arr, (idx) => (idx === ans ? 'found' : 'discarded')),
          pointers: ans > 0 ? [{ label: '1η θέση', index: ans, tone: 'emerald' }] : [],
          statusText: ans > 0 ? `Πρώτη εμφάνιση στη θέση ${ans}` : 'Δεν βρέθηκε (θεσ = 0)',
        },
      });
      return steps;
    },
  },
];

export const ARRAY_BIN_SEARCH_UNIT: UnitContent = {
  id: 'array-bin-search',
  shortTitle: 'Δυαδική αναζήτηση',
  title: 'Δυαδική Αναζήτηση σε Ταξινομημένο Πίνακα',
  subtitle:
    'Υποδιπλασιασμός του διαστήματος αναζήτησης με δείκτες αρχή, τέλος, μέσο, εφαρμογή σε φθίνοντα ή παράλληλο πίνακα και μέγιστο πλήθος συγκρίσεων.',
  syntaxTitle: '1. Πρότυπος Αλγόριθμος Δυαδικής Αναζήτησης (Αύξων Πίνακας)',
  syntaxCode: `αρχή ← 1
τέλος ← Ν
βρέθηκε ← ΨΕΥΔΗΣ
ΟΣΟ αρχή <= τέλος ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ
  μέσο ← (αρχή + τέλος) DIV 2
  ΑΝ Α[μέσο] = κλειδί ΤΟΤΕ
    βρέθηκε ← ΑΛΗΘΗΣ
  ΑΛΛΙΩΣ_ΑΝ Α[μέσο] < κλειδί ΤΟΤΕ
    αρχή ← μέσο + 1
  ΑΛΛΙΩΣ
    τέλος ← μέσο - 1
  ΤΕΛΟΣ_ΑΝ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'ΑΠΑΡΑΙΤΗΤΗ ΠΡΟΫΠΟΘΕΣΗ: Ο πίνακας πρέπει να είναι ΤΑΞΙΝΟΜΗΜΕΝΟΣ! Σε κάθε επανάληψη απορρίπτεται το μισό διάστημα, πετυχαίνοντας λογαριθμική απόδοση.',
  secondaryTheory: {
    title: '2. Σύγκριση Δυαδικής vs Σειριακής Αναζήτησης',
    headers: ['Κριτήριο', 'Σειριακή Αναζήτηση', 'Δυαδική Αναζήτηση'],
    rows: [
      { cells: ['Προϋπόθεση', 'Καμία (και αταξινόμητοι)', 'ΜΟΝΟ ταξινομημένος πίνακας'], monoColumns: [] },
      { cells: ['Υπολογισμός δείκτη', 'i ← i + 1', 'μέσο ← (αρχή + τέλος) DIV 2'], monoColumns: [1, 2] },
      { cells: ['Συνθήκη τερματισμού', 'i <= Ν ΚΑΙ ΟΧΙ βρέθηκε', 'αρχή <= τέλος ΚΑΙ ΟΧΙ βρέθηκε'], monoColumns: [1, 2] },
      { cells: ['Πλήθος συγκρίσεων (Ν=1000)', 'Έως 1000 (συμπλ.: O(n))', 'Το πολύ ⌈log2(Ν+1)⌉ = 10 (συμπλ.: O(log n))'], monoColumns: [1, 2] },
    ],
  },
  examples: BIN_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Εφαρμογή δυαδικής σε αταξινόμητο πίνακα',
      description: 'Αν ο πίνακας δεν είναι ταξινομημένος (αύξων ή φθίνων), η δυαδική αναζήτηση αποτυγχάνει να βρει υπαρκτά στοιχεία!',
      badCode: `! Αταξινόμητος Α = [10, 50, 20, 40], κλειδί = 20:\nμέσο ← (1 + 4) DIV 2  ! Α[2] = 50 > 20 → πάει αριστερά\nτέλος ← μέσο - 1      ! Ελέγχει μόνο Α[1]=10 και χάνει το 20!`,
      goodCode: `! Ταξινόμηση πρώτα: Α = [10, 20, 40, 50]\nΚΑΛΕΣΕ Ταξινόμηση_Φυσαλίδας(Α, Ν)\nαρχή ← 1\nτέλος ← Ν`,
    },
    {
      title: 'Παγίδα 2: Χρήση / αντί DIV στον υπολογισμό του μέσου',
      description: 'Στη ΓΛΩΣΣΑ ο τελεστής «/» δίνει δεκαδικό αποτέλεσμα, ενώ ο δείκτης πίνακα πρέπει να είναι ΥΠΟΧΡΕΩΤΙΚΑ ακέραιος. Γράφουμε DIV 2!',
      badCode: `μέσο ← (αρχή + τέλος) / 2`,
      goodCode: `μέσο ← (αρχή + τέλος) DIV 2`,
    },
    {
      title: 'Παγίδα 3: αρχή ← μέσο ή τέλος ← μέσο (χωρίς +1 / -1)',
      description: 'Αν δεν προσθέσουμε/αφαιρέσουμε 1, όταν μείνουν 2 στοιχεία (π.χ. αρχή=5, τέλος=6, μέσο=5) ή 1 στοιχείο (αρχή=6, τέλος=6, μέσο=6) ο βρόχος γίνεται ΑΤΕΡΜΩΝ σε αποτυχημένη αναζήτηση!',
      badCode: `αρχή ← μέσο\nτέλος ← μέσο`,
      goodCode: `αρχή ← μέσο + 1\nτέλος ← μέσο - 1`,
    },
    {
      title: 'Παγίδα 4: Λάθος κατεύθυνση σε φθίνοντα πίνακα',
      description: 'Σε φθίνοντα πίνακα τα μεγαλύτερα βρίσκονται αριστερά και τα μικρότερα δεξιά. Άρα αν Α[μέσο] > κλειδί ψάχνουμε δεξιά (αρχή ← μέσο + 1)!',
      badCode: `! Φθίνων πίνακας:\nΑΝ Α[μέσο] < κλειδί ΤΟΤΕ\n  αρχή ← μέσο + 1\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `! Φθίνων πίνακας:\nΑΝ Α[μέσο] > κλειδί ΤΟΤΕ\n  αρχή ← μέσο + 1\nΑΛΛΙΩΣ\n  τέλος ← μέσο - 1\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 5: Πίνακας με διπλότυπα στοιχεία (1η vs τυχαία εμφάνιση)',
      description: 'Η κλασική δυαδική σταματά στην πρώτη σύμπτωση Α[μέσο] = κλειδί (όχι απαραίτητα στη μικρότερη θέση). Για την 1η θέση, αποθηκεύουμε θεσ ← μέσο και συνεχίζουμε αριστερά (τέλος ← μέσο - 1).',
      badCode: `ΑΝ Α[μέσο] = κλειδί ΤΟΤΕ\n  βρέθηκε ← ΑΛΗΘΗΣ  ! Σταματά σε τυχαία εμφάνιση του 20\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ Α[μέσο] = κλειδί ΤΟΤΕ\n  θεσ ← μέσο\n  τέλος ← μέσο - 1  ! Συνεχίζει πιο αριστερά για 1η θέση\nΤΕΛΟΣ_ΑΝ`,
    },
  ],
};
