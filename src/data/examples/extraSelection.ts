import type { CodeExample, SimStep } from '../../types/aepp';

export const EXTRA_SEQUENCE_EXAMPLES: CodeExample[] = [
  {
    id: 'weighted-grade',
    title: 'Σταθμισμένος Βαθμός',
    summary: 'Υπολογισμός τελικού βαθμού (70% γραπτά, 30% προφορικά) και απόστασης από το 20.',
    inputsSpec: [
      { name: 'γρ', min: 0, max: 20, step: 0.5 },
      { name: 'πρ', min: 0, max: 20, step: 0.5 },
    ],
    presets: [
      { label: 'γρ = 18, πρ = 19', values: { γρ: 18, πρ: 19 } },
      { label: 'γρ = 14, πρ = 16', values: { γρ: 14, πρ: 16 } },
      { label: 'γρ = 10, πρ = 12', values: { γρ: 10, πρ: 12 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Σταθμισμένος_Βαθμός',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: γρ, πρ, τ, υπ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ γρ, πρ',
      '  τ ← γρ * 0.7 + πρ * 0.3',
      '  υπ ← 20 - τ',
      '  ΓΡΑΨΕ τ, υπ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'sequence',
      input: 'ΔΙΑΒΑΣΕ γρ, πρ',
      proc1: 'τ ← γρ*0.7 + πρ*0.3',
      proc1Shape: 'rect',
      proc2: 'υπ ← 20 - τ',
      proc2Shape: 'rect',
      out: 'ΓΡΑΨΕ τ, υπ',
    },
    buildSteps: ({ γρ = 18, πρ = 19 }) => {
      const t = Number((γρ * 0.7 + πρ * 0.3).toFixed(2));
      const yp = Number((20 - t).toFixed(2));
      return [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[200, 27]],
          vars: { γρ: '—', πρ: '—', τ: '—', υπ: '—' },
          outputs: [],
          explanation: 'Το πρόγραμμα ξεκινά από την εντολή ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: γρ=${γρ}, πρ=${πρ}`,
          path: [[200, 27], [200, 92]],
          vars: { γρ, πρ, τ: '—', υπ: '—' },
          outputs: [],
          explanation: `Διαβάζονται οι βαθμοί γρ = ${γρ} και πρ = ${πρ}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-proc1',
          condLabel: `τ ← ${t}`,
          path: [[200, 92], [200, 160]],
          vars: { γρ, πρ, τ: t, υπ: '—' },
          outputs: [],
          explanation: `Υπολογίζεται ο σταθμισμένος βαθμός: ${γρ} × 0.7 + ${πρ} × 0.3 = ${t}.`,
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-proc2',
          condLabel: `υπ ← ${yp}`,
          path: [[200, 160], [200, 228]],
          vars: { γρ, πρ, τ: t, υπ: yp },
          outputs: [],
          explanation: `Υπολογίζεται πόσες μονάδες απέχει από το άριστα: 20 - ${t} = ${yp}.`,
        },
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${t}, ${yp}`,
          path: [[200, 228], [200, 296]],
          vars: { γρ, πρ, τ: t, υπ: yp },
          outputs: [`${t} ${yp}`],
          explanation: `Εκτυπώνονται στην οθόνη ο τελικός βαθμός ${t} και η διαφορά ${yp}.`,
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[200, 296], [200, 358]],
          vars: { γρ, πρ, τ: t, υπ: yp },
          outputs: [`${t} ${yp}`],
          explanation: 'Ο αλγόριθμος ακολουθίας ολοκληρώνεται κανονικά.',
        },
      ];
    },
  },
  {
    id: 'discount-vat',
    title: 'Έκπτωση & ΦΠΑ 24%',
    summary: 'Εφαρμογή ποσοστιαίας έκπτωσης και στη συνέχεια προσθήκη ΦΠΑ 24% σε 3 διαδοχικά βήματα.',
    inputsSpec: [
      { name: 'τιμή', min: 10, max: 1000, step: 10 },
      { name: 'έκπτ', min: 0, max: 50, step: 5 },
    ],
    presets: [
      { label: 'τιμή = 100, έκπτ = 20', values: { τιμή: 100, έκπτ: 20 } },
      { label: 'τιμή = 200, έκπτ = 10', values: { τιμή: 200, έκπτ: 10 } },
      { label: 'τιμή = 50, έκπτ = 0', values: { τιμή: 50, έκπτ: 0 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έκπτωση_και_ΦΠΑ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: τιμή, έκπτ, καθ, φπα, τελ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ τιμή, έκπτ',
      '  καθ ← τιμή * (1 - έκπτ / 100)',
      '  φπα ← καθ * 0.24',
      '  τελ ← καθ + φπα',
      '  ΓΡΑΨΕ τελ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'sequence',
      input: 'ΔΙΑΒΑΣΕ τιμή, έκπτ',
      proc1: 'καθ ← τιμή*(1-έκπτ/100)',
      proc1Shape: 'rect',
      proc2: 'φπα ← καθ * 0.24',
      proc2Shape: 'rect',
      proc3: 'τελ ← καθ + φπα',
      proc3Shape: 'rect',
      out: 'ΓΡΑΨΕ τελ',
    },
    buildSteps: ({ τιμή = 100, έκπτ = 20 }) => {
      const kath = Number((τιμή * (1 - έκπτ / 100)).toFixed(2));
      const fpa = Number((kath * 0.24).toFixed(2));
      const tel = Number((kath + fpa).toFixed(2));
      return [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[200, 27]],
          vars: { τιμή: '—', έκπτ: '—', καθ: '—', φπα: '—', τελ: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `τιμή=${τιμή}, έκπτ=${έκπτ}%`,
          path: [[200, 27], [200, 92]],
          vars: { τιμή, έκπτ, καθ: '—', φπα: '—', τελ: '—' },
          outputs: [],
          explanation: `Διαβάζονται αρχική τιμή ${τιμή}€ και έκπτωση ${έκπτ}%.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-proc1',
          condLabel: `καθ ← ${kath}`,
          path: [[200, 92], [200, 160]],
          vars: { τιμή, έκπτ, καθ: kath, φπα: '—', τελ: '—' },
          outputs: [],
          explanation: `Αφαιρείται η έκπτωση ${έκπτ}%: καθαρή αξία = ${kath}€.`,
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-proc2',
          condLabel: `φπα ← ${fpa}`,
          path: [[200, 160], [200, 228]],
          vars: { τιμή, έκπτ, καθ: kath, φπα: fpa, τελ: '—' },
          outputs: [],
          explanation: `Ο ΦΠΑ 24% υπολογίζεται πάνω στην τιμή μετά την έκπτωση: ${kath} × 0.24 = ${fpa}€.`,
        },
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-proc3',
          condLabel: `τελ ← ${tel}`,
          path: [[200, 228], [200, 296]],
          vars: { τιμή, έκπτ, καθ: kath, φπα: fpa, τελ: tel },
          outputs: [],
          explanation: `Προστίθεται ο ΦΠΑ στην καθαρή αξία: ${kath} + ${fpa} = ${tel}€.`,
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${tel}`,
          path: [[200, 296], [200, 364]],
          vars: { τιμή, έκπτ, καθ: kath, φπα: fpa, τελ: tel },
          outputs: [`${tel}`],
          explanation: `Εκτυπώνεται το τελικό πληρωτέο ποσό: ${tel}€.`,
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[200, 364], [200, 426]],
          vars: { τιμή, έκπτ, καθ: kath, φπα: fpa, τελ: tel },
          outputs: [`${tel}`],
          explanation: 'Ολοκλήρωση προγράμματος.',
        },
      ];
    },
  },
  {
    id: 'three-digit-split',
    title: 'Ψηφία 3ψήφιου (DIV/MOD)',
    summary: 'Απομόνωση εκατοντάδων, δεκάδων και μονάδων ενός τριψήφιου ακεραίου με DIV και MOD.',
    inputsSpec: [{ name: 'ν', min: 100, max: 999, step: 1 }],
    presets: [
      { label: 'ν = 472', values: { ν: 472 } },
      { label: 'ν = 905', values: { ν: 905 } },
      { label: 'ν = 120', values: { ν: 120 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ψηφία_Τριψήφιου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν, εκ, δεκ, μον',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  εκ ← ν DIV 100',
      '  δεκ ← (ν MOD 100) DIV 10',
      '  μον ← ν MOD 10',
      '  ΓΡΑΨΕ εκ, δεκ, μον',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'sequence',
      input: 'ΔΙΑΒΑΣΕ ν',
      proc1: 'εκ ← ν DIV 100',
      proc1Shape: 'rect',
      proc2: 'δεκ ← (ν MOD 100) DIV 10',
      proc2Shape: 'rect',
      proc3: 'μον ← ν MOD 10',
      proc3Shape: 'rect',
      out: 'ΓΡΑΨΕ εκ, δεκ, μον',
    },
    buildSteps: ({ ν = 472 }) => {
      const n = Math.trunc(ν);
      const ek = Math.trunc(n / 100);
      const dek = Math.trunc((n % 100) / 10);
      const mon = n % 10;
      return [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[200, 27]],
          vars: { ν: '—', εκ: '—', δεκ: '—', μον: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: ν = ${n}`,
          path: [[200, 27], [200, 92]],
          vars: { ν: n, εκ: '—', δεκ: '—', μον: '—' },
          outputs: [],
          explanation: `Διαβάζεται ο τριψήφιος ακέραιος ν = ${n}.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-proc1',
          condLabel: `εκ ← ${ek}`,
          path: [[200, 92], [200, 160]],
          vars: { ν: n, εκ: ek, δεκ: '—', μον: '—' },
          outputs: [],
          explanation: `Με ακέραια διαίρεση διά 100 (${n} DIV 100) παίρνουμε τις εκατοντάδες: ${ek}.`,
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-proc2',
          condLabel: `δεκ ← ${dek}`,
          path: [[200, 160], [200, 228]],
          vars: { ν: n, εκ: ek, δεκ: dek, μον: '—' },
          outputs: [],
          explanation: `Το ${n} MOD 100 δίνει τα 2 τελευταία ψηφία (${n % 100}), και διά 10 δίνει τις δεκάδες: ${dek}.`,
        },
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-proc3',
          condLabel: `μον ← ${mon}`,
          path: [[200, 228], [200, 296]],
          vars: { ν: n, εκ: ek, δεκ: dek, μον: mon },
          outputs: [],
          explanation: `Το υπόλοιπο διά 10 (${n} MOD 10) απομονώνει τις μονάδες: ${mon}.`,
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${ek}, ${dek}, ${mon}`,
          path: [[200, 296], [200, 364]],
          vars: { ν: n, εκ: ek, δεκ: dek, μον: mon },
          outputs: [`${ek} ${dek} ${mon}`],
          explanation: `Εκτυπώνονται χωριστά τα 3 ψηφία: ${ek}, ${dek}, ${mon}.`,
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[200, 364], [200, 426]],
          vars: { ν: n, εκ: ek, δεκ: dek, μον: mon },
          outputs: [`${ek} ${dek} ${mon}`],
          explanation: 'Τέλος αλγορίθμου διάσπασης ψηφίων.',
        },
      ];
    },
  },
  {
    id: 'celsius-fahrenheit',
    title: 'Κελσίου σε Φαρενάιτ και Κέλβιν',
    summary: 'Μετατροπή θερμοκρασίας από βαθμούς Κελσίου (°C) σε Φαρενάιτ (°F) και Κέλβιν (K).',
    inputsSpec: [{ name: 'c', min: -30, max: 100, step: 5 }],
    presets: [
      { label: 'c = 0', values: { c: 0 } },
      { label: 'c = 25', values: { c: 25 } },
      { label: 'c = 100', values: { c: 100 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μετατροπή_Θερμοκρασίας',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: c, f, k',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ c',
      '  f ← c * 9 / 5 + 32',
      '  k ← c + 273.15',
      '  ΓΡΑΨΕ f, k',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'sequence',
      input: 'ΔΙΑΒΑΣΕ c',
      proc1: 'f ← c * 9 / 5 + 32',
      proc1Shape: 'rect',
      proc2: 'k ← c + 273.15',
      proc2Shape: 'rect',
      out: 'ΓΡΑΨΕ f, k',
    },
    buildSteps: ({ c = 25 }) => {
      const f = Number(((c * 9) / 5 + 32).toFixed(2));
      const k = Number((c + 273.15).toFixed(2));
      return [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[200, 27]],
          vars: { c: '—', f: '—', k: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: c = ${c}°C`,
          path: [[200, 27], [200, 92]],
          vars: { c, f: '—', k: '—' },
          outputs: [],
          explanation: `Διαβάζεται η θερμοκρασία c = ${c}°C.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-proc1',
          condLabel: `f ← ${f}°F`,
          path: [[200, 92], [200, 160]],
          vars: { c, f, k: '—' },
          outputs: [],
          explanation: `Με πραγματική διαίρεση 9 / 5 = 1.8: ${c} × 1.8 + 32 = ${f}°F.`,
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-proc2',
          condLabel: `k ← ${k} K`,
          path: [[200, 160], [200, 228]],
          vars: { c, f, k },
          outputs: [],
          explanation: `Μετατροπή σε Κέλβιν: ${c} + 273.15 = ${k} K.`,
        },
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${f}, ${k}`,
          path: [[200, 228], [200, 296]],
          vars: { c, f, k },
          outputs: [`${f} ${k}`],
          explanation: `Εκτυπώνονται ${f}°F και ${k} K.`,
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[200, 296], [200, 358]],
          vars: { c, f, k },
          outputs: [`${f} ${k}`],
          explanation: 'Ολοκλήρωση προγράμματος.',
        },
      ];
    },
  },
  {
    id: 'salary-tax',
    title: 'Καθαρός Μισθός',
    summary: 'Υπολογισμός μικτών αποδοχών, ασφαλιστικής κράτησης 15% και καθαρού πληρωτέου ποσού.',
    inputsSpec: [
      { name: 'ώρες', min: 10, max: 160, step: 5 },
      { name: 'ωρομ', min: 5, max: 30, step: 1 },
    ],
    presets: [
      { label: 'ώρες = 40, ωρομ = 10', values: { ώρες: 40, ωρομ: 10 } },
      { label: 'ώρες = 80, ωρομ = 12', values: { ώρες: 80, ωρομ: 12 } },
      { label: 'ώρες = 30, ωρομ = 8', values: { ώρες: 30, ωρομ: 8 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Καθαρός_Μισθός',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: ώρες, ωρομ, μικτά, κράτ, καθ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ώρες, ωρομ',
      '  μικτά ← ώρες * ωρομ',
      '  κράτ ← μικτά * 0.15',
      '  καθ ← μικτά - κράτ',
      '  ΓΡΑΨΕ καθ, κράτ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'sequence',
      input: 'ΔΙΑΒΑΣΕ ώρες, ωρομ',
      proc1: 'μικτά ← ώρες * ωρομ',
      proc1Shape: 'rect',
      proc2: 'κράτ ← μικτά * 0.15',
      proc2Shape: 'rect',
      proc3: 'καθ ← μικτά - κράτ',
      proc3Shape: 'rect',
      out: 'ΓΡΑΨΕ καθ, κράτ',
    },
    buildSteps: ({ ώρες = 40, ωρομ = 10 }) => {
      const mikta = Number((ώρες * ωρομ).toFixed(2));
      const krat = Number((mikta * 0.15).toFixed(2));
      const kath = Number((mikta - krat).toFixed(2));
      return [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[200, 27]],
          vars: { ώρες: '—', ωρομ: '—', μικτά: '—', κράτ: '—', καθ: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `ώρες=${ώρες}, ωρομ=${ωρομ}`,
          path: [[200, 27], [200, 92]],
          vars: { ώρες, ωρομ, μικτά: '—', κράτ: '—', καθ: '—' },
          outputs: [],
          explanation: `Διαβάζονται ${ώρες} ώρες εργασίας με ωρομίσθιο ${ωρομ}€.`,
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-proc1',
          condLabel: `μικτά ← ${mikta}`,
          path: [[200, 92], [200, 160]],
          vars: { ώρες, ωρομ, μικτά: mikta, κράτ: '—', καθ: '—' },
          outputs: [],
          explanation: `Μικτές αποδοχές: ${ώρες} × ${ωρομ} = ${mikta}€.`,
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-proc2',
          condLabel: `κράτ ← ${krat}`,
          path: [[200, 160], [200, 228]],
          vars: { ώρες, ωρομ, μικτά: mikta, κράτ: krat, καθ: '—' },
          outputs: [],
          explanation: `Υπολογισμός κράτησης 15%: ${mikta} × 0.15 = ${krat}€.`,
        },
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-proc3',
          condLabel: `καθ ← ${kath}`,
          path: [[200, 228], [200, 296]],
          vars: { ώρες, ωρομ, μικτά: mikta, κράτ: krat, καθ: kath },
          outputs: [],
          explanation: `Καθαρές αποδοχές: ${mikta} - ${krat} = ${kath}€.`,
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${kath}, ${krat}`,
          path: [[200, 296], [200, 364]],
          vars: { ώρες, ωρομ, μικτά: mikta, κράτ: krat, καθ: kath },
          outputs: [`${kath} ${krat}`],
          explanation: `Εκτυπώνονται ο καθαρός μισθός (${kath}€) και η κράτηση (${krat}€).`,
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[200, 364], [200, 426]],
          vars: { ώρες, ωρομ, μικτά: mikta, κράτ: krat, καθ: kath },
          outputs: [`${kath} ${krat}`],
          explanation: 'Ολοκλήρωση προγράμματος.',
        },
      ];
    },
  },
  {
    id: 'round-nearest',
    title: 'Στρογγυλοποίηση (Α_Μ)',
    summary: 'Κλασική τεχνική στρογγυλοποίησης θετικού πραγματικού αριθμού στον πλησιέστερο ακέραιο με Y ← Α_Μ(X + 0.5).',
    inputsSpec: [{ name: 'X', min: 0, max: 20, step: 0.1 }],
    presets: [
      { label: 'X = 3.2 (→ 3)', values: { X: 3.2 } },
      { label: 'X = 3.8 (→ 4)', values: { X: 3.8 } },
      { label: 'X = 4.5 (→ 5)', values: { X: 4.5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Στρογγυλοποίηση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: X, σ',
      '  ΑΚΕΡΑΙΕΣ: Y',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ X',
      '  σ ← X + 0.5',
      '  Y ← Α_Μ(σ)',
      '  ΓΡΑΨΕ Y',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'sequence',
      input: 'ΔΙΑΒΑΣΕ X',
      proc1: 'σ ← X + 0.5',
      proc2: 'Y ← Α_Μ(σ)',
      out: 'ΓΡΑΨΕ Y',
    },
    buildSteps: ({ X = 3.8 }) => {
      const shifted = Number((X + 0.5).toFixed(2));
      const rounded = Math.trunc(shifted);
      return [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[200, 27]],
          vars: { X: '—', σ: '—', Y: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ: η ΓΛΩΣΣΑ δεν διαθέτει έτοιμη συνάρτηση στρογγυλοποίησης, αλλά χρησιμοποιούμε Α_Μ(X + 0.5).',
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: X = ${X}`,
          path: [[200, 27], [200, 92]],
          vars: { X, σ: '—', Y: '—' },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ X: Εισάγεται ο πραγματικός αριθμός X = ${X}.`,
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-proc1',
          condLabel: `σ ← ${shifted}`,
          path: [[200, 92], [200, 160]],
          vars: { X, σ: shifted, Y: '—' },
          outputs: [],
          explanation: `Προσθέτουμε 0.5: σ ← ${X} + 0.5 = ${shifted}. Αν το δεκαδικό μέρος ήταν >= 0.5, το ακέραιο μέρος αυξάνεται κατά 1.`,
        },
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-proc2',
          condLabel: `Y ← ${rounded}`,
          path: [[200, 160], [200, 228]],
          vars: { X, σ: shifted, Y: rounded },
          outputs: [],
          explanation: `Η Α_Μ(${shifted}) επιστρέφει τον μεγαλύτερο ακέραιο <= ${shifted} (για θετικούς αριθμούς, το ακέραιο μέρος) και δίνει τον στρογγυλοποιημένο ακέραιο Y = ${rounded}.`,
        },
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${rounded}`,
          path: [[200, 228], [200, 296]],
          vars: { X, σ: shifted, Y: rounded },
          outputs: [`${rounded}`],
          explanation: `ΓΡΑΨΕ Y: Εμφανίζεται ο στρογγυλοποιημένος αριθμός ${rounded}.`,
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[200, 296], [200, 358]],
          vars: { X, σ: shifted, Y: rounded },
          outputs: [`${rounded}`],
          explanation: 'Ολοκλήρωση προγράμματος.',
        },
      ];
    },
  },
];

