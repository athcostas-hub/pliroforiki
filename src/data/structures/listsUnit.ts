import type {
  CodeExample,
  DSListNode,
  DSListPointer,
  SimStep,
  UnitContent,
} from '../../types/aepp';

function makeListStep(params: {
  lineIndex: number;
  stateKind?: SimStep['stateKind'];
  condLabel: string;
  vars: Record<string, string | number>;
  outputs: string[];
  explanation: string;
  subtitle?: string;
  listNodes: DSListNode[];
  listPointers: DSListPointer[];
  isDoubly?: boolean;
  isCircular?: boolean;
  stats?: Array<{ label: string; value: string | number }>;
  statusText?: string;
}): SimStep {
  return {
    lineIndex: params.lineIndex,
    stateKind: params.stateKind ?? 'neutral',
    activeNodeId: 'node-list',
    condLabel: params.condLabel,
    path: [],
    vars: params.vars,
    outputs: params.outputs,
    explanation: params.explanation,
    dsState: {
      mode: 'list',
      subtitle: params.subtitle,
      listNodes: params.listNodes,
      listPointers: params.listPointers,
      isDoubly: params.isDoubly,
      isCircular: params.isCircular,
      stats: params.stats,
      statusText: params.statusText,
    },
  };
}

const LIST_EXAMPLES: CodeExample[] = [
  {
    id: 'list-traversal',
    title: 'Διάσχιση Συνδεδεμένης Λίστας',
    summary:
      'Σειριακή επίσκεψη όλων των κόμβων με βοηθητικό δείκτη p <- head χωρίς να χαθεί ο δείκτης head.',
    inputsSpec: [{ name: 'βάση', min: 1, max: 20, step: 1 }],
    presets: [
      { label: '[10, 20, 30, 40]', values: { βάση: 10 } },
      { label: '[5, 10, 15, 20]', values: { βάση: 5 } },
      { label: '[3, 6, 9, 12]', values: { βάση: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Διάσχιση_Λίστας',
      'ΑΡΧΗ',
      '  p <- head',
      '  ΟΣΟ p <> NIL ΕΠΑΝΑΛΑΒΕ',
      '    ΓΡΑΨΕ p^.δεδ',
      '    p <- p^.επόμ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'head', out: 'ΓΡΑΨΕ p^.δεδ' },
    buildSteps(values) {
      const base = Math.max(1, Math.min(20, Math.trunc(values.βάση ?? 10)));
      const vals = [1, 2, 3, 4].map((k) => k * base);
      const printed: string[] = [];

      const makeNodes = (activeIdx: number, visitedUntil: number): DSListNode[] =>
        vals.map((v, idx) => ({
          id: idx,
          value: v,
          status: idx === activeIdx ? 'active' : idx < visitedUntil ? 'highlight' : 'default',
        }));

      const steps: SimStep[] = [
        makeListStep({
          lineIndex: 2,
          condLabel: 'p <- head',
          vars: { head: vals[0], p: vals[0] },
          outputs: [],
          explanation: `p <- head: Ο δείκτης p δείχνει στον 1ο κόμβο (${vals[0]}). Ο head μένει σταθερός στην αρχή!`,
          subtitle: 'Μονά Συνδεδεμένη Λίστα',
          listNodes: makeNodes(0, 0),
          listPointers: [
            { label: 'head', nodeIndex: 0, tone: 'emerald' },
            { label: 'p', nodeIndex: 0, tone: 'sky' },
          ],
          stats: [{ label: 'Κόμβοι', value: vals.length }],
        }),
      ];

      vals.forEach((v, idx) => {
        printed.push(String(v));
        steps.push(
          makeListStep({
            lineIndex: 4,
            stateKind: 'true',
            condLabel: `Επίσκεψη: ${v}`,
            vars: { p: v },
            outputs: [...printed],
            explanation: `p <> NIL (Αληθής): ΓΡΑΨΕ p^.δεδ -> ${v}.`,
            subtitle: 'Μονά Συνδεδεμένη Λίστα',
            listNodes: makeNodes(idx, idx),
            listPointers: [
              { label: 'head', nodeIndex: 0, tone: 'emerald' },
              { label: 'p', nodeIndex: idx, tone: 'sky' },
            ],
            stats: [{ label: 'Εκτυπώθηκαν', value: `${idx + 1}/${vals.length}` }],
          })
        );

        const nextIdx = idx + 1;
        steps.push(
          makeListStep({
            lineIndex: 5,
            stateKind: nextIdx < vals.length ? 'neutral' : 'false',
            condLabel: nextIdx < vals.length ? `p <- ${vals[nextIdx]}` : 'p <- NIL',
            vars: { p: nextIdx < vals.length ? vals[nextIdx] : 'NIL' },
            outputs: [...printed],
            explanation:
              nextIdx < vals.length
                ? `p <- p^.επόμ: Ο δείκτης p μετακινείται στον κόμβο ${vals[nextIdx]}.`
                : 'p <- p^.επόμ: Ο p γίνεται NIL, οπότε ο βρόχος τερματίζει.',
            subtitle: 'Μονά Συνδεδεμένη Λίστα',
            listNodes: makeNodes(nextIdx, nextIdx),
            listPointers:
              nextIdx < vals.length
                ? [
                    { label: 'head', nodeIndex: 0, tone: 'emerald' },
                    { label: 'p', nodeIndex: nextIdx, tone: 'sky' },
                  ]
                : [{ label: 'head', nodeIndex: 0, tone: 'emerald' }],
            statusText: nextIdx >= vals.length ? 'p = NIL · Τέλος διάσχισης' : undefined,
          })
        );
      });

      return steps;
    },
  },
  {
    id: 'list-search',
    title: 'Αναζήτηση Τιμής στη Λίστα',
    summary:
      'Σάρωση κόμβων με ΟΣΟ (p <> NIL) ΚΑΙ (ΟΧΙ βρέθηκε) μέχρι να εντοπιστεί η τιμή-στόχος x.',
    inputsSpec: [{ name: 'x', min: 1, max: 60, step: 1 }],
    presets: [
      { label: 'x = 25 (υπάρχει)', values: { x: 25 } },
      { label: 'x = 40 (τέλος)', values: { x: 40 } },
      { label: 'x = 99 (λείπει)', values: { x: 99 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αναζήτηση_Λίστας',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ x',
      '  p <- head ; βρέθηκε <- ΨΕΥΔΗΣ',
      '  ΟΣΟ (p <> NIL) ΚΑΙ (ΟΧΙ βρέθηκε) ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ p^.δεδ = x ΤΟΤΕ',
      '      βρέθηκε <- ΑΛΗΘΗΣ',
      '    ΑΛΛΙΩΣ',
      '      p <- p^.επόμ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ βρέθηκε',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'ΔΙΑΒΑΣΕ x', out: 'ΓΡΑΨΕ βρέθηκε' },
    buildSteps(values) {
      const target = Math.trunc(values.x ?? 25);
      const vals = [12, 25, 31, 40];
      const steps: SimStep[] = [
        makeListStep({
          lineIndex: 3,
          condLabel: `Στόχος x = ${target}`,
          vars: { x: target, p: vals[0], βρέθηκε: 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: `p <- head (${vals[0]}) και βρέθηκε <- ΨΕΥΔΗΣ. Ξεκινά η αναζήτηση του ${target}.`,
          subtitle: `Αναζήτηση για x = ${target}`,
          listNodes: vals.map((v, i) => ({
            id: i,
            value: v,
            status: i === 0 ? 'active' : 'default',
          })),
          listPointers: [
            { label: 'head', nodeIndex: 0, tone: 'emerald' },
            { label: 'p', nodeIndex: 0, tone: 'sky' },
          ],
        }),
      ];

      let found = false;
      for (let i = 0; i < vals.length && !found; i += 1) {
        const v = vals[i];
        const match = v === target;
        if (match) found = true;

        steps.push(
          makeListStep({
            lineIndex: match ? 6 : 8,
            stateKind: match ? 'true' : 'false',
            condLabel: match ? `Βρέθηκε το ${v}!` : `${v} <> ${target}`,
            vars: { x: target, p: v, βρέθηκε: match ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
            outputs: [],
            explanation: match
              ? `p^.δεδ = ${target}: ΑΛΗΘΗΣ! Θέτουμε βρέθηκε <- ΑΛΗΘΗΣ και σταματάμε.`
              : `p^.δεδ = ${v} <> ${target}: ΨΕΥΔΗΣ, οπότε προχωράμε στον επόμενο (p <- p^.επόμ).`,
            subtitle: `Αναζήτηση για x = ${target}`,
            listNodes: vals.map((item, idx) => ({
              id: idx,
              value: item,
              status:
                idx === i
                  ? match
                    ? 'highlight'
                    : 'discarded'
                  : idx < i
                    ? 'discarded'
                    : 'default',
            })),
            listPointers: [
              { label: 'head', nodeIndex: 0, tone: 'emerald' },
              { label: 'p', nodeIndex: i, tone: match ? 'emerald' : 'sky' },
            ],
          })
        );
      }

      steps.push(
        makeListStep({
          lineIndex: 11,
          stateKind: found ? 'true' : 'false',
          condLabel: found ? 'Αποτέλεσμα: ΑΛΗΘΗΣ' : 'Αποτέλεσμα: ΨΕΥΔΗΣ',
          vars: { x: target, βρέθηκε: found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          outputs: [found ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'],
          explanation: found
            ? `ΓΡΑΨΕ βρέθηκε: Το στοιχείο ${target} εντοπίστηκε επιτυχώς.`
            : `p = NIL: Το στοιχείο ${target} δεν υπάρχει στη λίστα (ΨΕΥΔΗΣ).`,
          subtitle: `Αναζήτηση για x = ${target}`,
          listNodes: vals.map((item, idx) => ({
            id: idx,
            value: item,
            status: found && item === target ? 'highlight' : 'discarded',
          })),
          listPointers: [{ label: 'head', nodeIndex: 0, tone: 'emerald' }],
        })
      );

      return steps;
    },
  },
  {
    id: 'list-insert-head',
    title: 'Εισαγωγή Κόμβου στην Αρχή',
    summary:
      'Δημιουργία νέου κόμβου και σωστή σύνδεση στην κεφαλή (head) σε 2 βήματα: πρώτα νέος^.επόμ <- head, μετά head <- νέος.',
    inputsSpec: [{ name: 'νέο', min: 1, max: 99, step: 1 }],
    presets: [
      { label: 'νέο = 5', values: { νέο: 5 } },
      { label: 'νέο = 99', values: { νέο: 99 } },
      { label: 'νέο = 1', values: { νέο: 1 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Εισαγωγή_Αρχή',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ x',
      '  ΔΕΣΜΕΥΣΕ(νέος)',
      '  νέος^.δεδ <- x',
      '  νέος^.επόμ <- head',
      '  head <- νέος',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'ΔΙΑΒΑΣΕ x', out: 'head' },
    buildSteps(values) {
      const nv = Math.trunc(values.νέο ?? 5);
      const existing = [15, 28, 42];
      const baseNodes: DSListNode[] = existing.map((v, idx) => ({
        id: idx + 1,
        value: v,
        status: 'default',
      }));

      return [
        makeListStep({
          lineIndex: 2,
          condLabel: `Είσοδος x = ${nv}`,
          vars: { x: nv, head: 15 },
          outputs: [],
          explanation: `ΔΙΑΒΑΣΕ x (${nv}): Αρχική λίστα [15, 28, 42] με head -> 15.`,
          subtitle: 'Αρχική Λίστα',
          listNodes: baseNodes,
          listPointers: [{ label: 'head', nodeIndex: 0, tone: 'emerald' }],
        }),
        makeListStep({
          lineIndex: 4,
          stateKind: 'true',
          condLabel: `Δημιουργία Κόμβου ${nv}`,
          vars: { x: nv, νέος: nv, head: 15 },
          outputs: [],
          explanation: `ΔΕΣΜΕΥΣΕ(νέος) & νέος^.δεδ <- ${nv}: Ο νέος κόμβος δημιουργήθηκε στη μνήμη.`,
          subtitle: 'Βήμα 1: Δέσμευση νέου κόμβου',
          listNodes: [{ id: 0, value: nv, nextLabel: '?', status: 'insert' }, ...baseNodes],
          listPointers: [
            { label: 'νέος', nodeIndex: 0, tone: 'amber' },
            { label: 'head', nodeIndex: 1, tone: 'emerald' },
          ],
        }),
        makeListStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: 'νέος^.επόμ <- head',
          vars: { νέος: nv, 'νέος^.επόμ': 15, head: 15 },
          outputs: [],
          explanation: `Κρίσιμο βήμα! Πρώτα συνδέουμε νέος^.επόμ <- head (ώστε ο ${nv} να δείχνει στον 15 και να μη χαθεί η λίστα).`,
          subtitle: 'Βήμα 2: Σύνδεση με την παλιά κεφαλή',
          listNodes: [{ id: 0, value: nv, status: 'insert' }, ...baseNodes],
          listPointers: [
            { label: 'νέος', nodeIndex: 0, tone: 'amber' },
            { label: 'head', nodeIndex: 1, tone: 'emerald' },
          ],
        }),
        makeListStep({
          lineIndex: 6,
          stateKind: 'true',
          condLabel: 'head <- νέος',
          vars: { head: nv },
          outputs: [`[${nv}, 15, 28, 42]`],
          explanation: `head <- νέος: Τώρα ο head δείχνει στον ${nv}. Η εισαγωγή στην αρχή ολοκληρώθηκε σε χρόνο O(1)!`,
          subtitle: 'Τελική Λίστα',
          listNodes: [{ id: 0, value: nv, status: 'highlight' }, ...baseNodes],
          listPointers: [{ label: 'head', nodeIndex: 0, tone: 'emerald' }],
          stats: [{ label: 'Πολυπλοκότητα', value: 'O(1)' }],
        }),
      ];
    },
  },
  {
    id: 'list-insert-after',
    title: 'Εισαγωγή Ενδιάμεσα (μετά από prev)',
    summary:
      'Εισαγωγή νέου κόμβου αμέσως μετά τον κόμβο που δείχνει ο δείκτης prev, προσέχοντας τη σειρά των 2 δεικτών.',
    inputsSpec: [{ name: 'τιμή', min: 1, max: 99, step: 1 }],
    presets: [
      { label: 'τιμή = 22', values: { τιμή: 22 } },
      { label: 'τιμή = 25', values: { τιμή: 25 } },
      { label: 'τιμή = 18', values: { τιμή: 18 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Εισαγωγή_Ενδιάμεσα',
      'ΑΡΧΗ',
      '  prev <- head^.επόμ   ! δείχνει στο 20',
      '  ΔΕΣΜΕΥΣΕ(νέος)',
      '  νέος^.δεδ <- x',
      '  νέος^.επόμ <- prev^.επόμ',
      '  prev^.επόμ <- νέος',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'x', out: 'Λίστα' },
    buildSteps(values) {
      const nv = Math.trunc(values.τιμή ?? 22);
      const start = [10, 20, 30];

      return [
        makeListStep({
          lineIndex: 2,
          condLabel: 'Εντοπισμός prev (20)',
          vars: { head: 10, prev: 20 },
          outputs: [],
          explanation: 'Ο δείκτης prev δείχνει στον κόμβο 20. Θέλουμε να εισάγουμε ανάμεσα στο 20 και το 30.',
          listNodes: start.map((v, i) => ({
            id: i,
            value: v,
            status: i === 1 ? 'active' : 'default',
          })),
          listPointers: [
            { label: 'head', nodeIndex: 0, tone: 'emerald' },
            { label: 'prev', nodeIndex: 1, tone: 'sky' },
          ],
        }),
        makeListStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: 'νέος^.επόμ <- prev^.επόμ',
          vars: { νέος: nv, prev: 20, 'νέος^.επόμ': 30 },
          outputs: [],
          explanation: `Πρώτα ο νέος κόμβος (${nv}) δείχνει στον 30 (prev^.επόμ), πριν διακοπεί ο σύνδεσμος 20 -> 30.`,
          listNodes: [
            { id: 0, value: 10, status: 'default' },
            { id: 1, value: 20, status: 'active' },
            { id: 9, value: nv, status: 'insert' },
            { id: 2, value: 30, status: 'default' },
          ],
          listPointers: [
            { label: 'head', nodeIndex: 0, tone: 'emerald' },
            { label: 'prev', nodeIndex: 1, tone: 'sky' },
            { label: 'νέος', nodeIndex: 2, tone: 'amber' },
          ],
        }),
        makeListStep({
          lineIndex: 6,
          stateKind: 'true',
          condLabel: 'prev^.επόμ <- νέος',
          vars: { head: 10, 'prev^.επόμ': nv },
          outputs: [`[10, 20, ${nv}, 30]`],
          explanation: `prev^.επόμ <- νέος: Τώρα ο 20 δείχνει στον ${nv} και ο ${nv} στον 30. Η λίστα έγινε [10, 20, ${nv}, 30]!`,
          listNodes: [
            { id: 0, value: 10, status: 'default' },
            { id: 1, value: 20, status: 'default' },
            { id: 9, value: nv, status: 'highlight' },
            { id: 2, value: 30, status: 'default' },
          ],
          listPointers: [
            { label: 'head', nodeIndex: 0, tone: 'emerald' },
            { label: 'νέος', nodeIndex: 2, tone: 'emerald' },
          ],
        }),
      ];
    },
  },
  {
    id: 'list-delete-head',
    title: 'Διαγραφή Πρώτου Κόμβου',
    summary:
      'Ασφαλής διαγραφή της κεφαλής (head): αποθήκευση σε temp, μετακίνηση head <- head^.επόμ, και ΑΠΕΛΕΥΘΕΡΩΣΕ(temp).',
    inputsSpec: [{ name: 'κεφ', min: 1, max: 50, step: 1 }],
    presets: [
      { label: 'head = 12', values: { κεφ: 12 } },
      { label: 'head = 7', values: { κεφ: 7 } },
      { label: 'head = 35', values: { κεφ: 35 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Διαγραφή_Αρχής',
      'ΑΡΧΗ',
      '  ΑΝ head <> NIL ΤΟΤΕ',
      '    temp <- head',
      '    head <- head^.επόμ',
      '    ΑΠΕΛΕΥΘΕΡΩΣΕ(temp)',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'head', out: 'Νέος head' },
    buildSteps(values) {
      const h = Math.trunc(values.κεφ ?? 12);
      const rest = [24, 36, 48];

      return [
        makeListStep({
          lineIndex: 2,
          stateKind: 'true',
          condLabel: 'head <> NIL (Αληθής)',
          vars: { head: h },
          outputs: [],
          explanation: `Έλεγχος ότι η λίστα δεν είναι κενή (head = ${h} <> NIL).`,
          listNodes: [
            { id: 0, value: h, status: 'active' },
            ...rest.map((v, i) => ({ id: i + 1, value: v, status: 'default' as const })),
          ],
          listPointers: [{ label: 'head', nodeIndex: 0, tone: 'emerald' }],
        }),
        makeListStep({
          lineIndex: 3,
          condLabel: 'temp <- head',
          vars: { head: h, temp: h },
          outputs: [],
          explanation: `temp <- head: Κρατάμε προσωρινή αναφορά στον 1ο κόμβο (${h}) για να τον απελευθερώσουμε μετά.`,
          listNodes: [
            { id: 0, value: h, status: 'delete' },
            ...rest.map((v, i) => ({ id: i + 1, value: v, status: 'default' as const })),
          ],
          listPointers: [
            { label: 'head', nodeIndex: 0, tone: 'emerald' },
            { label: 'temp', nodeIndex: 0, tone: 'rose' },
          ],
        }),
        makeListStep({
          lineIndex: 4,
          stateKind: 'true',
          condLabel: 'head <- head^.επόμ',
          vars: { head: 24, temp: h },
          outputs: [],
          explanation: `head <- head^.επόμ: Ο δείκτης head μετακινείται στον 2ο κόμβο (24).`,
          listNodes: [
            { id: 0, value: h, status: 'delete' },
            ...rest.map((v, i) => ({
              id: i + 1,
              value: v,
              status: i === 0 ? ('highlight' as const) : ('default' as const),
            })),
          ],
          listPointers: [
            { label: 'temp', nodeIndex: 0, tone: 'rose' },
            { label: 'head', nodeIndex: 1, tone: 'emerald' },
          ],
        }),
        makeListStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: 'ΑΠΕΛΕΥΘΕΡΩΣΕ(temp)',
          vars: { head: 24 },
          outputs: ['[24, 36, 48]'],
          explanation: `ΑΠΕΛΕΥΘΕΡΩΣΕ(temp): Ο παλιός 1ος κόμβος (${h}) διαγράφεται από τη μνήμη. Νέα λίστα: [24, 36, 48].`,
          listNodes: rest.map((v, i) => ({
            id: i + 1,
            value: v,
            status: i === 0 ? 'highlight' : 'default',
          })),
          listPointers: [{ label: 'head', nodeIndex: 0, tone: 'emerald' }],
        }),
      ];
    },
  },
  {
    id: 'list-delete-value',
    title: 'Διαγραφή Ενδιάμεσου Κόμβου (prev / p)',
    summary:
      'Αναζήτηση του κόμβου με δύο δείκτες (prev, p) και παράκαμψη του διαγραφόμενου κόμβου: prev^.επόμ <- p^.επόμ.',
    inputsSpec: [{ name: 'στόχος', min: 10, max: 40, step: 10 }],
    presets: [
      { label: 'Διαγραφή 20', values: { στόχος: 20 } },
      { label: 'Διαγραφή 30', values: { στόχος: 30 } },
      { label: 'Διαγραφή 40', values: { στόχος: 40 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Διαγραφή_Κόμβου',
      'ΑΡΧΗ',
      '  prev <- NIL ; p <- head',
      '  ΟΣΟ (p <> NIL) ΚΑΙ (p^.δεδ <> x) ΕΠΑΝΑΛΑΒΕ',
      '    prev <- p',
      '    p <- p^.επόμ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΑΝ p <> NIL ΤΟΤΕ',
      '    prev^.επόμ <- p^.επόμ',
      '    ΑΠΕΛΕΥΘΕΡΩΣΕ(p)',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'x', out: 'Νέα Λίστα' },
    buildSteps(values) {
      const target = [20, 30, 40].includes(Math.trunc(values.στόχος ?? 30))
        ? Math.trunc(values.στόχος ?? 30)
        : 30;
      const arr = [10, 20, 30, 40];
      const targetIdx = arr.indexOf(target);
      const steps: SimStep[] = [];

      for (let i = 0; i <= targetIdx; i += 1) {
        const isHit = i === targetIdx;
        const ptrs: DSListPointer[] = [{ label: 'head', nodeIndex: 0, tone: 'emerald' }];
        if (i > 0) ptrs.push({ label: 'prev', nodeIndex: i - 1, tone: 'amber' });
        ptrs.push({ label: 'p', nodeIndex: i, tone: isHit ? 'rose' : 'sky' });

        steps.push(
          makeListStep({
            lineIndex: isHit ? 7 : 4,
            stateKind: isHit ? 'true' : 'neutral',
            condLabel: isHit ? `Εντοπίστηκε το ${target}` : `p = ${arr[i]} <> ${target}`,
            vars: { prev: i > 0 ? arr[i - 1] : 'NIL', p: arr[i], x: target },
            outputs: [],
            explanation: isHit
              ? `Ο δείκτης p έφτασε στο ${target} και ο prev δείχνει στον προηγούμενο (${arr[i - 1]}).`
              : `p^.δεδ = ${arr[i]} <> ${target}. Μετακινούμε prev <- p (${arr[i]}) και p <- p^.επόμ.`,
            listNodes: arr.map((v, idx) => ({
              id: idx,
              value: v,
              status: idx === i ? (isHit ? 'delete' : 'active') : idx === i - 1 ? 'highlight' : 'default',
            })),
            listPointers: ptrs,
          })
        );
      }

      const after = arr.filter((v) => v !== target);
      steps.push(
        makeListStep({
          lineIndex: 8,
          stateKind: 'true',
          condLabel: 'prev^.επόμ <- p^.επόμ',
          vars: { prev: arr[targetIdx - 1], 'prev^.επόμ': targetIdx + 1 < arr.length ? arr[targetIdx + 1] : 'NIL' },
          outputs: [`[${after.join(', ')}]`],
          explanation: `Ο σύνδεσμος του ${arr[targetIdx - 1]} παρακάμπτει το ${target} και το ΑΠΕΛΕΥΘΕΡΩΣΕ(p) ελευθερώνει τη μνήμη!`,
          listNodes: after.map((v, idx) => ({
            id: idx,
            value: v,
            status: idx === targetIdx - 1 ? 'highlight' : 'default',
          })),
          listPointers: [
            { label: 'head', nodeIndex: 0, tone: 'emerald' },
            { label: 'prev', nodeIndex: targetIdx - 1, tone: 'amber' },
          ],
        })
      );

      return steps;
    },
  },
  {
    id: 'list-sum-count',
    title: 'Άθροισμα & Πλήθος Στοιχείων',
    summary:
      'Υπολογισμός αθροίσματος (σ) και πλήθους κόμβων (πλ) μίας συνδεδεμένης λίστας με μία απλή διάσχιση.',
    inputsSpec: [{ name: 'πολλ', min: 1, max: 5, step: 1 }],
    presets: [
      { label: '[4, 8, 12, 16]', values: { πολλ: 4 } },
      { label: '[2, 4, 6, 8]', values: { πολλ: 2 } },
      { label: '[5, 10, 15, 20]', values: { πολλ: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άθροισμα_Λίστας',
      'ΑΡΧΗ',
      '  σ <- 0 ; πλ <- 0 ; p <- head',
      '  ΟΣΟ p <> NIL ΕΠΑΝΑΛΑΒΕ',
      '    σ <- σ + p^.δεδ',
      '    πλ <- πλ + 1',
      '    p <- p^.επόμ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ σ, πλ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'πολλ', out: 'ΓΡΑΨΕ σ, πλ' },
    buildSteps(values) {
      const m = Math.max(1, Math.min(5, Math.trunc(values.πολλ ?? 4)));
      const arr = [1, 2, 3, 4].map((k) => k * m);
      const steps: SimStep[] = [];
      let sum = 0;

      arr.forEach((v, idx) => {
        sum += v;
        steps.push(
          makeListStep({
            lineIndex: 4,
            stateKind: 'true',
            condLabel: `Κόμβος ${idx + 1}: σ=${sum}, πλ=${idx + 1}`,
            vars: { p: v, σ: sum, πλ: idx + 1 },
            outputs: [],
            explanation: `p^.δεδ = ${v}: σ <- ${sum - v} + ${v} = ${sum} και πλ <- ${idx + 1}.`,
            listNodes: arr.map((item, j) => ({
              id: j,
              value: item,
              status: j === idx ? 'active' : j < idx ? 'highlight' : 'default',
            })),
            listPointers: [
              { label: 'head', nodeIndex: 0, tone: 'emerald' },
              { label: 'p', nodeIndex: idx, tone: 'sky' },
            ],
            stats: [
              { label: 'Άθροισμα (σ)', value: sum },
              { label: 'Πλήθος (πλ)', value: idx + 1 },
            ],
          })
        );
      });

      steps.push(
        makeListStep({
          lineIndex: 8,
          stateKind: 'true',
          condLabel: `Τέλος: σ=${sum}, πλ=4`,
          vars: { σ: sum, πλ: 4 },
          outputs: [`σ=${sum}, πλ=4`],
          explanation: `p = NIL: Ολοκληρώθηκε η διάσχιση. ΓΡΑΨΕ σ=${sum}, πλ=4.`,
          listNodes: arr.map((item, j) => ({
            id: j,
            value: item,
            status: 'highlight',
          })),
          listPointers: [{ label: 'head', nodeIndex: 0, tone: 'emerald' }],
          stats: [
            { label: 'Άθροισμα (σ)', value: sum },
            { label: 'Πλήθος (πλ)', value: 4 },
          ],
        })
      );

      return steps;
    },
  },
  {
    id: 'list-doubly-circular',
    title: 'Διπλά Συνδεδεμένη & Κυκλική Λίστα',
    summary:
      'Σύγκριση απλής, διπλά συνδεδεμένης (προς τα εμπρός & πίσω) και κυκλικής λίστας (τελευταίος^.επόμ = head).',
    inputsSpec: [{ name: 'τύπ', min: 1, max: 2, step: 1 }],
    presets: [
      { label: 'Διπλά Συνδεδεμένη', values: { τύπ: 1 } },
      { label: 'Κυκλική Λίστα', values: { τύπ: 2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ειδικές_Λίστες',
      'ΑΡΧΗ',
      '  ! 1: Διπλή (προηγ <-> επόμ)',
      '  ! 2: Κυκλική (τελευτ^.επόμ <- head)',
      '  p <- head',
      '  p <- p^.επόμ',
      '  ΓΡΑΨΕ p^.δεδ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'τύπ', out: 'p^.δεδ' },
    buildSteps(values) {
      const mode = Math.trunc(values.τύπ ?? 1) === 2 ? 2 : 1;
      const isDoubly = mode === 1;
      const isCircular = mode === 2;
      const vals = [11, 22, 33, 44];

      return [
        makeListStep({
          lineIndex: 4,
          condLabel: isDoubly ? 'Διπλά Συνδεδεμένη' : 'Κυκλική Λίστα',
          vars: { p: 11 },
          outputs: [],
          explanation: isDoubly
            ? 'Στη διπλά συνδεδεμένη λίστα κάθε κόμβος έχει 2 δείκτες: προηγούμενος (<-) και επόμενος (->).'
            : 'Στην κυκλική λίστα δεν υπάρχει NIL στο τέλος: ο τελευταίος κόμβος (44) δείχνει ξανά στον head (11)!',
          subtitle: isDoubly ? 'Διπλά Συνδεδεμένη Λίστα' : 'Κυκλική Λίστα (χωρίς NIL)',
          listNodes: vals.map((v, idx) => ({
            id: idx,
            value: v,
            status: idx === 0 ? 'active' : 'default',
          })),
          listPointers: [
            { label: 'head', nodeIndex: 0, tone: 'emerald' },
            { label: 'p', nodeIndex: 0, tone: 'sky' },
          ],
          isDoubly,
          isCircular,
        }),
        makeListStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: isDoubly ? 'Πρόσβαση Εμπρός & Πίσω' : 'Κυκλική Περιήγηση',
          vars: { p: 22 },
          outputs: [],
          explanation: isDoubly
            ? 'Με p <- p^.επόμ πάμε στο 22, ενώ με p^.προηγ επιστρέφουμε άμεσα στο 11!'
            : 'Μετάβαση στον 2ο κόμβο (22). Αν φτάσουμε στο 44 και κάνουμε p <- p^.επόμ, επιστρέφουμε στον 11!',
          subtitle: isDoubly ? 'Διπλά Συνδεδεμένη Λίστα' : 'Κυκλική Λίστα (χωρίς NIL)',
          listNodes: vals.map((v, idx) => ({
            id: idx,
            value: v,
            status: idx === 1 ? 'active' : 'default',
          })),
          listPointers: [
            { label: 'head', nodeIndex: 0, tone: 'emerald' },
            { label: 'p', nodeIndex: 1, tone: 'sky' },
          ],
          isDoubly,
          isCircular,
        }),
        makeListStep({
          lineIndex: 6,
          stateKind: 'true',
          condLabel: isDoubly ? 'Έξοδος: 22' : 'Κύκλος p = 44 -> 11',
          vars: { p: isDoubly ? 22 : 44 },
          outputs: [isDoubly ? '22 (εμπρός/πίσω)' : '44 -> head (11)'],
          explanation: isDoubly
            ? 'Διπλή σύνδεση επιτρέπει εύκολη διαγραφή/εισαγωγή χωρίς ξεχωριστό δείκτη prev.'
            : 'Στην κυκλική λίστα η συνθήκη τερματισμού διάσχισης είναι p^.επόμ <> head (όχι <> NIL)!',
          subtitle: isDoubly ? 'Διπλά Συνδεδεμένη Λίστα' : 'Κυκλική Λίστα (χωρίς NIL)',
          listNodes: vals.map((v, idx) => ({
            id: idx,
            value: v,
            status: isDoubly ? (idx === 1 ? 'highlight' : 'default') : idx === 3 ? 'highlight' : 'default',
          })),
          listPointers: [
            { label: 'head', nodeIndex: 0, tone: 'emerald' },
            { label: 'p', nodeIndex: isDoubly ? 1 : 3, tone: 'sky' },
          ],
          isDoubly,
          isCircular,
        }),
      ];
    },
  },
];

export const DS_LISTS_UNIT: UnitContent = {
  id: 'ds-lists',
  shortTitle: 'Λίστες',
  title: 'Δομές Δεδομένων: Συνδεδεμένες Λίστες',
  subtitle:
    'Δυναμική οργάνωση κόμβων στη μνήμη (Δεδομένα + Δείκτης Επόμενου), διάσχιση, αναζήτηση, εισαγωγή/διαγραφή στην αρχή ή ενδιάμεσα, διπλές και κυκλικές λίστες.',
  syntaxTitle: '1. Δομή Κόμβου & Βασικές Πράξεις σε Συνδεδεμένη Λίστα',
  syntaxCode: `p <- head                   ! Δεν μετακινούμε τον head!
ΟΣΟ p <> NIL ΕΠΑΝΑΛΑΒΕ
  ΓΡΑΨΕ p^.δεδ              ! Προσπέλαση δεδομένων κόμβου
  p <- p^.επόμ              ! Μετάβαση στον επόμενο κόμβο
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Σε αντίθεση με τους πίνακες (συνεχής δέσμευση μνήμης), η συνδεδεμένη λίστα αποτελείται από κόμβους που βρίσκονται σε τυχαίες θέσεις μνήμης και συνδέονται μέσω δεικτών. Κάθε κόμβος έχει το πεδίο δεδομένων (δεδ) και τον δείκτη προς τον επόμενο (επόμ), ενώ ο τελευταίος δείχνει στο NIL.',
  secondaryTheory: {
    title: '2. Σύγκριση Πίνακα vs Συνδεδεμένης Λίστας',
    headers: ['Κριτήριο', 'Μονοδιάστατος Πίνακας', 'Συνδεδεμένη Λίστα'],
    rows: [
      {
        cells: ['Μέγεθος στη Μνήμη', 'Στατικό (ορίζεται εκ των προτέρων)', 'Δυναμικό (αυξομειώνεται ελεύθερα)'],
      },
      {
        cells: ['Απευθείας Πρόσβαση', 'Άμεση σε O(1) μέσω δείκτη Α[i]', 'Σειριακή σε O(n) από τον head'],
      },
      {
        cells: ['Εισαγωγή / Διαγραφή στην Αρχή', 'Αργή O(n) (απαιτεί μετατοπίσεις)', 'Ταχύτατη O(1) (αλλαγή δεικτών)'],
      },
      {
        cells: ['Επιπλέον Μνήμη', 'Καμία (μόνο τα δεδομένα)', 'Απαιτεί χώρο για τους δείκτες'],
      },
      {
        cells: ['Ειδικές Μορφές', '—', 'Διπλά συνδεδεμένη & Κυκλική'],
      },
    ],
  },
  examples: LIST_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Μετακίνηση του head αντί βοηθητικού δείκτη p',
      description:
        'Αν κατά τη διάσχιση γράψουμε head <- head^.επόμ, χάνουμε οριστικά την αρχή της λίστας! Χρησιμοποιούμε πάντα βοηθητικό δείκτη p <- head.',
      badCode: `ΟΣΟ head <> NIL ΕΠΑΝΑΛΑΒΕ\n  head <- head^.επόμ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `p <- head\nΟΣΟ p <> NIL ΕΠΑΝΑΛΑΒΕ\n  p <- p^.επόμ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 2: Λάθος σειρά δεικτών στην Εισαγωγή',
      description:
        'Αν γράψουμε πρώτα prev^.επόμ <- νέος, χάνουμε τον δείκτη προς το υπόλοιπο της λίστας! Πρώτα συνδέουμε τον νέο κόμβο (νέος^.επόμ <- prev^.επόμ).',
      badCode: `prev^.επόμ <- νέος\nνέος^.επόμ <- prev^.επόμ  ! Δείχνει στον εαυτό του!`,
      goodCode: `νέος^.επόμ <- prev^.επόμ\nprev^.επόμ <- νέος`,
    },
    {
      title: 'Παγίδα 3: Προσπέλαση δείκτη σε NIL',
      description:
        'Πριν ελέγξουμε p^.δεδ, πρέπει πάντα να έχουμε διασφαλίσει ότι p <> NIL (προηγείται ο έλεγχος p <> NIL).',
      badCode: `ΑΝ p^.δεδ = x ΚΑΙ p <> NIL ΤΟΤΕ`,
      goodCode: `ΑΝ p <> NIL ΤΟΤΕ\n  ΑΝ p^.δεδ = x ΤΟΤΕ ...`,
    },
    {
      title: 'Παγίδα 4: Λήθη απελευθέρωσης μνήμης στη Διαγραφή',
      description:
        'Όταν διαγράφουμε έναν κόμβο από τη λίστα, κρατάμε δείκτη (temp) προς αυτόν και καλούμε ΑΠΕΛΕΥΘΕΡΩΣΕ(temp) αφού ενημερώσουμε τους δείκτες.',
      badCode: `head <- head^.επόμ  ! Διαρροή μνήμης`,
      goodCode: `temp <- head\nhead <- head^.επόμ\nΑΠΕΛΕΥΘΕΡΩΣΕ(temp)`,
    },
  ],
};
