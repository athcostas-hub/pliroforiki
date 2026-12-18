import type { CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { ANIM_DUMMY_PATH, buildVisItems } from './arrayHelpers';

const SEQ_EXAMPLES: CodeExample[] = [
  {
    id: 'seq-first-match',
    title: 'Κλασική εύρεση 1ης θέσης',
    summary: 'Σειριακή αναζήτηση σε αταξινόμητο πίνακα 12 στοιχείων με ΟΣΟ και διακοπή μόλις βρεθεί το κλειδί.',
    inputsSpec: [{ name: 'κλειδί', min: 10, max: 60, step: 1 }],
    presets: [
      { label: 'κλειδί = 40 (θέση 8)', values: { κλειδί: 40 } },
      { label: 'κλειδί = 25 (στην αρχή)', values: { κλειδί: 25 } },
      { label: 'κλειδί = 50 (δεν υπάρχει)', values: { κλειδί: 50 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Σειριακή_Αναζήτηση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[12], κλειδί, i, θεσ',
      '  ΛΟΓΙΚΕΣ: βρέθηκε',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ κλειδί',
      '  βρέθηκε ← ΨΕΥΔΗΣ',
      '  i ← 1',
      '  ΟΣΟ i <= 12 ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ Α[i] = κλειδί ΤΟΤΕ',
      '      βρέθηκε ← ΑΛΗΘΗΣ',
      '      θεσ ← i',
      '    ΑΛΛΙΩΣ',
      '      i ← i + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ θεσ',
      '  ΑΛΛΙΩΣ',
      '    ΓΡΑΨΕ \'Όχι\'',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'ΔΙΑΒΑΣΕ κλειδί', out: 'Έξοδος' },
    buildSteps(values) {
      const target = Math.trunc(values.κλειδί ?? 40);
      const arr = [25, 10, 45, 18, 32, 55, 12, 40, 28, 60, 15, 30];
      let i = 1;
      let found = false;
      let pos: number | string = '?';
      let comps = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, βρέθηκε: 'ΨΕΥΔΗΣ', i: 1, θεσ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ κλειδί = ${target}. Αρχικοποιούμε βρέθηκε ← ΨΕΥΔΗΣ, i ← 1.`,
          arrayState: {
            arrayName: 'Α',
            mode: 'seq-search',
            target,
            items: buildVisItems(arr, (idx) => (idx === 1 ? 'active' : 'default')),
            pointers: [{ label: 'i', index: 1, tone: 'sky' }],
            statusText: `Εκκίνηση αναζήτησης για το ${target} από Α[1]`,
            stats: [{ label: 'Συγκρίσεις', value: 0 }],
          },
        },
      ];

      while (i <= arr.length && !found) {
        comps += 1;
        const val = arr[i - 1];
        const eq = val === target;
        steps.push({
          lineIndex: 9,
          stateKind: eq ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, βρέθηκε: 'ΨΕΥΔΗΣ', i: i, 'Α[i]': val },
          outputs: [],
          explanation: eq
            ? `Σύγκριση Α[${i}] (${val}) = ${target} → ΑΛΗΘΗΣ! Το στοιχείο βρέθηκε.`
            : `Σύγκριση Α[${i}] (${val}) = ${target} → ΨΕΥΔΗΣ. Απορρίπτεται η θέση ${i}.`,
          arrayState: {
            arrayName: 'Α',
            mode: 'seq-search',
            target,
            items: buildVisItems(arr, (idx) =>
              idx === i ? (eq ? 'found' : 'compare') : idx < i ? 'discarded' : 'default'
            ),
            pointers: [{ label: 'i', index: i, tone: eq ? 'emerald' : 'amber' }],
            statusText: eq
              ? `Επιτυχία! Το Α[${i}] = ${val} ισούται με ${target}`
              : `Έλεγχος Α[${i}] = ${val} ≠ ${target}`,
            stats: [{ label: 'Συγκρίσεις', value: comps }],
          },
        });

        if (eq) {
          found = true;
          pos = i;
          steps.push({
            lineIndex: 11,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { κλειδί: target, βρέθηκε: 'ΑΛΗΘΗΣ', i: i, θεσ: pos },
            outputs: [],
            explanation: `βρέθηκε ← ΑΛΗΘΗΣ, θεσ ← ${pos}. Η ΟΣΟ διακόπτεται αμέσως!`,
            arrayState: {
              arrayName: 'Α',
              mode: 'seq-search',
              target,
              items: buildVisItems(arr, (idx) => (idx === i ? 'found' : idx < i ? 'discarded' : 'default')),
              pointers: [{ label: 'θεσ', index: i, tone: 'emerald' }],
              statusText: `Διακοπή βρόχου — Βρέθηκε στη θέση θεσ = ${pos}`,
              stats: [{ label: 'Συγκρίσεις', value: comps }],
            },
          });
        } else {
          i += 1;
          steps.push({
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-step',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { κλειδί: target, βρέθηκε: 'ΨΕΥΔΗΣ', i: i, θεσ: '?' },
            outputs: [],
            explanation: `i ← ${i}: Προχωράμε στο επόμενο στοιχείο.`,
            arrayState: {
              arrayName: 'Α',
              mode: 'seq-search',
              target,
              items: buildVisItems(arr, (idx) => (idx === i ? 'active' : idx < i ? 'discarded' : 'default')),
              pointers: i <= arr.length ? [{ label: 'i', index: i, tone: 'sky' }] : [],
              statusText: i <= arr.length ? `Μετακίνηση δείκτη στη θέση i = ${i}` : 'Τέλος πίνακα (i = 13 > 12)',
              stats: [{ label: 'Συγκρίσεις', value: comps }],
            },
          });
        }
      }

      const finalOut = found ? String(pos) : 'Όχι';
      steps.push({
        lineIndex: found ? 17 : 19,
        stateKind: found ? 'true' : 'false',
        activeNodeId: 'node-out',
        condLabel: '',
        path: ANIM_DUMMY_PATH,
        vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', θεσ: pos },
        outputs: [finalOut],
        explanation: found
          ? `ΓΡΑΨΕ θεσ: Εμφανίζεται η θέση ${pos} μετά από ${comps} συγκρίσεις.`
          : `Τερματισμός με βρέθηκε = ΨΕΥΔΗΣ (έγιναν όλες οι ${comps} συγκρίσεις).`,
        arrayState: {
          arrayName: 'Α',
          mode: 'seq-search',
          target,
          items: buildVisItems(arr, (idx) => (found && idx === pos ? 'found' : 'discarded')),
          pointers: found ? [{ label: 'θεσ', index: Number(pos), tone: 'emerald' }] : [],
          statusText: found
            ? `Ολοκλήρωση: Βρέθηκε στη θέση ${pos} (${comps} συγκρίσεις)`
            : `Δεν βρέθηκε το ${target} μετά από ${comps} συγκρίσεις`,
          stats: [{ label: 'Συγκρίσεις', value: comps }],
        },
      });
      return steps;
    },
  },
  {
    id: 'seq-not-found',
    title: 'Χειρότερη περίπτωση (αποτυχία)',
    summary: 'Όταν το στοιχείο δεν υπάρχει, ο αλγόριθμος ελέγχει υποχρεωτικά και τις 12 θέσεις.',
    inputsSpec: [{ name: 'κλειδί', min: 10, max: 99, step: 1 }],
    presets: [
      { label: 'κλειδί = 99 (δεν υπάρχει)', values: { κλειδί: 99 } },
      { label: 'κλειδί = 72 (τελευταία θέση)', values: { κλειδί: 72 } },
      { label: 'κλειδί = 19 (θέση 3)', values: { κλειδί: 19 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αποτυχημένη_Αναζήτηση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[12], κλειδί, i',
      '  ΛΟΓΙΚΕΣ: βρέθηκε',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ κλειδί',
      '  βρέθηκε ← ΨΕΥΔΗΣ',
      '  i ← 1',
      '  ΟΣΟ i <= 12 ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ Α[i] = κλειδί ΤΟΤΕ',
      '      βρέθηκε ← ΑΛΗΘΗΣ',
      '    ΤΕΛΟΣ_ΑΝ',
      '    i ← i + 1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ ΟΧΙ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ \'Δεν βρέθηκε\'',
      '  ΑΛΛΙΩΣ',
      '    ΓΡΑΨΕ i - 1',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'ΔΙΑΒΑΣΕ κλειδί', out: 'Έξοδος' },
    buildSteps(values) {
      const target = Math.trunc(values.κλειδί ?? 99);
      const arr = [14, 28, 19, 33, 41, 22, 50, 64, 37, 45, 58, 72];
      let i = 1;
      let found = false;
      let comps = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, βρέθηκε: 'ΨΕΥΔΗΣ', i: 1 },
          outputs: [],
          explanation: `Αρχικοποίηση βρέθηκε ← ΨΕΥΔΗΣ, i ← 1 για αναζήτηση του ${target}.`,
          arrayState: {
            arrayName: 'Α',
            mode: 'seq-search',
            target,
            items: buildVisItems(arr, (idx) => (idx === 1 ? 'active' : 'default')),
            pointers: [{ label: 'i', index: 1, tone: 'sky' }],
            statusText: `Αναζήτηση για ${target} σε 12 στοιχεία`,
            stats: [{ label: 'Συγκρίσεις', value: 0 }],
          },
        },
      ];

      while (i <= arr.length && !found) {
        comps += 1;
        const eq = arr[i - 1] === target;
        if (eq) found = true;
        steps.push({
          lineIndex: 9,
          stateKind: eq ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', i: i, 'Α[i]': arr[i - 1] },
          outputs: [],
          explanation: eq ? `Α[${i}] = ${target} → Βρέθηκε!` : `Α[${i}] = ${arr[i - 1]} ≠ ${target} → Απόρριψη.`,
          arrayState: {
            arrayName: 'Α',
            mode: 'seq-search',
            target,
            items: buildVisItems(arr, (idx) => (idx === i ? (eq ? 'found' : 'compare') : idx < i ? 'discarded' : 'default')),
            pointers: [{ label: 'i', index: i, tone: eq ? 'emerald' : 'amber' }],
            statusText: eq ? `Βρέθηκε το ${target} στη θέση ${i}` : `Α[${i}] = ${arr[i - 1]} ≠ ${target}`,
            stats: [{ label: 'Συγκρίσεις', value: comps }],
          },
        });
        i += 1;
        steps.push({
          lineIndex: 12,
          stateKind: 'neutral',
          activeNodeId: 'node-step',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', i: i },
          outputs: [],
          explanation: `i ← ${i}: Αύξηση δείκτη στο τέλος της επανάληψης.`,
          arrayState: {
            arrayName: 'Α',
            mode: 'seq-search',
            target,
            items: buildVisItems(arr, (idx) => (found && idx === i - 1 ? 'found' : idx === i && !found ? 'active' : idx < i ? 'discarded' : 'default')),
            pointers: !found && i <= arr.length ? [{ label: 'i', index: i, tone: 'sky' }] : found ? [{ label: 'θέση', index: i - 1, tone: 'emerald' }] : [],
            statusText: found ? `Η σημαία βρέθηκε = ΑΛΗΘΗΣ θα τερματίσει τον βρόχο` : i <= arr.length ? `Μετάβαση στη θέση i = ${i}` : 'Τέλος πίνακα (i = 13 > 12)',
            stats: [{ label: 'Συγκρίσεις', value: comps }],
          },
        });
      }

      const outMsg = found ? String(i - 1) : 'Δεν βρέθηκε';
      steps.push({
        lineIndex: found ? 17 : 15,
        stateKind: found ? 'true' : 'false',
        activeNodeId: 'node-out',
        condLabel: '',
        path: ANIM_DUMMY_PATH,
        vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', i: i },
        outputs: [outMsg],
        explanation: found
          ? `Βρέθηκε στη θέση i - 1 = ${i - 1}!`
          : `Χειρότερη περίπτωση: Έγιναν ${comps} συγκρίσεις, δεν βρέθηκε (i = ${i}).`,
        arrayState: {
          arrayName: 'Α',
          mode: 'seq-search',
          target,
          items: buildVisItems(arr, (idx) => (found && idx === i - 1 ? 'found' : 'discarded')),
          pointers: found ? [{ label: 'θέση', index: i - 1, tone: 'emerald' }] : [],
          statusText: found ? `Βρέθηκε στη θέση ${i - 1}` : `Εξαντλήθηκε ο πίνακας (${comps} συγκρίσεις)`,
          stats: [{ label: 'Συγκρίσεις', value: comps }],
        },
      });
      return steps;
    },
  },
  {
    id: 'seq-all-occurrences',
    title: 'Όλες οι εμφανίσεις (ΓΙΑ)',
    summary: 'Χρήση βρόχου ΓΙΑ χωρίς διακοπή για εμφάνιση κάθε θέσης όπου υπάρχει το κλειδί.',
    inputsSpec: [{ name: 'κλειδί', min: 10, max: 35, step: 5 }],
    presets: [
      { label: 'κλειδί = 20 (5 φορές)', values: { κλειδί: 20 } },
      { label: 'κλειδί = 15 (3 φορές)', values: { κλειδί: 15 } },
      { label: 'κλειδί = 35 (0 φορές)', values: { κλειδί: 35 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Όλες_Οι_Θέσεις',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[12], κλειδί, i',
      '  ΛΟΓΙΚΕΣ: βρέθηκε',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ κλειδί',
      '  βρέθηκε ← ΨΕΥΔΗΣ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 12',
      '    ΑΝ Α[i] = κλειδί ΤΟΤΕ',
      '      ΓΡΑΨΕ i',
      '      βρέθηκε ← ΑΛΗΘΗΣ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ ΟΧΙ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ \'Καμία\'',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'ΔΙΑΒΑΣΕ κλειδί', out: 'Έξοδος' },
    buildSteps(values) {
      const target = Math.trunc(values.κλειδί ?? 20);
      const arr = [20, 15, 20, 10, 15, 20, 25, 10, 20, 15, 30, 20];
      const matches = new Set<number>();
      const out: string[] = [];
      let found = false;

      const steps: SimStep[] = [
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, βρέθηκε: 'ΨΕΥΔΗΣ', i: 1 },
          outputs: [],
          explanation: `Με ΓΙΑ ελέγχουμε όλο τον πίνακα για όλες τις θέσεις του ${target}.`,
          arrayState: {
            arrayName: 'Α',
            mode: 'seq-search',
            target,
            items: buildVisItems(arr),
            pointers: [{ label: 'i', index: 1, tone: 'sky' }],
            statusText: `Εύρεση όλων των θέσεων με τιμή ${target}`,
            stats: [{ label: 'Εμφανίσεις', value: 0 }],
          },
        },
      ];

      for (let i = 1; i <= arr.length; i++) {
        const eq = arr[i - 1] === target;
        steps.push({
          lineIndex: 8,
          stateKind: eq ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', i: i, 'Α[i]': arr[i - 1] },
          outputs: [...out],
          explanation: eq
            ? `ΑΝ Α[${i}] (${arr[i - 1]}) = ${target} → ΑΛΗΘΗΣ.`
            : `ΑΝ Α[${i}] (${arr[i - 1]}) = ${target} → ΨΕΥΔΗΣ.`,
          arrayState: {
            arrayName: 'Α',
            mode: 'seq-search',
            target,
            items: buildVisItems(arr, (idx) => (matches.has(idx) ? 'found' : idx === i ? (eq ? 'compare' : 'discarded') : idx < i ? 'discarded' : 'default')),
            pointers: [{ label: 'i', index: i, tone: eq ? 'emerald' : 'amber' }],
            statusText: eq ? `Ταύτιση στη θέση ${i}!` : `Έλεγχος θέσης ${i}: ${arr[i - 1]} ≠ ${target}`,
            stats: [{ label: 'Εμφανίσεις', value: matches.size }],
          },
        });
        if (eq) {
          matches.add(i);
          out.push(String(i));
          found = true;
          steps.push({
            lineIndex: 9,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { κλειδί: target, βρέθηκε: 'ΑΛΗΘΗΣ', i: i, 'Α[i]': arr[i - 1] },
            outputs: [...out],
            explanation: `ΓΡΑΨΕ ${i} & βρέθηκε ← ΑΛΗΘΗΣ. Συνεχίζουμε την αναζήτηση!`,
            arrayState: {
              arrayName: 'Α',
              mode: 'seq-search',
              target,
              items: buildVisItems(arr, (idx) => (matches.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default')),
              pointers: [{ label: 'i', index: i, tone: 'emerald' }],
              statusText: `Βρέθηκε στη θέση ${i} (σύνολο: ${matches.size})`,
              stats: [{ label: 'Εμφανίσεις', value: matches.size }],
            },
          });
        }
        if (i < arr.length) {
          steps.push({
            lineIndex: 12,
            stateKind: 'neutral',
            activeNodeId: 'node-body',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { κλειδί: target, βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', i: i + 1 },
            outputs: [...out],
            explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Επόμενη θέση i = ${i + 1}.`,
            arrayState: {
              arrayName: 'Α',
              mode: 'seq-search',
              target,
              items: buildVisItems(arr, (idx) => (matches.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default')),
              pointers: [{ label: 'i', index: i + 1, tone: 'sky' }],
              statusText: `Μετάβαση στη θέση ${i + 1}`,
              stats: [{ label: 'Εμφανίσεις', value: matches.size }],
            },
          });
        }
      }

      const finalOut = found ? [...out] : ['Καμία'];
      steps.push({
        lineIndex: found ? 16 : 14,
        stateKind: found ? 'true' : 'false',
        activeNodeId: 'node-out',
        condLabel: '',
        path: ANIM_DUMMY_PATH,
        vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', Εμφανίσεις: matches.size },
        outputs: finalOut,
        explanation: found ? `Ολοκλήρωση: Βρέθηκε στις θέσεις ${out.join(', ')}.` : 'Δεν βρέθηκε καμία εμφάνιση.',
        arrayState: {
          arrayName: 'Α',
          mode: 'seq-search',
          target,
          items: buildVisItems(arr, (idx) => (matches.has(idx) ? 'found' : 'discarded')),
          statusText: found ? `Σύνολο ${matches.size} εμφανίσεις` : 'Καμία εμφάνιση στον πίνακα',
          stats: [{ label: 'Εμφανίσεις', value: matches.size }],
        },
      });
      return steps;
    },
  },
  {
    id: 'seq-sorted-early-stop',
    title: 'Σειριακή σε ταξινομημένο',
    summary: 'Σε αύξοντα πίνακα σταματάμε μόλις Α[i] >= κλειδί (δε χρειάζεται να φτάσουμε στο τέλος!).',
    inputsSpec: [{ name: 'κλειδί', min: 5, max: 75, step: 1 }],
    presets: [
      { label: 'κλειδί = 33 (σταματά στο 35)', values: { κλειδί: 33 } },
      { label: 'κλειδί = 40 (βρίσκεται)', values: { κλειδί: 40 } },
      { label: 'κλειδί = 5 (σταματά αμέσως)', values: { κλειδί: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Σειριακή_Σε_Ταξινομημένο',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[12], κλειδί, i',
      '  ΛΟΓΙΚΕΣ: βρέθηκε, στοπ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ κλειδί',
      '  βρέθηκε ← ΨΕΥΔΗΣ',
      '  στοπ ← ΨΕΥΔΗΣ',
      '  i ← 1',
      '  ΟΣΟ i <= 12 ΚΑΙ ΟΧΙ στοπ ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ Α[i] = κλειδί ΤΟΤΕ',
      '      βρέθηκε ← ΑΛΗΘΗΣ',
      '      στοπ ← ΑΛΗΘΗΣ',
      '    ΑΛΛΙΩΣ_ΑΝ Α[i] > κλειδί ΤΟΤΕ',
      '      στοπ ← ΑΛΗΘΗΣ',
      '    ΑΛΛΙΩΣ',
      '      i ← i + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ i',
      '  ΑΛΛΙΩΣ',
      '    ΓΡΑΨΕ \'Όχι\'',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'ΔΙΑΒΑΣΕ κλειδί', out: 'Έξοδος' },
    buildSteps(values) {
      const target = Math.trunc(values.κλειδί ?? 33);
      const arr = [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 70];
      let i = 1;
      let found = false;
      let stop = false;
      let comps = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, βρέθηκε: 'ΨΕΥΔΗΣ', στοπ: 'ΨΕΥΔΗΣ', i: 1 },
          outputs: [],
          explanation: `Α[12] είναι ταξινομημένος αύξων. Με σημαία στοπ διακόπτουμε με ασφάλεια μόλις Α[i] >= ${target} (χωρίς κίνδυνο Α[13]).`,
          arrayState: {
            arrayName: 'Α',
            mode: 'seq-search',
            target,
            items: buildVisItems(arr, (idx) => (idx === 1 ? 'active' : 'default')),
            pointers: [{ label: 'i', index: 1, tone: 'sky' }],
            statusText: `Ταξινομημένος Α: διακοπή μόλις Α[i] >= ${target}`,
            stats: [{ label: 'Συγκρίσεις', value: 0 }],
          },
        },
      ];

      while (i <= arr.length && !stop) {
        comps += 1;
        const val = arr[i - 1];
        if (val === target) {
          found = true;
          stop = true;
          steps.push(
            {
              lineIndex: 10,
              stateKind: 'true',
              activeNodeId: 'node-body',
              condLabel: '',
              path: ANIM_DUMMY_PATH,
              vars: { κλειδί: target, i, 'Α[i]': val, βρέθηκε: 'ΨΕΥΔΗΣ', στοπ: 'ΨΕΥΔΗΣ' },
              outputs: [],
              explanation: `ΑΝ Α[${i}] (${val}) = ${target} → ΑΛΗΘΗΣ! Το κλειδί βρέθηκε.`,
              arrayState: {
                arrayName: 'Α',
                mode: 'seq-search',
                target,
                items: buildVisItems(arr, (idx) => (idx === i ? 'found' : idx < i ? 'discarded' : 'default')),
                pointers: [{ label: 'i', index: i, tone: 'emerald' }],
                statusText: `Βρέθηκε Α[${i}] = ${val}!`,
                stats: [{ label: 'Συγκρίσεις', value: comps }],
              },
            },
            {
              lineIndex: 11,
              stateKind: 'true',
              activeNodeId: 'node-step',
              condLabel: '',
              path: ANIM_DUMMY_PATH,
              vars: { κλειδί: target, i, βρέθηκε: 'ΑΛΗΘΗΣ', στοπ: 'ΑΛΗΘΗΣ' },
              outputs: [],
              explanation: `βρέθηκε ← ΑΛΗΘΗΣ, στοπ ← ΑΛΗΘΗΣ. Τερματισμός βρόχου.`,
              arrayState: {
                arrayName: 'Α',
                mode: 'seq-search',
                target,
                items: buildVisItems(arr, (idx) => (idx === i ? 'found' : idx < i ? 'discarded' : 'default')),
                pointers: [{ label: 'i', index: i, tone: 'emerald' }],
                statusText: `Επιτυχία στη θέση ${i}`,
                stats: [{ label: 'Συγκρίσεις', value: comps }],
              },
            }
          );
        } else if (val > target) {
          stop = true;
          steps.push(
            {
              lineIndex: 13,
              stateKind: 'false',
              activeNodeId: 'node-body',
              condLabel: '',
              path: ANIM_DUMMY_PATH,
              vars: { κλειδί: target, i, 'Α[i]': val, βρέθηκε: 'ΨΕΥΔΗΣ', στοπ: 'ΨΕΥΔΗΣ' },
              outputs: [],
              explanation: `ΑΛΛΙΩΣ_ΑΝ Α[${i}] (${val}) > ${target} → ΑΛΗΘΗΣ: Δεν μπορεί να υπάρχει πιο δεξιά!`,
              arrayState: {
                arrayName: 'Α',
                mode: 'seq-search',
                target,
                items: buildVisItems(arr, (idx) => (idx === i ? 'compare' : idx < i ? 'discarded' : 'default')),
                pointers: [{ label: 'i', index: i, tone: 'rose' }],
                statusText: `Α[${i}] = ${val} > ${target}: πρόωρη διακοπή!`,
                stats: [{ label: 'Συγκρίσεις', value: comps }],
              },
            },
            {
              lineIndex: 14,
              stateKind: 'false',
              activeNodeId: 'node-step',
              condLabel: '',
              path: ANIM_DUMMY_PATH,
              vars: { κλειδί: target, i, βρέθηκε: 'ΨΕΥΔΗΣ', στοπ: 'ΑΛΗΘΗΣ' },
              outputs: [],
              explanation: `στοπ ← ΑΛΗΘΗΣ: Εξοικονόμηση συγκρίσεων χάρη στην αύξουσα ταξινόμηση.`,
              arrayState: {
                arrayName: 'Α',
                mode: 'seq-search',
                target,
                items: buildVisItems(arr, () => 'discarded'),
                pointers: [{ label: 'i', index: i, tone: 'rose' }],
                statusText: `στοπ ← ΑΛΗΘΗΣ στη θέση ${i}`,
                stats: [{ label: 'Συγκρίσεις', value: comps }],
              },
            }
          );
        } else {
          steps.push({
            lineIndex: 10,
            stateKind: 'false',
            activeNodeId: 'node-body',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { κλειδί: target, i, 'Α[i]': val, βρέθηκε: 'ΨΕΥΔΗΣ', στοπ: 'ΨΕΥΔΗΣ' },
            outputs: [],
            explanation: `Α[${i}] = ${val} < ${target} → μεταβαίνουμε στο ΑΛΛΙΩΣ.`,
            arrayState: {
              arrayName: 'Α',
              mode: 'seq-search',
              target,
              items: buildVisItems(arr, (idx) => (idx === i ? 'compare' : idx < i ? 'discarded' : 'default')),
              pointers: [{ label: 'i', index: i, tone: 'amber' }],
              statusText: `Α[${i}] = ${val} < ${target}`,
              stats: [{ label: 'Συγκρίσεις', value: comps }],
            },
          });
          i += 1;
          steps.push({
            lineIndex: 16,
            stateKind: 'neutral',
            activeNodeId: 'node-step',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { κλειδί: target, i, βρέθηκε: 'ΨΕΥΔΗΣ', στοπ: 'ΨΕΥΔΗΣ' },
            outputs: [],
            explanation: `i ← ${i}: Προχωράμε στο επόμενο στοιχείο.`,
            arrayState: {
              arrayName: 'Α',
              mode: 'seq-search',
              target,
              items: buildVisItems(arr, (idx) => (idx < i ? 'discarded' : idx === i ? 'active' : 'default')),
              pointers: i <= arr.length ? [{ label: 'i', index: i, tone: 'sky' }] : [],
              statusText: i <= arr.length ? `Μετάβαση στη θέση i = ${i}` : 'Τέλος πίνακα (i = 13 > 12)',
              stats: [{ label: 'Συγκρίσεις', value: comps }],
            },
          });
        }
      }

      const outMsg = found ? String(i) : 'Όχι';
      steps.push({
        lineIndex: found ? 20 : 22,
        stateKind: found ? 'true' : 'false',
        activeNodeId: 'node-out',
        condLabel: '',
        path: ANIM_DUMMY_PATH,
        vars: { κλειδί: target, βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', i: i },
        outputs: [outMsg],
        explanation: found
          ? `ΑΝ βρέθηκε → ΑΛΗΘΗΣ. ΓΡΑΨΕ ${i} (${comps} συγκρίσεις)!`
          : i <= arr.length
            ? `ΑΝ βρέθηκε → ΨΕΥΔΗΣ. Σταμάτησε νωρίς στο Α[${i}] = ${arr[i - 1]} > ${target}!`
            : `ΑΝ βρέθηκε → ΨΕΥΔΗΣ. Εξαντλήθηκε ο πίνακας.`,
        arrayState: {
          arrayName: 'Α',
          mode: 'seq-search',
          target,
          items: buildVisItems(arr, (idx) => (found && idx === i ? 'found' : 'discarded')),
          pointers: i <= arr.length ? [{ label: 'i', index: i, tone: found ? 'emerald' : 'rose' }] : [],
          statusText: found
            ? `Επιτυχία στη θέση ${i}`
            : `Πρόωρη διακοπή στο Α[${Math.min(i, arr.length)}]: εξοικονόμηση συγκρίσεων!`,
          stats: [{ label: 'Συγκρίσεις', value: comps }],
        },
      });
      return steps;
    },
  },
  {
    id: 'seq-parallel-lookup',
    title: 'Παράλληλοι πίνακες (Κ → Τ)',
    summary: 'Αναζήτηση κωδικού προϊόντος Κ[i] για επιστροφή της αντίστοιχης τιμής Τ[i].',
    inputsSpec: [{ name: 'κωδ', min: 101, max: 115, step: 1 }],
    presets: [
      { label: 'κωδ = 104', values: { κωδ: 104 } },
      { label: 'κωδ = 109', values: { κωδ: 109 } },
      { label: 'κωδ = 115 (δεν υπάρχει)', values: { κωδ: 115 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αναζήτηση_Προϊόντος',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Κ[10], Τ[10], κωδ, i',
      '  ΛΟΓΙΚΕΣ: βρέθηκε',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ κωδ',
      '  βρέθηκε ← ΨΕΥΔΗΣ',
      '  i ← 1',
      '  ΟΣΟ i <= 10 ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ Κ[i] = κωδ ΤΟΤΕ',
      '      βρέθηκε ← ΑΛΗΘΗΣ',
      '    ΑΛΛΙΩΣ',
      '      i ← i + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ Τ[i]',
      '  ΑΛΛΙΩΣ',
      '    ΓΡΑΨΕ \'Άγνωστος\'',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'ΔΙΑΒΑΣΕ κωδ', out: 'Έξοδος' },
    buildSteps(values) {
      const target = Math.trunc(values.κωδ ?? 104);
      const codes = [103, 101, 108, 105, 110, 104, 107, 102, 109, 106];
      const prices = [12, 25, 18, 8, 42, 34, 27, 19, 31, 15];
      let i = 1;
      let found = false;
      const steps: SimStep[] = [
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κωδ: target, i: 1, βρέθηκε: 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: `Αναζήτηση κωδικού ${target} στον πίνακα Κ για εμφάνιση της τιμής Τ[i].`,
          arrayState: {
            arrayName: 'Κ',
            mode: 'seq-search',
            target,
            items: buildVisItems(codes, (idx) => (idx === 1 ? 'active' : 'default')),
            secondaryArrayName: 'Τ',
            secondaryItems: buildVisItems(prices, (idx) => (idx === 1 ? 'active' : 'default'), 101),
            pointers: [{ label: 'i', index: 1, tone: 'sky' }],
            statusText: `Σάρωση παράλληλων πινάκων Κ και Τ (10 στοιχεία)`,
          },
        },
      ];

      while (i <= codes.length && !found) {
        const eq = codes[i - 1] === target;
        if (eq) found = true;
        steps.push({
          lineIndex: 9,
          stateKind: eq ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κωδ: target, i: i, 'Κ[i]': codes[i - 1], 'Τ[i]': prices[i - 1] },
          outputs: [],
          explanation: eq
            ? `Κ[${i}] = ${target} → Βρέθηκε! Αντίστοιχη τιμή Τ[${i}] = ${prices[i - 1]}€.`
            : `Κ[${i}] = ${codes[i - 1]} ≠ ${target} → i ← ${i + 1}.`,
          arrayState: {
            arrayName: 'Κ',
            mode: 'seq-search',
            target,
            items: buildVisItems(codes, (idx) => (idx === i ? (eq ? 'found' : 'compare') : idx < i ? 'discarded' : 'default')),
            secondaryArrayName: 'Τ',
            secondaryItems: buildVisItems(prices, (idx) => (idx === i ? (eq ? 'found' : 'compare') : idx < i ? 'discarded' : 'default'), 101),
            pointers: [{ label: 'i', index: i, tone: eq ? 'emerald' : 'amber' }],
            statusText: eq ? `Αντιστοιχία: Κ[${i}]=${codes[i - 1]} → Τ[${i}]=${prices[i - 1]}€` : `Κ[${i}]=${codes[i - 1]} ≠ ${target}`,
          },
        });
        if (!eq) {
          i += 1;
          steps.push({
            lineIndex: 12,
            stateKind: 'neutral',
            activeNodeId: 'node-step',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { κωδ: target, i: i, βρέθηκε: 'ΨΕΥΔΗΣ' },
            outputs: [],
            explanation: `i ← ${i}: Μετάβαση στην επόμενη θέση.`,
            arrayState: {
              arrayName: 'Κ',
              mode: 'seq-search',
              target,
              items: buildVisItems(codes, (idx) => (idx === i ? 'active' : idx < i ? 'discarded' : 'default')),
              secondaryArrayName: 'Τ',
              secondaryItems: buildVisItems(prices, (idx) => (idx === i ? 'active' : idx < i ? 'discarded' : 'default'), 101),
              pointers: i <= codes.length ? [{ label: 'i', index: i, tone: 'sky' }] : [],
              statusText: i <= codes.length ? `Έλεγχος θέσης i = ${i}` : 'Τέλος πίνακα (i = 11 > 10)',
            },
          });
        }
      }

      const outText = found ? String(prices[i - 1]) : 'Άγνωστος';
      steps.push({
        lineIndex: found ? 16 : 18,
        stateKind: found ? 'true' : 'false',
        activeNodeId: 'node-out',
        condLabel: '',
        path: ANIM_DUMMY_PATH,
        vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', Τιμή: outText },
        outputs: [outText],
        explanation: found ? `ΓΡΑΨΕ Τ[${i}]: ${prices[i - 1]}€.` : 'Ο κωδικός δεν βρέθηκε.',
        arrayState: {
          arrayName: 'Κ',
          mode: 'seq-search',
          target,
          items: buildVisItems(codes, (idx) => (found && idx === i ? 'found' : 'discarded')),
          secondaryArrayName: 'Τ',
          secondaryItems: buildVisItems(prices, (idx) => (found && idx === i ? 'found' : 'discarded'), 101),
          pointers: found ? [{ label: 'i', index: i, tone: 'emerald' }] : [],
          statusText: found ? `Τιμή προϊόντος: ${prices[i - 1]}€` : 'Άγνωστος κωδικός',
        },
      });
      return steps;
    },
  },
  {
    id: 'seq-count-key',
    title: 'Πλήθος εμφανίσεων κλειδιού',
    summary: 'Μέτρηση συχνότητας εμφάνισης μιας τιμής στον πίνακα με μετρητή πλ.',
    inputsSpec: [{ name: 'κλειδί', min: 5, max: 20, step: 5 }],
    presets: [
      { label: 'κλειδί = 10 (5 φορές)', values: { κλειδί: 10 } },
      { label: 'κλειδί = 15 (3 φορές)', values: { κλειδί: 15 } },
      { label: 'κλειδί = 20 (2 φορές)', values: { κλειδί: 20 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Συχνότητα_Στοιχείου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[12], κλειδί, πλ, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ κλειδί',
      '  πλ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 12',
      '    ΑΝ Α[i] = κλειδί ΤΟΤΕ',
      '      πλ ← πλ + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'ΔΙΑΒΑΣΕ κλειδί', out: 'Έξοδος' },
    buildSteps(values) {
      const target = Math.trunc(values.κλειδί ?? 10);
      const arr = [10, 15, 10, 20, 10, 15, 5, 10, 20, 15, 10, 5];
      let cnt = 0;
      const hitSet = new Set<number>();
      const steps: SimStep[] = [
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, πλ: 0, i: 1 },
          outputs: [],
          explanation: `Μηδενισμός μετρητή πλ ← 0.`,
          arrayState: {
            arrayName: 'Α',
            mode: 'seq-search',
            target,
            items: buildVisItems(arr),
            pointers: [{ label: 'i', index: 1, tone: 'sky' }],
            statusText: `Μέτρηση εμφανίσεων του ${target}`,
            stats: [{ label: 'πλ', value: 0 }],
          },
        },
      ];

      for (let i = 1; i <= arr.length; i++) {
        const eq = arr[i - 1] === target;
        steps.push({
          lineIndex: 7,
          stateKind: eq ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, πλ: cnt, i: i, 'Α[i]': arr[i - 1] },
          outputs: [],
          explanation: eq ? `ΑΝ Α[${i}] (${arr[i - 1]}) = ${target} → ΑΛΗΘΗΣ.` : `ΑΝ Α[${i}] (${arr[i - 1]}) = ${target} → ΨΕΥΔΗΣ.`,
          arrayState: {
            arrayName: 'Α',
            mode: 'seq-search',
            target,
            items: buildVisItems(arr, (idx) => (hitSet.has(idx) ? 'found' : idx === i ? (eq ? 'compare' : 'discarded') : idx < i ? 'discarded' : 'default')),
            pointers: [{ label: 'i', index: i, tone: eq ? 'emerald' : 'amber' }],
            statusText: eq ? `Ταύτιση στη θέση ${i}!` : `Α[${i}] ≠ ${target}`,
            stats: [{ label: 'πλ', value: cnt }],
          },
        });
        if (eq) {
          cnt += 1;
          hitSet.add(i);
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { κλειδί: target, πλ: cnt, i: i, 'Α[i]': arr[i - 1] },
            outputs: [],
            explanation: `πλ ← πλ + 1 = ${cnt}.`,
            arrayState: {
              arrayName: 'Α',
              mode: 'seq-search',
              target,
              items: buildVisItems(arr, (idx) => (hitSet.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default')),
              pointers: [{ label: 'i', index: i, tone: 'emerald' }],
              statusText: `Αύξηση μετρητή (πλ = ${cnt})`,
              stats: [{ label: 'πλ', value: cnt }],
            },
          });
        }
        if (i < arr.length) {
          steps.push({
            lineIndex: 10,
            stateKind: 'neutral',
            activeNodeId: 'node-body',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { κλειδί: target, πλ: cnt, i: i + 1 },
            outputs: [],
            explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Επόμενη θέση i = ${i + 1}.`,
            arrayState: {
              arrayName: 'Α',
              mode: 'seq-search',
              target,
              items: buildVisItems(arr, (idx) => (hitSet.has(idx) ? 'found' : idx <= i ? 'discarded' : 'default')),
              pointers: [{ label: 'i', index: i + 1, tone: 'sky' }],
              statusText: `Μετάβαση στη θέση ${i + 1}`,
              stats: [{ label: 'πλ', value: cnt }],
            },
          });
        }
      }

      steps.push({
        lineIndex: 11,
        stateKind: 'neutral',
        activeNodeId: 'node-out',
        condLabel: '',
        path: ANIM_DUMMY_PATH,
        vars: { πλ: cnt },
        outputs: [String(cnt)],
        explanation: `ΓΡΑΨΕ πλ: Το ${target} εμφανίζεται ${cnt} φορές.`,
        arrayState: {
          arrayName: 'Α',
          mode: 'seq-search',
          target,
          items: buildVisItems(arr, (idx) => (hitSet.has(idx) ? 'found' : 'discarded')),
          statusText: `Αποτέλεσμα: ${cnt} εμφανίσεις`,
          stats: [{ label: 'πλ', value: cnt }],
        },
      });
      return steps;
    },
  },
  {
    id: 'seq-reverse-last',
    title: 'Τελευταία θέση (ανάποδη ΟΣΟ)',
    summary: 'Αναζήτηση από το τέλος προς την αρχή (i ← 12, i ← i - 1) για την τελευταία εμφάνιση.',
    inputsSpec: [{ name: 'κλειδί', min: 10, max: 30, step: 10 }],
    presets: [
      { label: 'κλειδί = 20 (θέση 10)', values: { κλειδί: 20 } },
      { label: 'κλειδί = 10 (θέση 11)', values: { κλειδί: 10 } },
      { label: 'κλειδί = 30 (θέση 12)', values: { κλειδί: 30 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Τελευταία_Εμφάνιση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[12], κλειδί, i',
      '  ΛΟΓΙΚΕΣ: βρέθηκε',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ κλειδί',
      '  βρέθηκε ← ΨΕΥΔΗΣ',
      '  i ← 12',
      '  ΟΣΟ i >= 1 ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ Α[i] = κλειδί ΤΟΤΕ',
      '      βρέθηκε ← ΑΛΗΘΗΣ',
      '    ΑΛΛΙΩΣ',
      '      i ← i - 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ i',
      '  ΑΛΛΙΩΣ',
      '    ΓΡΑΨΕ \'Όχι\'',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'ΔΙΑΒΑΣΕ κλειδί', out: 'Έξοδος' },
    buildSteps(values) {
      const target = Math.trunc(values.κλειδί ?? 20);
      const arr = [20, 10, 30, 10, 20, 15, 10, 20, 30, 20, 10, 30];
      let i = arr.length;
      let found = false;
      const steps: SimStep[] = [
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, i: arr.length, βρέθηκε: 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: `Ξεκινάμε από i ← ${arr.length} προς τα αριστερά για να βρούμε την τελευταία θέση του ${target}.`,
          arrayState: {
            arrayName: 'Α',
            mode: 'seq-search',
            target,
            items: buildVisItems(arr, (idx) => (idx === arr.length ? 'active' : 'default')),
            pointers: [{ label: 'i', index: arr.length, tone: 'sky' }],
            statusText: `Αντίστροφη αναζήτηση από Α[${arr.length}]`,
          },
        },
      ];

      while (i >= 1 && !found) {
        const eq = arr[i - 1] === target;
        if (eq) found = true;
        steps.push({
          lineIndex: 9,
          stateKind: eq ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { κλειδί: target, i: i, 'Α[i]': arr[i - 1], βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: eq ? `Α[${i}] = ${target} → Βρέθηκε η τελευταία εμφάνιση!` : `Α[${i}] = ${arr[i - 1]} ≠ ${target} → i ← ${i - 1}.`,
          arrayState: {
            arrayName: 'Α',
            mode: 'seq-search',
            target,
            items: buildVisItems(arr, (idx) => (idx === i ? (eq ? 'found' : 'compare') : idx > i ? 'discarded' : 'default')),
            pointers: [{ label: 'i', index: i, tone: eq ? 'emerald' : 'amber' }],
            statusText: eq ? `Βρέθηκε τελευταία εμφάνιση στη θέση ${i}` : `Α[${i}] = ${arr[i - 1]} ≠ ${target}`,
          },
        });
        if (!eq) {
          i -= 1;
          steps.push({
            lineIndex: 12,
            stateKind: 'neutral',
            activeNodeId: 'node-step',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { κλειδί: target, i: i, βρέθηκε: 'ΨΕΥΔΗΣ' },
            outputs: [],
            explanation: `i ← ${i}: Προχωράμε μία θέση προς τα αριστερά.`,
            arrayState: {
              arrayName: 'Α',
              mode: 'seq-search',
              target,
              items: buildVisItems(arr, (idx) => (idx === i ? 'active' : idx > i ? 'discarded' : 'default')),
              pointers: i >= 1 ? [{ label: 'i', index: i, tone: 'sky' }] : [],
              statusText: i >= 1 ? `Μετάβαση στη θέση i = ${i}` : 'Τέλος πίνακα (i = 0 < 1)',
            },
          });
        }
      }

      const outText = found ? String(i) : 'Όχι';
      steps.push({
        lineIndex: found ? 16 : 18,
        stateKind: found ? 'true' : 'false',
        activeNodeId: 'node-out',
        condLabel: '',
        path: ANIM_DUMMY_PATH,
        vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', Θέση: outText },
        outputs: [outText],
        explanation: found ? `ΓΡΑΨΕ i: ${i}.` : 'Δεν βρέθηκε.',
        arrayState: {
          arrayName: 'Α',
          mode: 'seq-search',
          target,
          items: buildVisItems(arr, (idx) => (found && idx === i ? 'found' : 'discarded')),
          pointers: found ? [{ label: 'i', index: i, tone: 'emerald' }] : [],
          statusText: found ? `Τελευταία θέση: ${i}` : 'Δεν βρέθηκε',
        },
      });
      return steps;
    },
  },
  {
    id: 'seq-first-gte',
    title: 'Πρώτο στοιχείο >= όριο',
    summary: 'Σειριακή αναζήτηση εύρους: εντοπισμός του πρώτου στοιχείου που ικανοποιεί ανισότητα Α[i] >= όριο.',
    inputsSpec: [{ name: 'όριο', min: 15, max: 60, step: 5 }],
    presets: [
      { label: 'όριο = 35', values: { όριο: 35 } },
      { label: 'όριο = 20', values: { όριο: 20 } },
      { label: 'όριο = 55', values: { όριο: 55 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Πρώτο_Άνω_Ορίου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[12], όριο, i',
      '  ΛΟΓΙΚΕΣ: βρέθηκε',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ όριο',
      '  βρέθηκε ← ΨΕΥΔΗΣ',
      '  i ← 1',
      '  ΟΣΟ i <= 12 ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ Α[i] >= όριο ΤΟΤΕ',
      '      βρέθηκε ← ΑΛΗΘΗΣ',
      '    ΑΛΛΙΩΣ',
      '      i ← i + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ βρέθηκε ΤΟΤΕ',
      '    ΓΡΑΨΕ Α[i], i',
      '  ΑΛΛΙΩΣ',
      '    ΓΡΑΨΕ \'Κανένα\'',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'ΔΙΑΒΑΣΕ όριο', out: 'Έξοδος' },
    buildSteps(values) {
      const lim = Math.trunc(values.όριο ?? 35);
      const arr = [12, 18, 24, 15, 19, 28, 32, 38, 45, 41, 52, 60];
      let i = 1;
      let found = false;
      const steps: SimStep[] = [
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { όριο: lim, i: 1, βρέθηκε: 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: `Αναζήτηση πρώτου στοιχείου >= ${lim}.`,
          arrayState: {
            arrayName: 'Α',
            mode: 'seq-search',
            target: `>= ${lim}`,
            items: buildVisItems(arr, (idx) => (idx === 1 ? 'active' : 'default')),
            pointers: [{ label: 'i', index: 1, tone: 'sky' }],
            statusText: `Εύρεση πρώτου Α[i] >= ${lim}`,
          },
        },
      ];

      while (i <= arr.length && !found) {
        const ok = arr[i - 1] >= lim;
        if (ok) found = true;
        steps.push({
          lineIndex: 9,
          stateKind: ok ? 'true' : 'false',
          activeNodeId: 'node-body',
          condLabel: '',
          path: ANIM_DUMMY_PATH,
          vars: { όριο: lim, i: i, 'Α[i]': arr[i - 1], βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: ok ? `Α[${i}] = ${arr[i - 1]} >= ${lim} → Βρέθηκε!` : `Α[${i}] = ${arr[i - 1]} < ${lim} → i ← ${i + 1}.`,
          arrayState: {
            arrayName: 'Α',
            mode: 'seq-search',
            target: `>= ${lim}`,
            items: buildVisItems(arr, (idx) => (idx === i ? (ok ? 'found' : 'compare') : idx < i ? 'discarded' : 'default')),
            pointers: [{ label: 'i', index: i, tone: ok ? 'emerald' : 'amber' }],
            statusText: ok ? `Βρέθηκε Α[${i}] = ${arr[i - 1]} >= ${lim}` : `${arr[i - 1]} < ${lim}`,
          },
        });
        if (!ok) {
          i += 1;
          steps.push({
            lineIndex: 12,
            stateKind: 'neutral',
            activeNodeId: 'node-step',
            condLabel: '',
            path: ANIM_DUMMY_PATH,
            vars: { όριο: lim, i: i, βρέθηκε: 'ΨΕΥΔΗΣ' },
            outputs: [],
            explanation: `i ← ${i}: Προχωράμε στο επόμενο στοιχείο.`,
            arrayState: {
              arrayName: 'Α',
              mode: 'seq-search',
              target: `>= ${lim}`,
              items: buildVisItems(arr, (idx) => (idx === i ? 'active' : idx < i ? 'discarded' : 'default')),
              pointers: i <= arr.length ? [{ label: 'i', index: i, tone: 'sky' }] : [],
              statusText: i <= arr.length ? `Μετάβαση στη θέση i = ${i}` : 'Τέλος πίνακα (i = 13 > 12)',
            },
          });
        }
      }

      const outMsg = found ? `${arr[i - 1]} ${i}` : 'Κανένα';
      steps.push({
        lineIndex: found ? 16 : 18,
        stateKind: found ? 'true' : 'false',
        activeNodeId: 'node-out',
        condLabel: '',
        path: ANIM_DUMMY_PATH,
        vars: { βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ', Αποτέλεσμα: outMsg },
        outputs: [outMsg],
        explanation: found ? `Πρώτο στοιχείο >= ${lim}: ${arr[i - 1]} στη θέση ${i}.` : 'Κανένα στοιχείο δεν υπερβαίνει το όριο.',
        arrayState: {
          arrayName: 'Α',
          mode: 'seq-search',
          target: `>= ${lim}`,
          items: buildVisItems(arr, (idx) => (found && idx === i ? 'found' : 'discarded')),
          pointers: found ? [{ label: 'i', index: i, tone: 'emerald' }] : [],
          statusText: outMsg,
        },
      });
      return steps;
    },
  },
];

export const ARRAY_SEQ_SEARCH_UNIT: UnitContent = {
  id: 'array-seq-search',
  shortTitle: 'Σειριακή αναζήτηση',
  title: 'Σειριακή Αναζήτηση σε Πίνακα',
  subtitle:
    'Αναζήτηση με διακοπή μόλις βρεθεί το στοιχείο (ΟΣΟ), εύρεση όλων των εμφανίσεων (ΓΙΑ), πρόωρη διακοπή σε ταξινομημένο πίνακα και αναζήτηση σε παράλληλους πίνακες.',
  syntaxTitle: '1. Πρότυπος Αλγόριθμος Σειριακής Αναζήτησης (1η εμφάνιση)',
  syntaxCode: `βρέθηκε ← ΨΕΥΔΗΣ
i ← 1
ΟΣΟ i <= Ν ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ
  ΑΝ Α[i] = κλειδί ΤΟΤΕ
    βρέθηκε ← ΑΛΗΘΗΣ
    θεσ ← i
  ΑΛΛΙΩΣ
    i ← i + 1
  ΤΕΛΟΣ_ΑΝ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Η σειριακή αναζήτηση εφαρμόζεται σε ΟΠΟΙΟΝΔΗΠΟΤΕ πίνακα (αταξινόμητο ή ταξινομημένο). Όταν ζητείται μόνο η 1η θέση χρησιμοποιούμε ΟΣΟ ώστε να διακόπτεται ο βρόχος μόλις βρεθεί· όταν ζητούνται ΟΛΕΣ οι εμφανίσεις χρησιμοποιούμε ΓΙΑ.',
  secondaryTheory: {
    title: '2. Πολυπλοκότητα & Επιλογή Βρόχου στη Σειριακή Αναζήτηση',
    headers: ['Περίπτωση', 'Πλήθος Συγκρίσεων', 'Κατάλληλος Βρόχος'],
    rows: [
      { cells: ['Καλύτερη (1ο στοιχείο)', '1 σύγκριση', 'ΟΣΟ i<=Ν ΚΑΙ ΟΧΙ βρέθηκε'], monoColumns: [1, 2] },
      { cells: ['Μέση περίπτωση', '~ Ν / 2 συγκρίσεις (συμπλ.: O(n))', 'ΟΣΟ i<=Ν ΚΑΙ ΟΧΙ βρέθηκε'], monoColumns: [1, 2] },
      { cells: ['Χειρότερη (δεν υπάρχει / τελευταίο)', 'Ν συγκρίσεις (συμπλ.: O(n))', 'ΟΣΟ (έως Ν+1) ή ΓΙΑ'], monoColumns: [1, 2] },
      { cells: ['Όλες οι εμφανίσεις / συχνότητα', 'Πάντα Ν συγκρίσεις (συμπλ.: Θ(n))', 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν'], monoColumns: [1, 2] },
      { cells: ['Ταξινομημένος (πρόωρη διακοπή)', 'Σταματά όταν Α[i] >= κλειδί', 'ΟΣΟ i<=Ν ΚΑΙ ΟΧΙ στοπ ΕΠΑΝΑΛΑΒΕ'], monoColumns: [1, 2] },
    ],
  },
  examples: SEQ_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Χρήση ΓΙΑ ενώ αρκεί να βρεθεί 1 φορά',
      description: 'Όταν θέλουμε να ελέγξουμε απλώς αν υπάρχει ένα μοναδικό κλειδί, η χρήση ΓΙΑ σπαταλά άσκοπα συγκρίσεις μετά την εύρεση. Προτιμάται η ΟΣΟ.',
      badCode: `βρέθηκε ← ΨΕΥΔΗΣ\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 1000\n  ΑΝ Α[i] = χ ΤΟΤΕ\n    βρέθηκε ← ΑΛΗΘΗΣ\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `βρέθηκε ← ΨΕΥΔΗΣ\ni ← 1\nΟΣΟ i <= 1000 ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ\n  ΑΝ Α[i] = χ ΤΟΤΕ\n    βρέθηκε ← ΑΛΗΘΗΣ\n  ΑΛΛΙΩΣ\n    i ← i + 1\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: Ξεχασμένο βρέθηκε ← ΨΕΥΔΗΣ στην αρχή',
      description: 'Αν η λογική μεταβλητή «βρέθηκε» δεν αρχικοποιηθεί σε ΨΕΥΔΗΣ πριν τον βρόχο, η συνθήκη ΟΧΙ βρέθηκε χρησιμοποιεί απροσδιόριστη τιμή.',
      badCode: `i ← 1\nΟΣΟ i <= Ν ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ\n  ! Απροσδιόριστη τιμή του βρέθηκε!\n  i ← i + 1\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `βρέθηκε ← ΨΕΥΔΗΣ\ni ← 1\nΟΣΟ i <= Ν ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ\n  ΑΝ Α[i] = χ ΤΟΤΕ\n    βρέθηκε ← ΑΛΗΘΗΣ\n  ΑΛΛΙΩΣ\n    i ← i + 1\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 3: Εκτύπωση μηνύματος \'Δεν βρέθηκε\' ΜΕΣΑ στον βρόχο',
      description: 'Το μήνυμα αποτυχίας εκτυπώνεται ΜΙΑ φορά ΜΕΤΑ το ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ ελέγχοντας «ΑΝ βρέθηκε», ποτέ μέσα στο ΑΛΛΙΩΣ της ΟΣΟ!',
      badCode: `ΑΝ Α[i] = χ ΤΟΤΕ\n  βρέθηκε ← ΑΛΗΘΗΣ\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Δεν βρέθηκε'  ! Εκτυπώνεται σε κάθε βήμα!\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `! Μετά το ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ:\nΑΝ βρέθηκε ΤΟΤΕ\n  ΓΡΑΨΕ i\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Δεν βρέθηκε'\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 4: Έλεγχος στοιχείου Α[i] στη συνθήκη ΟΣΟ (χωρίς βραχυκύκλωμα)',
      description: 'Στη ΓΛΩΣΣΑ δεν υπάρχει αποτίμηση βραχυκυκλώματος (short-circuit): ακόμη και στη μορφή «ΟΣΟ i <= Ν ΚΑΙ Α[i] <> χ», όταν i = Ν + 1 αξιολογείται και το Α[Ν + 1] προκαλώντας σφάλμα εκτός ορίων! Χρησιμοποιούμε πάντα λογική σημαία (βρέθηκε) και έλεγχο ΑΝ εντός της ΟΣΟ.',
      badCode: `i ← 1\nΟΣΟ i <= Ν ΚΑΙ Α[i] <> χ ΕΠΑΝΑΛΑΒΕ\n  i ← i + 1  ! Σφάλμα Α[Ν+1] αν δεν υπάρχει το χ!\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `βρέθηκε ← ΨΕΥΔΗΣ\ni ← 1\nΟΣΟ i <= Ν ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ\n  ΑΝ Α[i] = χ ΤΟΤΕ\n    βρέθηκε ← ΑΛΗΘΗΣ\n  ΑΛΛΙΩΣ\n    i ← i + 1\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 5: Πρόωρη διακοπή σε ΑΤΑΞΙΝΟΜΗΤΟ πίνακα',
      description: 'Η πρόωρη διακοπή μόλις Α[i] > χ (με σημαία στοπ ← ΑΛΗΘΗΣ) ισχύει ΜΟΝΟ αν ο πίνακας είναι ήδη αύξων ταξινομημένος· αλλιώς σταματά στο 1ο στοιχείο > χ και χάνει το κλειδί.',
      badCode: `! Σε αταξινόμητο Α = [30, 5, 18] με χ = 18:\nΑΝ Α[i] > χ ΤΟΤΕ\n  στοπ ← ΑΛΗΘΗΣ  ! Σταματά στο 30 και χάνει το 18!\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `! ΜΟΝΟ σε αύξοντα ταξινομημένο Α = [5, 18, 30]:\nΟΣΟ i <= Ν ΚΑΙ ΟΧΙ στοπ ΕΠΑΝΑΛΑΒΕ\n  ΑΝ Α[i] = χ ΤΟΤΕ\n    βρέθηκε ← ΑΛΗΘΗΣ\n    στοπ ← ΑΛΗΘΗΣ\n  ΑΛΛΙΩΣ_ΑΝ Α[i] > χ ΤΟΤΕ\n    στοπ ← ΑΛΗΘΗΣ\n  ΑΛΛΙΩΣ\n    i ← i + 1\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
  ],
};