export const EXTRA_SIMPLE_IF_EXAMPLES: CodeExample[] = [
  {
    id: 'even-bonus',
    title: 'Μπόνους Άρτιου (MOD)',
    summary: 'Αν ο ακέραιος ν είναι άρτιος (ν MOD 2 = 0), αυξάνεται κατά 10 μονάδες.',
    inputsSpec: [{ name: 'ν', min: 1, max: 50, step: 1 }],
    presets: [
      { label: 'ν = 8', values: { ν: 8 } },
      { label: 'ν = 7', values: { ν: 7 } },
      { label: 'ν = 12', values: { ν: 12 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μπόνους_Άρτιου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ν',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ν',
      '  ΑΝ ν MOD 2 = 0 ΤΟΤΕ',
      '    ν ← ν + 10',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ ν',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'simple-if',
      input: 'ΔΙΑΒΑΣΕ ν',
      cond1: 'ν MOD 2 = 0',
      trueBox: 'ν ← ν + 10',
      trueShape: 'rect',
      out: 'ΓΡΑΨΕ ν',
    },
    buildSteps: ({ ν = 8 }) => {
      const n = Math.trunc(ν);
      const isEven = n % 2 === 0;
      const finalN = isEven ? n + 10 : n;
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[215, 27]],
          vars: { ν: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: ν = ${n}`,
          path: [[215, 27], [215, 96]],
          vars: { ν: n },
          outputs: [],
          explanation: `Διαβάζεται ο ακέραιος ν = ${n}.`,
        },
        {
          lineIndex: 5,
          stateKind: isEven ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: `${n} MOD 2 = 0 → ${isEven ? 'Αληθής' : 'Ψευδής'}`,
          path: [[215, 96], [215, 190]],
          vars: { ν: n },
          outputs: [],
          explanation: isEven
            ? `Το υπόλοιπο ${n} MOD 2 είναι 0, άρα η συνθήκη είναι Αληθής.`
            : `Το υπόλοιπο ${n} MOD 2 είναι ${Math.abs(n % 2)}, άρα η συνθήκη είναι Ψευδής.`,
        },
      ];
      if (isEven) {
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-true',
          condLabel: `ν ← ${finalN}`,
          path: [[215, 190], [345, 190], [345, 260]],
          vars: { ν: finalN },
          outputs: [],
          explanation: `Προστίθεται το μπόνους: ν ← ${n} + 10 = ${finalN}.`,
        });
      }
      steps.push(
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${finalN}`,
          path: isEven
            ? [[345, 260], [345, 322], [215, 322], [215, 364]]
            : [[215, 190], [85, 190], [85, 322], [215, 322], [215, 364]],
          vars: { ν: finalN },
          outputs: [`${finalN}`],
          explanation: `Εκτυπώνεται η τελική τιμή ν = ${finalN}.`,
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[215, 364], [215, 420]],
          vars: { ν: finalN },
          outputs: [`${finalN}`],
          explanation: 'Ολοκλήρωση προγράμματος.',
        }
      );
      return steps;
    },
  },
  {
    id: 'clamp-max',
    title: 'Όριο Ταχύτητας (120)',
    summary: 'Περιορισμός τιμής (clamp): αν η ταχύτητα υπερβεί το 120, κόβεται στο ανώτατο όριο 120.',
    inputsSpec: [{ name: 'τ', min: 40, max: 200, step: 10 }],
    presets: [
      { label: 'τ = 150', values: { τ: 150 } },
      { label: 'τ = 120', values: { τ: 120 } },
      { label: 'τ = 90', values: { τ: 90 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Όριο_Ταχύτητας',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: τ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ τ',
      '  ΑΝ τ > 120 ΤΟΤΕ',
      '    τ ← 120',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ τ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'simple-if',
      input: 'ΔΙΑΒΑΣΕ τ',
      cond1: 'τ > 120',
      trueBox: 'τ ← 120',
      trueShape: 'rect',
      out: 'ΓΡΑΨΕ τ',
    },
    buildSteps: ({ τ = 150 }) => {
      const over = τ > 120;
      const finalT = over ? 120 : τ;
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[215, 27]],
          vars: { τ: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: τ = ${τ}`,
          path: [[215, 27], [215, 96]],
          vars: { τ },
          outputs: [],
          explanation: `Διαβάζεται η ταχύτητα τ = ${τ}.`,
        },
        {
          lineIndex: 5,
          stateKind: over ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: `${τ} > 120 → ${over ? 'Αληθής' : 'Ψευδής'}`,
          path: [[215, 96], [215, 190]],
          vars: { τ },
          outputs: [],
          explanation: over
            ? `Η τιμή ${τ} ξεπερνά το 120 (Αληθής), οπότε θα περιοριστεί.`
            : `Η τιμή ${τ} δεν ξεπερνά το 120 (Ψευδής, προσοχή στο τ = 120 με αυστηρή ανισότητα >).`,
        },
      ];
      if (over) {
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-true',
          condLabel: 'τ ← 120',
          path: [[215, 190], [345, 190], [345, 260]],
          vars: { τ: 120 },
          outputs: [],
          explanation: 'Περιορίζουμε την τιμή στο μέγιστο επιτρεπτό όριο: τ ← 120.',
        });
      }
      steps.push(
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${finalT}`,
          path: over
            ? [[345, 260], [345, 322], [215, 322], [215, 364]]
            : [[215, 190], [85, 190], [85, 322], [215, 322], [215, 364]],
          vars: { τ: finalT },
          outputs: [`${finalT}`],
          explanation: `Εκτυπώνεται η τελική ταχύτητα ${finalT}.`,
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[215, 364], [215, 420]],
          vars: { τ: finalT },
          outputs: [`${finalT}`],
          explanation: 'Τέλος προγράμματος.',
        }
      );
      return steps;
    },
  },
  {
    id: 'pass-alert',
    title: 'Επιτυχία Βάσης (>= 10)',
    summary: 'Εμφανίζει μήνυμα επιτυχίας μόνο αν ο βαθμός είναι τουλάχιστον 10, και έπειτα τυπώνει τον βαθμό.',
    inputsSpec: [{ name: 'β', min: 0, max: 20, step: 0.5 }],
    presets: [
      { label: 'β = 15', values: { β: 15 } },
      { label: 'β = 10', values: { β: 10 } },
      { label: 'β = 8.5', values: { β: 8.5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Βάσης',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: β',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ β',
      '  ΑΝ β >= 10 ΤΟΤΕ',
      "    ΓΡΑΨΕ 'Επιτυχία!'",
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ β',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'simple-if',
      input: 'ΔΙΑΒΑΣΕ β',
      cond1: 'β >= 10',
      trueBox: "ΓΡΑΨΕ 'Επιτυχία!'",
      trueShape: 'parallelogram',
      out: 'ΓΡΑΨΕ β',
    },
    buildSteps: ({ β = 15 }) => {
      const ok = β >= 10;
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[215, 27]],
          vars: { β: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: β = ${β}`,
          path: [[215, 27], [215, 96]],
          vars: { β },
          outputs: [],
          explanation: `Διαβάζεται ο βαθμός β = ${β}.`,
        },
        {
          lineIndex: 5,
          stateKind: ok ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: `${β} >= 10 → ${ok ? 'Αληθής' : 'Ψευδής'}`,
          path: [[215, 96], [215, 190]],
          vars: { β },
          outputs: [],
          explanation: ok
            ? `Ο βαθμός ${β} καλύπτει τη βάση 10 (Αληθής).`
            : `Ο βαθμός ${β} είναι κάτω από 10 (Ψευδής), άρα παρακάμπτεται το μήνυμα.`,
        },
      ];
      if (ok) {
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-true',
          condLabel: "Έξοδος: 'Επιτυχία!'",
          path: [[215, 190], [345, 190], [345, 260]],
          vars: { β },
          outputs: ['Επιτυχία!'],
          explanation: "Εκτυπώνεται το μήνυμα 'Επιτυχία!'.",
        });
      }
      const outs = ok ? ['Επιτυχία!', `${β}`] : [`${β}`];
      steps.push(
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${β}`,
          path: ok
            ? [[345, 260], [345, 322], [215, 322], [215, 364]]
            : [[215, 190], [85, 190], [85, 322], [215, 322], [215, 364]],
          vars: { β },
          outputs: outs,
          explanation: `Μετά το ΤΕΛΟΣ_ΑΝ εκτυπώνεται πάντα ο βαθμός ${β}.`,
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[215, 364], [215, 420]],
          vars: { β },
          outputs: outs,
          explanation: 'Τέλος προγράμματος.',
        }
      );
      return steps;
    },
  },
  {
    id: 'shipping-charge',
    title: 'Μεταφορικά (< 50€)',
    summary: 'Χρέωση 5€ μεταφορικών μόνο όταν η παραγγελία είναι μικρότερη από 50€.',
    inputsSpec: [{ name: 'ποσό', min: 10, max: 150, step: 5 }],
    presets: [
      { label: 'ποσό = 35', values: { ποσό: 35 } },
      { label: 'ποσό = 50', values: { ποσό: 50 } },
      { label: 'ποσό = 80', values: { ποσό: 80 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μεταφορικά_Αγοράς',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: ποσό',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ποσό',
      '  ΑΝ ποσό < 50 ΤΟΤΕ',
      '    ποσό ← ποσό + 5',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ ποσό',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'simple-if',
      input: 'ΔΙΑΒΑΣΕ ποσό',
      cond1: 'ποσό < 50',
      trueBox: 'ποσό ← ποσό + 5',
      trueShape: 'rect',
      out: 'ΓΡΑΨΕ ποσό',
    },
    buildSteps: ({ ποσό = 35 }) => {
      const charge = ποσό < 50;
      const finalP = charge ? ποσό + 5 : ποσό;
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[215, 27]],
          vars: { ποσό: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: ποσό = ${ποσό}€`,
          path: [[215, 27], [215, 96]],
          vars: { ποσό },
          outputs: [],
          explanation: `Διαβάζεται το ποσό παραγγελίας ${ποσό}€.`,
        },
        {
          lineIndex: 5,
          stateKind: charge ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: `${ποσό} < 50 → ${charge ? 'Αληθής' : 'Ψευδής'}`,
          path: [[215, 96], [215, 190]],
          vars: { ποσό },
          outputs: [],
          explanation: charge
            ? `Το ποσό ${ποσό}€ είναι κάτω από 50€ (Αληθής) — προστίθενται 5€.`
            : `Το ποσό ${ποσό}€ είναι >= 50€ (Ψευδής) — τα μεταφορικά είναι δωρεάν.`,
        },
      ];
      if (charge) {
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-true',
          condLabel: `ποσό ← ${finalP}`,
          path: [[215, 190], [345, 190], [345, 260]],
          vars: { ποσό: finalP },
          outputs: [],
          explanation: `Χρεώνονται 5€ μεταφορικά: ποσό ← ${ποσό} + 5 = ${finalP}€.`,
        });
      }
      steps.push(
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${finalP}`,
          path: charge
            ? [[345, 260], [345, 322], [215, 322], [215, 364]]
            : [[215, 190], [85, 190], [85, 322], [215, 322], [215, 364]],
          vars: { ποσό: finalP },
          outputs: [`${finalP}`],
          explanation: `Εκτυπώνεται το τελικό ποσό ${finalP}€.`,
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[215, 364], [215, 420]],
          vars: { ποσό: finalP },
          outputs: [`${finalP}`],
          explanation: 'Τέλος προγράμματος.',
        }
      );
      return steps;
    },
  },
  {
    id: 'salary-raise',
    title: 'Επίδομα Μισθού (< 800€)',
    summary: 'Χορήγηση έκτακτου επιδόματος 100€ σε όσους έχουν μισθό αυστηρά κάτω από 800€.',
    inputsSpec: [{ name: 'μ', min: 400, max: 1500, step: 50 }],
    presets: [
      { label: 'μ = 650', values: { μ: 650 } },
      { label: 'μ = 800', values: { μ: 800 } },
      { label: 'μ = 1100', values: { μ: 1100 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Επίδομα_Μισθού',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: μ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ μ',
      '  ΑΝ μ < 800 ΤΟΤΕ',
      '    μ ← μ + 100',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ μ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'simple-if',
      input: 'ΔΙΑΒΑΣΕ μ',
      cond1: 'μ < 800',
      trueBox: 'μ ← μ + 100',
      trueShape: 'rect',
      out: 'ΓΡΑΨΕ μ',
    },
    buildSteps: ({ μ = 650 }) => {
      const ok = μ < 800;
      const finalM = ok ? μ + 100 : μ;
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[215, 27]],
          vars: { μ: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: μ = ${μ}€`,
          path: [[215, 27], [215, 96]],
          vars: { μ },
          outputs: [],
          explanation: `Διαβάζεται ο μισθός μ = ${μ}€.`,
        },
        {
          lineIndex: 5,
          stateKind: ok ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: `${μ} < 800 → ${ok ? 'Αληθής' : 'Ψευδής'}`,
          path: [[215, 96], [215, 190]],
          vars: { μ },
          outputs: [],
          explanation: ok
            ? `Ο μισθός ${μ}€ είναι κάτω από 800€ (Αληθής), οπότε δίνεται επίδομα.`
            : `Ο μισθός ${μ}€ είναι >= 800€ (Ψευδής), οπότε δεν μεταβάλλεται.`,
        },
      ];
      if (ok) {
        steps.push({
          lineIndex: 6,
          stateKind: 'true',
          activeNodeId: 'node-true',
          condLabel: `μ ← ${finalM}`,
          path: [[215, 190], [345, 190], [345, 260]],
          vars: { μ: finalM },
          outputs: [],
          explanation: `Αυξάνεται ο μισθός: μ ← ${μ} + 100 = ${finalM}€.`,
        });
      }
      steps.push(
        {
          lineIndex: 8,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${finalM}`,
          path: ok
            ? [[345, 260], [345, 322], [215, 322], [215, 364]]
            : [[215, 190], [85, 190], [85, 322], [215, 322], [215, 364]],
          vars: { μ: finalM },
          outputs: [`${finalM}`],
          explanation: `Εκτυπώνεται ο τελικός μισθός ${finalM}€.`,
        },
        {
          lineIndex: 9,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[215, 364], [215, 420]],
          vars: { μ: finalM },
          outputs: [`${finalM}`],
          explanation: 'Τέλος προγράμματος.',
        }
      );
      return steps;
    },
  },
  {
    id: 'tallest-person-max',
    title: 'Μέγιστο & Όνομα (Παράλληλα Δεδομένα)',
    summary:
      'Εύρεση του υψηλότερου από 3 μαθητές (Άννα, Νίκος, Ελένη) με ταυτόχρονη ενημέρωση ύψους και ονόματος (παράλληλη ενημέρωση μεταβλητών).',
    inputsSpec: [
      { name: 'υ1', min: 140, max: 210, step: 1 },
      { name: 'υ2', min: 140, max: 210, step: 1 },
      { name: 'υ3', min: 140, max: 210, step: 1 },
    ],
    presets: [
      { label: 'υ1=170, υ2=182, υ3=175 (Νίκος)', values: { υ1: 170, υ2: 182, υ3: 175 } },
      { label: 'υ1=165, υ2=172, υ3=188 (Ελένη)', values: { υ1: 165, υ2: 172, υ3: 188 } },
      { label: 'υ1=185, υ2=170, υ3=178 (Άννα)', values: { υ1: 185, υ2: 170, υ3: 178 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Υψηλότερος_Μαθητής',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: υ1, υ2, υ3, μεγ',
      '  ΧΑΡΑΚΤΗΡΕΣ: μεγ_ον',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ υ1, υ2, υ3',
      '  μεγ ← υ1',
      "  μεγ_ον ← 'Άννα'",
      '  ΑΝ υ2 > μεγ ΤΟΤΕ',
      '    μεγ ← υ2',
      "    μεγ_ον ← 'Νίκος'",
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΑΝ υ3 > μεγ ΤΟΤΕ',
      '    μεγ ← υ3',
      "    μεγ_ον ← 'Ελένη'",
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ μεγ_ον, μεγ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'double-simple-if',
      input: 'ΔΙΑΒΑΣΕ υ1, υ2, υ3',
      proc1: 'μεγ ← υ1',
      proc2: "μεγ_ον ← 'Άννα'",
      cond1: 'υ2 > μεγ',
      trueBox: "μεγ ← υ2\nμεγ_ον ← 'Νίκος'",
      cond2: 'υ3 > μεγ',
      falseBox: "μεγ ← υ3\nμεγ_ον ← 'Ελένη'",
      out: 'ΓΡΑΨΕ μεγ_ον, μεγ',
    },
    buildSteps: ({ υ1, υ2, υ3 }) => {
      let meg = υ1;
      let megOn = 'Άννα';
      const c1 = υ2 > meg;
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Έναρξη προγράμματος',
          path: [[196, 25]],
          vars: {},
          outputs: [],
          explanation:
            'Εύρεση μεγίστου από 3 άτομα με παράλληλη διατήρηση του ονόματος (αρχικοποίηση με το 1ο άτομο).',
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `ΔΙΑΒΑΣΕ υ1=${υ1}, υ2=${υ2}, υ3=${υ3}`,
          path: [
            [196, 25],
            [196, 80],
          ],
          vars: { υ1, υ2, υ3 },
          outputs: [],
          explanation: `Διαβάζονται τα ύψη των τριών μαθητών: υ1=${υ1}, υ2=${υ2}, υ3=${υ3}.`,
        },
        {
          lineIndex: 6,
          stateKind: 'neutral',
          activeNodeId: 'node-proc1',
          condLabel: `μεγ ← ${υ1}`,
          path: [
            [196, 80],
            [196, 135],
          ],
          vars: { υ1, υ2, υ3, μεγ: meg },
          outputs: [],
          explanation: `Αρχικοποιούμε το μέγιστο ύψος με το ύψος του 1ου μαθητή: μεγ ← ${υ1}.`,
        },
        {
          lineIndex: 7,
          stateKind: 'neutral',
          activeNodeId: 'node-proc2',
          condLabel: "μεγ_ον ← 'Άννα'",
          path: [
            [196, 135],
            [196, 187],
          ],
          vars: { υ1, υ2, υ3, μεγ: meg, μεγ_ον: `'${megOn}'` },
          outputs: [],
          explanation: "Αρχικοποιούμε παράλληλα και το όνομα του 1ου μαθητή: μεγ_ον ← 'Άννα'.",
        },
        {
          lineIndex: 8,
          stateKind: c1 ? 'true' : 'false',
          activeNodeId: 'node-cond1',
          condLabel: `υ2 > μεγ (${υ2} > ${meg}) → ${c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
          path: [
            [196, 187],
            [196, 264],
          ],
          vars: { υ1, υ2, υ3, μεγ: meg, μεγ_ον: `'${megOn}'` },
          outputs: [],
          explanation: c1
            ? `Ο Νίκος (${υ2}) είναι ψηλότερος από το τρέχον μέγιστο (${meg}): ενημερώνονται ΚΑΙ οι δύο μεταβλητές.`
            : `Το ${υ2} > ${meg} είναι Ψευδές: παραμένει το τρέχον μέγιστο (${megOn}, ${meg}).`,
        },
      ];
      if (c1) {
        meg = υ2;
        megOn = 'Νίκος';
        steps.push({
          lineIndex: 10,
          stateKind: 'true',
          activeNodeId: 'node-true',
          condLabel: `μεγ ← ${υ2} και μεγ_ον ← 'Νίκος'`,
          path: [
            [196, 264],
            [332, 264],
            [332, 339],
          ],
          vars: { υ1, υ2, υ3, μεγ: meg, μεγ_ον: `'${megOn}'` },
          outputs: [],
          explanation: `Ενημερώνουμε παράλληλα μεγ ← ${υ2} και μεγ_ον ← 'Νίκος' ώστε όνομα και ύψος να παραμένουν συγχρονισμένα.`,
        });
      }
      const c2 = υ3 > meg;
      steps.push({
        lineIndex: 12,
        stateKind: c2 ? 'true' : 'false',
        activeNodeId: 'node-cond2',
        condLabel: `υ3 > μεγ (${υ3} > ${meg}) → ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}`,
        path: c1
          ? [
              [332, 339],
              [332, 404],
              [196, 404],
              [196, 464],
            ]
          : [
              [196, 264],
              [68, 264],
              [68, 404],
              [196, 404],
              [196, 464],
            ],
        vars: { υ1, υ2, υ3, μεγ: meg, μεγ_ον: `'${megOn}'` },
        outputs: [],
        explanation: c2
          ? `Η Ελένη (${υ3}) ξεπερνά το τρέχον μέγιστο (${meg}): ενημερώνουμε πάλι και τις δύο μεταβλητές.`
          : `Το ${υ3} > ${meg} είναι Ψευδές: το μέγιστο δεν αλλάζει.`,
      });
      if (c2) {
        meg = υ3;
        megOn = 'Ελένη';
        steps.push({
          lineIndex: 14,
          stateKind: 'true',
          activeNodeId: 'node-false',
          condLabel: `μεγ ← ${υ3} και μεγ_ον ← 'Ελένη'`,
          path: [
            [196, 464],
            [332, 464],
            [332, 539],
          ],
          vars: { υ1, υ2, υ3, μεγ: meg, μεγ_ον: `'${megOn}'` },
          outputs: [],
          explanation: `Ενημερώνουμε παράλληλα μεγ ← ${υ3} και μεγ_ον ← 'Ελένη'.`,
        });
      }
      steps.push(
        {
          lineIndex: 16,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${megOn} ${meg}`,
          path: c2
            ? [
                [332, 539],
                [332, 604],
                [196, 604],
                [196, 646],
              ]
            : [
                [196, 464],
                [68, 464],
                [68, 604],
                [196, 604],
                [196, 646],
              ],
          vars: { υ1, υ2, υ3, μεγ: meg, μεγ_ον: `'${megOn}'` },
          outputs: [`${megOn} ${meg}`],
          explanation: `Εμφανίζεται το όνομα του ψηλότερου μαθητή (${megOn}) μαζί με το ύψος του (${meg}).`,
        },
        {
          lineIndex: 17,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [
            [196, 646],
            [196, 705],
          ],
          vars: { υ1, υ2, υ3, μεγ: meg, μεγ_ον: `'${megOn}'` },
          outputs: [`${megOn} ${meg}`],
          explanation: 'Τέλος προγράμματος.',
        }
      );
      return steps;
    },
  },
];

