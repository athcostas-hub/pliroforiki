import type {
  CodeExample,
  SimStep,
  SubprogramBinding,
  SubprogramStackFrame,
  SubprogramVarEntry,
  UnitContent,
} from '../../types/aepp';

function makeProcStep(params: {
  lineIndex: number;
  stateKind?: SimStep['stateKind'];
  condLabel: string;
  vars: Record<string, string | number>;
  outputs: string[];
  explanation: string;
  phase: 'caller' | 'call' | 'subprogram' | 'return';
  callerName: string;
  subName: string;
  callExpression?: string;
  callerVars: SubprogramVarEntry[];
  subActive: boolean;
  subVars: SubprogramVarEntry[];
  bindings: SubprogramBinding[];
  arrayPreview?: {
    name: string;
    items: Array<{ index: number; value: number | string; highlight?: boolean }>;
  };
  callStack?: SubprogramStackFrame[];
  errorNote?: string;
  callHistory?: string[];
  statusText?: string;
}): SimStep {
  return {
    lineIndex: params.lineIndex,
    stateKind: params.stateKind ?? 'neutral',
    activeNodeId: `node-${params.phase}`,
    condLabel: params.condLabel,
    path: [],
    vars: params.vars,
    outputs: params.outputs,
    explanation: params.explanation,
    subprogramState: {
      kind: 'procedure',
      phase: params.phase,
      callerName: params.callerName,
      subName: params.subName,
      callExpression: params.callExpression,
      callerVars: params.callerVars,
      subActive: params.subActive,
      subVars: params.subVars,
      bindings: params.bindings,
      arrayPreview: params.arrayPreview,
      callStack: params.callStack,
      errorNote: params.errorNote,
      callHistory: params.callHistory,
      statusText: params.statusText,
    },
  };
}

