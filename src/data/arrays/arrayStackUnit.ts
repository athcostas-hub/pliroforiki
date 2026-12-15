import type { ArrayCellStatus, ArrayVisItem, CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { ANIM_DUMMY_PATH } from './arrayHelpers';

function makeStackItems(
  slots: Array<number | string | null>,
  top: number,
  highlightSlot?: number,
  highlightStatus: ArrayCellStatus = 'active',
  forceValueAtSlot?: number
): ArrayVisItem[] {
  return slots.map((val, idx) => {
    const slot = idx + 1;
    let status: ArrayCellStatus = 'default';
    if (highlightSlot === slot) {
      status = highlightStatus;
    } else if (slot > top) {
      status = 'discarded';
    } else if (slot === top) {
      status = 'active';
    }
    const showVal = slot <= top || forceValueAtSlot === slot;
    return {
      id: slot,
      value: val !== null && showVal ? val : '—',
      status,
    };
  });
}

function makeStackStep(opts: {
  lineIndex: number;
  stateKind: SimStep['stateKind'];
  vars: Record<string, string | number>;
  outputs?: string[];
  explanation: string;
  arrayName?: string;
  slots: Array<number | string | null>;
  top: number;
  highlightSlot?: number;
  highlightStatus?: ArrayCellStatus;
  forceValueAtSlot?: number;
  statusText: string;
  target?: number | string;
  opsCount?: number;
}): SimStep {
  const pointers =
    opts.top >= 1 ? [{ label: 'top', index: opts.top, tone: 'sky' as const }] : [];
  return {
    lineIndex: opts.lineIndex,
    stateKind: opts.stateKind,
    activeNodeId: 'node-body',
    condLabel: '',
    path: ANIM_DUMMY_PATH,
    vars: opts.vars,
    outputs: opts.outputs ?? [],
    explanation: opts.explanation,
    arrayState: {
      arrayName: opts.arrayName ?? 'ΣΤ',
      mode: 'stack',
      target: opts.target,
      items: makeStackItems(
        opts.slots,
        opts.top,
        opts.highlightSlot,
        opts.highlightStatus,
        opts.forceValueAtSlot
      ),
      pointers,
      statusText: opts.statusText,
      stats: [
        { label: 'top', value: opts.top },
        { label: 'Χωρητ.', value: opts.slots.length },
        ...(opts.opsCount !== undefined ? [{ label: 'Πράξεις', value: opts.opsCount }] : []),
      ],
    },
  };
}

const STACK_EXAMPLES: CodeExample[] = [
  {
    id: 'stack-push-pop',
    title: 'Κλασικό Push & Pop (LIFO)',
    summary:
      'Αρχικοποίηση top ← 0, τρεις ωθήσεις (Push) και μία απώθηση (Pop): το τελευταίο στοιχείο που μπαίνει βγαίνει πρώτο!',
    inputsSpec: [{ name: 'χ', min: 10, max: 95, step: 5 }],
    presets: [
      { label: 'χ = 40', values: { χ: 40 } },
      { label: 'χ = 75', values: { χ: 75 } },
      { label: 'χ = 15', values: { χ: 15 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Στοίβα_Push_Pop',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΣΤ[6], top, χ, εξ',
      'ΑΡΧΗ',
      '  top ← 0',
      '  ! 3 διαδοχικές ωθήσεις (Push)',
      '  top ← top + 1',
      '  ΣΤ[top] ← 10',
      '  top ← top + 1',
      '  ΣΤ[top] ← 25',
      '  top ← top + 1',
      '  ΣΤ[top] ← χ',
      '  ! Απώθηση (Pop) κορυφής',
      '  ΑΝ top > 0 ΤΟΤΕ',
      '    εξ ← ΣΤ[top]',
      '    top ← top - 1',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ εξ, top',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Δεδομένα', out: 'Αποτέλεσμα' },
    buildSteps(values) {
      const x = Math.trunc(values.χ ?? 40);
      const slots: Array<number | null> = [null, null, null, null, null, null];
      let top = 0;
      const steps: SimStep[] = [
        makeStackStep({
          lineIndex: 4,
          stateKind: 'neutral',
          vars: { top: 0, χ: x, εξ: '-' },
          explanation: 'Αρχικοποίηση: top ← 0. Η στοίβα ΣΤ[6] είναι κενή.',
          slots: [...slots],
          top,
          statusText: 'Άδεια στοίβα (top = 0)',
          opsCount: 0,
        }),
      ];

      const toPush: Array<{ val: number; line: number }> = [
        { val: 10, line: 7 },
        { val: 25, line: 9 },
        { val: x, line: 11 },
      ];
      toPush.forEach((p, idx) => {
        top += 1;
        slots[top - 1] = p.val;
        steps.push(
          makeStackStep({
            lineIndex: p.line,
            stateKind: 'true',
            vars: { top, χ: x, [`ΣΤ[${top}]`]: p.val },
            explanation: `Push(${p.val}): Αύξηση top ← ${top} και τοποθέτηση ΣΤ[${top}] ← ${p.val}.`,
            slots: [...slots],
            top,
            highlightSlot: top,
            highlightStatus: 'found',
            statusText: `Ώθηση ${p.val} στη θέση top = ${top}`,
            opsCount: idx + 1,
          })
        );
      });

      steps.push(
        makeStackStep({
          lineIndex: 13,
          stateKind: 'true',
          vars: { top, χ: x },
          explanation: `Έλεγχος top > 0 (${top} > 0): ΑΛΗΘΗΣ, άρα υπάρχει στοιχείο για εξαγωγή.`,
          slots: [...slots],
          top,
          highlightSlot: top,
          highlightStatus: 'compare',
          statusText: `Έτοιμο για εξαγωγή το ΣΤ[${top}] = ${slots[top - 1]}`,
          opsCount: 3,
        })
      );

      const popped = slots[top - 1] ?? x;
      top -= 1;
      steps.push(
        makeStackStep({
          lineIndex: 15,
          stateKind: 'true',
          vars: { εξ: popped, top },
          explanation: `Pop: εξ ← ΣΤ[${top + 1}] (= ${popped}) και top ← ${top}. Το ${popped} (που μπήκε τελευταίο) βγήκε πρώτο! (Η τιμή ${popped} μένει στη θέση ${top + 1} μέχρι να αντικατασταθεί.)`,
          slots: [...slots],
          top,
          highlightSlot: top + 1,
          highlightStatus: 'swap',
          forceValueAtSlot: top + 1,
          statusText: `Εξαγωγή ${popped} (LIFO) · Νέο top = ${top}`,
          opsCount: 4,
        })
      );

      steps.push(
        makeStackStep({
          lineIndex: 17,
          stateKind: 'true',
          vars: { εξ: popped, top },
          outputs: [`${popped} ${top}`],
          explanation: `ΓΡΑΨΕ εξ, top: Εξήχθη το ${popped} και ο δείκτης κορυφής έμεινε στο ${top}.`,
          slots: [...slots],
          top,
          statusText: `Έξοδος: εξ = ${popped}, top = ${top}`,
          opsCount: 4,
        })
      );
      return steps;
    },
  },
  {
    id: 'stack-overflow',
    title: 'Έλεγχος υπερχείλισης (top = Ν)',
    summary:
      'Πριν κάθε Push ελέγχουμε ΑΝ top < Ν. Αν top = Ν, η στοίβα είναι γεμάτη και αποτρέπεται η υπερχείλιση.',
    inputsSpec: [{ name: 'πλήθος', min: 3, max: 6, step: 1 }],
    presets: [
      { label: 'πλήθος = 5 (γεμάτη!)', values: { πλήθος: 5 } },
      { label: 'πλήθος = 3 (χωράει)', values: { πλήθος: 3 } },
      { label: 'πλήθος = 6 (2 απορρ.)', values: { πλήθος: 6 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Υπερχείλισης',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΣΤ[5], top, i, πλήθος, τιμή',
      'ΑΡΧΗ',
      '  top ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ πλήθος',
      '    τιμή ← i * 15',
      '    ΑΝ top < 5 ΤΟΤΕ',
      '      top ← top + 1',
      '      ΣΤ[top] ← τιμή',
      '    ΑΛΛΙΩΣ',
      '      ΓΡΑΨΕ \'Υπερχείλιση στοίβας!\'',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Δεδομένα', out: 'Κατάσταση' },
    buildSteps(values) {
      const count = Math.max(1, Math.min(8, Math.trunc(values.πλήθος ?? 5)));
      const cap = 5;
      const slots: Array<number | null> = Array(cap).fill(null);
      let top = 0;
      const steps: SimStep[] = [
        makeStackStep({
          lineIndex: 4,
          stateKind: 'neutral',
          vars: { top: 0, Ν: cap, πλήθος: count },
          explanation: `Αρχικοποίηση κενής στοίβας χωρητικότητας Ν = ${cap}. Θα δοκιμάσουμε ${count} ωθήσεις.`,
          slots: [...slots],
          top,
          statusText: `Μέγιστη χωρητικότητα Ν = ${cap}`,
        }),
      ];

      const outs: string[] = [];

      for (let i = 1; i <= count; i++) {
        const val = i * 15;
        const canPush = top < cap;
        steps.push(
          makeStackStep({
            lineIndex: 7,
            stateKind: canPush ? 'true' : 'false',
            vars: { i: i, τιμή: val, top, Ν: cap },
            outputs: [...outs],
            explanation: canPush
              ? `Έλεγχος top < 5 (${top} < 5) → ΑΛΗΘΗΣ: Υπάρχει ελεύθερη θέση.`
              : `Έλεγχος top < 5 (${top} < 5) → ΨΕΥΔΗΣ: Η στοίβα γέμισε!`,
            slots: [...slots],
            top,
            highlightSlot: top >= 1 ? top : undefined,
            highlightStatus: canPush ? 'compare' : 'swap',
            statusText: canPush ? `Ελεύθερος χώρος (top=${top} < 5)` : `Στοίβα γεμάτη (top = ${cap})`,
            target: val,
          })
        );

        if (canPush) {
          top += 1;
          slots[top - 1] = val;
          steps.push(
            makeStackStep({
              lineIndex: 9,
              stateKind: 'true',
              vars: { i: i, top, [`ΣΤ[${top}]`]: val },
              outputs: [...outs],
              explanation: `top ← ${top} και ΣΤ[${top}] ← ${val}.`,
              slots: [...slots],
              top,
              highlightSlot: top,
              highlightStatus: 'found',
              statusText: `Push(${val}) στη θέση ${top}`,
              opsCount: i,
            })
          );
        } else {
          outs.push('Υπερχείλιση στοίβας!');
          steps.push(
            makeStackStep({
              lineIndex: 11,
              stateKind: 'false',
              vars: { i: i, τιμή: val, top },
              outputs: [...outs],
              explanation: `ΑΛΛΙΩΣ: Απόρριψη του ${val} — δεν γίνεται υπέρβαση του ΣΤ[5].`,
              slots: [...slots],
              top,
              highlightSlot: cap,
              highlightStatus: 'compare',
              statusText: `Υπερχείλιση! Απορρίφθηκε το ${val}`,
              opsCount: i,
            })
          );
        }
      }
      return steps;
    },
  },
  {
    id: 'stack-underflow',
    title: 'Έλεγχος υποχείλισης (top = 0)',
    summary:
      'Πριν κάθε Pop ελέγχουμε ΑΝ top > 0. Όταν top = 0, η στοίβα είναι κενή και δεν επιτρέπεται εξαγωγή.',
    inputsSpec: [{ name: 'pop_πλήθος', min: 2, max: 6, step: 1 }],
    presets: [
      { label: '5 εξαγωγές (υποχείλιση)', values: { pop_πλήθος: 5 } },
      { label: '3 εξαγωγές (μένει 1)', values: { pop_πλήθος: 3 } },
      { label: '4 εξαγωγές (αδειάζει)', values: { pop_πλήθος: 4 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Υποχείλισης',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΣΤ[5], top, i, pop_πλήθος, εξ',
      'ΑΡΧΗ',
      '  ! Έστω ΣΤ = [12, 24, 36, 48] με top = 4',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ pop_πλήθος',
      '    ΑΝ top > 0 ΤΟΤΕ',
      '      εξ ← ΣΤ[top]',
      '      top ← top - 1',
      '    ΑΛΛΙΩΣ',
      '      ΓΡΑΨΕ \'Υποχείλιση: άδεια στοίβα\'',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Δεδομένα', out: 'Έλεγχος' },
    buildSteps(values) {
      const pops = Math.max(1, Math.min(7, Math.trunc(values.pop_πλήθος ?? 5)));
      const slots: Array<number | null> = [12, 24, 36, 48, null];
      let top = 4;
      const steps: SimStep[] = [
        makeStackStep({
          lineIndex: 3,
          stateKind: 'neutral',
          vars: { top, pop_πλήθος: pops },
          explanation: 'Αρχική στοίβα με 4 στοιχεία [12, 24, 36, 48] και top = 4.',
          slots: [...slots],
          top,
          statusText: 'Αρχική στοίβα 4 στοιχείων (top = 4)',
        }),
      ];

      const outs: string[] = [];
      for (let i = 1; i <= pops; i++) {
        const hasItem = top > 0;
        steps.push(
          makeStackStep({
            lineIndex: 6,
            stateKind: hasItem ? 'true' : 'false',
            vars: { i: i, top },
            outputs: [...outs],
            explanation: hasItem
              ? `Έλεγχος top > 0 (${top} > 0) → ΑΛΗΘΗΣ: Θα γίνει εξαγωγή του ΣΤ[${top}].`
              : `Έλεγχος top > 0 (0 > 0) → ΨΕΥΔΗΣ: Η στοίβα είναι ήδη άδεια!`,
            slots: [...slots],
            top,
            highlightSlot: hasItem ? top : undefined,
            highlightStatus: 'compare',
            statusText: hasItem ? `Έλεγχος κορυφής top = ${top}` : 'Άδεια στοίβα (top = 0)',
          })
        );

        if (hasItem) {
          const val = slots[top - 1]!;
          top -= 1;
          steps.push(
            makeStackStep({
              lineIndex: 8,
              stateKind: 'true',
              vars: { i: i, εξ: val, top },
              outputs: [...outs],
              explanation: `εξ ← ${val} και top ← ${top}.`,
              slots: [...slots],
              top,
              highlightSlot: top + 1,
              highlightStatus: 'swap',
              forceValueAtSlot: top + 1,
              statusText: `Εξαγωγή ${val} · Νέο top = ${top}`,
              opsCount: i,
            })
          );
        } else {
          outs.push('Υποχείλιση: άδεια στοίβα');
          steps.push(
            makeStackStep({
              lineIndex: 10,
              stateKind: 'false',
              vars: { i: i, top: 0 },
              outputs: [...outs],
              explanation: 'ΑΛΛΙΩΣ: Μήνυμα υποχείλισης — δεν προσπελαύνουμε το ΣΤ[0]!',
              slots: [...slots],
              top,
              statusText: 'Υποχείλιση: η στοίβα είναι άδεια!',
              opsCount: i,
            })
          );
        }
      }
      return steps;
    },
  },
  {
    id: 'stack-peek-print',
    title: 'Κορυφή (Peek) & εμφάνιση από top',
    summary:
      'Ανάγνωση της κορυφής ΣΤ[top] χωρίς εξαγωγή (Peek) και εμφάνιση όλων των στοιχείων από το top έως τη βάση 1.',
    inputsSpec: [{ name: 'κορυφή', min: 10, max: 99, step: 11 }],
    presets: [
      { label: 'κορυφή = 88', values: { κορυφή: 88 } },
      { label: 'κορυφή = 33', values: { κορυφή: 33 } },
      { label: 'κορυφή = 55', values: { κορυφή: 55 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Προσπέλαση_Στοίβας',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΣΤ[6], top, i',
      'ΑΡΧΗ',
      '  ! Στοίβα ΣΤ = [15, 30, 45, 60, 88], top = 5',
      '  ΓΡΑΨΕ \'Κορυφή:\', ΣΤ[top]',
      '  ΓΙΑ i ΑΠΟ top ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -1',
      '    ΓΡΑΨΕ ΣΤ[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (values) => [
      'ΠΡΟΓΡΑΜΜΑ Προσπέλαση_Στοίβας',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΣΤ[6], top, i',
      'ΑΡΧΗ',
      `  ! Στοίβα ΣΤ = [15, 30, 45, 60, ${Math.trunc(values.κορυφή ?? 88)}], top = 5`,
      '  ΓΡΑΨΕ \'Κορυφή:\', ΣΤ[top]',
      '  ΓΙΑ i ΑΠΟ top ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -1',
      '    ΓΡΑΨΕ ΣΤ[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Δεδομένα', out: 'Έξοδος' },
    buildSteps(values) {
      const k = Math.trunc(values.κορυφή ?? 88);
      const slots: Array<number | null> = [15, 30, 45, 60, k, null];
      const top = 5;
      const outs: string[] = [`Κορυφή: ${k}`];
      const steps: SimStep[] = [
        makeStackStep({
          lineIndex: 5,
          stateKind: 'true',
          vars: { top, [`ΣΤ[${top}]`]: k },
          outputs: [...outs],
          explanation: `Peek: Διαβάζουμε το ΣΤ[top] = ${k} ΧΩΡΙΣ να αλλάξει ο δείκτης top (${top}).`,
          slots,
          top,
          highlightSlot: top,
          highlightStatus: 'found',
          statusText: `Κορυφή (Peek) = ${k} στη θέση ${top}`,
        }),
      ];

      const printed: number[] = [];
      for (let i = top; i >= 1; i--) {
        printed.push(slots[i - 1]!);
        outs.push(String(slots[i - 1]!));
        steps.push(
          makeStackStep({
            lineIndex: 7,
            stateKind: 'neutral',
            vars: { top, i: i, [`ΣΤ[${i}]`]: slots[i - 1]! },
            outputs: [...outs],
            explanation: `i = ${i}: Εμφάνιση ΣΤ[${i}] = ${slots[i - 1]} από την κορυφή προς τη βάση.`,
            slots,
            top,
            highlightSlot: i,
            highlightStatus: 'compare',
            statusText: `Ανάγνωση θέσης i = ${i} → ${slots[i - 1]}`,
            opsCount: printed.length,
          })
        );
      }

      steps.push(
        makeStackStep({
          lineIndex: 8,
          stateKind: 'true',
          vars: { top },
          outputs: [...outs],
          explanation: `Τέλος εμφάνισης. Ο δείκτης top παρέμεινε ίσος με ${top}.`,
          slots,
          top,
          statusText: `Εμφανίστηκαν από top προς βάση: [${printed.join(', ')}]`,
        })
      );
      return steps;
    },
  },
  {
    id: 'stack-reverse',
    title: 'Αντιστροφή ακολουθίας (LIFO)',
    summary:
      'Κλασική εφαρμογή στοίβας: ωθούμε τα στοιχεία του πίνακα Α[5] στη στοίβα και με Pop τα γράφουμε στον Β σε αντίστροφη σειρά.',
    inputsSpec: [{ name: 'βάση', min: 1, max: 5, step: 1 }],
    presets: [
      { label: 'βάση = 1 ([1..5])', values: { βάση: 1 } },
      { label: 'βάση = 3 ([3..7])', values: { βάση: 3 } },
      { label: 'βάση = 5 ([5..9])', values: { βάση: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αντιστροφή_Με_Στοίβα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], ΣΤ[5], Β[5], top, i',
      'ΑΡΧΗ',
      '  top ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    top ← top + 1',
      '    ΣΤ[top] ← Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    Β[i] ← ΣΤ[top]',
      '    top ← top - 1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Πίνακας Α', out: 'Αντεστραμμένος Β' },
    buildSteps(values) {
      const b = Math.trunc(values.βάση ?? 1);
      const src = [b, b + 1, b + 2, b + 3, b + 4];
      const slots: Array<number | null> = [null, null, null, null, null];
      const outB: Array<number | string> = ['—', '—', '—', '—', '—'];
      let top = 0;

      const makeWithSecondary = (
        lineIndex: number,
        stateKind: SimStep['stateKind'],
        vars: Record<string, string | number>,
        explanation: string,
        statusText: string,
        highlightSlot?: number,
        highlightStatus?: ArrayCellStatus,
        forceValueAtSlot?: number
      ): SimStep => {
        const base = makeStackStep({
          lineIndex,
          stateKind,
          vars,
          explanation,
          slots: [...slots],
          top,
          highlightSlot,
          highlightStatus,
          forceValueAtSlot,
          statusText,
        });
        base.arrayState!.secondaryArrayName = 'Β';
        base.arrayState!.secondaryItems = outB.map((v, idx) => ({
          id: 101 + idx,
          value: v,
          status: v === '—' ? 'discarded' : 'sorted',
        }));
        return base;
      };

      const steps: SimStep[] = [
        makeWithSecondary(
          4,
          'neutral',
          { top: 0 },
          `Αρχικός πίνακας Α = [${src.join(', ')}]. Εκκίνηση με top ← 0.`,
          `Εισαγωγή Α = [${src.join(', ')}] στη στοίβα`
        ),
      ];

      for (let i = 1; i <= 5; i++) {
        top += 1;
        slots[top - 1] = src[i - 1];
        steps.push(
          makeWithSecondary(
            7,
            'true',
            { i: i, top, [`Α[${i}]`]: src[i - 1] },
            `Push Α[${i}] = ${src[i - 1]} → ΣΤ[${top}] ← ${src[i - 1]}.`,
            `Ώθηση ${src[i - 1]} στη θέση top = ${top}`,
            top,
            'found'
          )
        );
      }

      for (let i = 1; i <= 5; i++) {
        const val = slots[top - 1]!;
        outB[i - 1] = val;
        top -= 1;
        steps.push(
          makeWithSecondary(
            11,
            'true',
            { i: i, [`Β[${i}]`]: val, top },
            `Pop από ΣΤ[${top + 1}] = ${val} → Β[${i}] ← ${val} (top = ${top}).`,
            `Μεταφορά ${val} στο Β[${i}] · Νέο top = ${top}`,
            top + 1,
            'swap',
            top + 1
          )
        );
      }

      steps.push(
        makeWithSecondary(
          13,
          'true',
          { top: 0 },
          `Ολοκληρώθηκε! Α = [${src.join(', ')}] → Β = [${outB.join(', ')}].`,
          `Τελικός αντεστραμμένος Β = [${outB.join(', ')}]`
        )
      );
      return steps;
    },
  },
  {
    id: 'stack-empty-sum',
    title: 'Άδειασμα στοίβας & άθροισμα',
    summary:
      'Επαναληπτική εξαγωγή με ΟΣΟ top > 0 ΕΠΑΝΑΛΑΒΕ για υπολογισμό αθροίσματος όλων των στοιχείων της στοίβας.',
    inputsSpec: [{ name: 'κορυφή', min: 10, max: 50, step: 10 }],
    presets: [
      { label: 'κορυφή = 50', values: { κορυφή: 50 } },
      { label: 'κορυφή = 10', values: { κορυφή: 10 } },
      { label: 'κορυφή = 30', values: { κορυφή: 30 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Με_Άδειασμα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΣΤ[5], top, άθρ, στοιχείο',
      'ΑΡΧΗ',
      '  άθρ ← 0',
      '  ΟΣΟ top > 0 ΕΠΑΝΑΛΑΒΕ',
      '    στοιχείο ← ΣΤ[top]',
      '    top ← top - 1',
      '    άθρ ← άθρ + στοιχείο',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ άθρ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Στοίβα', out: 'Άθροισμα' },
    buildSteps(values) {
      const k = Math.trunc(values.κορυφή ?? 50);
      const slots: Array<number | null> = [15, 25, 35, 45, k];
      let top = 5;
      let sum = 0;

      const steps: SimStep[] = [
        makeStackStep({
          lineIndex: 4,
          stateKind: 'neutral',
          vars: { top, άθρ: 0 },
          explanation: `Αρχική στοίβα [15, 25, 35, 45, ${k}] (top = 5) και άθρ ← 0.`,
          slots: [...slots],
          top,
          statusText: `άθρ = 0, top = ${top}`,
        }),
      ];

      while (top > 0) {
        steps.push(
          makeStackStep({
            lineIndex: 5,
            stateKind: 'true',
            vars: { top, άθρ: sum },
            explanation: `ΟΣΟ top > 0 (${top} > 0) → ΑΛΗΘΗΣ.`,
            slots: [...slots],
            top,
            highlightSlot: top,
            highlightStatus: 'compare',
            statusText: `Έλεγχος top=${top} > 0 (συνέχεια)`,
          })
        );

        const el = slots[top - 1]!;
        top -= 1;
        sum += el;
        steps.push(
          makeStackStep({
            lineIndex: 8,
            stateKind: 'true',
            vars: { στοιχείο: el, top, άθρ: sum },
            explanation: `Pop ${el} (top ← ${top}) και άθρ ← ${sum - el} + ${el} = ${sum}.`,
            slots: [...slots],
            top,
            highlightSlot: top + 1,
            highlightStatus: 'found',
            forceValueAtSlot: top + 1,
            statusText: `Εξαγωγή ${el} → άθρ = ${sum} (top=${top})`,
          })
        );
      }

      steps.push(
        makeStackStep({
          lineIndex: 10,
          stateKind: 'true',
          vars: { top: 0, άθρ: sum },
          outputs: [String(sum)],
          explanation: `top = 0 (τερματισμός ΟΣΟ). ΓΡΑΨΕ άθρ = ${sum}.`,
          slots: [...slots],
          top: 0,
          statusText: `Τέλος: Η στοίβα άδειασε, άθροισμα = ${sum}`,
        })
      );
      return steps;
    },
  },
  {
    id: 'stack-dec-to-bin',
    title: 'Μετατροπή δεκαδικού σε δυαδικό',
    summary:
      'Κλασικό θέμα Πανελλαδικών: αποθηκεύουμε τα υπόλοιπα ν MOD 2 στη στοίβα και με Pop εκτυπώνουμε τα δυαδικά ψηφία!',
    inputsSpec: [{ name: 'ν', min: 5, max: 31, step: 1 }],
    presets: [
      { label: 'ν = 13 (1101)', values: { ν: 13 } },
      { label: 'ν = 22 (10110)', values: { ν: 22 } },
      { label: 'ν = 29 (11101)', values: { ν: 29 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Δεκαδικός_Σε_Δυαδικό',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΣΤ[6], top, ν, bit',
      'ΑΡΧΗ',
      '  top ← 0',
      '  ΟΣΟ ν > 0 ΕΠΑΝΑΛΑΒΕ',
      '    top ← top + 1',
      '    ΣΤ[top] ← ν MOD 2',
      '    ν ← ν DIV 2',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΟΣΟ top > 0 ΕΠΑΝΑΛΑΒΕ',
      '    bit ← ΣΤ[top]',
      '    top ← top - 1',
      '    ΓΡΑΨΕ bit',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Δεκαδικός ν', out: 'Δυαδικό' },
    buildSteps(values) {
      let n = Math.max(1, Math.min(63, Math.trunc(values.ν ?? 13)));
      const origN = n;
      const slots: Array<number | null> = Array(6).fill(null);
      let top = 0;

      const steps: SimStep[] = [
        makeStackStep({
          lineIndex: 4,
          stateKind: 'neutral',
          vars: { ν: n, top: 0 },
          explanation: `Αρχικός δεκαδικός ν = ${n}, top ← 0.`,
          slots: [...slots],
          top,
          statusText: `Μετατροπή ν = ${n} σε δυαδικό (MOD 2 / DIV 2)`,
          target: origN,
        }),
      ];

      while (n > 0) {
        const rem = n % 2;
        const nextN = Math.floor(n / 2);
        top += 1;
        slots[top - 1] = rem;
        steps.push(
          makeStackStep({
            lineIndex: 7,
            stateKind: 'true',
            vars: { ν: n, 'ν MOD 2': rem, 'ν DIV 2': nextN, top },
            explanation: `${n} MOD 2 = ${rem} → Push(${rem}) στη θέση top=${top}, έπειτα ν ← ${nextN}.`,
            slots: [...slots],
            top,
            highlightSlot: top,
            highlightStatus: 'found',
            statusText: `Push bit = ${rem} (από ${n} DIV 2 = ${nextN})`,
            target: origN,
          })
        );
        n = nextN;
      }

      const bits: number[] = [];
      const outs: string[] = [];
      while (top > 0) {
        const bit = slots[top - 1]!;
        bits.push(bit);
        outs.push(String(bit));
        top -= 1;
        steps.push(
          makeStackStep({
            lineIndex: 13,
            stateKind: 'true',
            vars: { bit, top, Δυαδικό: bits.join('') },
            outputs: [...outs],
            explanation: `Pop bit = ${bit} από ΣΤ[${top + 1}] → τρέχον δυαδικό: ${bits.join('')}.`,
            slots: [...slots],
            top,
            highlightSlot: top + 1,
            highlightStatus: 'swap',
            forceValueAtSlot: top + 1,
            statusText: `Εξαγωγή bits με αντίστροφη σειρά: ${bits.join('')}`,
            target: origN,
          })
        );
      }

      steps.push(
        makeStackStep({
          lineIndex: 15,
          stateKind: 'true',
          vars: { ν: origN, Δυαδικό: bits.join('') },
          outputs: [...outs],
          explanation: `Ολοκληρώθηκε: Το ${origN} στο δυαδικό σύστημα είναι ${bits.join('')}.`,
          slots: [...slots],
          top: 0,
          statusText: `Αποτέλεσμα: (${origN}) = ${bits.join('')}`,
          target: origN,
        })
      );
      return steps;
    },
  },
  {
    id: 'stack-brackets',
    title: 'Έλεγχος παρενθέσεων ( ( ) )',
    summary:
      'Κάθε "(" μπαίνει στη στοίβα, κάθε ")" αφαιρεί από τη στοίβα. Έγκυρη παράσταση αν δεν υπάρξει υποχείλιση και τελικά top = 0.',
    inputsSpec: [{ name: 'σενάριο', min: 1, max: 3, step: 1 }],
    presets: [
      { label: '1: ( ( ) ( ) ) ✓', values: { σενάριο: 1 } },
      { label: '2: ( ) ) ( ✕', values: { σενάριο: 2 } },
      { label: '3: ( ( ( ) ✕', values: { σενάριο: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Παρενθέσεων',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: top, i, ν',
      '  ΧΑΡΑΚΤΗΡΕΣ: ΣΤ[6], Π[6]',
      '  ΛΟΓΙΚΕΣ: έγκυρη',
      'ΑΡΧΗ',
      '  top ← 0',
      '  έγκυρη ← ΑΛΗΘΗΣ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
      '    ΑΝ Π[i] = \'(\' ΤΟΤΕ',
      '      top ← top + 1',
      '      ΣΤ[top] ← \'(\'',
      '    ΑΛΛΙΩΣ_ΑΝ Π[i] = \')\' ΤΟΤΕ',
      '      ΑΝ top > 0 ΤΟΤΕ',
      '        top ← top - 1',
      '      ΑΛΛΙΩΣ',
      '        έγκυρη ← ΨΕΥΔΗΣ',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ έγκυρη ΚΑΙ (top = 0)',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Παρενθέσεις', out: 'Έλεγχος' },
    buildSteps(values) {
      const sc = Math.max(1, Math.min(3, Math.trunc(values.σενάριο ?? 1)));
      const expr =
        sc === 1
          ? ['(', '(', ')', '(', ')', ')']
          : sc === 2
            ? ['(', ')', ')', '(']
            : ['(', '(', '(', ')'];
      const slots: Array<string | null> = Array(6).fill(null);
      let top = 0;
      let valid = true;

      const steps: SimStep[] = [
        makeStackStep({
          lineIndex: 7,
          stateKind: 'neutral',
          vars: { ν: expr.length, top: 0, έγκυρη: 'ΑΛΗΘΗΣ', Παράσταση: expr.join(' ') },
          explanation: `Έλεγχος παράστασης «${expr.join(' ')}» (ν = ${expr.length}). Αρχικοποίηση top ← 0.`,
          slots: [...slots],
          top,
          statusText: `Παράσταση: ${expr.join(' ')}`,
        }),
      ];

      for (let i = 1; i <= expr.length; i++) {
        const ch = expr[i - 1];
        if (ch === '(') {
          top += 1;
          slots[top - 1] = '(';
          steps.push(
            makeStackStep({
              lineIndex: 11,
              stateKind: 'true',
              vars: { i: i, 'Π[i]': '(', top, έγκυρη: valid ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
              explanation: `Π[${i}] = '(' → Push '(' στη στοίβα (top ← ${top}).`,
              slots: [...slots],
              top,
              highlightSlot: top,
              highlightStatus: 'found',
              statusText: `Θέση ${i}: Άνοιγμα '(' → Push (top = ${top})`,
            })
          );
        } else {
          if (top > 0) {
            top -= 1;
            steps.push(
              makeStackStep({
                lineIndex: 14,
                stateKind: 'true',
                vars: { i: i, 'Π[i]': ')', top, έγκυρη: valid ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
                explanation: `Π[${i}] = ')' και top > 0 → Κλείνει το ζεύγος, Pop (top ← ${top}).`,
                slots: [...slots],
                top,
                highlightSlot: top + 1,
                highlightStatus: 'swap',
                forceValueAtSlot: top + 1,
                statusText: `Θέση ${i}: Κλείσιμο ')' → Pop (top = ${top})`,
              })
            );
          } else {
            valid = false;
            steps.push(
              makeStackStep({
                lineIndex: 16,
                stateKind: 'false',
                vars: { i: i, 'Π[i]': ')', top: 0, έγκυρη: 'ΨΕΥΔΗΣ' },
                explanation: `Π[${i}] = ')' αλλά top = 0! Περισσεύει δεξιά παρένθεση → έγκυρη ← ΨΕΥΔΗΣ.`,
                slots: [...slots],
                top,
                statusText: `Σφάλμα στη θέση ${i}: ')' χωρίς αντίστοιχο '('!`,
              })
            );
          }
        }
      }

      const ok = valid && top === 0;
      steps.push(
        makeStackStep({
          lineIndex: 20,
          stateKind: ok ? 'true' : 'false',
          vars: { top, έγκυρη: ok ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          outputs: [ok ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'],
          explanation: ok
            ? 'Όλα τα ζεύγη έκλεισαν ισορροπημένα (έγκυρη = ΑΛΗΘΗΣ και top = 0)!'
            : !valid
              ? 'Αποτυχία: βρέθηκε ")" με άδεια στοίβα!'
              : `Αποτυχία: έμειναν ${top} ανοιχτές "(" στη στοίβα (top = ${top} <> 0).`,
          slots: [...slots],
          top,
          statusText: ok ? 'Ισορροπημένες παρενθέσεις ✓' : 'Μη ισορροπημένες παρενθέσεις ✕',
        })
      );
      return steps;
    },
  },
];

export const ARRAY_STACK_UNIT: UnitContent = {
  id: 'array-stack',
  shortTitle: 'Στοίβα (LIFO)',
  title: 'Στοίβα (Stack — LIFO) με Μονοδιάστατο Πίνακα',
  subtitle:
    'Υλοποίηση στοίβας σε πίνακα ΣΤ[Ν] με δείκτη κορυφής top: ώθηση (Push), απώθηση (Pop), έλεγχος υπερχείλισης (top = Ν) / υποχείλισης (top = 0) και κλασικές εφαρμογές LIFO.',
  syntaxTitle: '1. Βασικές Λειτουργίες Στοίβας ΣΤ[Ν] (LIFO)',
  syntaxCode: `! Αρχικοποίηση: top ← 0
! Ώθηση (Push):
ΑΝ top < Ν ΤΟΤΕ
  top ← top + 1
  ΣΤ[top] ← στοιχείο
ΑΛΛΙΩΣ
  ΓΡΑΨΕ 'Υπερχείλιση στοίβας'
ΤΕΛΟΣ_ΑΝ

! Απώθηση (Pop):
ΑΝ top >= 1 ΤΟΤΕ   ! (ισοδύναμα: top > 0)
  στοιχείο ← ΣΤ[top]
  top ← top - 1
ΑΛΛΙΩΣ
  ΓΡΑΨΕ 'Υποχείλιση στοίβας'
ΤΕΛΟΣ_ΑΝ`,
  syntaxDescription:
    'Η Στοίβα ακολουθεί την αρχή LIFO (Last-In, First-Out): το τελευταίο στοιχείο που εισάγεται (Push) στην κορυφή top είναι το πρώτο που εξάγεται (Pop). Όλες οι εισαγωγές και εξαγωγές γίνονται ΜΟΝΟ από το ένα άκρο (top). Μετά από Pop, η παλιά τιμή παραμένει φυσικά στο κελί ΣΤ[top + 1] μέχρι να αντικατασταθεί, γι’ αυτό προσπελαύνουμε μόνο τις ενεργές θέσεις 1..top.',
  secondaryTheory: {
    title: '2. Καταστάσεις & Συνθήκες Ελέγχου Στοίβας ΣΤ[Ν]',
    headers: ['Κατάσταση / Πράξη', 'Συνθήκη στη ΓΛΩΣΣΑ', 'Μεταβολή δείκτη top'],
    rows: [
      { cells: ['Άδεια στοίβα (Υποχείλιση)', 'top = 0', 'Δεν επιτρέπεται Pop (top >= 1 ψευδής)'], monoColumns: [1] },
      { cells: ['Γεμάτη στοίβα (Υπερχείλιση)', 'top = Ν', 'Δεν επιτρέπεται Push (top < Ν ψευδής)'], monoColumns: [1] },
      { cells: ['Εισαγωγή (Push)', 'top < Ν', 'Πρώτα top ← top + 1, μετά ΣΤ[top] ← τιμή'], monoColumns: [1, 2] },
      { cells: ['Εξαγωγή (Pop)', 'top >= 1 (ή top > 0)', 'Πρώτα τιμή ← ΣΤ[top], μετά top ← top - 1'], monoColumns: [1, 2] },
      { cells: ['Κορυφή χωρίς εξαγωγή (Peek)', 'top >= 1 (ή top > 0)', 'Ανάγνωση ΣΤ[top], ο top δεν αλλάζει'], monoColumns: [1, 2] },
      { cells: ['Χρονική πολυπλοκότητα', 'O(1) σε Push / Pop', 'Σταθερός χρόνος ανεξάρτητα από το Ν'], monoColumns: [1] },
    ],
  },
  examples: STACK_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Ανάποδη σειρά εντολών στο Push ή στο Pop',
      description:
        'Στο Push πρέπει ΠΡΩΤΑ να αυξήσουμε τον top και ΜΕΤΑ να γράψουμε στο ΣΤ[top] (αλλιώς χάνεται το προηγούμενο top ή προσπελαύνουμε ΣΤ[0]). Στο Pop ΠΡΩΤΑ διαβάζουμε το ΣΤ[top] και ΜΕΤΑ μειώνουμε τον top.',
      badCode: `! Λάθος Push:
ΣΤ[top] ← χ
top ← top + 1`,
      goodCode: `! Σωστό Push:
top ← top + 1
ΣΤ[top] ← χ`,
    },
    {
      title: 'Παγίδα 2: Έλεγχος top <= Ν στο Push (εκτός ορίων ΣΤ[Ν+1])',
      description:
        'Αν top = Ν, η στοίβα είναι ήδη γεμάτη! Με top <= Ν θα γινόταν top ← Ν + 1 και σφάλμα εκτός ορίων πίνακα.',
      badCode: `ΑΝ top <= Ν ΤΟΤΕ
  top ← top + 1
  ΣΤ[top] ← χ
ΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ top < Ν ΤΟΤΕ
  top ← top + 1
  ΣΤ[top] ← χ
ΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 3: Εξαγωγή (Pop) χωρίς έλεγχο top >= 1 (ή top > 0)',
      description:
        'Αν η στοίβα είναι άδεια (top = 0), η εντολή χ ← ΣΤ[top] επιχειρεί ανάγνωση του ΣΤ[0] που δεν υπάρχει στη ΓΛΩΣΣΑ!',
      badCode: `χ ← ΣΤ[top]
top ← top - 1 ! Αν top=0 -> ΣΤ[0]!`,
      goodCode: `ΑΝ top >= 1 ΤΟΤΕ
  χ ← ΣΤ[top]
  top ← top - 1
ΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 4: Σύγχυση LIFO (Στοίβα) με FIFO (Ουρά)',
      description:
        'Στη Στοίβα (LIFO) βγαίνει πρώτο ό,τι μπήκε ΤΕΛΕΥΤΑΙΟ (από το top), ενώ στην Ουρά (FIFO) βγαίνει πρώτο ό,τι μπήκε ΠΡΩΤΟ (από το front).',
      badCode: `! Λάθος έξοδος από ΣΤ[1]:
ΓΡΑΨΕ ΣΤ[1]`,
      goodCode: `! Σωστή έξοδος κορυφής:
ΓΡΑΨΕ ΣΤ[top]`,
    },
    {
      title: 'Παγίδα 5: Εκκένωση στοίβας με ΓΙΑ αντί για ΟΣΟ top > 0',
      description:
        'Για να αδειάσουμε και να εκτυπώσουμε μια στοίβα, χρησιμοποιούμε ΟΣΟ top > 0 ΕΠΑΝΑΛΑΒΕ (ώστε να ενημερωθεί και ο δείκτης top ← 0), όχι απλή ΓΙΑ χωρίς μείωση του top. Επίσης, μετά το Pop η παλιά τιμή μένει στον πίνακα, γι’ αυτό δεν σαρώνουμε 1..Ν.',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ top
  ΓΡΑΨΕ ΣΤ[i]  ! Λάθος σειρά & αφήνει top <> 0
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΟΣΟ top > 0 ΕΠΑΝΑΛΑΒΕ
  ΓΡΑΨΕ ΣΤ[top]
  top ← top - 1
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
  ],
};