export const EXTRA_COMPOUND_IF_EXAMPLES: CodeExample[] = [
  {
    id: 'leap-year',
    title: 'Δίσεκτο Έτος (MOD)',
    summary: 'Κλασικός πανελλαδικός έλεγχος δίσεκτου έτους με συνδυασμό MOD 4, MOD 100 και MOD 400.',
    inputsSpec: [{ name: 'έτος', min: 1900, max: 2100, step: 1 }],
    presets: [
      { label: 'έτος = 2024', values: { έτος: 2024 } },
      { label: 'έτος = 1900', values: { έτος: 1900 } },
      { label: 'έτος = 2000', values: { έτος: 2000 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Δίσεκτο_Έτος',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: έτος',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ έτος',
      '  ΑΝ (έτος MOD 4=0 ΚΑΙ έτος MOD 100<>0) Ή (έτος MOD 400=0) ΤΟΤΕ',
      "    ΓΡΑΨΕ 'Δίσεκτο'",
      '  ΑΛΛΙΩΣ',
      "    ΓΡΑΨΕ 'Κανονικό'",
      '  ΤΕΛΟΣ_ΑΝ',
      "  ΓΡΑΨΕ 'Τέλος'",
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'compound-if',
      input: 'ΔΙΑΒΑΣΕ έτος',
      cond1: '(έτος MOD 4=0\nΚΑΙ έτος MOD 100<>0)\nΉ (έτος MOD 400=0)',
      trueBox: "ΓΡΑΨΕ 'Δίσεκτο'",
      trueShape: 'parallelogram',
      falseBox: "ΓΡΑΨΕ 'Κανονικό'",
      falseShape: 'parallelogram',
      out: "ΓΡΑΨΕ 'Τέλος'",
    },
    buildSteps: ({ έτος = 2024 }) => {
      const y = Math.trunc(έτος);
      const isLeap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
      const msg = isLeap ? 'Δίσεκτο' : 'Κανονικό';
      return [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[230, 26]],
          vars: { έτος: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: έτος = ${y}`,
          path: [[230, 26], [230, 91]],
          vars: { έτος: y },
          outputs: [],
          explanation: `Διαβάζεται το έτος ${y}.`,
        },
        {
          lineIndex: 5,
          stateKind: isLeap ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: `Δίσεκτο(${y}) → ${isLeap ? 'Αληθής' : 'Ψευδής'}`,
          path: [[230, 91], [230, 182]],
          vars: { έτος: y },
          outputs: [],
          explanation: isLeap
            ? y % 400 === 0
              ? `Το ${y} διαιρείται ακριβώς με το 400, άρα είναι Αληθής (δίσεκτο).`
              : `Το ${y} διαιρείται με το 4 και όχι με το 100, άρα είναι Αληθής (δίσεκτο).`
            : y % 4 === 0 && y % 100 === 0
              ? `Παγίδα! Το ${y} διαιρείται με το 4 αλλά και με το 100 (όχι με 400), άρα Ψευδής.`
              : `Το ${y} δεν διαιρείται με το 4, άρα Ψευδής.`,
        },
        {
          lineIndex: isLeap ? 6 : 8,
          stateKind: isLeap ? 'true' : 'false',
          activeNodeId: isLeap ? 'node-true' : 'node-false',
          condLabel: `Έξοδος: '${msg}'`,
          path: isLeap
            ? [[230, 182], [365, 182], [365, 253]]
            : [[230, 182], [95, 182], [95, 253]],
          vars: { έτος: y },
          outputs: [msg],
          explanation: `Εκτελείται ο κλάδος ${isLeap ? 'ΤΟΤΕ' : 'ΑΛΛΙΩΣ'} και εκτυπώνεται '${msg}'.`,
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: "Έξοδος: 'Τέλος'",
          path: isLeap
            ? [[365, 253], [365, 322], [230, 322], [230, 364]]
            : [[95, 253], [95, 322], [230, 322], [230, 364]],
          vars: { έτος: y },
          outputs: [msg, 'Τέλος'],
          explanation: "Εκτυπώνεται 'Τέλος' μετά τη σύγκλιση των δύο κλάδων.",
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[230, 364], [230, 420]],
          vars: { έτος: y },
          outputs: [msg, 'Τέλος'],
          explanation: 'Τέλος προγράμματος.',
        },
      ];
    },
  },
  {
    id: 'div-by-zero',
    title: 'Έλεγχος Διαίρεσης (β<>0)',
    summary: 'Προστασία από διαίρεση με το μηδέν πριν εκτελεστεί η πράξη α / β.',
    inputsSpec: [
      { name: 'α', min: -50, max: 100, step: 5 },
      { name: 'β', min: -10, max: 20, step: 1 },
    ],
    presets: [
      { label: 'α = 20, β = 4', values: { α: 20, β: 4 } },
      { label: 'α = 15, β = 0', values: { α: 15, β: 0 } },
      { label: 'α = 9, β = 2', values: { α: 9, β: 2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ασφαλής_Διαίρεση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: α, β',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ α, β',
      '  ΑΝ β <> 0 ΤΟΤΕ',
      '    ΓΡΑΨΕ α / β',
      '  ΑΛΛΙΩΣ',
      "    ΓΡΑΨΕ 'Αδύνατη διαίρεση'",
      '  ΤΕΛΟΣ_ΑΝ',
      "  ΓΡΑΨΕ 'Τέλος'",
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'compound-if',
      input: 'ΔΙΑΒΑΣΕ α, β',
      cond1: 'β <> 0',
      trueBox: 'ΓΡΑΨΕ α / β',
      trueShape: 'parallelogram',
      falseBox: "ΓΡΑΨΕ 'Αδύνατη'",
      falseShape: 'parallelogram',
      out: "ΓΡΑΨΕ 'Τέλος'",
    },
    buildSteps: ({ α = 20, β = 4 }) => {
      const ok = β !== 0;
      const outMsg = ok ? `${Number((α / β).toFixed(2))}` : 'Αδύνατη διαίρεση';
      return [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[230, 26]],
          vars: { α: '—', β: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `α=${α}, β=${β}`,
          path: [[230, 26], [230, 91]],
          vars: { α, β },
          outputs: [],
          explanation: `Διαβάζονται α = ${α} και β = ${β}.`,
        },
        {
          lineIndex: 5,
          stateKind: ok ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: `${β} <> 0 → ${ok ? 'Αληθής' : 'Ψευδής'}`,
          path: [[230, 91], [230, 182]],
          vars: { α, β },
          outputs: [],
          explanation: ok
            ? `Ο διαιρέτης β = ${β} δεν είναι μηδέν (Αληθής), άρα η διαίρεση επιτρέπεται.`
            : 'Ο διαιρέτης β είναι 0 (Ψευδής)! Αποφεύγεται το σφάλμα εκτέλεσης.',
        },
        {
          lineIndex: ok ? 6 : 8,
          stateKind: ok ? 'true' : 'false',
          activeNodeId: ok ? 'node-true' : 'node-false',
          condLabel: `Έξοδος: ${outMsg}`,
          path: ok
            ? [[230, 182], [365, 182], [365, 253]]
            : [[230, 182], [95, 182], [95, 253]],
          vars: { α, β },
          outputs: [outMsg],
          explanation: ok
            ? `Υπολογίζεται και εκτυπώνεται το πηλίκο ${α} / ${β} = ${outMsg}.`
            : "Εμφανίζεται το ασφαλές μήνυμα 'Αδύνατη διαίρεση'.",
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: "Έξοδος: 'Τέλος'",
          path: ok
            ? [[365, 253], [365, 322], [230, 322], [230, 364]]
            : [[95, 253], [95, 322], [230, 322], [230, 364]],
          vars: { α, β },
          outputs: [outMsg, 'Τέλος'],
          explanation: "Εκτυπώνεται 'Τέλος' μετά το ΤΕΛΟΣ_ΑΝ.",
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[230, 364], [230, 420]],
          vars: { α, β },
          outputs: [outMsg, 'Τέλος'],
          explanation: 'Τέλος προγράμματος.',
        },
      ];
    },
  },
  {
    id: 'range-10-20',
    title: 'Έλεγχος Εύρους [10..20]',
    summary: 'Χρήση του λογικού τελεστή ΚΑΙ για να ελέγξουμε αν ένας αριθμός ανήκει στο διάστημα [10, 20].',
    inputsSpec: [{ name: 'x', min: 0, max: 30, step: 1 }],
    presets: [
      { label: 'x = 15', values: { x: 15 } },
      { label: 'x = 10', values: { x: 10 } },
      { label: 'x = 25', values: { x: 25 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Εύρους',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: x',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ x',
      '  ΑΝ x >= 10 ΚΑΙ x <= 20 ΤΟΤΕ',
      "    ΓΡΑΨΕ 'Εντός ορίων'",
      '  ΑΛΛΙΩΣ',
      "    ΓΡΑΨΕ 'Εκτός ορίων'",
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ x',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'compound-if',
      input: 'ΔΙΑΒΑΣΕ x',
      cond1: 'x >= 10 ΚΑΙ\nx <= 20',
      trueBox: "ΓΡΑΨΕ 'Εντός ορίων'",
      trueShape: 'parallelogram',
      falseBox: "ΓΡΑΨΕ 'Εκτός ορίων'",
      falseShape: 'parallelogram',
      out: 'ΓΡΑΨΕ x',
    },
    buildSteps: ({ x = 15 }) => {
      const ok = x >= 10 && x <= 20;
      const msg = ok ? 'Εντός ορίων' : 'Εκτός ορίων';
      return [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[230, 26]],
          vars: { x: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: x = ${x}`,
          path: [[230, 26], [230, 91]],
          vars: { x },
          outputs: [],
          explanation: `Διαβάζεται η τιμή x = ${x}.`,
        },
        {
          lineIndex: 5,
          stateKind: ok ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: `${x}>=10 ΚΑΙ ${x}<=20 → ${ok ? 'Αληθής' : 'Ψευδής'}`,
          path: [[230, 91], [230, 182]],
          vars: { x },
          outputs: [],
          explanation: ok
            ? `Ισχύουν ταυτόχρονα και οι δύο συνθήκες (${x} >= 10 και ${x} <= 20), άρα Αληθής.`
            : `Τουλάχιστον μία συνθήκη του ΚΑΙ αποτυγχάνει, άρα το σύνολο είναι Ψευδής.`,
        },
        {
          lineIndex: ok ? 6 : 8,
          stateKind: ok ? 'true' : 'false',
          activeNodeId: ok ? 'node-true' : 'node-false',
          condLabel: `Έξοδος: '${msg}'`,
          path: ok
            ? [[230, 182], [365, 182], [365, 253]]
            : [[230, 182], [95, 182], [95, 253]],
          vars: { x },
          outputs: [msg],
          explanation: `Εκτυπώνεται '${msg}'.`,
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${x}`,
          path: ok
            ? [[365, 253], [365, 322], [230, 322], [230, 364]]
            : [[95, 253], [95, 322], [230, 322], [230, 364]],
          vars: { x },
          outputs: [msg, `${x}`],
          explanation: `Εκτυπώνεται και η τιμή x = ${x}.`,
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[230, 364], [230, 420]],
          vars: { x },
          outputs: [msg, `${x}`],
          explanation: 'Τέλος προγράμματος.',
        },
      ];
    },
  },
  {
    id: 'overtime-pay',
    title: 'Μισθός με Υπερωρίες',
    summary: 'Ωρομίσθιο 10€ έως 40 ώρες και προσαυξημένο 15€ για κάθε υπερωριακή ώρα.',
    inputsSpec: [{ name: 'ώρες', min: 10, max: 60, step: 1 }],
    presets: [
      { label: 'ώρες = 35', values: { ώρες: 35 } },
      { label: 'ώρες = 40', values: { ώρες: 40 } },
      { label: 'ώρες = 48', values: { ώρες: 48 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μισθός_Υπερωριών',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ώρες, μ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ώρες',
      '  ΑΝ ώρες <= 40 ΤΟΤΕ',
      '    μ ← ώρες * 10',
      '  ΑΛΛΙΩΣ',
      '    μ ← 400 + (ώρες - 40) * 15',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ μ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'compound-if',
      input: 'ΔΙΑΒΑΣΕ ώρες',
      cond1: 'ώρες <= 40',
      trueBox: 'μ ← ώρες * 10',
      trueShape: 'rect',
      falseBox: 'μ ← 400+(ώρες-40)*15',
      falseShape: 'rect',
      out: 'ΓΡΑΨΕ μ',
    },
    buildSteps: ({ ώρες = 48 }) => {
      const w = Math.trunc(ώρες);
      const normal = w <= 40;
      const pay = normal ? w * 10 : 400 + (w - 40) * 15;
      return [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[230, 26]],
          vars: { ώρες: '—', μ: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: ώρες = ${w}`,
          path: [[230, 26], [230, 91]],
          vars: { ώρες: w, μ: '—' },
          outputs: [],
          explanation: `Διαβάζονται ώρες = ${w}.`,
        },
        {
          lineIndex: 5,
          stateKind: normal ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: `${w} <= 40 → ${normal ? 'Αληθής' : 'Ψευδής'}`,
          path: [[230, 91], [230, 182]],
          vars: { ώρες: w, μ: '—' },
          outputs: [],
          explanation: normal
            ? `Οι ${w} ώρες δεν ξεπερνούν το 40ωρο (Αληθής).`
            : `Υπάρχουν ${w - 40} ώρες υπερωρίας πάνω από τις 40 (Ψευδής).`,
        },
        {
          lineIndex: normal ? 6 : 8,
          stateKind: normal ? 'true' : 'false',
          activeNodeId: normal ? 'node-true' : 'node-false',
          condLabel: `μ ← ${pay}€`,
          path: normal
            ? [[230, 182], [365, 182], [365, 253]]
            : [[230, 182], [95, 182], [95, 253]],
          vars: { ώρες: w, μ: pay },
          outputs: [],
          explanation: normal
            ? `Κανονικός υπολογισμός: ${w} × 10 = ${pay}€.`
            : `Κλιμακωτός υπολογισμός: 400€ (οι πρώτες 40 ώρες) + ${w - 40} × 15€ = ${pay}€.`,
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${pay}`,
          path: normal
            ? [[365, 253], [365, 322], [230, 322], [230, 364]]
            : [[95, 253], [95, 322], [230, 322], [230, 364]],
          vars: { ώρες: w, μ: pay },
          outputs: [`${pay}`],
          explanation: `Εκτυπώνεται ο μισθός ${pay}€.`,
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[230, 364], [230, 420]],
          vars: { ώρες: w, μ: pay },
          outputs: [`${pay}`],
          explanation: 'Τέλος προγράμματος.',
        },
      ];
    },
  },
  {
    id: 'ticket-discount-or',
    title: 'Μειωμένο Εισιτήριο (Ή)',
    summary: 'Χρήση του λογικού τελεστή Ή: μειωμένο εισιτήριο 6€ για ανηλίκους (<18) ή ηλικιωμένους (>=65).',
    inputsSpec: [{ name: 'ηλ', min: 5, max: 85, step: 1 }],
    presets: [
      { label: 'ηλ = 14', values: { ηλ: 14 } },
      { label: 'ηλ = 35', values: { ηλ: 35 } },
      { label: 'ηλ = 65', values: { ηλ: 65 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Τιμή_Εισιτηρίου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ηλ, τιμή',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ηλ',
      '  ΑΝ ηλ < 18 Ή ηλ >= 65 ΤΟΤΕ',
      '    τιμή ← 6',
      '  ΑΛΛΙΩΣ',
      '    τιμή ← 12',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ τιμή',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'compound-if',
      input: 'ΔΙΑΒΑΣΕ ηλ',
      cond1: 'ηλ<18 Ή ηλ>=65',
      trueBox: 'τιμή ← 6',
      trueShape: 'rect',
      falseBox: 'τιμή ← 12',
      falseShape: 'rect',
      out: 'ΓΡΑΨΕ τιμή',
    },
    buildSteps: ({ ηλ = 14 }) => {
      const age = Math.trunc(ηλ);
      const reduced = age < 18 || age >= 65;
      const price = reduced ? 6 : 12;
      return [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[230, 26]],
          vars: { ηλ: '—', τιμή: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: ηλ = ${age}`,
          path: [[230, 26], [230, 91]],
          vars: { ηλ: age, τιμή: '—' },
          outputs: [],
          explanation: `Διαβάζεται η ηλικία ηλ = ${age}.`,
        },
        {
          lineIndex: 5,
          stateKind: reduced ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: `${age}<18 Ή ${age}>=65 → ${reduced ? 'Αληθής' : 'Ψευδής'}`,
          path: [[230, 91], [230, 182]],
          vars: { ηλ: age, τιμή: '—' },
          outputs: [],
          explanation: reduced
            ? `Αρκεί να ισχύει μία από τις δύο συνθήκες του Ή, άρα Αληθής (μειωμένο εισιτήριο).`
            : `Καμία από τις δύο συνθήκες δεν ισχύει για ηλικία ${age}, άρα Ψευδής (κανονικό εισιτήριο).`,
        },
        {
          lineIndex: reduced ? 6 : 8,
          stateKind: reduced ? 'true' : 'false',
          activeNodeId: reduced ? 'node-true' : 'node-false',
          condLabel: `τιμή ← ${price}€`,
          path: reduced
            ? [[230, 182], [365, 182], [365, 253]]
            : [[230, 182], [95, 182], [95, 253]],
          vars: { ηλ: age, τιμή: price },
          outputs: [],
          explanation: `Η τιμή ορίζεται σε ${price}€.`,
        },
        {
          lineIndex: 10,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${price}`,
          path: reduced
            ? [[365, 253], [365, 322], [230, 322], [230, 364]]
            : [[95, 253], [95, 322], [230, 322], [230, 364]],
          vars: { ηλ: age, τιμή: price },
          outputs: [`${price}`],
          explanation: `Εκτυπώνεται το τελικό ποσό ${price}€.`,
        },
        {
          lineIndex: 11,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'Τέλος προγράμματος',
          path: [[230, 364], [230, 420]],
          vars: { ηλ: age, τιμή: price },
          outputs: [`${price}`],
          explanation: 'Τέλος προγράμματος.',
        },
      ];
    },
  },
];

export const EXTRA_MULTI_IF_EXAMPLES: CodeExample[] = [
  {
    id: 'bmi-index',
    title: 'Δείκτης Μάζας Σώματος',
    summary: 'Κατηγοριοποίηση ΔΜΣ σε 3 ζώνες (Ελλιποβαρής / Φυσιολογικός / Υπέρβαρος) με ΑΛΛΙΩΣ_ΑΝ.',
    inputsSpec: [{ name: 'δμσ', min: 14, max: 38, step: 0.5 }],
    presets: [
      { label: 'δμσ = 17.5', values: { δμσ: 17.5 } },
      { label: 'δμσ = 22', values: { δμσ: 22 } },
      { label: 'δμσ = 28', values: { δμσ: 28 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Κατηγορία_ΔΜΣ',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: δμσ',
      '  ΧΑΡΑΚΤΗΡΕΣ: κατ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ δμσ',
      '  ΑΝ δμσ < 18.5 ΤΟΤΕ',
      "    κατ ← 'Ελλιποβαρής'",
      '  ΑΛΛΙΩΣ_ΑΝ δμσ < 25 ΤΟΤΕ',
      "    κατ ← 'Φυσιολογικός'",
      '  ΑΛΛΙΩΣ',
      "    κατ ← 'Υπέρβαρος'",
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ κατ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'multi-if',
      input: 'ΔΙΑΒΑΣΕ δμσ',
      cond1: 'δμσ < 18.5',
      b1Box: "κατ ← 'Ελλιποβαρής'",
      b1Shape: 'rect',
      cond2: 'δμσ < 25',
      b2Box: "κατ ← 'Φυσιολογικός'",
      b2Shape: 'rect',
      b3Box: "κατ ← 'Υπέρβαρος'",
      b3Shape: 'rect',
      out: 'ΓΡΑΨΕ κατ',
    },
    buildSteps: ({ δμσ = 22 }) => {
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[148, 26]],
          vars: { δμσ: '—', κατ: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: δμσ = ${δμσ}`,
          path: [[148, 26], [148, 90]],
          vars: { δμσ, κατ: '—' },
          outputs: [],
          explanation: `Διαβάζεται ο δείκτης δμσ = ${δμσ}.`,
        },
      ];
      if (δμσ < 18.5) {
        steps.push(
          {
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-cond1',
            condLabel: `${δμσ} < 18.5 → Αληθής`,
            path: [[148, 90], [148, 176]],
            vars: { δμσ, κατ: '—' },
            outputs: [],
            explanation: `Η 1η συνθήκη (${δμσ} < 18.5) είναι Αληθής.`,
          },
          {
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-b1',
            condLabel: "κατ ← 'Ελλιποβαρής'",
            path: [[148, 176], [362, 176]],
            vars: { δμσ, κατ: 'Ελλιποβαρής' },
            outputs: [],
            explanation: "Εκχωρείται 'Ελλιποβαρής' και η δομή τερματίζει στο ΤΕΛΟΣ_ΑΝ.",
          },
          {
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: "Έξοδος: 'Ελλιποβαρής'",
            path: [[362, 176], [474, 176], [474, 414], [148, 414], [148, 452]],
            vars: { δμσ, κατ: 'Ελλιποβαρής' },
            outputs: ['Ελλιποβαρής'],
            explanation: "Εκτυπώνεται 'Ελλιποβαρής'.",
          },
          {
            lineIndex: 14,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'Τέλος προγράμματος',
            path: [[148, 452], [148, 510]],
            vars: { δμσ, κατ: 'Ελλιποβαρής' },
            outputs: ['Ελλιποβαρής'],
            explanation: 'Τέλος προγράμματος.',
          }
        );
      } else if (δμσ < 25) {
        steps.push(
          {
            lineIndex: 6,
            stateKind: 'false',
            activeNodeId: 'node-cond1',
            condLabel: `${δμσ} < 18.5 → Ψευδής`,
            path: [[148, 90], [148, 176]],
            vars: { δμσ, κατ: '—' },
            outputs: [],
            explanation: `Η 1η συνθήκη είναι Ψευδής. Προχωράμε στον επόμενο έλεγχο.`,
          },
          {
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-cond2',
            condLabel: `${δμσ} < 25 → Αληθής`,
            path: [[148, 176], [148, 282]],
            vars: { δμσ, κατ: '—' },
            outputs: [],
            explanation: `Αφού δμσ >= 18.5 και ${δμσ} < 25, η 2η συνθήκη είναι Αληθής.`,
          },
          {
            lineIndex: 9,
            stateKind: 'true',
            activeNodeId: 'node-b2',
            condLabel: "κατ ← 'Φυσιολογικός'",
            path: [[148, 282], [362, 282]],
            vars: { δμσ, κατ: 'Φυσιολογικός' },
            outputs: [],
            explanation: "Εκχωρείται 'Φυσιολογικός'.",
          },
          {
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: "Έξοδος: 'Φυσιολογικός'",
            path: [[362, 282], [474, 282], [474, 414], [148, 414], [148, 452]],
            vars: { δμσ, κατ: 'Φυσιολογικός' },
            outputs: ['Φυσιολογικός'],
            explanation: "Εκτυπώνεται 'Φυσιολογικός'.",
          },
          {
            lineIndex: 14,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'Τέλος προγράμματος',
            path: [[148, 452], [148, 510]],
            vars: { δμσ, κατ: 'Φυσιολογικός' },
            outputs: ['Φυσιολογικός'],
            explanation: 'Τέλος προγράμματος.',
          }
        );
      } else {
        steps.push(
          {
            lineIndex: 6,
            stateKind: 'false',
            activeNodeId: 'node-cond1',
            condLabel: `${δμσ} < 18.5 → Ψευδής`,
            path: [[148, 90], [148, 176]],
            vars: { δμσ, κατ: '—' },
            outputs: [],
            explanation: 'Η 1η συνθήκη είναι Ψευδής.',
          },
          {
            lineIndex: 8,
            stateKind: 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${δμσ} < 25 → Ψευδής`,
            path: [[148, 176], [148, 282]],
            vars: { δμσ, κατ: '—' },
            outputs: [],
            explanation: 'Και η 2η συνθήκη είναι Ψευδής — μεταβαίνουμε στο ΑΛΛΙΩΣ.',
          },
          {
            lineIndex: 11,
            stateKind: 'false',
            activeNodeId: 'node-b3',
            condLabel: "κατ ← 'Υπέρβαρος'",
            path: [[148, 282], [148, 372]],
            vars: { δμσ, κατ: 'Υπέρβαρος' },
            outputs: [],
            explanation: "Εκτελείται ο κλάδος ΑΛΛΙΩΣ: κατ ← 'Υπέρβαρος'.",
          },
          {
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: "Έξοδος: 'Υπέρβαρος'",
            path: [[148, 372], [148, 452]],
            vars: { δμσ, κατ: 'Υπέρβαρος' },
            outputs: ['Υπέρβαρος'],
            explanation: "Εκτυπώνεται 'Υπέρβαρος'.",
          },
          {
            lineIndex: 14,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'Τέλος προγράμματος',
            path: [[148, 452], [148, 510]],
            vars: { δμσ, κατ: 'Υπέρβαρος' },
            outputs: ['Υπέρβαρος'],
            explanation: 'Τέλος προγράμματος.',
          }
        );
      }
      return steps;
    },
  },
  {
    id: 'angle-type',
    title: 'Είδος Γωνίας (Μοίρες)',
    summary: 'Διάκριση γωνίας σε Οξεία (<90°), Ορθή (=90°) ή Αμβλεία (>90°).',
    inputsSpec: [{ name: 'γ', min: 10, max: 170, step: 5 }],
    presets: [
      { label: 'γ = 45', values: { γ: 45 } },
      { label: 'γ = 90', values: { γ: 90 } },
      { label: 'γ = 135', values: { γ: 135 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Είδος_Γωνίας',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: γ',
      '  ΧΑΡΑΚΤΗΡΕΣ: είδος',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ γ',
      '  ΑΝ γ < 90 ΤΟΤΕ',
      "    είδος ← 'Οξεία'",
      '  ΑΛΛΙΩΣ_ΑΝ γ = 90 ΤΟΤΕ',
      "    είδος ← 'Ορθή'",
      '  ΑΛΛΙΩΣ',
      "    είδος ← 'Αμβλεία'",
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ είδος',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'multi-if',
      input: 'ΔΙΑΒΑΣΕ γ',
      cond1: 'γ < 90',
      b1Box: "είδος ← 'Οξεία'",
      b1Shape: 'rect',
      cond2: 'γ = 90',
      b2Box: "είδος ← 'Ορθή'",
      b2Shape: 'rect',
      b3Box: "είδος ← 'Αμβλεία'",
      b3Shape: 'rect',
      out: 'ΓΡΑΨΕ είδος',
    },
    buildSteps: ({ γ = 90 }) => {
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[148, 26]],
          vars: { γ: '—', είδος: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: γ = ${γ}°`,
          path: [[148, 26], [148, 90]],
          vars: { γ, είδος: '—' },
          outputs: [],
          explanation: `Διαβάζεται η γωνία γ = ${γ}°.`,
        },
      ];
      if (γ < 90) {
        steps.push(
          {
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-cond1',
            condLabel: `${γ} < 90 → Αληθής`,
            path: [[148, 90], [148, 176]],
            vars: { γ, είδος: '—' },
            outputs: [],
            explanation: `Η 1η συνθήκη (${γ} < 90) είναι Αληθής.`,
          },
          {
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-b1',
            condLabel: "είδος ← 'Οξεία'",
            path: [[148, 176], [362, 176]],
            vars: { γ, είδος: 'Οξεία' },
            outputs: [],
            explanation: "Εκχωρείται 'Οξεία'.",
          },
          {
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: "Έξοδος: 'Οξεία'",
            path: [[362, 176], [474, 176], [474, 414], [148, 414], [148, 452]],
            vars: { γ, είδος: 'Οξεία' },
            outputs: ['Οξεία'],
            explanation: "Εκτυπώνεται 'Οξεία'.",
          },
          {
            lineIndex: 14,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'Τέλος προγράμματος',
            path: [[148, 452], [148, 510]],
            vars: { γ, είδος: 'Οξεία' },
            outputs: ['Οξεία'],
            explanation: 'Τέλος προγράμματος.',
          }
        );
      } else if (γ === 90) {
        steps.push(
          {
            lineIndex: 6,
            stateKind: 'false',
            activeNodeId: 'node-cond1',
            condLabel: `${γ} < 90 → Ψευδής`,
            path: [[148, 90], [148, 176]],
            vars: { γ, είδος: '—' },
            outputs: [],
            explanation: 'Το 90 δεν είναι αυστηρά μικρότερο του 90 (Ψευδής).',
          },
          {
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-cond2',
            condLabel: `${γ} = 90 → Αληθής`,
            path: [[148, 176], [148, 282]],
            vars: { γ, είδος: '—' },
            outputs: [],
            explanation: 'Ο 2ος έλεγχος γ = 90 είναι Αληθής.',
          },
          {
            lineIndex: 9,
            stateKind: 'true',
            activeNodeId: 'node-b2',
            condLabel: "είδος ← 'Ορθή'",
            path: [[148, 282], [362, 282]],
            vars: { γ, είδος: 'Ορθή' },
            outputs: [],
            explanation: "Εκχωρείται 'Ορθή'.",
          },
          {
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: "Έξοδος: 'Ορθή'",
            path: [[362, 282], [474, 282], [474, 414], [148, 414], [148, 452]],
            vars: { γ, είδος: 'Ορθή' },
            outputs: ['Ορθή'],
            explanation: "Εκτυπώνεται 'Ορθή'.",
          },
          {
            lineIndex: 14,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'Τέλος προγράμματος',
            path: [[148, 452], [148, 510]],
            vars: { γ, είδος: 'Ορθή' },
            outputs: ['Ορθή'],
            explanation: 'Τέλος προγράμματος.',
          }
        );
      } else {
        steps.push(
          {
            lineIndex: 6,
            stateKind: 'false',
            activeNodeId: 'node-cond1',
            condLabel: `${γ} < 90 → Ψευδής`,
            path: [[148, 90], [148, 176]],
            vars: { γ, είδος: '—' },
            outputs: [],
            explanation: 'Η 1η συνθήκη είναι Ψευδής.',
          },
          {
            lineIndex: 8,
            stateKind: 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${γ} = 90 → Ψευδής`,
            path: [[148, 176], [148, 282]],
            vars: { γ, είδος: '—' },
            outputs: [],
            explanation: 'Και η 2η συνθήκη είναι Ψευδής — πάμε στο ΑΛΛΙΩΣ.',
          },
          {
            lineIndex: 11,
            stateKind: 'false',
            activeNodeId: 'node-b3',
            condLabel: "είδος ← 'Αμβλεία'",
            path: [[148, 282], [148, 372]],
            vars: { γ, είδος: 'Αμβλεία' },
            outputs: [],
            explanation: "Εκχωρείται 'Αμβλεία'.",
          },
          {
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: "Έξοδος: 'Αμβλεία'",
            path: [[148, 372], [148, 452]],
            vars: { γ, είδος: 'Αμβλεία' },
            outputs: ['Αμβλεία'],
            explanation: "Εκτυπώνεται 'Αμβλεία'.",
          },
          {
            lineIndex: 14,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'Τέλος προγράμματος',
            path: [[148, 452], [148, 510]],
            vars: { γ, είδος: 'Αμβλεία' },
            outputs: ['Αμβλεία'],
            explanation: 'Τέλος προγράμματος.',
          }
        );
      }
      return steps;
    },
  },
  {
    id: 'income-tax',
    title: 'Κλιμακωτός Φόρος (€)',
    summary:
      'Κλιμακωτός υπολογισμός φόρου εισοδήματος: αφορολόγητο έως 10.000€, 10% από 10.000€ έως 20.000€ και 20% για το επιπλέον ποσό.',
    inputsSpec: [{ name: 'εισ', min: 2000, max: 35000, step: 1000 }],
    presets: [
      { label: 'εισ = 8000', values: { εισ: 8000 } },
      { label: 'εισ = 16000', values: { εισ: 16000 } },
      { label: 'εισ = 26000', values: { εισ: 26000 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Κλιμακωτός_Φόρος',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: εισ, φ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ εισ',
      '  ΑΝ εισ <= 10000 ΤΟΤΕ',
      '    φ ← 0',
      '  ΑΛΛΙΩΣ_ΑΝ εισ <= 20000 ΤΟΤΕ',
      '    φ ← (εισ - 10000) * 0.1',
      '  ΑΛΛΙΩΣ',
      '    φ ← 1000 + (εισ - 20000) * 0.2',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ φ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'multi-if',
      input: 'ΔΙΑΒΑΣΕ εισ',
      cond1: 'εισ <= 10000',
      b1Box: 'φ ← 0',
      b1Shape: 'rect',
      cond2: 'εισ <= 20000',
      b2Box: 'φ ← (εισ-10000)*0.1',
      b2Shape: 'rect',
      b3Box: 'φ ← 1000+(εισ-20000)*0.2',
      b3Shape: 'rect',
      out: 'ΓΡΑΨΕ φ',
    },
    buildSteps: ({ εισ = 16000 }) => {
      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[148, 26]],
          vars: { εισ: '—', φ: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: εισ = ${εισ}€`,
          path: [[148, 26], [148, 90]],
          vars: { εισ, φ: '—' },
          outputs: [],
          explanation: `Διαβάζεται το ετήσιο εισόδημα εισ = ${εισ}€.`,
        },
      ];
      if (εισ <= 10000) {
        const tax = 0;
        steps.push(
          {
            lineIndex: 5,
            stateKind: 'true',
            activeNodeId: 'node-cond1',
            condLabel: `${εισ} <= 10000 → Αληθής`,
            path: [[148, 90], [148, 176]],
            vars: { εισ, φ: '—' },
            outputs: [],
            explanation: 'Το εισόδημα βρίσκεται στην 1η κλίμακα (<= 10.000€).',
          },
          {
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-b1',
            condLabel: `φ ← ${tax}€`,
            path: [[148, 176], [362, 176]],
            vars: { εισ, φ: tax },
            outputs: [],
            explanation: 'Αφορολόγητο όριο έως 10.000€: ο φόρος είναι 0€.',
          },
          {
            lineIndex: 12,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: ${tax}`,
            path: [[362, 176], [474, 176], [474, 414], [148, 414], [148, 452]],
            vars: { εισ, φ: tax },
            outputs: [`${tax}`],
            explanation: `Εκτυπώνεται ο φόρος ${tax}.`,
          },
          {
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'Τέλος προγράμματος',
            path: [[148, 452], [148, 510]],
            vars: { εισ, φ: tax },
            outputs: [`${tax}`],
            explanation: 'Τέλος προγράμματος.',
          }
        );
      } else if (εισ <= 20000) {
        const tax = Number(((εισ - 10000) * 0.1).toFixed(2));
        steps.push(
          {
            lineIndex: 5,
            stateKind: 'false',
            activeNodeId: 'node-cond1',
            condLabel: `${εισ} <= 10000 → Ψευδής`,
            path: [[148, 90], [148, 176]],
            vars: { εισ, φ: '—' },
            outputs: [],
            explanation: 'Ξεπερνά τα 10.000€ (Ψευδής). Ελέγχουμε τη 2η κλίμακα.',
          },
          {
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-cond2',
            condLabel: `${εισ} <= 20000 → Αληθής`,
            path: [[148, 176], [148, 282]],
            vars: { εισ, φ: '—' },
            outputs: [],
            explanation: `Ανήκει στη 2η κλίμακα (10.000 < ${εισ} <= 20.000).`,
          },
          {
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-b2',
            condLabel: `φ ← ${tax}€`,
            path: [[148, 282], [362, 282]],
            vars: { εισ, φ: tax },
            outputs: [],
            explanation: `Τα πρώτα 10.000€ είναι αφορολόγητα. Για τα υπόλοιπα (${εισ} - 10000) × 0.1 = ${tax}€.`,
          },
          {
            lineIndex: 12,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: ${tax}`,
            path: [[362, 282], [474, 282], [474, 414], [148, 414], [148, 452]],
            vars: { εισ, φ: tax },
            outputs: [`${tax}`],
            explanation: `Εκτυπώνεται ο φόρος ${tax}.`,
          },
          {
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'Τέλος προγράμματος',
            path: [[148, 452], [148, 510]],
            vars: { εισ, φ: tax },
            outputs: [`${tax}`],
            explanation: 'Τέλος προγράμματος.',
          }
        );
      } else {
        const tax = Number((1000 + (εισ - 20000) * 0.2).toFixed(2));
        steps.push(
          {
            lineIndex: 5,
            stateKind: 'false',
            activeNodeId: 'node-cond1',
            condLabel: `${εισ} <= 10000 → Ψευδής`,
            path: [[148, 90], [148, 176]],
            vars: { εισ, φ: '—' },
            outputs: [],
            explanation: 'Η 1η συνθήκη είναι Ψευδής.',
          },
          {
            lineIndex: 7,
            stateKind: 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${εισ} <= 20000 → Ψευδής`,
            path: [[148, 176], [148, 282]],
            vars: { εισ, φ: '—' },
            outputs: [],
            explanation: 'Η 2η συνθήκη είναι Ψευδής — μεταβαίνουμε στην 3η κλίμακα (ΑΛΛΙΩΣ).',
          },
          {
            lineIndex: 10,
            stateKind: 'false',
            activeNodeId: 'node-b3',
            condLabel: `φ ← ${tax}€`,
            path: [[148, 282], [148, 372]],
            vars: { εισ, φ: tax },
            outputs: [],
            explanation: `1000€ (φόρος για τις πρώτες 20.000€) + (${εισ} - 20000) × 0.2 = ${tax}€.`,
          },
          {
            lineIndex: 12,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: ${tax}`,
            path: [[148, 372], [148, 452]],
            vars: { εισ, φ: tax },
            outputs: [`${tax}`],
            explanation: `Εκτυπώνεται ο φόρος ${tax}.`,
          },
          {
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'Τέλος προγράμματος',
            path: [[148, 452], [148, 510]],
            vars: { εισ, φ: tax },
            outputs: [`${tax}`],
            explanation: 'Τέλος προγράμματος.',
          }
        );
      }
      return steps;
    },
  },
  {
    id: 'car-road-tax',
    title: 'Κλιμακωτά Τέλη Κυκλοφορίας',
    summary: 'Κλιμακωτός υπολογισμός τελών με 3 κλάσεις κυβισμού: έως 1400 κ.εκ., έως 2000 κ.εκ. και άνω.',
    inputsSpec: [{ name: 'κυβ', min: 900, max: 3200, step: 100 }],
    presets: [
      { label: 'κυβ = 1200', values: { κυβ: 1200 } },
      { label: 'κυβ = 1600', values: { κυβ: 1600 } },
      { label: 'κυβ = 2400', values: { κυβ: 2400 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Τέλη_Κυκλοφορίας',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: κυβ',
      '  ΠΡΑΓΜΑΤΙΚΕΣ: τέλη',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ κυβ',
      '  ΑΝ κυβ <= 1400 ΤΟΤΕ',
      '    τέλη ← 135',
      '  ΑΛΛΙΩΣ_ΑΝ κυβ <= 2000 ΤΟΤΕ',
      '    τέλη ← 280 + (κυβ - 1400) * 0.20',
      '  ΑΛΛΙΩΣ',
      '    τέλη ← 660 + (κυβ - 2000) * 0.45',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ τέλη',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'multi-if',
      input: 'ΔΙΑΒΑΣΕ κυβ',
      cond1: 'κυβ <= 1400',
      b1Box: 'τέλη ← 135',
      b1Shape: 'rect',
      cond2: 'κυβ <= 2000',
      b2Box: 'τέλη ← 280 + ...',
      b2Shape: 'rect',
      b3Box: 'τέλη ← 660 + ...',
      b3Shape: 'rect',
      out: 'ΓΡΑΨΕ τέλη',
    },
    buildSteps: ({ κυβ = 1600 }) => {
      const cc = Math.trunc(κυβ);
      const fee =
        cc <= 1400
          ? 135
          : cc <= 2000
            ? Number((280 + (cc - 1400) * 0.2).toFixed(2))
            : Number((660 + (cc - 2000) * 0.45).toFixed(2));
      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[148, 26]],
          vars: { κυβ: '—', τέλη: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: κυβ = ${cc} κ.εκ.`,
          path: [[148, 26], [148, 90]],
          vars: { κυβ: cc, τέλη: '—' },
          outputs: [],
          explanation: `Διαβάζεται ο κυβισμός του οχήματος: κυβ = ${cc} κ.εκ.`,
        },
      ];
      if (cc <= 1400) {
        steps.push(
          {
            lineIndex: 6,
            stateKind: 'true',
            activeNodeId: 'node-cond1',
            condLabel: `${cc} <= 1400 → Αληθής`,
            path: [[148, 90], [148, 176]],
            vars: { κυβ: cc, τέλη: '—' },
            outputs: [],
            explanation: `Η 1η συνθήκη (${cc} <= 1400) είναι Αληθής.`,
          },
          {
            lineIndex: 7,
            stateKind: 'true',
            activeNodeId: 'node-b1',
            condLabel: 'τέλη ← 135€',
            path: [[148, 176], [362, 176]],
            vars: { κυβ: cc, τέλη: fee },
            outputs: [],
            explanation: 'Σταθερά τέλη 135€ για μικρό κυβισμό. Η δομή κλείνει στο ΤΕΛΟΣ_ΑΝ.',
          },
          {
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: ${fee}€`,
            path: [[362, 176], [474, 176], [474, 414], [148, 414], [148, 452]],
            vars: { κυβ: cc, τέλη: fee },
            outputs: [`${fee}`],
            explanation: `Εκτυπώνονται τα τέλη: ${fee}€.`,
          },
          {
            lineIndex: 14,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'Τέλος προγράμματος',
            path: [[148, 452], [148, 510]],
            vars: { κυβ: cc, τέλη: fee },
            outputs: [`${fee}`],
            explanation: 'Τέλος προγράμματος.',
          }
        );
      } else if (cc <= 2000) {
        steps.push(
          {
            lineIndex: 6,
            stateKind: 'false',
            activeNodeId: 'node-cond1',
            condLabel: `${cc} <= 1400 → Ψευδής`,
            path: [[148, 90], [148, 176]],
            vars: { κυβ: cc, τέλη: '—' },
            outputs: [],
            explanation: `Το ${cc} > 1400: προχωράμε στη 2η συνθήκη.`,
          },
          {
            lineIndex: 8,
            stateKind: 'true',
            activeNodeId: 'node-cond2',
            condLabel: `${cc} <= 2000 → Αληθής`,
            path: [[148, 176], [148, 282]],
            vars: { κυβ: cc, τέλη: '—' },
            outputs: [],
            explanation: `Εφόσον 1400 < ${cc} <= 2000, η 2η συνθήκη είναι Αληθής.`,
          },
          {
            lineIndex: 9,
            stateKind: 'true',
            activeNodeId: 'node-b2',
            condLabel: `τέλη ← ${fee}€`,
            path: [[148, 282], [362, 282]],
            vars: { κυβ: cc, τέλη: fee },
            outputs: [],
            explanation: `280 + (${cc} - 1400) × 0.20 = ${fee}€.`,
          },
          {
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: ${fee}€`,
            path: [[362, 282], [474, 282], [474, 414], [148, 414], [148, 452]],
            vars: { κυβ: cc, τέλη: fee },
            outputs: [`${fee}`],
            explanation: `Εκτυπώνονται τα τέλη: ${fee}€.`,
          },
          {
            lineIndex: 14,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'Τέλος προγράμματος',
            path: [[148, 452], [148, 510]],
            vars: { κυβ: cc, τέλη: fee },
            outputs: [`${fee}`],
            explanation: 'Τέλος προγράμματος.',
          }
        );
      } else {
        steps.push(
          {
            lineIndex: 6,
            stateKind: 'false',
            activeNodeId: 'node-cond1',
            condLabel: `${cc} <= 1400 → Ψευδής`,
            path: [[148, 90], [148, 176]],
            vars: { κυβ: cc, τέλη: '—' },
            outputs: [],
            explanation: `Το ${cc} > 1400: προχωράμε στη 2η συνθήκη.`,
          },
          {
            lineIndex: 8,
            stateKind: 'false',
            activeNodeId: 'node-cond2',
            condLabel: `${cc} <= 2000 → Ψευδής`,
            path: [[148, 176], [148, 282]],
            vars: { κυβ: cc, τέλη: '—' },
            outputs: [],
            explanation: `Και η 2η συνθήκη είναι Ψευδής. Εκτελείται ο κλάδος ΑΛΛΙΩΣ.`,
          },
          {
            lineIndex: 11,
            stateKind: 'false',
            activeNodeId: 'node-b3',
            condLabel: `τέλη ← ${fee}€`,
            path: [[148, 282], [148, 372]],
            vars: { κυβ: cc, τέλη: fee },
            outputs: [],
            explanation: `660 + (${cc} - 2000) × 0.45 = ${fee}€.`,
          },
          {
            lineIndex: 13,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: ${fee}€`,
            path: [[148, 372], [148, 452]],
            vars: { κυβ: cc, τέλη: fee },
            outputs: [`${fee}`],
            explanation: `Εκτυπώνονται τα τέλη: ${fee}€.`,
          },
          {
            lineIndex: 14,
            stateKind: 'neutral',
            activeNodeId: 'node-end',
            condLabel: 'Τέλος προγράμματος',
            path: [[148, 452], [148, 510]],
            vars: { κυβ: cc, τέλη: fee },
            outputs: [`${fee}`],
            explanation: 'Τέλος προγράμματος.',
          }
        );
      }
      return steps;
    },
  },
];

export const EXTRA_SELECT_CASE_EXAMPLES: CodeExample[] = [
  {
    id: 'traffic-light',
    title: 'Κωδικός Φαναριού',
    summary: 'Αντιστοίχιση κωδικού (1, 2, 3) σε εντολή κυκλοφορίας με ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ για λάθος τιμή.',
    inputsSpec: [{ name: 'κ', min: 1, max: 5, step: 1 }],
    presets: [
      { label: 'κ = 1', values: { κ: 1 } },
      { label: 'κ = 2', values: { κ: 2 } },
      { label: 'κ = 3', values: { κ: 3 } },
      { label: 'κ = 5', values: { κ: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φανάρι_Κυκλοφορίας',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: κ',
      '  ΧΑΡΑΚΤΗΡΕΣ: μνμ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ κ',
      '  ΕΠΙΛΕΞΕ κ',
      '    ΠΕΡΙΠΤΩΣΗ 1',
      "      μνμ ← 'Στάση'",
      '    ΠΕΡΙΠΤΩΣΗ 2',
      "      μνμ ← 'Προσοχή'",
      '    ΠΕΡΙΠΤΩΣΗ 3',
      "      μνμ ← 'Πορεία'",
      '    ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ',
      "      μνμ ← 'Εκτός λειτουργίας'",
      '  ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ',
      '  ΓΡΑΨΕ μνμ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'select-case',
      input: 'ΔΙΑΒΑΣΕ κ',
      cond1: 'κ = 1',
      cond2: 'κ = 2',
      cond3: 'κ = 3',
      c1Label: '1',
      c1Box: "μνμ ← 'Στάση'",
      c2Label: '2',
      c2Box: "μνμ ← 'Προσοχή'",
      c3Label: '3',
      c3Box: "μνμ ← 'Πορεία'",
      c4Label: 'ΑΛΛΙΩΣ',
      c4Box: "μνμ ← 'Εκτός λειτ.'",
      out: 'ΓΡΑΨΕ μνμ',
    },
    buildSteps: ({ κ = 1 }) => {
      const code = Math.trunc(κ);
      const c1 = code === 1;
      const c2 = !c1 && code === 2;
      const c3 = !c1 && !c2 && code === 3;
      const val = c1 ? 'Στάση' : c2 ? 'Προσοχή' : c3 ? 'Πορεία' : 'Εκτός λειτουργίας';

      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[148, 26]],
          vars: { κ: '—', μνμ: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: κ = ${code}`,
          path: [[148, 26], [148, 90]],
          vars: { κ: code, μνμ: '—' },
          outputs: [],
          explanation: `Διαβάζεται ο κωδικός φαναριού κ = ${code}.`,
        },
        {
          lineIndex: 7,
          stateKind: c1 ? 'true' : 'false',
          activeNodeId: 'node-cond1',
          condLabel: c1 ? '1η Περίπτωση: ΑΛΗΘΗΣ' : '1η Περίπτωση: ΨΕΥΔΗΣ',
          path: [[148, 90], [148, 176]],
          vars: { κ: code, μνμ: '—' },
          outputs: [],
          explanation: `1ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 1): κ = 1 (${code} = 1) → ${c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
        },
      ];

      if (c1) {
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-c1',
          condLabel: `μνμ ← '${val}'`,
          path: [[148, 176], [362, 176]],
          vars: { κ: code, μνμ: val },
          outputs: [],
          explanation: `ΠΕΡΙΠΤΩΣΗ 1: Εκχωρείται '${val}' και οι επόμενες περιπτώσεις παρακάμπτονται.`,
        });
        steps.push({
          lineIndex: 16,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: '${val}'`,
          path: [[362, 176], [474, 176], [474, 520], [148, 520], [148, 558]],
          vars: { κ: code, μνμ: val },
          outputs: [val],
          explanation: `Μετά το ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ εκτυπώνεται '${val}'.`,
        });
      } else {
        steps.push({
          lineIndex: 9,
          stateKind: c2 ? 'true' : 'false',
          activeNodeId: 'node-cond2',
          condLabel: c2 ? '2η Περίπτωση: ΑΛΗΘΗΣ' : '2η Περίπτωση: ΨΕΥΔΗΣ',
          path: [[148, 176], [148, 282]],
          vars: { κ: code, μνμ: '—' },
          outputs: [],
          explanation: `2ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 2): κ = 2 (${code} = 2) → ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
        });

        if (c2) {
          steps.push({
            lineIndex: 10,
            stateKind: 'true',
            activeNodeId: 'node-c2',
            condLabel: `μνμ ← '${val}'`,
            path: [[148, 282], [362, 282]],
            vars: { κ: code, μνμ: val },
            outputs: [],
            explanation: `ΠΕΡΙΠΤΩΣΗ 2: Εκχωρείται '${val}'.`,
          });
          steps.push({
            lineIndex: 16,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: '${val}'`,
            path: [[362, 282], [474, 282], [474, 520], [148, 520], [148, 558]],
            vars: { κ: code, μνμ: val },
            outputs: [val],
            explanation: `Μετά το ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ εκτυπώνεται '${val}'.`,
          });
        } else {
          steps.push({
            lineIndex: 11,
            stateKind: c3 ? 'true' : 'false',
            activeNodeId: 'node-cond3',
            condLabel: c3 ? '3η Περίπτωση: ΑΛΗΘΗΣ' : '3η Περίπτωση: ΨΕΥΔΗΣ',
            path: [[148, 282], [148, 388]],
            vars: { κ: code, μνμ: '—' },
            outputs: [],
            explanation: `3ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 3): κ = 3 (${code} = 3) → ${c3 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στο ΑΛΛΙΩΣ)'}.`,
          });

          if (c3) {
            steps.push({
              lineIndex: 12,
              stateKind: 'true',
              activeNodeId: 'node-c3',
              condLabel: `μνμ ← '${val}'`,
              path: [[148, 388], [362, 388]],
              vars: { κ: code, μνμ: val },
              outputs: [],
              explanation: `ΠΕΡΙΠΤΩΣΗ 3: Εκχωρείται '${val}'.`,
            });
            steps.push({
              lineIndex: 16,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: `Έξοδος: '${val}'`,
              path: [[362, 388], [474, 388], [474, 520], [148, 520], [148, 558]],
              vars: { κ: code, μνμ: val },
              outputs: [val],
              explanation: `Μετά το ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ εκτυπώνεται '${val}'.`,
            });
          } else {
            steps.push({
              lineIndex: 14,
              stateKind: 'false',
              activeNodeId: 'node-c4',
              condLabel: `μνμ ← '${val}'`,
              path: [[148, 388], [148, 478]],
              vars: { κ: code, μνμ: val },
              outputs: [],
              explanation: `ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ: Εκχωρείται '${val}'.`,
            });
            steps.push({
              lineIndex: 16,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: `Έξοδος: '${val}'`,
              path: [[148, 478], [148, 558]],
              vars: { κ: code, μνμ: val },
              outputs: [val],
              explanation: `Μετά το ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ εκτυπώνεται '${val}'.`,
            });
          }
        }
      }

      steps.push({
        lineIndex: 17,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'Τέλος προγράμματος',
        path: [[148, 558], [148, 616]],
        vars: { κ: code, μνμ: val },
        outputs: [val],
        explanation: 'Τέλος προγράμματος.',
      });

      return steps;
    },
  },
  {
    id: 'atm-menu',
    title: 'Μενού Επιλογών ATM',
    summary: 'Κλασικό μενού επιλογών 1-3 σε τράπεζα με ασφαλή διαχείριση άκυρου κωδικού.',
    inputsSpec: [{ name: 'επ', min: 1, max: 5, step: 1 }],
    presets: [
      { label: 'επ = 1', values: { επ: 1 } },
      { label: 'επ = 2', values: { επ: 2 } },
      { label: 'επ = 3', values: { επ: 3 } },
      { label: 'επ = 4', values: { επ: 4 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Μενού_ATM',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: επ',
      '  ΧΑΡΑΚΤΗΡΕΣ: εν',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ επ',
      '  ΕΠΙΛΕΞΕ επ',
      '    ΠΕΡΙΠΤΩΣΗ 1',
      "      εν ← 'Υπόλοιπο'",
      '    ΠΕΡΙΠΤΩΣΗ 2',
      "      εν ← 'Ανάληψη'",
      '    ΠΕΡΙΠΤΩΣΗ 3',
      "      εν ← 'Κατάθεση'",
      '    ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ',
      "      εν ← 'Άκυρη επιλογή'",
      '  ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ',
      '  ΓΡΑΨΕ εν',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'select-case',
      input: 'ΔΙΑΒΑΣΕ επ',
      cond1: 'επ = 1',
      cond2: 'επ = 2',
      cond3: 'επ = 3',
      c1Label: '1',
      c1Box: "εν ← 'Υπόλοιπο'",
      c2Label: '2',
      c2Box: "εν ← 'Ανάληψη'",
      c3Label: '3',
      c3Box: "εν ← 'Κατάθεση'",
      c4Label: 'ΑΛΛΙΩΣ',
      c4Box: "εν ← 'Άκυρη επιλογή'",
      out: 'ΓΡΑΨΕ εν',
    },
    buildSteps: ({ επ = 2 }) => {
      const ch = Math.trunc(επ);
      const c1 = ch === 1;
      const c2 = !c1 && ch === 2;
      const c3 = !c1 && !c2 && ch === 3;
      const val = c1 ? 'Υπόλοιπο' : c2 ? 'Ανάληψη' : c3 ? 'Κατάθεση' : 'Άκυρη επιλογή';

      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[148, 26]],
          vars: { επ: '—', εν: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: επ = ${ch}`,
          path: [[148, 26], [148, 90]],
          vars: { επ: ch, εν: '—' },
          outputs: [],
          explanation: `Ο χρήστης πληκτρολόγησε επ = ${ch}.`,
        },
        {
          lineIndex: 7,
          stateKind: c1 ? 'true' : 'false',
          activeNodeId: 'node-cond1',
          condLabel: c1 ? '1η Περίπτωση: ΑΛΗΘΗΣ' : '1η Περίπτωση: ΨΕΥΔΗΣ',
          path: [[148, 90], [148, 176]],
          vars: { επ: ch, εν: '—' },
          outputs: [],
          explanation: `1ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 1): επ = 1 (${ch} = 1) → ${c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
        },
      ];

      if (c1) {
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-c1',
          condLabel: `εν ← '${val}'`,
          path: [[148, 176], [362, 176]],
          vars: { επ: ch, εν: val },
          outputs: [],
          explanation: `Εκχωρείται η ενέργεια '${val}' και παρακάμπτονται οι υπόλοιπες περιπτώσεις.`,
        });
        steps.push({
          lineIndex: 16,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: '${val}'`,
          path: [[362, 176], [474, 176], [474, 520], [148, 520], [148, 558]],
          vars: { επ: ch, εν: val },
          outputs: [val],
          explanation: `Εκτυπώνεται στην οθόνη '${val}'.`,
        });
      } else {
        steps.push({
          lineIndex: 9,
          stateKind: c2 ? 'true' : 'false',
          activeNodeId: 'node-cond2',
          condLabel: c2 ? '2η Περίπτωση: ΑΛΗΘΗΣ' : '2η Περίπτωση: ΨΕΥΔΗΣ',
          path: [[148, 176], [148, 282]],
          vars: { επ: ch, εν: '—' },
          outputs: [],
          explanation: `2ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 2): επ = 2 (${ch} = 2) → ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
        });

        if (c2) {
          steps.push({
            lineIndex: 10,
            stateKind: 'true',
            activeNodeId: 'node-c2',
            condLabel: `εν ← '${val}'`,
            path: [[148, 282], [362, 282]],
            vars: { επ: ch, εν: val },
            outputs: [],
            explanation: `Εκχωρείται η ενέργεια '${val}'.`,
          });
          steps.push({
            lineIndex: 16,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: '${val}'`,
            path: [[362, 282], [474, 282], [474, 520], [148, 520], [148, 558]],
            vars: { επ: ch, εν: val },
            outputs: [val],
            explanation: `Εκτυπώνεται στην οθόνη '${val}'.`,
          });
        } else {
          steps.push({
            lineIndex: 11,
            stateKind: c3 ? 'true' : 'false',
            activeNodeId: 'node-cond3',
            condLabel: c3 ? '3η Περίπτωση: ΑΛΗΘΗΣ' : '3η Περίπτωση: ΨΕΥΔΗΣ',
            path: [[148, 282], [148, 388]],
            vars: { επ: ch, εν: '—' },
            outputs: [],
            explanation: `3ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 3): επ = 3 (${ch} = 3) → ${c3 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στο ΑΛΛΙΩΣ)'}.`,
          });

          if (c3) {
            steps.push({
              lineIndex: 12,
              stateKind: 'true',
              activeNodeId: 'node-c3',
              condLabel: `εν ← '${val}'`,
              path: [[148, 388], [362, 388]],
              vars: { επ: ch, εν: val },
              outputs: [],
              explanation: `Εκχωρείται η ενέργεια '${val}'.`,
            });
            steps.push({
              lineIndex: 16,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: `Έξοδος: '${val}'`,
              path: [[362, 388], [474, 388], [474, 520], [148, 520], [148, 558]],
              vars: { επ: ch, εν: val },
              outputs: [val],
              explanation: `Εκτυπώνεται στην οθόνη '${val}'.`,
            });
          } else {
            steps.push({
              lineIndex: 14,
              stateKind: 'false',
              activeNodeId: 'node-c4',
              condLabel: `εν ← '${val}'`,
              path: [[148, 388], [148, 478]],
              vars: { επ: ch, εν: val },
              outputs: [],
              explanation: `ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ: Εκχωρείται '${val}'.`,
            });
            steps.push({
              lineIndex: 16,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: `Έξοδος: '${val}'`,
              path: [[148, 478], [148, 558]],
              vars: { επ: ch, εν: val },
              outputs: [val],
              explanation: `Εκτυπώνεται στην οθόνη '${val}'.`,
            });
          }
        }
      }

      steps.push({
        lineIndex: 17,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'Τέλος προγράμματος',
        path: [[148, 558], [148, 616]],
        vars: { επ: ch, εν: val },
        outputs: [val],
        explanation: 'Τέλος προγράμματος.',
      });

      return steps;
    },
  },
  {
    id: 'parcel-zone',
    title: 'Ζώνες Απόστασης (km)',
    summary: 'Μικτή σύνταξη ΕΠΙΛΕΞΕ με εύρος (1..20, 21..100) και συγκριτικό τελεστή (> 100).',
    inputsSpec: [{ name: 'χλμ', min: 0, max: 300, step: 5 }],
    presets: [
      { label: 'χλμ = 12', values: { χλμ: 12 } },
      { label: 'χλμ = 65', values: { χλμ: 65 } },
      { label: 'χλμ = 180', values: { χλμ: 180 } },
      { label: 'χλμ = 0', values: { χλμ: 0 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ζώνες_Αποστολής',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: χλμ, κόστος',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ χλμ',
      '  ΕΠΙΛΕΞΕ χλμ',
      '    ΠΕΡΙΠΤΩΣΗ 1..20',
      '      κόστος ← 3',
      '    ΠΕΡΙΠΤΩΣΗ 21..100',
      '      κόστος ← 7',
      '    ΠΕΡΙΠΤΩΣΗ > 100',
      '      κόστος ← 12',
      '    ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ',
      '      κόστος ← 0',
      '  ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ',
      '  ΓΡΑΨΕ κόστος',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'select-case',
      input: 'ΔΙΑΒΑΣΕ χλμ',
      cond1: 'χλμ >= 1 ΚΑΙ\nχλμ <= 20',
      cond2: 'χλμ >= 21 ΚΑΙ\nχλμ <= 100',
      cond3: 'χλμ > 100',
      c1Label: '1..20',
      c1Box: 'κόστος ← 3',
      c2Label: '21..100',
      c2Box: 'κόστος ← 7',
      c3Label: '> 100',
      c3Box: 'κόστος ← 12',
      c4Label: 'ΑΛΛΙΩΣ',
      c4Box: 'κόστος ← 0',
      out: 'ΓΡΑΨΕ κόστος',
    },
    buildSteps: ({ χλμ = 65 }) => {
      const km = Math.trunc(χλμ);
      const c1 = km >= 1 && km <= 20;
      const c2 = !c1 && km >= 21 && km <= 100;
      const c3 = !c1 && !c2 && km > 100;
      const val = c1 ? 3 : c2 ? 7 : c3 ? 12 : 0;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[148, 26]],
          vars: { χλμ: '—', κόστος: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: χλμ = ${km}`,
          path: [[148, 26], [148, 90]],
          vars: { χλμ: km, κόστος: '—' },
          outputs: [],
          explanation: `Διαβάζεται η απόσταση χλμ = ${km}.`,
        },
        {
          lineIndex: 6,
          stateKind: c1 ? 'true' : 'false',
          activeNodeId: 'node-cond1',
          condLabel: c1 ? '1η Περίπτωση: ΑΛΗΘΗΣ' : '1η Περίπτωση: ΨΕΥΔΗΣ',
          path: [[148, 90], [148, 176]],
          vars: { χλμ: km, κόστος: '—' },
          outputs: [],
          explanation: `1ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 1..20): ${km} στο [1, 20] → ${c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
        },
      ];

      if (c1) {
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-c1',
          condLabel: `κόστος ← ${val}€`,
          path: [[148, 176], [362, 176]],
          vars: { χλμ: km, κόστος: val },
          outputs: [],
          explanation: `Εκχωρείται το κόστος της ζώνης: ${val}€.`,
        });
        steps.push({
          lineIndex: 15,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${val}`,
          path: [[362, 176], [474, 176], [474, 520], [148, 520], [148, 558]],
          vars: { χλμ: km, κόστος: val },
          outputs: [`${val}`],
          explanation: `Εκτυπώνεται το κόστος ${val}€.`,
        });
      } else {
        steps.push({
          lineIndex: 8,
          stateKind: c2 ? 'true' : 'false',
          activeNodeId: 'node-cond2',
          condLabel: c2 ? '2η Περίπτωση: ΑΛΗΘΗΣ' : '2η Περίπτωση: ΨΕΥΔΗΣ',
          path: [[148, 176], [148, 282]],
          vars: { χλμ: km, κόστος: '—' },
          outputs: [],
          explanation: `2ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 21..100): ${km} στο [21, 100] → ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
        });

        if (c2) {
          steps.push({
            lineIndex: 9,
            stateKind: 'true',
            activeNodeId: 'node-c2',
            condLabel: `κόστος ← ${val}€`,
            path: [[148, 282], [362, 282]],
            vars: { χλμ: km, κόστος: val },
            outputs: [],
            explanation: `Εκχωρείται το κόστος της ζώνης: ${val}€.`,
          });
          steps.push({
            lineIndex: 15,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: ${val}`,
            path: [[362, 282], [474, 282], [474, 520], [148, 520], [148, 558]],
            vars: { χλμ: km, κόστος: val },
            outputs: [`${val}`],
            explanation: `Εκτυπώνεται το κόστος ${val}€.`,
          });
        } else {
          steps.push({
            lineIndex: 10,
            stateKind: c3 ? 'true' : 'false',
            activeNodeId: 'node-cond3',
            condLabel: c3 ? '3η Περίπτωση: ΑΛΗΘΗΣ' : '3η Περίπτωση: ΨΕΥΔΗΣ',
            path: [[148, 282], [148, 388]],
            vars: { χλμ: km, κόστος: '—' },
            outputs: [],
            explanation: `3ος έλεγχος (ΠΕΡΙΠΤΩΣΗ > 100): ${km} > 100 → ${c3 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στο ΑΛΛΙΩΣ)'}.`,
          });

          if (c3) {
            steps.push({
              lineIndex: 11,
              stateKind: 'true',
              activeNodeId: 'node-c3',
              condLabel: `κόστος ← ${val}€`,
              path: [[148, 388], [362, 388]],
              vars: { χλμ: km, κόστος: val },
              outputs: [],
              explanation: `Εκχωρείται το κόστος της ζώνης: ${val}€.`,
            });
            steps.push({
              lineIndex: 15,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: `Έξοδος: ${val}`,
              path: [[362, 388], [474, 388], [474, 520], [148, 520], [148, 558]],
              vars: { χλμ: km, κόστος: val },
              outputs: [`${val}`],
              explanation: `Εκτυπώνεται το κόστος ${val}€.`,
            });
          } else {
            steps.push({
              lineIndex: 13,
              stateKind: 'false',
              activeNodeId: 'node-c4',
              condLabel: `κόστος ← ${val}€`,
              path: [[148, 388], [148, 478]],
              vars: { χλμ: km, κόστος: val },
              outputs: [],
              explanation: `ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ: Εκχωρείται ${val}€.`,
            });
            steps.push({
              lineIndex: 15,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: `Έξοδος: ${val}`,
              path: [[148, 478], [148, 558]],
              vars: { χλμ: km, κόστος: val },
              outputs: [`${val}`],
              explanation: `Εκτυπώνεται το κόστος ${val}€.`,
            });
          }
        }
      }

      steps.push({
        lineIndex: 16,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'Τέλος προγράμματος',
        path: [[148, 558], [148, 616]],
        vars: { χλμ: km, κόστος: val },
        outputs: [`${val}`],
        explanation: 'Τέλος προγράμματος.',
      });

      return steps;
    },
  },
  {
    id: 'age-group',
    title: 'Κατηγορία Ηλικίας',
    summary: 'Ταξινόμηση ηλικίας σε 4 ομάδες με ΕΠΙΛΕΞΕ (συγκριτικός τελεστής και εύρη τιμών).',
    inputsSpec: [{ name: 'ηλ', min: 1, max: 90, step: 1 }],
    presets: [
      { label: 'ηλ = 9', values: { ηλ: 9 } },
      { label: 'ηλ = 16', values: { ηλ: 16 } },
      { label: 'ηλ = 34', values: { ηλ: 34 } },
      { label: 'ηλ = 70', values: { ηλ: 70 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Κατηγορία_Ηλικίας',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ηλ',
      '  ΧΑΡΑΚΤΗΡΕΣ: κατ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ ηλ',
      '  ΕΠΙΛΕΞΕ ηλ',
      '    ΠΕΡΙΠΤΩΣΗ < 12',
      "      κατ ← 'Παιδί'",
      '    ΠΕΡΙΠΤΩΣΗ 12..17',
      "      κατ ← 'Έφηβος'",
      '    ΠΕΡΙΠΤΩΣΗ 18..64',
      "      κατ ← 'Ενήλικας'",
      '    ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ',
      "      κατ ← 'Συνταξιούχος'",
      '  ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ',
      '  ΓΡΑΨΕ κατ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'select-case',
      input: 'ΔΙΑΒΑΣΕ ηλ',
      cond1: 'ηλ < 12',
      cond2: 'ηλ >= 12 ΚΑΙ\nηλ <= 17',
      cond3: 'ηλ >= 18 ΚΑΙ\nηλ <= 64',
      c1Label: '< 12',
      c1Box: "κατ ← 'Παιδί'",
      c2Label: '12..17',
      c2Box: "κατ ← 'Έφηβος'",
      c3Label: '18..64',
      c3Box: "κατ ← 'Ενήλικας'",
      c4Label: 'ΑΛΛΙΩΣ',
      c4Box: "κατ ← 'Συνταξιούχος'",
      out: 'ΓΡΑΨΕ κατ',
    },
    buildSteps: ({ ηλ = 16 }) => {
      const age = Math.trunc(ηλ);
      const c1 = age < 12;
      const c2 = !c1 && age >= 12 && age <= 17;
      const c3 = !c1 && !c2 && age >= 18 && age <= 64;
      const val = c1 ? 'Παιδί' : c2 ? 'Έφηβος' : c3 ? 'Ενήλικας' : 'Συνταξιούχος';

      const steps: SimStep[] = [
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[148, 26]],
          vars: { ηλ: '—', κατ: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 5,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: ηλ = ${age}`,
          path: [[148, 26], [148, 90]],
          vars: { ηλ: age, κατ: '—' },
          outputs: [],
          explanation: `Διαβάζεται η ηλικία ηλ = ${age}.`,
        },
        {
          lineIndex: 7,
          stateKind: c1 ? 'true' : 'false',
          activeNodeId: 'node-cond1',
          condLabel: c1 ? '1η Περίπτωση: ΑΛΗΘΗΣ' : '1η Περίπτωση: ΨΕΥΔΗΣ',
          path: [[148, 90], [148, 176]],
          vars: { ηλ: age, κατ: '—' },
          outputs: [],
          explanation: `1ος έλεγχος (ΠΕΡΙΠΤΩΣΗ < 12): ${age} < 12 → ${c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
        },
      ];

      if (c1) {
        steps.push({
          lineIndex: 8,
          stateKind: 'true',
          activeNodeId: 'node-c1',
          condLabel: `κατ ← '${val}'`,
          path: [[148, 176], [362, 176]],
          vars: { ηλ: age, κατ: val },
          outputs: [],
          explanation: `Εκχωρείται '${val}'.`,
        });
        steps.push({
          lineIndex: 16,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: '${val}'`,
          path: [[362, 176], [474, 176], [474, 520], [148, 520], [148, 558]],
          vars: { ηλ: age, κατ: val },
          outputs: [val],
          explanation: `Εκτυπώνεται '${val}'.`,
        });
      } else {
        steps.push({
          lineIndex: 9,
          stateKind: c2 ? 'true' : 'false',
          activeNodeId: 'node-cond2',
          condLabel: c2 ? '2η Περίπτωση: ΑΛΗΘΗΣ' : '2η Περίπτωση: ΨΕΥΔΗΣ',
          path: [[148, 176], [148, 282]],
          vars: { ηλ: age, κατ: '—' },
          outputs: [],
          explanation: `2ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 12..17): ${age} στο [12, 17] → ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
        });

        if (c2) {
          steps.push({
            lineIndex: 10,
            stateKind: 'true',
            activeNodeId: 'node-c2',
            condLabel: `κατ ← '${val}'`,
            path: [[148, 282], [362, 282]],
            vars: { ηλ: age, κατ: val },
            outputs: [],
            explanation: `Εκχωρείται '${val}'.`,
          });
          steps.push({
            lineIndex: 16,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: '${val}'`,
            path: [[362, 282], [474, 282], [474, 520], [148, 520], [148, 558]],
            vars: { ηλ: age, κατ: val },
            outputs: [val],
            explanation: `Εκτυπώνεται '${val}'.`,
          });
        } else {
          steps.push({
            lineIndex: 11,
            stateKind: c3 ? 'true' : 'false',
            activeNodeId: 'node-cond3',
            condLabel: c3 ? '3η Περίπτωση: ΑΛΗΘΗΣ' : '3η Περίπτωση: ΨΕΥΔΗΣ',
            path: [[148, 282], [148, 388]],
            vars: { ηλ: age, κατ: '—' },
            outputs: [],
            explanation: `3ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 18..64): ${age} στο [18, 64] → ${c3 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στο ΑΛΛΙΩΣ)'}.`,
          });

          if (c3) {
            steps.push({
              lineIndex: 12,
              stateKind: 'true',
              activeNodeId: 'node-c3',
              condLabel: `κατ ← '${val}'`,
              path: [[148, 388], [362, 388]],
              vars: { ηλ: age, κατ: val },
              outputs: [],
              explanation: `Εκχωρείται '${val}'.`,
            });
            steps.push({
              lineIndex: 16,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: `Έξοδος: '${val}'`,
              path: [[362, 388], [474, 388], [474, 520], [148, 520], [148, 558]],
              vars: { ηλ: age, κατ: val },
              outputs: [val],
              explanation: `Εκτυπώνεται '${val}'.`,
            });
          } else {
            steps.push({
              lineIndex: 14,
              stateKind: 'false',
              activeNodeId: 'node-c4',
              condLabel: `κατ ← '${val}'`,
              path: [[148, 388], [148, 478]],
              vars: { ηλ: age, κατ: val },
              outputs: [],
              explanation: `ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ: Εκχωρείται '${val}'.`,
            });
            steps.push({
              lineIndex: 16,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: `Έξοδος: '${val}'`,
              path: [[148, 478], [148, 558]],
              vars: { ηλ: age, κατ: val },
              outputs: [val],
              explanation: `Εκτυπώνεται '${val}'.`,
            });
          }
        }
      }

      steps.push({
        lineIndex: 17,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'Τέλος προγράμματος',
        path: [[148, 558], [148, 616]],
        vars: { ηλ: age, κατ: val },
        outputs: [val],
        explanation: 'Τέλος προγράμματος.',
      });

      return steps;
    },
  },
  {
    id: 'podium-prize',
    title: 'Βραβείο Διαγωνισμού',
    summary: 'Χρηματικό έπαθλο ανάλογα με τη θέση (1η, 2η, 3η) ή 0€ για τις υπόλοιπες θέσεις.',
    inputsSpec: [{ name: 'θ', min: 1, max: 10, step: 1 }],
    presets: [
      { label: 'θ = 1', values: { θ: 1 } },
      { label: 'θ = 2', values: { θ: 2 } },
      { label: 'θ = 3', values: { θ: 3 } },
      { label: 'θ = 6', values: { θ: 6 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έπαθλο_Διαγωνισμού',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: θ, έπ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ θ',
      '  ΕΠΙΛΕΞΕ θ',
      '    ΠΕΡΙΠΤΩΣΗ 1',
      '      έπ ← 500',
      '    ΠΕΡΙΠΤΩΣΗ 2',
      '      έπ ← 300',
      '    ΠΕΡΙΠΤΩΣΗ 3',
      '      έπ ← 150',
      '    ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ',
      '      έπ ← 0',
      '  ΤΕΛΟΣ_ΕΠΙΛΟΓΩΝ',
      '  ΓΡΑΨΕ έπ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: {
      kind: 'select-case',
      input: 'ΔΙΑΒΑΣΕ θ',
      cond1: 'θ = 1',
      cond2: 'θ = 2',
      cond3: 'θ = 3',
      c1Label: '1',
      c1Box: 'έπ ← 500',
      c2Label: '2',
      c2Box: 'έπ ← 300',
      c3Label: '3',
      c3Box: 'έπ ← 150',
      c4Label: 'ΑΛΛΙΩΣ',
      c4Box: 'έπ ← 0',
      out: 'ΓΡΑΨΕ έπ',
    },
    buildSteps: ({ θ = 1 }) => {
      const pos = Math.trunc(θ);
      const c1 = pos === 1;
      const c2 = !c1 && pos === 2;
      const c3 = !c1 && !c2 && pos === 3;
      const val = c1 ? 500 : c2 ? 300 : c3 ? 150 : 0;

      const steps: SimStep[] = [
        {
          lineIndex: 3,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Εκκίνηση προγράμματος',
          path: [[148, 26]],
          vars: { θ: '—', έπ: '—' },
          outputs: [],
          explanation: 'Εκκίνηση από την ΑΡΧΗ.',
        },
        {
          lineIndex: 4,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: `Είσοδος: θ = ${pos}η θέση`,
          path: [[148, 26], [148, 90]],
          vars: { θ: pos, έπ: '—' },
          outputs: [],
          explanation: `Διαβάζεται η θέση κατάταξης θ = ${pos}.`,
        },
        {
          lineIndex: 6,
          stateKind: c1 ? 'true' : 'false',
          activeNodeId: 'node-cond1',
          condLabel: c1 ? '1η Περίπτωση: ΑΛΗΘΗΣ' : '1η Περίπτωση: ΨΕΥΔΗΣ',
          path: [[148, 90], [148, 176]],
          vars: { θ: pos, έπ: '—' },
          outputs: [],
          explanation: `1ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 1): θ = 1 (${pos} = 1) → ${c1 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
        },
      ];

      if (c1) {
        steps.push({
          lineIndex: 7,
          stateKind: 'true',
          activeNodeId: 'node-c1',
          condLabel: `έπ ← ${val}€`,
          path: [[148, 176], [362, 176]],
          vars: { θ: pos, έπ: val },
          outputs: [],
          explanation: `Εκχωρείται το έπαθλο: ${val}€.`,
        });
        steps.push({
          lineIndex: 15,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: `Έξοδος: ${val}`,
          path: [[362, 176], [474, 176], [474, 520], [148, 520], [148, 558]],
          vars: { θ: pos, έπ: val },
          outputs: [`${val}`],
          explanation: `Εκτυπώνεται το έπαθλο ${val}€.`,
        });
      } else {
        steps.push({
          lineIndex: 8,
          stateKind: c2 ? 'true' : 'false',
          activeNodeId: 'node-cond2',
          condLabel: c2 ? '2η Περίπτωση: ΑΛΗΘΗΣ' : '2η Περίπτωση: ΨΕΥΔΗΣ',
          path: [[148, 176], [148, 282]],
          vars: { θ: pos, έπ: '—' },
          outputs: [],
          explanation: `2ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 2): θ = 2 (${pos} = 2) → ${c2 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
        });

        if (c2) {
          steps.push({
            lineIndex: 9,
            stateKind: 'true',
            activeNodeId: 'node-c2',
            condLabel: `έπ ← ${val}€`,
            path: [[148, 282], [362, 282]],
            vars: { θ: pos, έπ: val },
            outputs: [],
            explanation: `Εκχωρείται το έπαθλο: ${val}€.`,
          });
          steps.push({
            lineIndex: 15,
            stateKind: 'neutral',
            activeNodeId: 'node-out',
            condLabel: `Έξοδος: ${val}`,
            path: [[362, 282], [474, 282], [474, 520], [148, 520], [148, 558]],
            vars: { θ: pos, έπ: val },
            outputs: [`${val}`],
            explanation: `Εκτυπώνεται το έπαθλο ${val}€.`,
          });
        } else {
          steps.push({
            lineIndex: 10,
            stateKind: c3 ? 'true' : 'false',
            activeNodeId: 'node-cond3',
            condLabel: c3 ? '3η Περίπτωση: ΑΛΗΘΗΣ' : '3η Περίπτωση: ΨΕΥΔΗΣ',
            path: [[148, 282], [148, 388]],
            vars: { θ: pos, έπ: '—' },
            outputs: [],
            explanation: `3ος έλεγχος (ΠΕΡΙΠΤΩΣΗ 3): θ = 3 (${pos} = 3) → ${c3 ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στο ΑΛΛΙΩΣ)'}.`,
          });

          if (c3) {
            steps.push({
              lineIndex: 11,
              stateKind: 'true',
              activeNodeId: 'node-c3',
              condLabel: `έπ ← ${val}€`,
              path: [[148, 388], [362, 388]],
              vars: { θ: pos, έπ: val },
              outputs: [],
              explanation: `Εκχωρείται το έπαθλο: ${val}€.`,
            });
            steps.push({
              lineIndex: 15,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: `Έξοδος: ${val}`,
              path: [[362, 388], [474, 388], [474, 520], [148, 520], [148, 558]],
              vars: { θ: pos, έπ: val },
              outputs: [`${val}`],
              explanation: `Εκτυπώνεται το έπαθλο ${val}€.`,
            });
          } else {
            steps.push({
              lineIndex: 13,
              stateKind: 'false',
              activeNodeId: 'node-c4',
              condLabel: `έπ ← ${val}€`,
              path: [[148, 388], [148, 478]],
              vars: { θ: pos, έπ: val },
              outputs: [],
              explanation: `ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ: Εκχωρείται ${val}€.`,
            });
            steps.push({
              lineIndex: 15,
              stateKind: 'neutral',
              activeNodeId: 'node-out',
              condLabel: `Έξοδος: ${val}`,
              path: [[148, 478], [148, 558]],
              vars: { θ: pos, έπ: val },
              outputs: [`${val}`],
              explanation: `Εκτυπώνεται το έπαθλο ${val}€.`,
            });
          }
        }
      }

      steps.push({
        lineIndex: 16,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'Τέλος προγράμματος',
        path: [[148, 558], [148, 616]],
        vars: { θ: pos, έπ: val },
        outputs: [`${val}`],
        explanation: 'Τέλος προγράμματος.',
      });

      return steps;
    },
  },
];
