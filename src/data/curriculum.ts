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
      { id: 'arr-input', title: 'Καταχώρηση τιμών', unitId: 'array-input', ready: true },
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
      { id: 'mat-input', title: 'Καταχώρηση τιμών', unitId: 'matrix-input', ready: true },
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
  { id: 'ds-trees', title: 'Δέντρα', unitId: 'ds-trees', ready: true },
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
        cells: ['1η (Υψηλότερη)', '( )', 'Παρενθέσεις (από τις εσωτερικές προς τις εξωτερικές)'],
        monoColumns: [1],
      },
      {
        cells: ['2η', '^', 'Ύψωση σε δύναμη (π.χ. 2 ^ 3 = 8 — σε διαδοχικές δυνάμεις βάζουμε πάντα παρενθέσεις, π.χ. 2 ^ (3 ^ 2), λόγω ασάφειας προσεταιριστικότητας)'],
        monoColumns: [1, 2],
      },
      {
        cells: ['3η', '+, - (μοναδιαίο)', 'Πρόσημο αριθμού (π.χ. -α). Απαγορεύεται α * -β -> α * (-β)'],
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
        'Ο τελεστής / εκτελεί πραγματική διαίρεση, ενώ οι DIV (ακέραιο πηλίκο) και MOD (ακέραιο υπόλοιπο) εφαρμόζονται αποκλειστικά σε ακέραιους.',
      badCode: `15 / 4 -> 3.75\n7.5 DIV 2 -> Λάθος`,
      goodCode: `15 DIV 4 -> 3\n15 MOD 4 -> 3`,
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
      badCode: `ψ ← α * -β\nΑΝ 1 <= x <= 10 ΤΟΤΕ`,
      goodCode: `ψ ← α * (-β)\nΑΝ (1 <= x) ΚΑΙ (x <= 10) ΤΟΤΕ`,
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
      badCode: `! Για β = 10:\n! β > 10 είναι Ψευδής\n! άρα πάει στο ΑΛΛΙΩΣ`,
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
      inputsSpec: [{ name: 'κ', min: 1, max: 500, step: 10 }],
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
      inputsSpec: [{ name: 'κ', min: 1, max: 500, step: 10 }],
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
          'Εύρος τιμών (..) — ΜΟΝΟ ακέραιοι',
          'ΠΕΡΙΠΤΩΣΗ 10..20',
          'Ισχύει ΜΟΝΟ για ακέραια μεταβλητή με ακέραια άκρα: (x >= 10) ΚΑΙ (x <= 20) (όχι πραγματικοί/χαρακτήρες).',
        ],
        monoColumns: [1, 2],
      },
      {
        cells: [
          'Συγκριτικός τελεστής',
          'ΠΕΡΙΠΤΩΣΗ >= 18.5',
          'Επιτρέπονται <, <=, >, >=, <> χωρίς επανάληψη μεταβλητής (κατάλληλο και για πραγματικούς).',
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
      title: 'Παγίδα 5: Ασυμβατότητα τύπου & εύρος (..) μόνο για ακέραιους',
      description:
        'Οι τιμές κάθε ΠΕΡΙΠΤΩΣΗ πρέπει να έχουν τον ίδιο τύπο με την έκφραση, ενώ το εύρος τιμών με τελείες (π.χ. 10..20) επιτρέπεται ΜΟΝΟ για ακέραια μεταβλητή με ακέραια άκρα (όχι πραγματικούς ή χαρακτήρες). Για χαρακτήρες γράφουμε διακριτές τιμές με κόμμα.',
      badCode: `ΕΠΙΛΕΞΕ γράμμα  ! ΧΑΡΑΚΤΗΡΕΣ\n  ΠΕΡΙΠΤΩΣΗ 'Α'..'Γ'  ! Λάθος: .. μόνο για ακέραιους\n    ΓΡΑΨΕ 'Έγκυρο'\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ`,
      goodCode: `ΕΠΙΛΕΞΕ γράμμα  ! ΧΑΡΑΚΤΗΡΕΣ\n  ΠΕΡΙΠΤΩΣΗ 'Α', 'Β', 'Γ'\n    ΓΡΑΨΕ 'Έγκυρο'\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ`,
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
          'Συμπληρωματική συνθήκη',
          'ΟΣΟ A ↔ ΜΕΧΡΙΣ_ΟΤΟΥ ΟΧΙ(A)',
          'Μετατροπή από ΟΣΟ σε ΜΕΧΡΙΣ_ΟΤΟΥ (με >= 1 επανάληψη) αντιστρέφοντας τη συνθήκη (το ΚΑΙ γίνεται Ή, το Ή γίνεται ΚΑΙ).',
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
      summary: 'Κλασικός αλγόριθμος Πανελληνίων: απομόνωση και άθροιση ψηφίων με MOD 10 και DIV 10.',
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
      goodCode: `... \nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΑΝ πλ <> 0 ΤΟΤΕ\n  μο ← σ / πλ\n  ΓΡΑΨΕ μο\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Καμία τιμή'\nΤΕΛΟΣ_ΑΝ`,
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
          note: 'Για ν >= 1 οι δύο βρόχοι είναι ισοδύναμοι. Προσοχή στην οριακή τιμή ν = 0: η ΜΕΧΡΙΣ_ΟΤΟΥ εκτελείται 1 φορά (δίνει άθρ = 1), ενώ η ΟΣΟ ελέγχει πριν το σώμα (i <= ν) και εκτελείται 0 φορές (δίνει σωστά άθρ = 0).',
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
          'Ισχύει όταν (τιμή2 - τιμή1) και βήμα έχουν ίδιο πρόσημο (ή είναι 0)· αλλιώς 0 επαναλήψεις (ισχύει και για αρνητικό/πραγματικό βήμα).',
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
          'Πρώτη τιμή εκτός ορίου (π.χ. τιμή2 + βήμα)',
          'Μετά το ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ ο μετρητής κρατά την 1η τιμή που ξεπέρασε το τιμή2 (π.χ. i = 11 για 1..10). Απαγορεύεται η μεταβολή του ΜΕΣΑ στον βρόχο.',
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
  // Δομή Ακολουθίας (10 ερωτήσεις)
  {
    id: 'seq-q1',
    unitId: 'sequence',
    question: '1. Τι θα εμφανίσει στην οθόνη το παρακάτω τμήμα κώδικα στη ΓΛΩΣΣΑ;',
    code: 'α ← 4\nβ ← 9\nα ← β\nβ ← α\nΓΡΑΨΕ α, β',
    options: ['9  4', '9  9', '4  4', '4  9'],
    correctIndex: 1,
    feedback:
      'Χωρίς βοηθητική μεταβλητή, η εντολή α ← β αντικαθιστά το 4 με 9 και στη συνέχεια η β ← α αντιγράφει πάλι το 9.',
  },
  {
    id: 'seq-q2',
    unitId: 'sequence',
    question: '2. Ποια είναι η τιμή της αριθμητικής έκφρασης: 17 DIV 5 + 17 MOD 5 ;',
    options: ['5', '5.4', '7', '6'],
    correctIndex: 0,
    feedback: '17 DIV 5 = 3 (ακέραιο πηλίκο) και 17 MOD 5 = 2 (ακέραιο υπόλοιπο). Άρα 3 + 2 = 5.',
  },
  {
    id: 'seq-q3',
    unitId: 'sequence',
    question: '3. Ποια από τις παρακάτω εντολές εκχώρησης είναι ΣΥΝΤΑΚΤΙΚΑ ΟΡΘΗ στη ΓΛΩΣΣΑ;',
    options: ['χ + 2 ← 10', '10 ← χ', 'χ ← χ + 2', 'χ = χ + 2'],
    correctIndex: 2,
    feedback:
      'Αριστερά από το βέλος εκχώρησης ← επιτρέπεται μόνο το όνομα μίας μεταβλητής, ενώ δεξιά οποιαδήποτε έκφραση.',
  },
  {
    id: 'seq-q4',
    unitId: 'sequence',
    question: '4. Τι θα εμφανίσει στην οθόνη ο παρακάτω αλγόριθμος για είσοδο χ = 248 ;',
    code: 'ΔΙΑΒΑΣΕ χ\nα ← χ DIV 100\nβ ← (χ MOD 100) DIV 10\nγ ← χ MOD 10\nΓΡΑΨΕ α + β + γ',
    options: ['248', '14', '64', '12'],
    correctIndex: 1,
    feedback:
      'Απομονώνει τα ψηφία του τριψήφιου 248: α = 2, β = 4, γ = 8. Το άθροισμα 2 + 4 + 8 ισούται με 14.',
  },
  {
    id: 'seq-q5',
    unitId: 'sequence',
    question: '5. Ποια είναι η τιμή της έκφρασης: 2 + 3 * 2 ^ 2 ;',
    options: ['20', '38', '14', '100'],
    correctIndex: 2,
    feedback:
      'Λόγω προτεραιότητας τελεστών: πρώτα η δύναμη 2 ^ 2 = 4, μετά 3 * 4 = 12 και τέλος 2 + 12 = 14.',
  },
  {
    id: 'seq-q6',
    unitId: 'sequence',
    question:
      '6. Σωστό ή Λάθος: Στη ΓΛΩΣΣΑ, οι τελεστές DIV και MOD μπορούν να εφαρμοστούν και σε πραγματικούς (δεκαδικούς) αριθμούς.',
    options: ['Σωστό', 'Λάθος'],
    correctIndex: 1,
    feedback:
      'Λάθος. Οι τελεστές DIV και MOD στη ΓΛΩΣΣΑ ορίζονται αποκλειστικά για ακέραιους αριθμούς (τύπου ΑΚΕΡΑΙΑ).',
  },
  {
    id: 'seq-q7',
    unitId: 'sequence',
    question: '7. Τι θα εμφανίσει στην οθόνη το παρακάτω τμήμα κώδικα;',
    code: 'α ← 5\nβ ← 2\nα ← α + β\nβ ← α - β\nα ← α - β\nΓΡΑΨΕ α, β',
    options: ['5  2', '2  5', '7  5', '3  2'],
    correctIndex: 1,
    feedback:
      'Αριθμητική αντιμετάθεση: α γίνεται 7, μετά β γίνεται 7 - 2 = 5 και τέλος α γίνεται 7 - 5 = 2. Άρα τυπώνει 2 και 5.',
  },
  {
    id: 'seq-q8',
    unitId: 'sequence',
    question: '8. Ποια από τις παρακάτω εντολές εισόδου στη ΓΛΩΣΣΑ περιέχει συντακτικό λάθος;',
    options: [
      'ΔΙΑΒΑΣΕ α',
      'ΔΙΑΒΑΣΕ α, β, γ',
      "ΔΙΑΒΑΣΕ 'Δώσε αριθμό:', α",
      'ΔΙΑΒΑΣΕ βαθμός',
    ],
    correctIndex: 2,
    feedback:
      'Η εντολή ΔΙΑΒΑΣΕ δέχεται μόνο ονόματα μεταβλητών χωρισμένα με κόμμα και ΠΟΤΕ μηνύματα/σταθερές.',
  },
  {
    id: 'seq-q9',
    unitId: 'sequence',
    question: '9. Σε ένα διάγραμμα ροής, ποιο σχήμα χρησιμοποιείται για την εντολή εκχώρησης «Ε ← β * υ»;',
    options: ['Ρόμβος', 'Ορθογώνιο', 'Παραλληλόγραμμο', 'Έλλειψη'],
    correctIndex: 1,
    feedback:
      'Το ορθογώνιο αναπαριστά υπολογισμούς και εντολές εκχώρησης, ενώ το παραλληλόγραμμο χρησιμοποιείται για είσοδο/έξοδο.',
  },
  {
    id: 'seq-q10',
    unitId: 'sequence',
    question:
      '10. Πόσες φορές εκτελείται κάθε εντολή σε ένα πρόγραμμα που αποτελείται αποκλειστικά από Δομή Ακολουθίας;',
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
    question:
      '11. Ποιο είναι το αποτέλεσμα της λογικής έκφρασης: ΑΛΗΘΗΣ Ή ΨΕΥΔΗΣ ΚΑΙ ΨΕΥΔΗΣ στη ΓΛΩΣΣΑ;',
    options: ['ΑΛΗΘΗΣ', 'ΨΕΥΔΗΣ', 'Συντακτικό λάθος', 'Εξαρτάται από τις μεταβλητές'],
    correctIndex: 0,
    feedback:
      'Λόγω προτεραιότητας λογικών τελεστών (ΟΧΙ > ΚΑΙ > Ή), εκτελείται πρώτα το ΚΑΙ: (ΨΕΥΔΗΣ ΚΑΙ ΨΕΥΔΗΣ) -> ΨΕΥΔΗΣ, και στη συνέχεια ΑΛΗΘΗΣ Ή ΨΕΥΔΗΣ -> ΑΛΗΘΗΣ!',
  },
  {
    id: 'seq-q12',
    unitId: 'sequence',
    question: '12. Ποια από τις παρακάτω εκφράσεις είναι ΣΥΝΤΑΚΤΙΚΑ ΟΡΘΗ στη ΓΛΩΣΣΑ;',
    options: [
      'ψ ← α * -β',
      'ΑΝ 1 <= x <= 10 ΤΟΤΕ',
      "ΕΚΤΥΠΩΣΕ 'Αποτέλεσμα:', ψ",
      'ψ ← α * (-β)',
    ],
    correctIndex: 3,
    feedback:
      'Απαγορεύονται δύο τελεστές στη σειρά (α * -β), οι αλυσιδωτές ανισότητες (1 <= x <= 10) και η λέξη ΕΚΤΥΠΩΣΕ. Το α * (-β) είναι σωστό.',
  },

  // Απλή Δομή Επιλογής (10 ερωτήσεις)
  {
    id: 'sif-q1',
    unitId: 'simple-if',
    question: '1. Τι θα εμφανίσει στην οθόνη το παρακάτω τμήμα προγράμματος;',
    code: 'x ← 10\nΑΝ x > 10 ΤΟΤΕ\n  x ← x + 5\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ x',
    options: ['15', '10', '0', '5'],
    correctIndex: 1,
    feedback:
      'Η συνθήκη 10 > 10 είναι Ψευδής, οπότε η εντολή x ← x + 5 παρακάμπτεται και εκτυπώνεται η αρχική τιμή 10.',
  },
  {
    id: 'sif-q2',
    unitId: 'simple-if',
    question: '2. Ποια δεσμευμένη λέξη τερματίζει υποχρεωτικά μια απλή δομή επιλογής στη ΓΛΩΣΣΑ;',
    options: ['ΤΕΛΟΣ_ΕΠΙΛΟΓΗΣ', 'ΤΕΛΟΣ_ΑΝ', 'ΑΛΛΙΩΣ', 'ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ'],
    correctIndex: 1,
    feedback: 'Κάθε δομή ΑΝ ... ΤΟΤΕ στη ΓΛΩΣΣΑ κλείνει υποχρεωτικά με ΤΕΛΟΣ_ΑΝ.',
  },
  {
    id: 'sif-q3',
    unitId: 'simple-if',
    question: '3. Στην απλή δομή επιλογής, αν η συνθήκη αποτιμηθεί σε Ψευδής, τι συμβαίνει;',
    options: [
      'Ο αλγόριθμος τερματίζει με μήνυμα λάθους.',
      'Εκτελούνται οι εντολές αμέσως μετά το ΤΕΛΟΣ_ΑΝ.',
      'Εκτελούνται οι εντολές ανάμεσα στο ΤΟΤΕ και το ΤΕΛΟΣ_ΑΝ.',
      'Η συνθήκη επανελέγχεται μέχρι να γίνει Αληθής.',
    ],
    correctIndex: 1,
    feedback:
      'Όταν η συνθήκη είναι Ψευδής, παρακάμπτεται το μπλοκ εντολών και η ροή συνεχίζει μετά το ΤΕΛΟΣ_ΑΝ.',
  },
  {
    id: 'sif-q4',
    unitId: 'simple-if',
    question: '4. Ποια συνθήκη ελέγχει ορθά στη ΓΛΩΣΣΑ αν ο ακέραιος α είναι άρτιος;',
    options: [
      'ΑΝ α MOD 2 = 0 ΤΟΤΕ',
      'ΑΝ α DIV 2 = 0 ΤΟΤΕ',
      'ΑΝ α MOD 2 ← 0 ΤΟΤΕ',
      'ΑΝ α / 2 = 0 ΤΟΤΕ',
    ],
    correctIndex: 0,
    feedback:
      'Ο τελεστής MOD δίνει το υπόλοιπο της ακέραιας διαίρεσης, ενώ η ισότητα ελέγχεται με = (όχι ←).',
  },
  {
    id: 'sif-q5',
    unitId: 'simple-if',
    question: '5. Τι θα εμφανίσει στην οθόνη ο παρακάτω κώδικας για x = -4;',
    code: 'ΔΙΑΒΑΣΕ x\nΑΝ x < 0 ΤΟΤΕ\n  x ← -x\n  x ← x + 2\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ x',
    options: ['-4', '-2', '4', '6'],
    correctIndex: 3,
    feedback:
      'Επειδή -4 < 0 είναι Αληθής, εκτελούνται διαδοχικά x ← -(-4) = 4 και x ← 4 + 2 = 6.',
  },
  {
    id: 'sif-q6',
    unitId: 'simple-if',
    question:
      '6. Σωστό ή Λάθος: Στη ΓΛΩΣΣΑ, αν το σώμα μιας απλής δομής επιλογής περιέχει μόνο μία εντολή, επιτρέπεται να παραλείψουμε το ΤΕΛΟΣ_ΑΝ.',
    options: ['Σωστό', 'Λάθος'],
    correctIndex: 1,
    feedback:
      'Λάθος. Στη ΓΛΩΣΣΑ το ΤΕΛΟΣ_ΑΝ είναι πάντα υποχρεωτικό, ανεξάρτητα από το πλήθος των εντολών.',
  },
  {
    id: 'sif-q7',
    unitId: 'simple-if',
    question: '7. Ποιο από τα παρακάτω τμήματα κώδικα στη ΓΛΩΣΣΑ περιέχει συντακτικό λάθος;',
    options: [
      'ΑΝ α <> β ΤΟΤΕ\n  ΓΡΑΨΕ α\nΤΕΛΟΣ_ΑΝ',
      'ΑΝ α ← 10 ΤΟΤΕ\n  ΓΡΑΨΕ α\nΤΕΛΟΣ_ΑΝ',
      'ΑΝ ΟΧΙ (α = 0) ΤΟΤΕ\n  ΓΡΑΨΕ α\nΤΕΛΟΣ_ΑΝ',
      'ΑΝ (α >= 1) ΚΑΙ (α <= 5) ΤΟΤΕ\n  ΓΡΑΨΕ α\nΤΕΛΟΣ_ΑΝ',
    ],
    correctIndex: 1,
    feedback:
      'Μέσα στη συνθήκη του ΑΝ επιτρέπεται μόνο ο συγκριτικός τελεστής = και ποτέ ο τελεστής εκχώρησης ←.',
  },
  {
    id: 'sif-q8',
    unitId: 'simple-if',
    question: '8. Τι θα εμφανίσει στην οθόνη το παρακάτω τμήμα κώδικα για α = 6 και β = 2;',
    code: 'ΔΙΑΒΑΣΕ α, β\nΑΝ (α MOD β = 0) ΚΑΙ (α > 10) ΤΟΤΕ\n  α ← α + β\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ α',
    options: ['8', '6', '2', '12'],
    correctIndex: 1,
    feedback:
      'Το α MOD β = 0 είναι Αληθής, αλλά το α > 10 (6 > 10) είναι Ψευδής. Με τον τελεστή ΚΑΙ η σύνθετη συνθήκη γίνεται Ψευδής, οπότε το α παραμένει 6.',
  },
  {
    id: 'sif-q9',
    unitId: 'simple-if',
    question:
      '9. Σε ένα διάγραμμα ροής, ποιο γεωμετρικό σχήμα αναπαριστά μια εντολή εξόδου (π.χ. ΓΡΑΨΕ) μέσα στον κλάδο ΤΟΤΕ;',
    options: ['Ορθογώνιο', 'Παραλληλόγραμμο', 'Ρόμβος', 'Οβάλ'],
    correctIndex: 1,
    feedback:
      'Κάθε εντολή εισόδου (ΔΙΑΒΑΣΕ) ή εξόδου (ΓΡΑΨΕ) αναπαριστάται με παραλληλόγραμμο, ακόμη και μέσα σε δομή επιλογής.',
  },
  {
    id: 'sif-q10',
    unitId: 'simple-if',
    question:
      '10. Πόσες φορές το πολύ εκτελούνται οι εντολές του ΤΟΤΕ σε μία διέλευση απλής δομής επιλογής;',
    options: ['0 ή 1 φορά', 'Ακριβώς 1 φορά', '1 ή περισσότερες φορές', 'Όσες φορές ισχύει η συνθήκη'],
    correctIndex: 0,
    feedback:
      'Η δομή επιλογής δεν είναι βρόχος επανάληψης: αν είναι Ψευδής εκτελούνται 0 φορές, αν είναι Αληθής 1 φορά.',
  },
  {
    id: 'sif-q11',
    unitId: 'simple-if',
    question: '11. Ποια έκφραση ελέγχει ορθά ότι η μεταβλητή σημαία (τύπου ΛΟΓΙΚΗ) έχει την τιμή ΑΛΗΘΗΣ;',
    options: [
      'ΑΝ σημαία ΤΟΤΕ',
      'ΑΝ σημαία ← ΑΛΗΘΗΣ ΤΟΤΕ',
      'ΑΝ σημαία = 1 ΤΟΤΕ',
      'ΑΝ ΟΧΙ σημαία ΤΟΤΕ',
    ],
    correctIndex: 0,
    feedback:
      'Μια λογική μεταβλητή είναι ήδη λογική έκφραση, οπότε το ΑΝ σημαία ΤΟΤΕ (ή σημαία = ΑΛΗΘΗΣ) είναι απόλυτα ορθό, ενώ το = 1 προκαλεί ασυμβατότητα τύπων.',
  },
  {
    id: 'sif-q12',
    unitId: 'simple-if',
    question:
      '12. Ποιο πρόβλημα παρουσιάζει ο παρακάτω κώδικας όταν για κάποιον λόγο δοθεί πλ = 0;',
    code: 'ΑΝ σ > 0 ΤΟΤΕ\n  μο ← σ / πλ\n  ΓΡΑΨΕ μο\nΤΕΛΟΣ_ΑΝ',
    options: [
      'Παραβιάζει την καθοριστικότητα λόγω διαίρεσης με 0 όταν πλ = 0.',
      'Λείπει το ΑΛΛΙΩΣ.',
      'Ο τελεστής / απαιτεί ακέραιο διαιρέτη.',
      'Κανένα πρόβλημα.',
    ],
    correctIndex: 0,
    feedback:
      'Ο έλεγχος σ > 0 δεν εμποδίζει το πλ να είναι 0· πρέπει να ελέγχουμε ΑΝ πλ <> 0 ΤΟΤΕ πριν από κάθε διαίρεση.',
  },

  // Σύνθετη Δομή Επιλογής (10 ερωτήσεις)
  {
    id: 'cif-q1',
    unitId: 'compound-if',
    question: '1. Τι θα εμφανίσει στην οθόνη το παρακάτω τμήμα προγράμματος για α = 10 και β = 10;',
    code: "ΔΙΑΒΑΣΕ α, β\nΑΝ α > β ΤΟΤΕ\n  ΓΡΑΨΕ 'Πρώτος'\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Δεύτερος'\nΤΕΛΟΣ_ΑΝ",
    options: ['Πρώτος', 'Δεύτερος', 'Πρώτος και Δεύτερος', 'Τίποτα'],
    correctIndex: 1,
    feedback:
      "Για α = 10 και β = 10, η συνθήκη 10 > 10 είναι Ψευδής, οπότε εκτελείται ο κλάδος ΑΛΛΙΩΣ και εμφανίζεται 'Δεύτερος'.",
  },
  {
    id: 'cif-q2',
    unitId: 'compound-if',
    question: '2. Ποιο από τα παρακάτω τμήματα κώδικα περιέχει ΣΥΝΤΑΚΤΙΚΟ ΛΑΘΟΣ στη ΓΛΩΣΣΑ;',
    options: [
      'ΑΝ x > 0 ΤΟΤΕ\n  ΓΡΑΨΕ x\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ -x\nΤΕΛΟΣ_ΑΝ',
      'ΑΝ x > 0 ΤΟΤΕ\n  ΓΡΑΨΕ x\nΑΛΛΙΩΣ x <= 0 ΤΟΤΕ\n  ΓΡΑΨΕ -x\nΤΕΛΟΣ_ΑΝ',
      'ΑΝ x = 0 ΤΟΤΕ\n  y ← 1\nΑΛΛΙΩΣ\n  y ← 2\nΤΕΛΟΣ_ΑΝ',
      'ΑΝ ΟΧΙ (x < 0) ΤΟΤΕ\n  ΓΡΑΨΕ x\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 0\nΤΕΛΟΣ_ΑΝ',
    ],
    correctIndex: 1,
    feedback:
      'Δίπλα στη δεσμευμένη λέξη ΑΛΛΙΩΣ δεν επιτρέπεται ποτέ να γράψουμε συνθήκη ή τη λέξη ΤΟΤΕ.',
  },
  {
    id: 'cif-q3',
    unitId: 'compound-if',
    question:
      '3. Στη σύνθετη δομή επιλογής, πόσοι από τους δύο κλάδους (ΤΟΤΕ ή ΑΛΛΙΩΣ) εκτελούνται σε κάθε διέλευση;',
    options: [
      'Κανένας αν η συνθήκη είναι Ψευδής.',
      'Πάντα ακριβώς ένας από τους δύο.',
      'Και οι δύο διαδοχικά.',
      'Ένας ή δύο ανάλογα με τις μεταβλητές.',
    ],
    correctIndex: 1,
    feedback:
      'Οι κλάδοι ΤΟΤΕ και ΑΛΛΙΩΣ είναι αμοιβαία αποκλειόμενοι: εκτελείται υποχρεωτικά ο ένας από τους δύο.',
  },
  {
    id: 'cif-q4',
    unitId: 'compound-if',
    question: '4. Τι θα εμφανίσει στην οθόνη ο παρακάτω κώδικας για x = 6;',
    code: 'ΔΙΑΒΑΣΕ x\nΑΝ x MOD 3 = 0 ΤΟΤΕ\n  x ← x DIV 3\nΑΛΛΙΩΣ\n  x ← x * 2\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ x',
    options: ['12', '2', '0', '6'],
    correctIndex: 1,
    feedback:
      'Επειδή 6 MOD 3 = 0 είναι Αληθής, εκτελείται x ← 6 DIV 3 = 2 και παρακάμπτεται το ΑΛΛΙΩΣ.',
  },
  {
    id: 'cif-q5',
    unitId: 'compound-if',
    question: '5. Τι θα εμφανίσει στην οθόνη ο παρακάτω κώδικας για x = 7;',
    code: 'ΔΙΑΒΑΣΕ x\nΑΝ x MOD 3 = 0 ΤΟΤΕ\n  x ← x DIV 3\nΑΛΛΙΩΣ\n  x ← x * 2\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ x',
    options: ['2', '14', '1', '7'],
    correctIndex: 1,
    feedback:
      'Επειδή 7 MOD 3 = 1 <> 0, η συνθήκη είναι Ψευδής, οπότε εκτελείται το ΑΛΛΙΩΣ: x ← 7 * 2 = 14.',
  },
  {
    id: 'cif-q6',
    unitId: 'compound-if',
    question:
      '6. Σωστό ή Λάθος: Σε μια σύνθετη δομή επιλογής, απαιτείται ένα ΤΕΛΟΣ_ΑΝ πριν το ΑΛΛΙΩΣ και ένα δεύτερο ΤΕΛΟΣ_ΑΝ στο τέλος.',
    options: ['Σωστό', 'Λάθος'],
    correctIndex: 1,
    feedback:
      'Λάθος. Ολόκληρη η δομή ΑΝ ... ΤΟΤΕ ... ΑΛΛΙΩΣ κλείνει με ένα μοναδικό ΤΕΛΟΣ_ΑΝ στο τέλος.',
  },
  {
    id: 'cif-q7',
    unitId: 'compound-if',
    question:
      '7. Ποια συνθήκη στο ΑΝ είναι ισοδύναμη (δίνει ακριβώς το ίδιο αποτέλεσμα) με τον παρακάτω κώδικα;',
    code: "ΑΝ α >= 5 ΤΟΤΕ\n  ΓΡΑΨΕ 'Ναι'\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Όχι'\nΤΕΛΟΣ_ΑΝ",
    options: [
      "ΑΝ α < 5 ΤΟΤΕ\n  ΓΡΑΨΕ 'Όχι'\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Ναι'\nΤΕΛΟΣ_ΑΝ",
      "ΑΝ α <= 5 ΤΟΤΕ\n  ΓΡΑΨΕ 'Όχι'\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Ναι'\nΤΕΛΟΣ_ΑΝ",
      "ΑΝ α > 5 ΤΟΤΕ\n  ΓΡΑΨΕ 'Ναι'\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Όχι'\nΤΕΛΟΣ_ΑΝ",
      "ΑΝ α = 5 ΤΟΤΕ\n  ΓΡΑΨΕ 'Ναι'\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Όχι'\nΤΕΛΟΣ_ΑΝ",
    ],
    correctIndex: 0,
    feedback:
      'Η άρνηση του α >= 5 είναι α < 5, οπότε αντιστρέφοντας τη συνθήκη πρέπει να αντιστρέψουμε και τους δύο κλάδους.',
  },
  {
    id: 'cif-q8',
    unitId: 'compound-if',
    question: '8. Τι θα εμφανίσει στην οθόνη ο παρακάτω αλγόριθμος για είσοδο χ = -5;',
    code: 'ΔΙΑΒΑΣΕ χ\nΑΝ χ >= 0 ΤΟΤΕ\n  ψ ← χ + 1\nΑΛΛΙΩΣ\n  ψ ← -χ\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ χ + ψ',
    options: ['-4', '0', '10', '-10'],
    correctIndex: 1,
    feedback:
      'Για χ = -5 η συνθήκη -5 >= 0 είναι Ψευδής, οπότε ψ ← -(-5) = 5. Μετά το ΤΕΛΟΣ_ΑΝ, χ + ψ = -5 + 5 = 0.',
  },
  {
    id: 'cif-q9',
    unitId: 'compound-if',
    question:
      '9. Σε ένα διάγραμμα ροής σύνθετης δομής επιλογής, πού καταλήγουν οι δύο κλάδοι (Αληθής και Ψευδής) μετά τις εντολές τους;',
    options: [
      'Επιστρέφουν ξανά στον ρόμβο της συνθήκης.',
      'Ενώνονται σε κοινό σημείο ροής πριν την επόμενη εντολή.',
      'Ο κλάδος Ψευδής τερματίζει απευθείας το πρόγραμμα.',
      'Ο κλάδος Αληθής οδηγεί στον κλάδο Ψευδής.',
    ],
    correctIndex: 1,
    feedback:
      'Και οι δύο κλάδοι της σύνθετης επιλογής συγκλίνουν ξανά σε ένα κοινό σημείο μετά το ΤΕΛΟΣ_ΑΝ.',
  },
  {
    id: 'cif-q10',
    unitId: 'compound-if',
    question: '10. Πόσες εντολές επιτρέπεται να περιέχει ο κλάδος ΑΛΛΙΩΣ στη ΓΛΩΣΣΑ;',
    options: [
      'Ακριβώς μία εντολή.',
      'Μέχρι δύο εντολές.',
      'Οποιοδήποτε πλήθος εντολών (μία ή περισσότερες).',
      'Μόνο εντολές ΓΡΑΨΕ.',
    ],
    correctIndex: 2,
    feedback:
      'Τόσο το τμήμα ΤΟΤΕ όσο και το τμήμα ΑΛΛΙΩΣ μπορούν να περιέχουν οποιοδήποτε πλήθος εντολών.',
  },
  {
    id: 'cif-q11',
    unitId: 'compound-if',
    question:
      '11. Ποια συνθήκη είναι λογικά ισοδύναμη (άρνηση) με την «ΟΧΙ ((α >= 5) ΚΑΙ (β <> 0))»;',
    options: [
      '(α < 5) Ή (β = 0)',
      '(α <= 5) Ή (β = 0)',
      '(α < 5) ΚΑΙ (β = 0)',
      '(α > 5) Ή (β = 0)',
    ],
    correctIndex: 0,
    feedback:
      'Κατά την αντιστροφή σύνθετης συνθήκης, το ΚΑΙ γίνεται Ή και αντιστρέφεται κάθε επιμέρους σύγκριση: η άρνηση του α >= 5 είναι α < 5 και του β <> 0 είναι β = 0.',
  },
  {
    id: 'cif-q12',
    unitId: 'compound-if',
    question: '12. Τι θα εμφανίσει ο παρακάτω εμφωλευμένος κώδικας για α = 2, β = 8;',
    code: "ΑΝ α > 5 ΤΟΤΕ\n  ΑΝ β > 5 ΤΟΤΕ\n    ΓΡΑΨΕ 'Α'\n  ΑΛΛΙΩΣ\n    ΓΡΑΨΕ 'Β'\n  ΤΕΛΟΣ_ΑΝ\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Γ'\nΤΕΛΟΣ_ΑΝ",
    options: ['Α', 'Β', 'Γ', 'Τίποτα'],
    correctIndex: 2,
    feedback:
      "Επειδή η εξωτερική συνθήκη α > 5 (2 > 5) είναι Ψευδής, η ροή πηγαίνει απευθείας στο εξωτερικό ΑΛΛΙΩΣ και εμφανίζεται 'Γ'.",
  },
  {
    id: 'cif-q13',
    unitId: 'compound-if',
    question:
      '13. Ένας μαθητής μετέτρεψε το «ΑΝ x > 5 ΤΟΤΕ x ← x - 2 ΑΛΛΙΩΣ x ← x * 2 ΤΕΛΟΣ_ΑΝ» σε δύο απλές ΑΝ. Τι θα εμφανίσει ο παρακάτω κώδικας για x = 6;',
    code: 'ΑΝ x > 5 ΤΟΤΕ\n  x ← x - 2\nΤΕΛΟΣ_ΑΝ\nΑΝ x <= 5 ΤΟΤΕ\n  x ← x * 2\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ x',
    options: ['4', '8', '12', '6'],
    correctIndex: 1,
    feedback:
      'Επειδή μεταβάλλεται η μεταβλητή x της συνθήκης, για x = 6 η 1η ΑΝ το μειώνει σε 4, οπότε αμέσως μετά ικανοποιείται ΚΑΙ η 2η (4 <= 5) και γίνεται 8 (ενώ η αρχική σύνθετη ΑΝ έδινε 4)!',
  },

  ...NESTED_IF_QUIZZES,

  // Πολλαπλή Επιλογή (10 ερωτήσεις)
  {
    id: 'mif-q1',
    unitId: 'multi-if',
    question: '1. Ποια από τις παρακάτω γραμμές είναι ΣΥΝΤΑΚΤΙΚΑ ΟΡΘΗ στη ΓΛΩΣΣΑ για πολλαπλή επιλογή;',
    options: [
      'ΑΛΛΙΩΣ ΑΝ x = 0 ΤΟΤΕ',
      'ΑΛΛΙΩΣ_ΑΝ x = 0 ΤΟΤΕ',
      'ΑΛΛΙΩΣ_ΑΝ x = 0',
      'ΑΛΛΙΩΣ x = 0 ΤΟΤΕ',
    ],
    correctIndex: 1,
    feedback:
      'Στη ΓΛΩΣΣΑ η εντολή γράφεται ΑΛΛΙΩΣ_ΑΝ (με κάτω παύλα) και ακολουθείται υποχρεωτικά από συνθήκη και ΤΟΤΕ.',
  },
  {
    id: 'mif-q2',
    unitId: 'multi-if',
    question:
      '2. Πόσα ΤΕΛΟΣ_ΑΝ χρειάζεται μια πολλαπλή δομή επιλογής που έχει ένα ΑΝ, τρία ΑΛΛΙΩΣ_ΑΝ και ένα ΑΛΛΙΩΣ;',
    options: ['1', '3', '4', '5'],
    correctIndex: 0,
    feedback:
      'Ολόκληρη η πολλαπλή δομή επιλογής (ανεξάρτητα από το πλήθος των ΑΛΛΙΩΣ_ΑΝ) κλείνει με ένα μοναδικό ΤΕΛΟΣ_ΑΝ.',
  },
  {
    id: 'mif-q3',
    unitId: 'multi-if',
    question: '3. Τι θα εμφανίσει στην οθόνη ο παρακάτω κώδικας για β = 19;',
    code: "ΑΝ β >= 10 ΤΟΤΕ\n  ΓΡΑΨΕ 'Προάγεται'\nΑΛΛΙΩΣ_ΑΝ β >= 18.5 ΤΟΤΕ\n  ΓΡΑΨΕ 'Άριστα'\nΑΛΛΙΩΣ\n  ΓΡΑΨΕ 'Μένει'\nΤΕΛΟΣ_ΑΝ",
    options: ['Άριστα', 'Προάγεται', 'Προάγεται και Άριστα', 'Μένει'],
    correctIndex: 1,
    feedback:
      "Επειδή η 1η συνθήκη (19 >= 10) είναι Αληθής, εκτελείται το 'Προάγεται' και το ΑΛΛΙΩΣ_ΑΝ δεν ελέγχεται καν (κλασική παγίδα σειράς συνθηκών).",
  },
  {
    id: 'mif-q4',
    unitId: 'multi-if',
    question: '4. Τι θα εμφανίσει στην οθόνη ο παρακάτω αλγόριθμος για είσοδο κ = 12;',
    code: 'ΔΙΑΒΑΣΕ κ\nΑΝ κ <= 5 ΤΟΤΕ\n  π ← 4\nΑΛΛΙΩΣ_ΑΝ κ <= 15 ΤΟΤΕ\n  π ← 8\nΑΛΛΙΩΣ\n  π ← κ * 2\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ π',
    options: ['4', '8', '24', '12'],
    correctIndex: 1,
    feedback:
      'Η συνθήκη 12 <= 5 είναι Ψευδής. Στη συνέχεια 12 <= 15 είναι Αληθής, οπότε π ← 8 και παρακάμπτεται το ΑΛΛΙΩΣ.',
  },
  {
    id: 'mif-q5',
    unitId: 'multi-if',
    question:
      '5. Σωστό ή Λάθος: Σε μια πολλαπλή δομή επιλογής στη ΓΛΩΣΣΑ, η ύπαρξη του τελικού κλάδου ΑΛΛΙΩΣ είναι υποχρεωτική.',
    options: ['Σωστό', 'Λάθος'],
    correctIndex: 1,
    feedback:
      'Λάθος. Ο τελευταίος κλάδος ΑΛΛΙΩΣ είναι προαιρετικός: αν λείπει και καμία συνθήκη δεν ισχύει, η ροή συνεχίζει μετά το ΤΕΛΟΣ_ΑΝ.',
  },
  {
    id: 'mif-q6',
    unitId: 'multi-if',
    question:
      '6. Αν σε μια πολλαπλή δομή επιλογής ισχύουν ταυτόχρονα η 1η και η 2η συνθήκη, ποιοι κλάδοι εκτελούνται;',
    options: [
      'Και ο 1ος και ο 2ος κλάδος.',
      'Μόνο ο 1ος κλάδος.',
      'Μόνο ο 2ος κλάδος.',
      'Κανένας λόγω ασάφειας.',
    ],
    correctIndex: 1,
    feedback:
      'Ο έλεγχος γίνεται από πάνω προς τα κάτω και μόλις βρεθεί η πρώτη αληθής συνθήκη εκτελείται μόνο ο κλάδος της.',
  },
  {
    id: 'mif-q7',
    unitId: 'multi-if',
    question: '7. Τι θα εμφανίσει στην οθόνη ο παρακάτω κώδικας για είσοδο x = 0;',
    code: 'ΔΙΑΒΑΣΕ x\nΑΝ x > 0 ΤΟΤΕ\n  x ← x + 1\nΑΛΛΙΩΣ_ΑΝ x < 0 ΤΟΤΕ\n  x ← x - 1\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ x',
    options: ['1', '-1', '0', 'Τίποτα'],
    correctIndex: 2,
    feedback:
      'Ούτε η 0 > 0 ούτε η 0 < 0 είναι Αληθής. Εφόσον δεν υπάρχει ΑΛΛΙΩΣ, το x παραμένει 0 και εμφανίζεται 0.',
  },
  {
    id: 'mif-q8',
    unitId: 'multi-if',
    question: '8. Ποιο από τα παρακάτω τμήματα κώδικα περιέχει ΣΥΝΤΑΚΤΙΚΟ ΛΑΘΟΣ;',
    options: [
      'ΑΝ α = 1 ΤΟΤΕ\n  β ← 2\nΑΛΛΙΩΣ_ΑΝ α = 2 ΤΟΤΕ\n  β ← 4\nΤΕΛΟΣ_ΑΝ',
      'ΑΝ α = 1 ΤΟΤΕ\n  β ← 2\nΑΛΛΙΩΣ_ΑΝ α = 2 ΤΟΤΕ\n  β ← 4\nΑΛΛΙΩΣ\n  β ← 0\nΤΕΛΟΣ_ΑΝ',
      'ΑΝ α = 1 ΤΟΤΕ\n  β ← 2\nΑΛΛΙΩΣ\n  β ← 0\nΑΛΛΙΩΣ_ΑΝ α = 2 ΤΟΤΕ\n  β ← 4\nΤΕΛΟΣ_ΑΝ',
      'ΑΝ α > 10 ΤΟΤΕ\n  β ← 1\nΑΛΛΙΩΣ_ΑΝ α > 5 ΤΟΤΕ\n  β ← 2\nΤΕΛΟΣ_ΑΝ',
    ],
    correctIndex: 2,
    feedback:
      'Το ΑΛΛΙΩΣ πρέπει να βρίσκεται πάντα τελευταίο (μετά από όλα τα ΑΛΛΙΩΣ_ΑΝ), αλλιώς δεν έχει νόημα επόμενος έλεγχος ΑΛΛΙΩΣ_ΑΝ.',
  },
  {
    id: 'mif-q9',
    unitId: 'multi-if',
    question: '9. Τι θα εμφανίσει στην οθόνη ο παρακάτω κώδικας για x = 4;',
    code: 'x ← 4\nΑΝ x <= 5 ΤΟΤΕ\n  x ← x + 2\nΤΕΛΟΣ_ΑΝ\nΑΝ x <= 10 ΤΟΤΕ\n  x ← x + 3\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ x',
    options: ['6', '7', '9', '4'],
    correctIndex: 2,
    feedback:
      'Προσοχή! Εδώ έχουμε δύο ανεξάρτητες απλές ΑΝ (όχι ΑΛΛΙΩΣ_ΑΝ): η 1η κάνει x ← 6 και η 2η ελέγχει 6 <= 10 (Αληθής!) και κάνει x ← 9.',
  },
  {
    id: 'mif-q10',
    unitId: 'multi-if',
    question: '10. Τι θα εμφανίσει στην οθόνη ο παρακάτω κώδικας για α = 15;',
    code: 'α ← 15\nΑΝ α MOD 2 = 0 ΤΟΤΕ\n  β ← 1\nΑΛΛΙΩΣ_ΑΝ α MOD 3 = 0 ΤΟΤΕ\n  β ← 2\nΑΛΛΙΩΣ_ΑΝ α MOD 5 = 0 ΤΟΤΕ\n  β ← 3\nΑΛΛΙΩΣ\n  β ← 4\nΤΕΛΟΣ_ΑΝ\nΓΡΑΨΕ β',
    options: ['1', '2', '3', '4'],
    correctIndex: 1,
    feedback:
      '15 MOD 2 = 1 (Ψευδής). 15 MOD 3 = 0 (Αληθής!), οπότε β ← 2 και η συνθήκη α MOD 5 = 0 δεν εξετάζεται.',
  },
  {
    id: 'mif-q11',
    unitId: 'multi-if',
    question:
      '11. Για ποιες τιμές εισόδου (α, β, γ) θα αποτύχει ο παρακάτω αλγόριθμος εύρεσης μέγιστου;',
    code: 'μεγ ← α\nΑΝ β > μεγ ΤΟΤΕ\n  μεγ ← β\nΑΛΛΙΩΣ_ΑΝ γ > μεγ ΤΟΤΕ\n  μεγ ← γ\nΤΕΛΟΣ_ΑΝ',
    options: [
      'Όταν και το β και το γ είναι μεγαλύτερα από το α (π.χ. 2, 5, 9).',
      'Όταν α είναι το μεγαλύτερο.',
      'Όταν α = β = γ.',
      'Δεν αποτυγχάνει ποτέ.',
    ],
    correctIndex: 0,
    feedback:
      'Για (2, 5, 9), το β > α (5 > 2) είναι Αληθής, εκτελείται μεγ ← 5 και παρακάμπτεται το ΑΛΛΙΩΣ_ΑΝ γ > μεγ, χάνοντας το 9!',
  },
  {
    id: 'mif-q12',
    unitId: 'multi-if',
    question:
      '12. Ποια είναι η πιο αποδοτική σειρά ελέγχου στο ΑΝ ... ΑΛΛΙΩΣ_ΑΝ όταν θέλουμε να ελαχιστοποιήσουμε τις συγκρίσεις;',
    options: [
      'Πρώτα η περίπτωση με τη μεγαλύτερη συχνότητα εμφάνισης (αν οι κλάδοι είναι ανεξάρτητοι) ή η πιο περιοριστική συνθήκη.',
      'Πάντα από τον μικρότερο αριθμό προς τον μεγαλύτερο.',
      'Δεν έχει καμία σημασία η σειρά.',
      'Πάντα το ΑΛΛΙΩΣ στην αρχή.',
    ],
    correctIndex: 0,
    feedback:
      'Η ορθή ιεράρχηση (στενότερα όρια πρώτα σε κλιμακωτές συνθήκες ή συχνότερη περίπτωση πρώτη) αποτρέπει λογικά σφάλματα και περιττούς ελέγχους.',
  },

  // Δομή ΟΣΟ (10 ερωτήσεις)
  {
    id: 'while-q1',
    unitId: 'while-loop',
    question: '1. Ποιο είναι το ελάχιστο πλήθος φορών που μπορεί να εκτελεστεί το σώμα μιας δομής ΟΣΟ;',
    options: ['0 φορές', '1 φορά', '2 φορές', 'Ανάλογα με το βήμα'],
    correctIndex: 0,
    feedback:
      'Επειδή η ΟΣΟ είναι δομή προελέγχου, αν η συνθήκη είναι εξαρχής Ψευδής, οι εντολές του σώματος δεν εκτελούνται καμία φορά (0).',
  },
  {
    id: 'while-q2',
    unitId: 'while-loop',
    question: '2. Ποια δεσμευμένη λέξη τερματίζει υποχρεωτικά τη δομή ΟΣΟ ... ΕΠΑΝΑΛΑΒΕ στη ΓΛΩΣΣΑ;',
    options: ['ΤΕΛΟΣ_ΟΣΟ', 'ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ', 'ΤΕΛΟΣ_ΒΡΟΧΟΥ', 'ΜΕΧΡΙΣ_ΟΤΟΥ'],
    correctIndex: 1,
    feedback:
      'Κάθε δομή ΟΣΟ ... ΕΠΑΝΑΛΑΒΕ (καθώς και η ΓΙΑ) κλείνει υποχρεωτικά με ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ.',
  },
  {
    id: 'while-q3',
    unitId: 'while-loop',
    question: '3. Τι θα εμφανίσει στην οθόνη το παρακάτω τμήμα προγράμματος;',
    code: 'x ← 10\nΟΣΟ x < 10 ΕΠΑΝΑΛΑΒΕ\n  x ← x + 2\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΓΡΑΨΕ x',
    options: ['12', '10', '2', 'Ατέρμονος βρόχος'],
    correctIndex: 1,
    feedback:
      'Η αρχική συνθήκη 10 < 10 είναι Ψευδής, οπότε ο βρόχος εκτελείται 0 φορές και το ΓΡΑΨΕ x εμφανίζει 10.',
  },
  {
    id: 'while-q4',
    unitId: 'while-loop',
    question: '4. Τι θα εμφανίσει στην οθόνη το παρακάτω τμήμα κώδικα;',
    code: 'i ← 1\nσ ← 0\nΟΣΟ i <= 4 ΕΠΑΝΑΛΑΒΕ\n  σ ← σ + i\n  i ← i + 1\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΓΡΑΨΕ σ, i',
    options: ['10  4', '10  5', '6  4', '15  5'],
    correctIndex: 1,
    feedback:
      'Ο βρόχος αθροίζει 1 + 2 + 3 + 4 = 10. Όταν το i γίνει 5, η συνθήκη 5 <= 4 γίνεται Ψευδής και τερματίζει, άρα i = 5.',
  },
  {
    id: 'while-q5',
    unitId: 'while-loop',
    question: '5. Τι προκαλεί το παρακάτω τμήμα κώδικα στη ΓΛΩΣΣΑ;',
    code: 'κ ← 1\nΟΣΟ κ <= 5 ΕΠΑΝΑΛΑΒΕ\n  ΓΡΑΨΕ κ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
    options: [
      'Εμφανίζει τους αριθμούς 1 έως 5.',
      'Εμφανίζει μόνο τον αριθμό 1 μία φορά.',
      'Δημιουργεί ατέρμονο βρόχο (εμφανίζει συνεχώς το 1).',
      'Δεν εμφανίζει τίποτα.',
    ],
    correctIndex: 2,
    feedback:
      'Η μεταβλητή κ δεν μεταβάλλεται μέσα στον βρόχο, οπότε η συνθήκη 1 <= 5 μένει για πάντα Αληθής (ατέρμονος βρόχος).',
  },
  {
    id: 'while-q6',
    unitId: 'while-loop',
    question:
      '6. Θέλουμε να διαβάζουμε θετικούς αριθμούς μέχρι ο χρήστης να δώσει αρνητικό ή μηδέν (τιμή-φρουρός <= 0). Ποια συνθήκη πρέπει να γραφεί στο ΟΣΟ;',
    code: 'ΔΙΑΒΑΣΕ x\nΟΣΟ _______ ΕΠΑΝΑΛΑΒΕ\n  άθρ ← άθρ + x\n  ΔΙΑΒΑΣΕ x\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
    options: ['x <= 0', 'x > 0', 'x = 0', 'x < 0'],
    correctIndex: 1,
    feedback:
      'Στο ΟΣΟ γράφουμε τη συνθήκη συνέχισης: θέλουμε να επαναλαμβάνεται όσο το x είναι θετικό (x > 0).',
  },
  {
    id: 'while-q7',
    unitId: 'while-loop',
    question: '7. Πόσες φορές θα εκτελεστεί το σώμα του παρακάτω βρόχου;',
    code: 'δ ← 1\nΟΣΟ δ < 20 ΕΠΑΝΑΛΑΒΕ\n  δ ← δ * 3\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
    options: ['2 φορές', '3 φορές', '4 φορές', '5 φορές'],
    correctIndex: 1,
    feedback:
      '1η: δ=1 (<20) -> 3· 2η: δ=3 (<20) -> 9· 3η: δ=9 (<20) -> 27. Τότε 27 < 20 είναι Ψευδής. Άρα εκτελείται 3 φορές.',
  },
  {
    id: 'while-q8',
    unitId: 'while-loop',
    question: '8. Τι υπολογίζει και εμφανίζει ο παρακάτω αλγόριθμος για είσοδο ν = 3052;',
    code: 'ΔΙΑΒΑΣΕ ν\nπλ ← 0\nΟΣΟ ν > 0 ΕΠΑΝΑΛΑΒΕ\n  πλ ← πλ + 1\n  ν ← ν DIV 10\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΓΡΑΨΕ πλ',
    options: ['10', '4', '3', '2'],
    correctIndex: 1,
    feedback:
      'Σε κάθε επανάληψη διαιρεί το ν με το 10 ακέραια και αυξάνει το πλ κατά 1, μετρώντας έτσι το πλήθος των ψηφίων του 3052 (4).',
  },
  {
    id: 'while-q9',
    unitId: 'while-loop',
    question:
      '9. Σωστό ή Λάθος: Σε ένα διάγραμμα ροής της δομής ΟΣΟ, η γραμμή επιστροφής από το τέλος του σώματος κατευθύνεται πάνω από τον ρόμβο ελέγχου της συνθήκης.',
    options: ['Σωστό', 'Λάθος'],
    correctIndex: 0,
    feedback:
      'Σωστό. Μετά από κάθε εκτέλεση του σώματος, η ροή επιστρέφει πάνω από τον ρόμβο ώστε να επανελεγχθεί η συνθήκη.',
  },
  {
    id: 'while-q10',
    unitId: 'while-loop',
    question: '10. Τι θα εμφανίσει στην οθόνη το παρακάτω τμήμα κώδικα;',
    code: 'α ← 2\nΟΣΟ α <= 6 ΕΠΑΝΑΛΑΒΕ\n  σ ← 0\n  σ ← σ + α\n  α ← α + 2\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΓΡΑΨΕ σ',
    options: ['12', '6', '2', '0'],
    correctIndex: 1,
    feedback:
      'Παγίδα! Το σ ← 0 βρίσκεται μέσα στον βρόχο, οπότε το σ μηδενίζεται σε κάθε επανάληψη και τελικά κρατά μόνο την τελευταία τιμή α = 6.',
  },
  {
    id: 'while-q11',
    unitId: 'while-loop',
    question:
      '11. Γιατί σε έναν βρόχο ΟΣΟ με τιμή-φρουρό (π.χ. 0) βάζουμε μία εντολή ΔΙΑΒΑΣΕ x πριν το ΟΣΟ και μία δεύτερη ΔΙΑΒΑΣΕ x στο τέλος του σώματος;',
    options: [
      'Για να ελέγχεται ο φρουρός πριν επεξεργαστούμε την τιμή και να μην συνυπολογιστεί στον αθροιστή/μετρητή.',
      'Επειδή η ΓΛΩΣΣΑ δεν επιτρέπει μόνο μία ΔΙΑΒΑΣΕ ανά πρόγραμμα.',
      'Για να εκτελεστεί ο βρόχος τουλάχιστον 2 φορές.',
      'Για να μηδενίζεται το x σε κάθε βήμα.',
    ],
    correctIndex: 0,
    feedback:
      'Με την προ-ανάγνωση (priming read), αν ο χρήστης δώσει αμέσως 0, ο βρόχος εκτελείται 0 φορές. Με τη 2η ΔΙΑΒΑΣΕ στο τέλος, ελέγχεται η νέα τιμή πριν αθροιστεί.',
  },
  {
    id: 'while-q12',
    unitId: 'while-loop',
    question:
      '12. Στον παρακάτω κώδικα για τιμές εισόδου 4, 8, -1, τι θα τυπωθεί αν ο φρουρός είναι το -1;',
    code: 'σ ← 0\nΔΙΑΒΑΣΕ x\nΟΣΟ x <> -1 ΕΠΑΝΑΛΑΒΕ\n  ΔΙΑΒΑΣΕ x\n  σ ← σ + x\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΓΡΑΨΕ σ',
    options: ['12', '7', '11', '4'],
    correctIndex: 1,
    feedback:
      'Παγίδα σειράς εντολών! Η ΔΙΑΒΑΣΕ x είναι ΠΡΙΝ το σ ← σ + x, άρα το 4 χάνεται, αθροίζονται 8 + (-1) = 7 και προστίθεται και ο φρουρός -1!',
  },

  // Δομή ΕΠΙΛΕΞΕ (10 ερωτήσεις)
  {
    id: 'sel-q1',
    unitId: 'select-case',
    question: '1. Ποια δεσμευμένη λέξη τερματίζει υποχρεωτικά τη δομή ΕΠΙΛΕΞΕ στη ΓΛΩΣΣΑ;',
    options: ['ΤΕΛΟΣ_ΕΠΙΛΕΞΕ', 'ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ', 'ΤΕΛΟΣ_ΑΝ', 'ΤΕΛΟΣ_ΠΕΡΙΠΤΩΣΗΣ'],
    correctIndex: 1,
    feedback: 'Κάθε δομή ΕΠΙΛΕΞΕ στη ΓΛΩΣΣΑ κλείνει υποχρεωτικά με ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ.',
  },
  {
    id: 'sel-q2',
    unitId: 'select-case',
    question: '2. Ποια από τις παρακάτω γραμμές ΠΕΡΙΠΤΩΣΗ είναι ΣΥΝΤΑΚΤΙΚΑ ΟΡΘΗ στη ΓΛΩΣΣΑ;',
    options: [
      'ΠΕΡΙΠΤΩΣΗ x >= 10 ΚΑΙ x <= 20',
      'ΠΕΡΙΠΤΩΣΗ 10..20',
      'ΠΕΡΙΠΤΩΣΗ 10..20 ΤΟΤΕ',
      'ΠΕΡΙΠΤΩΣΗ x = 10, 20',
    ],
    correctIndex: 1,
    feedback:
      'Στη ΓΛΩΣΣΑ το εύρος τιμών γράφεται με .. (10..20), χωρίς όνομα μεταβλητής, χωρίς ΚΑΙ και χωρίς ΤΟΤΕ.',
  },
  {
    id: 'sel-q3',
    unitId: 'select-case',
    question: '3. Τι θα εμφανίσει στην οθόνη ο παρακάτω κώδικας για ημ = 3;',
    code: "ΔΙΑΒΑΣΕ ημ\nΕΠΙΛΕΞΕ ημ\n  ΠΕΡΙΠΤΩΣΗ 1\n    ΓΡΑΨΕ 'Α'\n  ΠΕΡΙΠΤΩΣΗ 2, 3, 4\n    ΓΡΑΨΕ 'Β'\n  ΠΕΡΙΠΤΩΣΗ 3..6\n    ΓΡΑΨΕ 'Γ'\n  ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ\n    ΓΡΑΨΕ 'Δ'\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ",
    options: ['Β', 'Β και Γ', 'Γ', 'Δ'],
    correctIndex: 0,
    feedback:
      "Η τιμή 3 ταιριάζει πρώτα στην ΠΕΡΙΠΤΩΣΗ 2, 3, 4, οπότε εκτελείται το 'Β' και η εκτέλεση συνεχίζει μετά το ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ.",
  },
  {
    id: 'sel-q4',
    unitId: 'select-case',
    question: '4. Πώς γράφεται ο προαιρετικός εναλλακτικός κλάδος μέσα στη δομή ΕΠΙΛΕΞΕ;',
    options: ['ΑΛΛΙΩΣ', 'ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ', 'ΑΛΛΙΩΣ_ΠΕΡΙΠΤΩΣΗ', 'ΤΕΛΟΣ_ΑΛΛΙΩΣ'],
    correctIndex: 1,
    feedback:
      'Στη δομή ΕΠΙΛΕΞΕ χρησιμοποιούμε ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ (σε αντίθεση με το σκέτο ΑΛΛΙΩΣ της δομής ΑΝ).',
  },
  {
    id: 'sel-q5',
    unitId: 'select-case',
    question:
      '5. Τι συμβαίνει αν σε μια δομή ΕΠΙΛΕΞΕ δεν υπάρχει ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ και η έκφραση δεν ταιριάζει με καμία ΠΕΡΙΠΤΩΣΗ;',
    options: [
      'Εμφανίζεται σφάλμα εκτέλεσης.',
      'Εκτελείται η τελευταία ΠΕΡΙΠΤΩΣΗ.',
      'Δεν εκτελείται καμία εντολή της δομής και η ροή συνεχίζει μετά το ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ.',
      'Εκτελούνται όλες οι περιπτώσεις.',
    ],
    correctIndex: 2,
    feedback:
      'Το ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ είναι προαιρετικό: αν λείπει και δεν βρεθεί ταίριασμα, η δομή παρακάμπτεται κανονικά.',
  },
  {
    id: 'sel-q6',
    unitId: 'select-case',
    question: '6. Τι θα εμφανίσει στην οθόνη το παρακάτω τμήμα κώδικα για κ = 12;',
    code: 'κ ← 12\nΕΠΙΛΕΞΕ κ MOD 5\n  ΠΕΡΙΠΤΩΣΗ 0, 1\n    α ← 10\n  ΠΕΡΙΠΤΩΣΗ 2\n    α ← 20\n  ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ\n    α ← 30\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ\nΓΡΑΨΕ α',
    options: ['10', '20', '30', '2'],
    correctIndex: 1,
    feedback: 'Υπολογίζεται 12 MOD 5 = 2, οπότε επιλέγεται η ΠΕΡΙΠΤΩΣΗ 2 και α ← 20.',
  },
  {
    id: 'sel-q7',
    unitId: 'select-case',
    question:
      '7. Σωστό ή Λάθος: Στη ΓΛΩΣΣΑ, σε μια ΠΕΡΙΠΤΩΣΗ της δομής ΕΠΙΛΕΞΕ επιτρέπεται να γράψουμε συγκριτικό τελεστή χωρίς μεταβλητή, όπως «ΠΕΡΙΠΤΩΣΗ >= 10».',
    options: ['Σωστό', 'Λάθος'],
    correctIndex: 0,
    feedback:
      'Σωστό. Η ΓΛΩΣΣΑ υποστηρίζει διακριτές τιμές (1, 3), εύρη (10..20) και συγκριτικούς τελεστές (>= 10, < 0).',
  },
  {
    id: 'sel-q8',
    unitId: 'select-case',
    question: '8. Ποιο από τα παρακάτω τμήματα κώδικα περιέχει ΣΥΝΤΑΚΤΙΚΟ ΛΑΘΟΣ;',
    options: [
      "ΕΠΙΛΕΞΕ χαρ\n  ΠΕΡΙΠΤΩΣΗ 'Α', 'Ε'\n    ΓΡΑΨΕ 1\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ",
      'ΕΠΙΛΕΞΕ x\n  ΠΕΡΙΠΤΩΣΗ < 0\n    ΓΡΑΨΕ 0\n  ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ\n    ΓΡΑΨΕ x\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ',
      'ΕΠΙΛΕΞΕ x\n  ΠΕΡΙΠΤΩΣΗ 1..5\n    ΓΡΑΨΕ x\n  ΑΛΛΙΩΣ\n    ΓΡΑΨΕ 0\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ',
      'ΕΠΙΛΕΞΕ α + β\n  ΠΕΡΙΠΤΩΣΗ 10\n    ΓΡΑΨΕ 10\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ',
    ],
    correctIndex: 2,
    feedback:
      'Στην 3η επιλογή λείπει η λέξη ΠΕΡΙΠΤΩΣΗ μπροστά από το ΑΛΛΙΩΣ (πρέπει να είναι ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ).',
  },
  {
    id: 'sel-q9',
    unitId: 'select-case',
    question: '9. Τι θα εμφανίσει στην οθόνη ο παρακάτω αλγόριθμος για είσοδο β = 19;',
    code: "ΔΙΑΒΑΣΕ β\nΕΠΙΛΕΞΕ β\n  ΠΕΡΙΠΤΩΣΗ >= 10\n    ΓΡΑΨΕ 'Καλά'\n  ΠΕΡΙΠΤΩΣΗ >= 18.5\n    ΓΡΑΨΕ 'Άριστα'\n  ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ\n    ΓΡΑΨΕ 'Κάτω από τη βάση'\nΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ",
    options: ['Άριστα', 'Καλά', 'Καλά και Άριστα', 'Κάτω από τη βάση'],
    correctIndex: 1,
    feedback:
      "Επειδή η 1η ΠΕΡΙΠΤΩΣΗ (>= 10) ικανοποιείται για το 19, εκτελείται το 'Καλά' και το >= 18.5 δεν ελέγχεται ποτέ.",
  },
  {
    id: 'sel-q10',
    unitId: 'select-case',
    question:
      '10. Πότε προτιμάται η δομή ΕΠΙΛΕΞΕ σε σχέση με την πολλαπλή δομή ΑΝ ... ΑΛΛΙΩΣ_ΑΝ;',
    options: [
      'Όταν θέλουμε να επαναλάβουμε εντολές πολλές φορές.',
      'Όταν όλες οι περιπτώσεις εξαρτώνται από τις τιμές μίας και μόνο έκφρασης.',
      'Όταν κάθε κλάδος ελέγχει διαφορετική μεταβλητή (π.χ. x > 0 και y < 5).',
      'Όταν χρειαζόμαστε λογικούς τελεστές ΚΑΙ / Ή σε κάθε κλάδο.',
    ],
    correctIndex: 1,
    feedback:
      'Η ΕΠΙΛΕΞΕ χρησιμοποιείται όταν εξετάζουμε τις τιμές μίας μοναδικής έκφρασης, κάνοντας τον κώδικα πιο καθαρό και ευανάγνωστο.',
  },
  {
    id: 'sel-q11',
    unitId: 'select-case',
    question:
      '11. Ποιο είναι το καθεστώς της δομής ΕΠΙΛΕΞΕ στις Πανελλαδικές Εξετάσεις (ΓΕΛ) από το 2015 και μετά;',
    options: [
      'Είναι εκτός εξεταστέας ύλης· τα αντίστοιχα θέματα λύνονται με ΑΝ ... ΑΛΛΙΩΣ_ΑΝ.',
      'Είναι υποχρεωτική σε κάθε 3ο θέμα.',
      'Αντικατέστησε πλήρως τη δομή ΑΝ.',
      'Χρησιμοποιείται μόνο με πίνακες.',
    ],
    correctIndex: 0,
    feedback:
      'Η δομή ΕΠΙΛΕΞΕ εξαιρέθηκε από την εξεταστέα ύλη των Πανελλαδικών το 2015, ωστόσο η κατανόηση της ισοδυναμίας της με ΑΛΛΙΩΣ_ΑΝ παραμένει εξαιρετικά χρήσιμη.',
  },
  {
    id: 'sel-q12',
    unitId: 'select-case',
    question: '12. Ποια πολλαπλή δομή ΑΝ είναι ακριβώς ισοδύναμη με το «ΠΕΡΙΠΤΩΣΗ 10..20»;',
    options: [
      'ΑΝ (x >= 10) ΚΑΙ (x <= 20) ΤΟΤΕ',
      'ΑΝ (x > 10) ΚΑΙ (x < 20) ΤΟΤΕ',
      'ΑΝ (x >= 10) Ή (x <= 20) ΤΟΤΕ',
      'ΑΝ 10 <= x <= 20 ΤΟΤΕ',
    ],
    correctIndex: 0,
    feedback:
      'Το διάστημα 10..20 στη ΓΛΩΣΣΑ είναι κλειστό ([10, 20]) και γράφεται με ΑΝ (x >= 10) ΚΑΙ (x <= 20) ΤΟΤΕ.',
  },

  // Δομή ΜΕΧΡΙΣ_ΟΤΟΥ (10 ερωτήσεις)
  {
    id: 'rep-q1',
    unitId: 'repeat-loop',
    question: '1. Πόσες φορές το ελάχιστο εκτελείται το σώμα μιας δομής ΜΕΧΡΙΣ_ΟΤΟΥ;',
    options: ['0 φορές', '1 φορά', '2 φορές', 'Άπειρες φορές'],
    correctIndex: 1,
    feedback:
      'Η ΜΕΧΡΙΣ_ΟΤΟΥ είναι βρόχος μετελέγχου: οι εντολές εκτελούνται πρώτα και η συνθήκη ελέγχεται στο τέλος, άρα εκτελείται τουλάχιστον 1 φορά.',
  },
  {
    id: 'rep-q2',
    unitId: 'repeat-loop',
    question: '2. Πότε ΤΕΡΜΑΤΙΖΕΙ η εκτέλεση της δομής ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ ... ΜΕΧΡΙΣ_ΟΤΟΥ <συνθήκη>;',
    options: [
      'Όταν η <συνθήκη> αποτιμηθεί σε ΨΕΥΔΗΣ.',
      'Όταν η <συνθήκη> αποτιμηθεί σε ΑΛΗΘΗΣ.',
      'Μόλις εκτελεστεί η εντολή ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ.',
      'Πάντα μετά την 1η επανάληψη.',
    ],
    correctIndex: 1,
    feedback:
      'Στη ΜΕΧΡΙΣ_ΟΤΟΥ ο βρόχος επαναλαμβάνεται όσο η συνθήκη είναι ΨΕΥΔΗΣ και τερματίζει μόλις η συνθήκη γίνει ΑΛΗΘΗΣ.',
  },
  {
    id: 'rep-q3',
    unitId: 'repeat-loop',
    question: '3. Τι θα εμφανίσει στην οθόνη ο παρακάτω αλγόριθμος;',
    code: 'x ← 10\nΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  x ← x + 5\nΜΕΧΡΙΣ_ΟΤΟΥ x > 0\nΓΡΑΨΕ x',
    options: ['10', '15', '0', 'Δεν τερματίζει ποτέ'],
    correctIndex: 1,
    feedback:
      'Εκτελείται 1 φορά: x ← 10 + 5 = 15. Έπειτα ελέγχεται 15 > 0 → ΑΛΗΘΗΣ, οπότε ο βρόχος τερματίζει και εμφανίζεται 15.',
  },
  {
    id: 'rep-q4',
    unitId: 'repeat-loop',
    question: '4. Τι θα εμφανίσει το παρακάτω τμήμα κώδικα στη ΓΛΩΣΣΑ;',
    code: 'α ← 1\nπλ ← 0\nΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  α ← α * 3\n  πλ ← πλ + 1\nΜΕΧΡΙΣ_ΟΤΟΥ α >= 20\nΓΡΑΨΕ πλ',
    options: ['2', '3', '4', '27'],
    correctIndex: 1,
    feedback:
      '1η επαν.: α=3, πλ=1 (3>=20 Ψ). 2η επαν.: α=9, πλ=2 (9>=20 Ψ). 3η επαν.: α=27, πλ=3 (27>=20 Α → έξοδος). Εμφανίζεται 3.',
  },
  {
    id: 'rep-q5',
    unitId: 'repeat-loop',
    question:
      '5. Ποια εντολή ΜΕΧΡΙΣ_ΟΤΟΥ είναι λογικά ισοδύναμη (για ίδιες επαναλήψεις μετά την 1η) με το «ΟΣΟ x <> -1 ΚΑΙ κ < 5 ΕΠΑΝΑΛΑΒΕ»;',
    options: [
      'ΜΕΧΡΙΣ_ΟΤΟΥ x = -1 ΚΑΙ κ >= 5',
      'ΜΕΧΡΙΣ_ΟΤΟΥ x = -1 Ή κ >= 5',
      'ΜΕΧΡΙΣ_ΟΤΟΥ x <> -1 Ή κ < 5',
      'ΜΕΧΡΙΣ_ΟΤΟΥ x = -1 Ή κ > 5',
    ],
    correctIndex: 1,
    feedback:
      'Η συνθήκη τερματισμού είναι η άρνηση της συνθήκης συνέχισης (το ΚΑΙ γίνεται Ή και αντιστρέφονται τα συγκριτικά): ΟΧΙ(x <> -1 ΚΑΙ κ < 5) ⇔ x = -1 Ή κ >= 5.',
  },
  {
    id: 'rep-q6',
    unitId: 'repeat-loop',
    question: '6. Ποιο από τα παρακάτω τμήματα κώδικα περιέχει ΣΥΝΤΑΚΤΙΚΟ ΛΑΘΟΣ;',
    options: [
      'ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  ΔΙΑΒΑΣΕ ν\nΜΕΧΡΙΣ_ΟΤΟΥ ν > 0',
      'ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  i ← i + 1\nΜΕΧΡΙΣ_ΟΤΟΥ i = 10\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  ΓΡΑΨΕ x\n  x ← x - 1\nΜΕΧΡΙΣ_ΟΤΟΥ x <= 0',
      'ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  άθρ ← άθρ + κ\n  κ ← κ + 2\nΜΕΧΡΙΣ_ΟΤΟΥ κ > 20',
    ],
    correctIndex: 1,
    feedback:
      'Η δομή ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ κλείνει απευθείας με ΜΕΧΡΙΣ_ΟΤΟΥ <συνθήκη> και δεν δέχεται ποτέ ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ.',
  },
  {
    id: 'rep-q7',
    unitId: 'repeat-loop',
    question:
      '7. Σωστό ή Λάθος: Σε έναν έλεγχο εγκυρότητας εισόδου (π.χ. να διαβάζεται βαθμός στο [0, 20]), η ΜΕΧΡΙΣ_ΟΤΟΥ είναι καταλληλότερη από την ΟΣΟ.',
    options: ['Σωστό', 'Λάθος'],
    correctIndex: 0,
    feedback:
      'Σωστό. Θέλουμε να διαβαστεί ο βαθμός τουλάχιστον 1 φορά και να επαναληφθεί η ανάγνωση μόνο αν δοθεί άκυρη τιμή.',
  },
  {
    id: 'rep-q8',
    unitId: 'repeat-loop',
    question: '8. Ποια συνθήκη ελέγχου εγκυρότητας αποδέχεται ΜΟΝΟ θετικούς άρτιους αριθμούς;',
    code: 'ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  ΔΙΑΒΑΣΕ ν\nΜΕΧΡΙΣ_ΟΤΟΥ ____________',
    options: [
      'ν > 0 ΚΑΙ ν MOD 2 = 0',
      'ν <= 0 Ή ν MOD 2 <> 0',
      'ν > 0 Ή ν MOD 2 = 0',
      'ν < 0 ΚΑΙ ν MOD 2 = 1',
    ],
    correctIndex: 0,
    feedback:
      'Στο ΜΕΧΡΙΣ_ΟΤΟΥ γράφουμε τη συνθήκη τερματισμού, δηλαδή πότε η τιμή είναι αποδεκτή (ν > 0 ΚΑΙ ν MOD 2 = 0). Υπενθύμιση: στη ΓΛΩΣΣΑ ο τελεστής MOD ορίζεται αυστηρά για θετικούς ακεραίους (στην πράξη για πλήρη αυστηρότητα χωρίς βραχυκύκλωμα προηγείται ξεχωριστός έλεγχος ν > 0).',
  },
  {
    id: 'rep-q9',
    unitId: 'repeat-loop',
    question: '9. Τι θα εμφανίσει ο παρακάτω αλγόριθμος;',
    code: 'ν ← 50\nπλ ← 0\nΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  πλ ← πλ + 1\n  ν ← ν DIV 10\nΜΕΧΡΙΣ_ΟΤΟΥ ν = 0\nΓΡΑΨΕ πλ',
    options: ['1', '2', '3', '5'],
    correctIndex: 1,
    feedback:
      '1η επαν.: πλ=1, ν=5 (5=0 Ψ). 2η επαν.: πλ=2, ν=0 (0=0 Α → τέλος). Εμφανίζεται πλ = 2.',
  },
  {
    id: 'rep-q10',
    unitId: 'repeat-loop',
    question: '10. Πότε ο βρόχος ΟΣΟ και ο βρόχος ΜΕΧΡΙΣ_ΟΤΟΥ ΔΕΝ είναι ισοδύναμοι;',
    options: [
      'Όταν το σώμα περιέχει πάνω από 3 εντολές.',
      'Όταν χρησιμοποιούν ακέραιες μεταβλητές.',
      'Όταν χρειάζεται η πιθανότητα να εκτελεστεί το σώμα 0 φορές.',
      'Όταν η συνθήκη έχει λογικό τελεστή ΚΑΙ.',
    ],
    correctIndex: 2,
    feedback:
      'Η ΟΣΟ μπορεί να εκτελεστεί 0 φορές, ενώ η ΜΕΧΡΙΣ_ΟΤΟΥ εκτελείται υποχρεωτικά τουλάχιστον 1 φορά.',
  },
  {
    id: 'rep-q11',
    unitId: 'repeat-loop',
    question:
      '11. Γιατί η παρακάτω συνθήκη ελέγχου εγκυρότητας είναι ΛΑΘΟΣ για έλεγχο βαθμού στο [0, 20];',
    code: 'ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  ΔΙΑΒΑΣΕ β\nΜΕΧΡΙΣ_ΟΤΟΥ β >= 0 Ή β <= 20',
    options: [
      'Γιατί κάθε αριθμός είναι είτε >= 0 είτε <= 20, άρα η συνθήκη είναι πάντα ΑΛΗΘΗΣ και δέχεται ακόμα και -5 ή 50.',
      'Γιατί δεν έχει ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ.',
      'Γιατί το ΜΕΧΡΙΣ_ΟΤΟΥ δεν δέχεται το Ή.',
      'Είναι σωστή.',
    ],
    correctIndex: 0,
    feedback:
      'Παγίδα αντιστροφής συνθήκης! Για να σταματήσει όταν ο βαθμός είναι έγκυρος [0, 20], χρειαζόμαστε (β >= 0) ΚΑΙ (β <= 20).',
  },
  {
    id: 'rep-q12',
    unitId: 'repeat-loop',
    question: '12. Πόσες φορές θα εκτελεστεί το σώμα του παρακάτω βρόχου;',
    code: 'i ← 10\nΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ\n  i ← i - 4\nΜΕΧΡΙΣ_ΟΤΟΥ i <= 3',
    options: ['1 φορά', '2 φορές', '3 φορές', '0 φορές'],
    correctIndex: 1,
    feedback:
      '1η επαν.: i = 6 (6 <= 3 Ψευδής). 2η επαν.: i = 2 (2 <= 3 Αληθής → τερματισμός). Εκτελείται 2 φορές.',
  },

  // Δομή ΓΙΑ (10 ερωτήσεις)
  {
    id: 'for-q1',
    unitId: 'for-loop',
    question: '1. Πόσες φορές θα εκτελεστεί το σώμα του παρακάτω βρόχου ΓΙΑ;',
    code: 'ΓΙΑ i ΑΠΟ 3 ΜΕΧΡΙ 11 ΜΕ_ΒΗΜΑ 2\n  ΓΡΑΨΕ i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
    options: ['4 φορές', '5 φορές', '6 φορές', '9 φορές'],
    correctIndex: 1,
    feedback:
      'Τύπος: ((11 - 3) DIV 2) + 1 = (8 DIV 2) + 1 = 5 επαναλήψεις (για i = 3, 5, 7, 9, 11).',
  },
  {
    id: 'for-q2',
    unitId: 'for-loop',
    question: '2. Τι θα εμφανίσει στην οθόνη το παρακάτω τμήμα κώδικα;',
    code: 'άθρ ← 0\nΓΙΑ i ΑΠΟ 10 ΜΕΧΡΙ 2\n  άθρ ← άθρ + i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΓΡΑΨΕ άθρ',
    options: ['54', '45', '0', '10'],
    correctIndex: 2,
    feedback:
      'Επειδή παραλείπεται το ΜΕ_ΒΗΜΑ, το βήμα είναι +1. Καθώς 10 > 2, ο βρόχος εκτελείται 0 φορές και το άθρ παραμένει 0.',
  },
  {
    id: 'for-q3',
    unitId: 'for-loop',
    question: '3. Τι θα εμφανίσει στην οθόνη το παρακάτω τμήμα κώδικα;',
    code: 'ΓΙΑ i ΑΠΟ 7 ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -3\n  ΓΡΑΨΕ i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
    options: ['7  4  1', '7  4', '1  4  7', 'Δεν εκτελείται καμία φορά'],
    correctIndex: 0,
    feedback:
      'Με ΜΕ_ΒΗΜΑ -3 ο μετρητής i παίρνει τις τιμές 7, 4, 1. Στην επόμενη τιμή (-2 < 1) τερματίζει.',
  },
  {
    id: 'for-q4',
    unitId: 'for-loop',
    question: '4. Ποια είναι η προεπιλεγμένη τιμή του βήματος στη δομή ΓΙΑ όταν δεν γράφουμε ΜΕ_ΒΗΜΑ;',
    options: ['0', '1', '-1', '2'],
    correctIndex: 1,
    feedback:
      'Όταν παραλείπεται το τμήμα ΜΕ_ΒΗΜΑ, η ΓΛΩΣΣΑ θεωρεί αυτόματα βήμα ίσο με 1.',
  },
  {
    id: 'for-q5',
    unitId: 'for-loop',
    question: '5. Ποιο από τα παρακάτω τμήματα κώδικα περιέχει ΛΑΘΟΣ σύμφωνα με τους κανόνες της ΓΛΩΣΣΑΣ;',
    options: [
      'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν\n  άθρ ← άθρ + i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΓΙΑ i ΑΠΟ 5 ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -1\n  ΓΡΑΨΕ i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 10\n  i ← i + 2\n  ΓΡΑΨΕ i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΓΙΑ κ ΑΠΟ 2 ΜΕΧΡΙ 8 ΜΕ_ΒΗΜΑ 2\n  πλ ← πλ + 1\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
    ],
    correctIndex: 2,
    feedback:
      'Απαγορεύεται ρητά η μεταβολή της μεταβλητής-μετρητή (i ← i + 2) μέσα στο σώμα της δομής ΓΙΑ.',
  },
  {
    id: 'for-q6',
    unitId: 'for-loop',
    question: '6. Ποια δεσμευμένη λέξη τερματίζει υποχρεωτικά τη δομή ΓΙΑ στη ΓΛΩΣΣΑ;',
    options: ['ΤΕΛΟΣ_ΓΙΑ', 'ΤΕΛΟΣ_ΒΡΟΧΟΥ', 'ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ', 'ΜΕΧΡΙΣ_ΟΤΟΥ'],
    correctIndex: 2,
    feedback:
      'Τόσο η ΟΣΟ όσο και η ΓΙΑ τερματίζουν υποχρεωτικά με τη λέξη ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ.',
  },
  {
    id: 'for-q7',
    unitId: 'for-loop',
    question:
      '7. Σωστό ή Λάθος: Σε μια δομή ΓΙΑ, οι αρχικές και τελικές τιμές (π.χ. ΑΠΟ α ΜΕΧΡΙ β) μπορεί να είναι αριθμητικές εκφράσεις ή μεταβλητές, όχι μόνο σταθερές.',
    options: ['Σωστό', 'Λάθος'],
    correctIndex: 0,
    feedback:
      'Σωστό. Για παράδειγμα: ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν - 1 ή ΓΙΑ i ΑΠΟ α ΜΕΧΡΙ 2 * α.',
  },
  {
    id: 'for-q8',
    unitId: 'for-loop',
    question: '8. Τι θα εμφανίσει το παρακάτω τμήμα κώδικα;',
    code: 'π ← 1\nΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 4\n  π ← π * i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΓΡΑΨΕ π',
    options: ['6', '8', '24', '12'],
    correctIndex: 2,
    feedback:
      'π = 1 * 2 = 2, έπειτα 2 * 3 = 6, έπειτα 6 * 4 = 24. Εμφανίζεται 24.',
  },
  {
    id: 'for-q9',
    unitId: 'for-loop',
    question: '9. Πόσες φορές εκτελείται η εντολή «ΓΡΑΨΕ i» στον παρακάτω κώδικα;',
    code: 'ΓΙΑ i ΑΠΟ 4 ΜΕΧΡΙ 4\n  ΓΡΑΨΕ i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
    options: ['0 φορές', '1 φορά', '4 φορές', 'Άπειρες φορές'],
    correctIndex: 1,
    feedback:
      'Όταν αρχή = τέλος (= 4), ο έλεγχος 4 <= 4 είναι ΑΛΗΘΗΣ, εκτελείται 1 φορά για i = 4 και μετά i = 5 > 4 τερματίζει.',
  },
  {
    id: 'for-q10',
    unitId: 'for-loop',
    question: '10. Ποια από τις παρακάτω δομές είναι καταλληλότερη όταν γνωρίζουμε από πριν ακριβώς πόσες φορές θα επαναληφθεί μια διαδικασία;',
    options: ['ΑΡΧΗ_ΕΠΑΝΑΛΗΨΗΣ ... ΜΕΧΡΙΣ_ΟΤΟΥ', 'ΟΣΟ ... ΕΠΑΝΑΛΑΒΕ', 'ΓΙΑ ... ΑΠΟ ... ΜΕΧΡΙ', 'ΕΠΙΛΕΞΕ'],
    correctIndex: 2,
    feedback:
      'Η δομή ΓΙΑ είναι ο καθορισμένος βρόχος που προτιμάται όταν το πλήθος των επαναλήψεων είναι εκ των προτέρων γνωστό.',
  },
  {
    id: 'for-q11',
    unitId: 'for-loop',
    question: '11. Ποιο από τα παρακάτω τμήματα κώδικα με εμφωλευμένους βρόχους ΓΙΑ περιέχει ΛΑΘΟΣ;',
    options: [
      'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4\n    ΓΡΑΨΕ i, j\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3\n  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4\n    ΓΡΑΨΕ i\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5\n  ΓΙΑ j ΑΠΟ i ΜΕΧΡΙ 5\n    ΓΡΑΨΕ j\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΓΙΑ i ΑΠΟ 5 ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -1\n  ΓΡΑΨΕ i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
    ],
    correctIndex: 1,
    feedback:
      'Στη ΓΛΩΣΣΑ οι εμφωλευμένοι βρόχοι ΓΙΑ απαγορεύεται να χρησιμοποιούν τον ίδιο μετρητή (i και στους δύο).',
  },
  {
    id: 'for-q12',
    unitId: 'for-loop',
    question: '12. Πόσες φορές θα εκτελεστεί η εντολή ΓΡΑΨΕ στον παρακάτω εμφωλευμένο βρόχο;',
    code: 'ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 4\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ i\n    ΓΡΑΨΕ i, j\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
    options: ['4 φορές', '8 φορές', '10 φορές', '16 φορές'],
    correctIndex: 2,
    feedback:
      'Για i=1 εκτελείται 1 φορά, για i=2 (2), i=3 (3), i=4 (4). Συνολικά 1 + 2 + 3 + 4 = 10 φορές.',
  },
  ...ARRAY_QUIZZES_PART1,
  ...ARRAY_QUIZZES_PART2,
  ...MATRIX_QUIZZES_PART1,
  ...MATRIX_QUIZZES_PART2,
  ...SUBPROGRAM_QUIZZES,
  ...DS_QUIZZES,
];