const PROC_EXAMPLES: CodeExample[] = [
  {
    id: 'proc-swap',
    title: 'Αντιμετάθεση Τιμών (Swap)',
    summary:
      'Κλασική ΔΙΑΔΙΚΑΣΙΑ που δέχεται δύο μεταβλητές με αναφορά και ανταλλάσσει τις τιμές τους στο κύριο πρόγραμμα.',
    inputsSpec: [
      { name: 'χ', min: -50, max: 99, step: 1 },
      { name: 'ψ', min: -50, max: 99, step: 1 },
    ],
    presets: [
      { label: 'χ = 10, ψ = 25', values: { χ: 10, ψ: 25 } },
      { label: 'χ = 7, ψ = 3', values: { χ: 7, ψ: 3 } },
      { label: 'χ = -4, ψ = 18', values: { χ: -4, ψ: 18 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Κύριο_Αντιμετάθεση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: χ, ψ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ χ, ψ',
      '  ΚΑΛΕΣΕ Αντιμετάθεση(χ, ψ)',
      '  ΓΡΑΨΕ χ, ψ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΔΙΑΔΙΚΑΣΙΑ Αντιμετάθεση(α, β)',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α, β, temp',
      'ΑΡΧΗ',
      '  temp ← α',
      '  α ← β',
      '  β ← temp',
      'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ΔΙΑΒΑΣΕ χ, ψ', out: 'ΓΡΑΨΕ χ, ψ' },
    buildSteps(values) {
      const x = Math.trunc(values.χ ?? 10);
      const y = Math.trunc(values.ψ ?? 25);
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Κύριο_Αντιμετάθεση';
      const subName = 'Αντιμετάθεση(α, β)';

      return [
        makeProcStep({
          lineIndex: 4,
          condLabel: 'Είσοδος',
          vars: { χ: x, ψ: y },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ χ, ψ: Αρχικές τιμές χ = ${x} και ψ = ${y}.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x, highlight: true },
            { name: 'ψ', value: y, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
        makeProcStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: 'ΚΑΛΕΣΕ Αντιμετάθεση',
          vars: { χ: x, ψ: y, α: x, β: y },
          outputs: [],
          explanation: `ΚΑΛΕΣΕ Αντιμετάθεση(χ, ψ): Σύνδεση με αναφορά χ ↔ α (${x}) και ψ ↔ β (${y}).`,
          phase: 'call',
          callerName,
          subName,
          callExpression: `ΚΑΛΕΣΕ Αντιμετάθεση(χ, ψ)`,
          callerVars: [
            { name: 'χ', value: x },
            { name: 'ψ', value: y },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: x, role: 'param', highlight: true },
            { name: 'β', value: y, role: 'param', highlight: true },
            { name: 'temp', value: '?', role: 'local' },
          ],
          bindings: [
            { actualName: 'χ', actualValue: x, formalName: 'α', formalValue: x, mode: 'inout' },
            { actualName: 'ψ', actualValue: y, formalName: 'β', formalValue: y, mode: 'inout' },
          ],
        }),
        makeProcStep({
          lineIndex: 13,
          condLabel: `temp ← ${x}`,
          vars: { α: x, β: y, temp: x },
          outputs: [],
          explanation: `temp ← α (${x}): Αποθήκευση της πρώτης τιμής στην τοπική βοηθητική μεταβλητή temp.`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x },
            { name: 'ψ', value: y },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: x, role: 'param' },
            { name: 'β', value: y, role: 'param' },
            { name: 'temp', value: x, role: 'local', highlight: true },
          ],
          bindings: [
            { actualName: 'χ', actualValue: x, formalName: 'α', formalValue: x, mode: 'inout' },
            { actualName: 'ψ', actualValue: y, formalName: 'β', formalValue: y, mode: 'inout' },
          ],
        }),
        makeProcStep({
          lineIndex: 14,
          stateKind: 'true',
          condLabel: `α ← ${y}`,
          vars: { α: y, β: y, temp: x },
          outputs: [],
          explanation: `α ← β (${y}): Επειδή υπάρχει αναφορά, ενημερώνεται η α (και άρα η χ του κυρίου προγράμματος!).`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: y, highlight: true },
            { name: 'ψ', value: y },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: y, role: 'param', highlight: true },
            { name: 'β', value: y, role: 'param' },
            { name: 'temp', value: x, role: 'local' },
          ],
          bindings: [
            { actualName: 'χ', actualValue: y, formalName: 'α', formalValue: y, mode: 'inout', changed: true },
            { actualName: 'ψ', actualValue: y, formalName: 'β', formalValue: y, mode: 'inout' },
          ],
        }),
        makeProcStep({
          lineIndex: 15,
          stateKind: 'true',
          condLabel: `β ← ${x}`,
          vars: { α: y, β: x, temp: x },
          outputs: [],
          explanation: `β ← temp (${x}): Ενημερώνεται και η β (δηλαδή η ψ του κυρίου προγράμματος).`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: y },
            { name: 'ψ', value: x, highlight: true },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: y, role: 'param' },
            { name: 'β', value: x, role: 'param', highlight: true },
            { name: 'temp', value: x, role: 'local' },
          ],
          bindings: [
            { actualName: 'χ', actualValue: y, formalName: 'α', formalValue: y, mode: 'inout', changed: true },
            { actualName: 'ψ', actualValue: x, formalName: 'β', formalValue: x, mode: 'inout', changed: true },
          ],
        }),
        makeProcStep({
          lineIndex: 16,
          stateKind: 'true',
          condLabel: 'Επιστροφή ΔΙΑΔΙΚΑΣΙΑΣ',
          vars: { χ: y, ψ: x },
          outputs: [],
          explanation: `ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ: Οι αλλαγές (${y}, ${x}) επιστρέφουν στο κύριο πρόγραμμα.`,
          phase: 'return',
          callerName,
          subName,
          callExpression: `χ = ${y}, ψ = ${x}`,
          callerVars: [
            { name: 'χ', value: y, highlight: true },
            { name: 'ψ', value: x, highlight: true },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: y, role: 'param', highlight: true },
            { name: 'β', value: x, role: 'param', highlight: true },
          ],
          bindings: [
            { actualName: 'χ', actualValue: y, formalName: 'α', formalValue: y, mode: 'inout', changed: true },
            { actualName: 'ψ', actualValue: x, formalName: 'β', formalValue: x, mode: 'inout', changed: true },
          ],
        }),
        makeProcStep({
          lineIndex: 6,
          condLabel: 'Έξοδος',
          vars: { χ: y, ψ: x },
          outputs: [`${y} ${x}`],
          explanation: `ΓΡΑΨΕ χ, ψ: Εμφανίζεται ${y} και ${x} — η αντιμετάθεση πέτυχε!`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: y, highlight: true },
            { name: 'ψ', value: x, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
      ];
    },
  },
  {
    id: 'proc-two-results',
    title: 'Επιστροφή 2 Αποτελεσμάτων (DIV & MOD)',
    summary:
      'Η ΔΙΑΔΙΚΑΣΙΑ δέχεται 2 παραμέτρους εισόδου (δ, γ) και επιστρέφει ταυτόχρονα 2 αποτελέσματα εξόδου (πηλ, υπ).',
    inputsSpec: [
      { name: 'δ', min: 1, max: 100, step: 1 },
      { name: 'γ', min: 1, max: 20, step: 1 },
    ],
    presets: [
      { label: 'δ = 17, γ = 5', values: { δ: 17, γ: 5 } },
      { label: 'δ = 42, γ = 6', values: { δ: 42, γ: 6 } },
      { label: 'δ = 29, γ = 4', values: { δ: 29, γ: 4 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Πηλίκο_Υπόλοιπο',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: δ, γ, π, υ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ δ, γ',
      '  ΚΑΛΕΣΕ Διαίρεση(δ, γ, π, υ)',
      '  ΓΡΑΨΕ π, υ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΔΙΑΔΙΚΑΣΙΑ Διαίρεση(α, β, πηλ, υπ)',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α, β, πηλ, υπ',
      'ΑΡΧΗ',
      '  πηλ ← α DIV β',
      '  υπ ← α MOD β',
      'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ΔΙΑΒΑΣΕ δ, γ', out: 'ΓΡΑΨΕ π, υ' },
    buildSteps(values) {
      const d = Math.max(1, Math.trunc(values.δ ?? 17));
      const g = Math.max(1, Math.trunc(values.γ ?? 5));
      const q = Math.floor(d / g);
      const r = d % g;
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Πηλίκο_Υπόλοιπο';
      const subName = 'Διαίρεση(α, β, πηλ, υπ)';

      return [
        makeProcStep({
          lineIndex: 4,
          condLabel: 'Είσοδος',
          vars: { δ: d, γ: g, π: '?', υ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ δ, γ: δ = ${d}, γ = ${g}. Οι μεταβλητές π, υ δεν έχουν ακόμη τιμή.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'δ', value: d, highlight: true },
            { name: 'γ', value: g, highlight: true },
            { name: 'π', value: '?' },
            { name: 'υ', value: '?' },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
        makeProcStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: 'Κλήση με 4 Παραμέτρους',
          vars: { δ: d, γ: g, α: d, β: g },
          outputs: [],
          explanation: `ΚΑΛΕΣΕ Διαίρεση(${d}, ${g}, π, υ): α, β λειτουργούν ως είσοδος και πηλ, υπ ως έξοδος.`,
          phase: 'call',
          callerName,
          subName,
          callExpression: `ΚΑΛΕΣΕ Διαίρεση(δ, γ, π, υ)`,
          callerVars: [
            { name: 'δ', value: d },
            { name: 'γ', value: g },
            { name: 'π', value: '?' },
            { name: 'υ', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: d, role: 'param' },
            { name: 'β', value: g, role: 'param' },
            { name: 'πηλ', value: '?', role: 'param' },
            { name: 'υπ', value: '?', role: 'param' },
          ],
          bindings: [
            { actualName: 'δ', actualValue: d, formalName: 'α', formalValue: d, mode: 'in' },
            { actualName: 'γ', actualValue: g, formalName: 'β', formalValue: g, mode: 'in' },
            { actualName: 'π', actualValue: '?', formalName: 'πηλ', formalValue: '?', mode: 'out' },
            { actualName: 'υ', actualValue: '?', formalName: 'υπ', formalValue: '?', mode: 'out' },
          ],
        }),
        makeProcStep({
          lineIndex: 13,
          stateKind: 'true',
          condLabel: `πηλ ← ${q}`,
          vars: { α: d, β: g, πηλ: q, υπ: '?' },
          outputs: [],
          explanation: `πηλ ← ${d} DIV ${g} = ${q}. Ενημερώνεται το 1ο αποτέλεσμα εξόδου (π).`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'δ', value: d },
            { name: 'γ', value: g },
            { name: 'π', value: q, highlight: true },
            { name: 'υ', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: d, role: 'param' },
            { name: 'β', value: g, role: 'param' },
            { name: 'πηλ', value: q, role: 'param', highlight: true },
            { name: 'υπ', value: '?', role: 'param' },
          ],
          bindings: [
            { actualName: 'δ', actualValue: d, formalName: 'α', formalValue: d, mode: 'in' },
            { actualName: 'γ', actualValue: g, formalName: 'β', formalValue: g, mode: 'in' },
            { actualName: 'π', actualValue: q, formalName: 'πηλ', formalValue: q, mode: 'out', changed: true },
            { actualName: 'υ', actualValue: '?', formalName: 'υπ', formalValue: '?', mode: 'out' },
          ],
        }),
        makeProcStep({
          lineIndex: 14,
          stateKind: 'true',
          condLabel: `υπ ← ${r}`,
          vars: { α: d, β: g, πηλ: q, υπ: r },
          outputs: [],
          explanation: `υπ ← ${d} MOD ${g} = ${r}. Ενημερώνεται και το 2ο αποτέλεσμα εξόδου (υ).`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'δ', value: d },
            { name: 'γ', value: g },
            { name: 'π', value: q },
            { name: 'υ', value: r, highlight: true },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: d, role: 'param' },
            { name: 'β', value: g, role: 'param' },
            { name: 'πηλ', value: q, role: 'param' },
            { name: 'υπ', value: r, role: 'param', highlight: true },
          ],
          bindings: [
            { actualName: 'δ', actualValue: d, formalName: 'α', formalValue: d, mode: 'in' },
            { actualName: 'γ', actualValue: g, formalName: 'β', formalValue: g, mode: 'in' },
            { actualName: 'π', actualValue: q, formalName: 'πηλ', formalValue: q, mode: 'out', changed: true },
            { actualName: 'υ', actualValue: r, formalName: 'υπ', formalValue: r, mode: 'out', changed: true },
          ],
        }),
        makeProcStep({
          lineIndex: 6,
          stateKind: 'true',
          condLabel: 'Επιστροφή & Έξοδος',
          vars: { δ: d, γ: g, π: q, υ: r },
          outputs: [`${q} ${r}`],
          explanation: `ΓΡΑΨΕ π, υ: Επιστράφηκαν 2 αποτελέσματα (${q} και ${r}) — κάτι που δεν γίνεται με ΣΥΝΑΡΤΗΣΗ.`,
          phase: 'return',
          callerName,
          subName,
          callExpression: `π = ${q}, υ = ${r}`,
          callerVars: [
            { name: 'δ', value: d },
            { name: 'γ', value: g },
            { name: 'π', value: q, highlight: true },
            { name: 'υ', value: r, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [
            { actualName: 'π', actualValue: q, formalName: 'πηλ', formalValue: q, mode: 'out', changed: true },
            { actualName: 'υ', actualValue: r, formalName: 'υπ', formalValue: r, mode: 'out', changed: true },
          ],
        }),
      ];
    },
  },
  {
    id: 'proc-positional-binding',
    title: 'Αντιστοίχιση κατά Θέση (Παγίδα!)',
    summary:
      'Κλασική παγίδα Πανελλαδικών: το κύριο πρόγραμμα καλεί ΚΑΛΕΣΕ Αλλαγή(β, α) ενώ η διαδικασία έχει (α, β)! Η σύνδεση γίνεται ΚΑΤΑ ΘΕΣΗ.',
    inputsSpec: [
      { name: 'α', min: 1, max: 30, step: 1 },
      { name: 'β', min: 1, max: 30, step: 1 },
    ],
    presets: [
      { label: 'α = 3, β = 10', values: { α: 3, β: 10 } },
      { label: 'α = 8, β = 4', values: { α: 8, β: 4 } },
      { label: 'α = 5, β = 5', values: { α: 5, β: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Παγίδα_Θέσης',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α, β',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ α, β',
      '  ΚΑΛΕΣΕ Αλλαγή(β, α)',
      '  ΓΡΑΨΕ α, β',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΔΙΑΔΙΚΑΣΙΑ Αλλαγή(α, β)',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α, β',
      'ΑΡΧΗ',
      '  α ← α + 5',
      '  β ← β * 2',
      'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ΔΙΑΒΑΣΕ α, β', out: 'ΓΡΑΨΕ α, β' },
    buildSteps(values) {
      const a0 = Math.trunc(values.α ?? 3);
      const b0 = Math.trunc(values.β ?? 10);
      const bFinal = b0 + 5; // formal α points to caller β!
      const aFinal = a0 * 2; // formal β points to caller α!
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Παγίδα_Θέσης';
      const subName = 'Αλλαγή(α, β)';

      return [
        makeProcStep({
          lineIndex: 4,
          condLabel: 'Είσοδος',
          vars: { α: a0, β: b0 },
          outputs: [],
          explanation: `Αρχικές τιμές στο Κύριο Πρόγραμμα: α = ${a0}, β = ${b0}.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'α (κύριο)', value: a0, highlight: true },
            { name: 'β (κύριο)', value: b0, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
        makeProcStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: 'Κλήση Αντίστροφα: (β, α)',
          vars: { 'α(κύριο)': a0, 'β(κύριο)': b0 },
          outputs: [],
          explanation: `Προσοχή! ΚΑΛΕΣΕ Αλλαγή(β, α): Η 1η πραγματική (β=${b0}) συνδέεται με την 1η τυπική (α), και η 2η (α=${a0}) με τη 2η (β)!`,
          phase: 'call',
          callerName,
          subName,
          callExpression: `ΚΑΛΕΣΕ Αλλαγή(β, α)`,
          callerVars: [
            { name: 'α (κύριο)', value: a0 },
            { name: 'β (κύριο)', value: b0 },
          ],
          subActive: true,
          subVars: [
            { name: 'α (τυπική)', value: b0, role: 'param', highlight: true },
            { name: 'β (τυπική)', value: a0, role: 'param', highlight: true },
          ],
          bindings: [
            { actualName: 'β (1η θ.)', actualValue: b0, formalName: 'α (1η θ.)', formalValue: b0, mode: 'inout' },
            { actualName: 'α (2η θ.)', actualValue: a0, formalName: 'β (2η θ.)', formalValue: a0, mode: 'inout' },
          ],
          statusText: 'Η αντιστοίχιση γίνεται ΑΠΟΚΛΕΙΣΤΙΚΑ βάσει θέσης (1η↔1η, 2η↔2η), όχι βάσει ονόματος!',
        }),
        makeProcStep({
          lineIndex: 13,
          stateKind: 'true',
          condLabel: `α(τυπ.) ← ${bFinal}`,
          vars: { 'α(κύριο)': a0, 'β(κύριο)': bFinal },
          outputs: [],
          explanation: `α ← α + 5 = ${bFinal}: Επειδή η τυπική α είναι συνδεδεμένη με το β του κυρίου, αλλάζει το β σε ${bFinal}!`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'α (κύριο)', value: a0 },
            { name: 'β (κύριο)', value: bFinal, highlight: true },
          ],
          subActive: true,
          subVars: [
            { name: 'α (τυπική)', value: bFinal, role: 'param', highlight: true },
            { name: 'β (τυπική)', value: a0, role: 'param' },
          ],
          bindings: [
            { actualName: 'β (1η θ.)', actualValue: bFinal, formalName: 'α (1η θ.)', formalValue: bFinal, mode: 'inout', changed: true },
            { actualName: 'α (2η θ.)', actualValue: a0, formalName: 'β (2η θ.)', formalValue: a0, mode: 'inout' },
          ],
        }),
        makeProcStep({
          lineIndex: 14,
          stateKind: 'true',
          condLabel: `β(τυπ.) ← ${aFinal}`,
          vars: { 'α(κύριο)': aFinal, 'β(κύριο)': bFinal },
          outputs: [],
          explanation: `β ← β * 2 = ${aFinal}: Επειδή η τυπική β συνδέεται με το α του κυρίου, αλλάζει το α σε ${aFinal}!`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'α (κύριο)', value: aFinal, highlight: true },
            { name: 'β (κύριο)', value: bFinal },
          ],
          subActive: true,
          subVars: [
            { name: 'α (τυπική)', value: bFinal, role: 'param' },
            { name: 'β (τυπική)', value: aFinal, role: 'param', highlight: true },
          ],
          bindings: [
            { actualName: 'β (1η θ.)', actualValue: bFinal, formalName: 'α (1η θ.)', formalValue: bFinal, mode: 'inout', changed: true },
            { actualName: 'α (2η θ.)', actualValue: aFinal, formalName: 'β (2η θ.)', formalValue: aFinal, mode: 'inout', changed: true },
          ],
        }),
        makeProcStep({
          lineIndex: 6,
          condLabel: 'Έξοδος',
          vars: { α: aFinal, β: bFinal },
          outputs: [`${aFinal} ${bFinal}`],
          explanation: `ΓΡΑΨΕ α, β: Εμφανίζεται α = ${aFinal} (διπλασιάστηκε!) και β = ${bFinal} (αυξήθηκε κατά 5!).`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'α (κύριο)', value: aFinal, highlight: true },
            { name: 'β (κύριο)', value: bFinal, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
      ];
    },
  },
  {
    id: 'proc-local-vs-global',
    title: 'Τοπική Μεταβλητή vs Παράμετρος',
    summary:
      'Τόσο το Κύριο όσο και η ΔΙΑΔΙΚΑΣΙΑ έχουν μεταβλητή κ. Η τοπική κ της διαδικασίας ΔΕΝ επηρεάζει την κ του κυρίου προγράμματος!',
    inputsSpec: [{ name: 'χ', min: 1, max: 20, step: 1 }],
    presets: [
      { label: 'χ = 4', values: { χ: 4 } },
      { label: 'χ = 10', values: { χ: 10 } },
      { label: 'χ = 7', values: { χ: 7 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Εμβέλεια_Μεταβλητών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: χ, κ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ χ',
      '  κ ← 100',
      '  ΚΑΛΕΣΕ Προσαύξηση(χ)',
      '  ΓΡΑΨΕ χ, κ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΔΙΑΔΙΚΑΣΙΑ Προσαύξηση(α)',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α, κ',
      'ΑΡΧΗ',
      '  κ ← 5',
      '  α ← α + κ',
      'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ΔΙΑΒΑΣΕ χ', out: 'ΓΡΑΨΕ χ, κ' },
    buildSteps(values) {
      const x0 = Math.trunc(values.χ ?? 4);
      const x1 = x0 + 5;
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Εμβέλεια_Μεταβλητών';
      const subName = 'Προσαύξηση(α)';

      return [
        makeProcStep({
          lineIndex: 5,
          condLabel: 'Κύριο Πρόγραμμα',
          vars: { χ: x0, κ: 100 },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ χ (${x0}) και κ ← 100 στο κύριο πρόγραμμα.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x0 },
            { name: 'κ (κυρίου)', value: 100, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
        makeProcStep({
          lineIndex: 6,
          stateKind: 'true',
          condLabel: 'Κλήση Προσαύξηση(χ)',
          vars: { χ: x0, κ: 100, α: x0 },
          outputs: [],
          explanation: `ΚΑΛΕΣΕ Προσαύξηση(χ): Περνά με αναφορά μόνο το χ (${x0}). Η κ ΔΕΝ είναι στην παρένθεση των παραμέτρων!`,
          phase: 'call',
          callerName,
          subName,
          callExpression: `ΚΑΛΕΣΕ Προσαύξηση(χ)`,
          callerVars: [
            { name: 'χ', value: x0 },
            { name: 'κ (κυρίου)', value: 100 },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: x0, role: 'param', highlight: true },
            { name: 'κ (τοπική)', value: '?', role: 'local' },
          ],
          bindings: [{ actualName: 'χ', actualValue: x0, formalName: 'α', formalValue: x0, mode: 'inout' }],
        }),
        makeProcStep({
          lineIndex: 14,
          condLabel: 'Τοπική κ ← 5',
          vars: { χ: x0, 'κ(κυρίου)': 100, 'κ(τοπική)': 5 },
          outputs: [],
          explanation: `κ ← 5: Αλλάζει ΜΟΝΟ η τοπική κ της διαδικασίας. Η κ του κυρίου προγράμματος παραμένει 100!`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x0 },
            { name: 'κ (κυρίου)', value: 100 },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: x0, role: 'param' },
            { name: 'κ (τοπική)', value: 5, role: 'local', highlight: true },
          ],
          bindings: [{ actualName: 'χ', actualValue: x0, formalName: 'α', formalValue: x0, mode: 'inout' }],
          statusText: 'Συνωνυμία χωρίς αναφορά = δύο εντελώς ανεξάρτητα κελιά μνήμης!',
        }),
        makeProcStep({
          lineIndex: 15,
          stateKind: 'true',
          condLabel: `α ← ${x1}`,
          vars: { χ: x1, 'κ(κυρίου)': 100, 'κ(τοπική)': 5 },
          outputs: [],
          explanation: `α ← ${x0} + 5 = ${x1}: Επειδή α είναι παράμετρος συνδεδεμένη με το χ, το χ γίνεται ${x1}.`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x1, highlight: true },
            { name: 'κ (κυρίου)', value: 100 },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: x1, role: 'param', highlight: true },
            { name: 'κ (τοπική)', value: 5, role: 'local' },
          ],
          bindings: [
            { actualName: 'χ', actualValue: x1, formalName: 'α', formalValue: x1, mode: 'inout', changed: true },
          ],
        }),
        makeProcStep({
          lineIndex: 7,
          condLabel: 'Έξοδος',
          vars: { χ: x1, κ: 100 },
          outputs: [`${x1} 100`],
          explanation: `ΓΡΑΨΕ χ, κ: Εμφανίζεται χ = ${x1} (άλλαξε μέσω παραμέτρου) και κ = 100 (παρέμεινε ανέπαφη!).`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x1, highlight: true },
            { name: 'κ (κυρίου)', value: 100, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
      ];
    },
  },
  {
    id: 'proc-sort-three',
    title: 'Ταξινόμηση 3 Αριθμών (Πολλαπλές Κλήσεις)',
    summary:
      'Η διαδικασία Διάταξη(x, y) εξασφαλίζει x <= y. Με 3 κλήσεις ταξινομούμε τους α, β, γ σε αύξουσα σειρά!',
    inputsSpec: [
      { name: 'α', min: 1, max: 50, step: 1 },
      { name: 'β', min: 1, max: 50, step: 1 },
      { name: 'γ', min: 1, max: 50, step: 1 },
    ],
    presets: [
      { label: '30, 10, 20', values: { α: 30, β: 10, γ: 20 } },
      { label: '15, 9, 4', values: { α: 15, β: 9, γ: 4 } },
      { label: '5, 22, 11', values: { α: 5, β: 22, γ: 11 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ταξινόμηση_Τριών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α, β, γ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ α, β, γ',
      '  ΚΑΛΕΣΕ Διάταξη(α, β)',
      '  ΚΑΛΕΣΕ Διάταξη(α, γ)',
      '  ΚΑΛΕΣΕ Διάταξη(β, γ)',
      '  ΓΡΑΨΕ α, β, γ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΔΙΑΔΙΚΑΣΙΑ Διάταξη(x, y)',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: x, y, τ',
      'ΑΡΧΗ',
      '  ΑΝ x > y ΤΟΤΕ',
      '    τ ← x',
      '    x ← y',
      '    y ← τ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ΔΙΑΒΑΣΕ α, β, γ', out: 'ΓΡΑΨΕ α, β, γ' },
    buildSteps(values) {
      let a = Math.trunc(values.α ?? 30);
      let b = Math.trunc(values.β ?? 10);
      let c = Math.trunc(values.γ ?? 20);
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Ταξινόμηση_Τριών';
      const subName = 'Διάταξη(x, y)';
      const steps: SimStep[] = [];
      const history: string[] = [];

      steps.push(
        makeProcStep({
          lineIndex: 4,
          condLabel: 'Είσοδος',
          vars: { α: a, β: b, γ: c },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ α, β, γ: α = ${a}, β = ${b}, γ = ${c}.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'α', value: a, highlight: true },
            { name: 'β', value: b, highlight: true },
            { name: 'γ', value: c, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        })
      );

      const pairs: Array<{
        line: number;
        n1: string;
        n2: string;
        get1: () => number;
        get2: () => number;
        set1: (v: number) => void;
        set2: (v: number) => void;
      }> = [
        { line: 5, n1: 'α', n2: 'β', get1: () => a, get2: () => b, set1: (v) => (a = v), set2: (v) => (b = v) },
        { line: 6, n1: 'α', n2: 'γ', get1: () => a, get2: () => c, set1: (v) => (a = v), set2: (v) => (c = v) },
        { line: 7, n1: 'β', n2: 'γ', get1: () => b, get2: () => c, set1: (v) => (b = v), set2: (v) => (c = v) },
      ];

      pairs.forEach((p, idx) => {
        const v1 = p.get1();
        const v2 = p.get2();
        steps.push(
          makeProcStep({
            lineIndex: p.line,
            stateKind: 'true',
            condLabel: `${idx + 1}η Κλήση: Διάταξη(${p.n1}, ${p.n2})`,
            vars: { α: a, β: b, γ: c, x: v1, y: v2 },
            outputs: [],
            explanation: `ΚΑΛΕΣΕ Διάταξη(${p.n1}, ${p.n2}) με τιμές x=${v1}, y=${v2}.`,
            phase: 'call',
            callerName,
            subName,
            callExpression: `ΚΑΛΕΣΕ Διάταξη(${p.n1}, ${p.n2})`,
            callerVars: [
              { name: 'α', value: a, highlight: p.n1 === 'α' },
              { name: 'β', value: b, highlight: p.n1 === 'β' || p.n2 === 'β' },
              { name: 'γ', value: c, highlight: p.n2 === 'γ' },
            ],
            subActive: true,
            subVars: [
              { name: 'x', value: v1, role: 'param' },
              { name: 'y', value: v2, role: 'param' },
              { name: 'τ', value: '?', role: 'local' },
            ],
            bindings: [
              { actualName: p.n1, actualValue: v1, formalName: 'x', formalValue: v1, mode: 'inout' },
              { actualName: p.n2, actualValue: v2, formalName: 'y', formalValue: v2, mode: 'inout' },
            ],
            callHistory: [...history],
          })
        );

        const swapped = v1 > v2;
        if (swapped) {
          p.set1(v2);
          p.set2(v1);
          history.push(`Διάταξη(${p.n1}, ${p.n2}): ανταλλαγή → (${v2}, ${v1})`);
        } else {
          history.push(`Διάταξη(${p.n1}, ${p.n2}): σωστή σειρά (${v1}, ${v2})`);
        }

        steps.push(
          makeProcStep({
            lineIndex: swapped ? 18 : 15,
            stateKind: swapped ? 'true' : 'false',
            condLabel: swapped ? `${v1} > ${v2}: Ανταλλαγή` : `${v1} > ${v2}: Χωρίς αλλαγή`,
            vars: { α: a, β: b, γ: c },
            outputs: [],
            explanation: swapped
              ? `Επειδή ${v1} > ${v2}, ανταλλάσσονται → ${p.n1}=${p.get1()}, ${p.n2}=${p.get2()}.`
              : `Επειδή ${v1} <= ${v2}, δεν γίνεται ανταλλαγή.`,
            phase: 'return',
            callerName,
            subName,
            callerVars: [
              { name: 'α', value: a, highlight: swapped && p.n1 === 'α' },
              { name: 'β', value: b, highlight: swapped && (p.n1 === 'β' || p.n2 === 'β') },
              { name: 'γ', value: c, highlight: swapped && p.n2 === 'γ' },
            ],
            subActive: true,
            subVars: [
              { name: 'x', value: p.get1(), role: 'param', highlight: swapped },
              { name: 'y', value: p.get2(), role: 'param', highlight: swapped },
            ],
            bindings: [
              { actualName: p.n1, actualValue: p.get1(), formalName: 'x', formalValue: p.get1(), mode: 'inout', changed: swapped },
              { actualName: p.n2, actualValue: p.get2(), formalName: 'y', formalValue: p.get2(), mode: 'inout', changed: swapped },
            ],
            callHistory: [...history],
          })
        );
      });

      steps.push(
        makeProcStep({
          lineIndex: 8,
          condLabel: 'Έξοδος',
          vars: { α: a, β: b, γ: c },
          outputs: [`${a} ${b} ${c}`],
          explanation: `ΓΡΑΨΕ α, β, γ: Οι 3 αριθμοί εμφανίζονται ταξινομημένοι (${a}, ${b}, ${c}).`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'α', value: a, highlight: true },
            { name: 'β', value: b, highlight: true },
            { name: 'γ', value: c, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
          callHistory: [...history],
        })
      );

      return steps;
    },
  },
  {
    id: 'proc-zero-output',
    title: 'Διαδικασία Χωρίς Επιστροφή (Εκτύπωση)',
    summary:
      'Μία ΔΙΑΔΙΚΑΣΙΑ μπορεί να μην επιστρέφει καμία μεταβλητή στο κύριο πρόγραμμα, εκτελώντας μόνο εκτυπώσεις (0 αποτελέσματα).',
    inputsSpec: [{ name: 'ν', min: 1, max: 5, step: 1 }],
    presets: [
      { label: 'ν = 3', values: { ν: 3 } },
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 2', values: { ν: 2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Προβολή_Γραμμής',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      "  ΚΑΛΕΣΕ Εκτύπωση(ν, '*')",
      "  ΓΡΑΨΕ 'Τέλος'",
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΔΙΑΔΙΚΑΣΙΑ Εκτύπωση(πλ, χαρ)',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: πλ, i',
      '  ΧΑΡΑΚΤΗΡΕΣ: χαρ',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ πλ',
      '    ΓΡΑΨΕ i, χαρ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ΔΙΑΒΑΣΕ ν', out: 'ΓΡΑΨΕ' },
    buildSteps(values) {
      const n = Math.max(1, Math.min(5, Math.trunc(values.ν ?? 3)));
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Προβολή_Γραμμής';
      const subName = 'Εκτύπωση(πλ, χαρ)';
      const printed: string[] = [];
      const bindings: SubprogramBinding[] = [
        { actualName: 'ν', actualValue: n, formalName: 'πλ', formalValue: n, mode: 'in' },
        { actualName: "'*' (σταθερά)", actualValue: '*', formalName: 'χαρ', formalValue: '*', mode: 'in' },
      ];

      const steps: SimStep[] = [
        makeProcStep({
          lineIndex: 4,
          condLabel: 'Είσοδος',
          vars: { ν: n },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν: ν = ${n}.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [{ name: 'ν', value: n, highlight: true }],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
        makeProcStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: 'ΚΑΛΕΣΕ Εκτύπωση',
          vars: { ν: n, πλ: n, χαρ: '*' },
          outputs: [],
          explanation: `ΚΑΛΕΣΕ Εκτύπωση(${n}, '*'): Περνούν τιμές εισόδου (ακόμη και σταθερά χαρακτήρα '*').`,
          phase: 'call',
          callerName,
          subName,
          callExpression: `ΚΑΛΕΣΕ Εκτύπωση(${n}, '*')`,
          callerVars: [{ name: 'ν', value: n }],
          subActive: true,
          subVars: [
            { name: 'πλ', value: n, role: 'param', highlight: true },
            { name: 'χαρ', value: '*', role: 'param', highlight: true },
            { name: 'i', value: '?', role: 'local' },
          ],
          bindings,
        }),
      ];

      for (let i = 1; i <= n; i += 1) {
        steps.push(
          makeProcStep({
            lineIndex: 14,
            stateKind: 'neutral',
            condLabel: `ΓΙΑ i = ${i} <= ${n}`,
            vars: { πλ: n, i, χαρ: '*' },
            outputs: [...printed],
            explanation: `Έλεγχος ΓΙΑ: i = ${i} <= ${n} → ΑΛΗΘΗΣ.`,
            phase: 'subprogram',
            callerName,
            subName,
            callerVars: [{ name: 'ν', value: n }],
            subActive: true,
            subVars: [
              { name: 'πλ', value: n, role: 'param' },
              { name: 'χαρ', value: '*', role: 'param' },
              { name: 'i', value: i, role: 'local', highlight: true },
            ],
            bindings,
          })
        );
        printed.push(`${i} *`);
        steps.push(
          makeProcStep({
            lineIndex: 15,
            stateKind: 'true',
            condLabel: `Επανάληψη i = ${i}`,
            vars: { πλ: n, i, χαρ: '*' },
            outputs: [...printed],
            explanation: `Εντός διαδικασίας (i = ${i}): ΓΡΑΨΕ ${i}, '*'.`,
            phase: 'subprogram',
            callerName,
            subName,
            callerVars: [{ name: 'ν', value: n }],
            subActive: true,
            subVars: [
              { name: 'πλ', value: n, role: 'param' },
              { name: 'χαρ', value: '*', role: 'param' },
              { name: 'i', value: i, role: 'local', highlight: true },
            ],
            bindings,
          })
        );
      }

      printed.push('Τέλος');
      steps.push(
        makeProcStep({
          lineIndex: 6,
          condLabel: 'Επιστροφή & Έξοδος',
          vars: { ν: n },
          outputs: [...printed],
          explanation: `ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ: Καμία μεταβλητή του κυρίου προγράμματος δεν άλλαξε. Εκτελείται ΓΡΑΨΕ 'Τέλος'.`,
          phase: 'return',
          callerName,
          subName,
          callerVars: [{ name: 'ν', value: n }],
          subActive: false,
          subVars: [],
          bindings,
        })
      );

      return steps;
    },
  },
  {
    id: 'proc-array-max-min',
    title: 'Εύρεση Max & Min Πίνακα (ΔΙΑΔΙΚΑΣΙΑ)',
    summary:
      'Η ΔΙΑΔΙΚΑΣΙΑ σαρώνει τον πίνακα Α[5] και επιστρέφει ταυτόχρονα το μέγιστο (μεγ) και το ελάχιστο (μικ).',
    inputsSpec: [{ name: 'πρώτο', min: 1, max: 60, step: 1 }],
    presets: [
      { label: 'Α[1] = 14', values: { πρώτο: 14 } },
      { label: 'Α[1] = 45', values: { πρώτο: 45 } },
      { label: 'Α[1] = 3', values: { πρώτο: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άκρα_Πίνακα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], μεγ, μικ',
      'ΑΡΧΗ',
      '  ! Έστω Α = [14, 28, 9, 36, 19]',
      '  ΚΑΛΕΣΕ Εύρεση(Α, 5, μεγ, μικ)',
      '  ΓΡΑΨΕ μεγ, μικ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΔΙΑΔΙΚΑΣΙΑ Εύρεση(Πιν, Ν, mx, mn)',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Πιν[5], Ν, mx, mn, i',
      'ΑΡΧΗ',
      '  mx ← Πιν[1]',
      '  mn ← Πιν[1]',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Ν',
      '    ΑΝ Πιν[i] > mx ΤΟΤΕ',
      '      mx ← Πιν[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '    ΑΝ Πιν[i] < mn ΤΟΤΕ',
      '      mn ← Πιν[i]',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
    ],
    getLines: (values) => {
      const a1 = Math.max(1, Math.min(60, Math.trunc(values.πρώτο ?? 14)));
      return [
        'ΠΡΟΓΡΑΜΜΑ Άκρα_Πίνακα',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: Α[5], μεγ, μικ',
        'ΑΡΧΗ',
        `  ! Έστω Α = [${a1}, 28, 9, 36, 19]`,
        '  ΚΑΛΕΣΕ Εύρεση(Α, 5, μεγ, μικ)',
        '  ΓΡΑΨΕ μεγ, μικ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
        '',
        'ΔΙΑΔΙΚΑΣΙΑ Εύρεση(Πιν, Ν, mx, mn)',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: Πιν[5], Ν, mx, mn, i',
        'ΑΡΧΗ',
        '  mx ← Πιν[1]',
        '  mn ← Πιν[1]',
        '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ Ν',
        '    ΑΝ Πιν[i] > mx ΤΟΤΕ',
        '      mx ← Πιν[i]',
        '    ΤΕΛΟΣ_ΑΝ',
        '    ΑΝ Πιν[i] < mn ΤΟΤΕ',
        '      mn ← Πιν[i]',
        '    ΤΕΛΟΣ_ΑΝ',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
      ];
    },
    labels: { kind: 'subprogram-stage', input: 'Α[1]', out: 'ΓΡΑΨΕ μεγ, μικ' },
    buildSteps(values) {
      const a1 = Math.max(1, Math.min(60, Math.trunc(values.πρώτο ?? 14)));
      const arr = [a1, 28, 9, 36, 19];
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Άκρα_Πίνακα';
      const subName = 'Εύρεση(Πιν, Ν, mx, mn)';
      const makePreview = (activeIdx?: number) => ({
        name: 'Α / Πιν[5]',
        items: arr.map((v, idx) => ({
          index: idx + 1,
          value: v,
          highlight: idx + 1 === activeIdx,
        })),
      });

      let mx = arr[0];
      let mn = arr[0];
      const steps: SimStep[] = [
        makeProcStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: 'ΚΑΛΕΣΕ Εύρεση',
          vars: { 'Α[1]': a1, μεγ: '?', μικ: '?' },
          outputs: [],
          explanation: `ΚΑΛΕΣΕ Εύρεση(Α, 5, μεγ, μικ): Ο πίνακας Α περνά στη διαδικασία και τα αποτελέσματα θα επιστραφούν στα μεγ, μικ.`,
          phase: 'call',
          callerName,
          subName,
          callExpression: 'ΚΑΛΕΣΕ Εύρεση(Α, 5, μεγ, μικ)',
          callerVars: [
            { name: 'μεγ', value: '?' },
            { name: 'μικ', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'Ν', value: 5, role: 'param' },
            { name: 'mx', value: '?', role: 'param' },
            { name: 'mn', value: '?', role: 'param' },
            { name: 'i', value: '?', role: 'local' },
          ],
          bindings: [
            { actualName: 'Α[5]', actualValue: `[${arr.join(', ')}]`, formalName: 'Πιν[5]', formalValue: `[${arr.join(', ')}]`, mode: 'in' },
            { actualName: 'μεγ', actualValue: '?', formalName: 'mx', formalValue: '?', mode: 'out' },
            { actualName: 'μικ', actualValue: '?', formalName: 'mn', formalValue: '?', mode: 'out' },
          ],
          arrayPreview: makePreview(),
        }),
        makeProcStep({
          lineIndex: 13,
          condLabel: `mx ← ${mx}, mn ← ${mn}`,
          vars: { mx, mn, i: '?' },
          outputs: [],
          explanation: `Αρχικοποίηση με το 1ο στοιχείο: mx ← Πιν[1] (${mx}) και mn ← Πιν[1] (${mn}).`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'μεγ', value: mx },
            { name: 'μικ', value: mn },
          ],
          subActive: true,
          subVars: [
            { name: 'Ν', value: 5, role: 'param' },
            { name: 'mx', value: mx, role: 'param', highlight: true },
            { name: 'mn', value: mn, role: 'param', highlight: true },
            { name: 'i', value: '?', role: 'local' },
          ],
          bindings: [
            { actualName: 'μεγ', actualValue: mx, formalName: 'mx', formalValue: mx, mode: 'out', changed: true },
            { actualName: 'μικ', actualValue: mn, formalName: 'mn', formalValue: mn, mode: 'out', changed: true },
          ],
          arrayPreview: makePreview(1),
        }),
      ];

      for (let i = 2; i <= arr.length; i += 1) {
        const val = arr[i - 1];
        const chMax = val > mx;
        const chMin = val < mn;
        steps.push(
          makeProcStep({
            lineIndex: 15,
            stateKind: 'neutral',
            condLabel: `ΓΙΑ i = ${i} (Πιν[${i}] = ${val})`,
            vars: { i, 'Πιν[i]': val, mx, mn },
            outputs: [],
            explanation: `Έλεγχος στοιχείου Πιν[${i}] = ${val} σε σχέση με τα τρέχοντα mx = ${mx}, mn = ${mn}.`,
            phase: 'subprogram',
            callerName,
            subName,
            callerVars: [
              { name: 'μεγ', value: mx },
              { name: 'μικ', value: mn },
            ],
            subActive: true,
            subVars: [
              { name: 'Ν', value: 5, role: 'param' },
              { name: 'mx', value: mx, role: 'param' },
              { name: 'mn', value: mn, role: 'param' },
              { name: 'i', value: i, role: 'local', highlight: true },
            ],
            bindings: [
              { actualName: 'μεγ', actualValue: mx, formalName: 'mx', formalValue: mx, mode: 'out' },
              { actualName: 'μικ', actualValue: mn, formalName: 'mn', formalValue: mn, mode: 'out' },
            ],
            arrayPreview: makePreview(i),
          })
        );
        if (chMax) mx = val;
        if (chMin) mn = val;
        steps.push(
          makeProcStep({
            lineIndex: chMax ? 17 : chMin ? 20 : 22,
            stateKind: chMax || chMin ? 'true' : 'neutral',
            condLabel: `i=${i}: Πιν[${i}]=${val}`,
            vars: { i, 'Πιν[i]': val, mx, mn },
            outputs: [],
            explanation: `Στοιχείο Πιν[${i}] = ${val}: ${
              chMax
                ? `Νέο μέγιστο mx ← ${mx}.`
                : chMin
                  ? `Νέο ελάχιστο mn ← ${mn}.`
                  : `Εντός [${mn}..${mx}], καμία αλλαγή.`
            }`,
            phase: 'subprogram',
            callerName,
            subName,
            callerVars: [
              { name: 'μεγ', value: mx, highlight: chMax },
              { name: 'μικ', value: mn, highlight: chMin },
            ],
            subActive: true,
            subVars: [
              { name: 'Ν', value: 5, role: 'param' },
              { name: 'mx', value: mx, role: 'param', highlight: chMax },
              { name: 'mn', value: mn, role: 'param', highlight: chMin },
              { name: 'i', value: i, role: 'local', highlight: true },
            ],
            bindings: [
              { actualName: 'μεγ', actualValue: mx, formalName: 'mx', formalValue: mx, mode: 'out', changed: chMax },
              { actualName: 'μικ', actualValue: mn, formalName: 'mn', formalValue: mn, mode: 'out', changed: chMin },
            ],
            arrayPreview: makePreview(i),
          })
        );
      }

      steps.push(
        makeProcStep({
          lineIndex: 6,
          stateKind: 'true',
          condLabel: 'Επιστροφή & Έξοδος',
          vars: { μεγ: mx, μικ: mn },
          outputs: [`${mx} ${mn}`],
          explanation: `ΓΡΑΨΕ μεγ, μικ: Το κύριο πρόγραμμα εκτυπώνει μεγ = ${mx} και μικ = ${mn}.`,
          phase: 'return',
          callerName,
          subName,
          callerVars: [
            { name: 'μεγ', value: mx, highlight: true },
            { name: 'μικ', value: mn, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [
            { actualName: 'μεγ', actualValue: mx, formalName: 'mx', formalValue: mx, mode: 'out', changed: true },
            { actualName: 'μικ', actualValue: mn, formalName: 'mn', formalValue: mn, mode: 'out', changed: true },
          ],
          arrayPreview: makePreview(),
        })
      );

      return steps;
    },
  },
  {
    id: 'proc-array-reverse',
    title: 'Αντιστροφή Πίνακα με Αναφορά',
    summary:
      'Η ΔΙΑΔΙΚΑΣΙΑ αντιστρέφει επιτόπου τα στοιχεία του πίνακα Α[5], τροποποιώντας τον πίνακα του κυρίου προγράμματος.',
    inputsSpec: [{ name: 'βάση', min: 1, max: 10, step: 1 }],
    presets: [
      { label: '[10..50]', values: { βάση: 10 } },
      { label: '[2..10]', values: { βάση: 2 } },
      { label: '[5..25]', values: { βάση: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αντιστροφή_Πίνακα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], i',
      'ΑΡΧΗ',
      '  ! Έστω Α = [10, 20, 30, 40, 50]',
      '  ΚΑΛΕΣΕ Αντιστροφή(Α, 5)',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΓΡΑΨΕ Α[i]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΔΙΑΔΙΚΑΣΙΑ Αντιστροφή(Πιν, Ν)',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Πιν[5], Ν, i, τ',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν DIV 2',
      '    τ ← Πιν[i]',
      '    Πιν[i] ← Πιν[Ν - i + 1]',
      '    Πιν[Ν - i + 1] ← τ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
    ],
    getLines: (values) => {
      const base = Math.max(1, Math.min(10, Math.trunc(values.βάση ?? 10)));
      const vals = [1, 2, 3, 4, 5].map((k) => k * base);
      return [
        'ΠΡΟΓΡΑΜΜΑ Αντιστροφή_Πίνακα',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: Α[5], i',
        'ΑΡΧΗ',
        `  ! Έστω Α = [${vals.join(', ')}]`,
        '  ΚΑΛΕΣΕ Αντιστροφή(Α, 5)',
        '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 5',
        '    ΓΡΑΨΕ Α[i]',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
        '',
        'ΔΙΑΔΙΚΑΣΙΑ Αντιστροφή(Πιν, Ν)',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: Πιν[5], Ν, i, τ',
        'ΑΡΧΗ',
        '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν DIV 2',
        '    τ ← Πιν[i]',
        '    Πιν[i] ← Πιν[Ν - i + 1]',
        '    Πιν[Ν - i + 1] ← τ',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
      ];
    },
    labels: { kind: 'subprogram-stage', input: 'βάση', out: 'ΓΡΑΨΕ Α[i]' },
    buildSteps(values) {
      const base = Math.max(1, Math.min(10, Math.trunc(values.βάση ?? 10)));
      const arr = [1, 2, 3, 4, 5].map((k) => k * base);
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Αντιστροφή_Πίνακα';
      const subName = 'Αντιστροφή(Πιν, Ν)';

      const makePreview = (hi1?: number, hi2?: number) => ({
        name: 'Α / Πιν[5]',
        items: arr.map((v, idx) => ({
          index: idx + 1,
          value: v,
          highlight: idx + 1 === hi1 || idx + 1 === hi2,
        })),
      });

      const steps: SimStep[] = [
        makeProcStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: 'ΚΑΛΕΣΕ Αντιστροφή',
          vars: { Α: `[${arr.join(',')}]` },
          outputs: [],
          explanation: `ΚΑΛΕΣΕ Αντιστροφή(Α, 5): Ο πίνακας Α περνά με αναφορά στην παράμετρο Πιν.`,
          phase: 'call',
          callerName,
          subName,
          callExpression: 'ΚΑΛΕΣΕ Αντιστροφή(Α, 5)',
          callerVars: [{ name: 'Α[5]', value: `[${arr.join(', ')}]` }],
          subActive: true,
          subVars: [
            { name: 'Ν', value: 5, role: 'param' },
            { name: 'i', value: '?', role: 'local' },
            { name: 'τ', value: '?', role: 'local' },
          ],
          bindings: [
            { actualName: 'Α[5]', actualValue: `[${arr.join(',')}]`, formalName: 'Πιν[5]', formalValue: `[${arr.join(',')}]`, mode: 'inout' },
            { actualName: '5', actualValue: 5, formalName: 'Ν', formalValue: 5, mode: 'in' },
          ],
          arrayPreview: makePreview(),
        }),
      ];

      let prevT: number | string = '?';
      for (let i = 1; i <= 2; i += 1) {
        const j = 5 - i + 1;
        const t = arr[i - 1];
        steps.push(
          makeProcStep({
            lineIndex: 15,
            stateKind: 'neutral',
            condLabel: `ΓΙΑ i = ${i} (ζεύγος ${i} & ${j})`,
            vars: { i, τ: prevT, Πιν: `[${arr.join(',')}]` },
            outputs: [],
            explanation: `Επανάληψη i = ${i} (<= 5 DIV 2 = 2): Επιλογή συμμετρικού ζεύγους Πιν[${i}] = ${arr[i - 1]} και Πιν[${j}] = ${arr[j - 1]}.`,
            phase: 'subprogram',
            callerName,
            subName,
            callerVars: [{ name: 'Α[5]', value: `[${arr.join(', ')}]` }],
            subActive: true,
            subVars: [
              { name: 'Ν', value: 5, role: 'param' },
              { name: 'i', value: i, role: 'local', highlight: true },
              { name: 'τ', value: prevT, role: 'local' },
            ],
            bindings: [
              { actualName: 'Α[5]', actualValue: `[${arr.join(',')}]`, formalName: 'Πιν[5]', formalValue: `[${arr.join(',')}]`, mode: 'inout' },
            ],
            arrayPreview: makePreview(i, j),
          })
        );
        arr[i - 1] = arr[j - 1];
        arr[j - 1] = t;
        prevT = t;
        steps.push(
          makeProcStep({
            lineIndex: 18,
            stateKind: 'true',
            condLabel: `i=${i}: Πιν[${i}] ↔ Πιν[${j}]`,
            vars: { i, τ: t, Πιν: `[${arr.join(',')}]` },
            outputs: [],
            explanation: `Ανταλλαγή Πιν[${i}] ↔ Πιν[${j}] (με τ = ${t}). Ενημερώνεται άμεσα ο πίνακας Α!`,
            phase: 'subprogram',
            callerName,
            subName,
            callerVars: [{ name: 'Α[5]', value: `[${arr.join(', ')}]`, highlight: true }],
            subActive: true,
            subVars: [
              { name: 'Ν', value: 5, role: 'param' },
              { name: 'i', value: i, role: 'local', highlight: true },
              { name: 'τ', value: t, role: 'local', highlight: true },
            ],
            bindings: [
              { actualName: 'Α[5]', actualValue: `[${arr.join(',')}]`, formalName: 'Πιν[5]', formalValue: `[${arr.join(',')}]`, mode: 'inout', changed: true },
            ],
            arrayPreview: makePreview(i, j),
          })
        );
      }

      steps.push(
        makeProcStep({
          lineIndex: 7,
          stateKind: 'true',
          condLabel: 'Επιστροφή & Έξοδος',
          vars: { Α: `[${arr.join(',')}]` },
          outputs: arr.map(String),
          explanation: `ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ: Το κύριο πρόγραμμα εκτυπώνει τον αντεστραμμένο πίνακα [${arr.join(', ')}].`,
          phase: 'return',
          callerName,
          subName,
          callerVars: [{ name: 'Α[5]', value: `[${arr.join(', ')}]`, highlight: true }],
          subActive: false,
          subVars: [],
          bindings: [
            { actualName: 'Α[5]', actualValue: `[${arr.join(',')}]`, formalName: 'Πιν[5]', formalValue: `[${arr.join(',')}]`, mode: 'inout', changed: true },
          ],
          arrayPreview: makePreview(),
        })
      );

      return steps;
    },
  },
  {
    id: 'proc-nested-call-stack',
    title: 'Διαδικασία που καλεί Συνάρτηση (Call Stack)',
    summary:
      'ΠΡΟΓΡΑΜΜΑ → ΚΑΛΕΣΕ Τιμολόγηση → ΣΥΝΑΡΤΗΣΗ Έκπτωση: Δείτε πώς συνεργάζονται διαδικασία και συνάρτηση στη Στοίβα Κλήσεων.',
    inputsSpec: [{ name: 'ποσό', min: 50, max: 300, step: 10 }],
    presets: [
      { label: 'ποσό = 200 (έκπτωση 10%)', values: { ποσό: 200 } },
      { label: 'ποσό = 80 (έκπτωση 0%)', values: { ποσό: 80 } },
      { label: 'ποσό = 300 (έκπτωση 10%)', values: { ποσό: 300 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αγορά',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: ποσό, εκπτ, πληρωτέο',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ποσό',
      '  ΚΑΛΕΣΕ Τιμολόγηση(ποσό, εκπτ, πληρωτέο)',
      '  ΓΡΑΨΕ εκπτ, πληρωτέο',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΔΙΑΔΙΚΑΣΙΑ Τιμολόγηση(αρχ, δ, τελ)',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: αρχ, δ, τελ',
      'ΑΡΧΗ',
      '  δ ← Έκπτωση(αρχ)',
      '  τελ ← αρχ - δ',
      'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
      '',
      'ΣΥΝΑΡΤΗΣΗ Έκπτωση(π): ΠΡΑΓΜΑΤΙΚΗ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: π',
      'ΑΡΧΗ',
      '  ΑΝ π >= 100 ΤΟΤΕ',
      '    Έκπτωση ← π * 0.10',
      '  ΑΛΛΙΩΣ',
      '    Έκπτωση ← 0',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ποσό', out: 'εκπτ, πληρωτέο' },
    buildSteps(values) {
      const amount = Number(values.ποσό ?? 200);
      const disc = amount >= 100 ? Number((amount * 0.1).toFixed(2)) : 0;
      const finalAmt = Number((amount - disc).toFixed(2));
      const callerName = 'Αγορά';

      const mainBefore: SubprogramVarEntry[] = [
        { name: 'ποσό', value: amount },
        { name: 'εκπτ', value: '?' },
        { name: 'πληρωτέο', value: '?' },
      ];

      return [
        makeProcStep({
          lineIndex: 4,
          condLabel: `ΔΙΑΒΑΣΕ ποσό = ${amount}`,
          vars: { ποσό: amount, εκπτ: '?', πληρωτέο: '?' },
          outputs: [],
          explanation: `Διαβάζεται ποσό = ${amount}. Η στοίβα έχει μόνο το κύριο πρόγραμμα Αγορά (Επ.0).`,
          phase: 'caller',
          callerName,
          subName: 'Τιμολόγηση(αρχ, δ, τελ)',
          callerVars: mainBefore,
          subActive: false,
          subVars: [],
          bindings: [],
          callStack: [{ name: callerName, kind: 'program', active: true, vars: mainBefore }],
        }),
        makeProcStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: `ΚΑΛΕΣΕ Τιμολόγηση(${amount}, εκπτ, πληρωτέο)`,
          vars: { ποσό: amount, αρχ: amount },
          outputs: [],
          explanation: 'Η εντολή ΚΑΛΕΣΕ ωθεί τη ΔΙΑΔΙΚΑΣΙΑ Τιμολόγηση στη στοίβα (Επ.1). Οι δ, τελ συνδέονται με αναφορά στα εκπτ, πληρωτέο.',
          phase: 'call',
          callerName,
          subName: 'Τιμολόγηση(αρχ, δ, τελ)',
          callExpression: `ΚΑΛΕΣΕ Τιμολόγηση(ποσό, εκπτ, πληρωτέο)`,
          callerVars: mainBefore,
          subActive: true,
          subVars: [
            { name: 'αρχ', value: amount, role: 'param', highlight: true },
            { name: 'δ', value: '?', role: 'param' },
            { name: 'τελ', value: '?', role: 'param' },
          ],
          bindings: [
            { actualName: 'ποσό', actualValue: amount, formalName: 'αρχ', formalValue: amount, mode: 'in' },
            { actualName: 'εκπτ', actualValue: '?', formalName: 'δ', formalValue: '?', mode: 'out' },
            { actualName: 'πληρωτέο', actualValue: '?', formalName: 'τελ', formalValue: '?', mode: 'out' },
          ],
          callStack: [
            { name: callerName, kind: 'program', active: false, note: 'Αναμονή Τιμολόγηση', vars: mainBefore },
            {
              name: 'Τιμολόγηση',
              kind: 'procedure',
              active: true,
              vars: [
                { name: 'αρχ', value: amount, highlight: true },
                { name: 'δ', value: '?' },
                { name: 'τελ', value: '?' },
              ],
            },
          ],
        }),
        makeProcStep({
          lineIndex: amount >= 100 ? 22 : 24,
          stateKind: amount >= 100 ? 'true' : 'false',
          condLabel: `Έκπτωση(${amount}) → ${disc}`,
          vars: { π: amount, Έκπτωση: disc },
          outputs: [],
          explanation: `Η διαδικασία Τιμολόγηση καλεί τη συνάρτηση Έκπτωση(${amount}) στο Επ.2! Επιστρέφεται ${disc}.`,
          phase: 'subprogram',
          callerName: 'Τιμολόγηση',
          subName: 'Έκπτωση(π)',
          callExpression: `δ ← Έκπτωση(${amount})`,
          callerVars: [
            { name: 'αρχ', value: amount },
            { name: 'δ', value: '?' },
            { name: 'τελ', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'π', value: amount, role: 'param' },
            { name: 'Έκπτωση', value: disc, role: 'return', highlight: true },
          ],
          bindings: [{ actualName: 'αρχ', actualValue: amount, formalName: 'π', formalValue: amount, mode: 'in' }],
          callStack: [
            { name: callerName, kind: 'program', active: false, note: 'Αναμονή Τιμολόγηση', vars: mainBefore },
            {
              name: 'Τιμολόγηση',
              kind: 'procedure',
              active: false,
              note: 'Αναμονή Έκπτωση',
              vars: [
                { name: 'αρχ', value: amount },
                { name: 'δ', value: '?' },
                { name: 'τελ', value: '?' },
              ],
            },
            {
              name: 'Έκπτωση',
              kind: 'function',
              active: true,
              vars: [
                { name: 'π', value: amount },
                { name: 'Έκπτωση', value: disc, role: 'return', highlight: true },
              ],
            },
          ],
        }),
        makeProcStep({
          lineIndex: 14,
          stateKind: 'true',
          condLabel: `δ ← ${disc}, τελ ← ${finalAmt}`,
          vars: { δ: disc, τελ: finalAmt },
          outputs: [],
          explanation: `Η Έκπτωση έκλεισε. Στη Τιμολόγηση (Επ.1) υπολογίζονται δ = ${disc} και τελ = ${amount} - ${disc} = ${finalAmt}.`,
          phase: 'subprogram',
          callerName,
          subName: 'Τιμολόγηση(αρχ, δ, τελ)',
          callerVars: [
            { name: 'ποσό', value: amount },
            { name: 'εκπτ', value: disc, highlight: true },
            { name: 'πληρωτέο', value: finalAmt, highlight: true },
          ],
          subActive: true,
          subVars: [
            { name: 'αρχ', value: amount, role: 'param' },
            { name: 'δ', value: disc, role: 'param', highlight: true },
            { name: 'τελ', value: finalAmt, role: 'param', highlight: true },
          ],
          bindings: [
            { actualName: 'ποσό', actualValue: amount, formalName: 'αρχ', formalValue: amount, mode: 'in' },
            { actualName: 'εκπτ', actualValue: disc, formalName: 'δ', formalValue: disc, mode: 'out', changed: true },
            { actualName: 'πληρωτέο', actualValue: finalAmt, formalName: 'τελ', formalValue: finalAmt, mode: 'out', changed: true },
          ],
          callStack: [
            {
              name: callerName,
              kind: 'program',
              active: false,
              note: 'Ενημερώνεται με αναφορά',
              vars: [
                { name: 'ποσό', value: amount },
                { name: 'εκπτ', value: disc, highlight: true },
                { name: 'πληρωτέο', value: finalAmt, highlight: true },
              ],
            },
            {
              name: 'Τιμολόγηση',
              kind: 'procedure',
              active: true,
              vars: [
                { name: 'αρχ', value: amount },
                { name: 'δ', value: disc, highlight: true },
                { name: 'τελ', value: finalAmt, highlight: true },
              ],
            },
          ],
        }),
        makeProcStep({
          lineIndex: 6,
          stateKind: 'true',
          condLabel: `ΓΡΑΨΕ ${disc}, ${finalAmt}`,
          vars: { ποσό: amount, εκπτ: disc, πληρωτέο: finalAmt },
          outputs: [`${disc}  ${finalAmt}`],
          explanation: `Η Τιμολόγηση ολοκληρώθηκε και απομακρύνθηκε από τη στοίβα. Το κύριο πρόγραμμα εκτυπώνει εκπτ=${disc} και πληρωτέο=${finalAmt}.`,
          phase: 'return',
          callerName,
          subName: 'Τιμολόγηση(αρχ, δ, τελ)',
          callerVars: [
            { name: 'ποσό', value: amount },
            { name: 'εκπτ', value: disc, highlight: true },
            { name: 'πληρωτέο', value: finalAmt, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
          callStack: [
            {
              name: callerName,
              kind: 'program',
              active: true,
              vars: [
                { name: 'ποσό', value: amount },
                { name: 'εκπτ', value: disc, highlight: true },
                { name: 'πληρωτέο', value: finalAmt, highlight: true },
              ],
            },
          ],
        }),
      ];
    },
  },
  {
    id: 'proc-const-out-error',
    title: 'Παγίδα: Σταθερά/Έκφραση σε Παράμετρο Εξόδου',
    summary:
      'Συγκρίνετε τι συμβαίνει όταν περνάμε σταθερά (5) ή έκφραση (α + 1) σε παράμετρο που τροποποιείται μέσα σε ΔΙΑΔΙΚΑΣΙΑ έναντι σωστής μεταβλητής.',
    inputsSpec: [{ name: 'σενάριο', min: 0, max: 1, step: 1 }],
    presets: [
      { label: 'Λάθος: ΚΑΛΕΣΕ Ανταλλαγή(5, β)', values: { σενάριο: 0 } },
      { label: 'Σωστό: ΚΑΛΕΣΕ Ανταλλαγή(α, β)', values: { σενάριο: 1 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Παραμέτρου_Εξόδου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α, β',
      'ΑΡΧΗ',
      '  α ← 5',
      '  β ← 10',
      '  ΚΑΛΕΣΕ Ανταλλαγή(5, β)  ! ΛΑΘΟΣ: σταθερά σε παρ. εξόδου',
      '  ΓΡΑΨΕ α, β',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΔΙΑΔΙΚΑΣΙΑ Ανταλλαγή(χ, ψ)',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: χ, ψ, temp',
      'ΑΡΧΗ',
      '  temp ← χ',
      '  χ ← ψ',
      '  ψ ← temp',
      'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
    ],
    getLines: (values) => {
      const isValid = Math.trunc(values.σενάριο ?? 0) === 1;
      return [
        'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Παραμέτρου_Εξόδου',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: α, β',
        'ΑΡΧΗ',
        '  α ← 5',
        '  β ← 10',
        isValid
          ? '  ΚΑΛΕΣΕ Ανταλλαγή(α, β)  ! ΣΩΣΤΟ: μόνο μεταβλητές'
          : '  ΚΑΛΕΣΕ Ανταλλαγή(5, β)  ! ΛΑΘΟΣ: σταθερά σε παρ. εξόδου',
        '  ΓΡΑΨΕ α, β',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
        '',
        'ΔΙΑΔΙΚΑΣΙΑ Ανταλλαγή(χ, ψ)',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: χ, ψ, temp',
        'ΑΡΧΗ',
        '  temp ← χ',
        '  χ ← ψ',
        '  ψ ← temp',
        'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
      ];
    },
    labels: { kind: 'subprogram-stage', input: 'Σταθερά vs Μεταβλητή', out: 'Έλεγχος αναφοράς' },
    buildSteps(values) {
      const isValid = Math.trunc(values.σενάριο ?? 0) === 1;
      const callerName = 'Έλεγχος_Παραμέτρου_Εξόδου';
      const subName = 'Ανταλλαγή(χ, ψ)';

      if (!isValid) {
        return [
          makeProcStep({
            lineIndex: 4,
            condLabel: 'α ← 5, β ← 10',
            vars: { α: 5, β: 10 },
            outputs: [],
            explanation: 'Αρχικά α = 5 και β = 10. Τώρα θα δοκιμάσουμε την απαγορευμένη κλήση ΚΑΛΕΣΕ Ανταλλαγή(5, β).',
            phase: 'caller',
            callerName,
            subName,
            callerVars: [
              { name: 'α', value: 5 },
              { name: 'β', value: 10 },
            ],
            subActive: false,
            subVars: [],
            bindings: [],
          }),
          makeProcStep({
            lineIndex: 6,
            stateKind: 'false',
            condLabel: 'ΣΦΑΛΜΑ: ΚΑΛΕΣΕ Ανταλλαγή(5, β)',
            vars: { '1ο_όρισμα': '5 (σταθερά!)', β: 10 },
            outputs: ['ΣΦΑΛΜΑ: Δεν επιτρέπεται σταθερά/έκφραση σε παράμετρο εξόδου!'],
            explanation:
              'Η παράμετρος χ αλλάζει τιμή μέσα στη διαδικασία (χ ← ψ). Η σταθερά 5 (όπως και η έκφραση α + 1) ΔΕΝ είναι θέση μνήμης μεταβλητής για να αποθηκεύσει το νέο αποτέλεσμα 10!',
            phase: 'call',
            callerName,
            subName,
            callExpression: 'ΚΑΛΕΣΕ Ανταλλαγή(5, β)   ← ΑΠΑΓΟΡΕΥΕΤΑΙ!',
            callerVars: [
              { name: 'α', value: 5 },
              { name: 'β', value: 10 },
            ],
            subActive: true,
            subVars: [
              { name: 'χ', value: '5 (Μη εγγράψιμο!)', role: 'param', highlight: true },
              { name: 'ψ', value: 10, role: 'param' },
            ],
            bindings: [
              { actualName: '5 (σταθερά)', actualValue: '✗', formalName: 'χ', formalValue: '← 10 (αδύνατο)', mode: 'inout' },
              { actualName: 'β', actualValue: 10, formalName: 'ψ', formalValue: 10, mode: 'inout' },
            ],
            errorNote:
              'Η πραγματική παράμετρος 5 (ή έκφραση α + 1) αντιστοιχεί στην τυπική χ που τροποποιείται (έξοδος/αναφορά). Σε παραμέτρους που αλλάζουν τιμή περνάμε ΑΥΣΤΗΡΑ όνομα μεταβλητής (π.χ. α). Επιλέξτε το preset «Σωστό» για την έγκυρη εκτέλεση!',
          }),
        ];
      }

      return [
        makeProcStep({
          lineIndex: 4,
          condLabel: 'α ← 5, β ← 10',
          vars: { α: 5, β: 10 },
          outputs: [],
          explanation: 'Αρχικές τιμές α = 5, β = 10. Και τα δύο ορίσματα είναι μεταβλητές με έγκυρη διεύθυνση μνήμης.',
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'α', value: 5 },
            { name: 'β', value: 10 },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
        makeProcStep({
          lineIndex: 6,
          stateKind: 'true',
          condLabel: 'Έγκυρη κλήση ΚΑΛΕΣΕ Ανταλλαγή(α, β)',
          vars: { α: 5, β: 10, χ: 5, ψ: 10 },
          outputs: [],
          explanation: 'Τόσο το α όσο και το β είναι μεταβλητές → η μεταβίβαση με αναφορά επιτρέπεται κανονικά!',
          phase: 'call',
          callerName,
          subName,
          callExpression: 'ΚΑΛΕΣΕ Ανταλλαγή(α, β)',
          callerVars: [
            { name: 'α', value: 5, highlight: true },
            { name: 'β', value: 10, highlight: true },
          ],
          subActive: true,
          subVars: [
            { name: 'χ', value: 5, role: 'param', highlight: true },
            { name: 'ψ', value: 10, role: 'param', highlight: true },
            { name: 'temp', value: '?', role: 'local' },
          ],
          bindings: [
            { actualName: 'α', actualValue: 5, formalName: 'χ', formalValue: 5, mode: 'inout' },
            { actualName: 'β', actualValue: 10, formalName: 'ψ', formalValue: 10, mode: 'inout' },
          ],
        }),
        makeProcStep({
          lineIndex: 14,
          stateKind: 'true',
          condLabel: 'temp ← 5, χ ← 10, ψ ← 5',
          vars: { χ: 10, ψ: 5, temp: 5 },
          outputs: [],
          explanation: 'Η ανταλλαγή ολοκληρώνεται και οι νέες τιμές (10 και 5) γράφονται πίσω στις μεταβλητές α και β.',
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'α', value: 10, highlight: true },
            { name: 'β', value: 5, highlight: true },
          ],
          subActive: true,
          subVars: [
            { name: 'χ', value: 10, role: 'param', highlight: true },
            { name: 'ψ', value: 5, role: 'param', highlight: true },
            { name: 'temp', value: 5, role: 'local' },
          ],
          bindings: [
            { actualName: 'α', actualValue: 10, formalName: 'χ', formalValue: 10, mode: 'inout', changed: true },
            { actualName: 'β', actualValue: 5, formalName: 'ψ', formalValue: 5, mode: 'inout', changed: true },
          ],
        }),
        makeProcStep({
          lineIndex: 7,
          stateKind: 'true',
          condLabel: 'ΓΡΑΨΕ 10, 5',
          vars: { α: 10, β: 5 },
          outputs: ['10  5'],
          explanation: 'Επιστροφή στο κύριο πρόγραμμα: α = 10 και β = 5.',
          phase: 'return',
          callerName,
          subName,
          callerVars: [
            { name: 'α', value: 10, highlight: true },
            { name: 'β', value: 5, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
      ];
    },
  },
];

export const SUB_PROCEDURES_UNIT: UnitContent = {
  id: 'sub-procedures',
  shortTitle: 'Διαδικασίες',
  title: 'Υποπρογράμματα: Διαδικασίες (ΔΙΑΔΙΚΑΣΙΑ)',
  subtitle:
    'Ορισμός διαδικασίας χωρίς τύπο επιστροφής, αυτόνομη κλήση με ΚΑΛΕΣΕ, επικοινωνία παραμέτρων με αναφορά και επιστροφή 0, 1 ή πολλών αποτελεσμάτων.',
  syntaxTitle: '1. Γενική Μορφή Διαδικασίας & Εντολή ΚΑΛΕΣΕ',
  syntaxCode: `ΠΡΟΓΡΑΜΜΑ Κύριο
ΜΕΤΑΒΛΗΤΕΣ
  ΑΚΕΡΑΙΕΣ: α, β, αποτ
ΑΡΧΗ
  ΔΙΑΒΑΣΕ α, β
  ΚΑΛΕΣΕ Υπολογισμός(α, β, αποτ)
  ΓΡΑΨΕ αποτ
ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ

ΔΙΑΔΙΚΑΣΙΑ Υπολογισμός(χ, ψ, εξ)
ΜΕΤΑΒΛΗΤΕΣ
  ΑΚΕΡΑΙΕΣ: χ, ψ, εξ
ΑΡΧΗ
  εξ ← χ + ψ     ! Επιστρέφει μέσω αναφοράς
ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ`,
  syntaxDescription:
    'Η ΔΙΑΔΙΚΑΣΙΑ δεν έχει τύπο επιστροφής στην επικεφαλίδα της και καλείται αυτόνομα με τη δεσμευμένη λέξη ΚΑΛΕΣΕ. Στη ΓΛΩΣΣΑ δεν υπάρχουν ειδικές λέξεις-κλειδιά (όπως ByVal/ByRef): στις διαδικασίες η επικοινωνία των παραμέτρων γίνεται με αναφορά (αμφίδρομα), ώστε όποια αλλαγή γίνει σε τυπική παράμετρο να μεταφέρεται πίσω στην αντίστοιχη πραγματική μεταβλητή (σε παραμέτρους που χρησιμοποιούνται μόνο για είσοδο επιτρέπονται και σταθερές ή εκφράσεις). Όλες οι μεταβλητές έχουν περιορισμένη εμβέλεια και μία διαδικασία μπορεί να καλεί άλλη διαδικασία ή συνάρτηση.',
  secondaryTheory: {
    title: '2. Σύγκριση Συνάρτησης (ΣΥΝΑΡΤΗΣΗ) vs Διαδικασίας (ΔΙΑΔΙΚΑΣΙΑ)',
    headers: ['Κριτήριο', 'ΣΥΝΑΡΤΗΣΗ', 'ΔΙΑΔΙΚΑΣΙΑ'],
    rows: [
      {
        cells: ['Τύπος στην Επικεφαλίδα', 'Υποχρεωτικός (: ΑΚΕΡΑΙΑ, κ.λπ.)', 'ΚΑΝΕΝΑΣ (χωρίς άνω-κάτω τελεία)'],
        monoColumns: [1],
      },
      {
        cells: ['Πλήθος Αποτελεσμάτων', 'Αυστηρά 1 τιμή', '0, 1 ή πολλά αποτελέσματα (και πίνακες)'],
      },
      {
        cells: ['Τρόπος Κλήσης', 'Μέσα σε έκφραση (x ← Φ(α))', 'Αυτόνομη εντολή: ΚΑΛΕΣΕ Δ(α, β)'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Χωρίς Παραμέτρους', 'Δεν επιτρέπεται (η ΣΥΝΑΡΤΗΣΗ απαιτεί τουλάχιστον 1 παράμετρο)', 'ΔΙΑΔΙΚΑΣΙΑ Μενού & ΚΑΛΕΣΕ Μενού (χωρίς ())'],
        monoColumns: [2],
      },
      {
        cells: ['Τρόπος Επιστροφής', 'ΌνομαΣυν ← έκφραση', 'Μέσω παραμέτρων εξόδου (αναφορά)'],
        monoColumns: [1],
      },
      {
        cells: ['ΔΙΑΒΑΣΕ / ΓΡΑΨΕ & Κλήσεις', 'Όχι I/O· μπορεί να καλεί άλλη ΣΥΝΑΡΤΗΣΗ', 'Επιτρέπονται ΔΙΑΒΑΣΕ/ΓΡΑΨΕ & κλήση ΔΙΑΔΙΚΑΣΙΑΣ/ΣΥΝΑΡΤΗΣΗΣ'],
      },
      {
        cells: ['Εμβέλεια & Λήξη', 'Περιορισμένη εμβέλεια · ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ', 'Περιορισμένη εμβέλεια · ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ'],
        monoColumns: [1, 2],
      },
    ],
  },
  examples: PROC_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Εκχώρηση στο όνομα της Διαδικασίας ή προσθήκη Τύπου',
      description:
        'Η ΔΙΑΔΙΚΑΣΙΑ δεν έχει τύπο επιστροφής (: ΑΚΕΡΑΙΑ) και ΔΕΝ εκχωρούμε ποτέ τιμή στο όνομά της. Τα αποτελέσματα επιστρέφονται μέσω των παραμέτρων.',
      badCode: `ΔΙΑΔΙΚΑΣΙΑ Άθροισμα(α, β): ΑΚΕΡΑΙΑ\n  Άθροισμα ← α + β\nΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ`,
      goodCode: `ΔΙΑΔΙΚΑΣΙΑ Άθροισμα(α, β, σ)\n  σ ← α + β\nΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ`,
    },
    {
      title: 'Παγίδα 2: Κλήση Διαδικασίας μέσα σε έκφραση ή χωρίς ΚΑΛΕΣΕ',
      description:
        'Μία διαδικασία καλείται ΜΟΝΟ ως αυτόνομη εντολή με την εντολή ΚΑΛΕΣΕ και ποτέ δεξιά από βέλος εκχώρησης ή μέσα σε ΓΡΑΨΕ.',
      badCode: `χ ← Διαίρεση(α, β)`,
      goodCode: `ΚΑΛΕΣΕ Διαίρεση(α, β, π, υ)`,
    },
    {
      title: 'Παγίδα 3: Σύνδεση Παραμέτρων βάσει Ονόματος αντί Θέσης',
      description:
        'Οι πραγματικές παράμετροι αντιστοιχίζονται στις τυπικές αυστηρά κατά σειρά θέσης (1η με 1η, 2η με 2η), ακόμη κι αν έχουν ίδια ονόματα σε διαφορετική σειρά (π.χ. ΚΑΛΕΣΕ Δ(β, α) → Δ(α, β)).',
      badCode: `α ← 10\nβ ← 20\nΚΑΛΕΣΕ Δ(β, α)   ! Λάθος εκτίμηση: α→α και β→β`,
      goodCode: `ΔΙΑΔΙΚΑΣΙΑ Δ(α, β)\n! 1η θέση: β (20) ↔ α (20)\n! 2η θέση: α (10) ↔ β (10)\nΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ`,
    },
    {
      title: 'Παγίδα 4: Πέρασμα σταθεράς/έκφρασης σε παράμετρο εξόδου',
      description:
        'Αν μία παράμετρος της ΔΙΑΔΙΚΑΣΙΑΣ πρόκειται να δεχθεί αποτέλεσμα (παράμετρος εξόδου), στην κλήση ΚΑΛΕΣΕ πρέπει στη θέση της να υπάρχει όνομα μεταβλητής — ποτέ αριθμός ή έκφραση (π.χ. α + 1).',
      badCode: `ΚΑΛΕΣΕ Διαίρεση(17, 5, 3, υ)`,
      goodCode: `ΚΑΛΕΣΕ Διαίρεση(17, 5, π, υ)`,
    },
    {
      title: 'Παγίδα 5: Κενές παρενθέσεις () σε Διαδικασία χωρίς παραμέτρους',
      description:
        'Όταν μία ΔΙΑΔΙΚΑΣΙΑ δεν δέχεται καμία παράμετρο (π.χ. εμφάνιση μενού), στη ΓΛΩΣΣΑ γράφεται ΧΩΡΙΣ παρενθέσεις τόσο στην επικεφαλίδα όσο και στην εντολή ΚΑΛΕΣΕ. Οι κενές παρενθέσεις () προκαλούν συντακτικό σφάλμα στον Διερμηνευτή.',
      badCode: `ΔΙΑΔΙΚΑΣΙΑ Μενού()\n...\nΚΑΛΕΣΕ Μενού()`,
      goodCode: `ΔΙΑΔΙΚΑΣΙΑ Μενού\n...\nΚΑΛΕΣΕ Μενού`,
    },
    {
      title: 'Παγίδα 6: Περιορισμένη Εμβέλεια — Αδήλωτες τοπικές μεταβλητές (i) ή παρερμηνεία ομωνύμων',
      description:
        'Οι μεταβλητές του κυρίου προγράμματος ΔΕΝ είναι καθολικές (δεν φαίνονται μέσα στη ΔΙΑΔΙΚΑΣΙΑ αν δεν περάσουν ως παράμετροι). Αν μία μεταβλητή κ υπάρχει και στο κύριο πρόγραμμα και στο ΜΕΤΑΒΛΗΤΕΣ της διαδικασίας (χωρίς να είναι παράμετρος), είναι δύο εντελώς ξεχωριστές μεταβλητές!',
      badCode: `ΔΙΑΔΙΚΑΣΙΑ Εκτύπωση(Α, ν)\nΜΕΤΑΒΛΗΤΕΣ\n  ΑΚΕΡΑΙΕΣ: Α[10], ν   ! Λείπει το τοπικό i!\nΑΡΧΗ\n  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν\n    ΓΡΑΨΕ Α[i]\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ`,
      goodCode: `ΔΙΑΔΙΚΑΣΙΑ Εκτύπωση(Α, ν)\nΜΕΤΑΒΛΗΤΕΣ\n  ΑΚΕΡΑΙΕΣ: Α[10], ν, i   ! Το i δηλώνεται τοπικά\nΑΡΧΗ\n  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν\n    ΓΡΑΨΕ Α[i]\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ`,
    },
    {
      title: 'Παγίδα 7: Ομώνυμη τοπική μεταβλητή (μη παράμετρος) σε Κύριο Πρόγραμμα & Διαδικασία',
      description:
        'Κλασική παγίδα Θέματος Β: αν το κύριο πρόγραμμα έχει μεταβλητή κ ← 10 και η ΔΙΑΔΙΚΑΣΙΑ δηλώνει τοπική μεταβλητή κ (ΧΩΡΙΣ να είναι παράμετρος στην επικεφαλίδα) και κάνει κ ← 99, η μεταβλητή κ του κυρίου προγράμματος ΔΕΝ αλλάζει — παραμένει 10! Για να αλλάξει, πρέπει να περαστεί ρητά ως παράμετρος.',
      badCode: `! Κύριο: κ ← 10 · ΚΑΛΕΣΕ Δ(α) · ΓΡΑΨΕ κ\nΔΙΑΔΙΚΑΣΙΑ Δ(χ)\nΜΕΤΑΒΛΗΤΕΣ\n  ΑΚΕΡΑΙΕΣ: χ, κ   ! Τοπική κ (άσχετη με το κύριο)\nΑΡΧΗ\n  κ ← 99           ! Δεν επηρεάζει το κ του κυρίου (μένει 10!)\nΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ`,
      goodCode: `! Κύριο: κ ← 10 · ΚΑΛΕΣΕ Δ(α, κ) · ΓΡΑΨΕ κ  →  99\nΔΙΑΔΙΚΑΣΙΑ Δ(χ, κ)\nΜΕΤΑΒΛΗΤΕΣ\n  ΑΚΕΡΑΙΕΣ: χ, κ   ! Τώρα το κ είναι παράμετρος (αναφορά)\nΑΡΧΗ\n  κ ← 99           ! Ενημερώνει το κ του κυρίου προγράμματος\nΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ`,
    },
  ],
};
