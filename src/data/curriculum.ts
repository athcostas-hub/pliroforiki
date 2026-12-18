import type {
  ModuleNavItem,
  QuizQuestion,
  SimStep,
  UnitContent,
  UnitId,
} from '../types/aepp';
import {
  EXTRA_COMPOUND_IF_EXAMPLES,
  EXTRA_MULTI_IF_EXAMPLES,
  EXTRA_SELECT_CASE_EXAMPLES,
  EXTRA_SEQUENCE_EXAMPLES,
  EXTRA_SIMPLE_IF_EXAMPLES,
} from './examples/extraSelection';
import {
  EXTRA_FOR_LOOP_EXAMPLES,
  EXTRA_REPEAT_LOOP_EXAMPLES,
  EXTRA_WHILE_LOOP_EXAMPLES,
} from './examples/extraLoops';
import { SELECTION_CONVERSIONS } from './examples/selectionConversions';
import { attachConversionSteps } from './examples/conversionSteps';
import { ARRAY_TRAVERSAL_UNIT } from './arrays/arrayTraversalUnit';
import { ARRAY_INPUT_UNIT } from './arrays/arrayInputUnit';
import { ARRAY_SUM_UNIT } from './arrays/arraySumUnit';
import { ARRAY_AVG_UNIT } from './arrays/arrayAvgUnit';
import { ARRAY_MAX_UNIT } from './arrays/arrayMaxUnit';
import { ARRAY_MIN_UNIT } from './arrays/arrayMinUnit';
import { ARRAY_SEQ_SEARCH_UNIT } from './arrays/arraySeqSearchUnit';
import { ARRAY_BIN_SEARCH_UNIT } from './arrays/arrayBinSearchUnit';
import { ARRAY_BUBBLE_SORT_UNIT } from './arrays/arrayBubbleSortUnit';
import { ARRAY_STACK_UNIT } from './arrays/arrayStackUnit';
import { ARRAY_QUEUE_UNIT } from './arrays/arrayQueueUnit';
import { ARRAY_QUIZZES_PART1 } from './arrays/arrayQuizzes1';
import { ARRAY_QUIZZES_PART2 } from './arrays/arrayQuizzes2';
import { MATRIX_TRAVERSAL_UNIT } from './matrices/matrixTraversalUnit';
import { MATRIX_INPUT_UNIT } from './matrices/matrixInputUnit';
import { MATRIX_SUM_UNIT } from './matrices/matrixSumUnit';
import { MATRIX_AVG_UNIT } from './matrices/matrixAvgUnit';
import { MATRIX_MAX_UNIT } from './matrices/matrixMaxUnit';
import { MATRIX_MIN_UNIT } from './matrices/matrixMinUnit';
import { MATRIX_ROW_SWAP_UNIT } from './matrices/matrixRowSwapUnit';
import { MATRIX_BUBBLE_SORT_UNIT } from './matrices/matrixBubbleSortUnit';
import { MATRIX_QUIZZES_PART1 } from './matrices/matrixQuizzes1';
import { MATRIX_QUIZZES_PART2 } from './matrices/matrixQuizzes2';
import { SUB_FUNCTIONS_UNIT } from './subprograms/subFunctionsUnit';
import { SUB_PROCEDURES_UNIT } from './subprograms/subProceduresUnit';
import { SUBPROGRAM_QUIZZES } from './subprograms/subprogramQuizzes';
import { DS_LISTS_UNIT } from './structures/listsUnit';
import { DS_TREES_UNIT } from './structures/treesUnit';
import { DS_GRAPHS_UNIT } from './structures/graphsUnit';
import { DS_QUIZZES } from './structures/dsQuizzes';
import { BASICS_QUIZZES, BASICS_UNIT } from './basicsUnit';
import { NESTED_IF_QUIZZES, NESTED_IF_UNIT } from './nestedIfUnit';
import { SELECTION_QUIZZES } from './quizzes/selectionQuizzes';
import { LOOP_QUIZZES } from './quizzes/loopQuizzes';

export const MODULES_NAV: ModuleNavItem[] = [
  { id: 'basics', title: 'Βασικές Έννοιες', unitId: 'basics', ready: true },
  { id: 'seq', title: 'Δομή Ακολουθίας', unitId: 'sequence', ready: true },
  {
    id: 'selection',
    title: 'Δομή Επιλογής',
    ready: true,
    children: [
      { id: 'simple-if', title: 'Απλή Δομή Επιλογής', unitId: 'simple-if', ready: true },
      { id: 'compound-if', title: 'Σύνθετη Δομή Επιλογής', unitId: 'compound-if', ready: true },
      { id: 'multi-if', title: 'Πολλαπλή Επιλογή', unitId: 'multi-if', ready: true },
      { id: 'nested-if', title: 'Εμφωλευμένη Επιλογή', unitId: 'nested-if', ready: true },
      { id: 'select-case', title: 'Δομή ΕΠΙΛΕΞΕ', unitId: 'select-case', ready: true },
    ],
  },
  {
    id: 'loops',
    title: 'Δομή Επανάληψης',
    ready: true,
    children: [
      { id: 'while-loop', title: 'Δομή ΟΣΟ', unitId: 'while-loop', ready: true },
      { id: 'repeat-loop', title: 'Δομή ΜΕΧΡΙΣ_ΟΤΟΥ', unitId: 'repeat-loop', ready: true },
      { id: 'for-loop', title: 'Δομή ΓΙΑ', unitId: 'for-loop', ready: true },
    ],
  },
  {
    id: 'arrays-1d',
    title: 'Πίνακες μονοδιάστατοι',
    ready: true,
    children: [
      { id: 'arr-traversal', title: 'Προσπέλαση πίνακα', unitId: 'array-traversal', ready: true },
      { id: 'arr-input', title: 'Καταχώριση τιμών', unitId: 'array-input', ready: true },
      { id: 'arr-sum', title: 'Άθροισμα τιμών', unitId: 'array-sum', ready: true },
      { id: 'arr-avg', title: 'Μέσος όρος', unitId: 'array-avg', ready: true },
      { id: 'arr-max', title: 'Εύρεση max', unitId: 'array-max', ready: true },
      { id: 'arr-min', title: 'Εύρεση min', unitId: 'array-min', ready: true },
      { id: 'arr-seq-search', title: 'Σειριακή αναζήτηση', unitId: 'array-seq-search', ready: true },
      { id: 'arr-bin-search', title: 'Δυαδική αναζήτηση', unitId: 'array-bin-search', ready: true },
      { id: 'arr-bubble-sort', title: 'Ταξινόμηση φυσαλίδας', unitId: 'array-bubble-sort', ready: true },
      {
        id: 'arr-bubble-vs-quick',
        title: '3D Φυσαλίδα vs QuickSort',
        unitId: 'array-bubble-vs-quick',
        ready: true,
      },
      {
        id: 'arr-seq-vs-bin',
        title: '3D Σειριακή vs Δυαδική',
        unitId: 'array-seq-vs-bin',
        ready: true,
      },
      { id: 'arr-stack', title: 'Στοίβα (LIFO)', unitId: 'array-stack', ready: true },
      { id: 'arr-queue', title: 'Ουρά (FIFO)', unitId: 'array-queue', ready: true },
    ],
  },
  {
    id: 'arrays-2d',
    title: 'Πίνακες δισδιάστατοι',
    ready: true,
    children: [
      { id: 'mat-traversal', title: 'Προσπέλαση πίνακα', unitId: 'matrix-traversal', ready: true },
      { id: 'mat-input', title: 'Καταχώριση τιμών', unitId: 'matrix-input', ready: true },
      { id: 'mat-sum', title: 'Άθροισμα τιμών γραμμής/στήλης', unitId: 'matrix-sum', ready: true },
      { id: 'mat-avg', title: 'Μέσος όρος γραμμής/στήλης', unitId: 'matrix-avg', ready: true },
      { id: 'mat-max', title: 'Εύρεση max γραμμής/στήλης', unitId: 'matrix-max', ready: true },
      { id: 'mat-min', title: 'Εύρεση min γραμμής/στήλης', unitId: 'matrix-min', ready: true },
      { id: 'mat-row-swap', title: 'Αντιμετάθεση γραμμών', unitId: 'matrix-row-swap', ready: true },
      {
        id: 'mat-bubble-sort',
        title: 'Ταξινόμηση φυσαλίδας ανά γραμμή/στήλη',
        unitId: 'matrix-bubble-sort',
        ready: true,
      },
    ],
  },
  {
    id: 'subprograms',
    title: 'Υποπρογράμματα',
    ready: true,
    children: [
      { id: 'sub-functions', title: 'Συναρτήσεις', unitId: 'sub-functions', ready: true },
      { id: 'sub-procedures', title: 'Διαδικασίες', unitId: 'sub-procedures', ready: true },
    ],
  },
  { id: 'ds-lists', title: 'Λίστες', unitId: 'ds-lists', ready: true },
  { id: 'ds-trees', title: 'Δένδρα', unitId: 'ds-trees', ready: true },
  { id: 'ds-graphs', title: 'Γράφοι', unitId: 'ds-graphs', ready: true },
];

