import type { QuizQuestion, SimStep, UnitContent } from '../types/aepp';

export const NESTED_IF_UNIT: UnitContent = {
  id: 'nested-if',
  shortTitle: 'Εμφωλευμένη Επιλογή',
  title: 'Η Εμφωλευμένη Δομή Επιλογής στη ΓΛΩΣΣΑ',
  subtitle:
    'Εμφώλευση εντολής ΑΝ μέσα στον κλάδο ΤΟΤΕ, μέσα στον κλάδο ΑΛΛΙΩΣ ή και στους δύο κλάδους, αντιστοίχιση ΤΕΛΟΣ_ΑΝ και ισοδύναμες μετατροπές.',
  syntaxTitle: '1. Γενική Σύνταξη & Κανόνας Εμφώλευσης',
  syntaxCode: `ΑΝ <συνθήκη_1> ΤΟΤΕ
   ΑΝ <συνθήκη_2> ΤΟΤΕ
      εντολές_1
   ΑΛΛΙΩΣ
      εντολές_2
   ΤΕΛΟΣ_ΑΝ
ΑΛΛΙΩΣ
   εντολές_3
ΤΕΛΟΣ_ΑΝ`,
  syntaxDescription:
    'Εμφωλευμένη δομή επιλογής έχουμε όταν μέσα στον κλάδο ΤΟΤΕ ή/και στον κλάδο ΑΛΛΙΩΣ μιας δομής ΑΝ τοποθετείται μία άλλη δομή ΑΝ. Η εσωτερική δομή ελέγχεται ΜΟΝΟ εφόσον η ροή εκτέλεσης εισέλθει στον κλάδο που την περιέχει. Κάθε εσωτερική ΑΝ πρέπει να κλείνει πλήρως με το δικό της ΤΕΛΟΣ_ΑΝ πριν κλείσει ή αλλάξει κλάδο η εξωτερική (πλήθος ΑΝ = πλήθος ΤΕΛΟΣ_ΑΝ).',
  secondaryTheory: {
    title: '2. Οι 3 Μορφές Εμφώλευσης στη ΓΛΩΣΣΑ',
    headers: ['Μορφή Εμφώλευσης', 'Πότε ελέγχεται η εσωτερική ΑΝ', 'Κανόνας & Πλήθος ΤΕΛΟΣ_ΑΝ'],
    rows: [
      {
        cells: [
          'Εμφώλευση στον κλάδο ΤΟΤΕ',
          'Μόνο όταν η εξωτερική συνθήκη (σ1) είναι ΑΛΗΘΗΣ.',
          'Αν σ1 είναι ΨΕΥΔΗΣ, η εσωτερική ΑΝ παρακάμπτεται εξ ολοκλήρου. Απαιτούνται 2 ΤΕΛΟΣ_ΑΝ.',
        ],
      },
      {
        cells: [
          'Εμφώλευση στον κλάδο ΑΛΛΙΩΣ',
          'Μόνο όταν η εξωτερική συνθήκη (σ1) είναι ΨΕΥΔΗΣ.',
          'Ισοδυναμεί άμεσα με ΑΝ σ1 ΤΟΤΕ ... ΑΛΛΙΩΣ_ΑΝ σ2 ΤΟΤΕ ... (1 ΤΕΛΟΣ_ΑΝ στην πολλαπλή, 2 στην εμφωλευμένη).',
        ],
        monoColumns: [2],
      },
      {
        cells: [
          'Εμφώλευση και στους 2 κλάδους',
          'Μία εσωτερική ΑΝ (σ2) στο ΤΟΤΕ και μία (σ3) στο ΑΛΛΙΩΣ.',
          'Διαχωρίζει την εκτέλεση σε έως 4 ανεξάρτητες περιπτώσεις. Απαιτούνται 3 ΤΕΛΟΣ_ΑΝ (ένα για κάθε ΑΝ).',
        ],
      },
      {
        cells: [
          'Κανόνας αντιστοίχισης ΑΛΛΙΩΣ / ΤΕΛΟΣ_ΑΝ',
          'Από μέσα προς τα έξω (αντίστοιχα με τις παρενθέσεις).',
          'Κάθε ΑΛΛΙΩΣ και κάθε ΤΕΛΟΣ_ΑΝ ανήκει πάντα στο πιο πρόσφατο ανοιχτό ΑΝ — η εσοχή είναι μόνο για αναγνωσιμότητα.',
        ],
      },
    ],
  },
  extraTables: [
    {
      title: '3. Κανόνες Ισοδύναμων Μετατροπών Εμφωλευμένης Επιλογής',
      headers: ['Αρχική Εμφωλευμένη Μορφή', 'Ισοδύναμη Δομή στη ΓΛΩΣΣΑ', 'Προϋπόθεση & Σημείο Προσοχής'],
      rows: [
        {
          cells: [
            'Εμφώλευση στο ΑΛΛΙΩΣ (σ1 → Ε1, αλλιώς σ2 → Ε2, αλλιώς Ε3)',
            'ΑΝ σ1 ΤΟΤΕ Ε1  ΑΛΛΙΩΣ_ΑΝ σ2 ΤΟΤΕ Ε2  ΑΛΛΙΩΣ Ε3  ΤΕΛΟΣ_ΑΝ',
            'Άμεση 1-προς-1 μετατροπή με ένα μοναδικό ΤΕΛΟΣ_ΑΝ.',
          ],
          monoColumns: [1],
        },
        {
          cells: [
            'Εμφώλευση στο ΤΟΤΕ (σ1 → (σ2 → Ε1, αλλιώς Ε2), αλλιώς Ε3)',
            'ΑΝ σ1 ΚΑΙ σ2 ΤΟΤΕ Ε1  ΑΛΛΙΩΣ_ΑΝ σ1 ΤΟΤΕ Ε2  ΑΛΛΙΩΣ Ε3  ΤΕΛΟΣ_ΑΝ',
            'Η 1η συνθήκη συνδυάζει σ1 ΚΑΙ σ2· η 2η καλύπτει την περίπτωση σ1 αληθής & σ2 ψευδής!',
          ],
          monoColumns: [1],
        },
        {
          cells: [
            'Εμφώλευση σε ΤΟΤΕ & ΑΛΛΙΩΣ (4 κλάδοι Ε1, Ε2, Ε3, Ε4)',
            'ΑΝ σ1 ΚΑΙ σ2 ΤΟΤΕ Ε1  ΑΛΛΙΩΣ_ΑΝ σ1 ΤΟΤΕ Ε2  ΑΛΛΙΩΣ_ΑΝ σ3 ΤΟΤΕ Ε3  ΑΛΛΙΩΣ Ε4  ΤΕΛΟΣ_ΑΝ',
            'Οι 4 κλάδοι γίνονται επίπεδη πολλαπλή επιλογή με 1 ΤΕΛΟΣ_ΑΝ.',
          ],
          monoColumns: [1],
        },
        {
          cells: [
            'Εμφώλευση σε διαδοχικά απλά ΑΝ',
            'ΑΝ σ1 ΚΑΙ σ2 ΤΟΤΕ Ε1 ΤΕΛΟΣ_ΑΝ · ΑΝ σ1 ΚΑΙ ΟΧΙ(σ2) ΤΟΤΕ Ε2 ΤΕΛΟΣ_ΑΝ ...',
            'Ισχύει ΜΟΝΟ αν οι εντολές των κλάδων ΔΕΝ μεταβάλλουν τις μεταβλητές των συνθηκών!',
          ],
          monoColumns: [1],
        },
        {
          cells: [
            'Εμφώλευση λογικής ανάθεσης (Z ← ΑΛΗΘΗΣ μόνο αν σ1 και σ2)',
            'Z ← (σ1) ΚΑΙ (σ2)',
            'Μία μόνο εντολή εκχώρησης αντικαθιστά ολόκληρη την εμφωλευμένη δομή ΑΝ!',
          ],
          monoColumns: [1],
        },
      ],
    },
  ],
  examples: [
    {
      id: 'nested-oral-grade',
      title: 'Προσαρμογή Προφορικού Βαθμού (Εμφώλευση στο ΤΟΤΕ)',
      summary:
        'Κλασικό θέμα Πανελλαδικών: αν η διαφορά προφορικού (πρ) και γραπτού (γρ) υπερβαίνει τις 5 μονάδες, προσαρμόζεται ο προφορικός ανάλογα με το ποιος είναι μεγαλύτερος.',
      inputsSpec: [
        { name: 'πρ', min: 0, max: 20, step: 1 },
        { name: 'γρ', min: 0, max: 20, step: 1 },
      ],
      presets: [
        { label: 'πρ = 18, γρ = 10 (→ 15)', values: { πρ: 18, γρ: 10 } },
        { label: 'πρ = 8, γρ = 16 (→ 11)', values: { πρ: 8, γρ: 16 } },
        { label: 'πρ = 14, γρ = 12 (αμετάβλητος)', values: { πρ: 14, γρ: 12 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Προσαρμογή_Προφορικού',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΠΡΑΓΜΑΤΙΚΕΣ: πρ, γρ, τελ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ πρ, γρ',
        '  ΑΝ Α_Τ(πρ - γρ) > 5 ΤΟΤΕ',
        '    ΑΝ πρ > γρ ΤΟΤΕ',
        '      τελ ← γρ + 5',
        '    ΑΛΛΙΩΣ',
        '      τελ ← γρ - 5',
        '    ΤΕΛΟΣ_ΑΝ',
        '  ΑΛΛΙΩΣ',
        '    τελ ← πρ',
        '  ΤΕΛΟΣ_ΑΝ',
        '  ΓΡΑΨΕ τελ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'nested-if-then',
        input: 'ΔΙΑΒΑΣΕ πρ, γρ',
        cond1: 'Α_Τ(πρ-γρ) > 5',
        cond2: 'πρ > γρ',
        b1Box: 'τελ ← γρ + 5',
        b1Shape: 'rect',
        b2Box: 'τελ ← γρ - 5',
        b2Shape: 'rect',
        b3Box: 'τελ ← πρ',
        b3Shape: 'rect',
        out: 'ΓΡΑΨΕ τελ',
      },
      buildSteps({ πρ = 18, γρ = 10 }) {
        const diff = Math.abs(πρ - γρ);
        const outerTrue = diff > 5;
        const innerTrue = πρ > γρ;
        const tel = outerTrue ? (innerTrue ? γρ + 5 : γρ - 5) : πρ;

        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[210, 25]],
            vars: { πρ: '—', γρ: '—', τελ: '—' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Εκκίνηση προγράμματος προσαρμογής προφορικού βαθμού.',
          },
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: `πρ = ${πρ}, γρ = ${γρ}`,
            path: [[210, 25], [210, 86]],
            vars: { πρ, γρ, τελ: '—' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ πρ, γρ: Προφορικός πρ = ${πρ}, Γραπτός γρ = ${γρ}.`,
          },
          {
            lineIndex: 5,
            stateKind: outerTrue ? 'true' : 'false',
            activeNodeId: 'node-cond1',
            condLabel: `|${πρ}-${γρ}|=${diff} > 5 → ${outerTrue ? 'Αληθής' : 'Ψευδής'}`,
            path: [[210, 86], [210, 172]],
            vars: { πρ, γρ, τελ: '—' },
            outputs: [],
            explanation: outerTrue
              ? `Εξωτερική ΑΝ: Α_Τ(${πρ} - ${γρ}) = ${diff} > 5 → ΑΛΗΘΗΣ. Είσοδος στην εσωτερική ΑΝ.`
              : `Εξωτερική ΑΝ: Α_Τ(${πρ} - ${γρ}) = ${diff} > 5 → ΨΕΥΔΗΣ. Η εσωτερική ΑΝ παρακάμπτεται!`,
          },
        ];

        let toOutPath: Array<[number, number]>;

        if (outerTrue) {
          steps.push({
            lineIndex: 6,
            stateKind: innerTrue ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${πρ} > ${γρ} → ${innerTrue ? 'Αληθής' : 'Ψευδής'}`,
            path: [[210, 172], [334, 172], [334, 260]],
            vars: { πρ, γρ, τελ: '—' },
            outputs: [],
            explanation: innerTrue
              ? `Εσωτερική ΑΝ: ${πρ} > ${γρ} → ΑΛΗΘΗΣ (ο προφορικός είναι υψηλότερος κατά > 5).`
              : `Εσωτερική ΑΝ: ${πρ} > ${γρ} → ΨΕΥΔΗΣ (ο προφορικός είναι χαμηλότερος κατά > 5).`,
          });

          if (innerTrue) {
            steps.push({
              lineIndex: 7,
              stateKind: 'true',
              activeNodeId: 'node-b1',
              condLabel: `τελ ← ${tel}`,
              path: [[334, 260], [424, 260], [424, 343]],
              vars: { πρ, γρ, τελ: tel },
              outputs: [],
              explanation: `Μειώνεται ο προφορικός στο ανώτατο επιτρεπτό όριο: τελ ← ${γρ} + 5 = ${tel}.`,
            });
            toOutPath = [[424, 343], [424, 398], [250, 398], [250, 438]];
          } else {
            steps.push({
              lineIndex: 9,
              stateKind: 'false',
              activeNodeId: 'node-b2',
              condLabel: `τελ ← ${tel}`,
              path: [[334, 260], [250, 260], [250, 343]],
              vars: { πρ, γρ, τελ: tel },
              outputs: [],
              explanation: `Αυξάνεται ο προφορικός στο κατώτατο επιτρεπτό όριο: τελ ← ${γρ} - 5 = ${tel}.`,
            });
            toOutPath = [[250, 343], [250, 438]];
          }
        } else {
          steps.push({
            lineIndex: 12,
            stateKind: 'false',
            activeNodeId: 'node-b3',
            condLabel: `τελ ← ${tel}`,
            path: [[210, 172], [80, 172], [80, 249]],
            vars: { πρ, γρ, τελ: tel },
            outputs: [],
            explanation: `Η διαφορά είναι <= 5, οπότε ο προφορικός μένει αμετάβλητος: τελ ← ${tel}.`,
          });
          toOutPath = [[80, 249], [80, 398], [250, 398], [250, 438]];
        }

        steps.push(
          {
            lineIndex: 14,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: ${tel}`,
            path: toOutPath,
            vars: { πρ, γρ, τελ: tel },
            outputs: [`${tel}`],
            explanation: `ΓΡΑΨΕ τελ: Εμφανίζεται ο τελικός προφορικός βαθμός ${tel}.`,
          },
          {
            lineIndex: 15,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'ΤΕΛΟΣ',
            path: [[250, 438], [250, 493]],
            vars: { πρ, γρ, τελ: tel },
            outputs: [`${tel}`],
            explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκλήρωση εκτέλεσης.',
          }
        );

        return steps;
      },
      loopConversions: [
        {
          targetLoop: 'Πολλαπλή ΑΝ',
          title: 'Ισοδύναμο με Πολλαπλή ΑΝ (ΑΛΛΙΩΣ_ΑΝ)',
          lines: [
            'ΠΡΟΓΡΑΜΜΑ Προσαρμογή_Πολλαπλή',
            'ΜΕΤΑΒΛΗΤΕΣ',
            '  ΠΡΑΓΜΑΤΙΚΕΣ: πρ, γρ, τελ',
            'ΑΡΧΗ',
            '  ΔΙΑΒΑΣΕ πρ, γρ',
            '  ΑΝ Α_Τ(πρ - γρ) > 5 ΚΑΙ πρ > γρ ΤΟΤΕ',
            '    τελ ← γρ + 5',
            '  ΑΛΛΙΩΣ_ΑΝ Α_Τ(πρ - γρ) > 5 ΤΟΤΕ',
            '    τελ ← γρ - 5',
            '  ΑΛΛΙΩΣ',
            '    τελ ← πρ',
            '  ΤΕΛΟΣ_ΑΝ',
            '  ΓΡΑΨΕ τελ',
            'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
          ],
          note: 'Όταν η εσωτερική ΑΝ βρίσκεται στο ΤΟΤΕ, η 1η συνθήκη της πολλαπλής επιλογής συνδυάζει εξωτερική ΚΑΙ εσωτερική συνθήκη, ενώ η 2η (ΑΛΛΙΩΣ_ΑΝ) ελέγχει μόνο την εξωτερική (εφόσον η εσωτερική ήταν ψευδής).',
          labels: {
            kind: 'multi-if',
            input: 'ΔΙΑΒΑΣΕ πρ, γρ',
            cond1: '|πρ-γρ|>5 ΚΑΙ\nπρ > γρ',
            b1Box: 'τελ ← γρ + 5',
            b1Shape: 'rect',
            cond2: 'Α_Τ(πρ-γρ) > 5',
            b2Box: 'τελ ← γρ - 5',
            b2Shape: 'rect',
            b3Box: 'τελ ← πρ',
            b3Shape: 'rect',
            out: 'ΓΡΑΨΕ τελ',
          },
          buildSteps({ πρ = 18, γρ = 10 }) {
            const diff = Math.abs(πρ - γρ);
            const c1 = diff > 5 && πρ > γρ;
            const c2 = diff > 5;
            const tel = c1 ? γρ + 5 : c2 ? γρ - 5 : πρ;
            const steps: SimStep[] = [
              {
                lineIndex: 3,
                stateKind: 'neutral',
                activeNodeId: 'node-start',
                condLabel: 'Συνθήκη: Αναμονή',
                path: [[148, 26]],
                vars: { πρ: '—', γρ: '—', τελ: '—' },
                outputs: [],
                explanation: 'ΑΡΧΗ: Εκκίνηση της ισοδύναμης Πολλαπλής ΑΝ.',
              },
              {
                lineIndex: 4,
                stateKind: 'neutral',
                activeNodeId: 'node-input',
                condLabel: `πρ = ${πρ}, γρ = ${γρ}`,
                path: [[148, 26], [148, 90]],
                vars: { πρ, γρ, τελ: '—' },
                outputs: [],
                explanation: `ΔΙΑΒΑΣΕ πρ = ${πρ}, γρ = ${γρ}.`,
              },
              {
                lineIndex: 5,
                stateKind: c1 ? 'true' : 'false',
                activeNodeId: 'node-cond1',
                condLabel: `1η Συνθήκη: ${c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
                path: [[148, 90], [148, 176]],
                vars: { πρ, γρ, τελ: '—' },
                outputs: [],
                explanation: `1ος έλεγχος: Α_Τ(${πρ}-${γρ}) > 5 ΚΑΙ ${πρ} > ${γρ} → ${c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
              },
            ];
            let toOut: Array<[number, number]>;
            if (c1) {
              steps.push({
                lineIndex: 6,
                stateKind: 'true',
                activeNodeId: 'node-b1',
                condLabel: `τελ ← ${tel}`,
                path: [[148, 176], [362, 176]],
                vars: { πρ, γρ, τελ: tel },
                outputs: [],
                explanation: `τελ ← ${γρ} + 5 = ${tel}.`,
              });
              toOut = [[362, 176], [474, 176], [474, 414], [148, 414], [148, 452]];
            } else {
              steps.push({
                lineIndex: 7,
                stateKind: c2 ? 'true' : 'false',
                activeNodeId: 'node-cond2',
                condLabel: `2η Συνθήκη: ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
                path: [[148, 176], [148, 282]],
                vars: { πρ, γρ, τελ: '—' },
                outputs: [],
                explanation: `2ος έλεγχος: Α_Τ(${πρ}-${γρ}) = ${diff} > 5 → ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
              });
              if (c2) {
                steps.push({
                  lineIndex: 8,
                  stateKind: 'true',
                  activeNodeId: 'node-b2',
                  condLabel: `τελ ← ${tel}`,
                  path: [[148, 282], [362, 282]],
                  vars: { πρ, γρ, τελ: tel },
                  outputs: [],
                  explanation: `τελ ← ${γρ} - 5 = ${tel}.`,
                });
                toOut = [[362, 282], [474, 282], [474, 414], [148, 414], [148, 452]];
              } else {
                steps.push({
                  lineIndex: 10,
                  stateKind: 'false',
                  activeNodeId: 'node-b3',
                  condLabel: `τελ ← ${tel}`,
                  path: [[148, 282], [148, 372]],
                  vars: { πρ, γρ, τελ: tel },
                  outputs: [],
                  explanation: `ΑΛΛΙΩΣ: τελ ← ${tel}.`,
                });
                toOut = [[148, 372], [148, 452]];
              }
            }
            steps.push(
              {
                lineIndex: 12,
                stateKind: 'neutral',
                activeNodeId: 'node-out',
                condLabel: `Έξοδος: ${tel}`,
                path: toOut,
                vars: { πρ, γρ, τελ: tel },
                outputs: [`${tel}`],
                explanation: `ΓΡΑΨΕ τελ: Εμφανίζεται ${tel}.`,
              },
              {
                lineIndex: 13,
                stateKind: 'neutral',
                activeNodeId: 'node-end',
                condLabel: 'ΤΕΛΟΣ',
                path: [[148, 452], [148, 510]],
                vars: { πρ, γρ, τελ: tel },
                outputs: [`${tel}`],
                explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
              }
            );
            return steps;
          },
        },
      ],
    },
    {
      id: 'nested-both-branches',
      title: 'Εμφώλευση και στους Δύο Κλάδους (4 Περιπτώσεις)',
      summary:
        'Πλήρης εμφώλευση με ξεχωριστή εσωτερική ΑΝ τόσο στο ΤΟΤΕ όσο και στο ΑΛΛΙΩΣ (3 ΑΝ και 3 ΤΕΛΟΣ_ΑΝ), με μετατροπή σε επίπεδη Πολλαπλή ΑΝ.',
      inputsSpec: [
        { name: 'X', min: 0, max: 40, step: 1 },
        { name: 'Y', min: 0, max: 20, step: 1 },
      ],
      presets: [
        { label: 'X = 10, Y = 8 (→ Z=2)', values: { X: 10, Y: 8 } },
        { label: 'X = 10, Y = 3 (→ Z=4)', values: { X: 10, Y: 3 } },
        { label: 'X = 25, Y = 12 (→ Z=6)', values: { X: 25, Y: 12 } },
        { label: 'X = 25, Y = 5 (→ Z=8)', values: { X: 25, Y: 5 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Διπλή_Εμφώλευση',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: X, Y, Z',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ X, Y',
        '  ΑΝ X < 20 ΤΟΤΕ',
        '    ΑΝ Y > 5 ΤΟΤΕ',
        '      Z ← 2',
        '    ΑΛΛΙΩΣ',
        '      Z ← 4',
        '    ΤΕΛΟΣ_ΑΝ',
        '  ΑΛΛΙΩΣ',
        '    ΑΝ Y > 10 ΤΟΤΕ',
        '      Z ← 6',
        '    ΑΛΛΙΩΣ',
        '      Z ← 8',
        '    ΤΕΛΟΣ_ΑΝ',
        '  ΤΕΛΟΣ_ΑΝ',
        '  ΓΡΑΨΕ Z',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'nested-if-both',
        input: 'ΔΙΑΒΑΣΕ X, Y',
        cond1: 'X < 20',
        cond2: 'Y > 5',
        cond3: 'Y > 10',
        c1Box: 'Z ← 2',
        c2Box: 'Z ← 4',
        c3Box: 'Z ← 6',
        c4Box: 'Z ← 8',
        out: 'ΓΡΑΨΕ Z',
      },
      buildSteps({ X = 10, Y = 8 }) {
        const c1 = X < 20;
        const c2 = Y > 5;
        const c3 = Y > 10;
        const z = c1 ? (c2 ? 2 : 4) : c3 ? 6 : 8;

        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[290, 25]],
            vars: { X: '—', Y: '—', Z: '—' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Εκκίνηση προγράμματος με εμφώλευση και στους δύο κλάδους.',
          },
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: `X = ${X}, Y = ${Y}`,
            path: [[290, 25], [290, 84]],
            vars: { X, Y, Z: '—' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ X = ${X}, Y = ${Y}.`,
          },
          {
            lineIndex: 5,
            stateKind: c1 ? 'true' : 'false',
            activeNodeId: 'node-cond1',
            condLabel: `${X} < 20 → ${c1 ? 'Αληθής' : 'Ψευδής'}`,
            path: [[290, 84], [290, 166]],
            vars: { X, Y, Z: '—' },
            outputs: [],
            explanation: c1
              ? `Εξωτερική ΑΝ: ${X} < 20 → ΑΛΗΘΗΣ. Είσοδος στον δεξί κλάδο (εσωτερικός έλεγχος Y > 5).`
              : `Εξωτερική ΑΝ: ${X} < 20 → ΨΕΥΔΗΣ. Είσοδος στον αριστερό κλάδο ΑΛΛΙΩΣ (εσωτερικός έλεγχος Y > 10).`,
          },
        ];

        let toOutPath: Array<[number, number]>;
        if (c1) {
          steps.push({
            lineIndex: 6,
            stateKind: c2 ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${Y} > 5 → ${c2 ? 'Αληθής' : 'Ψευδής'}`,
            path: [[290, 166], [436, 166], [436, 254]],
            vars: { X, Y, Z: '—' },
            outputs: [],
            explanation: `Εσωτερική ΑΝ στο ΤΟΤΕ: ${Y} > 5 → ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
          });
          if (c2) {
            steps.push({
              lineIndex: 7,
              stateKind: 'true',
              activeNodeId: 'node-c1',
              condLabel: 'Z ← 2',
              path: [[436, 254], [516, 254], [516, 342]],
              vars: { X, Y, Z: 2 },
              outputs: [],
              explanation: 'Ισχύουν X < 20 ΚΑΙ Y > 5 → Z ← 2.',
            });
            toOutPath = [[516, 342], [516, 398], [290, 398], [290, 442]];
          } else {
            steps.push({
              lineIndex: 9,
              stateKind: 'false',
              activeNodeId: 'node-c2',
              condLabel: 'Z ← 4',
              path: [[436, 254], [362, 254], [362, 342]],
              vars: { X, Y, Z: 4 },
              outputs: [],
              explanation: 'Ισχύουν X < 20 ΚΑΙ Y <= 5 → Z ← 4.',
            });
            toOutPath = [[362, 342], [362, 398], [290, 398], [290, 442]];
          }
        } else {
          steps.push({
            lineIndex: 12,
            stateKind: c3 ? 'true' : 'false',
            activeNodeId: 'node-cond3',
            condLabel: `${Y} > 10 → ${c3 ? 'Αληθής' : 'Ψευδής'}`,
            path: [[290, 166], [144, 166], [144, 254]],
            vars: { X, Y, Z: '—' },
            outputs: [],
            explanation: `Εσωτερική ΑΝ στο ΑΛΛΙΩΣ: ${Y} > 10 → ${c3 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
          });
          if (c3) {
            steps.push({
              lineIndex: 13,
              stateKind: 'true',
              activeNodeId: 'node-c3',
              condLabel: 'Z ← 6',
              path: [[144, 254], [218, 254], [218, 342]],
              vars: { X, Y, Z: 6 },
              outputs: [],
              explanation: 'Ισχύουν X >= 20 ΚΑΙ Y > 10 → Z ← 6.',
            });
            toOutPath = [[218, 342], [218, 398], [290, 398], [290, 442]];
          } else {
            steps.push({
              lineIndex: 15,
              stateKind: 'false',
              activeNodeId: 'node-c4',
              condLabel: 'Z ← 8',
              path: [[144, 254], [64, 254], [64, 342]],
              vars: { X, Y, Z: 8 },
              outputs: [],
              explanation: 'Ισχύουν X >= 20 ΚΑΙ Y <= 10 → Z ← 8.',
            });
            toOutPath = [[64, 342], [64, 398], [290, 398], [290, 442]];
          }
        }

        steps.push(
          {
            lineIndex: 18,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: ${z}`,
            path: toOutPath,
            vars: { X, Y, Z: z },
            outputs: [`${z}`],
            explanation: `ΓΡΑΨΕ Z: Εμφανίζεται Z = ${z}.`,
          },
          {
            lineIndex: 19,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'ΤΕΛΟΣ',
            path: [[290, 442], [290, 498]],
            vars: { X, Y, Z: z },
            outputs: [`${z}`],
            explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκλήρωση εκτέλεσης.',
          }
        );
        return steps;
      },
      loopConversions: [
        {
          targetLoop: 'Πολλαπλή ΑΝ',
          title: 'Ισοδύναμο με Πολλαπλή ΑΝ (1 ΤΕΛΟΣ_ΑΝ)',
          lines: [
            'ΠΡΟΓΡΑΜΜΑ Διπλή_Εμφώλευση_Πολλαπλή',
            'ΜΕΤΑΒΛΗΤΕΣ',
            '  ΑΚΕΡΑΙΕΣ: X, Y, Z',
            'ΑΡΧΗ',
            '  ΔΙΑΒΑΣΕ X, Y',
            '  ΑΝ X < 20 ΚΑΙ Y > 5 ΤΟΤΕ',
            '    Z ← 2',
            '  ΑΛΛΙΩΣ_ΑΝ X < 20 ΤΟΤΕ',
            '    Z ← 4',
            '  ΑΛΛΙΩΣ_ΑΝ Y > 10 ΤΟΤΕ',
            '    Z ← 6',
            '  ΑΛΛΙΩΣ',
            '    Z ← 8',
            '  ΤΕΛΟΣ_ΑΝ',
            '  ΓΡΑΨΕ Z',
            'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
          ],
          note: 'Οι 4 διαδρομές των 3 εμφωλευμένων ΑΝ μετατρέπονται σε μία επίπεδη πολλαπλή επιλογή με 1 ΤΕΛΟΣ_ΑΝ. Στο 2ο ΑΛΛΙΩΣ_ΑΝ (Y > 10) ξέρουμε ήδη ότι X >= 20!',
          labels: {
            kind: 'multi-if-3',
            input: 'ΔΙΑΒΑΣΕ X, Y',
            cond1: 'X<20 ΚΑΙ Y>5',
            c1Box: 'Z ← 2',
            cond2: 'X < 20',
            c2Box: 'Z ← 4',
            cond3: 'Y > 10',
            c3Box: 'Z ← 6',
            c4Box: 'Z ← 8',
            out: 'ΓΡΑΨΕ Z',
          },
          buildSteps({ X = 10, Y = 8 }) {
            const c1 = X < 20 && Y > 5;
            const c2 = X < 20;
            const c3 = Y > 10;
            const z = c1 ? 2 : c2 ? 4 : c3 ? 6 : 8;
            const steps: SimStep[] = [
              {
                lineIndex: 3,
                stateKind: 'neutral',
                activeNodeId: 'node-start',
                condLabel: 'Συνθήκη: Αναμονή',
                path: [[148, 26]],
                vars: { X: '—', Y: '—', Z: '—' },
                outputs: [],
                explanation: 'ΑΡΧΗ: Εκκίνηση ισοδύναμης Πολλαπλής ΑΝ.',
              },
              {
                lineIndex: 4,
                stateKind: 'neutral',
                activeNodeId: 'node-input',
                condLabel: `X = ${X}, Y = ${Y}`,
                path: [[148, 26], [148, 90]],
                vars: { X, Y, Z: '—' },
                outputs: [],
                explanation: `ΔΙΑΒΑΣΕ X = ${X}, Y = ${Y}.`,
              },
              {
                lineIndex: 5,
                stateKind: c1 ? 'true' : 'false',
                activeNodeId: 'node-cond1',
                condLabel: `1η: ${c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
                path: [[148, 90], [148, 176]],
                vars: { X, Y, Z: '—' },
                outputs: [],
                explanation: `1ος έλεγχος: ${X} < 20 ΚΑΙ ${Y} > 5 → ${c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
              },
            ];
            let toOut: Array<[number, number]>;
            if (c1) {
              steps.push({
                lineIndex: 6,
                stateKind: 'true',
                activeNodeId: 'node-c1',
                condLabel: 'Z ← 2',
                path: [[148, 176], [362, 176]],
                vars: { X, Y, Z: 2 },
                outputs: [],
                explanation: 'Z ← 2.',
              });
              toOut = [[362, 176], [474, 176], [474, 520], [148, 520], [148, 558]];
            } else {
              steps.push({
                lineIndex: 7,
                stateKind: c2 ? 'true' : 'false',
                activeNodeId: 'node-cond2',
                condLabel: `2η: ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
                path: [[148, 176], [148, 282]],
                vars: { X, Y, Z: '—' },
                outputs: [],
                explanation: `2ος έλεγχος: ${X} < 20 → ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
              });
              if (c2) {
                steps.push({
                  lineIndex: 8,
                  stateKind: 'true',
                  activeNodeId: 'node-c2',
                  condLabel: 'Z ← 4',
                  path: [[148, 282], [362, 282]],
                  vars: { X, Y, Z: 4 },
                  outputs: [],
                  explanation: 'Z ← 4 (X < 20 και Y <= 5).',
                });
                toOut = [[362, 282], [474, 282], [474, 520], [148, 520], [148, 558]];
              } else {
                steps.push({
                  lineIndex: 9,
                  stateKind: c3 ? 'true' : 'false',
                  activeNodeId: 'node-cond3',
                  condLabel: `3η: ${c3 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
                  path: [[148, 282], [148, 388]],
                  vars: { X, Y, Z: '—' },
                  outputs: [],
                  explanation: `3ος έλεγχος: ${Y} > 10 (γνωρίζοντας ήδη X >= 20) → ${c3 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
                });
                if (c3) {
                  steps.push({
                    lineIndex: 10,
                    stateKind: 'true',
                    activeNodeId: 'node-c3',
                    condLabel: 'Z ← 6',
                    path: [[148, 388], [362, 388]],
                    vars: { X, Y, Z: 6 },
                    outputs: [],
                    explanation: 'Z ← 6.',
                  });
                  toOut = [[362, 388], [474, 388], [474, 520], [148, 520], [148, 558]];
                } else {
                  steps.push({
                    lineIndex: 12,
                    stateKind: 'false',
                    activeNodeId: 'node-c4',
                    condLabel: 'Z ← 8',
                    path: [[148, 388], [148, 478]],
                    vars: { X, Y, Z: 8 },
                    outputs: [],
                    explanation: 'ΑΛΛΙΩΣ: Z ← 8.',
                  });
                  toOut = [[148, 478], [148, 558]];
                }
              }
            }
            steps.push(
              {
                lineIndex: 14,
                stateKind: 'neutral',
                activeNodeId: 'node-out',
                condLabel: `Έξοδος: ${z}`,
                path: toOut,
                vars: { X, Y, Z: z },
                outputs: [`${z}`],
                explanation: `ΓΡΑΨΕ Z: Εμφανίζεται ${z}.`,
              },
              {
                lineIndex: 15,
                stateKind: 'neutral',
                activeNodeId: 'node-end',
                condLabel: 'ΤΕΛΟΣ',
                path: [[148, 558], [148, 616]],
                vars: { X, Y, Z: z },
                outputs: [`${z}`],
                explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
              }
            );
            return steps;
          },
        },
      ],
    },
    {
      id: 'nested-in-else',
      title: 'Εμφώλευση στο ΑΛΛΙΩΣ (Κατάταξη Αριθμού)',
      summary:
        'Εσωτερική ΑΝ μέσα στον κλάδο ΑΛΛΙΩΣ — η δομή από την οποία προκύπτει απευθείας η Πολλαπλή Επιλογή (ΑΛΛΙΩΣ_ΑΝ).',
      inputsSpec: [{ name: 'X', min: 0, max: 150, step: 5 }],
      presets: [
        { label: 'X = 120 (Μεγάλος)', values: { X: 120 } },
        { label: 'X = 75 (Μεσαίος)', values: { X: 75 } },
        { label: 'X = 30 (Μικρός)', values: { X: 30 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Κατάταξη_Εμφώλευση',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: X',
        '  ΧΑΡΑΚΤΗΡΕΣ: κατ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ X',
        '  ΑΝ X > 100 ΤΟΤΕ',
        "    κατ ← 'Μεγάλος'",
        '  ΑΛΛΙΩΣ',
        '    ΑΝ X > 50 ΤΟΤΕ',
        "      κατ ← 'Μεσαίος'",
        '    ΑΛΛΙΩΣ',
        "      κατ ← 'Μικρός'",
        '    ΤΕΛΟΣ_ΑΝ',
        '  ΤΕΛΟΣ_ΑΝ',
        '  ΓΡΑΨΕ κατ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'nested-if',
        input: 'ΔΙΑΒΑΣΕ X',
        cond1: 'X > 100',
        b1Box: "κατ ← 'Μεγάλος'",
        cond2: 'X > 50',
        b2Box: "κατ ← 'Μεσαίος'",
        b3Box: "κατ ← 'Μικρός'",
        out: 'ΓΡΑΨΕ κατ',
      },
      buildSteps({ X = 75 }) {
        const c1 = X > 100;
        const c2 = X > 50;
        const cat = c1 ? 'Μεγάλος' : c2 ? 'Μεσαίος' : 'Μικρός';
        const steps: SimStep[] = [
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[290, 25]],
            vars: { X: '—', κατ: '—' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Εμφώλευση στον κλάδο ΑΛΛΙΩΣ.',
          },
          {
            lineIndex: 5,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: `X = ${X}`,
            path: [[290, 25], [290, 86]],
            vars: { X, κατ: '—' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ X: Εισάγεται X = ${X}.`,
          },
          {
            lineIndex: 6,
            stateKind: c1 ? 'true' : 'false',
            activeNodeId: 'node-cond1',
            condLabel: `${X} > 100 → ${c1 ? 'Αληθής' : 'Ψευδής'}`,
            path: [[290, 86], [290, 172]],
            vars: { X, κατ: '—' },
            outputs: [],
            explanation: c1
              ? `Εξωτερική ΑΝ: ${X} > 100 → ΑΛΗΘΗΣ. Δεν ελέγχεται η εσωτερική ΑΝ.`
              : `Εξωτερική ΑΝ: ${X} > 100 → ΨΕΥΔΗΣ. Η ροή περνά στο ΑΛΛΙΩΣ όπου βρίσκεται η εσωτερική ΑΝ.`,
          },
        ];

        let toOut: Array<[number, number]>;
        if (c1) {
          steps.push({
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-b1',
            condLabel: "κατ ← 'Μεγάλος'",
            path: [[290, 172], [424, 172], [424, 249]],
            vars: { X, κατ: "'Μεγάλος'" },
            outputs: [],
            explanation: "κατ ← 'Μεγάλος'.",
          });
          toOut = [[424, 249], [424, 398], [256, 398], [256, 438]];
        } else {
          steps.push({
            lineIndex: 9,
            stateKind: c2 ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${X} > 50 → ${c2 ? 'Αληθής' : 'Ψευδής'}`,
            path: [[290, 172], [166, 172], [166, 260]],
            vars: { X, κατ: '—' },
            outputs: [],
            explanation: `Εσωτερική ΑΝ: ${X} > 50 (γνωρίζοντας ήδη X <= 100) → ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
          });
          if (c2) {
            steps.push({
              lineIndex: 10,
              stateKind: 'true',
              activeNodeId: 'node-b2',
              condLabel: "κατ ← 'Μεσαίος'",
              path: [[166, 260], [256, 260], [256, 343]],
              vars: { X, κατ: "'Μεσαίος'" },
              outputs: [],
              explanation: "κατ ← 'Μεσαίος' (50 < X <= 100).",
            });
            toOut = [[256, 343], [256, 438]];
          } else {
            steps.push({
              lineIndex: 12,
              stateKind: 'false',
              activeNodeId: 'node-b3',
              condLabel: "κατ ← 'Μικρός'",
              path: [[166, 260], [80, 260], [80, 343]],
              vars: { X, κατ: "'Μικρός'" },
              outputs: [],
              explanation: "κατ ← 'Μικρός' (X <= 50).",
            });
            toOut = [[80, 343], [80, 398], [256, 398], [256, 438]];
          }
        }

        steps.push(
          {
            lineIndex: 15,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: ${cat}`,
            path: toOut,
            vars: { X, κατ: `'${cat}'` },
            outputs: [cat],
            explanation: `ΓΡΑΨΕ κατ: Εμφανίζεται '${cat}'.`,
          },
          {
            lineIndex: 16,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'ΤΕΛΟΣ',
            path: [[256, 438], [256, 493]],
            vars: { X, κατ: `'${cat}'` },
            outputs: [cat],
            explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          }
        );
        return steps;
      },
      loopConversions: [
        {
          targetLoop: 'Πολλαπλή ΑΝ',
          title: 'Ισοδύναμο με Πολλαπλή ΑΝ (ΑΛΛΙΩΣ_ΑΝ)',
          lines: [
            'ΠΡΟΓΡΑΜΜΑ Κατάταξη_Πολλαπλή',
            'ΜΕΤΑΒΛΗΤΕΣ',
            '  ΑΚΕΡΑΙΕΣ: X',
            '  ΧΑΡΑΚΤΗΡΕΣ: κατ',
            'ΑΡΧΗ',
            '  ΔΙΑΒΑΣΕ X',
            '  ΑΝ X > 100 ΤΟΤΕ',
            "    κατ ← 'Μεγάλος'",
            '  ΑΛΛΙΩΣ_ΑΝ X > 50 ΤΟΤΕ',
            "    κατ ← 'Μεσαίος'",
            '  ΑΛΛΙΩΣ',
            "    κατ ← 'Μικρός'",
            '  ΤΕΛΟΣ_ΑΝ',
            '  ΓΡΑΨΕ κατ',
            'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
          ],
          note: 'Κάθε ζεύγος ΑΛΛΙΩΣ + εσωτερική ΑΝ συμπτύσσεται απευθείας σε ΑΛΛΙΩΣ_ΑΝ, μειώνοντας τα δύο ΤΕΛΟΣ_ΑΝ σε ένα.',
          labels: {
            kind: 'multi-if',
            input: 'ΔΙΑΒΑΣΕ X',
            cond1: 'X > 100',
            b1Box: "κατ ← 'Μεγάλος'",
            cond2: 'X > 50',
            b2Box: "κατ ← 'Μεσαίος'",
            b3Box: "κατ ← 'Μικρός'",
            out: 'ΓΡΑΨΕ κατ',
          },
          buildSteps({ X = 75 }) {
            const c1 = X > 100;
            const c2 = X > 50;
            const cat = c1 ? 'Μεγάλος' : c2 ? 'Μεσαίος' : 'Μικρός';
            const steps: SimStep[] = [
              {
                lineIndex: 4,
                stateKind: 'neutral',
                activeNodeId: 'node-start',
                condLabel: 'Συνθήκη: Αναμονή',
                path: [[148, 26]],
                vars: { X: '—', κατ: '—' },
                outputs: [],
                explanation: 'ΑΡΧΗ: Εκκίνηση ισοδύναμης Πολλαπλής ΑΝ.',
              },
              {
                lineIndex: 5,
                stateKind: 'neutral',
                activeNodeId: 'node-input',
                condLabel: `X = ${X}`,
                path: [[148, 26], [148, 90]],
                vars: { X, κατ: '—' },
                outputs: [],
                explanation: `ΔΙΑΒΑΣΕ X = ${X}.`,
              },
              {
                lineIndex: 6,
                stateKind: c1 ? 'true' : 'false',
                activeNodeId: 'node-cond1',
                condLabel: `${X} > 100 → ${c1 ? 'Αληθής' : 'Ψευδής'}`,
                path: [[148, 90], [148, 176]],
                vars: { X, κατ: '—' },
                outputs: [],
                explanation: `1ος έλεγχος: ${X} > 100 → ${c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
              },
            ];
            let toOut: Array<[number, number]>;
            if (c1) {
              steps.push({
                lineIndex: 7,
                stateKind: 'true',
                activeNodeId: 'node-b1',
                condLabel: "κατ ← 'Μεγάλος'",
                path: [[148, 176], [362, 176]],
                vars: { X, κατ: "'Μεγάλος'" },
                outputs: [],
                explanation: "κατ ← 'Μεγάλος'.",
              });
              toOut = [[362, 176], [474, 176], [474, 414], [148, 414], [148, 452]];
            } else {
              steps.push({
                lineIndex: 8,
                stateKind: c2 ? 'true' : 'false',
                activeNodeId: 'node-cond2',
                condLabel: `${X} > 50 → ${c2 ? 'Αληθής' : 'Ψευδής'}`,
                path: [[148, 176], [148, 282]],
                vars: { X, κατ: '—' },
                outputs: [],
                explanation: `2ος έλεγχος: ${X} > 50 → ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
              });
              if (c2) {
                steps.push({
                  lineIndex: 9,
                  stateKind: 'true',
                  activeNodeId: 'node-b2',
                  condLabel: "κατ ← 'Μεσαίος'",
                  path: [[148, 282], [362, 282]],
                  vars: { X, κατ: "'Μεσαίος'" },
                  outputs: [],
                  explanation: "κατ ← 'Μεσαίος'.",
                });
                toOut = [[362, 282], [474, 282], [474, 414], [148, 414], [148, 452]];
              } else {
                steps.push({
                  lineIndex: 11,
                  stateKind: 'false',
                  activeNodeId: 'node-b3',
                  condLabel: "κατ ← 'Μικρός'",
                  path: [[148, 282], [148, 372]],
                  vars: { X, κατ: "'Μικρός'" },
                  outputs: [],
                  explanation: "ΑΛΛΙΩΣ: κατ ← 'Μικρός'.",
                });
                toOut = [[148, 372], [148, 452]];
              }
            }
            steps.push(
              {
                lineIndex: 13,
                stateKind: 'neutral',
                activeNodeId: 'node-out',
                condLabel: `Έξοδος: ${cat}`,
                path: toOut,
                vars: { X, κατ: `'${cat}'` },
                outputs: [cat],
                explanation: `ΓΡΑΨΕ κατ: '${cat}'.`,
              },
              {
                lineIndex: 14,
                stateKind: 'neutral',
                activeNodeId: 'node-end',
                condLabel: 'ΤΕΛΟΣ',
                path: [[148, 452], [148, 510]],
                vars: { X, κατ: `'${cat}'` },
                outputs: [cat],
                explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
              }
            );
            return steps;
          },
        },
      ],
    },
    {
      id: 'nested-bool-collapse',
      title: 'Συμπύκνωση Λογικής Εμφώλευσης σε Εκχώρηση',
      summary:
        'Πώς μια εμφωλευμένη ΑΝ που απλώς αναθέτει ΑΛΗΘΗΣ/ΨΕΥΔΗΣ σε μια λογική μεταβλητή Z απλοποιείται σε μία μόνο εντολή: Z ← (X > 10) ΚΑΙ (Y < 5).',
      inputsSpec: [
        { name: 'X', min: 0, max: 20, step: 1 },
        { name: 'Y', min: 0, max: 10, step: 1 },
      ],
      presets: [
        { label: 'X = 15, Y = 3 (→ ΑΛΗΘΗΣ)', values: { X: 15, Y: 3 } },
        { label: 'X = 15, Y = 7 (→ ΨΕΥΔΗΣ)', values: { X: 15, Y: 7 } },
        { label: 'X = 5, Y = 2 (→ ΨΕΥΔΗΣ)', values: { X: 5, Y: 2 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Λογική_Εμφώλευση',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: X, Y',
        '  ΛΟΓΙΚΕΣ: Z',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ X, Y',
        '  ΑΝ X > 10 ΤΟΤΕ',
        '    ΑΝ Y < 5 ΤΟΤΕ',
        '      Z ← ΑΛΗΘΗΣ',
        '    ΑΛΛΙΩΣ',
        '      Z ← ΨΕΥΔΗΣ',
        '    ΤΕΛΟΣ_ΑΝ',
        '  ΑΛΛΙΩΣ',
        '    Z ← ΨΕΥΔΗΣ',
        '  ΤΕΛΟΣ_ΑΝ',
        '  ΓΡΑΨΕ Z',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'nested-if-then',
        input: 'ΔΙΑΒΑΣΕ X, Y',
        cond1: 'X > 10',
        cond2: 'Y < 5',
        b1Box: 'Z ← ΑΛΗΘΗΣ',
        b2Box: 'Z ← ΨΕΥΔΗΣ',
        b3Box: 'Z ← ΨΕΥΔΗΣ',
        out: 'ΓΡΑΨΕ Z',
      },
      buildSteps({ X = 15, Y = 3 }) {
        const c1 = X > 10;
        const c2 = Y < 5;
        const zStr = c1 && c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ';

        const steps: SimStep[] = [
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[210, 25]],
            vars: { X: '—', Y: '—', Z: '—' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Εμφωλευμένος έλεγχος που αποδίδει λογική τιμή στη Z.',
          },
          {
            lineIndex: 5,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: `X = ${X}, Y = ${Y}`,
            path: [[210, 25], [210, 86]],
            vars: { X, Y, Z: '—' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ X = ${X}, Y = ${Y}.`,
          },
          {
            lineIndex: 6,
            stateKind: c1 ? 'true' : 'false',
            activeNodeId: 'node-cond1',
            condLabel: `${X} > 10 → ${c1 ? 'Αληθής' : 'Ψευδής'}`,
            path: [[210, 86], [210, 172]],
            vars: { X, Y, Z: '—' },
            outputs: [],
            explanation: c1
              ? `Εξωτερική ΑΝ: ${X} > 10 → ΑΛΗΘΗΣ. Ελέγχεται τώρα και η Y < 5.`
              : `Εξωτερική ΑΝ: ${X} > 10 → ΨΕΥΔΗΣ. Μετάβαση απευθείας στο ΑΛΛΙΩΣ (Z ← ΨΕΥΔΗΣ).`,
          },
        ];

        let toOut: Array<[number, number]>;
        if (c1) {
          steps.push({
            lineIndex: 7,
            stateKind: c2 ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${Y} < 5 → ${c2 ? 'Αληθής' : 'Ψευδής'}`,
            path: [[210, 172], [334, 172], [334, 260]],
            vars: { X, Y, Z: '—' },
            outputs: [],
            explanation: `Εσωτερική ΑΝ: ${Y} < 5 → ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
          });
          if (c2) {
            steps.push({
              lineIndex: 8,
              stateKind: 'true',
              activeNodeId: 'node-b1',
              condLabel: 'Z ← ΑΛΗΘΗΣ',
              path: [[334, 260], [424, 260], [424, 343]],
              vars: { X, Y, Z: 'ΑΛΗΘΗΣ' },
              outputs: [],
              explanation: 'Και οι δύο συνθήκες αληθείς → Z ← ΑΛΗΘΗΣ.',
            });
            toOut = [[424, 343], [424, 398], [250, 398], [250, 438]];
          } else {
            steps.push({
              lineIndex: 10,
              stateKind: 'false',
              activeNodeId: 'node-b2',
              condLabel: 'Z ← ΨΕΥΔΗΣ',
              path: [[334, 260], [250, 260], [250, 343]],
              vars: { X, Y, Z: 'ΨΕΥΔΗΣ' },
              outputs: [],
              explanation: 'Η εσωτερική συνθήκη απέτυχε → Z ← ΨΕΥΔΗΣ.',
            });
            toOut = [[250, 343], [250, 438]];
          }
        } else {
          steps.push({
            lineIndex: 13,
            stateKind: 'false',
            activeNodeId: 'node-b3',
            condLabel: 'Z ← ΨΕΥΔΗΣ',
            path: [[210, 172], [80, 172], [80, 249]],
            vars: { X, Y, Z: 'ΨΕΥΔΗΣ' },
            outputs: [],
            explanation: 'Εξωτερικό ΑΛΛΙΩΣ → Z ← ΨΕΥΔΗΣ.',
          });
          toOut = [[80, 249], [80, 398], [250, 398], [250, 438]];
        }

        steps.push(
          {
            lineIndex: 15,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: ${zStr}`,
            path: toOut,
            vars: { X, Y, Z: zStr },
            outputs: [zStr],
            explanation: `ΓΡΑΨΕ Z: Εμφανίζεται ${zStr}.`,
          },
          {
            lineIndex: 16,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'ΤΕΛΟΣ',
            path: [[250, 438], [250, 493]],
            vars: { X, Y, Z: zStr },
            outputs: [zStr],
            explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
          }
        );
        return steps;
      },
      loopConversions: [
        {
          targetLoop: 'Λογική Εκχώρηση',
          title: 'Συμπύκνωση σε 1 Εντολή Εκχώρησης (χωρίς ΑΝ)',
          lines: [
            'ΠΡΟΓΡΑΜΜΑ Λογική_Εκχώρηση',
            'ΜΕΤΑΒΛΗΤΕΣ',
            '  ΑΚΕΡΑΙΕΣ: X, Y',
            '  ΛΟΓΙΚΕΣ: Z',
            'ΑΡΧΗ',
            '  ΔΙΑΒΑΣΕ X, Y',
            '  Z ← (X > 10) ΚΑΙ (Y < 5)',
            '  ΓΡΑΨΕ Z',
            'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
          ],
          note: 'Η Z γίνεται ΑΛΗΘΗΣ μόνο όταν ισχύουν ταυτόχρονα X > 10 ΚΑΙ Y < 5. Άρα ολόκληρη η εμφωλευμένη ΑΝ αντικαθίσταται από τη λογική έκφραση Z ← (X > 10) ΚΑΙ (Y < 5)!',
          labels: {
            kind: 'sequence',
            input: 'ΔΙΑΒΑΣΕ X, Y',
            proc1: 'Z ← (X>10) ΚΑΙ (Y<5)',
            proc2: 'Τελική τιμή Z',
            out: 'ΓΡΑΨΕ Z',
          },
          buildSteps({ X = 15, Y = 3 }) {
            const c1 = X > 10;
            const c2 = Y < 5;
            const zStr = c1 && c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ';
            return [
              {
                lineIndex: 4,
                stateKind: 'neutral',
                activeNodeId: 'node-start',
                condLabel: 'Εκκίνηση',
                path: [[200, 27]],
                vars: { X: '—', Y: '—', Z: '—' },
                outputs: [],
                explanation: 'ΑΡΧΗ: Εκκίνηση απλοποιημένου προγράμματος (Δομή Ακολουθίας).',
              },
              {
                lineIndex: 5,
                stateKind: 'neutral',
                activeNodeId: 'node-input',
                condLabel: `X = ${X}, Y = ${Y}`,
                path: [[200, 27], [200, 92]],
                vars: { X, Y, Z: '—' },
                outputs: [],
                explanation: `ΔΙΑΒΑΣΕ X = ${X}, Y = ${Y}.`,
              },
              {
                lineIndex: 6,
                stateKind: c1 && c2 ? 'true' : 'false',
                activeNodeId: 'node-proc1',
                condLabel: `Z ← ${zStr}`,
                path: [[200, 92], [200, 160]],
                vars: { X, Y, Z: zStr },
                outputs: [],
                explanation: `(${X} > 10) είναι ${c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'} και (${Y} < 5) είναι ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'} → Z ← ${zStr}.`,
              },
              {
                lineIndex: 6,
                stateKind: 'neutral',
                activeNodeId: 'node-proc2',
                condLabel: `Z = ${zStr}`,
                path: [[200, 160], [200, 228]],
                vars: { X, Y, Z: zStr },
                outputs: [],
                explanation: `Χωρίς καμία δομή ΑΝ, η μεταβλητή Z έχει ακριβώς την ίδια τιμή (${zStr})!`,
              },
              {
                lineIndex: 7,
                stateKind: 'neutral',
                activeNodeId: 'node-out',
                condLabel: `Έξοδος: ${zStr}`,
                path: [[200, 228], [200, 296]],
                vars: { X, Y, Z: zStr },
                outputs: [zStr],
                explanation: `ΓΡΑΨΕ Z: Εμφανίζεται ${zStr}.`,
              },
              {
                lineIndex: 8,
                stateKind: 'neutral',
                activeNodeId: 'node-end',
                condLabel: 'ΤΕΛΟΣ',
                path: [[200, 296], [200, 358]],
                vars: { X, Y, Z: zStr },
                outputs: [zStr],
                explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
              },
            ];
          },
        },
      ],
    },
  ],
  traps: [
    {
      title: 'Παγίδα 1: Διαφορετικό πλήθος ΑΝ και ΤΕΛΟΣ_ΑΝ',
      description:
        'Σε κάθε εμφωλευμένη δομή επιλογής πρέπει να υπάρχουν ακριβώς τόσα ΤΕΛΟΣ_ΑΝ όσα και ΑΝ. Αν ξεχαστεί ένα ΤΕΛΟΣ_ΑΝ, το πρόγραμμα έχει συντακτικό λάθος.',
      badCode: `ΑΝ X > 0 ΤΟΤΕ\n  ΑΝ Y > 0 ΤΟΤΕ\n    ΓΡΑΨΕ 'Α'\n  ΑΛΛΙΩΣ\n    ΓΡΑΨΕ 'Β'\nΤΕΛΟΣ_ΑΝ  ! Λείπει 1 ΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ X > 0 ΤΟΤΕ\n  ΑΝ Y > 0 ΤΟΤΕ\n    ΓΡΑΨΕ 'Α'\n  ΑΛΛΙΩΣ\n    ΓΡΑΨΕ 'Β'\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 2: Παραπλανητική εσοχή — σε ποιο ΑΝ ανήκει το ΑΛΛΙΩΣ;',
      description:
        'Ο υπολογιστής δεν κρίνει από τα κενά (εσοχή), αλλά αντιστοιχίζει κάθε ΑΛΛΙΩΣ στο πιο πρόσφατο ανοιχτό ΑΝ. Κλείνε πάντα την εσωτερική ΑΝ με ΤΕΛΟΣ_ΑΝ πριν το εξωτερικό ΑΛΛΙΩΣ.',
      badCode: `ΑΝ α > 0 ΤΟΤΕ\n  ΑΝ β > 0 ΤΟΤΕ\n    ΓΡΑΨΕ '1'\nΑΛΛΙΩΣ  ! Ανήκει στο β > 0!\n  ΓΡΑΨΕ '2'\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ α > 0 ΤΟΤΕ\n  ΑΝ β > 0 ΤΟΤΕ\n    ΓΡΑΨΕ '1'\n  ΤΕΛΟΣ_ΑΝ\nΑΛΛΙΩΣ  ! Τώρα ανήκει στο α > 0\n  ΓΡΑΨΕ '2'\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 3: Εσωτερικός έλεγχος όταν η εξωτερική συνθήκη είναι ΨΕΥΔΗΣ',
      description:
        'Πολλοί μαθητές ελέγχουν την εσωτερική ΑΝ ακόμα κι όταν η εξωτερική ΑΝ (στον κλάδο ΤΟΤΕ της οποίας βρίσκεται) βγήκε ΨΕΥΔΗΣ. Αν η εξωτερική αποτύχει, η εσωτερική δεν εξετάζεται καθόλου.',
      badCode: `! Για X = 2, Y = 9:\n! Λάθος σκέψη: Y > 5 → 'Β'`,
      goodCode: `ΑΝ X > 10 ΤΟΤΕ  ! 2>10 Ψευδής\n  ΑΝ Y > 5 ΤΟΤΕ\n    ΓΡΑΨΕ 'Β'\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΑΝ  ! Δεν τυπώνει τίποτα`,
    },
    {
      title: 'Παγίδα 4: Λάθος 2ος κλάδος κατά τη μετατροπή εμφώλευσης (ΤΟΤΕ) σε ΑΛΛΙΩΣ_ΑΝ',
      description:
        'Κατά τη μετατροπή εμφώλευσης μέσα στο ΤΟΤΕ σε Πολλαπλή ΑΝ, το ΑΛΛΙΩΣ της εσωτερικής ΑΝ εκτελείται όταν σ1 είναι Αληθής και σ2 Ψευδής — όχι απλώς όταν σ2 είναι Ψευδής!',
      badCode: `ΑΝ X > 10 ΚΑΙ Y > 5 ΤΟΤΕ\n  Z ← 1\nΑΛΛΙΩΣ_ΑΝ Y <= 5 ΤΟΤΕ ! ΛΑΘΟΣ!\n  Z ← 2\nΑΛΛΙΩΣ\n  Z ← 3\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ X > 10 ΚΑΙ Y > 5 ΤΟΤΕ\n  Z ← 1\nΑΛΛΙΩΣ_ΑΝ X > 10 ΤΟΤΕ ! Σωστό\n  Z ← 2\nΑΛΛΙΩΣ\n  Z ← 3\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 5: Περιττή εμφώλευση ΑΝ για ανάθεση λογικής τιμής',
      description:
        'Όταν μία εμφωλευμένη ΑΝ καταλήγει απλώς να δίνει ΑΛΗΘΗΣ ή ΨΕΥΔΗΣ σε μία λογική μεταβλητή, είναι πιο καθαρό και γρήγορο να γραφεί ως μία εντολή λογικής εκχώρησης.',
      badCode: `ΑΝ X > 10 ΤΟΤΕ\n  ΑΝ Y < 5 ΤΟΤΕ\n    Z ← ΑΛΗΘΗΣ\n  ΑΛΛΙΩΣ\n    Z ← ΨΕΥΔΗΣ\n  ΤΕΛΟΣ_ΑΝ\nΑΛΛΙΩΣ\n  Z ← ΨΕΥΔΗΣ\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `! Πλήρως ισοδύναμη 1 εντολή:\nZ ← (X > 10) ΚΑΙ (Y < 5)`,
    },
  ],
};

export const NESTED_IF_QUIZZES: QuizQuestion[] = [
  {
    id: 'nif-q1',
    unitId: 'nested-if',
    question:
      '1. Πόσα ΤΕΛΟΣ_ΑΝ απαιτούνται σε μία δομή όπου μία ΑΝ περιέχει από μία εσωτερική ΑΝ τόσο στον κλάδο ΤΟΤΕ όσο και στον κλάδο ΑΛΛΙΩΣ;',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
    feedback:
      'Υπάρχουν συνολικά 3 εντολές ΑΝ (1 εξωτερική + 2 εσωτερικές), άρα απαιτούνται ακριβώς 3 ΤΕΛΟΣ_ΑΝ.',
  },
  {
    id: 'nif-q2',
    unitId: 'nested-if',
    question: '2. Τι θα εμφανίσει ο παρακάτω κώδικας για X = 4, Y = 10;',
    code: "ΑΝ X > 5 ΤΟΤΕ\n  ΑΝ Y > 5 ΤΟΤΕ\n    ΓΡΑΨΕ 'Α'\n  ΑΛΛΙΩΣ\n    ΓΡΑΨΕ 'Β'\n  ΤΕΛΟΣ_ΑΝ\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Γ'\nΤΕΛΟΣ_ΑΝ",
    options: ['Α', 'Β', 'Γ', 'Α και Γ'],
    correctIndex: 2,
    feedback:
      "Η εξωτερική συνθήκη 4 > 5 είναι Ψευδής, οπότε η εσωτερική ΑΝ δεν ελέγχεται καθόλου και εκτελείται το εξωτερικό ΑΛΛΙΩΣ ('Γ').",
  },
  {
    id: 'nif-q3',
    unitId: 'nested-if',
    question: '3. Τι θα εμφανίσει ο παρακάτω κώδικας για X = 12, Y = 3;',
    code: "ΑΝ X < 20 ΤΟΤΕ\n  ΑΝ Y > 5 ΤΟΤΕ\n    Z ← 2\n  ΑΛΛΙΩΣ\n    Z ← 4\n  ΤΕΛΟΣ_ΑΝ\nΑΛΛΙΩΣ\n  ΑΝ Y > 10 ΤΟΤΕ\n    Z ← 6\n  ΑΛΛΙΩΣ\n    Z ← 8\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ Z",
    options: ['2', '4', '6', '8'],
    correctIndex: 1,
    feedback:
      '12 < 20 είναι Αληθής → μπαίνουμε στο ΤΟΤΕ. Εκεί 3 > 5 είναι Ψευδής → εκτελείται το εσωτερικό ΑΛΛΙΩΣ και Z ← 4.',
  },
  {
    id: 'nif-q4',
    unitId: 'nested-if',
    question:
      '4. Για τις τιμές πρ = 19, γρ = 11, ποια θα είναι η τιμή της τελ στον παρακάτω αλγόριθμο;',
    code: 'ΑΝ Α_Τ(πρ - γρ) > 5 ΤΟΤΕ\n  ΑΝ πρ > γρ ΤΟΤΕ\n    τελ ← γρ + 5\n  ΑΛΛΙΩΣ\n    τελ ← γρ - 5\n  ΤΕΛΟΣ_ΑΝ\nΑΛΛΙΩΣ\n  τελ ← πρ\nΤΕΛΟΣ_ΑΝ',
    options: ['19', '16', '6', '11'],
    correctIndex: 1,
    feedback:
      'Α_Τ(19 - 11) = 8 > 5 (Αληθής) και 19 > 11 (Αληθής), άρα τελ ← 11 + 5 = 16.',
  },
  {
    id: 'nif-q5',
    unitId: 'nested-if',
    question:
      '5. Ποια πολλαπλή δομή επιλογής είναι ΠΛΗΡΩΣ ΙΣΟΔΥΝΑΜΗ με τον παρακάτω εμφωλευμένο κώδικα;',
    code: 'ΑΝ X > 10 ΤΟΤΕ\n  ΑΝ Y > 5 ΤΟΤΕ\n    Z ← 1\n  ΑΛΛΙΩΣ\n    Z ← 2\n  ΤΕΛΟΣ_ΑΝ\nΑΛΛΙΩΣ\n  Z ← 3\nΤΕΛΟΣ_ΑΝ',
    options: [
      'ΑΝ X > 10 ΚΑΙ Y > 5 ΤΟΤΕ Z ← 1 ΑΛΛΙΩΣ_ΑΝ X > 10 ΤΟΤΕ Z ← 2 ΑΛΛΙΩΣ Z ← 3 ΤΕΛΟΣ_ΑΝ',
      'ΑΝ X > 10 ΚΑΙ Y > 5 ΤΟΤΕ Z ← 1 ΑΛΛΙΩΣ_ΑΝ Y <= 5 ΤΟΤΕ Z ← 2 ΑΛΛΙΩΣ Z ← 3 ΤΕΛΟΣ_ΑΝ',
      'ΑΝ X > 10 Ή Y > 5 ΤΟΤΕ Z ← 1 ΑΛΛΙΩΣ_ΑΝ X > 10 ΤΟΤΕ Z ← 2 ΑΛΛΙΩΣ Z ← 3 ΤΕΛΟΣ_ΑΝ',
      'ΑΝ Y > 5 ΤΟΤΕ Z ← 1 ΑΛΛΙΩΣ_ΑΝ X > 10 ΤΟΤΕ Z ← 2 ΑΛΛΙΩΣ Z ← 3 ΤΕΛΟΣ_ΑΝ',
    ],
    correctIndex: 0,
    feedback:
      'Το Z ← 1 εκτελείται όταν X > 10 ΚΑΙ Y > 5. Αν αυτό αποτύχει, το ΑΛΛΙΩΣ_ΑΝ X > 10 πιάνει την περίπτωση X > 10 ΚΑΙ Y <= 5 (Z ← 2), και το τελικό ΑΛΛΙΩΣ το X <= 10 (Z ← 3).',
  },
  {
    id: 'nif-q6',
    unitId: 'nested-if',
    question:
      '6. Με ποια ΜΟΝΑΔΙΚΗ εντολή εκχώρησης μπορεί να αντικατασταθεί ισοδύναμα ο παρακάτω κώδικας;',
    code: 'ΑΝ α > 0 ΤΟΤΕ\n  ΑΝ β < 10 ΤΟΤΕ\n    έγκυρο ← ΑΛΗΘΗΣ\n  ΑΛΛΙΩΣ\n    έγκυρο ← ΨΕΥΔΗΣ\n  ΤΕΛΟΣ_ΑΝ\nΑΛΛΙΩΣ\n  έγκυρο ← ΨΕΥΔΗΣ\nΤΕΛΟΣ_ΑΝ',
    options: [
      'έγκυρο ← (α > 0) Ή (β < 10)',
      'έγκυρο ← (α > 0) ΚΑΙ (β < 10)',
      'έγκυρο ← (α <= 0) ΚΑΙ (β < 10)',
      'έγκυρο ← ΟΧΙ (α > 0)',
    ],
    correctIndex: 1,
    feedback:
      'Η μεταβλητή έγκυρο παίρνει ΑΛΗΘΗΣ μόνο όταν ισχύουν ταυτόχρονα α > 0 ΚΑΙ β < 10, αλλιώς ΨΕΥΔΗΣ.',
  },
  {
    id: 'nif-q7',
    unitId: 'nested-if',
    question:
      '7. Σε ποια εντολή ΑΝ αντιστοιχεί το ΑΛΛΙΩΣ στον παρακάτω κώδικα στη ΓΛΩΣΣΑ;',
    code: "ΑΝ α > 0 ΤΟΤΕ\n  ΑΝ β > 0 ΤΟΤΕ\n    ΓΡΑΨΕ '1'\n  ΑΛΛΙΩΣ\n    ΓΡΑΨΕ '2'\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΑΝ",
    options: [
      'Στην εξωτερική ΑΝ α > 0',
      'Στην εσωτερική ΑΝ β > 0',
      'Και στις δύο ταυτόχρονα',
      'Σε καμία (υπάρχει συντακτικό λάθος)',
    ],
    correctIndex: 1,
    feedback:
      'Κάθε ΑΛΛΙΩΣ αντιστοιχεί πάντα στην πιο πρόσφατη ανοιχτή ΑΝ που δεν έχει κλείσει ακόμη με ΤΕΛΟΣ_ΑΝ, δηλαδή στην ΑΝ β > 0.',
  },
  {
    id: 'nif-q8',
    unitId: 'nested-if',
    question: '8. Τι θα εμφανίσει ο κώδικας για X = 25, Y = 12;',
    code: 'ΑΝ X < 20 ΤΟΤΕ\n  ΑΝ Y > 5 ΤΟΤΕ\n    Z ← 2\n  ΑΛΛΙΩΣ\n    Z ← 4\n  ΤΕΛΟΣ_ΑΝ\nΑΛΛΙΩΣ\n  ΑΝ Y > 10 ΤΟΤΕ\n    Z ← 6\n  ΑΛΛΙΩΣ\n    Z ← 8\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ Z',
    options: ['2', '4', '6', '8'],
    correctIndex: 2,
    feedback:
      '25 < 20 είναι Ψευδής → πηγαίνουμε στο εξωτερικό ΑΛΛΙΩΣ. Εκεί 12 > 10 είναι Αληθής → Z ← 6.',
  },
  {
    id: 'nif-q9',
    unitId: 'nested-if',
    question:
      '9. Σωστό ή Λάθος: Κάθε εμφωλευμένη δομή επιλογής μέσα στον κλάδο ΑΛΛΙΩΣ μπορεί να γραφεί ισοδύναμα ως Πολλαπλή Επιλογή (ΑΝ ... ΑΛΛΙΩΣ_ΑΝ ... ΤΕΛΟΣ_ΑΝ).',
    options: ['Σωστό', 'Λάθος'],
    correctIndex: 0,
    feedback:
      'Σωστό! Το ΑΛΛΙΩΣ που περιέχει απευθείας μία ΑΝ συμπτύσσεται ακριβώς σε ΑΛΛΙΩΣ_ΑΝ με ένα μόνο ΤΕΛΟΣ_ΑΝ.',
  },
  {
    id: 'nif-q10',
    unitId: 'nested-if',
    question: '10. Τι θα εμφανίσει ο παρακάτω κώδικας για α = 10, β = 5;',
    code: "ΑΝ α >= 10 ΤΟΤΕ\n  ΑΝ β > 5 ΤΟΤΕ\n    ΓΡΑΨΕ 'Α'\n  ΤΕΛΟΣ_ΑΝ\n  ΓΡΑΨΕ 'Β'\nΤΕΛΟΣ_ΑΝ",
    options: ['Α', 'Β', 'Α και Β', 'Τίποτα'],
    correctIndex: 1,
    feedback:
      "10 >= 10 είναι Αληθής. Η εσωτερική 5 > 5 είναι Ψευδής, οπότε δεν τυπώνεται 'Α', αλλά η ΓΡΑΨΕ 'Β' βρίσκεται έξω από την εσωτερική και μέσα στην εξωτερική ΑΝ, άρα εκτυπώνεται 'Β'.",
  },
  {
    id: 'nif-q11',
    unitId: 'nested-if',
    question:
      '11. Για ποιες τιμές των α και β εκτελείται η εντολή ΓΡΑΨΕ \'Κέντρο\' στον παρακάτω κώδικα;',
    code: "ΑΝ α > 0 ΤΟΤΕ\n  ΑΝ β = 0 ΤΟΤΕ\n    ΓΡΑΨΕ 'Άξονας'\n  ΑΛΛΙΩΣ\n    ΓΡΑΨΕ 'Κέντρο'\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΑΝ",
    options: [
      'Όταν α > 0 ΚΑΙ β <> 0',
      'Όταν α <= 0 ΚΑΙ β <> 0',
      'Όταν β <> 0 (ανεξάρτητα από το α)',
      'Όταν α > 0 Ή β <> 0',
    ],
    correctIndex: 0,
    feedback:
      "Για να φτάσει η ροή στο 'Κέντρο' πρέπει να περάσει από α > 0 (Αληθής) ΚΑΙ έπειτα β = 0 να είναι Ψευδής (δηλαδή β <> 0).",
  },
  {
    id: 'nif-q12',
    unitId: 'nested-if',
    question:
      '12. Σωστό ή Λάθος: Αν δύο εμφωλευμένες δομές επιλογής έχουν σωστή εσοχή (κενά στην αρχή των γραμμών), μπορούμε να παραλείψουμε το εσωτερικό ΤΕΛΟΣ_ΑΝ.',
    options: ['Σωστό', 'Λάθος'],
    correctIndex: 1,
    feedback:
      'Λάθος! Στη ΓΛΩΣΣΑ η εσοχή βοηθά μόνο τον αναγνώστη. Κάθε ΑΝ κλείνει υποχρεωτικά με το δικό της ΤΕΛΟΣ_ΑΝ.',
  },
];
