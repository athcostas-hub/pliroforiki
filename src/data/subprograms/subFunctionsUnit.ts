import type {
  CodeExample,
  SimStep,
  SubprogramBinding,
  SubprogramStackFrame,
  SubprogramVarEntry,
  UnitContent,
} from '../../types/aepp';

function makeFnStep(params: {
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
  returnValue?: string | number;
  returnTarget?: string;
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
      kind: 'function',
      phase: params.phase,
      callerName: params.callerName,
      subName: params.subName,
      callExpression: params.callExpression,
      callerVars: params.callerVars,
      subActive: params.subActive,
      subVars: params.subVars,
      bindings: params.bindings,
      returnValue: params.returnValue,
      returnTarget: params.returnTarget,
      arrayPreview: params.arrayPreview,
      callStack: params.callStack,
      errorNote: params.errorNote,
      callHistory: params.callHistory,
      statusText: params.statusText,
    },
  };
}

const FN_EXAMPLES: CodeExample[] = [
  {
    id: 'fn-square-expr',
    title: 'Τετράγωνο & Κλήση σε Έκφραση',
    summary:
      'Η ΣΥΝΑΡΤΗΣΗ υπολογίζει το τετράγωνο ενός αριθμού και επιστρέφει 1 τιμή μέσα σε αριθμητική έκφραση.',
    inputsSpec: [{ name: 'α', min: -12, max: 12, step: 1 }],
    presets: [
      { label: 'α = 4', values: { α: 4 } },
      { label: 'α = -5', values: { α: -5 } },
      { label: 'α = 7', values: { α: 7 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Κύριο_Τετράγωνο',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α, αποτ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ α',
      '  αποτ ← Τετράγωνο(α) + 1',
      '  ΓΡΑΨΕ αποτ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΣΥΝΑΡΤΗΣΗ Τετράγωνο(x): ΑΚΕΡΑΙΑ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: x',
      'ΑΡΧΗ',
      '  Τετράγωνο ← x * x',
      'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ΔΙΑΒΑΣΕ α', out: 'ΓΡΑΨΕ αποτ' },
    buildSteps(values) {
      const a = Math.max(-12, Math.min(12, Math.trunc(values.α ?? 4)));
      const sq = a * a;
      const res = sq + 1;
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Κύριο_Τετράγωνο';
      const subName = 'Τετράγωνο(x): ΑΚΕΡΑΙΑ';

      return [
        makeFnStep({
          lineIndex: 3,
          condLabel: 'Κύριο Πρόγραμμα',
          vars: { α: '?', αποτ: '?' },
          outputs: [],
          explanation: 'ΑΡΧΗ κυρίου προγράμματος: δέσμευση μεταβλητών α και αποτ.',
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'α', value: '?' },
            { name: 'αποτ', value: '?' },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
        makeFnStep({
          lineIndex: 4,
          condLabel: 'Είσοδος',
          vars: { α: a, αποτ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ α: Ο χρήστης δίνει α = ${a}.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'α', value: a, highlight: true },
            { name: 'αποτ', value: '?' },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
        makeFnStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: 'Κλήση Συνάρτησης',
          vars: { α: a, αποτ: '?', x: a },
          outputs: [],
          explanation: `Κλήση Τετράγωνο(${a}): Η τιμή της πραγματικής παραμέτρου α (${a}) αντιγράφεται στην τυπική παράμετρο x.`,
          phase: 'call',
          callerName,
          subName,
          callExpression: `αποτ ← Τετράγωνο(${a}) + 1`,
          callerVars: [
            { name: 'α', value: a, highlight: true },
            { name: 'αποτ', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'x', value: a, role: 'param', highlight: true },
            { name: 'Τετράγωνο', value: '?', role: 'return' },
          ],
          bindings: [
            {
              actualName: 'α',
              actualValue: a,
              formalName: 'x',
              formalValue: a,
              mode: 'in',
            },
          ],
          statusText: 'Το κύριο πρόγραμμα αναστέλλει προσωρινά τη γραμμή 6 περιμένοντας την τιμή της συνάρτησης.',
        }),
        makeFnStep({
          lineIndex: 13,
          stateKind: 'true',
          condLabel: 'Εκχώρηση στο Όνομα',
          vars: { x: a, Τετράγωνο: sq },
          outputs: [],
          explanation: `Τετράγωνο ← ${a} * ${a} = ${sq}: Υποχρεωτική εκχώρηση αποτελέσματος στο όνομα της συνάρτησης.`,
          phase: 'subprogram',
          callerName,
          subName,
          callExpression: `Τετράγωνο(${a})`,
          callerVars: [
            { name: 'α', value: a },
            { name: 'αποτ', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'x', value: a, role: 'param' },
            { name: 'Τετράγωνο', value: sq, role: 'return', highlight: true },
          ],
          bindings: [
            {
              actualName: 'α',
              actualValue: a,
              formalName: 'x',
              formalValue: a,
              mode: 'in',
            },
          ],
        }),
        makeFnStep({
          lineIndex: 14,
          stateKind: 'true',
          condLabel: 'Επιστροφή Τιμής',
          vars: { α: a, Τετράγωνο: sq, αποτ: res },
          outputs: [],
          explanation: `ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ: Επιστρέφεται η τιμή ${sq}. Στο κύριο πρόγραμμα υπολογίζεται αποτ ← ${sq} + 1 = ${res}.`,
          phase: 'return',
          callerName,
          subName,
          callExpression: `αποτ ← ${sq} + 1`,
          callerVars: [
            { name: 'α', value: a },
            { name: 'αποτ', value: res, highlight: true },
          ],
          subActive: true,
          subVars: [
            { name: 'x', value: a, role: 'param' },
            { name: 'Τετράγωνο', value: sq, role: 'return', highlight: true },
          ],
          bindings: [
            {
              actualName: 'α',
              actualValue: a,
              formalName: 'x',
              formalValue: a,
              mode: 'in',
            },
          ],
          returnValue: sq,
          returnTarget: `Τετράγωνο(${a}) → ${sq}`,
        }),
        makeFnStep({
          lineIndex: 6,
          condLabel: 'Έξοδος',
          vars: { α: a, αποτ: res },
          outputs: [String(res)],
          explanation: `ΓΡΑΨΕ αποτ: Εμφανίζεται ${res}. Το τοπικό πλαίσιο της συνάρτησης έχει πλέον κλείσει.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'α', value: a },
            { name: 'αποτ', value: res, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
        makeFnStep({
          lineIndex: 7,
          condLabel: 'ΤΕΛΟΣ',
          vars: { α: a, αποτ: res },
          outputs: [String(res)],
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ο αλγόριθμος ολοκληρώθηκε.',
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'α', value: a },
            { name: 'αποτ', value: res },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
      ];
    },
  },
  {
    id: 'fn-boolean-even',
    title: 'Λογική Συνάρτηση (ΛΟΓΙΚΗ)',
    summary:
      'Συνάρτηση τύπου ΛΟΓΙΚΗ που επιστρέφει ΑΛΗΘΗΣ ή ΨΕΥΔΗΣ και καλείται απευθείας μέσα σε συνθήκη ΑΝ.',
    inputsSpec: [{ name: 'ν', min: 1, max: 50, step: 1 }],
    presets: [
      { label: 'ν = 14', values: { ν: 14 } },
      { label: 'ν = 9', values: { ν: 9 } },
      { label: 'ν = 22', values: { ν: 22 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Αρτιότητας',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  ΑΝ Άρτιος(ν) = ΑΛΗΘΗΣ ΤΟΤΕ',
      "    ΓΡΑΨΕ 'Άρτιος'",
      '  ΑΛΛΙΩΣ',
      "    ΓΡΑΨΕ 'Περιττός'",
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΣΥΝΑΡΤΗΣΗ Άρτιος(κ): ΛΟΓΙΚΗ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: κ',
      'ΑΡΧΗ',
      '  ΑΝ κ MOD 2 = 0 ΤΟΤΕ',
      '    Άρτιος ← ΑΛΗΘΗΣ',
      '  ΑΛΛΙΩΣ',
      '    Άρτιος ← ΨΕΥΔΗΣ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ΔΙΑΒΑΣΕ ν', out: 'ΓΡΑΨΕ' },
    buildSteps(values) {
      const n = Math.max(1, Math.min(50, Math.trunc(values.ν ?? 14)));
      const isEven = n % 2 === 0;
      const boolStr = isEven ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ';
      const msg = isEven ? 'Άρτιος' : 'Περιττός';
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Αρτιότητας';
      const subName = 'Άρτιος(κ): ΛΟΓΙΚΗ';

      return [
        makeFnStep({
          lineIndex: 4,
          condLabel: 'Είσοδος',
          vars: { ν: n },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν: Διαβάζεται ν = ${n}.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [{ name: 'ν', value: n, highlight: true }],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
        makeFnStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: 'Κλήση από ΑΝ',
          vars: { ν: n, κ: n },
          outputs: [],
          explanation: `Η συνθήκη του ΑΝ καλεί τη συνάρτηση Άρτιος(${n}). Η τιμή ${n} περνά στην παράμετρο κ.`,
          phase: 'call',
          callerName,
          subName,
          callExpression: `ΑΝ Άρτιος(${n}) = ΑΛΗΘΗΣ ΤΟΤΕ`,
          callerVars: [{ name: 'ν', value: n }],
          subActive: true,
          subVars: [
            { name: 'κ', value: n, role: 'param', highlight: true },
            { name: 'Άρτιος', value: '?', role: 'return' },
          ],
          bindings: [{ actualName: 'ν', actualValue: n, formalName: 'κ', formalValue: n, mode: 'in' }],
        }),
        makeFnStep({
          lineIndex: 16,
          stateKind: isEven ? 'true' : 'false',
          condLabel: isEven ? 'κ MOD 2 = 0: ΑΛΗΘΗΣ' : 'κ MOD 2 = 0: ΨΕΥΔΗΣ',
          vars: { κ: n, Άρτιος: '?' },
          outputs: [],
          explanation: `Έλεγχος ${n} MOD 2 = ${n % 2}: Η συνθήκη είναι ${boolStr}.`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [{ name: 'ν', value: n }],
          subActive: true,
          subVars: [
            { name: 'κ', value: n, role: 'param' },
            { name: 'Άρτιος', value: '?', role: 'return' },
          ],
          bindings: [{ actualName: 'ν', actualValue: n, formalName: 'κ', formalValue: n, mode: 'in' }],
        }),
        makeFnStep({
          lineIndex: isEven ? 17 : 19,
          stateKind: isEven ? 'true' : 'false',
          condLabel: `Άρτιος ← ${boolStr}`,
          vars: { κ: n, Άρτιος: boolStr },
          outputs: [],
          explanation: `Εκχωρείται η λογική τιμή ${boolStr} στο όνομα της συνάρτησης Άρτιος.`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [{ name: 'ν', value: n }],
          subActive: true,
          subVars: [
            { name: 'κ', value: n, role: 'param' },
            { name: 'Άρτιος', value: boolStr, role: 'return', highlight: true },
          ],
          bindings: [{ actualName: 'ν', actualValue: n, formalName: 'κ', formalValue: n, mode: 'in' }],
        }),
        makeFnStep({
          lineIndex: 21,
          stateKind: isEven ? 'true' : 'false',
          condLabel: `Επιστροφή: ${boolStr}`,
          vars: { ν: n, Άρτιος: boolStr },
          outputs: [],
          explanation: `ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ: Επιστρέφεται ${boolStr} στη συνθήκη ΑΝ ${boolStr} = ΑΛΗΘΗΣ.`,
          phase: 'return',
          callerName,
          subName,
          callExpression: `ΑΝ ${boolStr} = ΑΛΗΘΗΣ ΤΟΤΕ`,
          callerVars: [{ name: 'ν', value: n }],
          subActive: true,
          subVars: [
            { name: 'κ', value: n, role: 'param' },
            { name: 'Άρτιος', value: boolStr, role: 'return', highlight: true },
          ],
          bindings: [{ actualName: 'ν', actualValue: n, formalName: 'κ', formalValue: n, mode: 'in' }],
          returnValue: boolStr,
          returnTarget: `Άρτιος(${n}) → ${boolStr}`,
        }),
        makeFnStep({
          lineIndex: isEven ? 6 : 8,
          stateKind: isEven ? 'true' : 'false',
          condLabel: 'Έξοδος',
          vars: { ν: n },
          outputs: [msg],
          explanation: `ΓΡΑΨΕ '${msg}': Εμφανίζεται το αποτέλεσμα για το ν = ${n}.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [{ name: 'ν', value: n }],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
      ];
    },
  },
  {
    id: 'fn-power-twice',
    title: 'Πολλαπλές Κλήσεις στην Ίδια Έκφραση',
    summary:
      'Η συνάρτηση Δύναμη(βάση, εκθ) καλείται δύο φορές στην ίδια εντολή με διαφορετικά ορίσματα.',
    inputsSpec: [
      { name: 'α', min: 1, max: 5, step: 1 },
      { name: 'β', min: 1, max: 5, step: 1 },
    ],
    presets: [
      { label: 'α = 2, β = 3', values: { α: 2, β: 3 } },
      { label: 'α = 3, β = 2', values: { α: 3, β: 2 } },
      { label: 'α = 4, β = 1', values: { α: 4, β: 1 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Δυνάμεων',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α, β, σ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ α, β',
      '  σ ← Δύναμη(α, 2) + Δύναμη(β, 3)',
      '  ΓΡΑΨΕ σ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΣΥΝΑΡΤΗΣΗ Δύναμη(βάση, εκθ): ΑΚΕΡΑΙΑ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: βάση, εκθ, p, i',
      'ΑΡΧΗ',
      '  p ← 1',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ εκθ',
      '    p ← p * βάση',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  Δύναμη ← p',
      'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ΔΙΑΒΑΣΕ α, β', out: 'ΓΡΑΨΕ σ' },
    buildSteps(values) {
      const a = Math.max(1, Math.min(5, Math.trunc(values.α ?? 2)));
      const b = Math.max(1, Math.min(5, Math.trunc(values.β ?? 3)));
      const pow1 = a * a;
      const pow2 = b * b * b;
      const total = pow1 + pow2;
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Δυνάμεων';
      const subName = 'Δύναμη(βάση, εκθ): ΑΚΕΡΑΙΑ';
      const steps: SimStep[] = [];
      const history: string[] = [];

      steps.push(
        makeFnStep({
          lineIndex: 4,
          condLabel: 'Είσοδος',
          vars: { α: a, β: b, σ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ α, β: Δίνονται α = ${a} και β = ${b}.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'α', value: a, highlight: true },
            { name: 'β', value: b, highlight: true },
            { name: 'σ', value: '?' },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        })
      );

      // Call 1: Δύναμη(α, 2)
      steps.push(
        makeFnStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: '1η Κλήση: Δύναμη(α, 2)',
          vars: { α: a, β: b, βάση: a, εκθ: 2 },
          outputs: [],
          explanation: `1η κλήση Δύναμη(${a}, 2): Αντιγραφή βάση ← ${a} και σταθεράς εκθ ← 2.`,
          phase: 'call',
          callerName,
          subName,
          callExpression: `Δύναμη(${a}, 2) + Δύναμη(${b}, 3)`,
          callerVars: [
            { name: 'α', value: a },
            { name: 'β', value: b },
            { name: 'σ', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'βάση', value: a, role: 'param', highlight: true },
            { name: 'εκθ', value: 2, role: 'param', highlight: true },
            { name: 'p', value: '?', role: 'local' },
            { name: 'i', value: '?', role: 'local' },
            { name: 'Δύναμη', value: '?', role: 'return' },
          ],
          bindings: [
            { actualName: 'α', actualValue: a, formalName: 'βάση', formalValue: a, mode: 'in' },
            { actualName: '2 (σταθερά)', actualValue: 2, formalName: 'εκθ', formalValue: 2, mode: 'in' },
          ],
        })
      );

      let p = 1;
      for (let i = 1; i <= 2; i += 1) {
        steps.push(
          makeFnStep({
            lineIndex: 14,
            stateKind: 'neutral',
            condLabel: `1η Κλήση: ΓΙΑ i = ${i}`,
            vars: { βάση: a, εκθ: 2, i, p },
            outputs: [],
            explanation: `Έλεγχος ΓΙΑ: i = ${i} <= 2 → ΑΛΗΘΗΣ.`,
            phase: 'subprogram',
            callerName,
            subName,
            callerVars: [
              { name: 'α', value: a },
              { name: 'β', value: b },
              { name: 'σ', value: '?' },
            ],
            subActive: true,
            subVars: [
              { name: 'βάση', value: a, role: 'param' },
              { name: 'εκθ', value: 2, role: 'param' },
              { name: 'p', value: p, role: 'local' },
              { name: 'i', value: i, role: 'local', highlight: true },
              { name: 'Δύναμη', value: '?', role: 'return' },
            ],
            bindings: [
              { actualName: 'α', actualValue: a, formalName: 'βάση', formalValue: a, mode: 'in' },
              { actualName: '2', actualValue: 2, formalName: 'εκθ', formalValue: 2, mode: 'in' },
            ],
          })
        );
        p *= a;
        steps.push(
          makeFnStep({
            lineIndex: 15,
            stateKind: 'true',
            condLabel: `1η Κλήση (i = ${i})`,
            vars: { βάση: a, εκθ: 2, i, p },
            outputs: [],
            explanation: `Επανάληψη i = ${i}: p ← ${p / a} * ${a} = ${p}.`,
            phase: 'subprogram',
            callerName,
            subName,
            callerVars: [
              { name: 'α', value: a },
              { name: 'β', value: b },
              { name: 'σ', value: '?' },
            ],
            subActive: true,
            subVars: [
              { name: 'βάση', value: a, role: 'param' },
              { name: 'εκθ', value: 2, role: 'param' },
              { name: 'p', value: p, role: 'local', highlight: true },
              { name: 'i', value: i, role: 'local', highlight: true },
              { name: 'Δύναμη', value: '?', role: 'return' },
            ],
            bindings: [
              { actualName: 'α', actualValue: a, formalName: 'βάση', formalValue: a, mode: 'in' },
              { actualName: '2', actualValue: 2, formalName: 'εκθ', formalValue: 2, mode: 'in' },
            ],
          })
        );
      }

      history.push(`Δύναμη(${a}, 2) = ${pow1}`);
      steps.push(
        makeFnStep({
          lineIndex: 18,
          stateKind: 'true',
          condLabel: `Επιστροφή 1ης: ${pow1}`,
          vars: { α: a, β: b, Δύναμη: pow1 },
          outputs: [],
          explanation: `Δύναμη ← ${pow1} και επιστροφή. Τώρα εκτελείται η 2η κλήση Δύναμη(${b}, 3).`,
          phase: 'return',
          callerName,
          subName,
          callExpression: `${pow1} + Δύναμη(${b}, 3)`,
          callerVars: [
            { name: 'α', value: a },
            { name: 'β', value: b },
            { name: 'σ', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'βάση', value: a, role: 'param' },
            { name: 'εκθ', value: 2, role: 'param' },
            { name: 'p', value: pow1, role: 'local' },
            { name: 'i', value: 2, role: 'local' },
            { name: 'Δύναμη', value: pow1, role: 'return', highlight: true },
          ],
          bindings: [
            { actualName: 'α', actualValue: a, formalName: 'βάση', formalValue: a, mode: 'in' },
            { actualName: '2', actualValue: 2, formalName: 'εκθ', formalValue: 2, mode: 'in' },
          ],
          returnValue: pow1,
          returnTarget: `Δύναμη(${a}, 2) → ${pow1}`,
          callHistory: [...history],
        })
      );

      // Call 2: Δύναμη(β, 3)
      steps.push(
        makeFnStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: '2η Κλήση: Δύναμη(β, 3)',
          vars: { α: a, β: b, βάση: b, εκθ: 3 },
          outputs: [],
          explanation: `2η κλήση Δύναμη(${b}, 3): Νέο τοπικό πλαίσιο μνήμης με βάση = ${b} και εκθ = 3.`,
          phase: 'call',
          callerName,
          subName,
          callExpression: `${pow1} + Δύναμη(${b}, 3)`,
          callerVars: [
            { name: 'α', value: a },
            { name: 'β', value: b },
            { name: 'σ', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'βάση', value: b, role: 'param', highlight: true },
            { name: 'εκθ', value: 3, role: 'param', highlight: true },
            { name: 'p', value: 1, role: 'local' },
            { name: 'i', value: '?', role: 'local' },
            { name: 'Δύναμη', value: '?', role: 'return' },
          ],
          bindings: [
            { actualName: 'β', actualValue: b, formalName: 'βάση', formalValue: b, mode: 'in' },
            { actualName: '3 (σταθερά)', actualValue: 3, formalName: 'εκθ', formalValue: 3, mode: 'in' },
          ],
          callHistory: [...history],
        })
      );

      p = 1;
      for (let i = 1; i <= 3; i += 1) {
        steps.push(
          makeFnStep({
            lineIndex: 14,
            stateKind: 'neutral',
            condLabel: `2η Κλήση: ΓΙΑ i = ${i}`,
            vars: { βάση: b, εκθ: 3, i, p },
            outputs: [],
            explanation: `Έλεγχος ΓΙΑ: i = ${i} <= 3 → ΑΛΗΘΗΣ.`,
            phase: 'subprogram',
            callerName,
            subName,
            callerVars: [
              { name: 'α', value: a },
              { name: 'β', value: b },
              { name: 'σ', value: '?' },
            ],
            subActive: true,
            subVars: [
              { name: 'βάση', value: b, role: 'param' },
              { name: 'εκθ', value: 3, role: 'param' },
              { name: 'p', value: p, role: 'local' },
              { name: 'i', value: i, role: 'local', highlight: true },
              { name: 'Δύναμη', value: '?', role: 'return' },
            ],
            bindings: [
              { actualName: 'β', actualValue: b, formalName: 'βάση', formalValue: b, mode: 'in' },
              { actualName: '3', actualValue: 3, formalName: 'εκθ', formalValue: 3, mode: 'in' },
            ],
            callHistory: [...history],
          })
        );
        p *= b;
        steps.push(
          makeFnStep({
            lineIndex: 15,
            stateKind: 'true',
            condLabel: `2η Κλήση (i = ${i})`,
            vars: { βάση: b, εκθ: 3, i, p },
            outputs: [],
            explanation: `Επανάληψη i = ${i}: p ← ${p / b} * ${b} = ${p}.`,
            phase: 'subprogram',
            callerName,
            subName,
            callerVars: [
              { name: 'α', value: a },
              { name: 'β', value: b },
              { name: 'σ', value: '?' },
            ],
            subActive: true,
            subVars: [
              { name: 'βάση', value: b, role: 'param' },
              { name: 'εκθ', value: 3, role: 'param' },
              { name: 'p', value: p, role: 'local', highlight: true },
              { name: 'i', value: i, role: 'local', highlight: true },
              { name: 'Δύναμη', value: '?', role: 'return' },
            ],
            bindings: [
              { actualName: 'β', actualValue: b, formalName: 'βάση', formalValue: b, mode: 'in' },
              { actualName: '3', actualValue: 3, formalName: 'εκθ', formalValue: 3, mode: 'in' },
            ],
            callHistory: [...history],
          })
        );
      }

      history.push(`Δύναμη(${b}, 3) = ${pow2}`);
      steps.push(
        makeFnStep({
          lineIndex: 18,
          stateKind: 'true',
          condLabel: `Επιστροφή 2ης: ${pow2}`,
          vars: { α: a, β: b, σ: total },
          outputs: [],
          explanation: `Επιστρέφεται ${pow2}. Στο κύριο πρόγραμμα: σ ← ${pow1} + ${pow2} = ${total}.`,
          phase: 'return',
          callerName,
          subName,
          callExpression: `σ ← ${pow1} + ${pow2}`,
          callerVars: [
            { name: 'α', value: a },
            { name: 'β', value: b },
            { name: 'σ', value: total, highlight: true },
          ],
          subActive: true,
          subVars: [
            { name: 'βάση', value: b, role: 'param' },
            { name: 'εκθ', value: 3, role: 'param' },
            { name: 'p', value: pow2, role: 'local' },
            { name: 'i', value: 3, role: 'local' },
            { name: 'Δύναμη', value: pow2, role: 'return', highlight: true },
          ],
          bindings: [
            { actualName: 'β', actualValue: b, formalName: 'βάση', formalValue: b, mode: 'in' },
            { actualName: '3', actualValue: 3, formalName: 'εκθ', formalValue: 3, mode: 'in' },
          ],
          returnValue: pow2,
          returnTarget: `Δύναμη(${b}, 3) → ${pow2}`,
          callHistory: [...history],
        })
      );

      steps.push(
        makeFnStep({
          lineIndex: 6,
          condLabel: 'Έξοδος',
          vars: { α: a, β: b, σ: total },
          outputs: [String(total)],
          explanation: `ΓΡΑΨΕ σ: Εμφανίζεται ${total} (${pow1} + ${pow2}).`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'α', value: a },
            { name: 'β', value: b },
            { name: 'σ', value: total, highlight: true },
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
    id: 'fn-factorial-loop',
    title: 'Κλήση Συνάρτησης μέσα σε Βρόχο',
    summary:
      'Υπολογισμός του αθροίσματος 1! + 2! + ... + ν! καλώντας τη συνάρτηση Παραγοντικό(m) σε κάθε βήμα της ΓΙΑ.',
    inputsSpec: [{ name: 'ν', min: 1, max: 5, step: 1 }],
    presets: [
      { label: 'ν = 3', values: { ν: 3 } },
      { label: 'ν = 4', values: { ν: 4 } },
      { label: 'ν = 5', values: { ν: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Παραγοντικών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν, κ, άθρ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  άθρ ← 0',
      '  ΓΙΑ κ ΑΠΟ 1 ΜΕΧΡΙ ν',
      '    άθρ ← άθρ + Παραγοντικό(κ)',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ άθρ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΣΥΝΑΡΤΗΣΗ Παραγοντικό(m): ΑΚΕΡΑΙΑ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: m, i, γιν',
      'ΑΡΧΗ',
      '  γιν ← 1',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ m',
      '    γιν ← γιν * i',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  Παραγοντικό ← γιν',
      'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ΔΙΑΒΑΣΕ ν', out: 'ΓΡΑΨΕ άθρ' },
    buildSteps(values) {
      const n = Math.max(1, Math.min(5, Math.trunc(values.ν ?? 4)));
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Παραγοντικών';
      const subName = 'Παραγοντικό(m): ΑΚΕΡΑΙΑ';
      const steps: SimStep[] = [];
      const history: string[] = [];
      let sum = 0;

      steps.push(
        makeFnStep({
          lineIndex: 5,
          condLabel: 'Αρχικοποίηση',
          vars: { ν: n, άθρ: 0, κ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ ν (${n}) και άθρ ← 0.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'ν', value: n },
            { name: 'κ', value: '?' },
            { name: 'άθρ', value: 0, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        })
      );

      for (let k = 1; k <= n; k += 1) {
        let fact = 1;
        for (let i = 1; i <= k; i += 1) fact *= i;

        steps.push(
          makeFnStep({
            lineIndex: 7,
            stateKind: 'true',
            condLabel: `κ = ${k}: Κλήση`,
            vars: { ν: n, κ: k, άθρ: sum, m: k },
            outputs: [],
            explanation: `Επανάληψη κ = ${k}: Κλήση Παραγοντικό(${k}).`,
            phase: 'call',
            callerName,
            subName,
            callExpression: `άθρ ← ${sum} + Παραγοντικό(${k})`,
            callerVars: [
              { name: 'ν', value: n },
              { name: 'κ', value: k, highlight: true },
              { name: 'άθρ', value: sum },
            ],
            subActive: true,
            subVars: [
              { name: 'm', value: k, role: 'param', highlight: true },
              { name: 'γιν', value: 1, role: 'local' },
              { name: 'i', value: '?', role: 'local' },
              { name: 'Παραγοντικό', value: '?', role: 'return' },
            ],
            bindings: [{ actualName: 'κ', actualValue: k, formalName: 'm', formalValue: k, mode: 'in' }],
            callHistory: [...history],
          })
        );

        steps.push(
          makeFnStep({
            lineIndex: 20,
            stateKind: 'true',
            condLabel: `Υπολογισμός ${k}! = ${fact}`,
            vars: { m: k, γιν: fact, Παραγοντικό: fact },
            outputs: [],
            explanation: `Ο εσωτερικός βρόχος i = 1..${k} υπολογίζει γιν = ${fact}. Εκχώρηση Παραγοντικό ← ${fact}.`,
            phase: 'subprogram',
            callerName,
            subName,
            callerVars: [
              { name: 'ν', value: n },
              { name: 'κ', value: k },
              { name: 'άθρ', value: sum },
            ],
            subActive: true,
            subVars: [
              { name: 'm', value: k, role: 'param' },
              { name: 'γιν', value: fact, role: 'local', highlight: true },
              { name: 'i', value: k, role: 'local' },
              { name: 'Παραγοντικό', value: fact, role: 'return', highlight: true },
            ],
            bindings: [{ actualName: 'κ', actualValue: k, formalName: 'm', formalValue: k, mode: 'in' }],
            callHistory: [...history],
          })
        );

        sum += fact;
        history.push(`Παραγοντικό(${k}) = ${fact}`);
        steps.push(
          makeFnStep({
            lineIndex: 21,
            stateKind: 'true',
            condLabel: `Επιστροφή ${fact}`,
            vars: { ν: n, κ: k, άθρ: sum },
            outputs: [],
            explanation: `Επιστροφή τιμής ${fact}. Στο κύριο πρόγραμμα: άθρ ← ${sum - fact} + ${fact} = ${sum}.`,
            phase: 'return',
            callerName,
            subName,
            callExpression: `άθρ ← ${sum - fact} + ${fact}`,
            callerVars: [
              { name: 'ν', value: n },
              { name: 'κ', value: k },
              { name: 'άθρ', value: sum, highlight: true },
            ],
            subActive: true,
            subVars: [
              { name: 'm', value: k, role: 'param' },
              { name: 'Παραγοντικό', value: fact, role: 'return', highlight: true },
            ],
            bindings: [{ actualName: 'κ', actualValue: k, formalName: 'm', formalValue: k, mode: 'in' }],
            returnValue: fact,
            returnTarget: `Παραγοντικό(${k}) → ${fact}`,
            callHistory: [...history],
          })
        );
      }

      steps.push(
        makeFnStep({
          lineIndex: 9,
          condLabel: 'Έξοδος',
          vars: { ν: n, άθρ: sum },
          outputs: [String(sum)],
          explanation: `ΓΡΑΨΕ άθρ: Το άθροισμα των παραγοντικών 1! έως ${n}! είναι ${sum}.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'ν', value: n },
            { name: 'κ', value: n + 1 },
            { name: 'άθρ', value: sum, highlight: true },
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
    id: 'fn-max-three',
    title: 'Κλήση μέσα σε ΓΡΑΨΕ (Μέγιστος 3)',
    summary:
      'Η ΣΥΝΑΡΤΗΣΗ δέχεται 3 τυπικές παραμέτρους και καλείται απευθείας μέσα στην εντολή ΓΡΑΨΕ.',
    inputsSpec: [
      { name: 'χ', min: -50, max: 99, step: 1 },
      { name: 'ψ', min: -50, max: 99, step: 1 },
      { name: 'ζ', min: -50, max: 99, step: 1 },
    ],
    presets: [
      { label: '8, 19, 12', values: { χ: 8, ψ: 19, ζ: 12 } },
      { label: '25, 11, 30', values: { χ: 25, ψ: 11, ζ: 30 } },
      { label: '-4, -9, -1', values: { χ: -4, ψ: -9, ζ: -1 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Εύρεση_Μεγίστου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: χ, ψ, ζ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ χ, ψ, ζ',
      '  ΓΡΑΨΕ Μέγιστος(χ, ψ, ζ)',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΣΥΝΑΡΤΗΣΗ Μέγιστος(α, β, γ): ΑΚΕΡΑΙΑ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α, β, γ, μεγ',
      'ΑΡΧΗ',
      '  μεγ ← α',
      '  ΑΝ β > μεγ ΤΟΤΕ',
      '    μεγ ← β',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΑΝ γ > μεγ ΤΟΤΕ',
      '    μεγ ← γ',
      '  ΤΕΛΟΣ_ΑΝ',
      '  Μέγιστος ← μεγ',
      'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ΔΙΑΒΑΣΕ χ, ψ, ζ', out: 'ΓΡΑΨΕ' },
    buildSteps(values) {
      const x = Math.trunc(values.χ ?? 8);
      const y = Math.trunc(values.ψ ?? 19);
      const z = Math.trunc(values.ζ ?? 12);
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Εύρεση_Μεγίστου';
      const subName = 'Μέγιστος(α, β, γ): ΑΚΕΡΑΙΑ';
      const bindings: SubprogramBinding[] = [
        { actualName: 'χ', actualValue: x, formalName: 'α', formalValue: x, mode: 'in' },
        { actualName: 'ψ', actualValue: y, formalName: 'β', formalValue: y, mode: 'in' },
        { actualName: 'ζ', actualValue: z, formalName: 'γ', formalValue: z, mode: 'in' },
      ];

      let maxVal = x;
      const steps: SimStep[] = [
        makeFnStep({
          lineIndex: 4,
          condLabel: 'Είσοδος',
          vars: { χ: x, ψ: y, ζ: z },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ χ, ψ, ζ: χ = ${x}, ψ = ${y}, ζ = ${z}.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x, highlight: true },
            { name: 'ψ', value: y, highlight: true },
            { name: 'ζ', value: z, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
        makeFnStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: 'Κλήση από ΓΡΑΨΕ',
          vars: { χ: x, ψ: y, ζ: z },
          outputs: [],
          explanation: `Το ΓΡΑΨΕ καλεί Μέγιστος(${x}, ${y}, ${z}). Αντιστοίχιση κατά σειρά θέσης: χ→α, ψ→β, ζ→γ.`,
          phase: 'call',
          callerName,
          subName,
          callExpression: `ΓΡΑΨΕ Μέγιστος(${x}, ${y}, ${z})`,
          callerVars: [
            { name: 'χ', value: x },
            { name: 'ψ', value: y },
            { name: 'ζ', value: z },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: x, role: 'param', highlight: true },
            { name: 'β', value: y, role: 'param', highlight: true },
            { name: 'γ', value: z, role: 'param', highlight: true },
            { name: 'μεγ', value: '?', role: 'local' },
            { name: 'Μέγιστος', value: '?', role: 'return' },
          ],
          bindings,
        }),
        makeFnStep({
          lineIndex: 12,
          condLabel: 'μεγ ← α',
          vars: { α: x, β: y, γ: z, μεγ: x },
          outputs: [],
          explanation: `μεγ ← α (${x}).`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x },
            { name: 'ψ', value: y },
            { name: 'ζ', value: z },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: x, role: 'param' },
            { name: 'β', value: y, role: 'param' },
            { name: 'γ', value: z, role: 'param' },
            { name: 'μεγ', value: x, role: 'local', highlight: true },
            { name: 'Μέγιστος', value: '?', role: 'return' },
          ],
          bindings,
        }),
      ];

      if (y > maxVal) maxVal = y;
      steps.push(
        makeFnStep({
          lineIndex: y > x ? 14 : 13,
          stateKind: y > x ? 'true' : 'false',
          condLabel: `β > μεγ: ${y > x ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          vars: { α: x, β: y, γ: z, μεγ: maxVal },
          outputs: [],
          explanation:
            y > x
              ? `${y} > ${x} είναι ΑΛΗΘΗΣ → μεγ ← ${y}.`
              : `${y} > ${x} είναι ΨΕΥΔΗΣ → μεγ παραμένει ${maxVal}.`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x },
            { name: 'ψ', value: y },
            { name: 'ζ', value: z },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: x, role: 'param' },
            { name: 'β', value: y, role: 'param' },
            { name: 'γ', value: z, role: 'param' },
            { name: 'μεγ', value: maxVal, role: 'local', highlight: y > x },
            { name: 'Μέγιστος', value: '?', role: 'return' },
          ],
          bindings,
        })
      );

      const prevMax = maxVal;
      if (z > maxVal) maxVal = z;
      steps.push(
        makeFnStep({
          lineIndex: z > prevMax ? 17 : 16,
          stateKind: z > prevMax ? 'true' : 'false',
          condLabel: `γ > μεγ: ${z > prevMax ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          vars: { α: x, β: y, γ: z, μεγ: maxVal },
          outputs: [],
          explanation:
            z > prevMax
              ? `${z} > ${prevMax} είναι ΑΛΗΘΗΣ → μεγ ← ${z}.`
              : `${z} > ${prevMax} είναι ΨΕΥΔΗΣ → μεγ παραμένει ${maxVal}.`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x },
            { name: 'ψ', value: y },
            { name: 'ζ', value: z },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: x, role: 'param' },
            { name: 'β', value: y, role: 'param' },
            { name: 'γ', value: z, role: 'param' },
            { name: 'μεγ', value: maxVal, role: 'local', highlight: z > prevMax },
            { name: 'Μέγιστος', value: '?', role: 'return' },
          ],
          bindings,
        })
      );

      steps.push(
        makeFnStep({
          lineIndex: 19,
          stateKind: 'true',
          condLabel: `Μέγιστος ← ${maxVal}`,
          vars: { μεγ: maxVal, Μέγιστος: maxVal },
          outputs: [],
          explanation: `Μέγιστος ← ${maxVal}: Το όνομα της συνάρτησης παίρνει την τελική τιμή.`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x },
            { name: 'ψ', value: y },
            { name: 'ζ', value: z },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: x, role: 'param' },
            { name: 'β', value: y, role: 'param' },
            { name: 'γ', value: z, role: 'param' },
            { name: 'μεγ', value: maxVal, role: 'local' },
            { name: 'Μέγιστος', value: maxVal, role: 'return', highlight: true },
          ],
          bindings,
        })
      );

      steps.push(
        makeFnStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: `Επιστροφή & Έξοδος: ${maxVal}`,
          vars: { χ: x, ψ: y, ζ: z, Μέγιστος: maxVal },
          outputs: [String(maxVal)],
          explanation: `Επιστρέφεται το ${maxVal} και η εντολή ΓΡΑΨΕ το εμφανίζει αμέσως στην οθόνη.`,
          phase: 'return',
          callerName,
          subName,
          callExpression: `ΓΡΑΨΕ ${maxVal}`,
          callerVars: [
            { name: 'χ', value: x },
            { name: 'ψ', value: y },
            { name: 'ζ', value: z },
          ],
          subActive: true,
          subVars: [
            { name: 'Μέγιστος', value: maxVal, role: 'return', highlight: true },
          ],
          bindings,
          returnValue: maxVal,
          returnTarget: `Μέγιστος(${x}, ${y}, ${z}) → ${maxVal}`,
        })
      );

      return steps;
    },
  },
  {
    id: 'fn-by-value-trap',
    title: 'Κλήση με Τιμή (Δεν Αλλάζει η Πραγματική)',
    summary:
      'Αποδεικνύει ότι αν μεταβληθεί η τυπική παράμετρος α μέσα στη ΣΥΝΑΡΤΗΣΗ, η μεταβλητή χ του κυρίου προγράμματος μένει αμετάβλητη!',
    inputsSpec: [{ name: 'χ', min: 1, max: 30, step: 1 }],
    presets: [
      { label: 'χ = 5', values: { χ: 5 } },
      { label: 'χ = 12', values: { χ: 12 } },
      { label: 'χ = 9', values: { χ: 9 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μεταβίβαση_Με_Τιμή',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: χ, y',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ χ',
      '  y ← Διπλάσιο(χ)',
      '  ΓΡΑΨΕ χ, y',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΣΥΝΑΡΤΗΣΗ Διπλάσιο(α): ΑΚΕΡΑΙΑ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α',
      'ΑΡΧΗ',
      '  α ← α * 2',
      '  Διπλάσιο ← α',
      'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ΔΙΑΒΑΣΕ χ', out: 'ΓΡΑΨΕ χ, y' },
    buildSteps(values) {
      const x = Math.trunc(values.χ ?? 5);
      const dbl = x * 2;
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Μεταβίβαση_Με_Τιμή';
      const subName = 'Διπλάσιο(α): ΑΚΕΡΑΙΑ';

      return [
        makeFnStep({
          lineIndex: 4,
          condLabel: 'Είσοδος',
          vars: { χ: x, y: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ χ: Το χ στο κύριο πρόγραμμα έχει τιμή ${x}.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x, highlight: true },
            { name: 'y', value: '?' },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
        makeFnStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: 'Κλήση με Τιμή',
          vars: { χ: x, α: x },
          outputs: [],
          explanation: `Αντιγράφεται μόνο η τιμή (${x}) από το χ στην τυπική παράμετρο α. Είναι δύο ξεχωριστές θέσεις μνήμης!`,
          phase: 'call',
          callerName,
          subName,
          callExpression: `y ← Διπλάσιο(${x})`,
          callerVars: [
            { name: 'χ', value: x },
            { name: 'y', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: x, role: 'param', highlight: true },
            { name: 'Διπλάσιο', value: '?', role: 'return' },
          ],
          bindings: [{ actualName: 'χ', actualValue: x, formalName: 'α', formalValue: x, mode: 'in' }],
        }),
        makeFnStep({
          lineIndex: 13,
          stateKind: 'neutral',
          condLabel: 'Τροποποίηση Τυπικής α',
          vars: { χ: x, α: dbl },
          outputs: [],
          explanation: `α ← α * 2 = ${dbl}. Προσοχή: αλλάζει ΜΟΝΟ το τοπικό α της συνάρτησης — το χ παραμένει ${x}!`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x },
            { name: 'y', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: dbl, role: 'param', highlight: true },
            { name: 'Διπλάσιο', value: '?', role: 'return' },
          ],
          bindings: [{ actualName: 'χ', actualValue: x, formalName: 'α', formalValue: dbl, mode: 'in' }],
          statusText: `Παρατηρήστε ότι το χ στην αριστερή στήλη έμεινε ${x}, παρόλο που το α έγινε ${dbl}.`,
        }),
        makeFnStep({
          lineIndex: 14,
          stateKind: 'true',
          condLabel: `Διπλάσιο ← ${dbl}`,
          vars: { χ: x, α: dbl, Διπλάσιο: dbl },
          outputs: [],
          explanation: `Διπλάσιο ← ${dbl}: Η συνάρτηση επιστρέφει μόνο την τιμή στο όνομά της.`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x },
            { name: 'y', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: dbl, role: 'param' },
            { name: 'Διπλάσιο', value: dbl, role: 'return', highlight: true },
          ],
          bindings: [{ actualName: 'χ', actualValue: x, formalName: 'α', formalValue: dbl, mode: 'in' }],
        }),
        makeFnStep({
          lineIndex: 15,
          stateKind: 'true',
          condLabel: 'Επιστροφή στο Κύριο',
          vars: { χ: x, y: dbl },
          outputs: [],
          explanation: `Επιστροφή ${dbl} → y ← ${dbl}. Το χ εξακολουθεί να είναι ${x}!`,
          phase: 'return',
          callerName,
          subName,
          callExpression: `y ← ${dbl}`,
          callerVars: [
            { name: 'χ', value: x },
            { name: 'y', value: dbl, highlight: true },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: dbl, role: 'param' },
            { name: 'Διπλάσιο', value: dbl, role: 'return', highlight: true },
          ],
          bindings: [{ actualName: 'χ', actualValue: x, formalName: 'α', formalValue: dbl, mode: 'in' }],
          returnValue: dbl,
          returnTarget: `Διπλάσιο(${x}) → ${dbl}`,
        }),
        makeFnStep({
          lineIndex: 6,
          condLabel: 'Έξοδος',
          vars: { χ: x, y: dbl },
          outputs: [`${x} ${dbl}`],
          explanation: `ΓΡΑΨΕ χ, y: Εμφανίζεται ${x} και ${dbl}. Οι συναρτήσεις ΔΕΝ επιστρέφουν αλλαγές μέσω παραμέτρων!`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'χ', value: x, highlight: true },
            { name: 'y', value: dbl, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
      ];
    },
  },
  {
    id: 'fn-discount-real',
    title: 'Πραγματική Συνάρτηση & Τοπική Μεταβλητή',
    summary:
      'Υπολογισμός τελικής τιμής με έκπτωση (ΠΡΑΓΜΑΤΙΚΗ), αναδεικνύοντας τη διαφορά τοπικής μεταβλητής από παραμέτρους.',
    inputsSpec: [
      { name: 'τιμή', min: 10, max: 500, step: 10 },
      { name: 'ποσοστό', min: 5, max: 50, step: 5 },
    ],
    presets: [
      { label: 'τιμή=100, 20%', values: { τιμή: 100, ποσοστό: 20 } },
      { label: 'τιμή=250, 10%', values: { τιμή: 250, ποσοστό: 10 } },
      { label: 'τιμή=80, 25%', values: { τιμή: 80, ποσοστό: 25 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Τιμολόγηση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: τιμή, ποσοστό, τελ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ τιμή, ποσοστό',
      '  τελ ← ΤελικήΤιμή(τιμή, ποσοστό)',
      '  ΓΡΑΨΕ τελ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΣΥΝΑΡΤΗΣΗ ΤελικήΤιμή(α, π): ΠΡΑΓΜΑΤΙΚΗ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: α, π, έκπτ',
      'ΑΡΧΗ',
      '  έκπτ ← α * π / 100',
      '  ΤελικήΤιμή ← α - έκπτ',
      'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ΔΙΑΒΑΣΕ', out: 'ΓΡΑΨΕ τελ' },
    buildSteps(values) {
      const price = values.τιμή ?? 100;
      const pct = values.ποσοστό ?? 20;
      const disc = Number(((price * pct) / 100).toFixed(2));
      const finalP = Number((price - disc).toFixed(2));
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Τιμολόγηση';
      const subName = 'ΤελικήΤιμή(α, π): ΠΡΑΓΜΑΤΙΚΗ';
      const bindings: SubprogramBinding[] = [
        { actualName: 'τιμή', actualValue: price, formalName: 'α', formalValue: price, mode: 'in' },
        { actualName: 'ποσοστό', actualValue: pct, formalName: 'π', formalValue: pct, mode: 'in' },
      ];

      return [
        makeFnStep({
          lineIndex: 4,
          condLabel: 'Είσοδος',
          vars: { τιμή: price, ποσοστό: pct, τελ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ τιμή, ποσοστό: τιμή = ${price}, ποσοστό = ${pct}%.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'τιμή', value: price, highlight: true },
            { name: 'ποσοστό', value: pct, highlight: true },
            { name: 'τελ', value: '?' },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
        makeFnStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: 'Κλήση Συνάρτησης',
          vars: { τιμή: price, ποσοστό: pct, α: price, π: pct },
          outputs: [],
          explanation: `Κλήση ΤελικήΤιμή(${price}, ${pct}): Οι παράμετροι α, π παίρνουν τις τιμές, ενώ η έκπτ είναι τοπική μεταβλητή.`,
          phase: 'call',
          callerName,
          subName,
          callExpression: `τελ ← ΤελικήΤιμή(${price}, ${pct})`,
          callerVars: [
            { name: 'τιμή', value: price },
            { name: 'ποσοστό', value: pct },
            { name: 'τελ', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: price, role: 'param', highlight: true },
            { name: 'π', value: pct, role: 'param', highlight: true },
            { name: 'έκπτ', value: '?', role: 'local' },
            { name: 'ΤελικήΤιμή', value: '?', role: 'return' },
          ],
          bindings,
        }),
        makeFnStep({
          lineIndex: 13,
          condLabel: 'Τοπικός Υπολογισμός',
          vars: { α: price, π: pct, έκπτ: disc },
          outputs: [],
          explanation: `έκπτ ← ${price} * ${pct} / 100 = ${disc}. Η μεταβλητή έκπτ είναι ορατή μόνο μέσα στη συνάρτηση.`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'τιμή', value: price },
            { name: 'ποσοστό', value: pct },
            { name: 'τελ', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: price, role: 'param' },
            { name: 'π', value: pct, role: 'param' },
            { name: 'έκπτ', value: disc, role: 'local', highlight: true },
            { name: 'ΤελικήΤιμή', value: '?', role: 'return' },
          ],
          bindings,
        }),
        makeFnStep({
          lineIndex: 14,
          stateKind: 'true',
          condLabel: `ΤελικήΤιμή ← ${finalP}`,
          vars: { έκπτ: disc, ΤελικήΤιμή: finalP },
          outputs: [],
          explanation: `ΤελικήΤιμή ← ${price} - ${disc} = ${finalP}.`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'τιμή', value: price },
            { name: 'ποσοστό', value: pct },
            { name: 'τελ', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'α', value: price, role: 'param' },
            { name: 'π', value: pct, role: 'param' },
            { name: 'έκπτ', value: disc, role: 'local' },
            { name: 'ΤελικήΤιμή', value: finalP, role: 'return', highlight: true },
          ],
          bindings,
        }),
        makeFnStep({
          lineIndex: 15,
          stateKind: 'true',
          condLabel: `Επιστροφή ${finalP}`,
          vars: { τιμή: price, ποσοστό: pct, τελ: finalP },
          outputs: [],
          explanation: `Επιστροφή ${finalP} στο κύριο πρόγραμμα → τελ ← ${finalP}.`,
          phase: 'return',
          callerName,
          subName,
          callExpression: `τελ ← ${finalP}`,
          callerVars: [
            { name: 'τιμή', value: price },
            { name: 'ποσοστό', value: pct },
            { name: 'τελ', value: finalP, highlight: true },
          ],
          subActive: true,
          subVars: [
            { name: 'ΤελικήΤιμή', value: finalP, role: 'return', highlight: true },
          ],
          bindings,
          returnValue: finalP,
          returnTarget: `ΤελικήΤιμή(${price}, ${pct}) → ${finalP}`,
        }),
        makeFnStep({
          lineIndex: 6,
          condLabel: 'Έξοδος',
          vars: { τιμή: price, ποσοστό: pct, τελ: finalP },
          outputs: [String(finalP)],
          explanation: `ΓΡΑΨΕ τελ: Εμφανίζεται η τελική τιμή ${finalP}.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'τιμή', value: price },
            { name: 'ποσοστό', value: pct },
            { name: 'τελ', value: finalP, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
        }),
      ];
    },
  },
  {
    id: 'fn-array-count-above',
    title: 'Συνάρτηση με Όρισμα Πίνακα',
    summary:
      'Πέρασμα μονοδιάστατου πίνακα Α[5] σε ΣΥΝΑΡΤΗΣΗ που μετρά πόσα στοιχεία είναι >= όριο.',
    inputsSpec: [{ name: 'όριο', min: 5, max: 20, step: 1 }],
    presets: [
      { label: 'όριο = 12', values: { όριο: 12 } },
      { label: 'όριο = 15', values: { όριο: 15 } },
      { label: 'όριο = 9', values: { όριο: 9 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Βάσης',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5], όριο, πλ',
      'ΑΡΧΗ',
      '  ! Α = [12, 8, 17, 10, 15]',
      '  ΔΙΑΒΑΣΕ όριο',
      '  πλ ← Πλήθος(Α, 5, όριο)',
      '  ΓΡΑΨΕ πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΣΥΝΑΡΤΗΣΗ Πλήθος(Πιν, Ν, όρ): ΑΚΕΡΑΙΑ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Πιν[5], Ν, όρ, i, μετ',
      'ΑΡΧΗ',
      '  μετ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν',
      '    ΑΝ Πιν[i] >= όρ ΤΟΤΕ',
      '      μετ ← μετ + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  Πλήθος ← μετ',
      'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'ΔΙΑΒΑΣΕ όριο', out: 'ΓΡΑΨΕ πλ' },
    buildSteps(values) {
      const limit = Math.max(5, Math.min(20, Math.trunc(values.όριο ?? 12)));
      const arr = [12, 8, 17, 10, 15];
      const callerName = 'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Βάσης';
      const subName = 'Πλήθος(Πιν, Ν, όρ): ΑΚΕΡΑΙΑ';
      const bindings: SubprogramBinding[] = [
        { actualName: 'Α[5]', actualValue: '[12..15]', formalName: 'Πιν[5]', formalValue: '[12..15]', mode: 'in' },
        { actualName: '5', actualValue: 5, formalName: 'Ν', formalValue: 5, mode: 'in' },
        { actualName: 'όριο', actualValue: limit, formalName: 'όρ', formalValue: limit, mode: 'in' },
      ];

      const makeArrPreview = (activeIdx?: number) => ({
        name: 'Α / Πιν[5]',
        items: arr.map((v, idx) => ({
          index: idx + 1,
          value: v,
          highlight: idx + 1 === activeIdx,
        })),
      });

      const steps: SimStep[] = [
        makeFnStep({
          lineIndex: 5,
          condLabel: 'Είσοδος',
          vars: { όριο: limit, πλ: '?' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ όριο: Διαβάζεται όριο = ${limit}. Ο πίνακας Α[5] έχει τιμές [12, 8, 17, 10, 15].`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: [
            { name: 'όριο', value: limit, highlight: true },
            { name: 'πλ', value: '?' },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
          arrayPreview: makeArrPreview(),
        }),
        makeFnStep({
          lineIndex: 6,
          stateKind: 'true',
          condLabel: 'Κλήση με Πίνακα',
          vars: { όριο: limit, Ν: 5, όρ: limit },
          outputs: [],
          explanation: `Κλήση Πλήθος(Α, 5, ${limit}): Ο πίνακας Α περνά στην παράμετρο Πιν, το 5 στο Ν και το ${limit} στο όρ.`,
          phase: 'call',
          callerName,
          subName,
          callExpression: `πλ ← Πλήθος(Α, 5, ${limit})`,
          callerVars: [
            { name: 'όριο', value: limit },
            { name: 'πλ', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'Ν', value: 5, role: 'param' },
            { name: 'όρ', value: limit, role: 'param', highlight: true },
            { name: 'μετ', value: 0, role: 'local' },
            { name: 'i', value: '?', role: 'local' },
            { name: 'Πλήθος', value: '?', role: 'return' },
          ],
          bindings,
          arrayPreview: makeArrPreview(),
        }),
      ];

      let count = 0;
      for (let i = 1; i <= arr.length; i += 1) {
        const val = arr[i - 1];
        const ok = val >= limit;
        steps.push(
          makeFnStep({
            lineIndex: 16,
            stateKind: ok ? 'true' : 'false',
            condLabel: `i=${i}: ${val} >= ${limit} (${ok ? 'ΝΑΙ' : 'ΟΧΙ'})`,
            vars: { i, 'Πιν[i]': val, όρ: limit, μετ: count },
            outputs: [],
            explanation: ok
              ? `Έλεγχος ΑΝ: Πιν[${i}] = ${val} >= ${limit} → ΑΛΗΘΗΣ.`
              : `Έλεγχος ΑΝ: Πιν[${i}] = ${val} >= ${limit} → ΨΕΥΔΗΣ. Παράλειψη αύξησης.`,
            phase: 'subprogram',
            callerName,
            subName,
            callerVars: [
              { name: 'όριο', value: limit },
              { name: 'πλ', value: '?' },
            ],
            subActive: true,
            subVars: [
              { name: 'Ν', value: 5, role: 'param' },
              { name: 'όρ', value: limit, role: 'param' },
              { name: 'μετ', value: count, role: 'local' },
              { name: 'i', value: i, role: 'local', highlight: true },
              { name: 'Πλήθος', value: '?', role: 'return' },
            ],
            bindings,
            arrayPreview: makeArrPreview(i),
          })
        );
        if (ok) {
          count += 1;
          steps.push(
            makeFnStep({
              lineIndex: 17,
              stateKind: 'true',
              condLabel: `μετ ← ${count}`,
              vars: { i, 'Πιν[i]': val, όρ: limit, μετ: count },
              outputs: [],
              explanation: `Αύξηση μετρητή: μετ ← ${count}.`,
              phase: 'subprogram',
              callerName,
              subName,
              callerVars: [
                { name: 'όριο', value: limit },
                { name: 'πλ', value: '?' },
              ],
              subActive: true,
              subVars: [
                { name: 'Ν', value: 5, role: 'param' },
                { name: 'όρ', value: limit, role: 'param' },
                { name: 'μετ', value: count, role: 'local', highlight: true },
                { name: 'i', value: i, role: 'local', highlight: true },
                { name: 'Πλήθος', value: '?', role: 'return' },
              ],
              bindings,
              arrayPreview: makeArrPreview(i),
            })
          );
        } else {
          steps.push(
            makeFnStep({
              lineIndex: 18,
              stateKind: 'neutral',
              condLabel: `μετ = ${count} (αμετάβλητο)`,
              vars: { i, 'Πιν[i]': val, όρ: limit, μετ: count },
              outputs: [],
              explanation: `ΤΕΛΟΣ_ΑΝ: το μετ παραμένει ${count} και συνεχίζουμε στην επόμενη θέση.`,
              phase: 'subprogram',
              callerName,
              subName,
              callerVars: [
                { name: 'όριο', value: limit },
                { name: 'πλ', value: '?' },
              ],
              subActive: true,
              subVars: [
                { name: 'Ν', value: 5, role: 'param' },
                { name: 'όρ', value: limit, role: 'param' },
                { name: 'μετ', value: count, role: 'local' },
                { name: 'i', value: i, role: 'local', highlight: true },
                { name: 'Πλήθος', value: '?', role: 'return' },
              ],
              bindings,
              arrayPreview: makeArrPreview(i),
            })
          );
        }
      }

      steps.push(
        makeFnStep({
          lineIndex: 20,
          stateKind: 'true',
          condLabel: `Πλήθος ← ${count}`,
          vars: { μετ: count, Πλήθος: count },
          outputs: [],
          explanation: `Πλήθος ← ${count}: Εκχωρείται το πλήθος στο όνομα της συνάρτησης.`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: [
            { name: 'όριο', value: limit },
            { name: 'πλ', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'μετ', value: count, role: 'local' },
            { name: 'Πλήθος', value: count, role: 'return', highlight: true },
          ],
          bindings,
          arrayPreview: makeArrPreview(),
        })
      );

      steps.push(
        makeFnStep({
          lineIndex: 7,
          stateKind: 'true',
          condLabel: `Επιστροφή & Έξοδος: ${count}`,
          vars: { όριο: limit, πλ: count },
          outputs: [String(count)],
          explanation: `Επιστρέφεται ${count} → πλ ← ${count} και ΓΡΑΨΕ πλ εμφανίζει ${count}.`,
          phase: 'return',
          callerName,
          subName,
          callExpression: `πλ ← ${count}`,
          callerVars: [
            { name: 'όριο', value: limit },
            { name: 'πλ', value: count, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings,
          returnValue: count,
          returnTarget: `Πλήθος(Α, 5, ${limit}) → ${count}`,
          arrayPreview: makeArrPreview(),
        })
      );

      return steps;
    },
  },
  {
    id: 'fn-nested-call-stack',
    title: 'Εμφωλευμένη Κλήση & Στοίβα Κλήσεων',
    summary:
      'Το κύριο πρόγραμμα καλεί τη συνάρτηση ΆθρΤετρ(α, β), η οποία καλεί διαδοχικά τη βοηθητική Τετρ(ν). Παρακολουθήστε τη Στοίβα Κλήσεων (Call Stack).',
    inputsSpec: [
      { name: 'α', min: 1, max: 9, step: 1 },
      { name: 'β', min: 1, max: 9, step: 1 },
    ],
    presets: [
      { label: 'α = 3, β = 4 (3²+4²=25)', values: { α: 3, β: 4 } },
      { label: 'α = 5, β = 2 (5²+2²=29)', values: { α: 5, β: 2 } },
      { label: 'α = 6, β = 8 (6²+8²=100)', values: { α: 6, β: 8 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Πυθαγόρειο_Άθροισμα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: α, β, αποτ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ α, β',
      '  αποτ ← ΆθρΤετρ(α, β)',
      '  ΓΡΑΨΕ αποτ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΣΥΝΑΡΤΗΣΗ ΆθρΤετρ(χ, ψ): ΑΚΕΡΑΙΑ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: χ, ψ, τ1, τ2',
      'ΑΡΧΗ',
      '  τ1 ← Τετρ(χ)',
      '  τ2 ← Τετρ(ψ)',
      '  ΆθρΤετρ ← τ1 + τ2',
      'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
      '',
      'ΣΥΝΑΡΤΗΣΗ Τετρ(ν): ΑΚΕΡΑΙΑ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν',
      'ΑΡΧΗ',
      '  Τετρ ← ν * ν',
      'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
    ],
    labels: { kind: 'subprogram-stage', input: 'α, β', out: 'α² + β²' },
    buildSteps(values) {
      const a = Math.trunc(values.α ?? 3);
      const b = Math.trunc(values.β ?? 4);
      const t1 = a * a;
      const t2 = b * b;
      const res = t1 + t2;
      const callerName = 'Πυθαγόρειο_Άθροισμα';

      const mainVarsInit: SubprogramVarEntry[] = [
        { name: 'α', value: a },
        { name: 'β', value: b },
        { name: 'αποτ', value: '?' },
      ];

      return [
        makeFnStep({
          lineIndex: 4,
          condLabel: `ΔΙΑΒΑΣΕ α=${a}, β=${b}`,
          vars: { α: a, β: b, αποτ: '?' },
          outputs: [],
          explanation: `Διαβάζονται α = ${a}, β = ${b}. Στη Στοίβα Κλήσεων υπάρχει μόνο το πλαίσιο του κυρίου προγράμματος (Επίπεδο 0).`,
          phase: 'caller',
          callerName,
          subName: 'ΆθρΤετρ(χ, ψ)',
          callerVars: mainVarsInit,
          subActive: false,
          subVars: [],
          bindings: [],
          callStack: [
            { name: callerName, kind: 'program', active: true, vars: mainVarsInit },
          ],
        }),
        makeFnStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: `Κλήση ΆθρΤετρ(${a}, ${b})`,
          vars: { α: a, β: b, χ: a, ψ: b },
          outputs: [],
          explanation: `Το κύριο πρόγραμμα καλεί ΆθρΤετρ(${a}, ${b}) και παγώνει. Ωθείται στη στοίβα το Επίπεδο 1: ΆθρΤετρ.`,
          phase: 'call',
          callerName,
          subName: 'ΆθρΤετρ(χ, ψ)',
          callExpression: `αποτ ← ΆθρΤετρ(${a}, ${b})`,
          callerVars: mainVarsInit,
          subActive: true,
          subVars: [
            { name: 'χ', value: a, role: 'param', highlight: true },
            { name: 'ψ', value: b, role: 'param', highlight: true },
            { name: 'τ1', value: '?', role: 'local' },
            { name: 'τ2', value: '?', role: 'local' },
          ],
          bindings: [
            { actualName: 'α', actualValue: a, formalName: 'χ', formalValue: a, mode: 'in' },
            { actualName: 'β', actualValue: b, formalName: 'ψ', formalValue: b, mode: 'in' },
          ],
          callStack: [
            { name: callerName, kind: 'program', active: false, note: 'Αναμονή ΆθρΤετρ', vars: mainVarsInit },
            {
              name: 'ΆθρΤετρ',
              kind: 'function',
              active: true,
              vars: [
                { name: 'χ', value: a, highlight: true },
                { name: 'ψ', value: b, highlight: true },
                { name: 'τ1', value: '?' },
                { name: 'τ2', value: '?' },
              ],
            },
          ],
        }),
        makeFnStep({
          lineIndex: 13,
          stateKind: 'true',
          condLabel: `Εμφωλευμένη κλήση Τετρ(${a})`,
          vars: { χ: a, ν: a },
          outputs: [],
          explanation: `Μέσα από την ΆθρΤετρ καλείται η Τετρ(${a})! Τώρα η Στοίβα Κλήσεων έχει 3 ενεργά επίπεδα (0 → 1 → 2).`,
          phase: 'call',
          callerName: 'ΆθρΤετρ',
          subName: 'Τετρ(ν)',
          callExpression: `τ1 ← Τετρ(${a})`,
          callerVars: [
            { name: 'χ', value: a },
            { name: 'ψ', value: b },
            { name: 'τ1', value: '?' },
            { name: 'τ2', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'ν', value: a, role: 'param', highlight: true },
            { name: 'Τετρ', value: '?', role: 'return' },
          ],
          bindings: [{ actualName: 'χ', actualValue: a, formalName: 'ν', formalValue: a, mode: 'in' }],
          callStack: [
            { name: callerName, kind: 'program', active: false, note: 'Αναμονή ΆθρΤετρ', vars: mainVarsInit },
            {
              name: 'ΆθρΤετρ',
              kind: 'function',
              active: false,
              note: 'Αναμονή Τετρ(χ)',
              vars: [
                { name: 'χ', value: a },
                { name: 'ψ', value: b },
                { name: 'τ1', value: '?' },
                { name: 'τ2', value: '?' },
              ],
            },
            {
              name: 'Τετρ',
              kind: 'function',
              active: true,
              vars: [
                { name: 'ν', value: a, highlight: true },
                { name: 'Τετρ', value: '?', role: 'return' },
              ],
            },
          ],
        }),
        makeFnStep({
          lineIndex: 22,
          stateKind: 'true',
          condLabel: `Τετρ ← ${a} * ${a} = ${t1}`,
          vars: { ν: a, Τετρ: t1 },
          outputs: [],
          explanation: `Η Τετρ υπολογίζει ${a} * ${a} = ${t1}, επιστρέφει στο Επίπεδο 1 (τ1 ← ${t1}) και το πλαίσιό της καταστρέφεται.`,
          phase: 'return',
          callerName: 'ΆθρΤετρ',
          subName: 'Τετρ(ν)',
          callExpression: `τ1 ← ${t1}`,
          callerVars: [
            { name: 'χ', value: a },
            { name: 'ψ', value: b },
            { name: 'τ1', value: t1, highlight: true },
            { name: 'τ2', value: '?' },
          ],
          subActive: false,
          subVars: [],
          bindings: [{ actualName: 'χ', actualValue: a, formalName: 'ν', formalValue: a, mode: 'in' }],
          returnValue: t1,
          returnTarget: `Τετρ(${a}) → ${t1}`,
          callStack: [
            { name: callerName, kind: 'program', active: false, note: 'Αναμονή ΆθρΤετρ', vars: mainVarsInit },
            {
              name: 'ΆθρΤετρ',
              kind: 'function',
              active: true,
              note: `Έλαβε τ1 = ${t1}`,
              vars: [
                { name: 'χ', value: a },
                { name: 'ψ', value: b },
                { name: 'τ1', value: t1, highlight: true },
                { name: 'τ2', value: '?' },
              ],
            },
          ],
          callHistory: [`Τετρ(${a}) = ${t1}`],
        }),
        makeFnStep({
          lineIndex: 14,
          stateKind: 'true',
          condLabel: `2η εμφωλευμένη κλήση Τετρ(${b})`,
          vars: { ψ: b, ν: b },
          outputs: [],
          explanation: `Η ΆθρΤετρ καλεί εκ νέου την Τετρ(${b}) με νέα τιμή ν = ${b}. Ωθείται νέο πλαίσιο Επ.2 στη στοίβα.`,
          phase: 'call',
          callerName: 'ΆθρΤετρ',
          subName: 'Τετρ(ν)',
          callExpression: `τ2 ← Τετρ(${b})`,
          callerVars: [
            { name: 'χ', value: a },
            { name: 'ψ', value: b },
            { name: 'τ1', value: t1 },
            { name: 'τ2', value: '?' },
          ],
          subActive: true,
          subVars: [
            { name: 'ν', value: b, role: 'param', highlight: true },
            { name: 'Τετρ', value: t2, role: 'return', highlight: true },
          ],
          bindings: [{ actualName: 'ψ', actualValue: b, formalName: 'ν', formalValue: b, mode: 'in' }],
          callStack: [
            { name: callerName, kind: 'program', active: false, note: 'Αναμονή ΆθρΤετρ', vars: mainVarsInit },
            {
              name: 'ΆθρΤετρ',
              kind: 'function',
              active: false,
              note: 'Αναμονή Τετρ(ψ)',
              vars: [
                { name: 'χ', value: a },
                { name: 'ψ', value: b },
                { name: 'τ1', value: t1 },
                { name: 'τ2', value: '?' },
              ],
            },
            {
              name: 'Τετρ',
              kind: 'function',
              active: true,
              vars: [
                { name: 'ν', value: b, highlight: true },
                { name: 'Τετρ', value: t2, role: 'return', highlight: true },
              ],
            },
          ],
          callHistory: [`Τετρ(${a}) = ${t1}`, `Τετρ(${b}) = ${t2}`],
        }),
        makeFnStep({
          lineIndex: 15,
          stateKind: 'true',
          condLabel: `ΆθρΤετρ ← ${t1} + ${t2} = ${res}`,
          vars: { τ1: t1, τ2: t2, ΆθρΤετρ: res },
          outputs: [],
          explanation: `Η Τετρ(${b}) επέστρεψε ${t2} και έκλεισε. Τώρα η ΆθρΤετρ εκχωρεί ${t1} + ${t2} = ${res} στο όνομά της.`,
          phase: 'subprogram',
          callerName,
          subName: 'ΆθρΤετρ(χ, ψ)',
          callerVars: mainVarsInit,
          subActive: true,
          subVars: [
            { name: 'τ1', value: t1, role: 'local' },
            { name: 'τ2', value: t2, role: 'local' },
            { name: 'ΆθρΤετρ', value: res, role: 'return', highlight: true },
          ],
          bindings: [],
          callStack: [
            { name: callerName, kind: 'program', active: false, note: 'Αναμονή ΆθρΤετρ', vars: mainVarsInit },
            {
              name: 'ΆθρΤετρ',
              kind: 'function',
              active: true,
              vars: [
                { name: 'τ1', value: t1 },
                { name: 'τ2', value: t2 },
                { name: 'ΆθρΤετρ', value: res, role: 'return', highlight: true },
              ],
            },
          ],
          callHistory: [`Τετρ(${a}) = ${t1}`, `Τετρ(${b}) = ${t2}`],
        }),
        makeFnStep({
          lineIndex: 6,
          stateKind: 'true',
          condLabel: `Επιστροφή ${res} → ΓΡΑΨΕ ${res}`,
          vars: { α: a, β: b, αποτ: res },
          outputs: [String(res)],
          explanation: `Η ΆθρΤετρ κλείνει, η στοίβα μένει μόνο με το κύριο πρόγραμμα (Επ.0), αποτ ← ${res} και ΓΡΑΨΕ αποτ εμφανίζει ${res}.`,
          phase: 'return',
          callerName,
          subName: 'ΆθρΤετρ(χ, ψ)',
          callExpression: `αποτ ← ${res}`,
          callerVars: [
            { name: 'α', value: a },
            { name: 'β', value: b },
            { name: 'αποτ', value: res, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
          returnValue: res,
          returnTarget: `ΆθρΤετρ(${a}, ${b}) → ${res}`,
          callStack: [
            {
              name: callerName,
              kind: 'program',
              active: true,
              note: 'Ολοκλήρωση κλήσεων',
              vars: [
                { name: 'α', value: a },
                { name: 'β', value: b },
                { name: 'αποτ', value: res, highlight: true },
              ],
            },
          ],
          callHistory: [`Τετρ(${a}) = ${t1}`, `Τετρ(${b}) = ${t2}`, `ΆθρΤετρ(${a},${b}) = ${res}`],
        }),
      ];
    },
  },
  {
    id: 'fn-scope-shadowing',
    title: 'Ομώνυμες Μεταβλητές (Περιορισμένη Εμβέλεια)',
    summary:
      'Τόσο το κύριο πρόγραμμα όσο και η συνάρτηση χρησιμοποιούν μεταβλητές με τα ίδια ονόματα (x, i). Δείτε γιατί είναι εντελώς ξεχωριστά «κουτιά» μνήμης!',
    inputsSpec: [{ name: 'x', min: 2, max: 10, step: 1 }],
    presets: [
      { label: 'x = 4 (i=100 στο κύριο)', values: { x: 4 } },
      { label: 'x = 7', values: { x: 7 } },
      { label: 'x = 10', values: { x: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Εμβέλειας',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: x, i, αποτ',
      'ΑΡΧΗ',
      '  x ← 4',
      '  i ← 100',
      '  αποτ ← ΆθροισμαΈως(x)',
      '  ΓΡΑΨΕ x, i, αποτ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      '',
      'ΣΥΝΑΡΤΗΣΗ ΆθροισμαΈως(x): ΑΚΕΡΑΙΑ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: x, i, σ',
      'ΑΡΧΗ',
      '  σ ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ x',
      '    σ ← σ + i',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  x ← 999  ! Αλλάζει ΜΟΝΟ το τοπικό x!',
      '  ΆθροισμαΈως ← σ',
      'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
    ],
    getLines: (values) => {
      const x0 = Math.trunc(values.x ?? 4);
      return [
        'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Εμβέλειας',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: x, i, αποτ',
        'ΑΡΧΗ',
        `  x ← ${x0}`,
        '  i ← 100',
        '  αποτ ← ΆθροισμαΈως(x)',
        '  ΓΡΑΨΕ x, i, αποτ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
        '',
        'ΣΥΝΑΡΤΗΣΗ ΆθροισμαΈως(x): ΑΚΕΡΑΙΑ',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: x, i, σ',
        'ΑΡΧΗ',
        '  σ ← 0',
        '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ x',
        '    σ ← σ + i',
        '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '  x ← 999  ! Αλλάζει ΜΟΝΟ το τοπικό x!',
        '  ΆθροισμαΈως ← σ',
        'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
      ];
    },
    labels: { kind: 'subprogram-stage', input: 'x, i (ομώνυμες)', out: 'Αμετάβλητα x, i' },
    buildSteps(values) {
      const x0 = Math.trunc(values.x ?? 4);
      const sum = (x0 * (x0 + 1)) / 2;
      const callerName = 'Έλεγχος_Εμβέλειας';
      const subName = 'ΆθροισμαΈως(x)';
      const mainVars: SubprogramVarEntry[] = [
        { name: 'x', value: x0 },
        { name: 'i', value: 100 },
        { name: 'αποτ', value: '?' },
      ];

      return [
        makeFnStep({
          lineIndex: 4,
          condLabel: `Κύριο: x ← ${x0}, i ← 100`,
          vars: { 'Κύριο.x': x0, 'Κύριο.i': 100, αποτ: '?' },
          outputs: [],
          explanation: `Στο κύριο πρόγραμμα ορίζουμε x = ${x0} και i = 100. Θα δούμε αν η συνάρτηση που έχει κι αυτή μεταβλητές x, i θα τις επηρεάσει.`,
          phase: 'caller',
          callerName,
          subName,
          callerVars: mainVars,
          subActive: false,
          subVars: [],
          bindings: [],
          callStack: [{ name: callerName, kind: 'program', active: true, vars: mainVars }],
        }),
        makeFnStep({
          lineIndex: 6,
          stateKind: 'true',
          condLabel: `Κλήση ΆθροισμαΈως(${x0})`,
          vars: { 'Κύριο.x': x0, 'Κύριο.i': 100, 'Συν.x': x0 },
          outputs: [],
          explanation: `Η τιμή ${x0} αντιγράφεται στην τοπική παράμετρο x της συνάρτησης. Υπάρχουν πλέον ΔΥΟ ξεχωριστές μεταβλητές x και ΔΥΟ i σε διαφορετικά πλαίσια!`,
          phase: 'call',
          callerName,
          subName,
          callExpression: `αποτ ← ΆθροισμαΈως(${x0})`,
          callerVars: mainVars,
          subActive: true,
          subVars: [
            { name: 'x', value: x0, role: 'param', highlight: true },
            { name: 'i', value: '?', role: 'local' },
            { name: 'σ', value: 0, role: 'local' },
          ],
          bindings: [{ actualName: 'x (κύριο)', actualValue: x0, formalName: 'x (συνάρτηση)', formalValue: x0, mode: 'in' }],
          callStack: [
            { name: callerName, kind: 'program', active: false, note: 'Προστατευμένο πλαίσιο', vars: mainVars },
            {
              name: 'ΆθροισμαΈως',
              kind: 'function',
              active: true,
              vars: [
                { name: 'x', value: x0, highlight: true },
                { name: 'i', value: '?' },
                { name: 'σ', value: 0 },
              ],
            },
          ],
        }),
        makeFnStep({
          lineIndex: 16,
          stateKind: 'true',
          condLabel: `Τοπικός βρόχος i = 1..${x0} → σ = ${sum}`,
          vars: { 'Κύριο.i': 100, 'Συν.i': x0, σ: sum },
          outputs: [],
          explanation: `Ο τοπικός βρόχος ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ${x0} μεταβάλλει ΜΟΝΟ το τοπικό i (1..${x0}). Το i = 100 του κυρίου προγράμματος παραμένει ανέπαφο!`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: mainVars,
          subActive: true,
          subVars: [
            { name: 'x', value: x0, role: 'param' },
            { name: 'i', value: x0, role: 'local', highlight: true },
            { name: 'σ', value: sum, role: 'local', highlight: true },
          ],
          bindings: [{ actualName: 'x (κύριο)', actualValue: x0, formalName: 'x (συνάρτηση)', formalValue: x0, mode: 'in' }],
          callStack: [
            { name: callerName, kind: 'program', active: false, note: 'i = 100 ανέπαφο!', vars: mainVars },
            {
              name: 'ΆθροισμαΈως',
              kind: 'function',
              active: true,
              vars: [
                { name: 'x', value: x0 },
                { name: 'i', value: x0, highlight: true },
                { name: 'σ', value: sum, highlight: true },
              ],
            },
          ],
        }),
        makeFnStep({
          lineIndex: 18,
          stateKind: 'true',
          condLabel: 'Τοπικό x ← 999 (μεταβίβαση με τιμή!)',
          vars: { 'Κύριο.x': x0, 'Συν.x': 999, σ: sum },
          outputs: [],
          explanation: `Η εντολή x ← 999 αλλάζει ΜΟΝΟ το τοπικό αντίγραφο x της συνάρτησης! Επειδή η ΣΥΝΑΡΤΗΣΗ μεταβιβάζει με τιμή, το x = ${x0} του κυρίου ΔΕΝ αλλάζει!`,
          phase: 'subprogram',
          callerName,
          subName,
          callerVars: mainVars,
          subActive: true,
          subVars: [
            { name: 'x', value: 999, role: 'param', highlight: true },
            { name: 'i', value: x0, role: 'local' },
            { name: 'ΆθροισμαΈως', value: sum, role: 'return', highlight: true },
          ],
          bindings: [{ actualName: 'x (κύριο)', actualValue: x0, formalName: 'x (συνάρτηση)', formalValue: 999, mode: 'in' }],
          callStack: [
            { name: callerName, kind: 'program', active: false, note: `x=${x0} & i=100 ανέπαφα!`, vars: mainVars },
            {
              name: 'ΆθροισμαΈως',
              kind: 'function',
              active: true,
              vars: [
                { name: 'x', value: 999, highlight: true },
                { name: 'i', value: x0 },
                { name: 'ΆθροισμαΈως', value: sum, role: 'return', highlight: true },
              ],
            },
          ],
        }),
        makeFnStep({
          lineIndex: 7,
          stateKind: 'true',
          condLabel: `ΓΡΑΨΕ ${x0}, 100, ${sum}`,
          vars: { x: x0, i: 100, αποτ: sum },
          outputs: [`${x0}  100  ${sum}`],
          explanation: `Το τοπικό πλαίσιο καταστράφηκε. Στο κύριο πρόγραμμα τυπώνονται x=${x0}, i=100 (εντελώς ανεπηρέαστα!) και αποτ=${sum}.`,
          phase: 'return',
          callerName,
          subName,
          callExpression: `αποτ ← ${sum}`,
          callerVars: [
            { name: 'x', value: x0, highlight: true },
            { name: 'i', value: 100, highlight: true },
            { name: 'αποτ', value: sum, highlight: true },
          ],
          subActive: false,
          subVars: [],
          bindings: [],
          returnValue: sum,
          returnTarget: `ΆθροισμαΈως(${x0}) → ${sum}`,
          callStack: [
            {
              name: callerName,
              kind: 'program',
              active: true,
              vars: [
                { name: 'x', value: x0, highlight: true },
                { name: 'i', value: 100, highlight: true },
                { name: 'αποτ', value: sum, highlight: true },
              ],
            },
          ],
        }),
      ];
    },
  },
];

export const SUB_FUNCTIONS_UNIT: UnitContent = {
  id: 'sub-functions',
  shortTitle: 'Συναρτήσεις',
  title: 'Υποπρογράμματα: Συναρτήσεις (ΣΥΝΑΡΤΗΣΗ)',
  subtitle:
    'Ορισμός συνάρτησης με τύπο επιστροφής, υποχρεωτική εκχώρηση στο όνομά της, κλήση μέσα σε εκφράσεις και μεταβίβαση παραμέτρων με τιμή.',
  syntaxTitle: '1. Γενική Μορφή Συνάρτησης & Κλήσης στη ΓΛΩΣΣΑ',
  syntaxCode: `ΠΡΟΓΡΑΜΜΑ Κύριο
ΜΕΤΑΒΛΗΤΕΣ
  ΑΚΕΡΑΙΕΣ: α, αποτ
ΑΡΧΗ
  ΔΙΑΒΑΣΕ α
  αποτ ← ΌνομαΣυν(α)   ! Κλήση μέσα σε έκφραση
  ΓΡΑΨΕ αποτ
ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ

ΣΥΝΑΡΤΗΣΗ ΌνομαΣυν(παρ1): ΑΚΕΡΑΙΑ
ΜΕΤΑΒΛΗΤΕΣ
  ΑΚΕΡΑΙΕΣ: παρ1, τοπική
ΑΡΧΗ
  τοπική ← παρ1 * 2
  ΌνομαΣυν ← τοπική    ! Υποχρεωτική επιστροφή
ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ`,
  syntaxDescription:
    'Η ΣΥΝΑΡΤΗΣΗ επιστρέφει υποχρεωτικά μία μοναδική απλή τιμή (ΑΚΕΡΑΙΑ, ΠΡΑΓΜΑΤΙΚΗ, ΧΑΡΑΚΤΗΡΑΣ ή ΛΟΓΙΚΗ — ποτέ πίνακα). Καλείται πάντα ως μέρος μιας έκφρασης (εκχώρηση, ΓΡΑΨΕ, συνθήκη ΑΝ) και ποτέ αυτόνομα με ΚΑΛΕΣΕ. Όλες οι παράμετροί της μεταβιβάζονται με τιμή (μόνο είσοδος), δεν επιτρέπεται η αναδρομή (να καλεί τον εαυτό της) και αποφεύγονται οι εντολές ΔΙΑΒΑΣΕ/ΓΡΑΨΕ στο εσωτερικό της.',
  secondaryTheory: {
    title: '2. Χαρακτηριστικά & Κανόνες Συναρτήσεων στη ΓΛΩΣΣΑ',
    headers: ['Στοιχείο', 'Κανόνας / Σύνταξη', 'Σημείωση Εξετάσεων'],
    rows: [
      {
        cells: ['Τύπος Επιστροφής', ': ΑΚΕΡΑΙΑ / ΠΡΑΓΜΑΤΙΚΗ / ΧΑΡΑΚΤΗΡΑΣ / ΛΟΓΙΚΗ', 'Πάντα στον ενικό (όχι ΑΚΕΡΑΙΕΣ) μετά τη λίστα παραμέτρων· δεν επιστρέφει πίνακα'],
        monoColumns: [1],
      },
      {
        cells: ['Τιμή Επιστροφής', 'ΌνομαΣυνάρτησης ← έκφραση', 'Εκχώρηση στο όνομα της συνάρτησης (όχι στο δεξί μέλος: απαγορεύεται η αναδρομή)'],
        monoColumns: [1],
      },
      {
        cells: ['Τρόπος Κλήσης', 'χ ← Φ(α), ΓΡΑΨΕ Φ(α), ΑΝ Φ(α) > 0 ΤΟΤΕ', 'Μέσα σε έκφραση — ΠΟΤΕ με ΚΑΛΕΣΕ'],
        monoColumns: [1],
      },
      {
        cells: ['Μεταβίβαση Παραμέτρων', 'Με τιμή (μόνο είσοδος), αντιστοίχιση κατά θέση', 'Αλλαγές στις τυπικές παραμέτρους ΔΕΝ επηρεάζουν το κύριο πρόγραμμα'],
        monoColumns: [1],
      },
      {
        cells: ['Περιορισμένη Εμβέλεια', 'Κάθε μεταβλητή/δείκτης i δηλώνεται τοπικά', 'Γεννιούνται στην κλήση και καταστρέφονται στο ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ'],
        monoColumns: [1],
      },
      {
        cells: ['Είσοδος/Έξοδος & Κλήσεις', 'Όχι ΔΙΑΒΑΣΕ/ΓΡΑΨΕ — μπορεί να καλεί άλλη ΣΥΝΑΡΤΗΣΗ', 'Επικοινωνεί καθαρά μέσω παραμέτρων εισόδου και της τιμής επιστροφής'],
        monoColumns: [1],
      },
    ],
  },
  examples: FN_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Κλήση Συνάρτησης με ΚΑΛΕΣΕ',
      description:
        'Η εντολή ΚΑΛΕΣΕ χρησιμοποιείται αποκλειστικά για ΔΙΑΔΙΚΑΣΙΕΣ. Η συνάρτηση επιστρέφει τιμή και πρέπει να χρησιμοποιηθεί μέσα σε έκφραση (εκχώρηση, ΓΡΑΨΕ ή συνθήκη).',
      badCode: `ΚΑΛΕΣΕ Τετράγωνο(α)`,
      goodCode: `αποτ ← Τετράγωνο(α)   ! ή ΓΡΑΨΕ Τετράγωνο(α)`,
    },
    {
      title: 'Παγίδα 2: Παράλειψη εκχώρησης στο όνομα της Συνάρτησης',
      description:
        'Μέσα στο σώμα της ΣΥΝΑΡΤΗΣΗΣ πρέπει οπωσδήποτε να εκχωρηθεί η τελική τιμή στο ίδιο το όνομα της συνάρτησης (όχι στη λέξη ΕΠΕΣΤΡΕΨΕ που δεν υπάρχει στη ΓΛΩΣΣΑ!).',
      badCode: `ΣΥΝΑΡΤΗΣΗ Διπλό(x): ΑΚΕΡΑΙΑ\n  ΕΠΕΣΤΡΕΨΕ 2 * x\nΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ`,
      goodCode: `ΣΥΝΑΡΤΗΣΗ Διπλό(x): ΑΚΕΡΑΙΑ\n  Διπλό ← 2 * x\nΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ`,
    },
    {
      title: 'Παγίδα 3: Λάθος τύπος επιστροφής στον πληθυντικό ή απώλεια τύπου',
      description:
        'Στην επικεφαλίδα της ΣΥΝΑΡΤΗΣΗΣ ο τύπος γράφεται στον ενικό θηλυκό/αρσενικό (ΑΚΕΡΑΙΑ, ΠΡΑΓΜΑΤΙΚΗ, ΧΑΡΑΚΤΗΡΑΣ, ΛΟΓΙΚΗ) και όχι ΑΚΕΡΑΙΕΣ.',
      badCode: `ΣΥΝΑΡΤΗΣΗ Άθροισμα(α, β): ΑΚΕΡΑΙΕΣ`,
      goodCode: `ΣΥΝΑΡΤΗΣΗ Άθροισμα(α, β): ΑΚΕΡΑΙΑ`,
    },
    {
      title: 'Παγίδα 4: Προσδοκία αλλαγής παραμέτρου από Συνάρτηση',
      description:
        'Όλες οι παράμετροι μιας ΣΥΝΑΡΤΗΣΗΣ δέχονται τιμές εισόδου (με τιμή). Αν θέλουμε ένα υποπρόγραμμα να τροποποιεί μεταβλητές του κυρίου προγράμματος ή να επιστρέφει 2+ τιμές, χρησιμοποιούμε ΔΙΑΔΙΚΑΣΙΑ.',
      badCode: `ΣΥΝΑΡΤΗΣΗ Ανταλλαγή(χ, ψ): ΑΚΕΡΑΙΑ\nΜΕΤΑΒΛΗΤΕΣ\n  ΑΚΕΡΑΙΕΣ: χ, ψ, τ\nΑΡΧΗ\n  τ ← χ\n  χ ← ψ\n  ψ ← τ\n  Ανταλλαγή ← χ   ! Οι αλλαγές σε χ, ψ χάνονται!\nΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ`,
      goodCode: `ΔΙΑΔΙΚΑΣΙΑ Ανταλλαγή(χ, ψ)\nΜΕΤΑΒΛΗΤΕΣ\n  ΑΚΕΡΑΙΕΣ: χ, ψ, τ\nΑΡΧΗ\n  τ ← χ\n  χ ← ψ\n  ψ ← τ\nΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ`,
    },
    {
      title: 'Παγίδα 5: Απαγορευμένη Αναδρομή (ΌνομαΣυν ← ΌνομαΣυν * i)',
      description:
        'Αν χρησιμοποιήσετε το όνομα της συνάρτησης στο δεξί μέλος εκχώρησης (π.χ. Παραγοντικό ← Παραγοντικό * i), η ΓΛΩΣΣΑ το εκλαμβάνει ως αναδρομική κλήση — η οποία απαγορεύεται! Χρησιμοποιείτε πάντα τοπική μεταβλητή και εκχωρείτε στο όνομα μία φορά στο τέλος.',
      badCode: `Παραγοντικό ← 1\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν\n  Παραγοντικό ← Παραγοντικό * i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `π ← 1\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν\n  π ← π * i\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΠαραγοντικό ← π`,
    },
    {
      title: 'Παγίδα 6: ΔΙΑΒΑΣΕ/ΓΡΑΨΕ, Επιστροφή Πίνακα ή Αδήλωτος Μετρητής i',
      description:
        'Μέσα σε ΣΥΝΑΡΤΗΣΗ δεν διαβάζουμε/εκτυπώνουμε (ΔΙΑΒΑΣΕ/ΓΡΑΨΕ) και δεν επιστρέφουμε ολόκληρο πίνακα (μόνο απλό τύπο). Επίσης, κάθε τοπική μεταβλητή όπως ο δείκτης i πρέπει να δηλώνεται στο ΜΕΤΑΒΛΗΤΕΣ της ίδιας της συνάρτησης.',
      badCode: `ΣΥΝΑΡΤΗΣΗ Αθρ(ν): ΑΚΕΡΑΙΑ\nΜΕΤΑΒΛΗΤΕΣ\n  ΑΚΕΡΑΙΕΣ: ν\nΑΡΧΗ\n  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν  ! i αδήλωτο!\n    ΔΙΑΒΑΣΕ χ          ! ΔΙΑΒΑΣΕ & αδήλωτο χ!\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ`,
      goodCode: `ΣΥΝΑΡΤΗΣΗ Αθρ(Α, ν): ΑΚΕΡΑΙΑ\nΜΕΤΑΒΛΗΤΕΣ\n  ΑΚΕΡΑΙΕΣ: Α[10], ν, i, σ\nΑΡΧΗ\n  σ ← 0\n  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ ν\n    σ ← σ + Α[i]\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\n  Αθρ ← σ\nΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ`,
    },
  ],
};