const SEQUENCE_UNIT: UnitContent = {
  id: 'sequence',
  shortTitle: 'Δομή Ακολουθίας',
  title: 'Η Δομή Ακολουθίας στη ΓΛΩΣΣΑ',
  subtitle:
    'Σειριακή εκτέλεση εντολών εισόδου (ΔΙΑΒΑΣΕ), εκχώρησης (←) και εξόδου (ΓΡΑΨΕ), προτεραιότητα πράξεων και τελεστές DIV / MOD.',
  syntaxTitle: '1. Τι είναι η Δομή Ακολουθίας & Βασικές Εντολές',
  syntaxCode: `ΔΙΑΒΑΣΕ α, β          ! Εντολή Εισόδου
άθρ ← α + β           ! Εντολή Εκχώρησης
ΓΡΑΨΕ 'Άθροισμα:', άθρ  ! Εντολή Εξόδου`,
  syntaxDescription:
    'Στη Δομή Ακολουθίας οι εντολές εκτελούνται σειριακά, μία προς μία, από πάνω προς τα κάτω, χωρίς διακλαδώσεις (ΑΝ) ή επαναλήψεις (ΟΣΟ, ΓΙΑ). Κάθε εντολή εκτελείται ακριβώς μία φορά. Προσοχή στη ΓΛΩΣΣΑ: είσοδος γίνεται μόνο με ΔΙΑΒΑΣΕ, έξοδος μόνο με ΓΡΑΨΕ (όχι ΕΚΤΥΠΩΣΕ/ΕΜΦΑΝΙΣΕ), ενώ ο τελεστής / επιστρέφει πάντα ΠΡΑΓΜΑΤΙΚΗ τιμή ακόμη κι ανάμεσα σε ακεραίους.',
  secondaryTheory: {
    title: '2. Πίνακας Προτεραιότητας Τελεστών ΓΛΩΣΣΑΣ (Πλήρης Ιεραρχία)',
    headers: ['Προτεραιότητα', 'Τελεστές', 'Κανόνας & Παράδειγμα'],
    rows: [
      {
        cells: ['1η (Υψηλότερη)', '( ), Συναρτήσεις', 'Παρενθέσεις (από τις εσωτερικές προς τις εξωτερικές) & ενσωματωμένες συναρτήσεις (Α_Μ, Τ_Ρ, Α_Τ, κ.λπ.)'],
        monoColumns: [1],
      },
      {
        cells: ['2η', '^', 'Ύψωση σε δύναμη (π.χ. 2 ^ 3 = 8 — σε διαδοχικές δυνάμεις βάζουμε πάντα παρενθέσεις, π.χ. 2 ^ (3 ^ 2), λόγω ασάφειας προσεταιριστικότητας)'],
        monoColumns: [1, 2],
      },
      {
        cells: ['3η', '+, - (μοναδιαίο)', 'Πρόσημο αριθμού (π.χ. -α). Απαγορεύεται α * -β → α * (-β)'],
        monoColumns: [1, 2],
      },
      {
        cells: ['4η', '*, /, DIV, MOD', '7 / 2 = 3.5 (πραγματική), 7 DIV 2 = 3, 7 MOD 2 = 1 (μόνο ακέραιοι)'],
        monoColumns: [1, 2],
      },
      {
        cells: ['5η', '+, - (δυαδικό)', 'Πρόσθεση & Αφαίρεση από αριστερά προς δεξιά'],
        monoColumns: [1],
      },
      {
        cells: ['6η', '=, <>, <, <=, >, >=', 'Συγκριτικοί τελεστές (ισχύουν και σε συμβολοσειρές: \'Α\' < \'Β\')'],
        monoColumns: [1, 2],
      },
      {
        cells: ['7η', 'ΟΧΙ', 'Λογική άρνηση (προηγείται του ΚΑΙ και του Ή)'],
        monoColumns: [1],
      },
      {
        cells: ['8η', 'ΚΑΙ', 'Λογική σύζευξη (έχει μεγαλύτερη προτεραιότητα από το Ή)'],
        monoColumns: [1],
      },
      {
        cells: ['9η (Χαμηλότερη)', 'Ή', 'Λογική διάζευξη (εκτελείται τελευταία: ΟΧΙ > ΚΑΙ > Ή)'],
        monoColumns: [1],
      },
    ],
  },
  extraTables: [
    {
      title: '3. Αντιστοιχία Ψευδοκώδικα (Αλγόριθμος) ↔ ΓΛΩΣΣΑ',
      headers: ['Ψευδοκώδικας (Αλγόριθμος)', 'Πρόγραμμα στη ΓΛΩΣΣΑ', 'Τι πρέπει να προσέξεις'],
      rows: [
        {
          cells: [
            'Αλγόριθμος Όνομα ... Τέλος Όνομα',
            'ΠΡΟΓΡΑΜΜΑ Όνομα ... ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
            'Στη ΓΛΩΣΣΑ δηλώνουμε υποχρεωτικά τμήμα ΜΕΤΑΒΛΗΤΕΣ πριν την ΑΡΧΗ.',
          ],
          monoColumns: [0, 1],
        },
        {
          cells: [
            'Δεδομένα // α, β //',
            'ΔΙΑΒΑΣΕ α, β',
            'Τα Δεδομένα του ψευδοκώδικα μετατρέπονται σε εντολή ΔΙΑΒΑΣΕ στην αρχή.',
          ],
          monoColumns: [0, 1],
        },
        {
          cells: [
            'Αποτελέσματα // σ // ή Εμφάνισε / Εκτύπωσε',
            'ΓΡΑΨΕ σ',
            'Η ΓΛΩΣΣΑ διαθέτει μόνο την εντολή εξόδου ΓΡΑΨΕ (όχι Εμφάνισε / Εκτύπωσε).',
          ],
          monoColumns: [0, 1],
        },
        {
          cells: ['≠, ≤, ≥', '<>, <=, >=', 'Οι μαθηματικοί συγκριτικοί τελεστές γράφονται με δύο χαρακτήρες.'],
          monoColumns: [0, 1],
        },
        {
          cells: [
            '"Μήνυμα"',
            "'Μήνυμα'",
            'Στη ΓΛΩΣΣΑ οι συμβολοσειρές κλείνονται σε απλά εισαγωγικά.',
          ],
          monoColumns: [0, 1],
        },
        {
          cells: [
            'Αντιμετάθεσε α, β',
            'βοηθ ← α\nα ← β\nβ ← βοηθ',
            'Η ΓΛΩΣΣΑ δεν έχει εντολή Αντιμετάθεσε — γράφονται πάντα 3 εκχωρήσεις (μία σε κάθε γραμμή) με βοηθητική μεταβλητή.',
          ],
          monoColumns: [0, 1],
        },
      ],
    },
  ],
  examples: [
    {
      id: 'rectangle',
      title: 'Εμβαδόν & Περίμετρος',
      summary: 'Ανάγνωση διαστάσεων ορθογωνίου, υπολογισμός Ε, Π και εμφάνιση αποτελεσμάτων.',
      inputsSpec: [
        { name: 'β', min: 1, max: 100, step: 1 },
        { name: 'υ', min: 1, max: 100, step: 1 },
      ],
      presets: [
        { label: 'β = 5, υ = 3', values: { β: 5, υ: 3 } },
        { label: 'β = 10, υ = 4', values: { β: 10, υ: 4 } },
        { label: 'β = 7, υ = 2', values: { β: 7, υ: 2 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Ορθογώνιο',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΠΡΑΓΜΑΤΙΚΕΣ: β, υ, Ε, Π',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ β, υ',
        '  Ε ← β * υ',
        '  Π ← 2 * (β + υ)',
        '  ΓΡΑΨΕ Ε, Π',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'sequence',
        input: 'ΔΙΑΒΑΣΕ β, υ',
        proc1: 'Ε ← β * υ',
        proc2: 'Π ← 2 * (β + υ)',
        out: 'ΓΡΑΨΕ Ε, Π',
      },
      buildSteps(values) {
        const b = values.β ?? 5;
        const h = values.υ ?? 3;
        const area = Number((b * h).toFixed(2));
        const perim = Number((2 * (b + h)).toFixed(2));
        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Ροή: Σειριακή',
            path: [[200, 27]],
            vars: { β: '?', υ: '?', Ε: '?', Π: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Ξεκινά η σειριακή εκτέλεση του προγράμματος.',
          },
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Είσοδος',
            path: [
              [200, 27],
              [200, 92],
            ],
            vars: { β: b, υ: h, Ε: '?', Π: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ β, υ: Εκχωρούνται από την είσοδο οι τιμές β = ${b} και υ = ${h}.`,
          },
          {
            lineIndex: 5,
            stateKind: 'neutral',
            activeNodeId: 'node-proc1',
            condLabel: 'Εκχώρηση 1',
            path: [
              [200, 92],
              [200, 160],
            ],
            vars: { β: b, υ: h, Ε: area, Π: '?' },
            outputs: [],
            explanation: `Ε ← β * υ: Υπολογίζεται ${b} * ${h} = ${area} και αποθηκεύεται στη μεταβλητή Ε.`,
          },
          {
            lineIndex: 6,
            stateKind: 'neutral',
            activeNodeId: 'node-proc2',
            condLabel: 'Εκχώρηση 2',
            path: [
              [200, 160],
              [200, 228],
            ],
            vars: { β: b, υ: h, Ε: area, Π: perim },
            outputs: [],
            explanation: `Π ← 2 * (β + υ): Υπολογίζεται 2 * (${b} + ${h}) = ${perim} και αποθηκεύεται στη μεταβλητή Π.`,
          },
          {
            lineIndex: 7,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Έξοδος',
            path: [
              [200, 228],
              [200, 296],
            ],
            vars: { β: b, υ: h, Ε: area, Π: perim },
            outputs: [`${area} ${perim}`],
            explanation: `ΓΡΑΨΕ Ε, Π: Εμφανίζονται στην οθόνη οι τιμές ${area} και ${perim}.`,
          },
          {
            lineIndex: 8,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'ΤΕΛΟΣ',
            path: [
              [200, 296],
              [200, 358],
            ],
            vars: { β: b, υ: h, Ε: area, Π: perim },
            outputs: [`${area} ${perim}`],
            explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση της δομής ακολουθίας.',
          },
        ];
        return steps;
      },
    },
    {
      id: 'swap',
      title: 'Αντιμετάθεση Τιμών',
      summary: 'Κλασική ανταλλαγή περιεχομένου δύο μεταβλητών με 3η βοηθητική μεταβλητή.',
      inputsSpec: [
        { name: 'α', min: -100, max: 100, step: 1 },
        { name: 'β', min: -100, max: 100, step: 1 },
      ],
      presets: [
        { label: 'α = 4, β = 9', values: { α: 4, β: 9 } },
        { label: 'α = 12, β = 5', values: { α: 12, β: 5 } },
        { label: 'α = -3, β = 8', values: { α: -3, β: 8 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Αντιμετάθεση',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: α, β, βοηθ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ α, β',
        '  βοηθ ← α',
        '  α ← β',
        '  β ← βοηθ',
        '  ΓΡΑΨΕ α, β',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'sequence',
        input: 'ΔΙΑΒΑΣΕ α, β',
        proc1: 'βοηθ ← α',
        proc2: 'α ← β',
        proc3: 'β ← βοηθ',
        out: 'ΓΡΑΨΕ α, β',
      },
      buildSteps(values) {
        const a = Math.trunc(values.α ?? 4);
        const b = Math.trunc(values.β ?? 9);
        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Ροή: Σειριακή',
            path: [[200, 27]],
            vars: { α: '?', β: '?', βοηθ: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Έναρξη αντιμετάθεσης (ανταλλαγής) των τιμών δύο μεταβλητών.',
          },
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Είσοδος',
            path: [
              [200, 27],
              [200, 92],
            ],
            vars: { α: a, β: b, βοηθ: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ α, β: Αρχικές τιμές α = ${a} και β = ${b}.`,
          },
          {
            lineIndex: 5,
            stateKind: 'neutral',
            activeNodeId: 'node-proc1',
            condLabel: 'Εκχώρηση 1',
            path: [
              [200, 92],
              [200, 160],
            ],
            vars: { α: a, β: b, βοηθ: a },
            outputs: [],
            explanation: `βοηθ ← α: Διασώζουμε την αρχική τιμή του α (${a}) στη βοηθητική μεταβλητή βοηθ.`,
          },
          {
            lineIndex: 6,
            stateKind: 'neutral',
            activeNodeId: 'node-proc2',
            condLabel: 'Εκχώρηση 2',
            path: [
              [200, 160],
              [200, 228],
            ],
            vars: { α: b, β: b, βοηθ: a },
            outputs: [],
            explanation: `α ← β: Το α παίρνει την τιμή του β (${b}). Και οι δύο έχουν προσωρινά ${b}.`,
          },
          {
            lineIndex: 7,
            stateKind: 'neutral',
            activeNodeId: 'node-proc3',
            condLabel: 'Εκχώρηση 3',
            path: [
              [200, 228],
              [200, 296],
            ],
            vars: { α: b, β: a, βοηθ: a },
            outputs: [],
            explanation: `β ← βοηθ: Το β παίρνει την αποθηκευμένη τιμή του βοηθ (${a}). Η αντιμετάθεση ολοκληρώθηκε.`,
          },
          {
            lineIndex: 8,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Έξοδος',
            path: [
              [200, 296],
              [200, 364],
            ],
            vars: { α: b, β: a, βοηθ: a },
            outputs: [`${b} ${a}`],
            explanation: `ΓΡΑΨΕ α, β: Εμφανίζονται οι αντιμετατεθειμένες τιμές ${b} και ${a}.`,
          },
          {
            lineIndex: 9,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'ΤΕΛΟΣ',
            path: [
              [200, 364],
              [200, 426],
            ],
            vars: { α: b, β: a, βοηθ: a },
            outputs: [`${b} ${a}`],
            explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκλήρωση εκτέλεσης.',
          },
        ];
        return steps;
      },
    },
    {
      id: 'time-convert',
      title: 'Μετατροπή Χρόνου (DIV / MOD)',
      summary: 'Υπολογισμός ακέραιων ωρών και εναπομεινάντων λεπτών με ακέραια διαίρεση.',
      inputsSpec: [{ name: 'λεπτά', min: 0, max: 1440, step: 5 }],
      presets: [
        { label: 'λεπτά = 135', values: { λεπτά: 135 } },
        { label: 'λεπτά = 60', values: { λεπτά: 60 } },
        { label: 'λεπτά = 45', values: { λεπτά: 45 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Μετατροπή_Χρόνου',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: λεπτά, ώρες, υπόλ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ λεπτά',
        '  ώρες ← λεπτά DIV 60',
        '  υπόλ ← λεπτά MOD 60',
        '  ΓΡΑΨΕ ώρες, υπόλ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'sequence',
        input: 'ΔΙΑΒΑΣΕ λεπτά',
        proc1: 'ώρες ← λεπτά DIV 60',
        proc2: 'υπόλ ← λεπτά MOD 60',
        out: 'ΓΡΑΨΕ ώρες, υπόλ',
      },
      buildSteps(values) {
        const mins = Math.max(0, Math.trunc(values.λεπτά ?? 135));
        const hours = Math.floor(mins / 60);
        const rem = mins % 60;
        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Ροή: Σειριακή',
            path: [[200, 27]],
            vars: { λεπτά: '?', ώρες: '?', υπόλ: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Μετατροπή συνολικών λεπτών σε ακέραιες ώρες και εναπομείναντα λεπτά.',
          },
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Είσοδος',
            path: [
              [200, 27],
              [200, 92],
            ],
            vars: { λεπτά: mins, ώρες: '?', υπόλ: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ λεπτά: Εισάγεται η τιμή λεπτά = ${mins}.`,
          },
          {
            lineIndex: 5,
            stateKind: 'neutral',
            activeNodeId: 'node-proc1',
            condLabel: 'Τελεστής DIV',
            path: [
              [200, 92],
              [200, 160],
            ],
            vars: { λεπτά: mins, ώρες: hours, υπόλ: '?' },
            outputs: [],
            explanation: `ώρες ← ${mins} DIV 60: Το ακέραιο πηλίκο της διαίρεσης με το 60 είναι ${hours}.`,
          },
          {
            lineIndex: 6,
            stateKind: 'neutral',
            activeNodeId: 'node-proc2',
            condLabel: 'Τελεστής MOD',
            path: [
              [200, 160],
              [200, 228],
            ],
            vars: { λεπτά: mins, ώρες: hours, υπόλ: rem },
            outputs: [],
            explanation: `υπόλ ← ${mins} MOD 60: Το ακέραιο υπόλοιπο της διαίρεσης με το 60 είναι ${rem}.`,
          },
          {
            lineIndex: 7,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Έξοδος',
            path: [
              [200, 228],
              [200, 296],
            ],
            vars: { λεπτά: mins, ώρες: hours, υπόλ: rem },
            outputs: [`${hours} ${rem}`],
            explanation: `ΓΡΑΨΕ ώρες, υπόλ: Εμφανίζονται οι τιμές ${hours} και ${rem}.`,
          },
          {
            lineIndex: 8,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'ΤΕΛΟΣ',
            path: [
              [200, 296],
              [200, 358],
            ],
            vars: { λεπτά: mins, ώρες: hours, υπόλ: rem },
            outputs: [`${hours} ${rem}`],
            explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκλήρωση προγράμματος.',
          },
        ];
        return steps;
      },
    },
    ...EXTRA_SEQUENCE_EXAMPLES,
  ],
  traps: [
    {
      title: 'Παγίδα 1: Αντιμετάθεση χωρίς βοηθητική μεταβλητή',
      description:
        'Αν γράψουμε α ← β και μετά β ← α, η αρχική τιμή του α χάνεται και οι δύο μεταβλητές καταλήγουν με την τιμή του β. Απαιτείται πάντα 3η βοηθητική μεταβλητή.',
      badCode: `α ← β\nβ ← α`,
      goodCode: `βοηθ ← α\nα ← β\nβ ← βοηθ`,
    },
    {
      title: 'Παγίδα 2: Σύγχυση των DIV, MOD και /',
      description:
        'Ο τελεστής / εκτελεί πραγματική διαίρεση (αποτέλεσμα πάντα ΠΡΑΓΜΑΤΙΚΟ — δεν εκχωρείται σε ΑΚΕΡΑΙΑ μεταβλητή), ενώ οι DIV (ακέραιο πηλίκο) και MOD (ακέραιο υπόλοιπο) εφαρμόζονται αποκλειστικά σε ακέραιους.',
      badCode: `ΑΚΕΡΑΙΕΣ: κ\nκ ← 15 / 4       ! Λάθος: το 15/4 είναι ΠΡΑΓΜΑΤΙΚΟ\nκ ← 7.5 DIV 2    ! Λάθος: το DIV θέλει ακέραιους`,
      goodCode: `ΑΚΕΡΑΙΕΣ: π, υ\nΠΡΑΓΜΑΤΙΚΕΣ: ρ\nρ ← 15 / 4       ! ρ = 3.75\nπ ← 15 DIV 4     ! π = 3\nυ ← 15 MOD 4     ! υ = 3`,
    },
    {
      title: 'Παγίδα 3: Σύνταξη της εντολής εκχώρησης (←)',
      description:
        'Στα αριστερά του βέλους εκχώρησης ← γράφεται αποκλειστικά το όνομα μίας μεταβλητής (ποτέ σταθερά ή έκφραση), ενώ το = δεν κάνει εκχώρηση.',
      badCode: `α + 5 ← β\n10 ← χ\nχ = 5`,
      goodCode: `β ← α + 5\nχ ← 10\nχ ← 5`,
    },
    {
      title: 'Παγίδα 4: Προτεραιότητα πράξεων & παρενθέσεις',
      description:
        'Ο πολλαπλασιασμός και η διαίρεση προηγούνται της πρόσθεσης και αφαίρεσης. Η παράλειψη παρενθέσεων στον μέσο όρο οδηγεί σε λάθος αποτέλεσμα.',
      badCode: `μο ← α + β / 2\n! διαιρεί μόνο το β`,
      goodCode: `μο ← (α + β) / 2\n! αθροίζει πρώτα α+β`,
    },
    {
      title: 'Παγίδα 5: Δίπλα-δίπλα τελεστές & αλυσιδωτές συγκρίσεις',
      description:
        'Δεν επιτρέπονται δύο τελεστές στη σειρά (π.χ. α * -β) ούτε αλυσιδωτή ανισότητα (1 <= x <= 10). Επίσης η διαίρεση με μηδέν παραβιάζει την καθοριστικότητα.',
      badCode: `ψ ← α * -β\nΑΝ 1 <= x <= 10 ΤΟΤΕ\n  ΓΡΑΨΕ x\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ψ ← α * (-β)\nΑΝ (1 <= x) ΚΑΙ (x <= 10) ΤΟΤΕ\n  ΓΡΑΨΕ x\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 6: Λανθασμένες δεσμευμένες λέξεις εξόδου / τύποι',
      description:
        'Στη ΓΛΩΣΣΑ η έξοδος γίνεται ΜΟΝΟ με ΓΡΑΨΕ (όχι ΕΚΤΥΠΩΣΕ ή ΕΜΦΑΝΙΣΕ). Το αποτέλεσμα του / είναι ΠΡΑΓΜΑΤΙΚΗ ακόμη κι αν οι τελεστέοι είναι ακέραιοι.',
      badCode: `ΕΚΤΥΠΩΣΕ 'Τέλος'\nΑΚΕΡΑΙΕΣ: κ\nκ ← 6 / 2  ! τύπος ΠΡΑΓΜΑΤΙΚΗ`,
      goodCode: `ΓΡΑΨΕ 'Τέλος'\nΑΚΕΡΑΙΕΣ: κ\nκ ← 6 DIV 2  ! τύπος ΑΚΕΡΑΙΑ`,
    },
  ],
};

const SIMPLE_IF_UNIT: UnitContent = {
  id: 'simple-if',
  shortTitle: 'Απλή Δομή Επιλογής',
  title: 'Η Απλή Δομή Επιλογής στη ΓΛΩΣΣΑ',
  subtitle:
    'Σύνταξη ΑΝ ... ΤΟΤΕ ... ΤΕΛΟΣ_ΑΝ, οπτικοποίηση διαγράμματος ροής και βηματική εκτέλεση.',
  syntaxTitle: '1. Γενική Σύνταξη & Ροή Εκτέλεσης',
  syntaxCode: `ΑΝ <συνθήκη> ΤΟΤΕ
   εντολή_1
   εντολή_2
ΤΕΛΟΣ_ΑΝ`,
  syntaxDescription:
    'Η απλή δομή επιλογής χρησιμοποιείται όταν μία ή περισσότερες εντολές πρέπει να εκτελεστούν μόνο εφόσον η συνθήκη αποτιμηθεί σε ΑΛΗΘΗΣ. Αν είναι ΨΕΥΔΗΣ, το μπλοκ εντολών παρακάμπτεται και η εκτέλεση συνεχίζει αμέσως μετά το ΤΕΛΟΣ_ΑΝ. Χρησιμοποιείται συχνά και για έλεγχο διαιρέτη <> 0 πριν από διαίρεση (αρχή καθοριστικότητας).',
  secondaryTheory: {
    title: '2. Συγκριτικοί, Λογικοί Τελεστές & Λογικές Μεταβλητές',
    headers: ['Κατηγορία', 'Τελεστές / Κανόνας', 'Παράδειγμα'],
    rows: [
      {
        cells: ['Συγκριτικοί', '=, <>, <, <=, >, >=', 'x <> 0'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Λογικοί (ΟΧΙ > ΚΑΙ > Ή)', 'ΟΧΙ (1ος), ΚΑΙ (2ος), Ή (3ος)', '(x >= 10) ΚΑΙ (x <= 20)'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Λογική μεταβλητή ως συνθήκη', 'ΑΛΗΘΗΣ / ΨΕΥΔΗΣ', 'ΑΝ βρέθηκε ΤΟΤΕ  (αντί = ΑΛΗΘΗΣ)'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Φρουρός μηδενικού διαιρέτη', 'Προστασία από x / 0', 'Έλεγχος ΑΝ πλ <> 0 ΤΟΤΕ πριν το μο ← σ / πλ'],
        monoColumns: [2],
      },
    ],
  },
  examples: [
    {
      id: 'sign-check',
      title: 'Πρόσημο Αριθμού',
      summary: 'Έλεγχος θετικού αριθμού με εντολή εξόδου ΓΡΑΨΕ μέσα στον κλάδο ΤΟΤΕ.',
      inputsSpec: [{ name: 'x', min: -100, max: 100, step: 1 }],
      presets: [
        { label: 'x = 5', values: { x: 5 } },
        { label: 'x = 0', values: { x: 0 } },
        { label: 'x = -3', values: { x: -3 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Πρόσημο',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΠΡΑΓΜΑΤΙΚΕΣ: x',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ x',
        '  ΑΝ x > 0 ΤΟΤΕ',
        "    ΓΡΑΨΕ 'Θετικός'",
        '  ΤΕΛΟΣ_ΑΝ',
        "  ΓΡΑΨΕ 'Τέλος'",
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'simple-if',
        input: 'ΔΙΑΒΑΣΕ x',
        cond1: 'x > 0',
        trueBox: "ΓΡΑΨΕ 'Θετικός'",
        trueShape: 'parallelogram',
        out: "ΓΡΑΨΕ 'Τέλος'",
      },
      buildSteps(values) {
        const val = values.x ?? 5;
        const isTrue = val > 0;
        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[215, 27]],
            vars: { x: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Ξεκινά η εκτέλεση του προγράμματος.',
          },
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [
              [215, 27],
              [215, 96],
            ],
            vars: { x: val },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ x: Η μεταβλητή x παίρνει την τιμή εισόδου ${val}.`,
          },
          {
            lineIndex: 5,
            stateKind: isTrue ? 'true' : 'false',
            activeNodeId: 'node-cond',
            condLabel: isTrue ? 'Συνθήκη: ΑΛΗΘΗΣ' : 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [215, 96],
              [215, 190],
            ],
            vars: { x: val },
            outputs: [],
            explanation: `Έλεγχος συνθήκης: ${val} > 0 → ${
              isTrue ? 'ΑΛΗΘΗΣ (είσοδος στον κλάδο ΤΟΤΕ)' : 'ΨΕΥΔΗΣ (παράκαμψη προς ΤΕΛΟΣ_ΑΝ)'
            }.`,
          },
        ];

        if (isTrue) {
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-true',
            condLabel: 'Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [215, 190],
              [345, 190],
              [345, 260],
            ],
            vars: { x: val },
            outputs: ['Θετικός'],
            explanation:
              "Εκτελείται η εντολή εξόδου ΓΡΑΨΕ 'Θετικός' (παραλληλόγραμμο στο διάγραμμα ροής).",
          });
          steps.push({
            lineIndex: 8,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [345, 260],
              [345, 322],
              [215, 322],
              [215, 364],
            ],
            vars: { x: val },
            outputs: ['Θετικός', 'Τέλος'],
            explanation: "Μετά το ΤΕΛΟΣ_ΑΝ εκτελείται η εντολή ΓΡΑΨΕ 'Τέλος'.",
          });
        } else {
          steps.push({
            lineIndex: 8,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [215, 190],
              [85, 190],
              [85, 322],
              [215, 322],
              [215, 364],
            ],
            vars: { x: val },
            outputs: ['Τέλος'],
            explanation:
              "Το μπλοκ του ΑΝ παρακάμφθηκε. Εκτελείται μόνο το ΓΡΑΨΕ 'Τέλος' μετά το ΤΕΛΟΣ_ΑΝ.",
          });
        }

        steps.push({
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: isTrue ? 'Συνθήκη: ΑΛΗΘΗΣ' : 'Συνθήκη: ΨΕΥΔΗΣ',
          path: [
            [215, 364],
            [215, 420],
          ],
          vars: { x: val },
          outputs: isTrue ? ['Θετικός', 'Τέλος'] : ['Τέλος'],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση του αλγορίθμου.',
        });

        return steps;
      },
    },
    {
      id: 'discount-10',
      title: 'Έκπτωση 10%',
      summary: 'Εφαρμογή έκπτωσης μόνο όταν το ποσό υπερβαίνει αυστηρά τα 100.',
      inputsSpec: [{ name: 'ποσό', min: 0, max: 500, step: 5 }],
      presets: [
        { label: 'ποσό = 120', values: { ποσό: 120 } },
        { label: 'ποσό = 100', values: { ποσό: 100 } },
        { label: 'ποσό = 60', values: { ποσό: 60 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Έκπτωση',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΠΡΑΓΜΑΤΙΚΕΣ: ποσό',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ ποσό',
        '  ΑΝ ποσό > 100 ΤΟΤΕ',
        '    ποσό ← ποσό * 0.9',
        '  ΤΕΛΟΣ_ΑΝ',
        '  ΓΡΑΨΕ ποσό',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'simple-if',
        input: 'ΔΙΑΒΑΣΕ ποσό',
        cond1: 'ποσό > 100',
        trueBox: 'ποσό ← ποσό * 0.9',
        trueShape: 'rect',
        out: 'ΓΡΑΨΕ ποσό',
      },
      buildSteps(values) {
        const val = values.ποσό ?? 120;
        const isTrue = val > 100;
        const finalVal = isTrue ? Number((val * 0.9).toFixed(2)) : val;
        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[215, 27]],
            vars: { ποσό: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Έναρξη υπολογισμού πληρωτέου ποσού.',
          },
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [
              [215, 27],
              [215, 96],
            ],
            vars: { ποσό: val },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ ποσό: Αρχικό ποσό = ${val}.`,
          },
          {
            lineIndex: 5,
            stateKind: isTrue ? 'true' : 'false',
            activeNodeId: 'node-cond',
            condLabel: isTrue ? 'Συνθήκη: ΑΛΗΘΗΣ' : 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [215, 96],
              [215, 190],
            ],
            vars: { ποσό: val },
            outputs: [],
            explanation: `Έλεγχος: ${val} > 100 → ${
              isTrue ? 'ΑΛΗΘΗΣ (δικαιούται έκπτωση 10%)' : 'ΨΕΥΔΗΣ (χωρίς έκπτωση)'
            }.`,
          },
        ];

        if (isTrue) {
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-true',
            condLabel: 'Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [215, 190],
              [345, 190],
              [345, 260],
            ],
            vars: { ποσό: finalVal },
            outputs: [],
            explanation: `Επεξεργασία (ορθογώνιο): ποσό ← ${val} * 0.9 = ${finalVal}.`,
          });
          steps.push({
            lineIndex: 8,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [345, 260],
              [345, 322],
              [215, 322],
              [215, 364],
            ],
            vars: { ποσό: finalVal },
            outputs: [String(finalVal)],
            explanation: `ΓΡΑΨΕ ποσό: Εμφανίζεται στην οθόνη η τιμή ${finalVal}.`,
          });
        } else {
          steps.push({
            lineIndex: 8,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [215, 190],
              [85, 190],
              [85, 322],
              [215, 322],
              [215, 364],
            ],
            vars: { ποσό: val },
            outputs: [String(val)],
            explanation: `Η έκπτωση παρακάμφθηκε (προσοχή: το 100 δεν είναι > 100). Εμφανίζεται ${val}.`,
          });
        }

        steps.push({
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: isTrue ? 'Συνθήκη: ΑΛΗΘΗΣ' : 'Συνθήκη: ΨΕΥΔΗΣ',
          path: [
            [215, 364],
            [215, 420],
          ],
          vars: { ποσό: finalVal },
          outputs: [String(finalVal)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    {
      id: 'abs-value',
      title: 'Απόλυτη Τιμή',
      summary: 'Υπολογισμός απόλυτης τιμής |x| χωρίς την ενσωματωμένη συνάρτηση Α_Τ.',
      inputsSpec: [{ name: 'x', min: -100, max: 100, step: 1 }],
      presets: [
        { label: 'x = -7', values: { x: -7 } },
        { label: 'x = 4', values: { x: 4 } },
        { label: 'x = 0', values: { x: 0 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Απόλυτη_Τιμή',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΠΡΑΓΜΑΤΙΚΕΣ: x',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ x',
        '  ΑΝ x < 0 ΤΟΤΕ',
        '    x ← -x',
        '  ΤΕΛΟΣ_ΑΝ',
        '  ΓΡΑΨΕ x',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'simple-if',
        input: 'ΔΙΑΒΑΣΕ x',
        cond1: 'x < 0',
        trueBox: 'x ← -x',
        trueShape: 'rect',
        out: 'ΓΡΑΨΕ x',
      },
      buildSteps(values) {
        const val = values.x ?? -7;
        const isTrue = val < 0;
        const absVal = isTrue ? -val : val;
        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[215, 27]],
            vars: { x: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Έναρξη υπολογισμού απόλυτης τιμής.',
          },
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [
              [215, 27],
              [215, 96],
            ],
            vars: { x: val },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ x: Η μεταβλητή x παίρνει την τιμή ${val}.`,
          },
          {
            lineIndex: 5,
            stateKind: isTrue ? 'true' : 'false',
            activeNodeId: 'node-cond',
            condLabel: isTrue ? 'Συνθήκη: ΑΛΗΘΗΣ' : 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [215, 96],
              [215, 190],
            ],
            vars: { x: val },
            outputs: [],
            explanation: `Έλεγχος: ${val} < 0 → ${
              isTrue
                ? 'ΑΛΗΘΗΣ (αρνητικός, αλλάζει πρόσημο)'
                : 'ΨΕΥΔΗΣ (μη αρνητικός, παραμένει ως έχει)'
            }.`,
          },
        ];

        if (isTrue) {
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-true',
            condLabel: 'Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [215, 190],
              [345, 190],
              [345, 260],
            ],
            vars: { x: absVal },
            outputs: [],
            explanation: `Αλλαγή προσήμου: x ← -(${val}) = ${absVal}.`,
          });
          steps.push({
            lineIndex: 8,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [345, 260],
              [345, 322],
              [215, 322],
              [215, 364],
            ],
            vars: { x: absVal },
            outputs: [String(absVal)],
            explanation: `ΓΡΑΨΕ x: Εμφανίζεται η απόλυτη τιμή ${absVal}.`,
          });
        } else {
          steps.push({
            lineIndex: 8,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [215, 190],
              [85, 190],
              [85, 322],
              [215, 322],
              [215, 364],
            ],
            vars: { x: val },
            outputs: [String(val)],
            explanation: `ΓΡΑΨΕ x: Η τιμή παρέμεινε ${val} και εμφανίζεται στην οθόνη.`,
          });
        }

        steps.push({
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: isTrue ? 'Συνθήκη: ΑΛΗΘΗΣ' : 'Συνθήκη: ΨΕΥΔΗΣ',
          path: [
            [215, 364],
            [215, 420],
          ],
          vars: { x: absVal },
          outputs: [String(absVal)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    ...EXTRA_SIMPLE_IF_EXAMPLES,
  ],
  traps: [
    {
      title: 'Παγίδα 1: Παράλειψη του ΤΕΛΟΣ_ΑΝ',
      description:
        'Κάθε ΑΝ στη ΓΛΩΣΣΑ κλείνει υποχρεωτικά με ΤΕΛΟΣ_ΑΝ, ακόμη κι αν το σώμα της περιέχει μία μόνο εντολή.',
      badCode: `ΑΝ x > 0 ΤΟΤΕ\n  ΓΡΑΨΕ x`,
      goodCode: `ΑΝ x > 0 ΤΟΤΕ\n  ΓΡΑΨΕ x\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 2: Σύγχυση σύγκρισης (=) με εκχώρηση (←)',
      description:
        'Στη συνθήκη του ΑΝ ελέγχουμε ισότητα με =, ενώ μέσα στο σώμα εκχωρούμε τιμή με ←.',
      badCode: `ΑΝ x ← 5 ΤΟΤΕ\n  y = 10\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ x = 5 ΤΟΤΕ\n  y ← 10\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 3: Χρήση ΑΛΛΙΩΣ στην απλή επιλογή',
      description:
        'Όταν η εκφώνηση ζητά ενέργεια μόνο σε μία περίπτωση (π.χ. «αν ποσό > 100 να γίνει έκπτωση 10%») χωρίς εναλλακτική, δεν γράφουμε περιττό ΑΛΛΙΩΣ.',
      badCode: `ΑΝ π > 100 ΤΟΤΕ\n  π ← π * 0.9\nΑΛΛΙΩΣ\n  π ← π\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ π > 100 ΤΟΤΕ\n  π ← π * 0.9\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 4: Εντολές έξω από το ΤΕΛΟΣ_ΑΝ',
      description:
        'Οποιαδήποτε εντολή βρίσκεται μετά το ΤΕΛΟΣ_ΑΝ ανήκει στην κύρια ροή και εκτελείται πάντα, ανεξάρτητα από τη συνθήκη.',
      badCode: `ΑΝ x > 0 ΤΟΤΕ\n  ΓΡΑΨΕ 'Θετικός'\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ 'Αρνητικός'`,
      goodCode: `ΑΝ x > 0 ΤΟΤΕ\n  ΓΡΑΨΕ 'Θετικός'\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ 'Τέλος'`,
    },
    {
      title: 'Παγίδα 5: Διαίρεση χωρίς έλεγχο μηδενικού παρονομαστή',
      description:
        'Πριν υπολογίσουμε μέσο όρο ή πηλίκο (σ / πλ), ελέγχουμε υποχρεωτικά αν πλ <> 0. Αλλιώς για πλ = 0 το πρόγραμμα αποτυγχάνει (διαίρεση με 0).',
      badCode: `μο ← σ / πλ\nΓΡΑΨΕ μο`,
      goodCode: `ΑΝ πλ <> 0 ΤΟΤΕ\n  μο ← σ / πλ\n  ΓΡΑΨΕ μο\nΤΕΛΟΣ_ΑΝ`,
    },
  ],
};

const COMPOUND_IF_UNIT: UnitContent = {
  id: 'compound-if',
  shortTitle: 'Σύνθετη Δομή Επιλογής',
  title: 'Η Σύνθετη Δομή Επιλογής στη ΓΛΩΣΣΑ',
  subtitle:
    'Σύνταξη ΑΝ ... ΤΟΤΕ ... ΑΛΛΙΩΣ ... ΤΕΛΟΣ_ΑΝ, αμοιβαία αποκλειόμενοι κλάδοι και σωστά σύμβολα διαγράμματος ροής.',
  syntaxTitle: '1. Γενική Σύνταξη & Λειτουργία',
  syntaxCode: `ΑΝ <συνθήκη> ΤΟΤΕ
   εντολές_Αληθής
ΑΛΛΙΩΣ
   εντολές_Ψευδής
ΤΕΛΟΣ_ΑΝ`,
  syntaxDescription:
    'Στη σύνθετη δομή επιλογής ελέγχεται η λογική έκφραση <συνθήκη>. Αν αποτιμηθεί σε ΑΛΗΘΗΣ, εκτελούνται μόνο οι εντολές_Αληθής. Αν αποτιμηθεί σε ΨΕΥΔΗΣ, εκτελούνται μόνο οι εντολές_Ψευδής. Οι δύο κλάδοι είναι αμοιβαία αποκλειόμενοι.',
  secondaryTheory: {
    title: '2. Σύγκριση Απλής & Σύνθετης Επιλογής',
    headers: ['Χαρακτηριστικό', 'Απλή Επιλογή', 'Σύνθετη Επιλογή'],
    rows: [
      {
        cells: ['Δεσμευμένες λέξεις', 'ΑΝ ... ΤΟΤΕ ... ΤΕΛΟΣ_ΑΝ', 'ΑΝ ... ΤΟΤΕ ... ΑΛΛΙΩΣ ... ΤΕΛΟΣ_ΑΝ'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Κλάδος Αληθής', 'Εκτελείται αν ισχύει η συνθήκη', 'Εκτελείται αν ισχύει η συνθήκη'],
      },
      {
        cells: ['Κλάδος Ψευδής', 'Δεν υπάρχει (παράκαμψη)', 'Εκτελείται το τμήμα μετά το ΑΛΛΙΩΣ'],
      },
      {
        cells: ['Κλάδοι που εκτελούνται', '0 ή 1 κλάδος', 'Πάντα ακριβώς 1 από τους 2 κλάδους'],
      },
    ],
  },
  examples: [
    {
      id: 'even-odd',
      title: 'Άρτιος / Περιττός',
      summary: 'Διαχωρισμός θετικού ακεραίου σε άρτιο ή περιττό με χρήση του τελεστή MOD.',
      inputsSpec: [{ name: 'α', min: 1, max: 100, step: 1 }],
      presets: [
        { label: 'α = 8', values: { α: 8 } },
        { label: 'α = 7', values: { α: 7 } },
        { label: 'α = 12', values: { α: 12 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Άρτιος_Περιττός',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: α',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ α',
        '  ΑΝ α MOD 2 = 0 ΤΟΤΕ',
        "    ΓΡΑΨΕ 'Άρτιος'",
        '  ΑΛΛΙΩΣ',
        "    ΓΡΑΨΕ 'Περιττός'",
        '  ΤΕΛΟΣ_ΑΝ',
        "  ΓΡΑΨΕ 'Τέλος'",
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'compound-if',
        input: 'ΔΙΑΒΑΣΕ α',
        cond1: 'α MOD 2 = 0',
        trueBox: "ΓΡΑΨΕ 'Άρτιος'",
        trueShape: 'parallelogram',
        falseBox: "ΓΡΑΨΕ 'Περιττός'",
        falseShape: 'parallelogram',
        out: "ΓΡΑΨΕ 'Τέλος'",
      },
      buildSteps(values) {
        const a = Math.trunc(values.α ?? 8);
        const isTrue = a % 2 === 0;
        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[230, 26]],
            vars: { α: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Έναρξη εκτέλεσης του προγράμματος.',
          },
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [
              [230, 26],
              [230, 91],
            ],
            vars: { α: a },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ α: Η μεταβλητή α παίρνει την τιμή ${a}.`,
          },
          {
            lineIndex: 5,
            stateKind: isTrue ? 'true' : 'false',
            activeNodeId: 'node-cond',
            condLabel: isTrue ? 'Συνθήκη: ΑΛΗΘΗΣ' : 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [230, 91],
              [230, 182],
            ],
            vars: { α: a },
            outputs: [],
            explanation: `Έλεγχος συνθήκης: ${a} MOD 2 = 0 → ${
              isTrue
                ? 'ΑΛΗΘΗΣ (εκτέλεση κλάδου ΤΟΤΕ)'
                : 'ΨΕΥΔΗΣ (μετάβαση στον κλάδο ΑΛΛΙΩΣ)'
            }.`,
          },
        ];

        if (isTrue) {
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-true',
            condLabel: 'Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [230, 182],
              [365, 182],
              [365, 253],
            ],
            vars: { α: a },
            outputs: ['Άρτιος'],
            explanation:
              "Κλάδος Αληθής: Εμφανίζεται 'Άρτιος' (παραλληλόγραμμο εξόδου) και το ΑΛΛΙΩΣ παρακάμπτεται.",
          });
          steps.push({
            lineIndex: 10,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [365, 253],
              [365, 322],
              [230, 322],
              [230, 364],
            ],
            vars: { α: a },
            outputs: ['Άρτιος', 'Τέλος'],
            explanation: "Μετά το ΤΕΛΟΣ_ΑΝ εκτελείται η κοινή εντολή ΓΡΑΨΕ 'Τέλος'.",
          });
        } else {
          steps.push({
            lineIndex: 8,
            stateKind: 'false',
            activeNodeId: 'node-false',
            condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [230, 182],
              [95, 182],
              [95, 253],
            ],
            vars: { α: a },
            outputs: ['Περιττός'],
            explanation:
              "Κλάδος Ψευδής (ΑΛΛΙΩΣ): Εμφανίζεται 'Περιττός' (παραλληλόγραμμο εξόδου).",
          });
          steps.push({
            lineIndex: 10,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [95, 253],
              [95, 322],
              [230, 322],
              [230, 364],
            ],
            vars: { α: a },
            outputs: ['Περιττός', 'Τέλος'],
            explanation: "Μετά το ΤΕΛΟΣ_ΑΝ εκτελείται η κοινή εντολή ΓΡΑΨΕ 'Τέλος'.",
          });
        }

        steps.push({
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: isTrue ? 'Συνθήκη: ΑΛΗΘΗΣ' : 'Συνθήκη: ΨΕΥΔΗΣ',
          path: [
            [230, 364],
            [230, 420],
          ],
          vars: { α: a },
          outputs: isTrue ? ['Άρτιος', 'Τέλος'] : ['Περιττός', 'Τέλος'],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    {
      id: 'pass-fail',
      title: 'Προαγωγή Μαθητή',
      summary: 'Έλεγχος βάσης 10 με προσοχή στην οριακή ισότητα (βαθμός >= 10).',
      inputsSpec: [{ name: 'βαθμός', min: 0, max: 20, step: 0.5 }],
      presets: [
        { label: 'βαθμός = 14.5', values: { βαθμός: 14.5 } },
        { label: 'βαθμός = 10', values: { βαθμός: 10 } },
        { label: 'βαθμός = 8.5', values: { βαθμός: 8.5 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Προαγωγή_Μαθητή',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΠΡΑΓΜΑΤΙΚΕΣ: βαθμός',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ βαθμός',
        '  ΑΝ βαθμός >= 10 ΤΟΤΕ',
        "    ΓΡΑΨΕ 'Προάγεται'",
        '  ΑΛΛΙΩΣ',
        "    ΓΡΑΨΕ 'Απορρίπτεται'",
        '  ΤΕΛΟΣ_ΑΝ',
        '  ΓΡΑΨΕ βαθμός',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'compound-if',
        input: 'ΔΙΑΒΑΣΕ βαθμός',
        cond1: 'βαθμός >= 10',
        trueBox: "ΓΡΑΨΕ 'Προάγεται'",
        trueShape: 'parallelogram',
        falseBox: "ΓΡΑΨΕ 'Απορρίπτεται'",
        falseShape: 'parallelogram',
        out: 'ΓΡΑΨΕ βαθμός',
      },
      buildSteps(values) {
        const grade = values.βαθμός ?? 14.5;
        const isTrue = grade >= 10;
        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[230, 26]],
            vars: { βαθμός: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Έλεγχος προαγωγής μαθητή (βάση 10).',
          },
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [
              [230, 26],
              [230, 91],
            ],
            vars: { βαθμός: grade },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ βαθμός: Εισάγεται βαθμός = ${grade}.`,
          },
          {
            lineIndex: 5,
            stateKind: isTrue ? 'true' : 'false',
            activeNodeId: 'node-cond',
            condLabel: isTrue ? 'Συνθήκη: ΑΛΗΘΗΣ' : 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [230, 91],
              [230, 182],
            ],
            vars: { βαθμός: grade },
            outputs: [],
            explanation: `Έλεγχος: ${grade} >= 10 → ${
              isTrue ? 'ΑΛΗΘΗΣ (είσοδος στο ΤΟΤΕ)' : 'ΨΕΥΔΗΣ (είσοδος στο ΑΛΛΙΩΣ)'
            }.`,
          },
        ];

        if (isTrue) {
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-true',
            condLabel: 'Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [230, 182],
              [365, 182],
              [365, 253],
            ],
            vars: { βαθμός: grade },
            outputs: ['Προάγεται'],
            explanation: "Κλάδος Αληθής: Εμφανίζεται 'Προάγεται'.",
          });
          steps.push({
            lineIndex: 10,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [365, 253],
              [365, 322],
              [230, 322],
              [230, 364],
            ],
            vars: { βαθμός: grade },
            outputs: ['Προάγεται', String(grade)],
            explanation: `ΓΡΑΨΕ βαθμός: Εμφανίζεται και ο βαθμός ${grade}.`,
          });
        } else {
          steps.push({
            lineIndex: 8,
            stateKind: 'false',
            activeNodeId: 'node-false',
            condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [230, 182],
              [95, 182],
              [95, 253],
            ],
            vars: { βαθμός: grade },
            outputs: ['Απορρίπτεται'],
            explanation: "Κλάδος Ψευδής: Εμφανίζεται 'Απορρίπτεται'.",
          });
          steps.push({
            lineIndex: 10,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [95, 253],
              [95, 322],
              [230, 322],
              [230, 364],
            ],
            vars: { βαθμός: grade },
            outputs: ['Απορρίπτεται', String(grade)],
            explanation: `ΓΡΑΨΕ βαθμός: Εμφανίζεται και ο βαθμός ${grade}.`,
          });
        }

        steps.push({
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: isTrue ? 'Συνθήκη: ΑΛΗΘΗΣ' : 'Συνθήκη: ΨΕΥΔΗΣ',
          path: [
            [230, 364],
            [230, 420],
          ],
          vars: { βαθμός: grade },
          outputs: isTrue ? ['Προάγεται', String(grade)] : ['Απορρίπτεται', String(grade)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    {
      id: 'max-two',
      title: 'Μέγιστος 2 Αριθμών',
      summary: 'Εύρεση μέγιστου σε μεταβλητή μεγ και εμφάνιση μία φορά μετά το ΤΕΛΟΣ_ΑΝ.',
      inputsSpec: [
        { name: 'α', min: -100, max: 100, step: 1 },
        { name: 'β', min: -100, max: 100, step: 1 },
      ],
      presets: [
        { label: 'α = 12, β = 7', values: { α: 12, β: 7 } },
        { label: 'α = 4, β = 15', values: { α: 4, β: 15 } },
        { label: 'α = 9, β = 9', values: { α: 9, β: 9 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Μεγαλύτερος_Δύο',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΠΡΑΓΜΑΤΙΚΕΣ: α, β, μεγ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ α, β',
        '  ΑΝ α > β ΤΟΤΕ',
        '    μεγ ← α',
        '  ΑΛΛΙΩΣ',
        '    μεγ ← β',
        '  ΤΕΛΟΣ_ΑΝ',
        '  ΓΡΑΨΕ μεγ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'compound-if',
        input: 'ΔΙΑΒΑΣΕ α, β',
        cond1: 'α > β',
        trueBox: 'μεγ ← α',
        trueShape: 'rect',
        falseBox: 'μεγ ← β',
        falseShape: 'rect',
        out: 'ΓΡΑΨΕ μεγ',
      },
      buildSteps(values) {
        const a = values.α ?? 12;
        const b = values.β ?? 7;
        const isTrue = a > b;
        const maxVal = isTrue ? a : b;
        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[230, 26]],
            vars: { α: '?', β: '?', μεγ: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Εύρεση του μεγαλύτερου από δύο αριθμούς.',
          },
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [
              [230, 26],
              [230, 91],
            ],
            vars: { α: a, β: b, μεγ: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ α, β: Εισάγονται α = ${a} και β = ${b}.`,
          },
          {
            lineIndex: 5,
            stateKind: isTrue ? 'true' : 'false',
            activeNodeId: 'node-cond',
            condLabel: isTrue ? 'Συνθήκη: ΑΛΗΘΗΣ' : 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [230, 91],
              [230, 182],
            ],
            vars: { α: a, β: b, μεγ: '?' },
            outputs: [],
            explanation: `Έλεγχος: ${a} > ${b} → ${
              isTrue ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (περιλαμβάνει και την ισότητα α = β)'
            }.`,
          },
        ];

        if (isTrue) {
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-true',
            condLabel: 'Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [230, 182],
              [365, 182],
              [365, 253],
            ],
            vars: { α: a, β: b, μεγ: maxVal },
            outputs: [],
            explanation: `Κλάδος Αληθής (ορθογώνιο): μεγ ← α (${maxVal}).`,
          });
          steps.push({
            lineIndex: 10,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [365, 253],
              [365, 322],
              [230, 322],
              [230, 364],
            ],
            vars: { α: a, β: b, μεγ: maxVal },
            outputs: [String(maxVal)],
            explanation: `ΓΡΑΨΕ μεγ: Εμφανίζεται η τιμή ${maxVal}.`,
          });
        } else {
          steps.push({
            lineIndex: 8,
            stateKind: 'false',
            activeNodeId: 'node-false',
            condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [230, 182],
              [95, 182],
              [95, 253],
            ],
            vars: { α: a, β: b, μεγ: maxVal },
            outputs: [],
            explanation: `Κλάδος Ψευδής / ΑΛΛΙΩΣ (ορθογώνιο): μεγ ← β (${maxVal}).`,
          });
          steps.push({
            lineIndex: 10,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [95, 253],
              [95, 322],
              [230, 322],
              [230, 364],
            ],
            vars: { α: a, β: b, μεγ: maxVal },
            outputs: [String(maxVal)],
            explanation: `ΓΡΑΨΕ μεγ: Εμφανίζεται η τιμή ${maxVal}.`,
          });
        }

        steps.push({
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: isTrue ? 'Συνθήκη: ΑΛΗΘΗΣ' : 'Συνθήκη: ΨΕΥΔΗΣ',
          path: [
            [230, 364],
            [230, 420],
          ],
          vars: { α: a, β: b, μεγ: maxVal },
          outputs: [String(maxVal)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    ...EXTRA_COMPOUND_IF_EXAMPLES,
  ],
  traps: [
    {
      title: 'Παγίδα 1: Συνθήκη δίπλα στο ΑΛΛΙΩΣ',
      description:
        'Η δεσμευμένη λέξη ΑΛΛΙΩΣ γράφεται πάντα μόνη της σε γραμμή, χωρίς συνθήκη και χωρίς ΤΟΤΕ (καλύπτει αυτόματα την άρνηση της συνθήκης του ΑΝ).',
      badCode: `ΑΝ x > 0 ΤΟΤΕ\n  ΓΡΑΨΕ 'Θετικός'\nΑΛΛΙΩΣ x <= 0 ΤΟΤΕ\n  ΓΡΑΨΕ 'Μη θετικός'\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ x > 0 ΤΟΤΕ\n  ΓΡΑΨΕ 'Θετικός'\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Μη θετικός'\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 2: Παράλειψη ή λάθος θέση του ΤΕΛΟΣ_ΑΝ',
      description:
        'Δεν βάζουμε ΤΕΛΟΣ_ΑΝ πριν από το ΑΛΛΙΩΣ, ούτε ξεχνάμε το μοναδικό ΤΕΛΟΣ_ΑΝ στο τέλος ολόκληρης της δομής.',
      badCode: `ΑΝ β >= 10 ΤΟΤΕ\n  ΓΡΑΨΕ 'Περνάει'\nΤΕΛΟΣ_ΑΝ\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Μένει'`,
      goodCode: `ΑΝ β >= 10 ΤΟΤΕ\n  ΓΡΑΨΕ 'Περνάει'\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Μένει'\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 3: Επαναλαμβανόμενες εντολές στους δύο κλάδους',
      description:
        'Όταν η ίδια εντολή (π.χ. εμφάνιση αποτελέσματος) εκτελείται και στις δύο περιπτώσεις, μεταφέρεται μία φορά μετά το ΤΕΛΟΣ_ΑΝ.',
      badCode: `ΑΝ α > β ΤΟΤΕ\n  μεγ ← α\n  ΓΡΑΨΕ μεγ\nΑΛΛΙΩΣ\n  μεγ ← β\n  ΓΡΑΨΕ μεγ\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ α > β ΤΟΤΕ\n  μεγ ← α\nΑΛΛΙΩΣ\n  μεγ ← β\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ μεγ`,
    },
    {
      title: 'Παγίδα 4: Λανθασμένη αντιστροφή της συνθήκης',
      description:
        'Η άρνηση του β >= 10 είναι β < 10 (όχι β <= 10). Προσοχή στις οριακές τιμές ισότητας και στην αντιστροφή σύνθετων συνθηκών (το ΚΑΙ γίνεται Ή και το Ή γίνεται ΚΑΙ).',
      badCode: `ΑΝ β > 10 ΤΟΤΕ   ! Λάθος: για β = 10 πάει στο ΑΛΛΙΩΣ!\n  ΓΡΑΨΕ 'Προάγεται'\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Απορρίπτεται'\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ β >= 10 ΤΟΤΕ\n  ΓΡΑΨΕ 'Προάγεται'\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Απορρίπτεται'\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 5: Εμφωλευμένες ΑΝ — Κανόνας αντιστοίχισης ΤΕΛΟΣ_ΑΝ',
      description:
        'Όταν μια ΑΝ βρίσκεται μέσα σε άλλη ΑΝ, κάθε εσωτερική ΑΝ πρέπει να κλείνει εξ ολοκλήρου (ΤΕΛΟΣ_ΑΝ) πριν κλείσει ή αλλάξει κλάδο η εξωτερική.',
      badCode: `ΑΝ α > 0 ΤΟΤΕ\n  ΑΝ β > 0 ΤΟΤΕ\n    ΓΡΑΨΕ 'Α'\n  ΑΛΛΙΩΣ\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ α > 0 ΤΟΤΕ\n  ΑΝ β > 0 ΤΟΤΕ\n    ΓΡΑΨΕ 'Α'\n  ΤΕΛΟΣ_ΑΝ\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Β'\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 6: Μετατροπή σύνθετης ΑΝ σε 2 απλές ΑΝ όταν μεταβάλλεται η μεταβλητή ελέγχου',
      description:
        'Αν μετατρέψεις το «ΑΝ x > 5 ΤΟΤΕ x ← x - 2 ΑΛΛΙΩΣ x ← x * 2» σε δύο διαδοχικές απλές ΑΝ που αλλάζουν το ίδιο x, για x = 6 η 1η ΑΝ το κάνει 4 και αμέσως μετά η 2η (x <= 5) εκτελείται ΚΑΙ αυτή δίνοντας 8 αντί για 4! Λύση: αποθήκευσε το αποτέλεσμα σε ξεχωριστή μεταβλητή y ώστε το x να μη μεταβάλλεται.',
      badCode: `! ΛΑΘΟΣ για x = 6 (δίνει 8 αντί 4):\nΑΝ x > 5 ΤΟΤΕ\n  x ← x - 2   ! x γίνεται 4\nΤΕΛΟΣ_ΑΝ\nΑΝ x <= 5 ΤΟΤΕ\n  x ← x * 2   ! εκτελείται και αυτή!\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `! ΣΩΣΤΟ με ξεχωριστή μεταβλητή y:\nΑΝ x > 5 ΤΟΤΕ\n  y ← x - 2\nΤΕΛΟΣ_ΑΝ\nΑΝ x <= 5 ΤΟΤΕ\n  y ← x * 2\nΤΕΛΟΣ_ΑΝ`,
    },
  ],
};

const MULTI_IF_UNIT: UnitContent = {
  id: 'multi-if',
  shortTitle: 'Πολλαπλή Επιλογή',
  title: 'Η Πολλαπλή Δομή Επιλογής στη ΓΛΩΣΣΑ',
  subtitle:
    'Σύνταξη ΑΝ ... ΤΟΤΕ ... ΑΛΛΙΩΣ_ΑΝ ... ΤΟΤΕ ... ΑΛΛΙΩΣ ... ΤΕΛΟΣ_ΑΝ, ιεραρχικός έλεγχος συνθηκών και κλιμακωτές αποφάσεις.',
  syntaxTitle: '1. Γενική Σύνταξη & Ιεραρχική Ροή',
  syntaxCode: `ΑΝ <συνθήκη_1> ΤΟΤΕ
   εντολές_1
ΑΛΛΙΩΣ_ΑΝ <συνθήκη_2> ΤΟΤΕ
   εντολές_2
ΑΛΛΙΩΣ
   εντολές_ν
ΤΕΛΟΣ_ΑΝ`,
  syntaxDescription:
    'Οι συνθήκες ελέγχονται σειριακά από πάνω προς τα κάτω. Μόλις μία συνθήκη αποτιμηθεί σε ΑΛΗΘΗΣ, εκτελούνται μόνο οι εντολές του αντίστοιχου κλάδου και όλοι οι υπόλοιποι έλεγχοι παρακάμπτονται. Αν όλες είναι ΨΕΥΔΗΣ, εκτελείται το προαιρετικό τμήμα ΑΛΛΙΩΣ.',
  secondaryTheory: {
    title: '2. Κανόνες & Δομικά Στοιχεία Πολλαπλής Επιλογής',
    headers: ['Στοιχείο', 'Σύνταξη στη ΓΛΩΣΣΑ', 'Ρόλος & Σημαντική Παρατήρηση'],
    rows: [
      {
        cells: [
          'Αρχικός έλεγχος',
          'ΑΝ <συνθήκη_1> ΤΟΤΕ',
          'Ελέγχεται πρώτη. Αν ισχύει, δεν εξετάζεται κανένα ΑΛΛΙΩΣ_ΑΝ.',
        ],
        monoColumns: [1],
      },
      {
        cells: [
          'Ενδιάμεσοι κλάδοι',
          'ΑΛΛΙΩΣ_ΑΝ <συνθήκη_κ> ΤΟΤΕ',
          'Γράφεται πάντα με κάτω παύλα (_) και κλείνει με ΤΟΤΕ.',
        ],
        monoColumns: [1],
      },
      {
        cells: [
          'Τελική εναλλακτική',
          'ΑΛΛΙΩΣ',
          'Προαιρετικός κλάδος χωρίς συνθήκη και χωρίς ΤΟΤΕ.',
        ],
        monoColumns: [1],
      },
      {
        cells: [
          'Τερματισμός',
          'ΤΕΛΟΣ_ΑΝ',
          'Ένα μοναδικό ΤΕΛΟΣ_ΑΝ κλείνει ολόκληρη τη δομή πολλαπλής επιλογής.',
        ],
        monoColumns: [1],
      },
    ],
  },
  extraTables: [
    {
      title: '3. Συνεχή vs Μη Συνεχή Διαστήματα, Κλιμακωτές Χρεώσεις & Μετατροπή σε Απλά ΑΝ',
      headers: ['Θέμα / Κατηγορία', 'Κανόνας / Έκφραση', 'Παράδειγμα & Κρίσιμη Παρατήρηση'],
      rows: [
        {
          cells: [
            'Συνεχή διαστήματα (χωρίς κενά)',
            'Αρκεί 1 όριο σε κάθε ΑΛΛΙΩΣ_ΑΝ',
            'ΑΝ x <= 9 ΤΟΤΕ ... ΑΛΛΙΩΣ_ΑΝ x <= 99 ΤΟΤΕ ... (στο 2ο κλάδο ισχύει ήδη x > 9).',
          ],
          monoColumns: [2],
        },
        {
          cells: [
            'Μη συνεχή διαστήματα (με κενά)',
            'Απαιτούνται ΚΑΙ τα 2 όρια με ΚΑΙ',
            'Αν π.χ. 10..99 είναι εκτός κλίμακας: ΑΛΛΙΩΣ_ΑΝ (x >= 100) ΚΑΙ (x <= 999) ΤΟΤΕ.',
          ],
          monoColumns: [2],
        },
        {
          cells: [
            'Αναγνώριση κλιμακωτής χρέωσης',
            '«κλιμακωτά», «τα πρώτα ... κοστίζουν X, τα επόμενα ...», «πέραν των πρώτων ...»',
            'Κάθε κλίμακα προσθέτει το κόστος των προηγούμενων + (ποσότητα - όριο) * νέα_τιμή (όχι ποσότητα * νέα_τιμή).',
          ],
        },
        {
          cells: [
            'Μετατροπή σε διαδοχικά απλά ΑΝ',
            'Κλάδος κ: ΟΧΙ(συνθ_1) ΚΑΙ ... ΚΑΙ συνθ_κ',
            'Ισχύει ΜΟΝΟ όταν οι μεταβλητές που ελέγχονται στις συνθήκες δεν τροποποιούνται μέσα στους κλάδους.',
          ],
          monoColumns: [1],
        },
      ],
    },
  ],
  examples: [
    {
      id: 'grade-label',
      title: 'Χαρακτηρισμός Βαθμού',
      summary: 'Κατηγοριοποίηση βαθμολογίας σε Άριστα, Προάγεται ή Μένει με ιεραρχικό έλεγχο.',
      inputsSpec: [{ name: 'βαθμός', min: 0, max: 20, step: 0.5 }],
      presets: [
        { label: 'βαθμός = 19', values: { βαθμός: 19 } },
        { label: 'βαθμός = 14', values: { βαθμός: 14 } },
        { label: 'βαθμός = 8', values: { βαθμός: 8 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Χαρακτηρισμός_Βαθμού',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΠΡΑΓΜΑΤΙΚΕΣ: βαθμός',
        '  ΧΑΡΑΚΤΗΡΕΣ: κατ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ βαθμός',
        '  ΑΝ βαθμός >= 18.5 ΤΟΤΕ',
        "    κατ ← 'Άριστα'",
        '  ΑΛΛΙΩΣ_ΑΝ βαθμός >= 10 ΤΟΤΕ',
        "    κατ ← 'Προάγεται'",
        '  ΑΛΛΙΩΣ',
        "    κατ ← 'Μένει'",
        '  ΤΕΛΟΣ_ΑΝ',
        '  ΓΡΑΨΕ κατ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'multi-if',
        input: 'ΔΙΑΒΑΣΕ βαθμός',
        cond1: 'βαθμός >= 18.5',
        b1Box: "κατ ← 'Άριστα'",
        b1Shape: 'rect',
        cond2: 'βαθμός >= 10',
        b2Box: "κατ ← 'Προάγεται'",
        b2Shape: 'rect',
        b3Box: "κατ ← 'Μένει'",
        b3Shape: 'rect',
        out: 'ΓΡΑΨΕ κατ',
      },
      buildSteps(values) {
        const g = values.βαθμός ?? 19;
        const c1 = g >= 18.5;
        const c2 = !c1 && g >= 10;
        const label = c1 ? 'Άριστα' : c2 ? 'Προάγεται' : 'Μένει';

        const steps: SimStep[] = [
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[148, 26]],
            vars: { βαθμός: '?', κατ: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Έναρξη χαρακτηρισμού βαθμού με πολλαπλή επιλογή.',
          },
          {
            lineIndex: 5,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [
              [148, 26],
              [148, 90],
            ],
            vars: { βαθμός: g, κατ: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ βαθμός: Εισάγεται βαθμός = ${g}.`,
          },
          {
            lineIndex: 6,
            stateKind: c1 ? 'true' : 'false',
            activeNodeId: 'node-cond1',
            condLabel: c1 ? '1η Συνθήκη: ΑΛΗΘΗΣ' : '1η Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [148, 90],
              [148, 176],
            ],
            vars: { βαθμός: g, κατ: '?' },
            outputs: [],
            explanation: `1ος έλεγχος: ${g} >= 18.5 → ${
              c1
                ? 'ΑΛΗΘΗΣ (είσοδος στον 1ο κλάδο και παράκαμψη των υπολοίπων)'
                : 'ΨΕΥΔΗΣ (μετάβαση στο ΑΛΛΙΩΣ_ΑΝ)'
            }.`,
          },
        ];

        if (c1) {
          steps.push({
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-b1',
            condLabel: '1η Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [148, 176],
              [362, 176],
            ],
            vars: { βαθμός: g, κατ: label },
            outputs: [],
            explanation: `Κλάδος 1 (ορθογώνιο): κατ ← '${label}'. Ο έλεγχος βαθμός >= 10 δεν εκτελείται καν!`,
          });
          steps.push({
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Κλάδος 1',
            path: [
              [362, 176],
              [474, 176],
              [474, 414],
              [148, 414],
              [148, 452],
            ],
            vars: { βαθμός: g, κατ: label },
            outputs: [label],
            explanation: `Μετά το ΤΕΛΟΣ_ΑΝ εκτελείται ΓΡΑΨΕ κατ → '${label}'.`,
          });
        } else {
          steps.push({
            lineIndex: 8,
            stateKind: c2 ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: c2 ? '2η Συνθήκη: ΑΛΗΘΗΣ' : '2η Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [148, 176],
              [148, 282],
            ],
            vars: { βαθμός: g, κατ: '?' },
            outputs: [],
            explanation: `2ος έλεγχος (ΑΛΛΙΩΣ_ΑΝ): ${g} >= 10 → ${
              c2
                ? 'ΑΛΗΘΗΣ (είσοδος στον 2ο κλάδο και παράκαμψη του ΑΛΛΙΩΣ)'
                : 'ΨΕΥΔΗΣ (μετάβαση στο ΑΛΛΙΩΣ)'
            }.`,
          });

          if (c2) {
            steps.push({
              lineIndex: 9,
              stateKind: 'true',
              activeNodeId: 'node-b2',
              condLabel: '2η Συνθήκη: ΑΛΗΘΗΣ',
              path: [
                [148, 282],
                [362, 282],
              ],
              vars: { βαθμός: g, κατ: label },
              outputs: [],
              explanation: `Κλάδος 2 (ορθογώνιο): κατ ← '${label}'.`,
            });
            steps.push({
              lineIndex: 13,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: 'Κλάδος 2',
              path: [
                [362, 282],
                [474, 282],
                [474, 414],
                [148, 414],
                [148, 452],
              ],
              vars: { βαθμός: g, κατ: label },
              outputs: [label],
              explanation: `Μετά το ΤΕΛΟΣ_ΑΝ εκτελείται ΓΡΑΨΕ κατ → '${label}'.`,
            });
          } else {
            steps.push({
              lineIndex: 11,
              stateKind: 'false',
              activeNodeId: 'node-b3',
              condLabel: 'Κλάδος: ΑΛΛΙΩΣ',
              path: [
                [148, 282],
                [148, 372],
              ],
              vars: { βαθμός: g, κατ: label },
              outputs: [],
              explanation: `Κλάδος ΑΛΛΙΩΣ: Εφόσον καμία συνθήκη δεν ίσχυσε, κατ ← '${label}'.`,
            });
            steps.push({
              lineIndex: 13,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: 'Κλάδος: ΑΛΛΙΩΣ',
              path: [
                [148, 372],
                [148, 452],
              ],
              vars: { βαθμός: g, κατ: label },
              outputs: [label],
              explanation: `Μετά το ΤΕΛΟΣ_ΑΝ εκτελείται ΓΡΑΨΕ κατ → '${label}'.`,
            });
          }
        }

        steps.push({
          lineIndex: 14,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [148, 452],
            [148, 510],
          ],
          vars: { βαθμός: g, κατ: label },
          outputs: [label],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    {
      id: 'full-sign',
      title: 'Θετικός / Μηδέν / Αρνητικός',
      summary: 'Πλήρης διαχωρισμός αριθμού σε τρεις αμοιβαία αποκλειόμενες περιπτώσεις.',
      inputsSpec: [{ name: 'x', min: -100, max: 100, step: 1 }],
      presets: [
        { label: 'x = 8', values: { x: 8 } },
        { label: 'x = 0', values: { x: 0 } },
        { label: 'x = -5', values: { x: -5 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Πρόσημο_Πλήρες',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΠΡΑΓΜΑΤΙΚΕΣ: x',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ x',
        '  ΑΝ x > 0 ΤΟΤΕ',
        "    ΓΡΑΨΕ 'Θετικός'",
        '  ΑΛΛΙΩΣ_ΑΝ x = 0 ΤΟΤΕ',
        "    ΓΡΑΨΕ 'Μηδέν'",
        '  ΑΛΛΙΩΣ',
        "    ΓΡΑΨΕ 'Αρνητικός'",
        '  ΤΕΛΟΣ_ΑΝ',
        "  ΓΡΑΨΕ 'Τέλος'",
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'multi-if',
        input: 'ΔΙΑΒΑΣΕ x',
        cond1: 'x > 0',
        b1Box: "ΓΡΑΨΕ 'Θετικός'",
        b1Shape: 'parallelogram',
        cond2: 'x = 0',
        b2Box: "ΓΡΑΨΕ 'Μηδέν'",
        b2Shape: 'parallelogram',
        b3Box: "ΓΡΑΨΕ 'Αρνητικός'",
        b3Shape: 'parallelogram',
        out: "ΓΡΑΨΕ 'Τέλος'",
      },
      buildSteps(values) {
        const val = values.x ?? 8;
        const c1 = val > 0;
        const c2 = !c1 && val === 0;
        const msg = c1 ? 'Θετικός' : c2 ? 'Μηδέν' : 'Αρνητικός';

        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[148, 26]],
            vars: { x: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Έναρξη ελέγχου προσήμου για τις 3 περιπτώσεις.',
          },
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [
              [148, 26],
              [148, 90],
            ],
            vars: { x: val },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ x: Η μεταβλητή x παίρνει την τιμή ${val}.`,
          },
          {
            lineIndex: 5,
            stateKind: c1 ? 'true' : 'false',
            activeNodeId: 'node-cond1',
            condLabel: c1 ? '1η Συνθήκη: ΑΛΗΘΗΣ' : '1η Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [148, 90],
              [148, 176],
            ],
            vars: { x: val },
            outputs: [],
            explanation: `1ος έλεγχος: ${val} > 0 → ${
              c1 ? 'ΑΛΗΘΗΣ (είσοδος στον 1ο κλάδο)' : 'ΨΕΥΔΗΣ (έλεγχος στο ΑΛΛΙΩΣ_ΑΝ)'
            }.`,
          },
        ];

        if (c1) {
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-b1',
            condLabel: '1η Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [148, 176],
              [362, 176],
            ],
            vars: { x: val },
            outputs: [msg],
            explanation: "Εκτελείται ΓΡΑΨΕ 'Θετικός' (παραλληλόγραμμο εξόδου).",
          });
          steps.push({
            lineIndex: 12,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Κλάδος 1',
            path: [
              [362, 176],
              [474, 176],
              [474, 414],
              [148, 414],
              [148, 452],
            ],
            vars: { x: val },
            outputs: [msg, 'Τέλος'],
            explanation: "Μετά το ΤΕΛΟΣ_ΑΝ εκτελείται η κοινή εντολή ΓΡΑΨΕ 'Τέλος'.",
          });
        } else {
          steps.push({
            lineIndex: 7,
            stateKind: c2 ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: c2 ? '2η Συνθήκη: ΑΛΗΘΗΣ' : '2η Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [148, 176],
              [148, 282],
            ],
            vars: { x: val },
            outputs: [],
            explanation: `2ος έλεγχος: ${val} = 0 → ${
              c2 ? 'ΑΛΗΘΗΣ (είσοδος στον 2ο κλάδο)' : 'ΨΕΥΔΗΣ (μετάβαση στο ΑΛΛΙΩΣ)'
            }.`,
          });

          if (c2) {
            steps.push({
              lineIndex: 8,
              stateKind: 'true',
              activeNodeId: 'node-b2',
              condLabel: '2η Συνθήκη: ΑΛΗΘΗΣ',
              path: [
                [148, 282],
                [362, 282],
              ],
              vars: { x: val },
              outputs: [msg],
              explanation: "Εκτελείται ΓΡΑΨΕ 'Μηδέν' (παραλληλόγραμμο εξόδου).",
            });
            steps.push({
              lineIndex: 12,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: 'Κλάδος 2',
              path: [
                [362, 282],
                [474, 282],
                [474, 414],
                [148, 414],
                [148, 452],
              ],
              vars: { x: val },
              outputs: [msg, 'Τέλος'],
              explanation: "Μετά το ΤΕΛΟΣ_ΑΝ εκτελείται η κοινή εντολή ΓΡΑΨΕ 'Τέλος'.",
            });
          } else {
            steps.push({
              lineIndex: 10,
              stateKind: 'false',
              activeNodeId: 'node-b3',
              condLabel: 'Κλάδος: ΑΛΛΙΩΣ',
              path: [
                [148, 282],
                [148, 372],
              ],
              vars: { x: val },
              outputs: [msg],
              explanation: "Κλάδος ΑΛΛΙΩΣ: Εφόσον x δεν είναι > 0 ούτε = 0, εκτελείται ΓΡΑΨΕ 'Αρνητικός'.",
            });
            steps.push({
              lineIndex: 12,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: 'Κλάδος: ΑΛΛΙΩΣ',
              path: [
                [148, 372],
                [148, 452],
              ],
              vars: { x: val },
              outputs: [msg, 'Τέλος'],
              explanation: "Μετά το ΤΕΛΟΣ_ΑΝ εκτελείται η κοινή εντολή ΓΡΑΨΕ 'Τέλος'.",
            });
          }
        }

        steps.push({
          lineIndex: 13,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [148, 452],
            [148, 510],
          ],
          vars: { x: val },
          outputs: [msg, 'Τέλος'],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκλήρωση εκτέλεσης.',
        });

        return steps;
      },
    },
    {
      id: 'shipping-fee',
      title: 'Κλιμάκια Μεταφορικών',
      summary: 'Υπολογισμός χρέωσης δεμάτων με αύξοντα όρια βάρους (έως 5, έως 15, άνω των 15 κιλών).',
      inputsSpec: [{ name: 'βάρος', min: 1, max: 50, step: 1 }],
      presets: [
        { label: 'βάρος = 3', values: { βάρος: 3 } },
        { label: 'βάρος = 10', values: { βάρος: 10 } },
        { label: 'βάρος = 20', values: { βάρος: 20 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Μεταφορικά',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΠΡΑΓΜΑΤΙΚΕΣ: βάρος, κόστος',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ βάρος',
        '  ΑΝ βάρος <= 5 ΤΟΤΕ',
        '    κόστος ← 4',
        '  ΑΛΛΙΩΣ_ΑΝ βάρος <= 15 ΤΟΤΕ',
        '    κόστος ← 8',
        '  ΑΛΛΙΩΣ',
        '    κόστος ← βάρος * 1.2',
        '  ΤΕΛΟΣ_ΑΝ',
        '  ΓΡΑΨΕ κόστος',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'multi-if',
        input: 'ΔΙΑΒΑΣΕ βάρος',
        cond1: 'βάρος <= 5',
        b1Box: 'κόστος ← 4',
        b1Shape: 'rect',
        cond2: 'βάρος <= 15',
        b2Box: 'κόστος ← 8',
        b2Shape: 'rect',
        b3Box: 'κόστος ← βάρος*1.2',
        b3Shape: 'rect',
        out: 'ΓΡΑΨΕ κόστος',
      },
      buildSteps(values) {
        const w = Math.max(1, values.βάρος ?? 3);
        const c1 = w <= 5;
        const c2 = !c1 && w <= 15;
        const cost = c1 ? 4 : c2 ? 8 : Number((w * 1.2).toFixed(2));

        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[148, 26]],
            vars: { βάρος: '?', κόστος: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Υπολογισμός μεταφορικών ανά κλιμάκιο βάρους.',
          },
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [
              [148, 26],
              [148, 90],
            ],
            vars: { βάρος: w, κόστος: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ βάρος: Το βάρος του δέματος είναι ${w} κιλά.`,
          },
          {
            lineIndex: 5,
            stateKind: c1 ? 'true' : 'false',
            activeNodeId: 'node-cond1',
            condLabel: c1 ? '1η Συνθήκη: ΑΛΗΘΗΣ' : '1η Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [148, 90],
              [148, 176],
            ],
            vars: { βάρος: w, κόστος: '?' },
            outputs: [],
            explanation: `1ος έλεγχος: ${w} <= 5 → ${
              c1 ? 'ΑΛΗΘΗΣ (1ο κλιμάκιο)' : 'ΨΕΥΔΗΣ (μετάβαση στο επόμενο κλιμάκιο)'
            }.`,
          },
        ];

        if (c1) {
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-b1',
            condLabel: '1η Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [148, 176],
              [362, 176],
            ],
            vars: { βάρος: w, κόστος: cost },
            outputs: [],
            explanation: `1ο κλιμάκιο: κόστος ← ${cost}. Τα υπόλοιπα κλιμάκια παρακάμπτονται.`,
          });
          steps.push({
            lineIndex: 12,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Κλάδος 1',
            path: [
              [362, 176],
              [474, 176],
              [474, 414],
              [148, 414],
              [148, 452],
            ],
            vars: { βάρος: w, κόστος: cost },
            outputs: [String(cost)],
            explanation: `ΓΡΑΨΕ κόστος: Εμφανίζεται χρέωση ${cost} €.`,
          });
        } else {
          steps.push({
            lineIndex: 7,
            stateKind: c2 ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: c2 ? '2η Συνθήκη: ΑΛΗΘΗΣ' : '2η Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [148, 176],
              [148, 282],
            ],
            vars: { βάρος: w, κόστος: '?' },
            outputs: [],
            explanation: `2ος έλεγχος: ${w} <= 15 (γνωρίζουμε ήδη ότι > 5) → ${
              c2 ? 'ΑΛΗΘΗΣ (2ο κλιμάκιο)' : 'ΨΕΥΔΗΣ (3ο κλιμάκιο / ΑΛΛΙΩΣ)'
            }.`,
          });

          if (c2) {
            steps.push({
              lineIndex: 8,
              stateKind: 'true',
              activeNodeId: 'node-b2',
              condLabel: '2η Συνθήκη: ΑΛΗΘΗΣ',
              path: [
                [148, 282],
                [362, 282],
              ],
              vars: { βάρος: w, κόστος: cost },
              outputs: [],
              explanation: `2ο κλιμάκιο: κόστος ← ${cost}.`,
            });
            steps.push({
              lineIndex: 12,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: 'Κλάδος 2',
              path: [
                [362, 282],
                [474, 282],
                [474, 414],
                [148, 414],
                [148, 452],
              ],
              vars: { βάρος: w, κόστος: cost },
              outputs: [String(cost)],
              explanation: `ΓΡΑΨΕ κόστος: Εμφανίζεται χρέωση ${cost} €.`,
            });
          } else {
            steps.push({
              lineIndex: 10,
              stateKind: 'false',
              activeNodeId: 'node-b3',
              condLabel: 'Κλάδος: ΑΛΛΙΩΣ',
              path: [
                [148, 282],
                [148, 372],
              ],
              vars: { βάρος: w, κόστος: cost },
              outputs: [],
              explanation: `3ο κλιμάκιο (ΑΛΛΙΩΣ): κόστος ← ${w} * 1.2 = ${cost}.`,
            });
            steps.push({
              lineIndex: 12,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: 'Κλάδος: ΑΛΛΙΩΣ',
              path: [
                [148, 372],
                [148, 452],
              ],
              vars: { βάρος: w, κόστος: cost },
              outputs: [String(cost)],
              explanation: `ΓΡΑΨΕ κόστος: Εμφανίζεται χρέωση ${cost} €.`,
            });
          }
        }

        steps.push({
          lineIndex: 13,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [148, 452],
            [148, 510],
          ],
          vars: { βάρος: w, κόστος: cost },
          outputs: [String(cost)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκλήρωση υπολογισμού.',
        });

        return steps;
      },
    },
    {
      id: 'scaled-billing',
      title: 'Κλιμακούμενη Χρέωση',
      summary: 'Ενιαία τιμή ανά κλίμακα: ολόκληρη η κατανάλωση χρεώνεται με τον συντελεστή της κλίμακας όπου ανήκει.',
      inputsSpec: [{ name: 'κ', min: 0, max: 500, step: 10 }],
      presets: [
        { label: 'κ = 80', values: { κ: 80 } },
        { label: 'κ = 150', values: { κ: 150 } },
        { label: 'κ = 250', values: { κ: 250 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Κλιμακούμενη_Χρέωση',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: κ',
        '  ΠΡΑΓΜΑΤΙΚΕΣ: ποσό',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ κ',
        '  ΑΝ κ <= 100 ΤΟΤΕ',
        '    ποσό ← κ * 0.1',
        '  ΑΛΛΙΩΣ_ΑΝ κ <= 200 ΤΟΤΕ',
        '    ποσό ← κ * 0.2',
        '  ΑΛΛΙΩΣ',
        '    ποσό ← κ * 0.3',
        '  ΤΕΛΟΣ_ΑΝ',
        '  ΓΡΑΨΕ ποσό',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'multi-if',
        input: 'ΔΙΑΒΑΣΕ κ',
        cond1: 'κ <= 100',
        b1Box: 'ποσό ← κ * 0.1',
        b1Shape: 'rect',
        cond2: 'κ <= 200',
        b2Box: 'ποσό ← κ * 0.2',
        b2Shape: 'rect',
        b3Box: 'ποσό ← κ * 0.3',
        b3Shape: 'rect',
        out: 'ΓΡΑΨΕ ποσό',
      },
      buildSteps(values) {
        const k = Math.max(1, Math.trunc(values.κ ?? 150));
        const c1 = k <= 100;
        const c2 = !c1 && k <= 200;
        const rate = c1 ? 0.1 : c2 ? 0.2 : 0.3;
        const amount = Number((k * rate).toFixed(2));

        const steps: SimStep[] = [
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[148, 26]],
            vars: { κ: '?', ποσό: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Υπολογισμός κλιμακούμενης (ενιαίας ανά κλίμακα) χρέωσης.',
          },
          {
            lineIndex: 5,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [
              [148, 26],
              [148, 90],
            ],
            vars: { κ: k, ποσό: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ κ: Η συνολική κατανάλωση είναι κ = ${k} μονάδες.`,
          },
          {
            lineIndex: 6,
            stateKind: c1 ? 'true' : 'false',
            activeNodeId: 'node-cond1',
            condLabel: c1 ? '1η Συνθήκη: ΑΛΗΘΗΣ' : '1η Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [148, 90],
              [148, 176],
            ],
            vars: { κ: k, ποσό: '?' },
            outputs: [],
            explanation: `1ος έλεγχος: ${k} <= 100 → ${
              c1 ? 'ΑΛΗΘΗΣ (1η κλίμακα: 0.1 €/μονάδα)' : 'ΨΕΥΔΗΣ (μετάβαση στην επόμενη κλίμακα)'
            }.`,
          },
        ];

        if (c1) {
          steps.push({
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-b1',
            condLabel: '1η Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [148, 176],
              [362, 176],
            ],
            vars: { κ: k, ποσό: amount },
            outputs: [],
            explanation: `1η κλίμακα: Όλες οι ${k} μονάδες χρεώνονται με 0.1 € → ${k} * 0.1 = ${amount} €.`,
          });
          steps.push({
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Κλάδος 1',
            path: [
              [362, 176],
              [474, 176],
              [474, 414],
              [148, 414],
              [148, 452],
            ],
            vars: { κ: k, ποσό: amount },
            outputs: [String(amount)],
            explanation: `ΓΡΑΨΕ ποσό: Εμφανίζεται το συνολικό ποσό ${amount} €.`,
          });
        } else {
          steps.push({
            lineIndex: 8,
            stateKind: c2 ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: c2 ? '2η Συνθήκη: ΑΛΗΘΗΣ' : '2η Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [148, 176],
              [148, 282],
            ],
            vars: { κ: k, ποσό: '?' },
            outputs: [],
            explanation: `2ος έλεγχος: ${k} <= 200 → ${
              c2 ? 'ΑΛΗΘΗΣ (2η κλίμακα: 0.2 €/μονάδα)' : 'ΨΕΥΔΗΣ (3η κλίμακα: 0.3 €/μονάδα)'
            }.`,
          });

          if (c2) {
            steps.push({
              lineIndex: 9,
              stateKind: 'true',
              activeNodeId: 'node-b2',
              condLabel: '2η Συνθήκη: ΑΛΗΘΗΣ',
              path: [
                [148, 282],
                [362, 282],
              ],
              vars: { κ: k, ποσό: amount },
              outputs: [],
              explanation: `Κλιμακούμενη χρέωση: Όλες οι ${k} μονάδες (χωρίς σπάσιμο) χρεώνονται με 0.2 € → ${k} * 0.2 = ${amount} €.`,
            });
            steps.push({
              lineIndex: 13,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: 'Κλάδος 2',
              path: [
                [362, 282],
                [474, 282],
                [474, 414],
                [148, 414],
                [148, 452],
              ],
              vars: { κ: k, ποσό: amount },
              outputs: [String(amount)],
              explanation: `ΓΡΑΨΕ ποσό: Εμφανίζεται το συνολικό ποσό ${amount} €.`,
            });
          } else {
            steps.push({
              lineIndex: 11,
              stateKind: 'false',
              activeNodeId: 'node-b3',
              condLabel: 'Κλάδος: ΑΛΛΙΩΣ',
              path: [
                [148, 282],
                [148, 372],
              ],
              vars: { κ: k, ποσό: amount },
              outputs: [],
              explanation: `Κλιμακούμενη χρέωση (ΑΛΛΙΩΣ): Όλες οι ${k} μονάδες χρεώνονται ενιαία με 0.3 € → ${k} * 0.3 = ${amount} €.`,
            });
            steps.push({
              lineIndex: 13,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: 'Κλάδος: ΑΛΛΙΩΣ',
              path: [
                [148, 372],
                [148, 452],
              ],
              vars: { κ: k, ποσό: amount },
              outputs: [String(amount)],
              explanation: `ΓΡΑΨΕ ποσό: Εμφανίζεται το συνολικό ποσό ${amount} €.`,
            });
          }
        }

        steps.push({
          lineIndex: 14,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [148, 452],
            [148, 510],
          ],
          vars: { κ: k, ποσό: amount },
          outputs: [String(amount)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκλήρωση υπολογισμού.',
        });

        return steps;
      },
    },
    {
      id: 'tiered-billing',
      title: 'Κλιμακωτή Χρέωση',
      summary: 'Τμηματική χρέωση ανά κλίμακα: οι πρώτες 100 μονάδες προς 0.1 €, οι επόμενες 100 προς 0.2 € και οι επιπλέον προς 0.3 €.',
      inputsSpec: [{ name: 'κ', min: 0, max: 500, step: 10 }],
      presets: [
        { label: 'κ = 80', values: { κ: 80 } },
        { label: 'κ = 150', values: { κ: 150 } },
        { label: 'κ = 250', values: { κ: 250 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Κλιμακωτή_Χρέωση',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: κ',
        '  ΠΡΑΓΜΑΤΙΚΕΣ: ποσό',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ κ',
        '  ΑΝ κ <= 100 ΤΟΤΕ',
        '    ποσό ← κ * 0.1',
        '  ΑΛΛΙΩΣ_ΑΝ κ <= 200 ΤΟΤΕ',
        '    ποσό ← 100 * 0.1 + (κ - 100) * 0.2',
        '  ΑΛΛΙΩΣ',
        '    ποσό ← 100 * 0.1 + 100 * 0.2 + (κ - 200) * 0.3',
        '  ΤΕΛΟΣ_ΑΝ',
        '  ΓΡΑΨΕ ποσό',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'multi-if',
        input: 'ΔΙΑΒΑΣΕ κ',
        cond1: 'κ <= 100',
        b1Box: 'ποσό ← κ * 0.1',
        b1Shape: 'rect',
        cond2: 'κ <= 200',
        b2Box: 'ποσό ← 10+(κ-100)*0.2',
        b2Shape: 'rect',
        b3Box: 'ποσό ← 30+(κ-200)*0.3',
        b3Shape: 'rect',
        out: 'ΓΡΑΨΕ ποσό',
      },
      buildSteps(values) {
        const k = Math.max(1, Math.trunc(values.κ ?? 150));
        const c1 = k <= 100;
        const c2 = !c1 && k <= 200;
        const amount = c1
          ? Number((k * 0.1).toFixed(2))
          : c2
            ? Number((100 * 0.1 + (k - 100) * 0.2).toFixed(2))
            : Number((100 * 0.1 + 100 * 0.2 + (k - 200) * 0.3).toFixed(2));

        const steps: SimStep[] = [
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[148, 26]],
            vars: { κ: '?', ποσό: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Υπολογισμός κλιμακωτής (τμηματικής ανά κλίμακα) χρέωσης.',
          },
          {
            lineIndex: 5,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [
              [148, 26],
              [148, 90],
            ],
            vars: { κ: k, ποσό: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ κ: Η συνολική κατανάλωση είναι κ = ${k} μονάδες.`,
          },
          {
            lineIndex: 6,
            stateKind: c1 ? 'true' : 'false',
            activeNodeId: 'node-cond1',
            condLabel: c1 ? '1η Συνθήκη: ΑΛΗΘΗΣ' : '1η Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [148, 90],
              [148, 176],
            ],
            vars: { κ: k, ποσό: '?' },
            outputs: [],
            explanation: `1ος έλεγχος: ${k} <= 100 → ${
              c1 ? 'ΑΛΗΘΗΣ (μόνο 1η κλίμακα)' : 'ΨΕΥΔΗΣ (υπερβαίνει τις 100 μονάδες)'
            }.`,
          },
        ];

        if (c1) {
          steps.push({
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-b1',
            condLabel: '1η Συνθήκη: ΑΛΗΘΗΣ',
            path: [
              [148, 176],
              [362, 176],
            ],
            vars: { κ: k, ποσό: amount },
            outputs: [],
            explanation: `1η κλίμακα: ${k} * 0.1 = ${amount} € (δεν υπάρχουν επιπλέον μονάδες).`,
          });
          steps.push({
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Κλάδος 1',
            path: [
              [362, 176],
              [474, 176],
              [474, 414],
              [148, 414],
              [148, 452],
            ],
            vars: { κ: k, ποσό: amount },
            outputs: [String(amount)],
            explanation: `ΓΡΑΨΕ ποσό: Εμφανίζεται το συνολικό ποσό ${amount} €.`,
          });
        } else {
          steps.push({
            lineIndex: 8,
            stateKind: c2 ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: c2 ? '2η Συνθήκη: ΑΛΗΘΗΣ' : '2η Συνθήκη: ΨΕΥΔΗΣ',
            path: [
              [148, 176],
              [148, 282],
            ],
            vars: { κ: k, ποσό: '?' },
            outputs: [],
            explanation: `2ος έλεγχος: ${k} <= 200 → ${
              c2
                ? 'ΑΛΗΘΗΣ (οι πρώτες 100 προς 0.1 € + οι υπόλοιπες προς 0.2 €)'
                : 'ΨΕΥΔΗΣ (σπάει και στα 3 τμήματα)'
            }.`,
          });

          if (c2) {
            const extra2 = Number(((k - 100) * 0.2).toFixed(2));
            steps.push({
              lineIndex: 9,
              stateKind: 'true',
              activeNodeId: 'node-b2',
              condLabel: '2η Συνθήκη: ΑΛΗΘΗΣ',
              path: [
                [148, 282],
                [362, 282],
              ],
              vars: { κ: k, ποσό: amount },
              outputs: [],
              explanation: `Κλιμακωτά: 100*0.1 (=10) + (${k}-100)*0.2 (=${extra2}) = ${amount} € (σύγκρινέ το με το ${Number((k * 0.2).toFixed(2))} € της κλιμακούμενης!).`,
            });
            steps.push({
              lineIndex: 13,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: 'Κλάδος 2',
              path: [
                [362, 282],
                [474, 282],
                [474, 414],
                [148, 414],
                [148, 452],
              ],
              vars: { κ: k, ποσό: amount },
              outputs: [String(amount)],
              explanation: `ΓΡΑΨΕ ποσό: Εμφανίζεται το συνολικό ποσό ${amount} €.`,
            });
          } else {
            const extra3 = Number(((k - 200) * 0.3).toFixed(2));
            steps.push({
              lineIndex: 11,
              stateKind: 'false',
              activeNodeId: 'node-b3',
              condLabel: 'Κλάδος: ΑΛΛΙΩΣ',
              path: [
                [148, 282],
                [148, 372],
              ],
              vars: { κ: k, ποσό: amount },
              outputs: [],
              explanation: `Κλιμακωτά (ΑΛΛΙΩΣ): 100*0.1 (=10) + 100*0.2 (=20) + (${k}-200)*0.3 (=${extra3}) = ${amount} €.`,
            });
            steps.push({
              lineIndex: 13,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: 'Κλάδος: ΑΛΛΙΩΣ',
              path: [
                [148, 372],
                [148, 452],
              ],
              vars: { κ: k, ποσό: amount },
              outputs: [String(amount)],
              explanation: `ΓΡΑΨΕ ποσό: Εμφανίζεται το συνολικό ποσό ${amount} €.`,
            });
          }
        }

        steps.push({
          lineIndex: 14,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [148, 452],
            [148, 510],
          ],
          vars: { κ: k, ποσό: amount },
          outputs: [String(amount)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκλήρωση υπολογισμού.',
        });

        return steps;
      },
    },
    ...EXTRA_MULTI_IF_EXAMPLES,
  ],
  traps: [
    {
      title: 'Παγίδα 1: Κενό αντί για κάτω παύλα (_) στο ΑΛΛΙΩΣ_ΑΝ',
      description:
        'Στη ΓΛΩΣΣΑ η εντολή γράφεται υποχρεωτικά ΑΛΛΙΩΣ_ΑΝ με κάτω παύλα. Το κενό (ΑΛΛΙΩΣ ΑΝ) προκαλεί συντακτικό λάθος.',
      badCode: `ΑΝ x > 0 ΤΟΤΕ\n  ΓΡΑΨΕ 'Θετικός'\nΑΛΛΙΩΣ ΑΝ x = 0 ΤΟΤΕ\n  ΓΡΑΨΕ 'Μηδέν'\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ x > 0 ΤΟΤΕ\n  ΓΡΑΨΕ 'Θετικός'\nΑΛΛΙΩΣ_ΑΝ x = 0 ΤΟΤΕ\n  ΓΡΑΨΕ 'Μηδέν'\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 2: Παράλειψη του ΤΟΤΕ ή πολλαπλά ΤΕΛΟΣ_ΑΝ',
      description:
        'Κάθε ΑΛΛΙΩΣ_ΑΝ απαιτεί ΤΟΤΕ στο τέλος της γραμμής, ενώ ολόκληρη η πολλαπλή δομή κλείνει με ένα μόνο ΤΕΛΟΣ_ΑΝ.',
      badCode: `ΑΝ x = 1 ΤΟΤΕ\n  y ← 10\nΤΕΛΟΣ_ΑΝ\nΑΛΛΙΩΣ_ΑΝ x = 2\n  y ← 20\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ x = 1 ΤΟΤΕ\n  y ← 10\nΑΛΛΙΩΣ_ΑΝ x = 2 ΤΟΤΕ\n  y ← 20\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 3: Λανθασμένη σειρά οριακών συνθηκών',
      description:
        'Αν βάλουμε πρώτα βαθμός >= 10 και μετά βαθμός >= 18.5, τότε το 19 ικανοποιεί την 1η συνθήκη και δεν φτάνει ποτέ στο Άριστα.',
      badCode: `ΑΝ β >= 10 ΤΟΤΕ\n  ΓΡΑΨΕ 'Καλώς'\nΑΛΛΙΩΣ_ΑΝ β >= 18.5 ΤΟΤΕ\n  ΓΡΑΨΕ 'Άριστα'\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ β >= 18.5 ΤΟΤΕ\n  ΓΡΑΨΕ 'Άριστα'\nΑΛΛΙΩΣ_ΑΝ β >= 10 ΤΟΤΕ\n  ΓΡΑΨΕ 'Καλώς'\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 4: Ανεξάρτητα ΑΝ αντί για ΑΛΛΙΩΣ_ΑΝ',
      description:
        'Πολλαπλά διαδοχικά ΑΝ δεν είναι ισοδύναμα με ΑΛΛΙΩΣ_ΑΝ όταν αλλάζουν την ίδια μεταβλητή, γιατί μπορεί να εκτελεστούν πάνω από ένα.',
      badCode: `ΑΝ w <= 5 ΤΟΤΕ\n  κ ← 4\nΤΕΛΟΣ_ΑΝ\nΑΝ w <= 15 ΤΟΤΕ\n  κ ← 8\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ w <= 5 ΤΟΤΕ\n  κ ← 4\nΑΛΛΙΩΣ_ΑΝ w <= 15 ΤΟΤΕ\n  κ ← 8\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 5: Κλασική παγίδα — Μέγιστος 3 αριθμών με ΑΛΛΙΩΣ_ΑΝ',
      description:
        'Αν θέσουμε μεγ ← α και μετά γράψουμε «ΑΝ β > μεγ ΤΟΤΕ ... ΑΛΛΙΩΣ_ΑΝ γ > μεγ ΤΟΤΕ», αν β > α ΚΑΙ γ > β τότε ο έλεγχος του γ παρακάμπτεται! Χρειάζονται ανεξάρτητα απλά ΑΝ.',
      badCode: `μεγ ← α\nΑΝ β > μεγ ΤΟΤΕ\n  μεγ ← β\nΑΛΛΙΩΣ_ΑΝ γ > μεγ ΤΟΤΕ\n  μεγ ← γ\nΤΕΛΟΣ_ΑΝ  ! λάθος για 1,5,9`,
      goodCode: `μεγ ← α\nΑΝ β > μεγ ΤΟΤΕ\n  μεγ ← β\nΤΕΛΟΣ_ΑΝ\nΑΝ γ > μεγ ΤΟΤΕ\n  μεγ ← γ\nΤΕΛΟΣ_ΑΝ`,
    },
  ],
};

const SELECT_CASE_UNIT: UnitContent = {
  id: 'select-case',
  shortTitle: 'Δομή ΕΠΙΛΕΞΕ',
  title: 'Η Δομή Επιλογής ΕΠΙΛΕΞΕ στη ΓΛΩΣΣΑ',
  subtitle:
    'Σύνταξη ΕΠΙΛΕΞΕ <έκφραση> ... ΠΕΡΙΠΤΩΣΗ ... ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ ... ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ και επιτρεπτές λίστες τιμών.',
  syntaxTitle: '1. Γενική Σύνταξη & Μηχανισμός Επιλογής',
  syntaxCode: `ΕΠΙΛΕΞΕ <έκφραση>
   ΠΕΡΙΠΤΩΣΗ <λίστα_τιμών_1>
      εντολές_1
   ΠΕΡΙΠΤΩΣΗ <λίστα_τιμών_2>
      εντολές_2
   ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ
      εντολές_αλλιώς
ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ`,
  syntaxDescription:
    'Η δομή ΕΠΙΛΕΞΕ υπολογίζει μία φορά την <έκφραση> και συγκρίνει την τιμή της διαδοχικά με κάθε ΠΕΡΙΠΤΩΣΗ. Μόλις βρεθεί ταίριασμα, εκτελούνται μόνο οι εντολές αυτής της περίπτωσης και η ροή μεταβαίνει αμέσως μετά το ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ. Το διάγραμμα ροής της ΕΠΙΛΕΞΕ σχεδιάζεται ισοδύναμα ως δομή ΑΝ ... ΑΛΛΙΩΣ_ΑΝ. Σημείωση Πανελλαδικών: η εντολή ΕΠΙΛΕΞΕ είναι εκτός εξεταστέας ύλης από το 2015 και κάθε άσκηση με πολλαπλές περιπτώσεις επιλύεται ισοδύναμα με ΑΝ ... ΑΛΛΙΩΣ_ΑΝ.',
  secondaryTheory: {
    title: '2. Επιτρεπτές Μορφές Λίστας Τιμών & Ισοδυναμία με ΑΛΛΙΩΣ_ΑΝ',
    headers: ['Μορφή Λίστας', 'Παράδειγμα Σύνταξης', 'Ερμηνεία & Ισοδύναμο με ΑΝ'],
    rows: [
      {
        cells: [
          'Διακριτές τιμές (με κόμμα)',
          'ΠΕΡΙΠΤΩΣΗ 1, 3, 5',
          'Ισοδύναμο με (x = 1) Ή (x = 3) Ή (x = 5) (αριθμοί ή χαρακτήρες).',
        ],
        monoColumns: [1, 2],
      },
      {
        cells: [
          'Εύρος τιμών (..)',
          'ΠΕΡΙΠΤΩΣΗ 10..20  ή  \'Α\'..\'Ω\'',
          'Κλειστό διάστημα (x >= κάτω) ΚΑΙ (x <= άνω): ισχύει για ακέραιους, πραγματικούς και χαρακτήρες (κάτω <= άνω).',
        ],
        monoColumns: [1, 2],
      },
      {
        cells: [
          'Συγκριτικός τελεστής',
          'ΠΕΡΙΠΤΩΣΗ >= 18.5',
          'Επιτρέπονται <, <=, >, >= χωρίς επανάληψη μεταβλητής (κατάλληλο και για πραγματικούς).',
        ],
        monoColumns: [1],
      },
      {
        cells: [
          'Τελική εναλλακτική',
          'ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ',
          'Προαιρετική: γράφεται πάντα με ΠΕΡΙΠΤΩΣΗ μπροστά.',
        ],
        monoColumns: [1],
      },
      {
        cells: [
          'Διάγραμμα Ροής & Ύλη Πανελλαδικών',
          'Ισοδύναμο Δ.Ρ. με ΑΛΛΙΩΣ_ΑΝ',
          'Το διάγραμμα ροής σχεδιάζεται με διαδοχικούς ρόμβους (όπως το ΑΛΛΙΩΣ_ΑΝ). Από το 2015 η ΕΠΙΛΕΞΕ είναι εκτός ύλης.',
        ],
      },
    ],
  },
  examples: [
    {
      id: 'day-of-week',
      title: 'Ημέρα Εβδομάδας',
      summary: 'Αντιστοίχιση αριθμού ημέρας (1–7) με διακριτές τιμές και λίστες με κόμμα.',
      inputsSpec: [{ name: 'ημ', min: 1, max: 9, step: 1 }],
      presets: [
        { label: 'ημ = 1', values: { ημ: 1 } },
        { label: 'ημ = 4', values: { ημ: 4 } },
        { label: 'ημ = 6', values: { ημ: 6 } },
        { label: 'ημ = 9', values: { ημ: 9 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Ημέρα_Εβδομάδας',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: ημ',
        '  ΧΑΡΑΚΤΗΡΕΣ: κατ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ ημ',
        '  ΕΠΙΛΕΞΕ ημ',
        '    ΠΕΡΙΠΤΩΣΗ 1',
        "      κατ ← 'Δευτέρα'",
        '    ΠΕΡΙΠΤΩΣΗ 2, 3, 4, 5',
        "      κατ ← 'Εργάσιμη'",
        '    ΠΕΡΙΠΤΩΣΗ 6, 7',
        "      κατ ← 'Σαββατοκύριακο'",
        '    ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ',
        "      κατ ← 'Μη έγκυρη'",
        '  ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ',
        '  ΓΡΑΨΕ κατ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'select-case',
        input: 'ΔΙΑΒΑΣΕ ημ',
        cond1: 'ημ = 1',
        cond2: 'ημ >= 2 ΚΑΙ\nημ <= 5',
        cond3: 'ημ = 6 Η\nημ = 7',
        c1Label: '1',
        c1Box: "κατ ← 'Δευτέρα'",
        c2Label: '2, 3, 4, 5',
        c2Box: "κατ ← 'Εργάσιμη'",
        c3Label: '6, 7',
        c3Box: "κατ ← 'Σαββατοκύριακο'",
        c4Label: 'ΑΛΛΙΩΣ',
        c4Box: "κατ ← 'Μη έγκυρη'",
        out: 'ΓΡΑΨΕ κατ',
      },
      buildSteps(values) {
        const d = Math.trunc(values.ημ ?? 4);
        const c1 = d === 1;
        const c2 = !c1 && d >= 2 && d <= 5;
        const c3 = !c1 && !c2 && (d === 6 || d === 7);
        const label = c1 ? 'Δευτέρα' : c2 ? 'Εργάσιμη' : c3 ? 'Σαββατοκύριακο' : 'Μη έγκυρη';

        const steps: SimStep[] = [
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[148, 26]],
            vars: { ημ: '?', κατ: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Έναρξη ελέγχου ημέρας εβδομάδας με τη δομή ΕΠΙΛΕΞΕ.',
          },
          {
            lineIndex: 5,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [
              [148, 26],
              [148, 90],
            ],
            vars: { ημ: d, κατ: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ ημ: Εισάγεται η τιμή ημ = ${d}.`,
          },
          {
            lineIndex: 7,
            stateKind: c1 ? 'true' : 'false',
            activeNodeId: 'node-cond1',
            condLabel: c1 ? '1η Περίπτωση: ΑΛΗΘΗΣ' : '1η Περίπτωση: ΨΕΥΔΗΣ',
            path: [
              [148, 90],
              [148, 176],
            ],
            vars: { ημ: d, κατ: '?' },
            outputs: [],
            explanation: `1ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 1): ημ = 1 (${d} = 1) → ${
              c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στην επόμενη περίπτωση)'
            }.`,
          },
        ];

        if (c1) {
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-c1',
            condLabel: 'ΠΕΡΙΠΤΩΣΗ 1',
            path: [
              [148, 176],
              [362, 176],
            ],
            vars: { ημ: d, κατ: label },
            outputs: [],
            explanation: `ΠΕΡΙΠΤΩΣΗ 1: Εκτελείται κατ ← '${label}' και οι επόμενες περιπτώσεις παρακάμπτονται.`,
          });
          steps.push({
            lineIndex: 16,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Έξοδος',
            path: [
              [362, 176],
              [474, 176],
              [474, 520],
              [148, 520],
              [148, 558],
            ],
            vars: { ημ: d, κατ: label },
            outputs: [label],
            explanation: `ΓΡΑΨΕ κατ: Μετά το ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ εμφανίζεται '${label}'.`,
          });
        } else {
          steps.push({
            lineIndex: 9,
            stateKind: c2 ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: c2 ? '2η Περίπτωση: ΑΛΗΘΗΣ' : '2η Περίπτωση: ΨΕΥΔΗΣ',
            path: [
              [148, 176],
              [148, 282],
            ],
            vars: { ημ: d, κατ: '?' },
            outputs: [],
            explanation: `2ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 2, 3, 4, 5): ημ = ${d} → ${
              c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στην επόμενη περίπτωση)'
            }.`,
          });

          if (c2) {
            steps.push({
              lineIndex: 10,
              stateKind: 'true',
              activeNodeId: 'node-c2',
              condLabel: 'ΠΕΡΙΠΤΩΣΗ 2, 3, 4, 5',
              path: [
                [148, 282],
                [362, 282],
              ],
              vars: { ημ: d, κατ: label },
              outputs: [],
              explanation: `ΠΕΡΙΠΤΩΣΗ 2, 3, 4, 5: Εκτελείται κατ ← '${label}'.`,
            });
            steps.push({
              lineIndex: 16,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: 'Έξοδος',
              path: [
                [362, 282],
                [474, 282],
                [474, 520],
                [148, 520],
                [148, 558],
              ],
              vars: { ημ: d, κατ: label },
              outputs: [label],
              explanation: `ΓΡΑΨΕ κατ: Μετά το ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ εμφανίζεται '${label}'.`,
            });
          } else {
            steps.push({
              lineIndex: 11,
              stateKind: c3 ? 'true' : 'false',
              activeNodeId: 'node-cond3',
              condLabel: c3 ? '3η Περίπτωση: ΑΛΗΘΗΣ' : '3η Περίπτωση: ΨΕΥΔΗΣ',
              path: [
                [148, 282],
                [148, 388],
              ],
              vars: { ημ: d, κατ: '?' },
              outputs: [],
              explanation: `3ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 6, 7): ημ = ${d} → ${
                c3 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στο ΑΛΛΙΩΣ)'
              }.`,
            });

            if (c3) {
              steps.push({
                lineIndex: 12,
                stateKind: 'true',
                activeNodeId: 'node-c3',
                condLabel: 'ΠΕΡΙΠΤΩΣΗ 6, 7',
                path: [
                  [148, 388],
                  [362, 388],
                ],
                vars: { ημ: d, κατ: label },
                outputs: [],
                explanation: `ΠΕΡΙΠΤΩΣΗ 6, 7: Εκτελείται κατ ← '${label}'.`,
              });
              steps.push({
                lineIndex: 16,
                stateKind: 'neutral',
                activeNodeId: 'node-out',
                condLabel: 'Έξοδος',
                path: [
                  [362, 388],
                  [474, 388],
                  [474, 520],
                  [148, 520],
                  [148, 558],
                ],
                vars: { ημ: d, κατ: label },
                outputs: [label],
                explanation: `ΓΡΑΨΕ κατ: Μετά το ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ εμφανίζεται '${label}'.`,
              });
            } else {
              steps.push({
                lineIndex: 14,
                stateKind: 'false',
                activeNodeId: 'node-c4',
                condLabel: 'ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ',
                path: [
                  [148, 388],
                  [148, 478],
                ],
                vars: { ημ: d, κατ: label },
                outputs: [],
                explanation: `ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ: Εφόσον καμία περίπτωση δεν ίσχυσε, κατ ← '${label}'.`,
              });
              steps.push({
                lineIndex: 16,
                stateKind: 'neutral',
                activeNodeId: 'node-out',
                condLabel: 'Έξοδος',
                path: [
                  [148, 478],
                  [148, 558],
                ],
                vars: { ημ: d, κατ: label },
                outputs: [label],
                explanation: `ΓΡΑΨΕ κατ: Μετά το ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ εμφανίζεται '${label}'.`,
              });
            }
          }
        }

        steps.push({
          lineIndex: 17,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [148, 558],
            [148, 616],
          ],
          vars: { ημ: d, κατ: label },
          outputs: [label],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    {
      id: 'month-season',
      title: 'Εποχή Έτους (Εύρος ..)',
      summary: 'Εύρεση εποχής από τον αριθμό μήνα (1–12) με χρήση κλειστού διαστήματος τιμών (..).',
      inputsSpec: [{ name: 'μ', min: 1, max: 12, step: 1 }],
      presets: [
        { label: 'μ = 4', values: { μ: 4 } },
        { label: 'μ = 7', values: { μ: 7 } },
        { label: 'μ = 10', values: { μ: 10 } },
        { label: 'μ = 12', values: { μ: 12 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Εποχή_Έτους',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: μ',
        '  ΧΑΡΑΚΤΗΡΕΣ: επ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ μ',
        '  ΕΠΙΛΕΞΕ μ',
        '    ΠΕΡΙΠΤΩΣΗ 3..5',
        "      επ ← 'Άνοιξη'",
        '    ΠΕΡΙΠΤΩΣΗ 6..8',
        "      επ ← 'Καλοκαίρι'",
        '    ΠΕΡΙΠΤΩΣΗ 9..11',
        "      επ ← 'Φθινόπωρο'",
        '    ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ',
        "      επ ← 'Χειμώνας'",
        '  ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ',
        '  ΓΡΑΨΕ επ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'select-case',
        input: 'ΔΙΑΒΑΣΕ μ',
        cond1: 'μ >= 3 ΚΑΙ\nμ <= 5',
        cond2: 'μ >= 6 ΚΑΙ\nμ <= 8',
        cond3: 'μ >= 9 ΚΑΙ\nμ <= 11',
        c1Label: '3..5',
        c1Box: "επ ← 'Άνοιξη'",
        c2Label: '6..8',
        c2Box: "επ ← 'Καλοκαίρι'",
        c3Label: '9..11',
        c3Box: "επ ← 'Φθινόπωρο'",
        c4Label: 'ΑΛΛΙΩΣ',
        c4Box: "επ ← 'Χειμώνας'",
        out: 'ΓΡΑΨΕ επ',
      },
      buildSteps(values) {
        const m = Math.max(1, Math.min(12, Math.trunc(values.μ ?? 4)));
        const c1 = m >= 3 && m <= 5;
        const c2 = !c1 && m >= 6 && m <= 8;
        const c3 = !c1 && !c2 && m >= 9 && m <= 11;
        const season = c1 ? 'Άνοιξη' : c2 ? 'Καλοκαίρι' : c3 ? 'Φθινόπωρο' : 'Χειμώνας';

        const steps: SimStep[] = [
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[148, 26]],
            vars: { μ: '?', επ: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Προσδιορισμός εποχής με εύρη τιμών (..).',
          },
          {
            lineIndex: 5,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [
              [148, 26],
              [148, 90],
            ],
            vars: { μ: m, επ: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ μ: Εισάγεται ο μήνας μ = ${m}.`,
          },
          {
            lineIndex: 7,
            stateKind: c1 ? 'true' : 'false',
            activeNodeId: 'node-cond1',
            condLabel: c1 ? '1η Περίπτωση: ΑΛΗΘΗΣ' : '1η Περίπτωση: ΨΕΥΔΗΣ',
            path: [
              [148, 90],
              [148, 176],
            ],
            vars: { μ: m, επ: '?' },
            outputs: [],
            explanation: `1ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 3..5): ${m} στο [3, 5] → ${
              c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στην επόμενη περίπτωση)'
            }.`,
          },
        ];

        if (c1) {
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-c1',
            condLabel: 'ΠΕΡΙΠΤΩΣΗ 3..5',
            path: [
              [148, 176],
              [362, 176],
            ],
            vars: { μ: m, επ: season },
            outputs: [],
            explanation: `ΠΕΡΙΠΤΩΣΗ 3..5: Εκχωρείται επ ← '${season}'.`,
          });
          steps.push({
            lineIndex: 16,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Έξοδος',
            path: [
              [362, 176],
              [474, 176],
              [474, 520],
              [148, 520],
              [148, 558],
            ],
            vars: { μ: m, επ: season },
            outputs: [season],
            explanation: `ΓΡΑΨΕ επ: Εμφανίζεται '${season}'.`,
          });
        } else {
          steps.push({
            lineIndex: 9,
            stateKind: c2 ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: c2 ? '2η Περίπτωση: ΑΛΗΘΗΣ' : '2η Περίπτωση: ΨΕΥΔΗΣ',
            path: [
              [148, 176],
              [148, 282],
            ],
            vars: { μ: m, επ: '?' },
            outputs: [],
            explanation: `2ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 6..8): ${m} στο [6, 8] → ${
              c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στην επόμενη περίπτωση)'
            }.`,
          });

          if (c2) {
            steps.push({
              lineIndex: 10,
              stateKind: 'true',
              activeNodeId: 'node-c2',
              condLabel: 'ΠΕΡΙΠΤΩΣΗ 6..8',
              path: [
                [148, 282],
                [362, 282],
              ],
              vars: { μ: m, επ: season },
              outputs: [],
              explanation: `ΠΕΡΙΠΤΩΣΗ 6..8: Εκχωρείται επ ← '${season}'.`,
            });
            steps.push({
              lineIndex: 16,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: 'Έξοδος',
              path: [
                [362, 282],
                [474, 282],
                [474, 520],
                [148, 520],
                [148, 558],
              ],
              vars: { μ: m, επ: season },
              outputs: [season],
              explanation: `ΓΡΑΨΕ επ: Εμφανίζεται '${season}'.`,
            });
          } else {
            steps.push({
              lineIndex: 11,
              stateKind: c3 ? 'true' : 'false',
              activeNodeId: 'node-cond3',
              condLabel: c3 ? '3η Περίπτωση: ΑΛΗΘΗΣ' : '3η Περίπτωση: ΨΕΥΔΗΣ',
              path: [
                [148, 282],
                [148, 388],
              ],
              vars: { μ: m, επ: '?' },
              outputs: [],
              explanation: `3ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 9..11): ${m} στο [9, 11] → ${
                c3 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στο ΑΛΛΙΩΣ)'
              }.`,
            });

            if (c3) {
              steps.push({
                lineIndex: 12,
                stateKind: 'true',
                activeNodeId: 'node-c3',
                condLabel: 'ΠΕΡΙΠΤΩΣΗ 9..11',
                path: [
                  [148, 388],
                  [362, 388],
                ],
                vars: { μ: m, επ: season },
                outputs: [],
                explanation: `ΠΕΡΙΠΤΩΣΗ 9..11: Εκχωρείται επ ← '${season}'.`,
              });
              steps.push({
                lineIndex: 16,
                stateKind: 'neutral',
                activeNodeId: 'node-out',
                condLabel: 'Έξοδος',
                path: [
                  [362, 388],
                  [474, 388],
                  [474, 520],
                  [148, 520],
                  [148, 558],
                ],
                vars: { μ: m, επ: season },
                outputs: [season],
                explanation: `ΓΡΑΨΕ επ: Εμφανίζεται '${season}'.`,
              });
            } else {
              steps.push({
                lineIndex: 14,
                stateKind: 'false',
                activeNodeId: 'node-c4',
                condLabel: 'ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ',
                path: [
                  [148, 388],
                  [148, 478],
                ],
                vars: { μ: m, επ: season },
                outputs: [],
                explanation: `ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ (12, 1, 2): Εκχωρείται επ ← '${season}'.`,
              });
              steps.push({
                lineIndex: 16,
                stateKind: 'neutral',
                activeNodeId: 'node-out',
                condLabel: 'Έξοδος',
                path: [
                  [148, 478],
                  [148, 558],
                ],
                vars: { μ: m, επ: season },
                outputs: [season],
                explanation: `ΓΡΑΨΕ επ: Εμφανίζεται '${season}'.`,
              });
            }
          }
        }

        steps.push({
          lineIndex: 17,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [148, 558],
            [148, 616],
          ],
          vars: { μ: m, επ: season },
          outputs: [season],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    {
      id: 'grade-select',
      title: 'Βαθμολογία (Συγκριτικοί)',
      summary: 'Αξιολόγηση βαθμού 0–20 με συγκριτικούς τελεστές (>=) μέσα στο ΠΕΡΙΠΤΩΣΗ.',
      inputsSpec: [{ name: 'β', min: 0, max: 20, step: 0.5 }],
      presets: [
        { label: 'β = 19', values: { β: 19 } },
        { label: 'β = 16.5', values: { β: 16.5 } },
        { label: 'β = 12', values: { β: 12 } },
        { label: 'β = 7', values: { β: 7 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Βαθμολογία_ΕΠΙΛΕΞΕ',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΠΡΑΓΜΑΤΙΚΕΣ: β',
        '  ΧΑΡΑΚΤΗΡΕΣ: κατ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ β',
        '  ΕΠΙΛΕΞΕ β',
        '    ΠΕΡΙΠΤΩΣΗ >= 18.5',
        "      κατ ← 'Άριστα'",
        '    ΠΕΡΙΠΤΩΣΗ >= 15',
        "      κατ ← 'Πολύ Καλά'",
        '    ΠΕΡΙΠΤΩΣΗ >= 10',
        "      κατ ← 'Καλά'",
        '    ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ',
        "      κατ ← 'Αποτυχία'",
        '  ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ',
        '  ΓΡΑΨΕ κατ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'select-case',
        input: 'ΔΙΑΒΑΣΕ β',
        cond1: 'β >= 18.5',
        cond2: 'β >= 15',
        cond3: 'β >= 10',
        c1Label: '>= 18.5',
        c1Box: "κατ ← 'Άριστα'",
        c2Label: '>= 15',
        c2Box: "κατ ← 'Πολύ Καλά'",
        c3Label: '>= 10',
        c3Box: "κατ ← 'Καλά'",
        c4Label: 'ΑΛΛΙΩΣ',
        c4Box: "κατ ← 'Αποτυχία'",
        out: 'ΓΡΑΨΕ κατ',
      },
      buildSteps(values) {
        const g = Math.max(0, Math.min(20, values.β ?? 19));
        const c1 = g >= 18.5;
        const c2 = !c1 && g >= 15;
        const c3 = !c1 && !c2 && g >= 10;
        const label = c1 ? 'Άριστα' : c2 ? 'Πολύ Καλά' : c3 ? 'Καλά' : 'Αποτυχία';

        const steps: SimStep[] = [
          {
            lineIndex: 4,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[148, 26]],
            vars: { β: '?', κατ: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Αξιολόγηση βαθμού με συγκριτικούς τελεστές στην ΕΠΙΛΕΞΕ.',
          },
          {
            lineIndex: 5,
            stateKind: 'neutral',
            activeNodeId: 'node-input',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [
              [148, 26],
              [148, 90],
            ],
            vars: { β: g, κατ: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ β: Εισάγεται ο βαθμός β = ${g}.`,
          },
          {
            lineIndex: 7,
            stateKind: c1 ? 'true' : 'false',
            activeNodeId: 'node-cond1',
            condLabel: c1 ? '1η Περίπτωση: ΑΛΗΘΗΣ' : '1η Περίπτωση: ΨΕΥΔΗΣ',
            path: [
              [148, 90],
              [148, 176],
            ],
            vars: { β: g, κατ: '?' },
            outputs: [],
            explanation: `1ος έλεγχος (ΠΕΡΙΠΤΩΣΗ >= 18.5): ${g} >= 18.5 → ${
              c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στην επόμενη περίπτωση)'
            }.`,
          },
        ];

        if (c1) {
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-c1',
            condLabel: 'ΠΕΡΙΠΤΩΣΗ >= 18.5',
            path: [
              [148, 176],
              [362, 176],
            ],
            vars: { β: g, κατ: label },
            outputs: [],
            explanation: `ΠΕΡΙΠΤΩΣΗ >= 18.5: Εκχωρείται κατ ← '${label}'. Οι επόμενες περιπτώσεις δεν εξετάζονται.`,
          });
          steps.push({
            lineIndex: 16,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: 'Έξοδος',
            path: [
              [362, 176],
              [474, 176],
              [474, 520],
              [148, 520],
              [148, 558],
            ],
            vars: { β: g, κατ: label },
            outputs: [label],
            explanation: `ΓΡΑΨΕ κατ: Εμφανίζεται '${label}'.`,
          });
        } else {
          steps.push({
            lineIndex: 9,
            stateKind: c2 ? 'true' : 'false',
            activeNodeId: 'node-cond2',
            condLabel: c2 ? '2η Περίπτωση: ΑΛΗΘΗΣ' : '2η Περίπτωση: ΨΕΥΔΗΣ',
            path: [
              [148, 176],
              [148, 282],
            ],
            vars: { β: g, κατ: '?' },
            outputs: [],
            explanation: `2ος έλεγχος (ΠΕΡΙΠΤΩΣΗ >= 15): ${g} >= 15 → ${
              c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στην επόμενη περίπτωση)'
            }.`,
          });

          if (c2) {
            steps.push({
              lineIndex: 10,
              stateKind: 'true',
              activeNodeId: 'node-c2',
              condLabel: 'ΠΕΡΙΠΤΩΣΗ >= 15',
              path: [
                [148, 282],
                [362, 282],
              ],
              vars: { β: g, κατ: label },
              outputs: [],
              explanation: `ΠΕΡΙΠΤΩΣΗ >= 15: Εκχωρείται κατ ← '${label}'.`,
            });
            steps.push({
              lineIndex: 16,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: 'Έξοδος',
              path: [
                [362, 282],
                [474, 282],
                [474, 520],
                [148, 520],
                [148, 558],
              ],
              vars: { β: g, κατ: label },
              outputs: [label],
              explanation: `ΓΡΑΨΕ κατ: Εμφανίζεται '${label}'.`,
            });
          } else {
            steps.push({
              lineIndex: 11,
              stateKind: c3 ? 'true' : 'false',
              activeNodeId: 'node-cond3',
              condLabel: c3 ? '3η Περίπτωση: ΑΛΗΘΗΣ' : '3η Περίπτωση: ΨΕΥΔΗΣ',
              path: [
                [148, 282],
                [148, 388],
              ],
              vars: { β: g, κατ: '?' },
              outputs: [],
              explanation: `3ος έλεγχος (ΠΕΡΙΠΤΩΣΗ >= 10): ${g} >= 10 → ${
                c3 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στο ΑΛΛΙΩΣ)'
              }.`,
            });

            if (c3) {
              steps.push({
                lineIndex: 12,
                stateKind: 'true',
                activeNodeId: 'node-c3',
                condLabel: 'ΠΕΡΙΠΤΩΣΗ >= 10',
                path: [
                  [148, 388],
                  [362, 388],
                ],
                vars: { β: g, κατ: label },
                outputs: [],
                explanation: `ΠΕΡΙΠΤΩΣΗ >= 10: Εκχωρείται κατ ← '${label}'.`,
              });
              steps.push({
                lineIndex: 16,
                stateKind: 'neutral',
                activeNodeId: 'node-out',
                condLabel: 'Έξοδος',
                path: [
                  [362, 388],
                  [474, 388],
                  [474, 520],
                  [148, 520],
                  [148, 558],
                ],
                vars: { β: g, κατ: label },
                outputs: [label],
                explanation: `ΓΡΑΨΕ κατ: Εμφανίζεται '${label}'.`,
              });
            } else {
              steps.push({
                lineIndex: 14,
                stateKind: 'false',
                activeNodeId: 'node-c4',
                condLabel: 'ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ',
                path: [
                  [148, 388],
                  [148, 478],
                ],
                vars: { β: g, κατ: label },
                outputs: [],
                explanation: `ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ: Εκχωρείται κατ ← '${label}'.`,
              });
              steps.push({
                lineIndex: 16,
                stateKind: 'neutral',
                activeNodeId: 'node-out',
                condLabel: 'Έξοδος',
                path: [
                  [148, 478],
                  [148, 558],
                ],
                vars: { β: g, κατ: label },
                outputs: [label],
                explanation: `ΓΡΑΨΕ κατ: Εμφανίζεται '${label}'.`,
              });
            }
          }
        }

        steps.push({
          lineIndex: 17,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [148, 558],
            [148, 616],
          ],
          vars: { β: g, κατ: label },
          outputs: [label],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    ...EXTRA_SELECT_CASE_EXAMPLES,
  ],
  traps: [
    {
      title: 'Παγίδα 1: Όνομα μεταβλητής ή ΚΑΙ μέσα στο ΠΕΡΙΠΤΩΣΗ',
      description:
        'Στο ΠΕΡΙΠΤΩΣΗ δεν επαναλαμβάνουμε τη μεταβλητή (π.χ. x > 5) και δεν επιτρέπονται λογικοί τελεστές (ΚΑΙ / Ή). Για διαστήματα χρησιμοποιούμε το .. (π.χ. 10..20).',
      badCode: `ΕΠΙΛΕΞΕ x\n  ΠΕΡΙΠΤΩΣΗ x >= 10 ΚΑΙ x <= 20\n    ΓΡΑΨΕ 'Εντός'\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ`,
      goodCode: `ΕΠΙΛΕΞΕ x\n  ΠΕΡΙΠΤΩΣΗ 10..20\n    ΓΡΑΨΕ 'Εντός'\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ`,
    },
    {
      title: 'Παγίδα 2: Σκέτο ΑΛΛΙΩΣ αντί για ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ',
      description:
        'Στη δομή ΕΠΙΛΕΞΕ ο εναλλακτικός κλάδος γράφεται υποχρεωτικά ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ (ποτέ σκέτο ΑΛΛΙΩΣ όπως στο ΑΝ).',
      badCode: `ΕΠΙΛΕΞΕ ημ\n  ΠΕΡΙΠΤΩΣΗ 1\n    ΓΡΑΨΕ 'Δευτέρα'\n  ΑΛΛΙΩΣ\n    ΓΡΑΨΕ 'Άλλη'\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ`,
      goodCode: `ΕΠΙΛΕΞΕ ημ\n  ΠΕΡΙΠΤΩΣΗ 1\n    ΓΡΑΨΕ 'Δευτέρα'\n  ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ\n    ΓΡΑΨΕ 'Άλλη'\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ`,
    },
    {
      title: 'Παγίδα 3: Λάθος λέξη κλεισίματος (ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ)',
      description:
        'Η δομή ΕΠΙΛΕΞΕ κλείνει πάντα με ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ και ποτέ με ΤΕΛΟΣ_ΕΠΙΛΕΞΕ ή ΤΕΛΟΣ_ΑΝ, ενώ δεν χρησιμοποιεί ΤΟΤΕ.',
      badCode: `ΕΠΙΛΕΞΕ α\n  ΠΕΡΙΠΤΩΣΗ 1 ΤΟΤΕ\n    β ← 10\nΤΕΛΟΣ_ΕΠΙΛΕΞΕ`,
      goodCode: `ΕΠΙΛΕΞΕ α\n  ΠΕΡΙΠΤΩΣΗ 1\n    β ← 10\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ`,
    },
    {
      title: 'Παγίδα 4: Λανθασμένη σειρά σε συγκριτικές περιπτώσεις',
      description:
        'Όπως και στο ΑΛΛΙΩΣ_ΑΝ, οι περιπτώσεις ελέγχονται από πάνω προς τα κάτω. Αν μπει ΠΕΡΙΠΤΩΣΗ >= 10 πριν από το >= 18.5, το 19 θα μπει στην πρώτη.',
      badCode: `ΕΠΙΛΕΞΕ β\n  ΠΕΡΙΠΤΩΣΗ >= 10\n    ΓΡΑΨΕ 'Καλά'\n  ΠΕΡΙΠΤΩΣΗ >= 18.5\n    ΓΡΑΨΕ 'Άριστα'\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ`,
      goodCode: `ΕΠΙΛΕΞΕ β\n  ΠΕΡΙΠΤΩΣΗ >= 18.5\n    ΓΡΑΨΕ 'Άριστα'\n  ΠΕΡΙΠΤΩΣΗ >= 10\n    ΓΡΑΨΕ 'Καλά'\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ`,
    },
    {
      title: 'Παγίδα 5: Ασυμβατότητα τύπου & ανεστραμμένο εύρος (..)',
      description:
        'Οι τιμές κάθε ΠΕΡΙΠΤΩΣΗ πρέπει να έχουν τον ίδιο τύπο με την έκφραση της ΕΠΙΛΕΞΕ (π.χ. όχι αριθμός σε μεταβλητή ΧΑΡΑΚΤΗΡΕΣ). Επίσης σε εύρος α..β (ισχύει για αριθμούς και χαρακτήρες), το κάτω άκρο πρέπει να είναι <= από το άνω.',
      badCode: `ΕΠΙΛΕΞΕ γράμμα  ! ΧΑΡΑΚΤΗΡΕΣ\n  ΠΕΡΙΠΤΩΣΗ 1..3       ! Λάθος: ασυμβατότητα τύπου\n  ΠΕΡΙΠΤΩΣΗ 'Ω'..'Α'   ! Λάθος: ανεστραμμένο εύρος\n    ΓΡΑΨΕ 'Έγκυρο'\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ`,
      goodCode: `ΕΠΙΛΕΞΕ γράμμα  ! ΧΑΡΑΚΤΗΡΕΣ\n  ΠΕΡΙΠΤΩΣΗ 'Α'..'Γ'\n    ΓΡΑΨΕ 'Έγκυρο'\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ`,
    },
    {
      title: 'Παγίδα 6: Επικαλυπτόμενα διαστήματα περιπτώσεων (εκτελείται μόνο το 1ο)',
      description:
        'Όταν δύο περιπτώσεις επικαλύπτονται (π.χ. 1..10 και 5..15), για μια κοινή τιμή όπως χ = 7 εκτελείται ΜΟΝΟ η πρώτη περίπτωση που ταιριάζει και οι επόμενες παρακάμπτονται εντελώς. Γι’ αυτό τα διαστήματα πρέπει να είναι ξένα μεταξύ τους (ή να μπαίνει πρώτο το στενότερο).',
      badCode: `ΕΠΙΛΕΞΕ χ\n  ΠΕΡΙΠΤΩΣΗ 1..10\n    ΓΡΑΨΕ 'Χαμηλό'\n  ΠΕΡΙΠΤΩΣΗ 5..15      ! Για χ = 7 ΔΕΝ εκτελείται ποτέ!\n    ΓΡΑΨΕ 'Μεσαίο'\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ`,
      goodCode: `ΕΠΙΛΕΞΕ χ\n  ΠΕΡΙΠΤΩΣΗ 1..4\n    ΓΡΑΨΕ 'Χαμηλό'\n  ΠΕΡΙΠΤΩΣΗ 5..15\n    ΓΡΑΨΕ 'Μεσαίο'\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ`,
    },
  ],
};

