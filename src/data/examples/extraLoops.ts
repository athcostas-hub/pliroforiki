import type { CodeExample, SimStep } from '../../types/aepp';

const WHILE_LOOP_ENTRY_PATH: [number, number][] = [
  [225, 134],
  [225, 214],
];

const WHILE_LOOP_BACK_PATH: [number, number][] = [
  [225, 358],
  [225, 396],
  [52, 396],
  [52, 167],
  [225, 167],
  [225, 214],
];

const WHILE_LOOP_EXIT_PATH: [number, number][] = [
  [225, 214],
  [398, 214],
  [398, 418],
  [225, 418],
  [225, 458],
];

const REPEAT_ENTRY_PATH: [number, number][] = [
  [225, 134],
  [225, 214],
];

const REPEAT_BACK_PATH: [number, number][] = [
  [225, 352],
  [52, 352],
  [52, 172],
  [225, 172],
  [225, 214],
];

export const EXTRA_WHILE_LOOP_EXAMPLES: CodeExample[] = [
  {
    id: 'factorial-while',
    title: 'Παραγοντικό ν!',
    summary: 'Πολλαπλασιαστική επανάληψη με ΟΣΟ για τον υπολογισμό του ν! (και 0! = 1 με 0 επαναλήψεις).',
    inputsSpec: [{ name: 'ν', min: 0, max: 6, step: 1 }],
    presets: [
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 5', values: { ν: 5 } },
      { label: 'ν = 0', values: { ν: 0 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Παραγοντικό_ΟΣΟ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν, i, π',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  π ← 1',
      '  i ← 1',
      '  ΟΣΟ i <= ν ΕΠΑΝΑΛΑΒΕ',
      '    π ← π * i',
      '    i ← i + 1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ π',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'while-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'π ← 1, i ← 1',
      prepShape: 'rect',
      cond1: 'i <= ν',
      bodyBox: 'π ← π * i',
      bodyShape: 'rect',
      stepBox: 'i ← i + 1',
      stepShape: 'rect',
      out: 'ΓΡΑΨΕ π',
    },
    loopConversions: [
      {
        targetLoop: 'ΓΙΑ',
        title: 'Ισοδύναμο με Δομή ΓΙΑ',
        lines: [
          'ΠΡΟΓΡΑΜΜΑ Παραγοντικό_ΓΙΑ',
          'ΜΕΤΑΒΛΗΤΕΣ',
          '  ΑΚΕΡΑΙΕΣ: ν, i, π',
          'ΑΡΧΗ',
          '  ΔΙΑΒΑΣΕ ν',
          '  π ← 1',
          '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
          '    π ← π * i',
          '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
          '  ΓΡΑΨΕ π',
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
        ],
        note: 'Για ν = 0 η ΓΙΑ δεν εκτελείται καμία φορά και δίνει σωστά 0! = 1.',
        labels: {
          kind: 'for-loop',
          input: 'ΔΙΑΒΑΣΕ ν',
          prepBox: 'π ← 1, i ← 1',
          prepShape: 'rect',
          cond1: 'i <= ν',
          bodyBox: 'π ← π * i',
          bodyShape: 'rect',
          stepBox: 'i ← i + 1 (αυτόματα)',
          stepShape: 'rect',
          out: 'ΓΡΑΨΕ π',
        },
      },
      {
        targetLoop: 'ΜΕΧΡΙΣ_ΟΤΟΥ',
        title: 'Ισοδύναμο με Δομή ΜΕΧΡΙΣ_ΟΤΟΥ',
        lines: [
          'ΠΡΟΓΡΑΜΜΑ Παραγοντικό_ΜΕΧΡΙΣ_ΟΤΟΥ',
          'ΜΕΤΑΒΛΗΤΕΣ',
          '  ΑΚΕΡΑΙΕΣ: ν, i, π',
          'ΑΡΧΗ',
          '  ΔΙΑΒΑΣΕ ν',
          '  π ← 1',
          '  i ← 1',
          '  ΑΝ i <= ν ΤΟΤΕ',
          '    ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
          '      π ← π * i',
          '      i ← i + 1',
          '    ΜΕΧΡΙΣ_ΟΤΟΥ i > ν',
          '  ΤΕΛΟΣ_ΑΝ',
          '  ΓΡΑΨΕ π',
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
        ],
        note: 'Με την ΑΝ i <= ν ΤΟΤΕ αποφεύγεται λάθος για ν = 0, ενώ η συνθήκη i <= ν αντιστρέφεται σε i > ν.',
        labels: {
          kind: 'guarded-repeat-loop',
          input: 'ΔΙΑΒΑΣΕ ν',
          prepBox: 'π ← 1, i ← 1',
          prepShape: 'rect',
          guardCond: 'i <= ν',
          bodyBox: 'π ← π * i',
          bodyShape: 'rect',
          stepBox: 'i ← i + 1',
          stepShape: 'rect',
          cond1: 'i > ν',
          out: 'ΓΡΑΨΕ π',
        },
      },
    ],
    buildSteps(values) {
      const n = Math.max(0, Math.min(6, Math.trunc(values.ν ?? 4)));
      let p = 1;
      let i = 1;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { ν: '?', i: '?', π: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Έναρξη υπολογισμού του παραγοντικού ν!.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { ν: n, i: '?', π: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται το ν = ${n}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { ν: n, i: '?', π: 1 },
          outputs: [],
          explanation: 'π ← 1: Το γινόμενο αρχικοποιείται πάντα στο 1 (ουδέτερο στοιχείο πολλαπλασιασμού).',
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [[225, 134]],
          vars: { ν: n, i: 1, π: 1 },
          outputs: [],
          explanation: 'i ← 1: Αρχικοποιούμε τον μετρητή i στο 1.',
        },
      ];

      let iter = 0;
      let fromLoop = false;

      while (i <= n) {
        iter += 1;
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `Επαν. ${iter}: ΑΛΗΘΗΣ`,
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { ν: n, i: i, π: p },
          outputs: [],
          explanation: `Έλεγχος συνθήκης: ${i} <= ${n} → ΑΛΗΘΗΣ (${iter}η επανάληψη).`,
        });

        const prevP = p;
        p *= i;
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Σώμα`,
          path: [
            [225, 214],
            [225, 298],
          ],
          vars: { ν: n, i: i, π: p },
          outputs: [],
          explanation: `π ← ${prevP} * ${i} = ${p}.`,
        });

        const prevI = i;
        i += 1;
        steps.push({
          lineIndex: 9,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: Μεταβολή`,
          path: [
            [225, 298],
            [225, 358],
          ],
          vars: { ν: n, i: i, π: p },
          outputs: [],
          explanation: `i ← ${prevI} + 1 = ${i}. Επιστροφή στον έλεγχο της ΟΣΟ.`,
        });

        fromLoop = true;
      }

      steps.push(
        {
          lineIndex: 7,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { ν: n, i: i, π: p },
          outputs: [],
          explanation:
            iter === 0
              ? `Έλεγχος συνθήκης: 1 <= ${n} → ΨΕΥΔΗΣ (0 επαναλήψεις — το 0! δίνει σωστά 1).`
              : `Έλεγχος συνθήκης: ${i} <= ${n} → ΨΕΥΔΗΣ (έξοδος μετά από ${iter} επαναλήψεις).`,
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: WHILE_LOOP_EXIT_PATH,
          vars: { ν: n, i: i, π: p },
          outputs: [String(p)],
          explanation: `ΓΡΑΨΕ π: Εμφανίζεται το αποτέλεσμα ${p}.`,
        },
        {
          lineIndex: 12,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 458],
            [225, 508],
          ],
          vars: { ν: n, i: i, π: p },
          outputs: [String(p)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'count-digits-while',
    title: 'Πλήθος Ψηφίων (DIV)',
    summary: 'Μέτρηση ψηφίων με διαδοχική διαίρεση DIV 10 και ανάδειξη της περίπτωσης ν = 0.',
    inputsSpec: [{ name: 'ν', min: 0, max: 9999, step: 1 }],
    presets: [
      { label: 'ν = 482', values: { ν: 482 } },
      { label: 'ν = 7005', values: { ν: 7005 } },
      { label: 'ν = 0', values: { ν: 0 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Πλήθος_Ψηφίων',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν, πλ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  πλ ← 0',
      '  ΟΣΟ ν > 0 ΕΠΑΝΑΛΑΒΕ',
      '    πλ ← πλ + 1',
      '    ν ← ν DIV 10',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'while-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'πλ ← 0',
      prepShape: 'rect',
      cond1: 'ν > 0',
      bodyBox: 'πλ ← πλ + 1',
      bodyShape: 'rect',
      stepBox: 'ν ← ν DIV 10',
      stepShape: 'rect',
      out: 'ΓΡΑΨΕ πλ',
    },
    buildSteps(values) {
      let n = Math.max(0, Math.min(9999, Math.trunc(values.ν ?? 482)));
      let count = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { ν: '?', πλ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Έναρξη μέτρησης ψηφίων θετικού ακεραίου.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { ν: n, πλ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται ο αριθμός ν = ${n}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { ν: n, πλ: 0 },
          outputs: [],
          explanation: 'πλ ← 0: Αρχικοποιούμε τον μετρητή ψηφίων στο 0.',
        },
      ];

      let iter = 0;
      let fromLoop = false;

      while (n > 0) {
        iter += 1;
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `Επαν. ${iter}: ΑΛΗΘΗΣ`,
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { ν: n, πλ: count },
          outputs: [],
          explanation: `Έλεγχος συνθήκης: ${n} > 0 → ΑΛΗΘΗΣ (${iter}ο ψηφίο).`,
        });

        count += 1;
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Σώμα`,
          path: [
            [225, 214],
            [225, 298],
          ],
          vars: { ν: n, πλ: count },
          outputs: [],
          explanation: `πλ ← ${count}: Καταμετράται ένα ακόμη ψηφίο (τελευταίο ψηφίο ${n % 10}).`,
        });

        const prevN = n;
        n = Math.trunc(n / 10);
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: Αποκοπή`,
          path: [
            [225, 298],
            [225, 358],
          ],
          vars: { ν: n, πλ: count },
          outputs: [],
          explanation: `ν ← ${prevN} DIV 10 = ${n}. Αφαιρείται το δεξιότερο ψηφίο.`,
        });

        fromLoop = true;
      }

      steps.push(
        {
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { ν: n, πλ: count },
          outputs: [],
          explanation:
            iter === 0
              ? 'Παγίδα! Για ν = 0 η συνθήκη 0 > 0 είναι εξαρχής ΨΕΥΔΗΣ (γι’ αυτό για 0 προτιμάται η ΜΕΧΡΙΣ_ΟΤΟΥ).'
              : `Έλεγχος συνθήκης: 0 > 0 → ΨΕΥΔΗΣ (τέλος μετά από ${iter} ψηφία).`,
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: WHILE_LOOP_EXIT_PATH,
          vars: { ν: n, πλ: count },
          outputs: [String(count)],
          explanation: `ΓΡΑΨΕ πλ: Εμφανίζεται πλήθος ψηφίων = ${count}.`,
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 458],
            [225, 508],
          ],
          vars: { ν: n, πλ: count },
          outputs: [String(count)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'euclid-gcd',
    title: 'ΜΚΔ Ευκλείδη (MOD)',
    summary: 'Κλασικός αλγόριθμος του Ευκλείδη για τον Μέγιστο Κοινό Διαιρέτη δύο αριθμών.',
    inputsSpec: [
      { name: 'α', min: 1, max: 120, step: 1 },
      { name: 'β', min: 0, max: 120, step: 1 },
    ],
    presets: [
      { label: 'α = 48, β = 18', values: { α: 48, β: 18 } },
      { label: 'α = 35, β = 15', values: { α: 35, β: 15 } },
      { label: 'α = 17, β = 5', values: { α: 17, β: 5 } },
      { label: 'α = 12, β = 0', values: { α: 12, β: 0 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ ΜΚΔ_Ευκλείδη',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α, β, υπ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ α, β',
      '  υπ ← 0',
      '  ΟΣΟ β <> 0 ΕΠΑΝΑΛΑΒΕ',
      '    υπ ← α MOD β',
      '    α ← β',
      '    β ← υπ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ α',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'while-loop',
      input: 'ΔΙΑΒΑΣΕ α, β',
      prepBox: 'υπ ← 0',
      prepShape: 'rect',
      cond1: 'β <> 0',
      bodyBox: 'υπ ← α MOD β',
      bodyShape: 'rect',
      stepBox: 'α ← β, β ← υπ',
      stepShape: 'rect',
      out: 'ΓΡΑΨΕ α',
    },
    buildSteps(values) {
      let a = Math.max(1, Math.min(120, Math.trunc(values.α ?? 48)));
      let b = Math.max(0, Math.min(120, Math.trunc(values.β ?? 18)));
      let rem = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { α: '?', β: '?', υπ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Έναρξη εύρεσης ΜΚΔ με διαδοχικές ευκλείδειες διαιρέσεις.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { α: a, β: b, υπ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ α, β: Εισάγονται α = ${a} και β = ${b}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { α: a, β: b, υπ: 0 },
          outputs: [],
          explanation: 'υπ ← 0: Αρχικοποιούμε τη βοηθητική μεταβλητή υπολοίπου υπ.',
        },
      ];

      let iter = 0;
      let fromLoop = false;

      while (b !== 0 && iter < 25) {
        iter += 1;
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `Επαν. ${iter}: ΑΛΗΘΗΣ`,
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { α: a, β: b, υπ: rem },
          outputs: [],
          explanation: `Έλεγχος συνθήκης: ${b} <> 0 → ΑΛΗΘΗΣ (συνεχίζουμε τη διαίρεση).`,
        });

        rem = a % b;
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Υπόλοιπο`,
          path: [
            [225, 214],
            [225, 298],
          ],
          vars: { α: a, β: b, υπ: rem },
          outputs: [],
          explanation: `υπ ← ${a} MOD ${b} = ${rem}.`,
        });

        a = b;
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: Μετάθεση`,
          path: [
            [225, 298],
            [225, 358],
          ],
          vars: { α: a, β: b, υπ: rem },
          outputs: [],
          explanation: `α ← β: Ο προηγούμενος διαιρέτης (${b}) γίνεται ο νέος α.`,
        });

        b = rem;
        steps.push({
          lineIndex: 9,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: Μετάθεση`,
          path: [[225, 358]],
          vars: { α: a, β: b, υπ: rem },
          outputs: [],
          explanation: `β ← υπ: Το υπόλοιπο (${rem}) γίνεται ο νέος β. Επιστροφή στην ΟΣΟ.`,
        });

        fromLoop = true;
      }

      steps.push(
        {
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { α: a, β: b, υπ: rem },
          outputs: [],
          explanation: `Έλεγχος συνθήκης: ${b} <> 0 → ΨΕΥΔΗΣ. Όταν β = 0, ο ΜΚΔ βρίσκεται στη μεταβλητή α (${a}).`,
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: WHILE_LOOP_EXIT_PATH,
          vars: { α: a, β: b, υπ: rem },
          outputs: [String(a)],
          explanation: `ΓΡΑΨΕ α: Εμφανίζεται ο ΜΚΔ = ${a}.`,
        },
        {
          lineIndex: 12,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 458],
            [225, 508],
          ],
          vars: { α: a, β: b, υπ: rem },
          outputs: [String(a)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'savings-goal',
    title: 'Αποταμίευση Στόχου',
    summary: 'Μέτρηση εβδομάδων μέχρι το αποταμιευμένο ποσό να φτάσει ή να ξεπεράσει τα 100€.',
    inputsSpec: [{ name: 'π', min: 15, max: 120, step: 5 }],
    presets: [
      { label: 'π = 30', values: { π: 30 } },
      { label: 'π = 25', values: { π: 25 } },
      { label: 'π = 110', values: { π: 110 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αποταμίευση_Στόχου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: π, ποσό, εβδ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ π',
      '  ποσό ← 0',
      '  εβδ ← 0',
      '  ΟΣΟ ποσό < 100 ΕΠΑΝΑΛΑΒΕ',
      '    ποσό ← ποσό + π',
      '    εβδ ← εβδ + 1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ εβδ, ποσό',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'while-loop',
      input: 'ΔΙΑΒΑΣΕ π',
      prepBox: 'ποσό ← 0, εβδ ← 0',
      prepShape: 'rect',
      cond1: 'ποσό < 100',
      bodyBox: 'ποσό ← ποσό + π',
      bodyShape: 'rect',
      stepBox: 'εβδ ← εβδ + 1',
      stepShape: 'rect',
      out: 'ΓΡΑΨΕ εβδ, ποσό',
    },
    buildSteps(values) {
      const p = Math.max(15, Math.min(120, Math.trunc(values.π ?? 30)));
      let poso = 0;
      let weeks = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { π: '?', ποσό: '?', εβδ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Έναρξη υπολογισμού εβδομάδων αποταμίευσης για στόχο 100€.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { π: p, ποσό: '?', εβδ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ π: Εβδομαδιαία αποταμίευση π = ${p}€.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { π: p, ποσό: 0, εβδ: '?' },
          outputs: [],
          explanation: 'ποσό ← 0: Ξεκινάμε με 0€ στον κουμπαρά.',
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [[225, 134]],
          vars: { π: p, ποσό: 0, εβδ: 0 },
          outputs: [],
          explanation: 'εβδ ← 0: Μηδενίζουμε τον μετρητή εβδομάδων.',
        },
      ];

      let iter = 0;
      let fromLoop = false;

      while (poso < 100 && iter < 15) {
        iter += 1;
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `Επαν. ${iter}: ΑΛΗΘΗΣ`,
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { π: p, ποσό: poso, εβδ: weeks },
          outputs: [],
          explanation: `Έλεγχος συνθήκης: ${poso} < 100 → ΑΛΗΘΗΣ (δεν φτάσαμε ακόμα τα 100€).`,
        });

        const prevPoso = poso;
        poso += p;
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Αύξηση`,
          path: [
            [225, 214],
            [225, 298],
          ],
          vars: { π: p, ποσό: poso, εβδ: weeks },
          outputs: [],
          explanation: `ποσό ← ${prevPoso} + ${p} = ${poso}€.`,
        });

        weeks += 1;
        steps.push({
          lineIndex: 9,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: Εβδομάδα`,
          path: [
            [225, 298],
            [225, 358],
          ],
          vars: { π: p, ποσό: poso, εβδ: weeks },
          outputs: [],
          explanation: `εβδ ← ${weeks}: Ολοκληρώθηκε η ${weeks}η εβδομάδα.`,
        });

        fromLoop = true;
      }

      steps.push(
        {
          lineIndex: 7,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { π: p, ποσό: poso, εβδ: weeks },
          outputs: [],
          explanation: `Έλεγχος συνθήκης: ${poso} < 100 → ΨΕΥΔΗΣ (ο στόχος επιτεύχθηκε σε ${weeks} ${
            weeks === 1 ? 'εβδομάδα' : 'εβδομάδες'
          }).`,
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: WHILE_LOOP_EXIT_PATH,
          vars: { π: p, ποσό: poso, εβδ: weeks },
          outputs: [`${weeks} ${poso}`],
          explanation: `ΓΡΑΨΕ εβδ, ποσό: Εμφανίζονται ${weeks} εβδομάδες και τελικό ποσό ${poso}€.`,
        },
        {
          lineIndex: 12,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 458],
            [225, 508],
          ],
          vars: { π: p, ποσό: poso, εβδ: weeks },
          outputs: [`${weeks} ${poso}`],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'div-by-sub',
    title: 'Διαίρεση με Αφαίρεση',
    summary: 'Εύρεση πηλίκου και υπολοίπου ακέραιας διαίρεσης α DIV β χωρίς τους τελεστές DIV/MOD.',
    inputsSpec: [
      { name: 'α', min: 0, max: 40, step: 1 },
      { name: 'β', min: 1, max: 15, step: 1 },
    ],
    presets: [
      { label: 'α = 17, β = 5', values: { α: 17, β: 5 } },
      { label: 'α = 18, β = 6', values: { α: 18, β: 6 } },
      { label: 'α = 3, β = 5', values: { α: 3, β: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Διαίρεση_με_Αφαίρεση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α, β, π',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ α, β',
      '  π ← 0',
      '  ΟΣΟ α >= β ΕΠΑΝΑΛΑΒΕ',
      '    α ← α - β',
      '    π ← π + 1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ π, α',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'while-loop',
      input: 'ΔΙΑΒΑΣΕ α, β',
      prepBox: 'π ← 0',
      prepShape: 'rect',
      cond1: 'α >= β',
      bodyBox: 'α ← α - β',
      bodyShape: 'rect',
      stepBox: 'π ← π + 1',
      stepShape: 'rect',
      out: 'ΓΡΑΨΕ π, α',
    },
    buildSteps(values) {
      let a = Math.max(0, Math.min(40, Math.trunc(values.α ?? 17)));
      const b = Math.max(1, Math.min(15, Math.trunc(values.β ?? 5)));
      let q = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { α: '?', β: '?', π: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Υπολογισμός ακέραιου πηλίκου π και υπολοίπου α με διαδοχικές αφαιρέσεις.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { α: a, β: b, π: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ α, β: Διαιρετέος α = ${a}, διαιρέτης β = ${b}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { α: a, β: b, π: 0 },
          outputs: [],
          explanation: 'π ← 0: Αρχικοποιούμε το πηλίκο π στο 0.',
        },
      ];

      let iter = 0;
      let fromLoop = false;

      while (a >= b && iter < 40) {
        iter += 1;
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `Επαν. ${iter}: ΑΛΗΘΗΣ`,
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { α: a, β: b, π: q },
          outputs: [],
          explanation: `Έλεγχος συνθήκης: ${a} >= ${b} → ΑΛΗΘΗΣ (χωράει άλλη μία αφαίρεση).`,
        });

        const prevA = a;
        a -= b;
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Αφαίρεση`,
          path: [
            [225, 214],
            [225, 298],
          ],
          vars: { α: a, β: b, π: q },
          outputs: [],
          explanation: `α ← ${prevA} - ${b} = ${a}.`,
        });

        q += 1;
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: Πηλίκο`,
          path: [
            [225, 298],
            [225, 358],
          ],
          vars: { α: a, β: b, π: q },
          outputs: [],
          explanation: `π ← ${q}: Αυξάνουμε το πηλίκο κατά 1.`,
        });

        fromLoop = true;
      }

      steps.push(
        {
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { α: a, β: b, π: q },
          outputs: [],
          explanation: `Έλεγχος συνθήκης: ${a} >= ${b} → ΨΕΥΔΗΣ. Σταματάμε: πηλίκο π = ${q}, υπόλοιπο α = ${a}.`,
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: WHILE_LOOP_EXIT_PATH,
          vars: { α: a, β: b, π: q },
          outputs: [`${q} ${a}`],
          explanation: `ΓΡΑΨΕ π, α: Εκτυπώνονται το πηλίκο ${q} και το υπόλοιπο ${a}.`,
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 458],
            [225, 508],
          ],
          vars: { α: a, β: b, π: q },
          outputs: [`${q} ${a}`],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'boat-capacity-while',
    title: 'Διπλό Όριο Χωρητικότητας',
    summary: 'Επιβίβαση οχημάτων με ταυτόχρονο διπλό περιορισμό χωρητικότητας: ΟΣΟ σα + αυτ <= 30 ΚΑΙ σμ + μοτο <= 50.',
    inputsSpec: [
      { name: 'αυτ', min: 5, max: 20, step: 5 },
      { name: 'μοτο', min: 10, max: 30, step: 5 },
    ],
    presets: [
      { label: 'αυτ = 10, μοτο = 15', values: { αυτ: 10, μοτο: 15 } },
      { label: 'αυτ = 15, μοτο = 20', values: { αυτ: 15, μοτο: 20 } },
      { label: 'αυτ = 20, μοτο = 25', values: { αυτ: 20, μοτο: 25 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Πλοίο_Χωρητικότητα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: αυτ, μοτο, σα, σμ, δρ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ αυτ, μοτο',
      '  σα ← 0',
      '  σμ ← 0',
      '  δρ ← 0',
      '  ΟΣΟ σα + αυτ <= 30 ΚΑΙ σμ + μοτο <= 50 ΕΠΑΝΑΛΑΒΕ',
      '    σα ← σα + αυτ',
      '    σμ ← σμ + μοτο',
      '    δρ ← δρ + 1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ δρ, σα, σμ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'while-loop',
      input: 'ΔΙΑΒΑΣΕ αυτ, μοτο',
      prepBox: 'σα ← 0, σμ ← 0, δρ ← 0',
      prepShape: 'rect',
      cond1: 'σα+αυτ<=30\nΚΑΙ σμ+μοτο<=50',
      bodyBox: 'σα ← σα + αυτ, σμ ← σμ + μοτο',
      bodyShape: 'rect',
      stepBox: 'δρ ← δρ + 1',
      stepShape: 'rect',
      out: 'ΓΡΑΨΕ δρ, σα, σμ',
    },
    buildSteps(values) {
      const a = Math.max(5, Math.min(20, Math.trunc(values.αυτ ?? 10)));
      const m = Math.max(10, Math.min(30, Math.trunc(values.μοτο ?? 15)));
      let sa = 0;
      let sm = 0;
      let trips = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { αυτ: '?', μοτο: '?', σα: '?', σμ: '?', δρ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Έλεγχος διπλού περιορισμού χωρητικότητας (<= 30 αυτοκίνητα ΚΑΙ <= 50 μοτοσικλέτες).',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24], [225, 78]],
          vars: { αυτ: a, μοτο: m, σα: '?', σμ: '?', δρ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ αυτ = ${a}, μοτο = ${m} ανά δρομολόγιο/κύμα επιβίβασης.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [[225, 78], [225, 134]],
          vars: { αυτ: a, μοτο: m, σα: 0, σμ: 0, δρ: 0 },
          outputs: [],
          explanation: 'Μηδενισμός αθροιστών σα, σμ και μετρητή δρ.',
        },
      ];

      let fromLoop = false;
      while (sa + a <= 30 && sm + m <= 50 && trips < 10) {
        trips += 1;
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `Κύμα ${trips}: ΑΛΗΘΗΣ`,
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { σα: sa, σμ: sm, δρ: trips - 1 },
          outputs: [],
          explanation: `${sa + a} <= 30 ΚΑΙ ${sm + m} <= 50 → ΑΛΗΘΗΣ! Χωράει η επόμενη ομάδα.`,
        });
        sa += a;
        sm += m;
        steps.push({
          lineIndex: 9,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: 'Ενημέρωση φορτίου',
          path: [[225, 214], [225, 298]],
          vars: { σα: sa, σμ: sm, δρ: trips - 1 },
          outputs: [],
          explanation: `σα ← ${sa}, σμ ← ${sm}.`,
        });
        steps.push({
          lineIndex: 11,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `δρ ← ${trips}`,
          path: [[225, 298], [225, 358]],
          vars: { σα: sa, σμ: sm, δρ: trips },
          outputs: [],
          explanation: `δρ ← ${trips}. Επιστροφή στον έλεγχο και των δύο ορίων.`,
        });
        fromLoop = true;
      }

      const failReason =
        sa + a > 30 && sm + m > 50
          ? `σα+${a}=${sa + a}>30 ΚΑΙ σμ+${m}=${sm + m}>50`
          : sa + a > 30
            ? `σα+${a}=${sa + a} > 30 (υπέρβαση αυτοκινήτων)`
            : `σμ+${m}=${sm + m} > 50 (υπέρβαση μοτοσικλετών)`;

      steps.push(
        {
          lineIndex: 8,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { σα: sa, σμ: sm, δρ: trips },
          outputs: [],
          explanation: `ΨΕΥΔΗΣ επειδή ${failReason}: τερματισμός της ΟΣΟ (στην αντίστοιχη ΜΕΧΡΙΣ_ΟΤΟΥ το ΚΑΙ γίνεται Ή!).`,
        },
        {
          lineIndex: 13,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: WHILE_LOOP_EXIT_PATH,
          vars: { σα: sa, σμ: sm, δρ: trips },
          outputs: [`${trips} ${sa} ${sm}`],
          explanation: `ΓΡΑΨΕ ${trips}, ${sa}, ${sm}: Επιβιβάστηκαν ${trips} ομάδες (${sa} αυτ., ${sm} μοτο).`,
        },
        {
          lineIndex: 14,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [[225, 458], [225, 508]],
          vars: { σα: sa, σμ: sm, δρ: trips },
          outputs: [`${trips} ${sa} ${sm}`],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
        }
      );

      return steps;
    },
    loopConversions: [
      {
        targetLoop: 'ΜΕΧΡΙΣ_ΟΤΟΥ',
        title: 'Ισοδύναμο με Δομή ΜΕΧΡΙΣ_ΟΤΟΥ (με Ή)',
        lines: [
          'ΠΡΟΓΡΑΜΜΑ Πλοίο_ΜΕΧΡΙΣ_ΟΤΟΥ',
          'ΜΕΤΑΒΛΗΤΕΣ',
          '  ΑΚΕΡΑΙΕΣ: αυτ, μοτο, σα, σμ, δρ',
          'ΑΡΧΗ',
          '  ΔΙΑΒΑΣΕ αυτ, μοτο',
          '  σα ← 0',
          '  σμ ← 0',
          '  δρ ← 0',
          '  ΑΝ αυτ <= 30 ΚΑΙ μοτο <= 50 ΤΟΤΕ',
          '    ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
          '      σα ← σα + αυτ',
          '      σμ ← σμ + μοτο',
          '      δρ ← δρ + 1',
          '    ΜΕΧΡΙΣ_ΟΤΟΥ (σα + αυτ > 30) Ή (σμ + μοτο > 50)',
          '  ΤΕΛΟΣ_ΑΝ',
          '  ΓΡΑΨΕ δρ, σα, σμ',
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
        ],
        note: 'Αντιστρέφοντας τη συνθήκη συνέχισης (<= ΚΑΙ <=), η συνθήκη τερματισμού στη ΜΕΧΡΙΣ_ΟΤΟΥ γίνεται (> Ή >): αρκεί να γεμίσει έστω ένα από τα δύο!',
        labels: {
          kind: 'guarded-repeat-loop',
          input: 'ΔΙΑΒΑΣΕ αυτ, μοτο',
          prepBox: 'σα ← 0, σμ ← 0, δρ ← 0',
          prepShape: 'rect',
          guardCond: 'αυτ<=30 ΚΑΙ\nμοτο<=50',
          bodyBox: 'σα ← σα + αυτ, σμ ← σμ + μοτο',
          bodyShape: 'rect',
          stepBox: 'δρ ← δρ + 1',
          stepShape: 'rect',
          cond1: 'σα+αυτ>30 Ή\nσμ+μοτο>50',
          out: 'ΓΡΑΨΕ δρ, σα, σμ',
        },
      },
    ],
  },
];

export const EXTRA_REPEAT_LOOP_EXAMPLES: CodeExample[] = [
  {
    id: 'repeat-factorial',
    title: 'Παραγοντικό ν!',
    summary: 'Υπολογισμός του ν! με βρόχο μετελέγχου ΜΕΧΡΙΣ_ΟΤΟΥ i > ν (για ν >= 1).',
    inputsSpec: [{ name: 'ν', min: 1, max: 6, step: 1 }],
    presets: [
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 5', values: { ν: 5 } },
      { label: 'ν = 1', values: { ν: 1 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Παραγοντικό_ΜΕΧΡΙΣ_ΟΤΟΥ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν, i, π',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  π ← 1',
      '  i ← 1',
      '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
      '    π ← π * i',
      '    i ← i + 1',
      '  ΜΕΧΡΙΣ_ΟΤΟΥ i > ν',
      '  ΓΡΑΨΕ π',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'repeat-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'π ← 1, i ← 1',
      prepShape: 'rect',
      bodyBox: 'π ← π * i',
      bodyShape: 'rect',
      stepBox: 'i ← i + 1',
      stepShape: 'rect',
      cond1: 'i > ν',
      out: 'ΓΡΑΨΕ π',
    },
    loopConversions: [
      {
        targetLoop: 'ΟΣΟ',
        title: 'Ισοδύναμο με Δομή ΟΣΟ',
        lines: [
          'ΠΡΟΓΡΑΜΜΑ Παραγοντικό_ΟΣΟ',
          'ΜΕΤΑΒΛΗΤΕΣ',
          '  ΑΚΕΡΑΙΕΣ: ν, i, π',
          'ΑΡΧΗ',
          '  ΔΙΑΒΑΣΕ ν',
          '  π ← 1',
          '  i ← 1',
          '  ΟΣΟ i <= ν ΕΠΑΝΑΛΑΒΕ',
          '    π ← π * i',
          '    i ← i + 1',
          '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
          '  ΓΡΑΨΕ π',
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
        ],
        note: 'Η ΟΣΟ χρησιμοποιεί την αντίστροφη συνθήκη (i <= ν) και καλύπτει σωστά και το ν = 0 (0! = 1).',
        labels: {
          kind: 'while-loop',
          input: 'ΔΙΑΒΑΣΕ ν',
          prepBox: 'π ← 1, i ← 1',
          prepShape: 'rect',
          cond1: 'i <= ν',
          bodyBox: 'π ← π * i',
          bodyShape: 'rect',
          stepBox: 'i ← i + 1',
          stepShape: 'rect',
          out: 'ΓΡΑΨΕ π',
        },
      },
    ],
    buildSteps(values) {
      const n = Math.max(1, Math.min(6, Math.trunc(values.ν ?? 4)));
      let p = 1;
      let i = 1;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { ν: '?', i: '?', π: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Υπολογισμός παραγοντικού ν! με δομή μετελέγχου.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { ν: n, i: '?', π: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται το ν = ${n}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { ν: n, i: '?', π: 1 },
          outputs: [],
          explanation: 'π ← 1: Αρχικοποίηση του γινομένου στο 1.',
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [[225, 134]],
          vars: { ν: n, i: 1, π: 1 },
          outputs: [],
          explanation: 'i ← 1: Ο μετρητής i ξεκινά από 1 και μπαίνουμε στο σώμα χωρίς έλεγχο.',
        },
      ];

      let iter = 0;
      let fromLoop = false;

      do {
        iter += 1;
        const prevP = p;
        p *= i;
        steps.push({
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Σώμα`,
          path: fromLoop ? REPEAT_BACK_PATH : REPEAT_ENTRY_PATH,
          vars: { ν: n, i: i, π: p },
          outputs: [],
          explanation: `π ← ${prevP} * ${i} = ${p}.`,
        });

        const prevI = i;
        i += 1;
        steps.push({
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: Μεταβολή`,
          path: [
            [225, 214],
            [225, 274],
          ],
          vars: { ν: n, i: i, π: p },
          outputs: [],
          explanation: `i ← ${prevI} + 1 = ${i}.`,
        });

        const stopNow = i > n;
        steps.push({
          lineIndex: 10,
          stateKind: stopNow ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: stopNow ? 'Συνθήκη: ΑΛΗΘΗΣ (Τέλος)' : `Επαν. ${iter}: ΨΕΥΔΗΣ`,
          path: [
            [225, 274],
            [225, 352],
          ],
          vars: { ν: n, i: i, π: p },
          outputs: [],
          explanation: stopNow
            ? `Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: ${i} > ${n} → ΑΛΗΘΗΣ (τερματισμός βρόχου).`
            : `Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: ${i} > ${n} → ΨΕΥΔΗΣ (ο βρόχος επαναλαμβάνεται).`,
        });

        fromLoop = true;
      } while (!(i > n) && iter < 12);

      steps.push(
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [
            [225, 352],
            [225, 456],
          ],
          vars: { ν: n, i: i, π: p },
          outputs: [String(p)],
          explanation: `ΓΡΑΨΕ π: Εμφανίζεται το αποτέλεσμα ${p}.`,
        },
        {
          lineIndex: 12,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 456],
            [225, 508],
          ],
          vars: { ν: n, i: i, π: p },
          outputs: [String(p)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'repeat-halving',
    title: 'Υποδιπλασιασμός (<= 1)',
    summary: 'Μέτρηση υποδιπλασιασμών μέχρι το x <= 1 (προσοχή: για x = 1 εκτελείται 1 φορά!).',
    inputsSpec: [{ name: 'x', min: 1, max: 64, step: 1 }],
    presets: [
      { label: 'x = 16', values: { x: 16 } },
      { label: 'x = 10', values: { x: 10 } },
      { label: 'x = 1', values: { x: 1 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Υποδιπλασιασμός_Μέχρι_1',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: x',
      '  ΑΚΕΡΑΙΕΣ: β',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ x',
      '  β ← 0',
      '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
      '    x ← x / 2',
      '    β ← β + 1',
      '  ΜΕΧΡΙΣ_ΟΤΟΥ x <= 1',
      '  ΓΡΑΨΕ β',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'repeat-loop',
      input: 'ΔΙΑΒΑΣΕ x',
      prepBox: 'β ← 0',
      prepShape: 'rect',
      bodyBox: 'x ← x / 2',
      bodyShape: 'rect',
      stepBox: 'β ← β + 1',
      stepShape: 'rect',
      cond1: 'x <= 1',
      out: 'ΓΡΑΨΕ β',
    },
    buildSteps(values) {
      let x = Math.max(1, Math.min(64, Number(values.x ?? 16)));
      const initialX = x;
      let stepsCount = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { x: '?', β: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Μέτρηση πόσες φορές υποδιπλασιάζεται το x μέχρι να γίνει <= 1.',
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { x, β: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ x: Αρχική τιμή x = ${x}.`,
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { x, β: 0 },
          outputs: [],
          explanation: 'β ← 0: Μηδενίζουμε τον μετρητή βημάτων β.',
        },
      ];

      let iter = 0;
      let fromLoop = false;

      do {
        iter += 1;
        const prevX = x;
        x = Number((x / 2).toFixed(3));
        steps.push({
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Διαίρεση`,
          path: fromLoop ? REPEAT_BACK_PATH : REPEAT_ENTRY_PATH,
          vars: { x, β: stepsCount },
          outputs: [],
          explanation: `x ← ${prevX} / 2 = ${x}.`,
        });

        stepsCount += 1;
        steps.push({
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: Βήμα`,
          path: [
            [225, 214],
            [225, 274],
          ],
          vars: { x, β: stepsCount },
          outputs: [],
          explanation: `β ← ${stepsCount}: Καταγράφηκε ο ${stepsCount}ος υποδιπλασιασμός.`,
        });

        const stopNow = x <= 1;
        steps.push({
          lineIndex: 10,
          stateKind: stopNow ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: stopNow ? 'Συνθήκη: ΑΛΗΘΗΣ (Τέλος)' : `Επαν. ${iter}: ΨΕΥΔΗΣ`,
          path: [
            [225, 274],
            [225, 352],
          ],
          vars: { x, β: stepsCount },
          outputs: [],
          explanation: stopNow
            ? `Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: ${x} <= 1 → ΑΛΗΘΗΣ (τερματισμός).`
            : `Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: ${x} <= 1 → ΨΕΥΔΗΣ (συνεχίζουμε).`,
        });

        fromLoop = true;
      } while (!(x <= 1) && iter < 12);

      steps.push(
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [
            [225, 352],
            [225, 456],
          ],
          vars: { x, β: stepsCount },
          outputs: [String(stepsCount)],
          explanation:
            initialX <= 1
              ? `ΓΡΑΨΕ β: Εκτυπώνεται ${stepsCount} (για x <= 1 εκτελέστηκε υποχρεωτικά 1 φορά λόγω μετελέγχου).`
              : `ΓΡΑΨΕ β: Απαιτήθηκαν ${stepsCount} υποδιπλασιασμοί.`,
        },
        {
          lineIndex: 12,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 456],
            [225, 508],
          ],
          vars: { x, β: stepsCount },
          outputs: [String(stepsCount)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'repeat-reverse-digits',
    title: 'Αντιστροφή Ψηφίων',
    summary: 'Αντιστροφή των ψηφίων ακεραίου ν με MOD 10 και DIV 10 (δουλεύει σωστά και για ν = 0).',
    inputsSpec: [{ name: 'ν', min: 0, max: 999, step: 1 }],
    presets: [
      { label: 'ν = 385', values: { ν: 385 } },
      { label: 'ν = 120', values: { ν: 120 } },
      { label: 'ν = 0', values: { ν: 0 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αντιστροφή_Ψηφίων',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν, αντ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  αντ ← 0',
      '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
      '    αντ ← αντ * 10 + (ν MOD 10)',
      '    ν ← ν DIV 10',
      '  ΜΕΧΡΙΣ_ΟΤΟΥ ν = 0',
      '  ΓΡΑΨΕ αντ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'repeat-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'αντ ← 0',
      prepShape: 'rect',
      bodyBox: 'αντ ← αντ*10 + ν MOD 10',
      bodyShape: 'rect',
      stepBox: 'ν ← ν DIV 10',
      stepShape: 'rect',
      cond1: 'ν = 0',
      out: 'ΓΡΑΨΕ αντ',
    },
    buildSteps(values) {
      let n = Math.max(0, Math.min(999, Math.trunc(values.ν ?? 385)));
      let rev = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { ν: '?', αντ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Κατασκευή του αντίστροφου αριθμού ψηφίο-ψηφίο.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { ν: n, αντ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν: Αρχικός αριθμός ν = ${n}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { ν: n, αντ: 0 },
          outputs: [],
          explanation: 'αντ ← 0: Αρχικοποιούμε το αποτέλεσμα στο 0.',
        },
      ];

      let iter = 0;
      let fromLoop = false;

      do {
        iter += 1;
        const digit = n % 10;
        const prevRev = rev;
        rev = rev * 10 + digit;
        steps.push({
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Σύνθεση`,
          path: fromLoop ? REPEAT_BACK_PATH : REPEAT_ENTRY_PATH,
          vars: { ν: n, αντ: rev },
          outputs: [],
          explanation: `Τελευταίο ψηφίο ${n} MOD 10 = ${digit}. αντ ← ${prevRev} * 10 + ${digit} = ${rev}.`,
        });

        const prevN = n;
        n = Math.trunc(n / 10);
        steps.push({
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: Αποκοπή`,
          path: [
            [225, 214],
            [225, 274],
          ],
          vars: { ν: n, αντ: rev },
          outputs: [],
          explanation: `ν ← ${prevN} DIV 10 = ${n}.`,
        });

        const stopNow = n === 0;
        steps.push({
          lineIndex: 9,
          stateKind: stopNow ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: stopNow ? 'Συνθήκη: ΑΛΗΘΗΣ (Τέλος)' : `Επαν. ${iter}: ΨΕΥΔΗΣ`,
          path: [
            [225, 274],
            [225, 352],
          ],
          vars: { ν: n, αντ: rev },
          outputs: [],
          explanation: stopNow
            ? 'Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: 0 = 0 → ΑΛΗΘΗΣ (δεν έμειναν άλλα ψηφία).'
            : `Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: ${n} = 0 → ΨΕΥΔΗΣ (συνεχίζουμε με το επόμενο ψηφίο).`,
        });

        fromLoop = true;
      } while (n !== 0 && iter < 8);

      steps.push(
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [
            [225, 352],
            [225, 456],
          ],
          vars: { ν: n, αντ: rev },
          outputs: [String(rev)],
          explanation: `ΓΡΑΨΕ αντ: Εμφανίζεται ο αντεστραμμένος αριθμός ${rev}.`,
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 456],
            [225, 508],
          ],
          vars: { ν: n, αντ: rev },
          outputs: [String(rev)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'repeat-sum-squares',
    title: 'Άθροισμα Τετραγώνων',
    summary: 'Πρόσθεση 1² + 2² + ... + i² έως ότου το άθροισμα φτάσει ή ξεπεράσει το δοθέν όριο.',
    inputsSpec: [{ name: 'όριο', min: 1, max: 100, step: 1 }],
    presets: [
      { label: 'όριο = 20', values: { όριο: 20 } },
      { label: 'όριο = 55', values: { όριο: 55 } },
      { label: 'όριο = 1', values: { όριο: 1 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Τετραγώνων',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: όριο, άθρ, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ όριο',
      '  άθρ ← 0',
      '  i ← 1',
      '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
      '    άθρ ← άθρ + i * i',
      '    i ← i + 1',
      '  ΜΕΧΡΙΣ_ΟΤΟΥ άθρ >= όριο',
      '  ΓΡΑΨΕ i - 1, άθρ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'repeat-loop',
      input: 'ΔΙΑΒΑΣΕ όριο',
      prepBox: 'άθρ ← 0, i ← 1',
      prepShape: 'rect',
      bodyBox: 'άθρ ← άθρ + i * i',
      bodyShape: 'rect',
      stepBox: 'i ← i + 1',
      stepShape: 'rect',
      cond1: 'άθρ >= όριο',
      out: 'ΓΡΑΨΕ i - 1, άθρ',
    },
    buildSteps(values) {
      const limit = Math.max(1, Math.min(100, Math.trunc(values.όριο ?? 20)));
      let sum = 0;
      let i = 1;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { όριο: '?', άθρ: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Εύρεση πλήθους διαδοχικών τετραγώνων που απαιτούνται για να φτάσουμε το όριο.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { όριο: limit, άθρ: '?', i: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ όριο: Στόχος άθροισμα >= ${limit}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { όριο: limit, άθρ: 0, i: '?' },
          outputs: [],
          explanation: 'άθρ ← 0: Αρχικοποιούμε τον αθροιστή στο 0.',
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [[225, 134]],
          vars: { όριο: limit, άθρ: 0, i: 1 },
          outputs: [],
          explanation: 'i ← 1: Ξεκινάμε από το τετράγωνο του 1.',
        },
      ];

      let iter = 0;
      let fromLoop = false;

      do {
        iter += 1;
        const prevSum = sum;
        sum += i * i;
        steps.push({
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Άθροιση`,
          path: fromLoop ? REPEAT_BACK_PATH : REPEAT_ENTRY_PATH,
          vars: { όριο: limit, άθρ: sum, i: i },
          outputs: [],
          explanation: `άθρ ← ${prevSum} + ${i}² = ${sum}.`,
        });

        const prevI = i;
        i += 1;
        steps.push({
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: Μετρητής`,
          path: [
            [225, 214],
            [225, 274],
          ],
          vars: { όριο: limit, άθρ: sum, i: i },
          outputs: [],
          explanation: `i ← ${prevI} + 1 = ${i}.`,
        });

        const stopNow = sum >= limit;
        steps.push({
          lineIndex: 10,
          stateKind: stopNow ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: stopNow ? 'Συνθήκη: ΑΛΗΘΗΣ (Τέλος)' : `Επαν. ${iter}: ΨΕΥΔΗΣ`,
          path: [
            [225, 274],
            [225, 352],
          ],
          vars: { όριο: limit, άθρ: sum, i: i },
          outputs: [],
          explanation: stopNow
            ? `Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: ${sum} >= ${limit} → ΑΛΗΘΗΣ (επιτεύχθηκε το όριο!).`
            : `Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: ${sum} >= ${limit} → ΨΕΥΔΗΣ (συνεχίζουμε με i = ${i}).`,
        });

        fromLoop = true;
      } while (!(sum >= limit) && iter < 12);

      steps.push(
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [
            [225, 352],
            [225, 456],
          ],
          vars: { όριο: limit, άθρ: sum, i: i },
          outputs: [`${i - 1} ${sum}`],
          explanation: `ΓΡΑΨΕ i - 1, άθρ: Χρειάστηκαν ${i - 1} όροι (αφού το i αυξήθηκε κατά 1) με άθροισμα ${sum}.`,
        },
        {
          lineIndex: 12,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 456],
            [225, 508],
          ],
          vars: { όριο: limit, άθρ: sum, i: i },
          outputs: [`${i - 1} ${sum}`],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'repeat-power-3',
    title: '1η Δύναμη του 3 (> ν)',
    summary: 'Εύρεση της πρώτης δύναμης του 3 (3^εκθ) που ξεπερνά αυστηρά τον αριθμό ν.',
    inputsSpec: [{ name: 'ν', min: 1, max: 200, step: 1 }],
    presets: [
      { label: 'ν = 20', values: { ν: 20 } },
      { label: 'ν = 27', values: { ν: 27 } },
      { label: 'ν = 2', values: { ν: 2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Δύναμη_του_3',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν, δ, εκθ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  δ ← 1',
      '  εκθ ← 0',
      '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
      '    δ ← δ * 3',
      '    εκθ ← εκθ + 1',
      '  ΜΕΧΡΙΣ_ΟΤΟΥ δ > ν',
      '  ΓΡΑΨΕ δ, εκθ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'repeat-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'δ ← 1, εκθ ← 0',
      prepShape: 'rect',
      bodyBox: 'δ ← δ * 3',
      bodyShape: 'rect',
      stepBox: 'εκθ ← εκθ + 1',
      stepShape: 'rect',
      cond1: 'δ > ν',
      out: 'ΓΡΑΨΕ δ, εκθ',
    },
    buildSteps(values) {
      const n = Math.max(1, Math.min(200, Math.trunc(values.ν ?? 20)));
      let pow = 1;
      let exp = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { ν: '?', δ: '?', εκθ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Αναζήτηση της μικρότερης δύναμης 3^εκθ (εκθ >= 1) με 3^εκθ > ν.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { ν: n, δ: '?', εκθ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται το κατώφλι ν = ${n}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { ν: n, δ: 1, εκθ: '?' },
          outputs: [],
          explanation: 'δ ← 1: Ξεκινάμε από 3^0 = 1.',
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [[225, 134]],
          vars: { ν: n, δ: 1, εκθ: 0 },
          outputs: [],
          explanation: 'εκθ ← 0: Αρχικός εκθέτης 0.',
        },
      ];

      let iter = 0;
      let fromLoop = false;

      do {
        iter += 1;
        const prevPow = pow;
        pow *= 3;
        steps.push({
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Πολλαπλ.`,
          path: fromLoop ? REPEAT_BACK_PATH : REPEAT_ENTRY_PATH,
          vars: { ν: n, δ: pow, εκθ: exp },
          outputs: [],
          explanation: `δ ← ${prevPow} * 3 = ${pow}.`,
        });

        exp += 1;
        steps.push({
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: Εκθέτης`,
          path: [
            [225, 214],
            [225, 274],
          ],
          vars: { ν: n, δ: pow, εκθ: exp },
          outputs: [],
          explanation: `εκθ ← ${exp}: Βρισκόμαστε στο 3^${exp}.`,
        });

        const stopNow = pow > n;
        steps.push({
          lineIndex: 10,
          stateKind: stopNow ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: stopNow ? 'Συνθήκη: ΑΛΗΘΗΣ (Τέλος)' : `Επαν. ${iter}: ΨΕΥΔΗΣ`,
          path: [
            [225, 274],
            [225, 352],
          ],
          vars: { ν: n, δ: pow, εκθ: exp },
          outputs: [],
          explanation: stopNow
            ? `Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: ${pow} > ${n} → ΑΛΗΘΗΣ (έξοδος, προσοχή στο όριο ν = ${pow} όπου > και >= διαφέρουν).`
            : `Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: ${pow} > ${n} → ΨΕΥΔΗΣ (συνεχίζουμε).`,
        });

        fromLoop = true;
      } while (!(pow > n) && iter < 10);

      steps.push(
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [
            [225, 352],
            [225, 456],
          ],
          vars: { ν: n, δ: pow, εκθ: exp },
          outputs: [`${pow} ${exp}`],
          explanation: `ΓΡΑΨΕ δ, εκθ: Πρώτη δύναμη του 3 > ${n} είναι το ${pow} (εκθέτης ${exp}).`,
        },
        {
          lineIndex: 12,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 456],
            [225, 508],
          ],
          vars: { ν: n, δ: pow, εκθ: exp },
          outputs: [`${pow} ${exp}`],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'repeat-valid-range',
    title: 'Έλεγχος Εγκυρότητας [0..20]',
    summary: 'Επανάληψη ανάγνωσης με ΜΕΧΡΙΣ_ΟΤΟΥ (β >= 0) ΚΑΙ (β <= 20) — και γιατί η αντιστροφή της θέλει Ή.',
    inputsSpec: [{ name: 'αρχ_β', min: -5, max: 25, step: 1 }],
    presets: [
      { label: 'αρχ_β = -4 (λάθος 1η)', values: { αρχ_β: -4 } },
      { label: 'αρχ_β = 24 (λάθος 1η)', values: { αρχ_β: 24 } },
      { label: 'αρχ_β = 16 (έγκυρος)', values: { αρχ_β: 16 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Εγκυρότητας_Βαθμού',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: β, προσπάθειες',
      'ΑΡΧΗ',
      '  προσπάθειες ← 0',
      '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΔΙΑΒΑΣΕ β',
      '    προσπάθειες ← προσπάθειες + 1',
      '  ΜΕΧΡΙΣ_ΟΤΟΥ (β >= 0) ΚΑΙ (β <= 20)',
      '  ΓΡΑΨΕ β, προσπάθειες',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'repeat-loop',
      input: 'Εκκίνηση ελέγχου',
      prepBox: 'προσπάθειες ← 0',
      prepShape: 'rect',
      bodyBox: 'ΔΙΑΒΑΣΕ β',
      bodyShape: 'parallelogram',
      stepBox: 'προσπάθειες ← προσπάθειες + 1',
      stepShape: 'rect',
      cond1: '(β >= 0) ΚΑΙ\n(β <= 20)',
      out: 'ΓΡΑΨΕ β, προσπ.',
    },
    buildSteps(values) {
      const startB = Math.trunc(values.αρχ_β ?? -4);
      const inputs =
        startB < 0
          ? [startB, 25, 14]
          : startB > 20
            ? [startB, -2, 17]
            : [startB];
      let attempts = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { β: '?', προσπάθειες: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Έλεγχος εγκυρότητας βαθμού στο διάστημα [0..20].',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [[225, 24], [225, 78], [225, 134]],
          vars: { β: '?', προσπάθειες: 0 },
          outputs: [],
          explanation: 'προσπάθειες ← 0: Μηδενισμός μετρητή εισαγωγών.',
        },
      ];

      let fromLoop = false;
      let finalB = startB;
      for (const bVal of inputs) {
        finalB = bVal;
        steps.push({
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-body',
          condLabel: `Προσπάθεια ${attempts + 1}`,
          path: fromLoop ? REPEAT_BACK_PATH : REPEAT_ENTRY_PATH,
          vars: { β: bVal, προσπάθειες: attempts },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ β: Ο χρήστης πληκτρολογεί ${bVal}.`,
        });

        attempts += 1;
        steps.push({
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-step',
          condLabel: `προσπάθειες ← ${attempts}`,
          path: [[225, 214], [225, 274]],
          vars: { β: bVal, προσπάθειες: attempts },
          outputs: [],
          explanation: `προσπάθειες ← ${attempts}.`,
        });

        const valid = bVal >= 0 && bVal <= 20;
        steps.push({
          lineIndex: 8,
          stateKind: valid ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: valid ? 'ΑΛΗΘΗΣ (Έγκυρος!)' : 'ΨΕΥΔΗΣ (Άκυρος)',
          path: [[225, 274], [225, 352]],
          vars: { β: bVal, προσπάθειες: attempts },
          outputs: [],
          explanation: valid
            ? `(${bVal} >= 0) ΚΑΙ (${bVal} <= 20) → ΑΛΗΘΗΣ! Αποδοχή τιμής και έξοδος.`
            : `(${bVal} >= 0) ΚΑΙ (${bVal} <= 20) → ΨΕΥΔΗΣ (εκτός [0..20]). Ζητείται νέα τιμή!`,
        });
        fromLoop = true;
        if (valid) break;
      }

      steps.push(
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [[225, 352], [225, 456]],
          vars: { β: finalB, προσπάθειες: attempts },
          outputs: [`${finalB} ${attempts}`],
          explanation: `ΓΡΑΨΕ ${finalB}, ${attempts}: Ο έγκυρος βαθμός ${finalB} έγινε δεκτός σε ${attempts} ${attempts === 1 ? 'προσπάθεια' : 'προσπάθειες'}.`,
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [[225, 456], [225, 508]],
          vars: { β: finalB, προσπάθειες: attempts },
          outputs: [`${finalB} ${attempts}`],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
        }
      );

      return steps;
    },
    loopConversions: [
      {
        targetLoop: 'ΟΣΟ',
        title: 'Ισοδύναμο με Δομή ΟΣΟ (με Ή)',
        lines: [
          'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Εγκυρότητας_ΟΣΟ',
          'ΜΕΤΑΒΛΗΤΕΣ',
          '  ΑΚΕΡΑΙΕΣ: β, προσπάθειες',
          'ΑΡΧΗ',
          '  ΔΙΑΒΑΣΕ β',
          '  προσπάθειες ← 1',
          '  ΟΣΟ (β < 0) Ή (β > 20) ΕΠΑΝΑΛΑΒΕ',
          '    ΔΙΑΒΑΣΕ β',
          '    προσπάθειες ← προσπάθειες + 1',
          '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
          '  ΓΡΑΨΕ β, προσπάθειες',
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
        ],
        note: 'Με ΟΣΟ απαιτείται μία προκαταρκτική ΔΙΑΒΑΣΕ β πριν τον βρόχο, και η συνθήκη αποδοχής ((β>=0) ΚΑΙ (β<=20)) αντιστρέφεται σε συνθήκη απόρριψης ((β<0) Ή (β>20)).',
        labels: {
          kind: 'while-loop',
          input: 'ΔΙΑΒΑΣΕ β',
          prepBox: 'προσπάθειες ← 1',
          prepShape: 'rect',
          cond1: '(β < 0) Ή\n(β > 20)',
          bodyBox: 'ΔΙΑΒΑΣΕ β',
          bodyShape: 'parallelogram',
          stepBox: 'προσπάθειες ← προσπάθειες + 1',
          stepShape: 'rect',
          out: 'ΓΡΑΨΕ β, προσπ.',
        },
      },
    ],
  },
];

export const EXTRA_FOR_LOOP_EXAMPLES: CodeExample[] = [
  {
    id: 'for-factorial',
    title: 'Παραγοντικό ν!',
    summary: 'Κλασικός υπολογισμός ν! με ΓΙΑ (για ν = 0 εκτελείται 0 φορές και δίνει 0! = 1).',
    inputsSpec: [{ name: 'ν', min: 0, max: 6, step: 1 }],
    presets: [
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 6', values: { ν: 6 } },
      { label: 'ν = 0', values: { ν: 0 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Παραγοντικό_ΓΙΑ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν, i, π',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  π ← 1',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
      '    π ← π * i',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ π',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'π ← 1, i ← 1',
      prepShape: 'rect',
      cond1: 'i <= ν',
      bodyBox: 'π ← π * i',
      bodyShape: 'rect',
      stepBox: 'i ← i + 1 (αυτόματα)',
      stepShape: 'rect',
      out: 'ΓΡΑΨΕ π',
    },
    buildSteps(values) {
      const n = Math.max(0, Math.min(6, Math.trunc(values.ν ?? 4)));
      let prod = 1;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { ν: '?', i: '?', π: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Υπολογισμός ν! με καθορισμένο βρόχο ΓΙΑ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { ν: n, i: '?', π: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται το ν = ${n}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { ν: n, i: '?', π: 1 },
          outputs: [],
          explanation: 'π ← 1: Αρχικοποιούμε το γινόμενο στο 1. Η ΓΙΑ δίνει αυτόματα i ← 1.',
        },
      ];

      let iter = 0;
      let fromLoop = false;
      let i = 1;

      for (; i <= n; i += 1) {
        iter += 1;
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `Επαν. ${iter}: ΑΛΗΘΗΣ`,
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { ν: n, i: i, π: prod },
          outputs: [],
          explanation: `Έλεγχος ορίου ΓΙΑ: ${i} <= ${n} → ΑΛΗΘΗΣ (${iter}η επανάληψη).`,
        });

        const prevP = prod;
        prod *= i;
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Σώμα`,
          path: [
            [225, 214],
            [225, 298],
          ],
          vars: { ν: n, i: i, π: prod },
          outputs: [],
          explanation: `π ← ${prevP} * ${i} = ${prod}.`,
        });

        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: Αυτόματο βήμα`,
          path: [
            [225, 298],
            [225, 358],
          ],
          vars: { ν: n, i: i + 1, π: prod },
          outputs: [],
          explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Ο μετρητής i αυξάνεται αυτόματα σε ${i + 1}.`,
        });

        fromLoop = true;
      }

      steps.push(
        {
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { ν: n, i: i, π: prod },
          outputs: [],
          explanation: `Έλεγχος ορίου ΓΙΑ: ${i} <= ${n} → ΨΕΥΔΗΣ (${
            iter === 0 ? '0 επαναλήψεις για ν = 0' : `τέλος μετά από ${iter} επαναλήψεις`
          }).`,
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: WHILE_LOOP_EXIT_PATH,
          vars: { ν: n, i: i, π: prod },
          outputs: [String(prod)],
          explanation: `ΓΡΑΨΕ π: Εμφανίζεται το αποτέλεσμα ${prod}.`,
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 458],
            [225, 508],
          ],
          vars: { ν: n, i: i, π: prod },
          outputs: [String(prod)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'for-mult-table',
    title: 'Προπαίδεια (1 έως 5)',
    summary: 'Εκτύπωση των 5 πρώτων πολλαπλασίων του ν μέσα από σταθερό βρόχο 5 επαναλήψεων.',
    inputsSpec: [{ name: 'ν', min: 2, max: 12, step: 1 }],
    presets: [
      { label: 'ν = 7', values: { ν: 7 } },
      { label: 'ν = 3', values: { ν: 3 } },
      { label: 'ν = 9', values: { ν: 9 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Προπαίδεια_ν',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν, i',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΓΡΑΨΕ ν * i',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      "  ΓΡΑΨΕ 'Τέλος'",
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'i ← 1',
      prepShape: 'rect',
      cond1: 'i <= 5',
      bodyBox: 'ΓΡΑΨΕ ν * i',
      bodyShape: 'parallelogram',
      stepBox: 'i ← i + 1 (αυτόματα)',
      stepShape: 'rect',
      out: "ΓΡΑΨΕ 'Τέλος'",
    },
    buildSteps(values) {
      const n = Math.max(2, Math.min(12, Math.trunc(values.ν ?? 7)));
      const outs: string[] = [];

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { ν: '?', i: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Εκτύπωση των 5 πρώτων όρων της προπαίδειας του ν.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { ν: n, i: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται ο αριθμός ν = ${n}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση ΓΙΑ',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { ν: n, i: 1 },
          outputs: [],
          explanation: 'i ← 1: Η εντολή ΓΙΑ αρχικοποιεί τον μετρητή i στο 1.',
        },
      ];

      let iter = 0;
      let fromLoop = false;
      let i = 1;

      for (; i <= 5; i += 1) {
        iter += 1;
        steps.push({
          lineIndex: 5,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `Επαν. ${iter}: ΑΛΗΘΗΣ`,
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { ν: n, i: i },
          outputs: [...outs],
          explanation: `Έλεγχος ορίου ΓΙΑ: ${i} <= 5 → ΑΛΗΘΗΣ (${iter}η επανάληψη).`,
        });

        const val = n * i;
        outs.push(String(val));
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Έξοδος`,
          path: [
            [225, 214],
            [225, 298],
          ],
          vars: { ν: n, i: i },
          outputs: [...outs],
          explanation: `ΓΡΑΨΕ ν * i: Εκτυπώνεται ${n} * ${i} = ${val}.`,
        });

        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: Αυτόματο βήμα`,
          path: [
            [225, 298],
            [225, 358],
          ],
          vars: { ν: n, i: i + 1 },
          outputs: [...outs],
          explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Ο μετρητής i αυξάνεται αυτόματα σε ${i + 1}.`,
        });

        fromLoop = true;
      }

      outs.push('Τέλος');
      steps.push(
        {
          lineIndex: 5,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: WHILE_LOOP_BACK_PATH,
          vars: { ν: n, i: i },
          outputs: outs.slice(0, -1),
          explanation: `Έλεγχος ορίου ΓΙΑ: ${i} <= 5 → ΨΕΥΔΗΣ (ολοκληρώθηκαν και οι 5 επαναλήψεις).`,
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: WHILE_LOOP_EXIT_PATH,
          vars: { ν: n, i: i },
          outputs: [...outs],
          explanation: "ΓΡΑΨΕ 'Τέλος': Εκτυπώνεται το τελικό μήνυμα.",
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 458],
            [225, 508],
          ],
          vars: { ν: n, i: i },
          outputs: [...outs],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'for-power',
    title: 'Δύναμη α^ν',
    summary: 'Επαναληπτικός υπολογισμός δύναμης α^ν με ν πολλαπλασιασμούς (για ν = 0 δίνει α^0 = 1).',
    inputsSpec: [
      { name: 'α', min: 2, max: 5, step: 1 },
      { name: 'ν', min: 0, max: 5, step: 1 },
    ],
    presets: [
      { label: 'α = 2, ν = 4', values: { α: 2, ν: 4 } },
      { label: 'α = 3, ν = 3', values: { α: 3, ν: 3 } },
      { label: 'α = 5, ν = 0', values: { α: 5, ν: 0 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Δύναμη_ΓΙΑ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α, ν, i, δ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ α, ν',
      '  δ ← 1',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
      '    δ ← δ * α',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ δ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ α, ν',
      prepBox: 'δ ← 1, i ← 1',
      prepShape: 'rect',
      cond1: 'i <= ν',
      bodyBox: 'δ ← δ * α',
      bodyShape: 'rect',
      stepBox: 'i ← i + 1 (αυτόματα)',
      stepShape: 'rect',
      out: 'ΓΡΑΨΕ δ',
    },
    buildSteps(values) {
      const a = Math.max(2, Math.min(5, Math.trunc(values.α ?? 2)));
      const n = Math.max(0, Math.min(5, Math.trunc(values.ν ?? 4)));
      let pow = 1;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { α: '?', ν: '?', i: '?', δ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Υπολογισμός δύναμης α^ν με διαδοχικούς πολλαπλασιασμούς.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { α: a, ν: n, i: '?', δ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ α, ν: Βάση α = ${a}, εκθέτης ν = ${n}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { α: a, ν: n, i: '?', δ: 1 },
          outputs: [],
          explanation: 'δ ← 1: Το γινόμενο αρχικοποιείται στο 1. Η ΓΙΑ ορίζει αυτόματα i ← 1.',
        },
      ];

      let iter = 0;
      let fromLoop = false;
      let i = 1;

      for (; i <= n; i += 1) {
        iter += 1;
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `Επαν. ${iter}: ΑΛΗΘΗΣ`,
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { α: a, ν: n, i: i, δ: pow },
          outputs: [],
          explanation: `Έλεγχος ορίου ΓΙΑ: ${i} <= ${n} → ΑΛΗΘΗΣ (${iter}ος πολλαπλασιασμός επί ${a}).`,
        });

        const prevPow = pow;
        pow *= a;
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Σώμα`,
          path: [
            [225, 214],
            [225, 298],
          ],
          vars: { α: a, ν: n, i: i, δ: pow },
          outputs: [],
          explanation: `δ ← ${prevPow} * ${a} = ${pow}.`,
        });

        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: Αυτόματο βήμα`,
          path: [
            [225, 298],
            [225, 358],
          ],
          vars: { α: a, ν: n, i: i + 1, δ: pow },
          outputs: [],
          explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Ο μετρητής i γίνεται αυτόματα ${i + 1}.`,
        });

        fromLoop = true;
      }

      steps.push(
        {
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { α: a, ν: n, i: i, δ: pow },
          outputs: [],
          explanation:
            iter === 0
              ? `Έλεγχος ορίου ΓΙΑ: 1 <= 0 → ΨΕΥΔΗΣ (0 επαναλήψεις — το ${a}^0 δίνει σωστά 1).`
              : `Έλεγχος ορίου ΓΙΑ: ${i} <= ${n} → ΨΕΥΔΗΣ (έξοδος από τον βρόχο).`,
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: WHILE_LOOP_EXIT_PATH,
          vars: { α: a, ν: n, i: i, δ: pow },
          outputs: [String(pow)],
          explanation: `ΓΡΑΨΕ δ: Εμφανίζεται η δύναμη ${a}^${n} = ${pow}.`,
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 458],
            [225, 508],
          ],
          vars: { α: a, ν: n, i: i, δ: pow },
          outputs: [String(pow)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'for-odd-sum',
    title: 'Άθροισμα Περιττών',
    summary: 'Άθροιση των περιττών αριθμών 1 + 3 + 5 + ... έως το ν με ΜΕ_ΒΗΜΑ 2.',
    inputsSpec: [{ name: 'ν', min: 1, max: 11, step: 1 }],
    presets: [
      { label: 'ν = 7', values: { ν: 7 } },
      { label: 'ν = 6', values: { ν: 6 } },
      { label: 'ν = 1', values: { ν: 1 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Περιττών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν, i, άθρ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  άθρ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν ΜΕ_ΒΗΜΑ 2',
      '    άθρ ← άθρ + i',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ άθρ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'άθρ ← 0, i ← 1',
      prepShape: 'rect',
      cond1: 'i <= ν',
      bodyBox: 'άθρ ← άθρ + i',
      bodyShape: 'rect',
      stepBox: 'i ← i + 2 (ΜΕ_ΒΗΜΑ 2)',
      stepShape: 'rect',
      out: 'ΓΡΑΨΕ άθρ',
    },
    buildSteps(values) {
      const n = Math.max(1, Math.min(11, Math.trunc(values.ν ?? 7)));
      let sum = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { ν: '?', i: '?', άθρ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Πρόσθεση περιττών αριθμών από 1 έως ν με βήμα +2.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { ν: n, i: '?', άθρ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται το όριο ν = ${n}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { ν: n, i: '?', άθρ: 0 },
          outputs: [],
          explanation: 'άθρ ← 0: Αρχικοποιούμε το άθροισμα. Στη ΓΙΑ ο μετρητής i ξεκινά από 1.',
        },
      ];

      let iter = 0;
      let fromLoop = false;
      let i = 1;

      for (; i <= n; i += 2) {
        iter += 1;
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `Επαν. ${iter}: ΑΛΗΘΗΣ`,
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { ν: n, i: i, άθρ: sum },
          outputs: [],
          explanation: `Έλεγχος ορίου: ${i} <= ${n} → ΑΛΗΘΗΣ (${iter}ος περιττός όρος).`,
        });

        const prevSum = sum;
        sum += i;
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Σώμα`,
          path: [
            [225, 214],
            [225, 298],
          ],
          vars: { ν: n, i: i, άθρ: sum },
          outputs: [],
          explanation: `άθρ ← ${prevSum} + ${i} = ${sum}.`,
        });

        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: ΜΕ_ΒΗΜΑ 2`,
          path: [
            [225, 298],
            [225, 358],
          ],
          vars: { ν: n, i: i + 2, άθρ: sum },
          outputs: [],
          explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Με ΜΕ_ΒΗΜΑ 2 ο μετρητής i γίνεται ${i} + 2 = ${i + 2}.`,
        });

        fromLoop = true;
      }

      steps.push(
        {
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { ν: n, i: i, άθρ: sum },
          outputs: [],
          explanation: `Έλεγχος ορίου: ${i} <= ${n} → ΨΕΥΔΗΣ (έξοδος μετά από ${iter} ${
            iter === 1 ? 'επανάληψη' : 'επαναλήψεις'
          }).`,
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: WHILE_LOOP_EXIT_PATH,
          vars: { ν: n, i: i, άθρ: sum },
          outputs: [String(sum)],
          explanation: `ΓΡΑΨΕ άθρ: Το άθροισμα των περιττών έως το ${n} είναι ${sum}.`,
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 458],
            [225, 508],
          ],
          vars: { ν: n, i: i, άθρ: sum },
          outputs: [String(sum)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'for-multiples-3',
    title: 'Πλήθος Πολλαπλασίων 3',
    summary: 'Μέτρηση πολλαπλασίων του 3 από το 3 έως το ν με αποδοτικό βήμα ΜΕ_ΒΗΜΑ 3 (χωρίς ΑΝ).',
    inputsSpec: [{ name: 'ν', min: 1, max: 18, step: 1 }],
    presets: [
      { label: 'ν = 10', values: { ν: 10 } },
      { label: 'ν = 12', values: { ν: 12 } },
      { label: 'ν = 2', values: { ν: 2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Πολλαπλάσια_του_3',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν, i, πλ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  πλ ← 0',
      '  ΓΙΑ i ΑΠΟ 3 ΜΕΧΡΙ ν ΜΕ_ΒΗΜΑ 3',
      '    πλ ← πλ + 1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-loop',
      input: 'ΔΙΑΒΑΣΕ ν',
      prepBox: 'πλ ← 0, i ← 3',
      prepShape: 'rect',
      cond1: 'i <= ν',
      bodyBox: 'πλ ← πλ + 1',
      bodyShape: 'rect',
      stepBox: 'i ← i + 3 (ΜΕ_ΒΗΜΑ 3)',
      stepShape: 'rect',
      out: 'ΓΡΑΨΕ πλ',
    },
    buildSteps(values) {
      const n = Math.max(1, Math.min(18, Math.trunc(values.ν ?? 10)));
      let count = 0;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[225, 24]],
          vars: { ν: '?', i: '?', πλ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Μέτρηση πολλαπλασίων του 3 από 1 έως ν με βήμα 3.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [
            [225, 24],
            [225, 78],
          ],
          vars: { ν: n, i: '?', πλ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν: Άνω όριο ν = ${n}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [
            [225, 78],
            [225, 134],
          ],
          vars: { ν: n, i: '?', πλ: 0 },
          outputs: [],
          explanation: 'πλ ← 0: Μηδενισμός μετρητή. Η ΓΙΑ ξεκινά τον i από το 3.',
        },
      ];

      let iter = 0;
      let fromLoop = false;
      let i = 3;

      for (; i <= n; i += 3) {
        iter += 1;
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `Επαν. ${iter}: ΑΛΗΘΗΣ`,
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { ν: n, i: i, πλ: count },
          outputs: [],
          explanation: `Έλεγχος ορίου: ${i} <= ${n} → ΑΛΗΘΗΣ (${iter}ο πολλαπλάσιο του 3).`,
        });

        count += 1;
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-body',
          condLabel: `Επαν. ${iter}: Σώμα`,
          path: [
            [225, 214],
            [225, 298],
          ],
          vars: { ν: n, i: i, πλ: count },
          outputs: [],
          explanation: `πλ ← ${count}: Καταμετράται το πολλαπλάσιο ${i}.`,
        });

        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${iter}: ΜΕ_ΒΗΜΑ 3`,
          path: [
            [225, 298],
            [225, 358],
          ],
          vars: { ν: n, i: i + 3, πλ: count },
          outputs: [],
          explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Ο μετρητής i πηδάει κατά +3 στο ${i + 3}.`,
        });

        fromLoop = true;
      }

      steps.push(
        {
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop ? WHILE_LOOP_BACK_PATH : WHILE_LOOP_ENTRY_PATH,
          vars: { ν: n, i: i, πλ: count },
          outputs: [],
          explanation: `Έλεγχος ορίου: ${i} <= ${n} → ΨΕΥΔΗΣ (${
            iter === 0 ? '0 επαναλήψεις γιατί ν < 3' : `έξοδος μετά από ${iter} επαναλήψεις`
          }).`,
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: WHILE_LOOP_EXIT_PATH,
          vars: { ν: n, i: i, πλ: count },
          outputs: [String(count)],
          explanation: `ΓΡΑΨΕ πλ: Υπάρχουν ${count} πολλαπλάσια του 3 έως το ${n}.`,
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 458],
            [225, 508],
          ],
          vars: { ν: n, i: i, πλ: count },
          outputs: [String(count)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        }
      );

      return steps;
    },
  },
  {
    id: 'for-max-count',
    title: 'Μέγιστο & Πλήθος Εμφανίσεων',
    summary: 'Εύρεση μεγίστου και πλήθους εμφανίσεων σε ένα πέρασμα: ΑΝ x > max τότε max←x, πλ←1, ΑΛΛΙΩΣ_ΑΝ x = max τότε πλ←πλ+1.',
    inputsSpec: [{ name: 'κορυφή', min: 15, max: 20, step: 1 }],
    presets: [
      { label: 'κορυφή = 18 (3 φορές)', values: { κορυφή: 18 } },
      { label: 'κορυφή = 20 (1 φορά)', values: { κορυφή: 20 } },
      { label: 'κορυφή = 16 (2 φορές)', values: { κορυφή: 16 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μέγιστο_Και_Πλήθος',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: i, x, max, πλ',
      'ΑΡΧΗ',
      '  max ← -1',
      '  πλ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 6',
      '    ΔΙΑΒΑΣΕ x',
      '    ΑΝ x > max ΤΟΤΕ',
      '      max ← x',
      '      πλ ← 1',
      '    ΑΛΛΙΩΣ_ΑΝ x = max ΤΟΤΕ',
      '      πλ ← πλ + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ max, πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'for-multi-if-loop',
      prepBox: 'max ← -1, πλ ← 0, i ← 1',
      prepShape: 'rect',
      cond1: 'i <= 6',
      proc1: 'ΔΙΑΒΑΣΕ x',
      proc1Shape: 'parallelogram',
      cond2: 'x > max',
      trueBox: 'max ← x, πλ ← 1',
      cond3: 'x = max',
      c2Box: 'πλ ← πλ + 1',
      stepBox: 'i ← i + 1 (αυτόματα)',
      stepShape: 'rect',
      stepDashed: true,
      out: 'ΓΡΑΨΕ max, πλ',
    },
    buildSteps(values) {
      const top = Math.trunc(values.κορυφή ?? 18);
      const data =
        top === 20
          ? [14, 17, 20, 15, 19, 18]
          : top === 16
            ? [12, 16, 14, 16, 11, 15]
            : [14, 18, 12, 18, 15, 18];
      let maxVal = -1;
      let cnt = 0;

      const ENTRY: [number, number][] = [[185, 70], [185, 140]];
      const BACK: [number, number][] = [
        [185, 476],
        [185, 516],
        [42, 516],
        [42, 100],
        [185, 100],
        [185, 140],
      ];

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[185, 22]],
          vars: { i: '?', x: '?', max: '?', πλ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ: Εύρεση μεγίστου ΚΑΙ πλήθους εμφανίσεών του σε ένα μόνο πέρασμα.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-prep',
          condLabel: 'Αρχικοποίηση',
          path: [[185, 22], [185, 70]],
          vars: { i: 1, x: '?', max: -1, πλ: 0 },
          outputs: [],
          explanation: 'max ← -1 (τιμή μικρότερη από κάθε βαθμό), πλ ← 0, i ← 1.',
        },
      ];

      let fromLoop = false;
      for (let i = 1; i <= data.length; i++) {
        const x = data[i - 1];
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-cond',
          condLabel: `Επαν. ${i}: i <= 6 ΑΛΗΘΗΣ`,
          path: fromLoop ? BACK : ENTRY,
          vars: { i, x: i === 1 ? '?' : data[i - 2], max: maxVal, πλ: cnt },
          outputs: [],
          explanation: `i = ${i} <= 6 → ΑΛΗΘΗΣ. Είσοδος στο σώμα του βρόχου.`,
        });

        steps.push({
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-proc1',
          condLabel: `ΔΙΑΒΑΣΕ x (${x})`,
          path: [[185, 140], [185, 204]],
          vars: { i, x, max: maxVal, πλ: cnt },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ x: Ανάγνωση της ${i}ης τιμής x = ${x}.`,
        });

        let stepPath: [number, number][];
        if (x > maxVal) {
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-cond2',
            condLabel: `${x} > ${maxVal} (ΑΛΗΘΗΣ)`,
            path: [[185, 204], [185, 284]],
            vars: { i, x, max: maxVal, πλ: cnt },
            outputs: [],
            explanation: `ΑΝ x > max: ${x} > ${maxVal} → ΑΛΗΘΗΣ. Νέο μέγιστο!`,
          });
          maxVal = x;
          cnt = 1;
          steps.push({
            lineIndex: 9,
            stateKind: 'true',
            activeNodeId: 'node-true',
            condLabel: `max ← ${maxVal}, πλ ← 1`,
            path: [[185, 284], [342, 284]],
            vars: { i, x, max: maxVal, πλ: cnt },
            outputs: [],
            explanation: `Ενημέρωση max ← ${maxVal} και επαναφορά μετρητή πλ ← 1.`,
          });
          stepPath = [[342, 284], [416, 284], [416, 438], [185, 438], [185, 476]];
        } else {
          steps.push({
            lineIndex: 8,
            stateKind: 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${x} > ${maxVal} (ΨΕΥΔΗΣ)`,
            path: [[185, 204], [185, 284]],
            vars: { i, x, max: maxVal, πλ: cnt },
            outputs: [],
            explanation: `ΑΝ x > max: ${x} > ${maxVal} → ΨΕΥΔΗΣ. Έλεγχος ισοφάρισης.`,
          });
          if (x === maxVal) {
            steps.push({
              lineIndex: 11,
              stateKind: 'true',
              activeNodeId: 'node-cond3',
              condLabel: `${x} = ${maxVal} (ΑΛΗΘΗΣ)`,
              path: [[185, 284], [185, 378]],
              vars: { i, x, max: maxVal, πλ: cnt },
              outputs: [],
              explanation: `ΑΛΛΙΩΣ_ΑΝ x = max: ${x} = ${maxVal} → ΑΛΗΘΗΣ (ισοφάριση μεγίστου).`,
            });
            cnt += 1;
            steps.push({
              lineIndex: 12,
              stateKind: 'true',
              activeNodeId: 'node-c2',
              condLabel: `πλ ← ${cnt}`,
              path: [[185, 378], [342, 378]],
              vars: { i, x, max: maxVal, πλ: cnt },
              outputs: [],
              explanation: `Αύξηση του πλήθους εμφανίσεων: πλ ← ${cnt}.`,
            });
            stepPath = [[342, 378], [416, 378], [416, 438], [185, 438], [185, 476]];
          } else {
            steps.push({
              lineIndex: 11,
              stateKind: 'false',
              activeNodeId: 'node-cond3',
              condLabel: `${x} = ${maxVal} (ΨΕΥΔΗΣ)`,
              path: [[185, 284], [185, 378]],
              vars: { i, x, max: maxVal, πλ: cnt },
              outputs: [],
              explanation: `ΑΛΛΙΩΣ_ΑΝ x = max: ${x} = ${maxVal} → ΨΕΥΔΗΣ. Καμία μεταβολή.`,
            });
            stepPath = [[185, 378], [185, 476]];
          }
        }

        steps.push({
          lineIndex: 14,
          stateKind: 'true',
          activeNodeId: 'node-step',
          condLabel: `Επαν. ${i}: Βήμα`,
          path: stepPath,
          vars: { i: i + 1, x, max: maxVal, πλ: cnt },
          outputs: [],
          explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Ο μετρητής i αυξάνεται σε ${i + 1}.`,
        });
        fromLoop = true;
      }

      steps.push(
        {
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: BACK,
          vars: { i: 7, x: data[5], max: maxVal, πλ: cnt },
          outputs: [],
          explanation: 'i = 7 <= 6 → ΨΕΥΔΗΣ. Ολοκλήρωση σάρωσης.',
        },
        {
          lineIndex: 15,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [[185, 140], [444, 140], [444, 538], [185, 538], [185, 574]],
          vars: { i: 7, max: maxVal, πλ: cnt },
          outputs: [`${maxVal} ${cnt}`],
          explanation: `ΓΡΑΨΕ ${maxVal}, ${cnt}: Το μέγιστο ${maxVal} εμφανίστηκε ${cnt} ${cnt === 1 ? 'φορά' : 'φορές'}.`,
        },
        {
          lineIndex: 16,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [[185, 574], [185, 624]],
          vars: { i: 7, max: maxVal, πλ: cnt },
          outputs: [`${maxVal} ${cnt}`],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
        }
      );

      return steps;
    },
    loopConversions: [
      {
        targetLoop: 'ΟΣΟ',
        title: 'Ισοδύναμο με Δομή ΟΣΟ',
        lines: [
          'ΠΡΟΓΡΑΜΜΑ Μέγιστο_Και_Πλήθος_ΟΣΟ',
          'ΜΕΤΑΒΛΗΤΕΣ',
          '  ΑΚΕΡΑΙΕΣ: i, x, max, πλ',
          'ΑΡΧΗ',
          '  max ← -1',
          '  πλ ← 0',
          '  i ← 1',
          '  ΟΣΟ i <= 6 ΕΠΑΝΑΛΑΒΕ',
          '    ΔΙΑΒΑΣΕ x',
          '    ΑΝ x > max ΤΟΤΕ',
          '      max ← x',
          '      πλ ← 1',
          '    ΑΛΛΙΩΣ_ΑΝ x = max ΤΟΤΕ',
          '      πλ ← πλ + 1',
          '    ΤΕΛΟΣ_ΑΝ',
          '    i ← i + 1',
          '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
          '  ΓΡΑΨΕ max, πλ',
          'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
        ],
        note: 'Αν τα δεδομένα διαβάζονταν μέχρι τιμή-φρουρό (π.χ. x = -1), ο βρόχος θα γινόταν ΟΣΟ x <> -1 με προκαταρκτική ΔΙΑΒΑΣΕ x έξω από τον βρόχο.',
        labels: {
          kind: 'for-multi-if-loop',
          prepBox: 'max ← -1, πλ ← 0, i ← 1',
          prepShape: 'rect',
          cond1: 'i <= 6',
          proc1: 'ΔΙΑΒΑΣΕ x',
          proc1Shape: 'parallelogram',
          cond2: 'x > max',
          trueBox: 'max ← x, πλ ← 1',
          cond3: 'x = max',
          c2Box: 'πλ ← πλ + 1',
          stepBox: 'i ← i + 1',
          stepShape: 'rect',
          stepDashed: false,
          out: 'ΓΡΑΨΕ max, πλ',
        },
      },
    ],
  },
];