const WHILE_LOOP_UNIT: UnitContent = {
  id: 'while-loop',
  shortTitle: 'Δομή ΟΣΟ',
  title: 'Η Δομή Επανάληψης ΟΣΟ στη ΓΛΩΣΣΑ',
  subtitle:
    'Σύνταξη ΟΣΟ ... ΕΠΑΝΑΛΑΒΕ ... ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ, βρόχος προελέγχου (0, 1 ή περισσότερες επαναλήψεις) και έλεγχος τερματισμού.',
  syntaxTitle: '1. Γενική Σύνταξη & Λειτουργία Προελέγχου',
  syntaxCode: `ΟΣΟ <συνθήκη> ΕΠΑΝΑΛΑΒΕ
   εντολή_1
   εντολή_2
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Η δομή ΟΣΟ είναι βρόχος προελέγχου: η <συνθήκη> εξετάζεται πριν από κάθε επανάληψη. Όσο αποτιμάται σε ΑΛΗΘΗΣ, εκτελούνται οι εντολές του σώματος και η ροή επιστρέφει στον έλεγχο της συνθήκης. Αν είναι ΨΕΥΔΗΣ από την αρχή, οι εντολές εκτελούνται 0 φορές.',
  secondaryTheory: {
    title: '2. Βασικά Χαρακτηριστικά & Πρότυπο Τιμής-Φρουρού της ΟΣΟ',
    headers: ['Χαρακτηριστικό', 'Τιμή / Κανόνας', 'Επεξήγηση & Παράδειγμα'],
    rows: [
      {
        cells: [
          'Τύπος ελέγχου',
          'Προέλεγχος (στην αρχή)',
          'Η συνθήκη ελέγχεται πριν εκτελεστεί το σώμα του βρόχου.',
        ],
      },
      {
        cells: [
          'Ελάχιστο πλήθος επαναλήψεων',
          '0 επαναλήψεις',
          'Αν η συνθήκη είναι εξαρχής ΨΕΥΔΗΣ, ο βρόχος παρακάμπτεται εντελώς.',
        ],
      },
      {
        cells: [
          'Ανάγνωση με τιμή-φρουρό (π.χ. 0)',
          '1η ΔΙΑΒΑΣΕ έξω + 2η ΔΙΑΒΑΣΕ στο τέλος',
          'Διαβάζουμε την 1η τιμή πριν το ΟΣΟ και την επόμενη στο τέλος του σώματος ώστε να μην αθροιστεί ο φρουρός.',
        ],
      },
      {
        cells: [
          'Γενική μετατροπή ΟΣΟ → ΜΕΧΡΙΣ_ΟΤΟΥ',
          'ΑΝ <συνθήκη> ΤΟΤΕ ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ ... ΜΕΧΡΙΣ_ΟΤΟΥ ΟΧΙ(<συνθήκη>) ΤΕΛΟΣ_ΑΝ',
          'Επειδή η ΟΣΟ μπορεί να εκτελεστεί 0 φορές, για 100% ισοδύναμη μετατροπή σε ΜΕΧΡΙΣ_ΟΤΟΥ την προστατεύουμε πάντα με εξωτερική ΑΝ <συνθήκη> ΤΟΤΕ και αντιστρέφουμε τη συνθήκη (το ΚΑΙ γίνεται Ή, το Ή γίνεται ΚΑΙ).',
        ],
        monoColumns: [1],
      },
      {
        cells: [
          'Όρος τερματισμού',
          'Μεταβολή μεταβλητής συνθήκης',
          'Π.χ. i ← i + 1 ή ν ← ν DIV 10 μέσα στον βρόχο, αλλιώς γίνεται ατέρμονος.',
        ],
        monoColumns: [2],
      },
    ],
  },
  examples: [
    {
      id: 'sum-1-to-n',
      title: 'Άθροισμα 1 έως ν',
      summary: 'Αθροιστική επανάληψη από 1 έως ν, με ανάδειξη της περίπτωσης 0 επαναλήψεων (ν = 0).',
      inputsSpec: [{ name: 'ν', min: 0, max: 5, step: 1 }],
      presets: [
        { label: 'ν = 3', values: { ν: 3 } },
        { label: 'ν = 5', values: { ν: 5 } },
        { label: 'ν = 0', values: { ν: 0 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Άθροισμα_1_έως_ν',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: ν, i, άθρ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ ν',
        '  i ← 1',
        '  άθρ ← 0',
        '  ΟΣΟ i <= ν ΕΠΑΝΑΛΑΒΕ',
        '    άθρ ← άθρ + i',
        '    i ← i + 1',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '  ΓΡΑΨΕ άθρ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'while-loop',
        input: 'ΔΙΑΒΑΣΕ ν',
        prepBox: 'i ← 1, άθρ ← 0',
        prepShape: 'rect',
        cond1: 'i <= ν',
        bodyBox: 'άθρ ← άθρ + i',
        bodyShape: 'rect',
        stepBox: 'i ← i + 1',
        stepShape: 'rect',
        out: 'ΓΡΑΨΕ άθρ',
      },
      loopConversions: [
        {
          targetLoop: 'ΓΙΑ',
          title: 'Ισοδύναμο με Δομή ΓΙΑ',
          lines: [
            'ΠΡΟΓΡΑΜΜΑ Άθροισμα_1_έως_ν',
            'ΜΕΤΑΒΛΗΤΕΣ',
            '  ΑΚΕΡΑΙΕΣ: ν, i, άθρ',
            'ΑΡΧΗ',
            '  ΔΙΑΒΑΣΕ ν',
            '  άθρ ← 0',
            '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
            '    άθρ ← άθρ + i',
            '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
            '  ΓΡΑΨΕ άθρ',
            'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
          ],
          note: 'Απλούστερη μορφή για γνωστό πλήθος επαναλήψεων: η ΓΙΑ αρχικοποιεί, ελέγχει (i <= ν) και αυξάνει αυτόματα το i κατά +1 (για ν = 0 εκτελείται 0 φορές).',
          labels: {
            kind: 'for-loop',
            input: 'ΔΙΑΒΑΣΕ ν',
            prepBox: 'άθρ ← 0, i ← 1',
            prepShape: 'rect',
            cond1: 'i <= ν',
            bodyBox: 'άθρ ← άθρ + i',
            bodyShape: 'rect',
            stepBox: 'i ← i + 1 (αυτόματα)',
            stepShape: 'rect',
            out: 'ΓΡΑΨΕ άθρ',
          },
        },
        {
          targetLoop: 'ΜΕΧΡΙΣ_ΟΤΟΥ',
          title: 'Ισοδύναμο με Δομή ΜΕΧΡΙΣ_ΟΤΟΥ',
          lines: [
            'ΠΡΟΓΡΑΜΜΑ Άθροισμα_1_έως_ν',
            'ΜΕΤΑΒΛΗΤΕΣ',
            '  ΑΚΕΡΑΙΕΣ: ν, i, άθρ',
            'ΑΡΧΗ',
            '  ΔΙΑΒΑΣΕ ν',
            '  i ← 1',
            '  άθρ ← 0',
            '  ΑΝ i <= ν ΤΟΤΕ   ! Προστασία για 0 επαναλήψεις (ν = 0)',
            '    ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
            '      άθρ ← άθρ + i',
            '      i ← i + 1',
            '    ΜΕΧΡΙΣ_ΟΤΟΥ i > ν',
            '  ΤΕΛΟΣ_ΑΝ',
            '  ΓΡΑΨΕ άθρ',
            'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
          ],
          note: 'Προσοχή στην αντιστροφή της συνθήκης: i <= ν γίνεται i > ν (τερματισμού) ΚΑΙ χρειάζεται εξωτερική ΑΝ ώστε για ν = 0 να εκτελεστεί 0 φορές!',
          labels: {
            kind: 'guarded-repeat-loop',
            input: 'ΔΙΑΒΑΣΕ ν',
            prepBox: 'i ← 1, άθρ ← 0',
            prepShape: 'rect',
            guardCond: 'i <= ν',
            bodyBox: 'άθρ ← άθρ + i',
            bodyShape: 'rect',
            stepBox: 'i ← i + 1',
            stepShape: 'rect',
            cond1: 'i > ν',
            out: 'ΓΡΑΨΕ άθρ',
          },
        },
      ],
      buildSteps(values) {
        const n = Math.max(0, Math.min(5, Math.trunc(values.ν ?? 3)));
        let i = 1;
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
            explanation: 'ΑΡΧΗ: Έναρξη υπολογισμού αθροίσματος 1 + 2 + ... + ν.',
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
            vars: { ν: n, i: 1, άθρ: '?' },
            outputs: [],
            explanation: 'i ← 1: Αρχικοποιούμε τον μετρητή i στην τιμή 1 πριν από τον βρόχο.',
          },
          {
            lineIndex: 6,
            stateKind: 'neutral',
            activeNodeId: 'node-prep',
            condLabel: 'Αρχικοποίηση',
            path: [[225, 134]],
            vars: { ν: n, i: 1, άθρ: 0 },
            outputs: [],
            explanation: 'άθρ ← 0: Αρχικοποιούμε τον αθροιστή άθρ στο 0 πριν από τον βρόχο.',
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
            path: fromLoop
              ? [
                  [225, 358],
                  [225, 396],
                  [52, 396],
                  [52, 167],
                  [225, 167],
                  [225, 214],
                ]
              : [
                  [225, 134],
                  [225, 214],
                ],
            vars: { ν: n, i: i, άθρ: sum },
            outputs: [],
            explanation: `Έλεγχος συνθήκης: ${i} <= ${n} → ΑΛΗΘΗΣ (είσοδος στην ${iter}η επανάληψη).`,
          });

          const prevSum = sum;
          sum += i;
          steps.push({
            lineIndex: 8,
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
            vars: { ν: n, i: i, άθρ: sum },
            outputs: [],
            explanation: `i ← ${prevI} + 1 = ${i}. Στο ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ η ροή επιστρέφει στον έλεγχο της συνθήκης.`,
          });

          fromLoop = true;
        }

        steps.push({
          lineIndex: 7,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop
            ? [
                [225, 358],
                [225, 396],
                [52, 396],
                [52, 167],
                [225, 167],
                [225, 214],
              ]
            : [
                [225, 134],
                [225, 214],
              ],
          vars: { ν: n, i: i, άθρ: sum },
          outputs: [],
          explanation: `Έλεγχος συνθήκης: ${i} <= ${n} → ΨΕΥΔΗΣ (${
            iter === 0
              ? '0 επαναλήψεις — το σώμα του ΟΣΟ παρακάμπτεται εντελώς'
              : `έξοδος από τον βρόχο μετά από ${iter} επαναλήψεις`
          }).`,
        });

        steps.push({
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [
            [225, 214],
            [398, 214],
            [398, 418],
            [225, 418],
            [225, 458],
          ],
          vars: { ν: n, i: i, άθρ: sum },
          outputs: [String(sum)],
          explanation: `ΓΡΑΨΕ άθρ: Εμφανίζεται το τελικό άθροισμα ${sum}.`,
        });

        steps.push({
          lineIndex: 12,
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
        });

        return steps;
      },
    },
    {
      id: 'powers-of-2',
      title: 'Δυνάμεις του 2',
      summary: 'Εμφάνιση δυνάμεων του 2 που δεν ξεπερνούν το όριο και καταμέτρηση πλήθους (άγνωστες επαναλήψεις).',
      inputsSpec: [{ name: 'όριο', min: 0, max: 32, step: 1 }],
      presets: [
        { label: 'όριο = 10', values: { όριο: 10 } },
        { label: 'όριο = 16', values: { όριο: 16 } },
        { label: 'όριο = 0', values: { όριο: 0 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Δυνάμεις_του_2',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: όριο, δ, πλ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ όριο',
        '  δ ← 1',
        '  πλ ← 0',
        '  ΟΣΟ δ <= όριο ΕΠΑΝΑΛΑΒΕ',
        '    ΓΡΑΨΕ δ',
        '    δ ← δ * 2',
        '    πλ ← πλ + 1',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '  ΓΡΑΨΕ πλ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'while-loop',
        input: 'ΔΙΑΒΑΣΕ όριο',
        prepBox: 'δ ← 1, πλ ← 0',
        prepShape: 'rect',
        cond1: 'δ <= όριο',
        bodyBox: 'ΓΡΑΨΕ δ',
        bodyShape: 'parallelogram',
        stepBox: 'δ ← δ*2, πλ ← πλ+1',
        stepShape: 'rect',
        out: 'ΓΡΑΨΕ πλ',
      },
      buildSteps(values) {
        const limit = Math.max(0, Math.min(32, Math.trunc(values.όριο ?? 10)));
        let p = 1;
        let count = 0;
        const printed: string[] = [];

        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[225, 24]],
            vars: { όριο: '?', δ: '?', πλ: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Έναρξη εύρεσης δυνάμεων του 2 έως το δοθέν όριο.',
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
            vars: { όριο: limit, δ: '?', πλ: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ όριο: Ορίζεται όριο = ${limit}.`,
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
            vars: { όριο: limit, δ: 1, πλ: '?' },
            outputs: [],
            explanation: 'δ ← 1: Η πρώτη δύναμη του 2 είναι το 2^0 = 1.',
          },
          {
            lineIndex: 6,
            stateKind: 'neutral',
            activeNodeId: 'node-prep',
            condLabel: 'Αρχικοποίηση',
            path: [[225, 134]],
            vars: { όριο: limit, δ: 1, πλ: 0 },
            outputs: [],
            explanation: 'πλ ← 0: Ο μετρητής πλήθους δυνάμεων ξεκινά από 0.',
          },
        ];

        let fromLoop = false;
        while (p <= limit) {
          const iter = count + 1;
          steps.push({
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-cond',
            condLabel: `Επαν. ${iter}: ΑΛΗΘΗΣ`,
            path: fromLoop
              ? [
                  [225, 358],
                  [225, 396],
                  [52, 396],
                  [52, 167],
                  [225, 167],
                  [225, 214],
                ]
              : [
                  [225, 134],
                  [225, 214],
                ],
            vars: { όριο: limit, δ: p, πλ: count },
            outputs: [...printed],
            explanation: `Έλεγχος συνθήκης: ${p} <= ${limit} → ΑΛΗΘΗΣ (είσοδος στην ${iter}η επανάληψη).`,
          });

          printed.push(String(p));
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: `Επαν. ${iter}: Έξοδος`,
            path: [
              [225, 214],
              [225, 298],
            ],
            vars: { όριο: limit, δ: p, πλ: count },
            outputs: [...printed],
            explanation: `ΓΡΑΨΕ δ (παραλληλόγραμμο): Εμφανίζεται η δύναμη ${p}.`,
          });

          p = p * 2;
          steps.push({
            lineIndex: 9,
            stateKind: 'true',
            activeNodeId: 'node-step',
            condLabel: `Επαν. ${iter}: Μεταβολή`,
            path: [
              [225, 298],
              [225, 358],
            ],
            vars: { όριο: limit, δ: p, πλ: count },
            outputs: [...printed],
            explanation: `δ ← δ * 2 = ${p}: Υπολογίζεται η επόμενη δύναμη του 2.`,
          });

          count += 1;
          steps.push({
            lineIndex: 10,
            stateKind: 'true',
            activeNodeId: 'node-step',
            condLabel: `Επαν. ${iter}: Μεταβολή`,
            path: [[225, 358]],
            vars: { όριο: limit, δ: p, πλ: count },
            outputs: [...printed],
            explanation: `πλ ← πλ + 1 = ${count}: Αυξάνεται ο μετρητής και επιστρέφουμε στον έλεγχο.`,
          });

          fromLoop = true;
        }

        steps.push({
          lineIndex: 7,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop
            ? [
                [225, 358],
                [225, 396],
                [52, 396],
                [52, 167],
                [225, 167],
                [225, 214],
              ]
            : [
                [225, 134],
                [225, 214],
              ],
          vars: { όριο: limit, δ: p, πλ: count },
          outputs: [...printed],
          explanation: `Έλεγχος συνθήκης: ${p} <= ${limit} → ΨΕΥΔΗΣ (έξοδος από τον βρόχο).`,
        });

        const finalOutputs = [...printed, String(count)];
        steps.push({
          lineIndex: 12,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [
            [225, 214],
            [398, 214],
            [398, 418],
            [225, 418],
            [225, 458],
          ],
          vars: { όριο: limit, δ: p, πλ: count },
          outputs: finalOutputs,
          explanation: `ΓΡΑΨΕ πλ: Εμφανίζεται το συνολικό πλήθος δυνάμεων (${count}).`,
        });

        steps.push({
          lineIndex: 13,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 458],
            [225, 508],
          ],
          vars: { όριο: limit, δ: p, πλ: count },
          outputs: finalOutputs,
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    {
      id: 'digit-sum',
      title: 'Άθροισμα Ψηφίων',
      summary: 'Κλασικός αλγόριθμος Πανελλαδικών: απομόνωση και άθροιση ψηφίων με MOD 10 και DIV 10.',
      inputsSpec: [{ name: 'ν', min: 0, max: 9999, step: 1 }],
      presets: [
        { label: 'ν = 248', values: { ν: 248 } },
        { label: 'ν = 50', values: { ν: 50 } },
        { label: 'ν = 0', values: { ν: 0 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Ψηφίων',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: ν, άθρ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ ν',
        '  άθρ ← 0',
        '  ΟΣΟ ν > 0 ΕΠΑΝΑΛΑΒΕ',
        '    άθρ ← άθρ + (ν MOD 10)',
        '    ν ← ν DIV 10',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '  ΓΡΑΨΕ άθρ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'while-loop',
        input: 'ΔΙΑΒΑΣΕ ν',
        prepBox: 'άθρ ← 0',
        prepShape: 'rect',
        cond1: 'ν > 0',
        bodyBox: 'άθρ ← άθρ + (ν MOD 10)',
        bodyShape: 'rect',
        stepBox: 'ν ← ν DIV 10',
        stepShape: 'rect',
        out: 'ΓΡΑΨΕ άθρ',
      },
      buildSteps(values) {
        let num = Math.max(0, Math.min(9999, Math.trunc(values.ν ?? 248)));
        let sum = 0;

        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[225, 24]],
            vars: { ν: '?', άθρ: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Υπολογισμός αθροίσματος ψηφίων θετικού ακεραίου.',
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
            vars: { ν: num, άθρ: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται ο αριθμός ν = ${num}.`,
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
            vars: { ν: num, άθρ: 0 },
            outputs: [],
            explanation: 'άθρ ← 0: Ο αθροιστής ψηφίων μηδενίζεται πριν την επανάληψη.',
          },
        ];

        let iter = 0;
        let fromLoop = false;

        while (num > 0) {
          iter += 1;
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-cond',
            condLabel: `Επαν. ${iter}: ΑΛΗΘΗΣ`,
            path: fromLoop
              ? [
                  [225, 358],
                  [225, 396],
                  [52, 396],
                  [52, 167],
                  [225, 167],
                  [225, 214],
                ]
              : [
                  [225, 134],
                  [225, 214],
                ],
            vars: { ν: num, άθρ: sum },
            outputs: [],
            explanation: `Έλεγχος: ${num} > 0 → ΑΛΗΘΗΣ (υπάρχουν ακόμη ψηφία προς επεξεργασία).`,
          });

          const digit = num % 10;
          const prevSum = sum;
          sum += digit;
          steps.push({
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-body',
            condLabel: `Επαν. ${iter}: Ψηφίο ${digit}`,
            path: [
              [225, 214],
              [225, 298],
            ],
            vars: { ν: num, άθρ: sum },
            outputs: [],
            explanation: `Τελευταίο ψηφίο ${num} MOD 10 = ${digit}. Άρα άθρ ← ${prevSum} + ${digit} = ${sum}.`,
          });

          const prevNum = num;
          num = Math.floor(num / 10);
          steps.push({
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-step',
            condLabel: `Επαν. ${iter}: Αποκοπή`,
            path: [
              [225, 298],
              [225, 358],
            ],
            vars: { ν: num, άθρ: sum },
            outputs: [],
            explanation: `ν ← ${prevNum} DIV 10 = ${num}. Αφαιρείται το τελευταίο ψηφίο και επιστρέφουμε στον έλεγχο.`,
          });

          fromLoop = true;
        }

        steps.push({
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop
            ? [
                [225, 358],
                [225, 396],
                [52, 396],
                [52, 167],
                [225, 167],
                [225, 214],
              ]
            : [
                [225, 134],
                [225, 214],
              ],
          vars: { ν: num, άθρ: sum },
          outputs: [],
          explanation: `Έλεγχος: ${num} > 0 → ΨΕΥΔΗΣ (${
            iter === 0
              ? 'ο βρόχος δεν εκτελέστηκε καμία φορά'
              : 'επεξεργαστήκαμε όλα τα ψηφία — έξοδος'
          }).`,
        });

        steps.push({
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [
            [225, 214],
            [398, 214],
            [398, 418],
            [225, 418],
            [225, 458],
          ],
          vars: { ν: num, άθρ: sum },
          outputs: [String(sum)],
          explanation: `ΓΡΑΨΕ άθρ: Εμφανίζεται το άθροισμα ψηφίων ${sum}.`,
        });

        steps.push({
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 458],
            [225, 508],
          ],
          vars: { ν: num, άθρ: sum },
          outputs: [String(sum)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    ...EXTRA_WHILE_LOOP_EXAMPLES,
  ],
  traps: [
    {
      title: 'Παγίδα 1: Ατέρμονος βρόχος (αμετάβλητη συνθήκη)',
      description:
        'Αν μέσα στο σώμα του ΟΣΟ δεν μεταβάλλεται καμία μεταβλητή της συνθήκης (ή διαβάζεται εκτός βρόχου χωρίς ενημέρωση εντός), ο βρόχος εκτελείται επ’ άπειρον.',
      badCode: `i ← 1\nΟΣΟ i <= 5 ΕΠΑΝΑΛΑΒΕ\n  ΓΡΑΨΕ i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `i ← 1\nΟΣΟ i <= 5 ΕΠΑΝΑΛΑΒΕ\n  ΓΡΑΨΕ i\n  i ← i + 1\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: Σύγχυση συνθήκης συνέχισης με τερματισμού',
      description:
        'Στο ΟΣΟ γράφουμε τη συνθήκη για όσο ΘΕΛΟΥΜΕ να συνεχίζει (π.χ. x <> 0 για φρουρό 0), και ΟΧΙ τη συνθήκη τερματισμού (x = 0).',
      badCode: `ΔΙΑΒΑΣΕ x\nΟΣΟ x = 0 ΕΠΑΝΑΛΑΒΕ\n  άθρ ← άθρ + x\n  ΔΙΑΒΑΣΕ x\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΔΙΑΒΑΣΕ x\nΟΣΟ x <> 0 ΕΠΑΝΑΛΑΒΕ\n  άθρ ← άθρ + x\n  ΔΙΑΒΑΣΕ x\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 3: Λάθος θέση αρχικοποίησης (μέσα στον βρόχο)',
      description:
        'Οι αθροιστές (άθρ ← 0) και οι μετρητές (πλ ← 0) αρχικοποιούνται ΠΑΝΤΑ έξω και πριν από το ΟΣΟ, αλλιώς μηδενίζονται σε κάθε επανάληψη.',
      badCode: `ΟΣΟ i <= ν ΕΠΑΝΑΛΑΒΕ\n  άθρ ← 0\n  άθρ ← άθρ + i\n  i ← i + 1\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `άθρ ← 0\nΟΣΟ i <= ν ΕΠΑΝΑΛΑΒΕ\n  άθρ ← άθρ + i\n  i ← i + 1\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 4: Λάθος δεσμευμένη λέξη τερματισμού ή προελέγχου',
      description:
        'Η δομή ΟΣΟ ... ΕΠΑΝΑΛΑΒΕ κλείνει υποχρεωτικά με ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (με κάτω παύλα) και ποτέ με ΤΕΛΟΣ_ΟΣΟ.',
      badCode: `ΟΣΟ x > 0 ΕΠΑΝΑΛΑΒΕ\n  x ← x - 1\nΤΕΛΟΣ_ΟΣΟ`,
      goodCode: `ΟΣΟ x > 0 ΕΠΑΝΑΛΑΒΕ\n  x ← x - 1\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 5: Υπολογισμός μέσου όρου μετά από φρουρό χωρίς έλεγχο πλ <> 0',
      description:
        'Αν ο χρήστης δώσει την τιμή-φρουρό από την 1η είσοδο (0 επαναλήψεις), τότε πλ = 0. Απαιτείται ΑΝ πλ <> 0 ΤΟΤΕ πριν από τη διαίρεση σ / πλ.',
      badCode: `ΔΙΑΒΑΣΕ x\nΟΣΟ x <> 0 ΕΠΑΝΑΛΑΒΕ\n  σ ← σ + x\n  πλ ← πλ + 1\n  ΔΙΑΒΑΣΕ x\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nμο ← σ / πλ`,
      goodCode: `! Μετά το τέλος του βρόχου ΟΣΟ:\nΑΝ πλ <> 0 ΤΟΤΕ\n  μο ← σ / πλ\n  ΓΡΑΨΕ μο\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Καμία τιμή'\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 6: Επεξεργασία της τιμής-φρουρού (λάθος θέση της ΔΙΑΒΑΣΕ)',
      description:
        'Το συχνότερο λάθος στα Θέματα Γ/Δ: αν η ΔΙΑΒΑΣΕ μπει στην αρχή του σώματος της ΟΣΟ, τότε όταν ο χρήστης δώσει τον φρουρό (π.χ. -1), αυτός προστίθεται στο άθροισμα και αυξάνει τον μετρητή! Η 1η ΔΙΑΒΑΣΕ μπαίνει πάντα ΕΞΩ (πριν την ΟΣΟ) και η επόμενη στο ΤΕΛΟΣ του σώματος.',
      badCode: `x ← 1\nσ ← 0\nπλ ← 0\nΟΣΟ x <> -1 ΕΠΑΝΑΛΑΒΕ\n  ΔΙΑΒΑΣΕ x         ! Όταν δοθεί -1, θα προστεθεί στο σ!\n  σ ← σ + x\n  πλ ← πλ + 1\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `σ ← 0\nπλ ← 0\nΔΙΑΒΑΣΕ x           ! 1η ανάγνωση ΠΡΙΝ την ΟΣΟ\nΟΣΟ x <> -1 ΕΠΑΝΑΛΑΒΕ\n  σ ← σ + x\n  πλ ← πλ + 1\n  ΔΙΑΒΑΣΕ x         ! Επόμενη ανάγνωση στο ΤΕΛΟΣ του σώματος\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 7: Μετατροπή ΟΣΟ σε ΜΕΧΡΙΣ_ΟΤΟΥ χωρίς εξωτερικό ΑΝ',
      description:
        'Επειδή η ΟΣΟ μπορεί να εκτελεστεί 0 φορές ενώ η ΜΕΧΡΙΣ_ΟΤΟΥ εκτελείται τουλάχιστον 1 φορά, η σκέτη αντικατάσταση χωρίς προστατευτικό ΑΝ αποτυγχάνει όταν η αρχική συνθήκη είναι ΨΕΥΔΗΣ (π.χ. x = 0).',
      badCode: `! Αρχική: ΟΣΟ x > 0 ΕΠΑΝΑΛΑΒΕ ... (για x = 0 → 0 φορές)\nΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  ΓΡΑΨΕ x           ! Λάθος: για x = 0 θα εκτυπώσει 0!\n  x ← x - 1\nΜΕΧΡΙΣ_ΟΤΟΥ x <= 0`,
      goodCode: `ΑΝ x > 0 ΤΟΤΕ       ! Προστασία για την περίπτωση 0 επαναλήψεων\n  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n    ΓΡΑΨΕ x\n    x ← x - 1\n  ΜΕΧΡΙΣ_ΟΤΟΥ x <= 0\nΤΕΛΟΣ_ΑΝ`,
    },
  ],
};

const REPEAT_LOOP_UNIT: UnitContent = {
  id: 'repeat-loop',
  shortTitle: 'Δομή ΜΕΧΡΙΣ_ΟΤΟΥ',
  title: 'Η Δομή Επανάληψης ΜΕΧΡΙΣ_ΟΤΟΥ στη ΓΛΩΣΣΑ',
  subtitle:
    'Σύνταξη ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ ... ΜΕΧΡΙΣ_ΟΤΟΥ <συνθήκη>, βρόχος μετελέγχου (τουλάχιστον 1 επανάληψη) και σύγκριση με την ΟΣΟ.',
  syntaxTitle: '1. Γενική Σύνταξη & Λειτουργία Μετελέγχου',
  syntaxCode: `ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ
   εντολή_1
   εντολή_2
ΜΕΧΡΙΣ_ΟΤΟΥ <συνθήκη>`,
  syntaxDescription:
    'Η δομή ΜΕΧΡΙΣ_ΟΤΟΥ είναι βρόχος μετελέγχου: οι εντολές του σώματος εκτελούνται πρώτα και η <συνθήκη> ελέγχεται στο τέλος κάθε επανάληψης. Αν η συνθήκη είναι ΨΕΥΔΗΣ, ο βρόχος επαναλαμβάνεται· μόλις γίνει ΑΛΗΘΗΣ, η επανάληψη τερματίζει. Εκτελείται υποχρεωτικά τουλάχιστον 1 φορά.',
  secondaryTheory: {
    title: '2. Σύγκριση ΜΕΧΡΙΣ_ΟΤΟΥ και ΟΣΟ (Βασικοί Κανόνες)',
    headers: ['Κριτήριο', 'Δομή ΜΕΧΡΙΣ_ΟΤΟΥ', 'Δομή ΟΣΟ'],
    rows: [
      {
        cells: [
          'Θέση ελέγχου συνθήκης',
          'Μετέλεγχος (στο τέλος του βρόχου)',
          'Προέλεγχος (στην αρχή του βρόχου)',
        ],
      },
      {
        cells: [
          'Ελάχιστο πλήθος επαναλήψεων',
          '1 επανάληψη (εκτελείται πάντα >= 1 φορά)',
          '0 επαναλήψεις (μπορεί να μην μπει ποτέ)',
        ],
      },
      {
        cells: [
          'Ρόλος της συνθήκης',
          'Συνθήκη τερματισμού: σταματά όταν γίνει ΑΛΗΘΗΣ',
          'Συνθήκη συνέχισης: συνεχίζει όσο είναι ΑΛΗΘΗΣ',
        ],
      },
      {
        cells: [
          'Κλείσιμο δομής',
          'Κλείνει με ΜΕΧΡΙΣ_ΟΤΟΥ <συνθήκη> (ΟΧΙ ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ)',
          'Κλείνει υποχρεωτικά με ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        ],
        monoColumns: [1, 2],
      },
      {
        cells: [
          'Έλεγχος εγκυρότητας εισόδου',
          'ΜΕΧΡΙΣ_ΟΤΟΥ (β >= 0) ΚΑΙ (β <= 20)',
          'ΟΣΟ (β < 0) Ή (β > 20) ΕΠΑΝΑΛΑΒΕ (αντίστροφη συνθήκη)',
        ],
        monoColumns: [1, 2],
      },
      {
        cells: [
          'Γενικός κανόνας μετατροπής',
          'ΟΣΟ → ΜΕΧΡΙΣ_ΟΤΟΥ: προστατευτικό ΑΝ <συνθ> ΤΟΤΕ ... ΜΕΧΡΙΣ_ΟΤΟΥ ΟΧΙ(<συνθ>) ΤΕΛΟΣ_ΑΝ',
          'ΜΕΧΡΙΣ_ΟΤΟΥ → ΟΣΟ: 1η εκτέλεση του σώματος πριν το ΟΣΟ ΟΧΙ(<συνθ>) ΕΠΑΝΑΛΑΒΕ',
        ],
        monoColumns: [1, 2],
      },
    ],
  },
  examples: [
    {
      id: 'repeat-sum-1-to-n',
      title: 'Άθροισμα 1 έως ν',
      summary: 'Επαναληπτικό άθροισμα με μετέλεγχο και ανάδειξη της παγίδας για ν = 0 (εκτελείται 1 φορά!).',
      inputsSpec: [{ name: 'ν', min: 0, max: 5, step: 1 }],
      presets: [
        { label: 'ν = 3', values: { ν: 3 } },
        { label: 'ν = 5', values: { ν: 5 } },
        { label: 'ν = 0', values: { ν: 0 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Άθροισμα_ΜΕΧΡΙΣ_ΟΤΟΥ',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: ν, i, άθρ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ ν',
        '  i ← 1',
        '  άθρ ← 0',
        '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
        '    άθρ ← άθρ + i',
        '    i ← i + 1',
        '  ΜΕΧΡΙΣ_ΟΤΟΥ i > ν',
        '  ΓΡΑΨΕ άθρ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'repeat-loop',
        input: 'ΔΙΑΒΑΣΕ ν',
        prepBox: 'i ← 1, άθρ ← 0',
        prepShape: 'rect',
        bodyBox: 'άθρ ← άθρ + i',
        bodyShape: 'rect',
        stepBox: 'i ← i + 1',
        stepShape: 'rect',
        cond1: 'i > ν',
        out: 'ΓΡΑΨΕ άθρ',
      },
      loopConversions: [
        {
          targetLoop: 'ΟΣΟ',
          title: 'Ισοδύναμο με Δομή ΟΣΟ (για ν >= 1 · στο ν = 0 διαφέρουν)',
          lines: [
            'ΠΡΟΓΡΑΜΜΑ Άθροισμα_ΟΣΟ',
            'ΜΕΤΑΒΛΗΤΕΣ',
            '  ΑΚΕΡΑΙΕΣ: ν, i, άθρ',
            'ΑΡΧΗ',
            '  ΔΙΑΒΑΣΕ ν',
            '  i ← 1',
            '  άθρ ← 0',
            '  ! Στο ΟΣΟ η συνθήκη τερματισμού i > ν αντιστρέφεται σε i <= ν',
            '  ΟΣΟ i <= ν ΕΠΑΝΑΛΑΒΕ',
            '    άθρ ← άθρ + i',
            '    i ← i + 1',
            '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
            '  ΓΡΑΨΕ άθρ',
            'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
          ],
          note: 'Για ν >= 1 οι δύο βρόχοι είναι ισοδύναμοι. Προσοχή στην οριακή τιμή ν = 0: η ΜΕΧΡΙΣ_ΟΤΟΥ εκτελείται 1 φορά (δίνει άθρ = 1), ενώ η απλή ΟΣΟ εκτελείται 0 φορές (δίνει σωστά άθρ = 0). Για απόλυτη (μηχανική) ισοδυναμία ΜΕΧΡΙΣ_ΟΤΟΥ → ΟΣΟ ακόμη και στο ν = 0, στις Πανελλαδικές εκτελούμε το σώμα 1 φορά πριν την ΟΣΟ.',
          labels: {
            kind: 'while-loop',
            input: 'ΔΙΑΒΑΣΕ ν',
            prepBox: 'i ← 1, άθρ ← 0',
            prepShape: 'rect',
            cond1: 'i <= ν',
            bodyBox: 'άθρ ← άθρ + i',
            bodyShape: 'rect',
            stepBox: 'i ← i + 1',
            stepShape: 'rect',
            out: 'ΓΡΑΨΕ άθρ',
          },
        },
        {
          targetLoop: 'ΓΙΑ',
          title: 'Ισοδύναμο με Δομή ΓΙΑ (για ν >= 1 · στο ν = 0 δίνει 0)',
          lines: [
            'ΠΡΟΓΡΑΜΜΑ Άθροισμα_ΓΙΑ',
            'ΜΕΤΑΒΛΗΤΕΣ',
            '  ΑΚΕΡΑΙΕΣ: ν, i, άθρ',
            'ΑΡΧΗ',
            '  ΔΙΑΒΑΣΕ ν',
            '  άθρ ← 0',
            '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
            '    άθρ ← άθρ + i',
            '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
            '  ΓΡΑΨΕ άθρ',
            'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
          ],
          note: 'Η ΓΙΑ είναι η πιο καθαρή επιλογή όταν τα βήματα (1 έως ν) είναι γνωστά. Για ν >= 1 είναι ισοδύναμη με τη ΜΕΧΡΙΣ_ΟΤΟΥ, ενώ για ν = 0 εκτελείται 0 φορές (άθρ = 0) αντί για 1 φορά της ΜΕΧΡΙΣ_ΟΤΟΥ.',
          labels: {
            kind: 'for-loop',
            input: 'ΔΙΑΒΑΣΕ ν',
            prepBox: 'άθρ ← 0, i ← 1',
            prepShape: 'rect',
            cond1: 'i <= ν',
            bodyBox: 'άθρ ← άθρ + i',
            bodyShape: 'rect',
            stepBox: 'i ← i + 1 (αυτόματα)',
            stepShape: 'rect',
            out: 'ΓΡΑΨΕ άθρ',
          },
        },
      ],
      buildSteps(values) {
        const n = Math.max(0, Math.min(5, Math.trunc(values.ν ?? 3)));
        let i = 1;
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
            explanation: 'ΑΡΧΗ: Έναρξη υπολογισμού αθροίσματος με βρόχο μετελέγχου ΜΕΧΡΙΣ_ΟΤΟΥ.',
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
            vars: { ν: n, i: 1, άθρ: '?' },
            outputs: [],
            explanation: 'i ← 1: Ο μετρητής i ξεκινά από το 1.',
          },
          {
            lineIndex: 6,
            stateKind: 'neutral',
            activeNodeId: 'node-prep',
            condLabel: 'Αρχικοποίηση',
            path: [[225, 134]],
            vars: { ν: n, i: 1, άθρ: 0 },
            outputs: [],
            explanation: 'άθρ ← 0: Αρχικοποιούμε τον αθροιστή στο 0. Αμέσως μετά μπαίνουμε στον βρόχο χωρίς έλεγχο.',
          },
        ];

        let iter = 0;
        let fromLoop = false;

        do {
          iter += 1;
          const prevSum = sum;
          sum += i;
          steps.push({
            lineIndex: 8,
            stateKind: 'neutral',
            activeNodeId: 'node-body',
            condLabel: `Επαν. ${iter}: Σώμα`,
            path: fromLoop
              ? [
                  [225, 352],
                  [52, 352],
                  [52, 172],
                  [225, 172],
                  [225, 214],
                ]
              : [
                  [225, 134],
                  [225, 214],
                ],
            vars: { ν: n, i: i, άθρ: sum },
            outputs: [],
            explanation:
              iter === 1
                ? `Είσοδος στο ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ χωρίς προηγούμενο έλεγχο: άθρ ← ${prevSum} + ${i} = ${sum}.`
                : `Επανάληψη ${iter}: άθρ ← ${prevSum} + ${i} = ${sum}.`,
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
            vars: { ν: n, i: i, άθρ: sum },
            outputs: [],
            explanation: `i ← ${prevI} + 1 = ${i}. Ακολουθεί ο έλεγχος τερματισμού στο τέλος του βρόχου.`,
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
            vars: { ν: n, i: i, άθρ: sum },
            outputs: [],
            explanation: stopNow
              ? `Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: ${i} > ${n} → ΑΛΗΘΗΣ (τερματισμός βρόχου μετά από ${iter} ${
                  iter === 1 ? 'επανάληψη' : 'επαναλήψεις'
                }).`
              : `Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: ${i} > ${n} → ΨΕΥΔΗΣ (ο βρόχος συνεχίζει).`,
          });

          fromLoop = true;
        } while (!(i > n));

        steps.push({
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [
            [225, 352],
            [225, 456],
          ],
          vars: { ν: n, i: i, άθρ: sum },
          outputs: [String(sum)],
          explanation: `ΓΡΑΨΕ άθρ: Εμφανίζεται ${sum}${
            n === 0 ? ' (προσοχή: για ν = 0 εκτελέστηκε 1 φορά λόγω μετελέγχου!).' : '.'
          }`,
        });

        steps.push({
          lineIndex: 12,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 456],
            [225, 508],
          ],
          vars: { ν: n, i: i, άθρ: sum },
          outputs: [String(sum)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    {
      id: 'repeat-double-capital',
      title: 'Διπλασιασμός Κεφαλαίου',
      summary: 'Επανάληψη διπλασιασμού κεφαλαίου κ μέχρι να φτάσει ή να ξεπεράσει το όριο.',
      inputsSpec: [
        { name: 'κ', min: 5, max: 40, step: 5 },
        { name: 'όριο', min: 10, max: 100, step: 10 },
      ],
      presets: [
        { label: 'κ = 10, όριο = 50', values: { κ: 10, όριο: 50 } },
        { label: 'κ = 15, όριο = 60', values: { κ: 15, όριο: 60 } },
        { label: 'κ = 40, όριο = 20', values: { κ: 40, όριο: 20 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Διπλασιασμός_Ποσού',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: κ, όριο, έτη',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ κ, όριο',
        '  έτη ← 0',
        '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
        '    κ ← κ * 2',
        '    έτη ← έτη + 1',
        '  ΜΕΧΡΙΣ_ΟΤΟΥ κ >= όριο',
        '  ΓΡΑΨΕ έτη',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'repeat-loop',
        input: 'ΔΙΑΒΑΣΕ κ, όριο',
        prepBox: 'έτη ← 0',
        prepShape: 'rect',
        bodyBox: 'κ ← κ * 2',
        bodyShape: 'rect',
        stepBox: 'έτη ← έτη + 1',
        stepShape: 'rect',
        cond1: 'κ >= όριο',
        out: 'ΓΡΑΨΕ έτη',
      },
      buildSteps(values) {
        let cap = Math.max(5, Math.min(40, Math.trunc(values.κ ?? 10)));
        const target = Math.max(10, Math.min(100, Math.trunc(values.όριο ?? 50)));
        let years = 0;

        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[225, 24]],
            vars: { κ: '?', όριο: '?', έτη: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Έναρξη υπολογισμού ετών διπλασιασμού ποσού.',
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
            vars: { κ: cap, όριο: target, έτη: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ κ, όριο: Αρχικό κεφάλαιο κ = ${cap}, στόχος όριο = ${target}.`,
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
            vars: { κ: cap, όριο: target, έτη: 0 },
            outputs: [],
            explanation: 'έτη ← 0: Μηδενίζουμε τον μετρητή ετών πριν από τον βρόχο.',
          },
        ];

        let fromLoop = false;
        do {
          const prevCap = cap;
          cap = cap * 2;
          steps.push({
            lineIndex: 7,
            stateKind: 'neutral',
            activeNodeId: 'node-body',
            condLabel: `Έτος ${years + 1}: Διπλασιασμός`,
            path: fromLoop
              ? [
                  [225, 352],
                  [52, 352],
                  [52, 172],
                  [225, 172],
                  [225, 214],
                ]
              : [
                  [225, 134],
                  [225, 214],
                ],
            vars: { κ: cap, όριο: target, έτη: years },
            outputs: [],
            explanation: `κ ← ${prevCap} * 2 = ${cap}.`,
          });

          years += 1;
          steps.push({
            lineIndex: 8,
            stateKind: 'neutral',
            activeNodeId: 'node-step',
            condLabel: `Έτος ${years}: Αύξηση`,
            path: [
              [225, 214],
              [225, 274],
            ],
            vars: { κ: cap, όριο: target, έτη: years },
            outputs: [],
            explanation: `έτη ← ${years - 1} + 1 = ${years}.`,
          });

          const done = cap >= target;
          steps.push({
            lineIndex: 9,
            stateKind: done ? 'true' : 'false',
            activeNodeId: 'node-cond',
            condLabel: done ? 'Συνθήκη: ΑΛΗΘΗΣ (Τέλος)' : `Έτος ${years}: ΨΕΥΔΗΣ`,
            path: [
              [225, 274],
              [225, 352],
            ],
            vars: { κ: cap, όριο: target, έτη: years },
            outputs: [],
            explanation: done
              ? `Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: ${cap} >= ${target} → ΑΛΗΘΗΣ (ο στόχος επιτεύχθηκε!).`
              : `Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: ${cap} >= ${target} → ΨΕΥΔΗΣ (συνεχίζουμε για επόμενο έτος).`,
          });

          fromLoop = true;
        } while (!(cap >= target));

        steps.push({
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [
            [225, 352],
            [225, 456],
          ],
          vars: { κ: cap, όριο: target, έτη: years },
          outputs: [String(years)],
          explanation: `ΓΡΑΨΕ έτη: Απαιτήθηκαν ${years} ${years === 1 ? 'έτος' : 'έτη'} (τελικό κ = ${cap}).`,
        });

        steps.push({
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 456],
            [225, 508],
          ],
          vars: { κ: cap, όριο: target, έτη: years },
          outputs: [String(years)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    {
      id: 'repeat-count-digits',
      title: 'Πλήθος Ψηφίων (και για ν = 0)',
      summary: 'Υπολογισμός ψηφίων μη αρνητικού ακεραίου με DIV 10, που λειτουργεί σωστά και για ν = 0.',
      inputsSpec: [{ name: 'ν', min: 0, max: 9999, step: 1 }],
      presets: [
        { label: 'ν = 472', values: { ν: 472 } },
        { label: 'ν = 2025', values: { ν: 2025 } },
        { label: 'ν = 0', values: { ν: 0 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Πλήθος_Ψηφίων',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: ν, πλ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ ν',
        '  πλ ← 0',
        '  ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
        '    πλ ← πλ + 1',
        '    ν ← ν DIV 10',
        '  ΜΕΧΡΙΣ_ΟΤΟΥ ν = 0',
        '  ΓΡΑΨΕ πλ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'repeat-loop',
        input: 'ΔΙΑΒΑΣΕ ν',
        prepBox: 'πλ ← 0',
        prepShape: 'rect',
        bodyBox: 'πλ ← πλ + 1',
        bodyShape: 'rect',
        stepBox: 'ν ← ν DIV 10',
        stepShape: 'rect',
        cond1: 'ν = 0',
        out: 'ΓΡΑΨΕ πλ',
      },
      buildSteps(values) {
        let num = Math.max(0, Math.min(9999, Math.trunc(values.ν ?? 472)));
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
            explanation: 'ΑΡΧΗ: Έναρξη καταμέτρησης ψηφίων του ακεραίου ν.',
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
            vars: { ν: num, πλ: '?' },
            outputs: [],
            explanation: `ΔΙΑΒΑΣΕ ν: Διαβάζεται ο αριθμός ν = ${num}.`,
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
            vars: { ν: num, πλ: 0 },
            outputs: [],
            explanation: 'πλ ← 0: Ο μετρητής ψηφίων ξεκινά από το 0.',
          },
        ];

        let fromLoop = false;
        do {
          count += 1;
          steps.push({
            lineIndex: 7,
            stateKind: 'neutral',
            activeNodeId: 'node-body',
            condLabel: `Ψηφίο ${count}: Μέτρηση`,
            path: fromLoop
              ? [
                  [225, 352],
                  [52, 352],
                  [52, 172],
                  [225, 172],
                  [225, 214],
                ]
              : [
                  [225, 134],
                  [225, 214],
                ],
            vars: { ν: num, πλ: count },
            outputs: [],
            explanation: `πλ ← ${count - 1} + 1 = ${count} (καταμετράται ένα ψηφίο).`,
          });

          const prevNum = num;
          num = Math.floor(num / 10);
          steps.push({
            lineIndex: 8,
            stateKind: 'neutral',
            activeNodeId: 'node-step',
            condLabel: `Ψηφίο ${count}: Αφαίρεση`,
            path: [
              [225, 214],
              [225, 274],
            ],
            vars: { ν: num, πλ: count },
            outputs: [],
            explanation: `ν ← ${prevNum} DIV 10 = ${num} (αφαιρείται το τελευταίο ψηφίο).`,
          });

          const isZero = num === 0;
          steps.push({
            lineIndex: 9,
            stateKind: isZero ? 'true' : 'false',
            activeNodeId: 'node-cond',
            condLabel: isZero ? 'Συνθήκη: ΑΛΗΘΗΣ (Τέλος)' : `Ψηφίο ${count}: ΨΕΥΔΗΣ`,
            path: [
              [225, 274],
              [225, 352],
            ],
            vars: { ν: num, πλ: count },
            outputs: [],
            explanation: isZero
              ? 'Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: 0 = 0 → ΑΛΗΘΗΣ (δεν απέμειναν άλλα ψηφία — έξοδος).'
              : `Έλεγχος ΜΕΧΡΙΣ_ΟΤΟΥ: ${num} = 0 → ΨΕΥΔΗΣ (υπάρχουν κι άλλα ψηφία).`,
          });

          fromLoop = true;
        } while (num !== 0);

        steps.push({
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [
            [225, 352],
            [225, 456],
          ],
          vars: { ν: num, πλ: count },
          outputs: [String(count)],
          explanation: `ΓΡΑΨΕ πλ: Ο αριθμός έχει ${count} ${count === 1 ? 'ψηφίο' : 'ψηφία'}.`,
        });

        steps.push({
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 456],
            [225, 508],
          ],
          vars: { ν: num, πλ: count },
          outputs: [String(count)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    ...EXTRA_REPEAT_LOOP_EXAMPLES,
  ],
  traps: [
    {
      title: 'Παγίδα 1: Ανεστραμμένη συνθήκη (συνέχισης αντί τερματισμού)',
      description:
        'Στο ΜΕΧΡΙΣ_ΟΤΟΥ γράφουμε πότε να ΣΤΑΜΑΤΗΣΕΙ (γίνεται ΑΛΗΘΗΣ). Αν γράψουμε συνθήκη συνέχισης όπως στην ΟΣΟ (π.χ. x <> 0), ο βρόχος σταματά αμέσως ή γίνεται ατέρμονος!',
      badCode: `ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  ΔΙΑΒΑΣΕ x\nΜΕΧΡΙΣ_ΟΤΟΥ x <> 0`,
      goodCode: `ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  ΔΙΑΒΑΣΕ x\nΜΕΧΡΙΣ_ΟΤΟΥ x = 0`,
    },
    {
      title: 'Παγίδα 2: Προσθήκη ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ στο ΜΕΧΡΙΣ_ΟΤΟΥ',
      description:
        'Η δομή ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ κλείνει απευθείας με τη γραμμή ΜΕΧΡΙΣ_ΟΤΟΥ <συνθήκη>. Δεν χρησιμοποιεί ποτέ ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ.',
      badCode: `ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  i ← i + 1\nΜΕΧΡΙΣ_ΟΤΟΥ i > 10\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  i ← i + 1\nΜΕΧΡΙΣ_ΟΤΟΥ i > 10`,
    },
    {
      title: 'Παγίδα 3: Εκτέλεση 1 φοράς ακόμα κι αν η συνθήκη ισχύει εξαρχής',
      description:
        'Σε προβλήματα αθροίσματος ή ανάγνωσης με όριο ν = 0, η ΜΕΧΡΙΣ_ΟΤΟΥ εκτελεί το σώμα τουλάχιστον 1 φορά πριν ελέγξει, δίνοντας λάθος αποτέλεσμα αν απαιτείται 0 επαναλήψεις.',
      badCode: `i ← 1\nάθρ ← 0\nΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  άθρ ← άθρ + i\n  i ← i + 1\nΜΕΧΡΙΣ_ΟΤΟΥ i > ν  ! για ν=0 δίνει άθρ=1`,
      goodCode: `i ← 1\nάθρ ← 0\nΟΣΟ i <= ν ΕΠΑΝΑΛΑΒΕ\n  άθρ ← άθρ + i\n  i ← i + 1\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ  ! για ν=0 δίνει άθρ=0`,
    },
    {
      title: 'Παγίδα 4: Παράλειψη κάτω παύλας στις δεσμευμένες λέξεις',
      description:
        'Τόσο το ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ όσο και το ΜΕΧΡΙΣ_ΟΤΟΥ γράφονται υποχρεωτικά με κάτω παύλα (_) στη ΓΛΩΣΣΑ.',
      badCode: `ΑΡΧΗ ΕΠΑΝΑΛΗΨΗΣ\n  κ ← κ + 1\nΜΕΧΡΙΣ ΟΤΟΥ κ = 5`,
      goodCode: `ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  κ ← κ + 1\nΜΕΧΡΙΣ_ΟΤΟΥ κ = 5`,
    },
    {
      title: 'Παγίδα 5: Λάθος λογικός σύνδεσμος (Ή αντί ΚΑΙ) σε έλεγχο εγκυρότητας',
      description:
        'Στην ΜΕΧΡΙΣ_ΟΤΟΥ για αποδοχή τιμής στο [0, 20] θέλουμε ΚΑΙ (β >= 0 ΚΑΙ β <= 20). Αν γράψουμε Ή, περνάει κάθε αριθμός (αφού κάθε αριθμός είναι ή >= 0 ή <= 20)!',
      badCode: `ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  ΔΙΑΒΑΣΕ β\nΜΕΧΡΙΣ_ΟΤΟΥ β >= 0 Ή β <= 20`,
      goodCode: `ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  ΔΙΑΒΑΣΕ β\nΜΕΧΡΙΣ_ΟΤΟΥ (β >= 0) ΚΑΙ (β <= 20)`,
    },
  ],
};

const FOR_LOOP_UNIT: UnitContent = {
  id: 'for-loop',
  shortTitle: 'Δομή ΓΙΑ',
  title: 'Η Δομή Επανάληψης ΓΙΑ στη ΓΛΩΣΣΑ',
  subtitle:
    'Σύνταξη ΓΙΑ <μετρητής> ΑΠΟ <αρχή> ΜΕΧΡΙ <τέλος> [ΜΕ_ΒΗΜΑ <βήμα>], αυτόματη ενημέρωση μετρητή, τύπος πλήθους επαναλήψεων και αρνητικό βήμα.',
  syntaxTitle: '1. Γενική Σύνταξη & Αυτόματη Λειτουργία',
  syntaxCode: `ΓΙΑ <μετρητής> ΑΠΟ <τιμή1> ΜΕΧΡΙ <τιμή2> [ΜΕ_ΒΗΜΑ <βήμα>]
   εντολή_1
   εντολή_2
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Η δομή ΓΙΑ χρησιμοποιείται όταν γνωρίζουμε εκ των προτέρων το πλήθος των επαναλήψεων. Ο μετρητής αρχικοποιείται στην <τιμή1>, ελέγχεται πριν από κάθε επανάληψη (βρόχος προελέγχου) και μεταβάλλεται αυτόματα κατά <βήμα> (προεπιλογή +1) στο ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ.',
  secondaryTheory: {
    title: '2. Βασικοί Κανόνες & Τύπος Επαναλήψεων της ΓΙΑ',
    headers: ['Κανόνας', 'Μορφή / Τύπος', 'Παρατήρηση Εξετάσεων'],
    rows: [
      {
        cells: [
          'Προεπιλεγμένο βήμα',
          'ΜΕ_ΒΗΜΑ 1',
          'Αν παραλειφθεί το ΜΕ_ΒΗΜΑ, ο μετρητής αυξάνεται κατά +1 σε κάθε επανάληψη.',
        ],
        monoColumns: [1],
      },
      {
        cells: [
          'Τύπος πλήθους επαναλήψεων',
          'Α_Μ((τιμή2 - τιμή1) / βήμα) + 1',
          'Ισχύει όταν (τιμή2 - τιμή1) και βήμα έχουν ίδιο πρόσημο (ή είναι 0)· αλλιώς 0 επαναλήψεις (ισχύει και για αρνητικό ακέραιο βήμα· στη ΓΛΩΣΣΑ ο μετρητής, τα όρια και το βήμα είναι αυστηρά ακέραια).',
        ],
        monoColumns: [1],
      },
      {
        cells: [
          'Αρνητικό βήμα (φθίνουσα πορεία)',
          'ΜΕ_ΒΗΜΑ -1 (ή -2, ...)',
          'Όταν βήμα < 0, ο έλεγχος γίνεται i >= τιμή2 και απαιτείται τιμή1 >= τιμή2 για εκτέλεση.',
        ],
        monoColumns: [1],
      },
      {
        cells: [
          'Τιμή μετρητή μετά τον βρόχο',
          'Πρώτη τιμή εκτός ορίου (π.χ. i = 11 για 1..10 με βήμα 1 ή 2)',
          'Μετά το ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ ο μετρητής κρατά την 1η τιμή που ξεπέρασε το τιμή2 (όχι απαραίτητα τιμή2 + βήμα αν το βήμα > 1). Απαγορεύεται η μεταβολή του ΜΕΣΑ στον βρόχο.',
        ],
      },
      {
        cells: [
          'Εμφωλευμένοι βρόχοι ΓΙΑ',
          'Ξεχωριστοί μετρητές (i, j)',
          'Απαγορεύεται ο ίδιος μετρητής· ο εσωτερικός βρόχος κλείνει υποχρεωτικά πριν τον εξωτερικό.',
        ],
        monoColumns: [1],
      },
    ],
  },
  examples: [
    {
      id: 'for-sum-1-to-n',
      title: 'Άθροισμα 1 έως ν',
      summary: 'Κλασικό άθροισμα από 1 έως ν με αυτόματο βήμα +1 (και περίπτωση ν = 0 με 0 επαναλήψεις).',
      inputsSpec: [{ name: 'ν', min: 0, max: 5, step: 1 }],
      presets: [
        { label: 'ν = 4', values: { ν: 4 } },
        { label: 'ν = 5', values: { ν: 5 } },
        { label: 'ν = 0', values: { ν: 0 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Άθροισμα_ΓΙΑ',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: ν, i, άθρ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ ν',
        '  άθρ ← 0',
        '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν',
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
        stepBox: 'i ← i + 1 (αυτόματα)',
        stepShape: 'rect',
        out: 'ΓΡΑΨΕ άθρ',
      },
      loopConversions: [
        {
          targetLoop: 'ΟΣΟ',
          title: 'Ισοδύναμο με Δομή ΟΣΟ',
          lines: [
            'ΠΡΟΓΡΑΜΜΑ Άθροισμα_ΟΣΟ',
            'ΜΕΤΑΒΛΗΤΕΣ',
            '  ΑΚΕΡΑΙΕΣ: ν, i, άθρ',
            'ΑΡΧΗ',
            '  ΔΙΑΒΑΣΕ ν',
            '  άθρ ← 0',
            '  i ← 1',
            '  ΟΣΟ i <= ν ΕΠΑΝΑΛΑΒΕ',
            '    άθρ ← άθρ + i',
            '    i ← i + 1',
            '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
            '  ΓΡΑΨΕ άθρ',
            'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
          ],
          note: 'Κάθε δομή ΓΙΑ (με θετικό βήμα) μετατρέπεται άμεσα σε ΟΣΟ προσθέτοντας ρητά την αρχικοποίηση i ← 1 πριν τον βρόχο και την εντολή i ← i + 1 στο τέλος του σώματος.',
          labels: {
            kind: 'while-loop',
            input: 'ΔΙΑΒΑΣΕ ν',
            prepBox: 'άθρ ← 0, i ← 1',
            prepShape: 'rect',
            cond1: 'i <= ν',
            bodyBox: 'άθρ ← άθρ + i',
            bodyShape: 'rect',
            stepBox: 'i ← i + 1',
            stepShape: 'rect',
            out: 'ΓΡΑΨΕ άθρ',
          },
        },
        {
          targetLoop: 'ΜΕΧΡΙΣ_ΟΤΟΥ',
          title: 'Ισοδύναμο με Δομή ΜΕΧΡΙΣ_ΟΤΟΥ',
          lines: [
            'ΠΡΟΓΡΑΜΜΑ Άθροισμα_ΜΕΧΡΙΣ_ΟΤΟΥ',
            'ΜΕΤΑΒΛΗΤΕΣ',
            '  ΑΚΕΡΑΙΕΣ: ν, i, άθρ',
            'ΑΡΧΗ',
            '  ΔΙΑΒΑΣΕ ν',
            '  άθρ ← 0',
            '  i ← 1',
            '  ΑΝ i <= ν ΤΟΤΕ',
            '    ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ',
            '      άθρ ← άθρ + i',
            '      i ← i + 1',
            '    ΜΕΧΡΙΣ_ΟΤΟΥ i > ν',
            '  ΤΕΛΟΣ_ΑΝ',
            '  ΓΡΑΨΕ άθρ',
            'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
          ],
          note: 'Επειδή η ΓΙΑ μπορεί να εκτελεστεί 0 φορές (όταν ν < 1), κατά τη μετατροπή σε ΜΕΧΡΙΣ_ΟΤΟΥ απαιτείται περίβλημα ΑΝ i <= ν ΤΟΤΕ και αντιστροφή της συνθήκης σε i > ν.',
          labels: {
            kind: 'guarded-repeat-loop',
            input: 'ΔΙΑΒΑΣΕ ν',
            prepBox: 'άθρ ← 0, i ← 1',
            prepShape: 'rect',
            guardCond: 'i <= ν',
            bodyBox: 'άθρ ← άθρ + i',
            bodyShape: 'rect',
            stepBox: 'i ← i + 1',
            stepShape: 'rect',
            cond1: 'i > ν',
            out: 'ΓΡΑΨΕ άθρ',
          },
        },
      ],
      buildSteps(values) {
        const n = Math.max(0, Math.min(5, Math.trunc(values.ν ?? 4)));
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
            explanation: 'ΑΡΧΗ: Έναρξη υπολογισμού αθροίσματος με καθορισμένο βρόχο ΓΙΑ.',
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
            explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται το άνω όριο ν = ${n}.`,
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
            explanation: 'άθρ ← 0: Αρχικοποίηση αθροιστή. Ακολουθεί η ανάθεση i ← 1 από τη ΓΙΑ.',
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
            path: fromLoop
              ? [
                  [225, 358],
                  [225, 396],
                  [52, 396],
                  [52, 167],
                  [225, 167],
                  [225, 214],
                ]
              : [
                  [225, 134],
                  [225, 214],
                ],
            vars: { ν: n, i: i, άθρ: sum },
            outputs: [],
            explanation:
              iter === 1
                ? `Αρχικοποίηση i ← 1 & έλεγχος: 1 <= ${n} → ΑΛΗΘΗΣ (1η επανάληψη).`
                : `Έλεγχος ορίου ΓΙΑ: ${i} <= ${n} → ΑΛΗΘΗΣ (${iter}η επανάληψη).`,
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
            condLabel: `Επαν. ${iter}: Αυτόματο βήμα`,
            path: [
              [225, 298],
              [225, 358],
            ],
            vars: { ν: n, i: i + 1, άθρ: sum },
            outputs: [],
            explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Ο μετρητής i αυξάνεται αυτόματα κατά +1 σε ${i + 1}.`,
          });

          fromLoop = true;
        }

        steps.push({
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop
            ? [
                [225, 358],
                [225, 396],
                [52, 396],
                [52, 167],
                [225, 167],
                [225, 214],
              ]
            : [
                [225, 134],
                [225, 214],
              ],
          vars: { ν: n, i: i, άθρ: sum },
          outputs: [],
          explanation: `Έλεγχος ορίου ΓΙΑ: ${i} <= ${n} → ΨΕΥΔΗΣ (${
            iter === 0 ? '0 επαναλήψεις' : `έξοδος μετά από ${iter} επαναλήψεις`
          }).`,
        });

        steps.push({
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [
            [225, 214],
            [398, 214],
            [398, 418],
            [225, 418],
            [225, 458],
          ],
          vars: { ν: n, i: i, άθρ: sum },
          outputs: [String(sum)],
          explanation: `ΓΡΑΨΕ άθρ: Εμφανίζεται το άθροισμα ${sum}.`,
        });

        steps.push({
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
        });

        return steps;
      },
    },
    {
      id: 'for-even-step2',
      title: 'Άρτιοι με ΜΕ_ΒΗΜΑ 2',
      summary: 'Άθροισμα αρτίων από 2 έως ν με βήμα +2 και παρακολούθηση του ορίου σε περιττό ν.',
      inputsSpec: [{ name: 'ν', min: 1, max: 10, step: 1 }],
      presets: [
        { label: 'ν = 8', values: { ν: 8 } },
        { label: 'ν = 7', values: { ν: 7 } },
        { label: 'ν = 1', values: { ν: 1 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Άρτιοι_ΜΕ_ΒΗΜΑ_2',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: ν, i, άθρ',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ ν',
        '  άθρ ← 0',
        '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ ν ΜΕ_ΒΗΜΑ 2',
        '    άθρ ← άθρ + i',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '  ΓΡΑΨΕ άθρ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'for-loop',
        input: 'ΔΙΑΒΑΣΕ ν',
        prepBox: 'άθρ ← 0, i ← 2',
        prepShape: 'rect',
        cond1: 'i <= ν',
        bodyBox: 'άθρ ← άθρ + i',
        bodyShape: 'rect',
        stepBox: 'i ← i + 2 (ΜΕ_ΒΗΜΑ 2)',
        stepShape: 'rect',
        out: 'ΓΡΑΨΕ άθρ',
      },
      buildSteps(values) {
        const n = Math.max(1, Math.min(10, Math.trunc(values.ν ?? 8)));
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
            explanation: 'ΑΡΧΗ: Έναρξη πρόσθεσης άρτιων αριθμών από 2 έως ν.',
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
            explanation: 'άθρ ← 0: Αρχικοποιούμε το άθροισμα. Στη ΓΙΑ ο μετρητής ξεκινά από 2.',
          },
        ];

        let iter = 0;
        let fromLoop = false;
        let i = 2;

        for (; i <= n; i += 2) {
          iter += 1;
          steps.push({
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-cond',
            condLabel: `Επαν. ${iter}: ΑΛΗΘΗΣ`,
            path: fromLoop
              ? [
                  [225, 358],
                  [225, 396],
                  [52, 396],
                  [52, 167],
                  [225, 167],
                  [225, 214],
                ]
              : [
                  [225, 134],
                  [225, 214],
                ],
            vars: { ν: n, i: i, άθρ: sum },
            outputs: [],
            explanation: `Έλεγχος ορίου: ${i} <= ${n} → ΑΛΗΘΗΣ (${iter}η επανάληψη).`,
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
            explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Με ΜΕ_ΒΗΜΑ 2 ο μετρητής γίνεται i ← ${i} + 2 = ${i + 2}.`,
          });

          fromLoop = true;
        }

        steps.push({
          lineIndex: 6,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop
            ? [
                [225, 358],
                [225, 396],
                [52, 396],
                [52, 167],
                [225, 167],
                [225, 214],
              ]
            : [
                [225, 134],
                [225, 214],
              ],
          vars: { ν: n, i: i, άθρ: sum },
          outputs: [],
          explanation: `Έλεγχος ορίου: ${i} <= ${n} → ΨΕΥΔΗΣ (τέλος βρόχου μετά από ${iter} επαναλήψεις).`,
        });

        steps.push({
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [
            [225, 214],
            [398, 214],
            [398, 418],
            [225, 418],
            [225, 458],
          ],
          vars: { ν: n, i: i, άθρ: sum },
          outputs: [String(sum)],
          explanation: `ΓΡΑΨΕ άθρ: Το άθροισμα των αρτίων έως το ${n} είναι ${sum}.`,
        });

        steps.push({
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
        });

        return steps;
      },
    },
    {
      id: 'for-countdown',
      title: 'Αντίστροφη Μέτρηση (ΜΕ_ΒΗΜΑ -1)',
      summary: 'Φθίνουσα επανάληψη με αρνητικό βήμα -1, όπου ο έλεγχος τερματισμού είναι i >= 1.',
      inputsSpec: [{ name: 'ν', min: 0, max: 5, step: 1 }],
      presets: [
        { label: 'ν = 4', values: { ν: 4 } },
        { label: 'ν = 3', values: { ν: 3 } },
        { label: 'ν = 0', values: { ν: 0 } },
      ],
      lines: [
        'ΠΡΟΓΡΑΜΜΑ Αντίστροφη_Μέτρηση',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: ν, i',
        'ΑΡΧΗ',
        '  ΔΙΑΒΑΣΕ ν',
        '  ΓΙΑ i ΑΠΟ ν ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -1',
        '    ΓΡΑΨΕ i',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        "  ΓΡΑΨΕ 'Τέλος!'",
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ],
      labels: {
        kind: 'for-loop',
        input: 'ΔΙΑΒΑΣΕ ν',
        prepBox: 'i ← ν',
        prepShape: 'rect',
        cond1: 'i >= 1',
        bodyBox: 'ΓΡΑΨΕ i',
        bodyShape: 'parallelogram',
        stepBox: 'i ← i - 1 (ΜΕ_ΒΗΜΑ -1)',
        stepShape: 'rect',
        out: "ΓΡΑΨΕ 'Τέλος!'",
      },
      buildSteps(values) {
        const n = Math.max(0, Math.min(5, Math.trunc(values.ν ?? 4)));
        const printed: string[] = [];

        const steps: SimStep[] = [
          {
            lineIndex: 3,
            stateKind: 'neutral',
            activeNodeId: 'node-start',
            condLabel: 'Συνθήκη: Αναμονή',
            path: [[225, 24]],
            vars: { ν: '?', i: '?' },
            outputs: [],
            explanation: 'ΑΡΧΗ: Έναρξη αντίστροφης μέτρησης από ν έως 1.',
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
            explanation: `ΔΙΑΒΑΣΕ ν: Αφετηρία μέτρησης ν = ${n}.`,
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
            vars: { ν: n, i: n },
            outputs: [],
            explanation: `i ← ${n}: Ο μετρητής παίρνει την αρχική τιμή ν = ${n}.`,
          },
        ];

        let iter = 0;
        let fromLoop = false;
        let i = n;

        for (; i >= 1; i -= 1) {
          iter += 1;
          steps.push({
            lineIndex: 5,
            stateKind: 'true',
            activeNodeId: 'node-cond',
            condLabel: `Επαν. ${iter}: ΑΛΗΘΗΣ`,
            path: fromLoop
              ? [
                  [225, 358],
                  [225, 396],
                  [52, 396],
                  [52, 167],
                  [225, 167],
                  [225, 214],
                ]
              : [
                  [225, 134],
                  [225, 214],
                ],
            vars: { ν: n, i: i },
            outputs: [...printed],
            explanation: `Αρνητικό βήμα (-1) → έλεγχος i >= 1: ${i} >= 1 → ΑΛΗΘΗΣ.`,
          });

          printed.push(String(i));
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
            outputs: [...printed],
            explanation: `ΓΡΑΨΕ i: Εμφανίζεται το ${i}.`,
          });

          steps.push({
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-step',
            condLabel: `Επαν. ${iter}: ΜΕ_ΒΗΜΑ -1`,
            path: [
              [225, 298],
              [225, 358],
            ],
            vars: { ν: n, i: i - 1 },
            outputs: [...printed],
            explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Ο μετρητής μειώνεται κατά 1 σε ${i - 1}.`,
          });

          fromLoop = true;
        }

        steps.push({
          lineIndex: 5,
          stateKind: 'false',
          activeNodeId: 'node-cond',
          condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
          path: fromLoop
            ? [
                [225, 358],
                [225, 396],
                [52, 396],
                [52, 167],
                [225, 167],
                [225, 214],
              ]
            : [
                [225, 134],
                [225, 214],
              ],
          vars: { ν: n, i: i },
          outputs: [...printed],
          explanation: `Έλεγχος i >= 1: ${i} >= 1 → ΨΕΥΔΗΣ (${
            iter === 0 ? '0 επαναλήψεις γιατί ν < 1 με αρνητικό βήμα' : 'έξοδος από τον βρόχο'
          }).`,
        });

        printed.push('Τέλος!');
        steps.push({
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος Βρόχου',
          path: [
            [225, 214],
            [398, 214],
            [398, 418],
            [225, 418],
            [225, 458],
          ],
          vars: { ν: n, i: i },
          outputs: [...printed],
          explanation: "ΓΡΑΨΕ 'Τέλος!': Εμφανίζεται το τελικό μήνυμα.",
        });

        steps.push({
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [225, 458],
            [225, 508],
          ],
          vars: { ν: n, i: i },
          outputs: [...printed],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
        });

        return steps;
      },
    },
    ...EXTRA_FOR_LOOP_EXAMPLES,
  ],
  traps: [
    {
      title: 'Παγίδα 1: Μεταβολή του μετρητή μέσα στο σώμα της ΓΙΑ',
      description:
        'Στη ΓΛΩΣΣΑ απαγορεύεται να αλλάζουμε την τιμή της μεταβλητής-μετρητή (π.χ. i ← i + 1) μέσα στον βρόχο ΓΙΑ· την αυξομείωση την κάνει αυτόματα η δομή στο ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ.',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 10\n  ΓΡΑΨΕ i\n  i ← i + 1\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 10\n  ΓΡΑΨΕ i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: Φθίνουσα επανάληψη χωρίς αρνητικό ΜΕ_ΒΗΜΑ',
      description:
        'Αν η αρχική τιμή είναι μεγαλύτερη από την τελική (π.χ. ΑΠΟ 10 ΜΕΧΡΙ 1) χωρίς ΜΕ_ΒΗΜΑ -1, το προεπιλεγμένο βήμα είναι +1, οπότε ο βρόχος εκτελείται 0 φορές!',
      badCode: `ΓΙΑ i ΑΠΟ 10 ΜΕΧΡΙ 1\n  ΓΡΑΨΕ i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ  ! 0 επαναλήψεις`,
      goodCode: `ΓΙΑ i ΑΠΟ 10 ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -1\n  ΓΡΑΨΕ i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 3: Λάθος δεσμευμένη λέξη κλεισίματος (ΤΕΛΟΣ_ΓΙΑ)',
      description:
        'Όπως η ΟΣΟ, έτσι και η ΓΙΑ κλείνει υποχρεωτικά με ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (με κάτω παύλα) και ποτέ με ΤΕΛΟΣ_ΓΙΑ.',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5\n  άθρ ← άθρ + i\nΤΕΛΟΣ_ΓΙΑ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5\n  άθρ ← άθρ + i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 4: Σύγχυση του ΜΕΧΡΙ της ΓΙΑ με το ΜΕΧΡΙΣ_ΟΤΟΥ',
      description:
        'Στη δομή ΓΙΑ γράφουμε «ΑΠΟ α ΜΕΧΡΙ β», ενώ ο βρόχος μετελέγχου λέγεται «ΜΕΧΡΙΣ_ΟΤΟΥ». Προσοχή στην ιχνηλάτηση: μετά το τέλος του βρόχου, ο μετρητής i έχει την 1η τιμή που ξεπέρασε το όριο (π.χ. i = 6 για ΑΠΟ 1 ΜΕΧΡΙ 5).',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙΣ_ΟΤΟΥ 5\n  ΓΡΑΨΕ i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5\n  ΓΡΑΨΕ i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 5: Μηδενικό βήμα (ΜΕ_ΒΗΜΑ 0) ή κοινός μετρητής σε εμφώλευση',
      description:
        'Απαγορεύεται βήμα = 0 (προκαλεί ατέρμονα βρόχο). Επίσης σε εμφωλευμένες ΓΙΑ κάθε βρόχος πρέπει να έχει δικό του μετρητή (π.χ. i εξωτερικός, j εσωτερικός).',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3\n  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4\n    ΓΡΑΨΕ i\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4\n    ΓΡΑΨΕ i, j\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 6: Πραγματικός μετρητής/βήμα & μεταβολή άνω ορίου μέσα στη ΓΙΑ',
      description:
        'Στη ΓΛΩΣΣΑ ο μετρητής, τα όρια και το βήμα της ΓΙΑ είναι αυστηρά ΑΚΕΡΑΙΕΣ τιμές (όχι ΠΡΑΓΜΑΤΙΚΕΣ όπως ΜΕ_ΒΗΜΑ 0.5 — για δεκαδικό βήμα χρησιμοποιούμε ΟΣΟ). Επιπλέον, η τελική τιμή υπολογίζεται ΜΙΑ φορά στην είσοδο του βρόχου, οπότε η αλλαγή της μεταβλητής Ν μέσα στο σώμα ΔΕΝ αλλάζει το πλήθος των επαναλήψεων.',
      badCode: `ΓΙΑ χ ΑΠΟ 1 ΜΕΧΡΙ 5 ΜΕ_ΒΗΜΑ 0.5   ! Λάθος: δεκαδικό βήμα στη ΓΙΑ\n  ΓΡΑΨΕ χ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `χ ← 1\nΟΣΟ χ <= 5 ΕΠΑΝΑΛΑΒΕ               ! Για δεκαδικό βήμα → ΟΣΟ\n  ΓΡΑΨΕ χ\n  χ ← χ + 0.5\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
  ],
};

const ARRAY_BUBBLE_VS_QUICK_UNIT: UnitContent = {
  id: 'array-bubble-vs-quick',
  shortTitle: '3D Φυσαλίδα vs QuickSort',
  title: '3D Φυσαλίδα vs QuickSort',
  subtitle: 'Ζωντανή 3D σύγκριση ταχύτητας και συγκρίσεων Bubble Sort vs QuickSort.',
  syntaxTitle: '',
  syntaxCode: '',
  syntaxDescription: '',
  secondaryTheory: { title: '', headers: [], rows: [] },
  examples: [],
  traps: [],
  embedHtmlPath: 'simulations/bubble-vs-quicksort.html',
};

const ARRAY_SEQ_VS_BIN_UNIT: UnitContent = {
  id: 'array-seq-vs-bin',
  shortTitle: '3D Σειριακή vs Δυαδική',
  title: '3D Σειριακή vs Δυαδική',
  subtitle: 'Ζωντανή 3D σύγκριση Σειριακής και Δυαδικής Αναζήτησης σε ταξινομημένο πίνακα.',
  syntaxTitle: '',
  syntaxCode: '',
  syntaxDescription: '',
  secondaryTheory: { title: '', headers: [], rows: [] },
  examples: [],
  traps: [],
  embedHtmlPath: 'simulations/linear-vs-binary-search.html',
};

function withConversionSteps(unit: UnitContent): UnitContent {
  return {
    ...unit,
    examples: unit.examples.map((ex) => {
      const baseConvs = SELECTION_CONVERSIONS[ex.id] ?? ex.loopConversions;
      const hydrated = attachConversionSteps(ex.id, baseConvs);
      return hydrated ? { ...ex, loopConversions: hydrated } : ex;
    }),
  };
}

export const UNITS_MAP: Record<UnitId, UnitContent> = {
  basics: BASICS_UNIT,
  sequence: SEQUENCE_UNIT,
  'simple-if': SIMPLE_IF_UNIT,
  'compound-if': withConversionSteps(COMPOUND_IF_UNIT),
  'multi-if': withConversionSteps(MULTI_IF_UNIT),
  'nested-if': NESTED_IF_UNIT,
  'select-case': withConversionSteps(SELECT_CASE_UNIT),
  'while-loop': withConversionSteps(WHILE_LOOP_UNIT),
  'repeat-loop': withConversionSteps(REPEAT_LOOP_UNIT),
  'for-loop': withConversionSteps(FOR_LOOP_UNIT),
  'array-traversal': ARRAY_TRAVERSAL_UNIT,
  'array-input': ARRAY_INPUT_UNIT,
  'array-sum': ARRAY_SUM_UNIT,
  'array-avg': ARRAY_AVG_UNIT,
  'array-max': ARRAY_MAX_UNIT,
  'array-min': ARRAY_MIN_UNIT,
  'array-seq-search': ARRAY_SEQ_SEARCH_UNIT,
  'array-bin-search': ARRAY_BIN_SEARCH_UNIT,
  'array-bubble-sort': ARRAY_BUBBLE_SORT_UNIT,
  'array-bubble-vs-quick': ARRAY_BUBBLE_VS_QUICK_UNIT,
  'array-seq-vs-bin': ARRAY_SEQ_VS_BIN_UNIT,
  'array-stack': ARRAY_STACK_UNIT,
  'array-queue': ARRAY_QUEUE_UNIT,
  'matrix-traversal': MATRIX_TRAVERSAL_UNIT,
  'matrix-input': MATRIX_INPUT_UNIT,
  'matrix-sum': MATRIX_SUM_UNIT,
  'matrix-avg': MATRIX_AVG_UNIT,
  'matrix-max': MATRIX_MAX_UNIT,
  'matrix-min': MATRIX_MIN_UNIT,
  'matrix-row-swap': MATRIX_ROW_SWAP_UNIT,
  'matrix-bubble-sort': MATRIX_BUBBLE_SORT_UNIT,
  'sub-functions': SUB_FUNCTIONS_UNIT,
  'sub-procedures': SUB_PROCEDURES_UNIT,
  'ds-lists': DS_LISTS_UNIT,
  'ds-trees': DS_TREES_UNIT,
  'ds-graphs': DS_GRAPHS_UNIT,
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...BASICS_QUIZZES,
  // Δομή Ακολουθίας (24 ερωτήσεις — πιλοτικό σετ)
  {
    id: 'seq-q1',
    unitId: 'sequence',
    level: 'basic',
    question: '1. Τι θα εμφανίσει στην οθόνη το παρακάτω τμήμα κώδικα στη ΓΛΩΣΣΑ;',
    code: 'τιμήΑ ← 12\nτιμήΒ ← 25\nτιμήΑ ← τιμήΒ\nτιμήΒ ← τιμήΑ\nΓΡΑΨΕ τιμήΑ, τιμήΒ',
    options: ['25  12', '25  25', '12  12', '12  25'],
    correctIndex: 1,
    feedback:
      'Χωρίς βοηθητική μεταβλητή, η εντολή τιμήΑ ← τιμήΒ αντικαθιστά το 12 με 25 και στη συνέχεια η τιμήΒ ← τιμήΑ αντιγράφει πάλι το 25.',
  },
  {
    id: 'seq-q2',
    unitId: 'sequence',
    level: 'basic',
    question: '2. Ποια είναι η τιμή της αριθμητικής έκφρασης: 23 DIV 6 + 23 MOD 6 ;',
    options: ['8', '3.83', '11', '7'],
    correctIndex: 0,
    feedback: '23 DIV 6 = 3 (ακέραιο πηλίκο) και 23 MOD 6 = 5 (ακέραιο υπόλοιπο). Άρα 3 + 5 = 8.',
  },
  {
    id: 'seq-q3',
    unitId: 'sequence',
    level: 'basic',
    question: '3. Ποια από τις παρακάτω εντολές εκχώρησης είναι ΣΥΝΤΑΚΤΙΚΑ ΟΡΘΗ στη ΓΛΩΣΣΑ;',
    options: [
      'σύνολο + 5 ← 20',
      '20 ← σύνολο',
      'σύνολο ← σύνολο + 5',
      'σύνολο = σύνολο + 5',
    ],
    correctIndex: 2,
    feedback:
      'Αριστερά από το βέλος εκχώρησης ← επιτρέπεται μόνο το όνομα μίας μεταβλητής, ενώ δεξιά οποιαδήποτε έκφραση.',
  },
  {
    id: 'seq-q4',
    unitId: 'sequence',
    level: 'advanced',
    question: '4. Τι θα εμφανίσει στην οθόνη ο παρακάτω αλγόριθμος για είσοδο κωδικός = 539 ;',
    code: 'ΔΙΑΒΑΣΕ κωδικός\nεκατ ← κωδικός DIV 100\nδεκ ← (κωδικός MOD 100) DIV 10\nμον ← κωδικός MOD 10\nΓΡΑΨΕ εκατ + δεκ + μον',
    options: ['539', '12', '135', '17'],
    correctIndex: 3,
    feedback:
      'Απομονώνει τα ψηφία του τριψήφιου 539: εκατ = 5, δεκ = 3, μον = 9. Το άθροισμα 5 + 3 + 9 ισούται με 17.',
  },
  {
    id: 'seq-q5',
    unitId: 'sequence',
    level: 'basic',
    question: '5. Ποια είναι η τιμή της έκφρασης: 4 + 2 * 3 ^ 2 ;',
    options: ['54', '40', '22', '324'],
    correctIndex: 2,
    feedback:
      'Λόγω προτεραιότητας τελεστών: πρώτα η δύναμη 3 ^ 2 = 9, μετά 2 * 9 = 18 και τέλος 4 + 18 = 22.',
  },
  {
    id: 'seq-q6',
    unitId: 'sequence',
    level: 'basic',
    question:
      '6. Τι ισχύει στη ΓΛΩΣΣΑ για την έκφραση «12.5 MOD 2»;',
    options: [
      'Επιστρέφει την πραγματική τιμή 0.5',
      'Είναι άκυρη, γιατί ο MOD δέχεται μόνο ακεραίους',
      'Επιστρέφει την ακέραιη τιμή 1',
      'Επιστρέφει 0 στρογγυλοποιώντας το 12.5 σε 12',
    ],
    correctIndex: 1,
    feedback:
      'Οι τελεστές DIV και MOD στη ΓΛΩΣΣΑ ορίζονται αποκλειστικά για ακέραιους αριθμούς (τύπου ΑΚΕΡΑΙΑ), ποτέ για πραγματικούς όπως το 12.5.',
  },
  {
    id: 'seq-q7',
    unitId: 'sequence',
    level: 'advanced',
    question: '7. Τι θα εμφανίσει στην οθόνη το παρακάτω τμήμα κώδικα;',
    code: 'χ ← 11\nψ ← 4\nχ ← χ + ψ\nψ ← χ - ψ\nχ ← χ - ψ\nΓΡΑΨΕ χ, ψ',
    options: ['4  11', '11  4', '15  11', '7  4'],
    correctIndex: 0,
    feedback:
      'Αριθμητική αντιμετάθεση: το χ γίνεται 15, μετά το ψ γίνεται 15 - 4 = 11 και τέλος το χ γίνεται 15 - 11 = 4. Άρα τυπώνει 4 και 11.',
  },
  {
    id: 'seq-q8',
    unitId: 'sequence',
    level: 'basic',
    question: '8. Ποια από τις παρακάτω εντολές εισόδου στη ΓΛΩΣΣΑ περιέχει συντακτικό λάθος;',
    options: [
      'ΔΙΑΒΑΣΕ μάζα',
      'ΔΙΑΒΑΣΕ μήκος, πλάτος, ύψος',
      "ΔΙΑΒΑΣΕ 'Πληκτρολόγησε τιμή:', ποσό",
      'ΔΙΑΒΑΣΕ ηλικία',
    ],
    correctIndex: 2,
    feedback:
      'Η εντολή ΔΙΑΒΑΣΕ δέχεται μόνο ονόματα μεταβλητών χωρισμένα με κόμμα και ΠΟΤΕ μηνύματα/σταθερές.',
  },
  {
    id: 'seq-q9',
    unitId: 'sequence',
    level: 'basic',
    question:
      '9. Σε ένα διάγραμμα ροής, ποιο σχήμα χρησιμοποιείται για την εντολή εκχώρησης «εμβαδόν ← πλευρά ^ 2»;',
    options: ['Ρόμβος', 'Έλλειψη', 'Παραλληλόγραμμο', 'Ορθογώνιο'],
    correctIndex: 3,
    feedback:
      'Το ορθογώνιο αναπαριστά υπολογισμούς και εντολές εκχώρησης, ενώ το παραλληλόγραμμο χρησιμοποιείται για είσοδο/έξοδο.',
  },
  {
    id: 'seq-q10',
    unitId: 'sequence',
    level: 'basic',
    question:
      '10. Πόσες φορές εκτελείται κάθε εντολή σε έναν αλγόριθμο που αποτελείται αποκλειστικά από Δομή Ακολουθίας;',
    options: [
      'Ακριβώς μία φορά (1)',
      'Καμία ή μία φορά (0 ή 1)',
      'Όσες φορές ορίζει ο χρήστης',
      'Τουλάχιστον δύο φορές',
    ],
    correctIndex: 0,
    feedback:
      'Στη δομή ακολουθίας δεν υπάρχουν συνθήκες ή βρόχοι, οπότε όλες οι εντολές εκτελούνται σειριακά ακριβώς μία φορά.',
  },
  {
    id: 'seq-q11',
    unitId: 'sequence',
    level: 'advanced',
    question:
      '11. Ποιο είναι το αποτέλεσμα της λογικής έκφρασης: ΨΕΥΔΗΣ Ή ΟΧΙ ΨΕΥΔΗΣ ΚΑΙ ΨΕΥΔΗΣ στη ΓΛΩΣΣΑ;',
    options: ['ΑΛΗΘΗΣ', 'ΨΕΥΔΗΣ', 'Συντακτικό λάθος', 'Εξαρτάται από τις μεταβλητές'],
    correctIndex: 1,
    feedback:
      'Με προτεραιότητα ΟΧΙ > ΚΑΙ > Ή: πρώτα ΟΧΙ ΨΕΥΔΗΣ → ΑΛΗΘΗΣ, έπειτα ΑΛΗΘΗΣ ΚΑΙ ΨΕΥΔΗΣ → ΨΕΥΔΗΣ και τέλος ΨΕΥΔΗΣ Ή ΨΕΥΔΗΣ → ΨΕΥΔΗΣ.',
  },
  {
    id: 'seq-q12',
    unitId: 'sequence',
    level: 'advanced',
    question: '12. Ποια από τις παρακάτω εκφράσεις είναι ΣΥΝΤΑΚΤΙΚΑ ΟΡΘΗ στη ΓΛΩΣΣΑ;',
    options: [
      'αποτέλεσμα ← χ / -2',
      'ΑΝ 5 < τιμή < 15 ΤΟΤΕ',
      "ΤΥΠΩΣΕ 'Κόστος:', τελικό",
      'αποτέλεσμα ← χ / (-2)',
    ],
    correctIndex: 3,
    feedback:
      'Απαγορεύονται δύο τελεστές στη σειρά (χ / -2), οι αλυσιδωτές ανισότητες (5 < τιμή < 15) και η λέξη ΤΥΠΩΣΕ. Το χ / (-2) είναι σωστό.',
  },
  {
    id: 'seq-q13',
    unitId: 'sequence',
    level: 'basic',
    question: '13. Ποιο είναι το αποτέλεσμα της έκφρασης στη ΓΛΩΣΣΑ: 9 / 2 + 9 DIV 4 ;',
    options: ['6.5', '6', '6.25', '7'],
    correctIndex: 0,
    feedback:
      'Ο τελεστής / εκτελεί κανονική (πραγματική) διαίρεση (9 / 2 = 4.5), ενώ ο DIV ακέραια (9 DIV 4 = 2). Άρα 4.5 + 2 = 6.5.',
  },
  {
    id: 'seq-q14',
    unitId: 'sequence',
    level: 'basic',
    question: '14. Τι θα εμφανίσει στην οθόνη το παρακάτω τμήμα κώδικα;',
    code: 'δ ← 6\nε ← 20\nδ ← δ + 4\nε ← ε - δ\nΓΡΑΨΕ δ, ε',
    options: ['6  14', '10  14', '10  10', '6  20'],
    correctIndex: 2,
    feedback:
      'Η μεταβλητή δ γίνεται πρώτα 6 + 4 = 10. Στην επόμενη εντολή χρησιμοποιείται η νέα τιμή της δ, οπότε ε ← 20 - 10 = 10.',
  },
  {
    id: 'seq-q15',
    unitId: 'sequence',
    level: 'basic',
    question:
      '15. Ποια εντολή εξόδου εκτυπώνει στη ΓΛΩΣΣΑ το κείμενο «Μέσος όρος:» και αμέσως μετά την τιμή της μεταβλητής μ_όρος;',
    options: [
      "ΓΡΑΨΕ 'Μέσος όρος:', μ_όρος",
      "ΓΡΑΨΕ 'Μέσος όρος:', 'μ_όρος'",
      'ΓΡΑΨΕ Μέσος όρος:, μ_όρος',
      "ΕΚΤΥΠΩΣΕ 'Μέσος όρος:', μ_όρος",
    ],
    correctIndex: 0,
    feedback:
      "Τα σταθερά μηνύματα μπαίνουν σε απλά εισαγωγικά ('Μέσος όρος:'), ενώ τα ονόματα μεταβλητών γράφονται χωρίς εισαγωγικά, χωρισμένα με κόμμα.",
  },
  {
    id: 'seq-q16',
    unitId: 'sequence',
    level: 'basic',
    question: '16. Τι θα εμφανίσει η παρακάτω ακολουθία εντολών για είσοδο δ = 195 ;',
    code: 'ΔΙΑΒΑΣΕ δ\nλεπτά ← δ DIV 60\nδευτ ← δ MOD 60\nΓΡΑΨΕ λεπτά, δευτ',
    options: ['1  95', '3  15', '3  25', '15  3'],
    correctIndex: 1,
    feedback:
      'Μετατρέπει δευτερόλεπτα σε λεπτά και υπόλοιπα δευτερόλεπτα: 195 DIV 60 = 3 λεπτά και 195 MOD 60 = 15 δευτερόλεπτα.',
  },
  {
    id: 'seq-q17',
    unitId: 'sequence',
    level: 'advanced',
    question: '17. Ποια είναι η τιμή της έκφρασης: Α_Τ(4 - 11) + Τ_Ρ(25) * 3 ;',
    options: ['36', '12', '8', '22'],
    correctIndex: 3,
    feedback:
      'Η Α_Τ(-7) δίνει την απόλυτη τιμή 7 και η Τ_Ρ(25) την τετραγωνική ρίζα 5. Με προτεραιότητα στον πολλαπλασιασμό: 7 + 5 * 3 = 22.',
  },
  {
    id: 'seq-q18',
    unitId: 'sequence',
    level: 'advanced',
    question: '18. Ποια είναι η τιμή της μεταβλητής π μετά την εκτέλεση των παρακάτω εντολών;',
    code: 'ν ← 14\nδ ← 4\nπ ← Α_Μ(ν / δ) + (ν MOD δ)',
    options: ['5', '5.5', '6', '1'],
    correctIndex: 0,
    feedback:
      'Η Α_Μ(14 / 4) κρατά το ακέραιο μέρος του 3,5, δηλαδή 3, ενώ 14 MOD 4 = 2. Άρα π = 3 + 2 = 5.',
  },
  {
    id: 'seq-q19',
    unitId: 'sequence',
    level: 'advanced',
    question:
      '19. Ποια από τις παρακάτω σειρές εντολών ΔΕΝ ανταλλάσσει σωστά τις τιμές των μεταβλητών τιμή1 και τιμή2;',
    options: [
      'βοηθ ← τιμή1\nτιμή1 ← τιμή2\nτιμή2 ← βοηθ',
      'βοηθ ← τιμή2\nτιμή2 ← τιμή1\nτιμή1 ← βοηθ',
      'βοηθ ← τιμή1\nτιμή2 ← τιμή1\nτιμή1 ← βοηθ',
      'τιμή1 ← τιμή1 + τιμή2\nτιμή2 ← τιμή1 - τιμή2\nτιμή1 ← τιμή1 - τιμή2',
    ],
    correctIndex: 2,
    feedback:
      'Στην ακολουθία «βοηθ ← τιμή1 / τιμή2 ← τιμή1 / τιμή1 ← βοηθ», η εντολή τιμή2 ← τιμή1 σβήνει την αρχική τιμή της τιμή2 πριν αποθηκευτεί, οπότε και οι δύο μεταβλητές μένουν με την τιμή της τιμή1.',
  },
  {
    id: 'seq-q20',
    unitId: 'sequence',
    level: 'advanced',
    question: '20. Τι θα εμφανίσει το παρακάτω τμήμα κώδικα για είσοδο αριθμός = 38 ;',
    code: 'ΔΙΑΒΑΣΕ αριθμός\nδεκ ← αριθμός DIV 10\nμον ← αριθμός MOD 10\nαντίστροφος ← μον * 10 + δεκ\nΓΡΑΨΕ αντίστροφος - αριθμός',
    options: ['83', '11', '-45', '45'],
    correctIndex: 3,
    feedback:
      'Ο αλγόριθμος αντιστρέφει τα ψηφία του 38 σχηματίζοντας το 83 και στη συνέχεια εκτυπώνει τη διαφορά 83 - 38 = 45.',
  },
  {
    id: 'seq-q21',
    unitId: 'sequence',
    level: 'advanced',
    question:
      '21. Σε ένα πρόγραμμα δηλώνεται ΣΤΑΘΕΡΕΣ ΕΚΠΤΩΣΗ = 0.15. Ποια από τις παρακάτω εντολές στο τμήμα ΑΡΧΗ είναι ΛΑΝΘΑΣΜΕΝΗ;',
    options: [
      'τελική ← αρχική * (1 - ΕΚΠΤΩΣΗ)',
      'ΓΡΑΨΕ ΕΚΠΤΩΣΗ * 100',
      'ΕΚΠΤΩΣΗ ← 0.20',
      'όφελος ← αρχική * ΕΚΠΤΩΣΗ',
    ],
    correctIndex: 2,
    feedback:
      'Οι σταθερές δεν μπορούν να αλλάξουν τιμή κατά την εκτέλεση, οπότε δεν επιτρέπεται να βρίσκονται αριστερά από το βέλος εκχώρησης ←.',
  },
  {
    id: 'seq-q22',
    unitId: 'sequence',
    level: 'advanced',
    question: '22. Ποια είναι η τιμή της έκφρασης: 29 MOD (3 ^ 2 - 2) * 3 ;',
    options: ['8', '3', '1', '21'],
    correctIndex: 1,
    feedback:
      'Πρώτα υπολογίζεται η παρένθεση (9 - 2 = 7). Έπειτα οι τελεστές MOD και * έχουν ίδια προτεραιότητα και εκτελούνται από αριστερά προς τα δεξιά: (29 MOD 7) * 3 = 1 * 3 = 3.',
  },
  {
    id: 'seq-q23',
    unitId: 'sequence',
    level: 'advanced',
    question:
      '23. Σε ένα πρόγραμμα στη ΓΛΩΣΣΑ που περιέχει και σταθερές και μεταβλητές, ποια είναι η υποχρεωτική σειρά των τμημάτων;',
    options: [
      'ΠΡΟΓΡΑΜΜΑ → ΜΕΤΑΒΛΗΤΕΣ → ΣΤΑΘΕΡΕΣ → ΑΡΧΗ',
      'ΠΡΟΓΡΑΜΜΑ → ΣΤΑΘΕΡΕΣ → ΜΕΤΑΒΛΗΤΕΣ → ΑΡΧΗ',
      'ΣΤΑΘΕΡΕΣ → ΠΡΟΓΡΑΜΜΑ → ΜΕΤΑΒΛΗΤΕΣ → ΑΡΧΗ',
      'ΠΡΟΓΡΑΜΜΑ → ΑΡΧΗ → ΜΕΤΑΒΛΗΤΕΣ → ΣΤΑΘΕΡΕΣ',
    ],
    correctIndex: 1,
    feedback:
      'Η αυστηρή δομή προγράμματος στη ΓΛΩΣΣΑ είναι: ΠΡΟΓΡΑΜΜΑ → (ΣΤΑΘΕΡΕΣ) → (ΜΕΤΑΒΛΗΤΕΣ) → ΑΡΧΗ → εντολές → ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ.',
  },
  {
    id: 'seq-q24',
    unitId: 'sequence',
    level: 'advanced',
    question:
      '24. Ένα εργοστάσιο συσκευάζει ω αυγά πρώτα σε θήκες των 30 θέσεων, τα υπόλοιπα σε θήκες των 12 θέσεων και όσα περισσέψουν χύμα. Ποια εντολή λείπει στη γραμμή 4;',
    code: 'ΔΙΑΒΑΣΕ ω\nθ30 ← ω DIV 30\nυπ ← ω MOD 30\n! (γραμμή 4)\nχύμα ← υπ MOD 12',
    options: [
      'θ12 ← ω DIV 12',
      'θ12 ← υπ MOD 12',
      'θ12 ← (ω MOD 12) DIV 30',
      'θ12 ← υπ DIV 12',
    ],
    correctIndex: 3,
    feedback:
      'Αφού γεμίσουν οι 30άρες θήκες, περισσεύουν υπ = ω MOD 30 αυγά. Από αυτά γεμίζουν θ12 ← υπ DIV 12 θήκες των 12 θέσεων.',
  },

  ...SELECTION_QUIZZES,
  ...NESTED_IF_QUIZZES,
  ...LOOP_QUIZZES,
  ...ARRAY_QUIZZES_PART1,
  ...ARRAY_QUIZZES_PART2,
  ...MATRIX_QUIZZES_PART1,
  ...MATRIX_QUIZZES_PART2,
  ...SUBPROGRAM_QUIZZES,
  ...DS_QUIZZES,
];
