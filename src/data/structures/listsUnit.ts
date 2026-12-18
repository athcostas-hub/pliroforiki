import type {
  CodeExample,
  DSArrayRepresentation,
  DSListNode,
  DSListPointer,
  DSMemoryCompare,
  SimStep,
  UnitContent,
} from '../../types/aepp';

function buildListArrayRep(
  listNodes: DSListNode[],
  listPointers: DSListPointer[],
  isDoubly?: boolean
): DSArrayRepresentation {
  const n = listNodes.length;
  const statuses = listNodes.map((node) =>
    node.status === 'discarded' ? 'default' : (node.status ?? 'default')
  );
  const dataVals = listNodes.map((node) => node.value);
  const nextVals = listNodes.map((node, idx) => {
    if (node.status === 'delete') return '—';
    if (node.nextLabel) {
      const targetIdx = listNodes.findIndex((other) => String(other.value) === node.nextLabel);
      if (targetIdx >= 0) return targetIdx + 1;
    }
    return idx < n - 1 ? idx + 2 : '0 (NULL)';
  });
  const arrays: NonNullable<DSArrayRepresentation['arrays']> = [
    { name: 'ΔΕΔΟΜΕΝΑ[i]', values: dataVals, cellStatuses: statuses },
    { name: 'ΕΠΟΜΕΝΟΣ[i]', values: nextVals, cellStatuses: statuses },
  ];
  if (isDoubly) {
    const prevVals = listNodes.map((node, idx) => {
      if (node.status === 'delete') return '—';
      return idx > 0 ? idx : '0 (NULL)';
    });
    arrays.push({ name: 'ΠΡΟΗΓΟΥΜΕΝΟΣ[i]', values: prevVals, cellStatuses: statuses });
  }
  const pointers: NonNullable<DSArrayRepresentation['pointers']> =
    listPointers.length > 0
      ? listPointers.map((p) => ({
          label: p.label,
          value: p.nodeIndex >= 0 ? p.nodeIndex + 1 : '0 (NULL)',
          tone: p.tone ?? 'sky',
        }))
      : [{ label: 'ΚΕΦΑΛΗ', value: n > 0 ? 1 : '0 (NULL)', tone: 'sky' }];

  return {
    title: isDoubly
      ? 'Υλοποίηση Διπλά Συνδεδεμένης Λίστας με 3 Παράλληλους Πίνακες'
      : 'Υλοποίηση Απλά Συνδεδεμένης Λίστας με Παράλληλους Πίνακες (ΔΕΔΟΜΕΝΑ & ΕΠΟΜΕΝΟΣ)',
    caption: 'Κάθε θέση i αντιστοιχεί σε έναν κόμβο· η τιμή 0 στον ΕΠΟΜΕΝΟΣ συμβολίζει το NULL (τέλος λίστας).',
    kind: 'parallel-arrays',
    pointers,
    arrays,
  };
}

function makeListStep(params: {
  condLabel: string;
  vars: Record<string, string | number>;
  explanation: string;
  subtitle?: string;
  diagramCaption?: string;
  listNodes: DSListNode[];
  listPointers: DSListPointer[];
  isDoubly?: boolean;
  memoryCompare?: DSMemoryCompare;
  customArrayRep?: DSArrayRepresentation;
  highlights?: Array<{ label: string; text: string }>;
  stats?: Array<{ label: string; value: string | number }>;
  statusText?: string;
}): SimStep {
  return {
    lineIndex: -1,
    stateKind: 'neutral',
    activeNodeId: 'node-list',
    condLabel: params.condLabel,
    path: [],
    vars: params.vars,
    outputs: [],
    explanation: params.explanation,
    dsState: {
      mode: 'list',
      subtitle: params.subtitle,
      diagramCaption: params.diagramCaption,
      listNodes: params.listNodes,
      listPointers: params.listPointers,
      isDoubly: params.isDoubly,
      memoryCompare: params.memoryCompare,
      arrayRepresentation:
        params.customArrayRep ?? buildListArrayRep(params.listNodes, params.listPointers, params.isDoubly),
      highlights: params.highlights,
      stats: params.stats,
      statusText: params.statusText,
    },
  };
}

const LIST_EXAMPLES: CodeExample[] = [
  {
    id: 'list-memory-structure',
    title: 'Μνήμη & Δομή Κόμβου',
    summary:
      'Σύγκριση συνεχόμενων θέσεων μνήμης ενός πίνακα με τις διάσπαρτες θέσεις μιας συνδεδεμένης λίστας.',
    inputsSpec: [],
    presets: [
      { label: 'Λίστα [45, 8, 67, 13]', values: { σενάριο: 1 } },
      { label: 'Λίστα [3, 12, 1, 95]', values: { σενάριο: 2 } },
    ],
    lines: [],
    labels: { kind: 'ds-stage', input: 'Κεφαλή', out: 'NULL' },
    buildSteps(values) {
      const scenario = values.σενάριο === 2 ? 2 : 1;
      const vals = scenario === 1 ? [45, 8, 67, 13] : [3, 12, 1, 95];
      const addrs = scenario === 1 ? ['102', '108', '104', '111'] : ['205', '201', '212', '209'];

      const baseMem = (activeIdx: number): DSMemoryCompare => ({
        arrayTitle: 'Πίνακας: Συνεχόμενες Θέσεις Μνήμης',
        arrayCells: vals.map((v, idx) => ({
          addr: String(101 + idx),
          val: v,
          status: idx === activeIdx ? 'active' : 'default',
        })),
        listTitle: 'Συνδεδεμένη Λίστα: Διάσπαρτες Θέσεις Μνήμης',
        listCells: vals.map((v, idx) => ({
          addr: addrs[idx],
          val: v,
          nextAddr: idx < vals.length - 1 ? `Θέση ${addrs[idx + 1]}` : 'NULL (●)',
          status: idx === activeIdx ? 'active' : idx < activeIdx ? 'highlight' : 'default',
        })),
      });

      // Physical slots sorted by scattered memory addresses so ΕΠΟΜΕΝΟΣ[i] jumps non-contiguously
      const slotByLogical = scenario === 1 ? [1, 3, 2, 4] : [2, 1, 4, 3];
      const logicalBySlot = scenario === 1 ? [0, 2, 1, 3] : [1, 0, 3, 2];

      const buildScatteredRep = (activeLogical: number): DSArrayRepresentation => {
        const dataVals = logicalBySlot.map((lIdx) => vals[lIdx]);
        const nextVals = logicalBySlot.map((lIdx) =>
          lIdx < vals.length - 1 ? slotByLogical[lIdx + 1] : '0 (NULL)'
        );
        const statuses = logicalBySlot.map((lIdx): 'default' | 'active' | 'highlight' =>
          lIdx === activeLogical ? 'active' : lIdx < activeLogical ? 'highlight' : 'default'
        );
        return {
          title: 'Υλοποίηση Απλά Συνδεδεμένης Λίστας με Παράλληλους Πίνακες (Διάσπαρτες Θέσεις)',
          caption: `Η λογική σειρά ακολουθεί τα «άλματα» του ΕΠΟΜΕΝΟΣ[i] (${slotByLogical.join(' → ')} → 0)· η τιμή 0 συμβολίζει το NULL (τέλος λίστας).`,
          kind: 'parallel-arrays',
          pointers: [
            { label: 'ΚΕΦΑΛΗ', value: slotByLogical[0], tone: 'emerald' },
            { label: 'ΤΡΕΧΩΝ', value: slotByLogical[activeLogical], tone: 'sky' },
          ],
          arrays: [
            { name: 'ΔΕΔΟΜΕΝΑ[i]', values: dataVals, cellStatuses: statuses },
            { name: 'ΕΠΟΜΕΝΟΣ[i]', values: nextVals, cellStatuses: statuses },
          ],
        };
      };

      return [
        makeListStep({
          condLabel: `Κόμβος 1: ${vals[0]} (Θέση ${addrs[0]})`,
          vars: { Κεφαλή: `${vals[0]} (Θέση ${addrs[0]})`, Επόμενος: `Θέση ${addrs[1]}`, Κόμβοι: vals.length },
          explanation:
            'Ένας πίνακας απαιτεί συνεχόμενες θέσεις μνήμης και σταθερό μέγεθος. Αντίθετα, η συνδεδεμένη λίστα ξεκινά από την Κεφαλή (θέση ' +
            addrs[0] +
            ') και συνδέει διάσπαρτες θέσεις μέσω δεικτών.',
          subtitle: 'Οργάνωση στη Μνήμη (Κόμβος 1/4)',
          diagramCaption: 'Κάθε κόμβος αποτελείται από 2 μέρη: [ Δεδομένα | Δείκτης ]',
          memoryCompare: baseMem(0),
          customArrayRep: buildScatteredRep(0),
          listNodes: vals.map((v, i) => ({
            id: i,
            value: v,
            status: i === 0 ? 'active' : 'default',
          })),
          listPointers: [
            { label: 'Κεφαλή', nodeIndex: 0, tone: 'emerald' },
            { label: 'Τρέχων', nodeIndex: 0, tone: 'sky' },
          ],
          highlights: [
            { label: 'Κεφαλή (Head)', text: `Δείχνει στον 1ο κόμβο (${vals[0]})` },
            { label: 'Τέλος (NULL)', text: 'Ο τελευταίος κόμβος δείχνει στο ● (NULL)' },
          ],
          statusText: `Εκκίνηση από την Κεφαλή: κόμβος 1 (${vals[0]}) στη θέση ${addrs[0]}`,
        }),
        makeListStep({
          condLabel: `Κόμβος 2: ${vals[1]} (Θέση ${addrs[1]})`,
          vars: { Τρέχων: `${vals[1]} (Θέση ${addrs[1]})`, Επόμενος: `Θέση ${addrs[2]}` },
          explanation: `Ακολουθούμε τον δείκτη του ${vals[0]} και μεταβαίνουμε στον 2ο κόμβο (${vals[1]}, θέση ${addrs[1]}), παρότι δεν είναι γειτονικός στη μνήμη.`,
          subtitle: 'Δείκτες Μετάβασης (Κόμβος 2/4)',
          memoryCompare: baseMem(1),
          customArrayRep: buildScatteredRep(1),
          listNodes: vals.map((v, i) => ({
            id: i,
            value: v,
            status: i === 1 ? 'active' : i < 1 ? 'highlight' : 'default',
          })),
          listPointers: [
            { label: 'Κεφαλή', nodeIndex: 0, tone: 'emerald' },
            { label: 'Τρέχων', nodeIndex: 1, tone: 'sky' },
          ],
          stats: [{ label: 'Είδος Δομής', value: 'Δυναμική' }],
          statusText: `Μετάβαση στον 2ο κόμβο (${vals[1]}) — επόμενη θέση: ${addrs[2]}`,
        }),
        makeListStep({
          condLabel: `Κόμβος 3: ${vals[2]} (Θέση ${addrs[2]})`,
          vars: { Τρέχων: `${vals[2]} (Θέση ${addrs[2]})`, Επόμενος: `Θέση ${addrs[3]}` },
          explanation: `Ο δείκτης του ${vals[1]} μας οδηγεί στον 3ο κόμβο (${vals[2]}, θέση ${addrs[2]}). Ο δικός του δείκτης δείχνει στον τελευταίο κόμβο (θέση ${addrs[3]}).`,
          subtitle: 'Δείκτες Μετάβασης (Κόμβος 3/4)',
          memoryCompare: baseMem(2),
          customArrayRep: buildScatteredRep(2),
          listNodes: vals.map((v, i) => ({
            id: i,
            value: v,
            status: i === 2 ? 'active' : i < 2 ? 'highlight' : 'default',
          })),
          listPointers: [
            { label: 'Κεφαλή', nodeIndex: 0, tone: 'emerald' },
            { label: 'Τρέχων', nodeIndex: 2, tone: 'sky' },
          ],
          stats: [{ label: 'Είδος Δομής', value: 'Δυναμική' }],
          statusText: `Μετάβαση στον 3ο κόμβο (${vals[2]}) — επόμενη θέση: ${addrs[3]}`,
        }),
        makeListStep({
          condLabel: `Κόμβος 4: ${vals[3]} → NULL (●)`,
          vars: { Τελευταίος: `${vals[3]} (Θέση ${addrs[3]})`, Δείκτης: 'NULL (●)' },
          explanation: `Φτάσαμε στον 4ο και τελευταίο κόμβο (${vals[3]}, θέση ${addrs[3]}). Δεν έχει επόμενο, γι' αυτό ο δείκτης του έχει την ειδική τιμή NULL (συμβολίζεται με ●).`,
          subtitle: 'Ολοκλήρωση Μονής Σύνδεσης (Κόμβος 4/4)',
          memoryCompare: baseMem(3),
          customArrayRep: buildScatteredRep(3),
          listNodes: vals.map((v, i) => ({
            id: i,
            value: v,
            status: i === 3 ? 'active' : 'highlight',
          })),
          listPointers: [
            { label: 'Κεφαλή', nodeIndex: 0, tone: 'emerald' },
            { label: 'Τρέχων', nodeIndex: 3, tone: 'sky' },
          ],
          highlights: [
            { label: 'Μονόδρομη κίνηση', text: 'Στην απλά συνδεδεμένη κινούμαστε μόνο προς τα εμπρός' },
            { label: 'Εύκολη επέκταση', text: 'Προσθέτουμε νέο κόμβο σε οποιοδήποτε ελεύθερο κελί' },
          ],
          statusText: 'Τέλος λίστας: Ο δείκτης του τελευταίου κόμβου είναι ● (NULL)',
        }),
      ];
    },
  },
  {
    id: 'list-insert-city',
    title: 'Εισαγωγή Κόμβου (Διαδρομή)',
    summary:
      'Προσθήκη νέας πόλης (Βόλος / Τρίκαλα) ανάμεσα σε δύο κόμβους αλλάζοντας μόνο τους δείκτες, χωρίς μετακίνηση στοιχείων.',
    inputsSpec: [],
    presets: [
      { label: 'Εισαγωγή: Βόλος', values: { πόλη: 1 } },
      { label: 'Εισαγωγή: Τρίκαλα', values: { πόλη: 2 } },
    ],
    lines: [],
    labels: { kind: 'ds-stage', input: 'Διαδρομή', out: 'Νέα Λίστα' },
    buildSteps(values) {
      const newCity = values.πόλη === 2 ? 'Τρίκαλα' : 'Βόλος';
      const initial = ['Αθήνα', 'Λαμία', 'Λάρισα', 'Θεσσαλονίκη', 'Σέρρες'];

      return [
        makeListStep({
          condLabel: 'Βήμα 1: Εκκίνηση από Κεφαλή (Αθήνα)',
          vars: { Κεφαλή: 'Αθήνα', Τρέχων: 'Αθήνα', Στόχος: `Εισαγωγή «${newCity}» μετά τη Λαμία` },
          explanation: `Ξεκινάμε σειριακά από την Κεφαλή («Αθήνα») για να εντοπίσουμε τον κόμβο «Λαμία», μετά τον οποίο θα εισαγάγουμε τον κόμβο «${newCity}».`,
          subtitle: 'Βήμα 1: Έναρξη Αναζήτησης Θέσης',
          listNodes: initial.map((c, i) => ({
            id: i,
            value: c,
            status: i === 0 ? 'active' : 'default',
          })),
          listPointers: [
            { label: 'Κεφαλή', nodeIndex: 0, tone: 'emerald' },
            { label: 'Τρέχων', nodeIndex: 0, tone: 'sky' },
          ],
          statusText: 'Εκκίνηση από την Αθήνα (1ος κόμβος)',
        }),
        makeListStep({
          condLabel: 'Βήμα 2: Εντοπισμός «Λαμία»',
          vars: { Κεφαλή: 'Αθήνα', Τρέχων: 'Λαμία', Επόμενος: 'Λάρισα' },
          explanation: `Ακολουθούμε τον δείκτη στον επόμενο κόμβο και εντοπίζουμε τη «Λαμία». Ο νέος κόμβος «${newCity}» θα συνδεθεί ανάμεσα στη Λαμία και τη Λάρισα.`,
          subtitle: 'Βήμα 2: Εντοπισμός Θέσης Εισαγωγής',
          listNodes: initial.map((c, i) => ({
            id: i,
            value: c,
            status: i === 1 ? 'active' : i === 0 ? 'highlight' : 'default',
          })),
          listPointers: [
            { label: 'Κεφαλή', nodeIndex: 0, tone: 'emerald' },
            { label: 'Μετά από εδώ', nodeIndex: 1, tone: 'sky' },
          ],
          statusText: 'Εντοπίστηκε η θέση εισαγωγής (μετά τη Λαμία)',
        }),
        makeListStep({
          condLabel: `Βήμα 3: Σύνδεση ${newCity} → Λάρισα`,
          vars: { 'Νέος Κόμβος': newCity, Δείκτης: 'Λάρισα' },
          explanation: `Πρώτα δημιουργούμε τον νέο κόμβο «${newCity}» σε μια ελεύθερη θέση μνήμης και βάζουμε τον δείκτη του να δείχνει στη «Λάρισα», ώστε να μη χαθεί το υπόλοιπο ταξίδι.`,
          subtitle: 'Βήμα 3: Δέσμευση & Σύνδεση με τον Επόμενο',
          diagramCaption: 'Η Λαμία εξακολουθεί προσωρινά να δείχνει στη Λάρισα, ενώ ο νέος κόμβος δείχνει ήδη στη Λάρισα',
          listNodes: [
            { id: 0, value: 'Αθήνα', status: 'default' },
            { id: 1, value: 'Λαμία', status: 'active', nextLabel: 'Λάρισα' },
            { id: 99, value: newCity, status: 'insert', nextLabel: 'Λάρισα' },
            { id: 2, value: 'Λάρισα', status: 'default' },
            { id: 3, value: 'Θεσσαλονίκη', status: 'default' },
            { id: 4, value: 'Σέρρες', status: 'default' },
          ],
          listPointers: [
            { label: 'Κεφαλή', nodeIndex: 0, tone: 'emerald' },
            { label: 'Νέος', nodeIndex: 2, tone: 'amber' },
          ],
          highlights: [
            { label: 'Κρίσιμος κανόνας', text: 'Πρώτα ο νέος κόμβος δείχνει στον επόμενο (Λάρισα)' },
            { label: 'Μηδέν μετατοπίσεις', text: 'Λάρισα, Θεσσαλονίκη, Σέρρες μένουν ακίνητες!' },
          ],
          statusText: `Ο δείκτης του «${newCity}» δείχνει πλέον στη Λάρισα`,
        }),
        makeListStep({
          condLabel: `Βήμα 4: Σύνδεση Λαμία → ${newCity}`,
          vars: { 'Συνολικοί Κόμβοι': 6, 'Νέα Σύνδεση': `Λαμία → ${newCity} → Λάρισα` },
          explanation: `Τώρα ο δείκτης της «Λαμίας» αλλάζει για να δείχνει στον νέο κόμβο «${newCity}». Η εισαγωγή ολοκληρώθηκε με αλλαγή μόνο δύο δεικτών!`,
          subtitle: 'Βήμα 4: Ολοκλήρωση Εισαγωγής',
          listNodes: [
            { id: 0, value: 'Αθήνα', status: 'default' },
            { id: 1, value: 'Λαμία', status: 'highlight' },
            { id: 99, value: newCity, status: 'highlight' },
            { id: 2, value: 'Λάρισα', status: 'default' },
            { id: 3, value: 'Θεσσαλονίκη', status: 'default' },
            { id: 4, value: 'Σέρρες', status: 'default' },
          ],
          listPointers: [{ label: 'Κεφαλή', nodeIndex: 0, tone: 'emerald' }],
          stats: [{ label: 'Αλλαγές δεικτών', value: 2 }, { label: 'Μετακινήσεις στοιχείων', value: 0 }],
          statusText: `Η διαδρομή ενημερώθηκε επιτυχώς με τον κόμβο «${newCity}»`,
        }),
      ];
    },
  },
  {
    id: 'list-delete-city',
    title: 'Διαγραφή Κόμβου (Παράκαμψη)',
    summary:
      'Αφαίρεση κόμβου από τη λίστα: ο προηγούμενος κόμβος παρακάμπτει τον διαγραφόμενο και δείχνει στον επόμενο.',
    inputsSpec: [],
    presets: [
      { label: 'Διαγραφή: Λαμία', values: { στόχος: 1 } },
      { label: 'Διαγραφή: Λάρισα', values: { στόχος: 2 } },
    ],
    lines: [],
    labels: { kind: 'ds-stage', input: 'Διαγραφή', out: 'Τελική Λίστα' },
    buildSteps(values) {
      const idx = values.στόχος === 2 ? 3 : 1;
      const route = ['Αθήνα', 'Λαμία', 'Βόλος', 'Λάρισα', 'Σέρρες'];
      const targetName = route[idx];
      const prevName = route[idx - 1];
      const nextName = route[idx + 1];
      const steps: SimStep[] = [];

      // Traverse step-by-step from head until reaching prevName (idx - 1)
      for (let pos = 0; pos < idx - 1; pos += 1) {
        steps.push(
          makeListStep({
            condLabel: `Αναζήτηση προηγούμενου: ${route[pos]}`,
            vars: { Τρέχων: route[pos], Επόμενος: route[pos + 1], Στόχος: targetName },
            explanation: `Ξεκινώντας από την Κεφαλή, ελέγχουμε τον κόμβο «${route[pos]}». Ο επόμενός του είναι «${route[pos + 1]}» (όχι «${targetName}»), άρα προχωράμε.`,
            subtitle: 'Βήμα Διάσχισης προς τον Στόχο',
            listNodes: route.map((c, i) => ({
              id: i,
              value: c,
              status: i === pos ? 'active' : i < pos ? 'highlight' : 'default',
            })),
            listPointers: [
              { label: 'Κεφαλή', nodeIndex: 0, tone: 'emerald' },
              { label: 'Τρέχων', nodeIndex: pos, tone: 'sky' },
            ],
            statusText: `Πέρασμα από «${route[pos]}» αναζητώντας τον προηγούμενο της «${targetName}»`,
          })
        );
      }

      steps.push(
        makeListStep({
          condLabel: `Εντοπισμός στόχου: ${targetName}`,
          vars: { Προηγούμενος: prevName, Διαγραφή: targetName, Επόμενος: nextName },
          explanation: `Βρήκαμε τον προηγούμενο κόμβο («${prevName}») του στόχου «${targetName}». Θα συνδέσουμε τον «${prevName}» απευθείας με τον επόμενο («${nextName}»).`,
          subtitle: 'Εντοπισμός Κόμβου προς Διαγραφή',
          listNodes: route.map((c, i) => ({
            id: i,
            value: c,
            status: i === idx ? 'delete' : i === idx - 1 ? 'active' : 'default',
          })),
          listPointers: [
            { label: 'Κεφαλή', nodeIndex: 0, tone: 'emerald' },
            { label: 'Προηγ.', nodeIndex: idx - 1, tone: 'sky' },
            { label: 'Προς διαγραφή', nodeIndex: idx, tone: 'rose' },
          ],
          statusText: `Ο κόμβος «${targetName}» σημειώθηκε για αφαίρεση`,
        }),
        makeListStep({
          condLabel: `Παράκαμψη: ${prevName} → ${nextName}`,
          vars: { 'Νέα Σύνδεση': `${prevName} → ${nextName}`, 'Απομείναντες Κόμβοι': 4 },
          explanation: `Ο δείκτης του «${prevName}» αλλάζει ώστε να δείχνει απευθείας στον «${nextName}». Ο κόμβος «${targetName}» αποσυνδέεται από την αλυσίδα και παραμένει στη μνήμη ως άχρηστο δεδομένο μέχρι να ανακτηθεί η θέση του.`,
          subtitle: 'Ολοκλήρωση Διαγραφής',
          listNodes: route
            .filter((_, i) => i !== idx)
            .map((c, i) => ({
              id: i,
              value: c,
              status: i === idx - 1 || i === idx ? 'highlight' : 'default',
            })),
          listPointers: [{ label: 'Κεφαλή', nodeIndex: 0, tone: 'emerald' }],
          highlights: [
            { label: 'Ομαλή αφαίρεση', text: 'Κανένα από τα υπόλοιπα στοιχεία δεν μετακινείται' },
            { label: 'Άχρηστο δεδομένο', text: `Ο κόμβος «${targetName}» αποσυνδέεται· η μνήμη του μένει ανενεργή έως την αποδέσμευσή της` },
          ],
          statusText: `Η διαδρομή συνδέει πλέον απευθείας: ${prevName} → ${nextName}`,
        })
      );

      return steps;
    },
  },
  {
    id: 'list-sequential-search',
    title: 'Σειριακή Προσπέλαση & Αναζήτηση',
    summary:
      'Στη συνδεδεμένη λίστα η πρόσβαση είναι υποχρεωτικά σειριακή από την Κεφαλή: δεν μπορούμε να πηδήξουμε απευθείας σε ενδιάμεση θέση.',
    inputsSpec: [],
    presets: [
      { label: 'Αναζήτηση 67 (υπάρχει)', values: { στόχος: 67 } },
      { label: 'Αναζήτηση 50 (δεν υπάρχει)', values: { στόχος: 50 } },
    ],
    lines: [],
    labels: { kind: 'ds-stage', input: 'Αναζήτηση', out: 'Αποτέλεσμα' },
    buildSteps(values) {
      const target = values.στόχος === 50 ? 50 : 67;
      const vals = [8, 13, 45, 67, 90];
      const steps: SimStep[] = [];

      for (let i = 0; i < vals.length; i += 1) {
        const v = vals[i];
        const found = v === target;
        steps.push(
          makeListStep({
            condLabel: found ? `Βρέθηκε το ${target}!` : `Έλεγχος κόμβου ${i + 1}: ${v}`,
            vars: { Στόχος: target, 'Τρέχων Κόμβος': v, Βήμα: i + 1 },
            explanation: found
              ? `Φτάσαμε στον ${i + 1}ο κόμβο και βρήκαμε την τιμή ${target}! Χρειάστηκε να περάσουμε διαδοχικά από τους ${i} προηγούμενους κόμβους.`
              : `Ελέγχουμε τον κόμβο ${i + 1} (${v}). Επειδή ${v} ≠ ${target}, ακολουθούμε τον δείκτη προς τον επόμενο κόμβο.`,
            subtitle: 'Ακολουθιακή Προσπέλαση από την Κεφαλή',
            listNodes: vals.map((item, idx) => ({
              id: idx,
              value: item,
              status: idx === i ? (found ? 'highlight' : 'active') : idx < i ? 'discarded' : 'default',
            })),
            listPointers: [
              { label: 'Κεφαλή', nodeIndex: 0, tone: 'emerald' },
              { label: 'Έλεγχος', nodeIndex: i, tone: found ? 'emerald' : 'sky' },
            ],
            highlights: [
              { label: 'Αδυναμία τυχαίας πρόσβασης', text: 'Δεν υπάρχει δείκτης θέσης όπως Α[4] στους πίνακες' },
              { label: 'Δυαδική αναζήτηση', text: 'Αδύνατη σε λίστα (παρότι είναι ταξινομημένη), γιατί δεν βρίσκουμε άμεσα τη μέση' },
            ],
            statusText: found
              ? `Επιτυχής εντοπισμός της τιμής ${target} σε ${i + 1} βήματα`
              : `Συνέχιση στον επόμενο κόμβο...`,
          })
        );
        if (found) return steps;
      }

      steps.push(
        makeListStep({
          condLabel: 'Τέλος λίστας (NULL) — Δεν βρέθηκε',
          vars: { Στόχος: target, Αποτέλεσμα: 'Δεν υπάρχει' },
          explanation: `Ελέγξαμε όλους τους κόμβους μέχρι το NULL (●). Η τιμή ${target} δεν υπάρχει στη λίστα.`,
          subtitle: 'Αποτυχία Αναζήτησης',
          listNodes: vals.map((item, idx) => ({ id: idx, value: item, status: 'discarded' })),
          listPointers: [{ label: 'Κεφαλή', nodeIndex: 0, tone: 'emerald' }],
          statusText: `Ο δείκτης έφτασε στο ● (NULL): η τιμή ${target} δεν βρέθηκε`,
        })
      );
      return steps;
    },
  },
  {
    id: 'list-doubly-metro',
    title: 'Διπλά Συνδεδεμένη Λίστα (Μετρό)',
    summary:
      'Οι σταθμοί του μετρό με δύο δείκτες ανά κόμβο (επόμενος & προηγούμενος), Κεφαλή και Ουρά.',
    inputsSpec: [],
    presets: [
      { label: 'Από Κεφαλή προς Ουρά (→)', values: { φορά: 1 } },
      { label: 'Από Ουρά προς Κεφαλή (←)', values: { φορά: 2 } },
    ],
    lines: [],
    labels: { kind: 'ds-stage', input: 'Σταθμοί', out: 'Διπλή Σύνδεση' },
    buildSteps(values) {
      const backward = values.φορά === 2;
      const stations = ['Ακρόπολη', 'Σύνταγμα', 'Πανεπιστήμιο', 'Ομόνοια'];
      const order = backward ? [3, 2, 1, 0] : [0, 1, 2, 3];

      return order.map((idx, stepNo) => {
        const station = stations[idx];
        const pointers: DSListPointer[] = [
          { label: 'Κεφαλή', nodeIndex: 0, tone: 'emerald' },
          { label: 'Ουρά', nodeIndex: stations.length - 1, tone: 'amber' },
          { label: 'Τρέχων', nodeIndex: idx, tone: 'sky' },
        ];

        return makeListStep({
          condLabel: backward
            ? `Αντίστροφη πορεία: ${station}`
            : `Εμπρόσθια πορεία: ${station}`,
          vars: {
            Σταθμός: station,
            Προηγούμενος: idx > 0 ? stations[idx - 1] : '● (NULL)',
            Επόμενος: idx < stations.length - 1 ? stations[idx + 1] : '● (NULL)',
          },
          explanation:
            stepNo === 0
              ? backward
                ? `Χάρη στον δείκτη «Ουρά» και τους διπλούς δεσμούς, μπορούμε να ξεκινήσουμε από το τέλος («${station}») και να κινηθούμε προς τα πίσω!`
                : `Κάθε κόμβος έχει 2 δείκτες: [ ← | Δεδομένα | → ]. Ξεκινάμε από την «Κεφαλή» («${station}») και κινούμαστε προς τα εμπρός.`
              : backward
                ? `Ακολουθούμε τον δείκτη προς τον προηγούμενο σταθμό και φτάνουμε στο «${station}».`
                : `Ακολουθούμε τον δείκτη προς τον επόμενο σταθμό και φτάνουμε στο «${station}».`,
          subtitle: 'Διπλά Συνδεδεμένη Λίστα',
          diagramCaption: 'Κάθε κόμβος: [ Δείκτης Προηγούμενου | Σταθμός | Δείκτης Επόμενου ]',
          isDoubly: true,
          listNodes: stations.map((name, i) => ({
            id: i,
            value: name,
            status: i === idx ? 'active' : order.slice(0, stepNo).includes(i) ? 'highlight' : 'default',
          })),
          listPointers: pointers,
          highlights: [
            { label: 'Πλεονέκτημα', text: 'Διάσχιση & προς τις 2 κατευθύνσεις, από οποιονδήποτε κόμβο' },
            { label: 'Κόστος', text: 'Περισσότερη μνήμη & προσοχή στη διαχείριση 2 δεικτών' },
          ],
          statusText: backward
            ? `Πορεία Ουρά → Κεφαλή (${stepNo + 1}/${stations.length})`
            : `Πορεία Κεφαλή → Ουρά (${stepNo + 1}/${stations.length})`,
        });
      });
    },
  },
];

export const DS_LISTS_UNIT: UnitContent = {
  id: 'ds-lists',
  shortTitle: 'Λίστες',
  title: 'Δομές Δεδομένων: Συνδεδεμένες Λίστες',
  subtitle:
    'Δυναμική γραμμική δομή δεδομένων: κόμβοι σε διάσπαρτες θέσεις μνήμης, απλά και διπλά συνδεδεμένες λίστες (χωρίς κώδικα, σε αφαιρετικό επίπεδο).',
  syntaxTitle: '1. Βασικές Έννοιες Συνδεδεμένων Λιστών (Ύλη Γ΄ Λυκείου)',
  syntaxCode: `• Δυναμική δομή: Το μέγεθός της αυξομειώνεται ελεύθερα κατά την εκτέλεση.
• Διάσπαρτη μνήμη: Οι κόμβοι δεν χρειάζεται να είναι σε συνεχόμενες θέσεις.
• Κόμβος απλής λίστας: [ Δεδομένα | Δείκτης στον επόμενο ]
• Κεφαλή (Head): Δείχνει στον 1ο κόμβο (NULL / ● αν η λίστα είναι κενή).
• 5 Βασικές πράξεις: Εισαγωγή (αρχή/μέση/τέλος), Διαγραφή (αρχή/μέση/τέλος), Έλεγχος κενής, Αναζήτηση, Διάσχιση.
• Διπλά συνδεδεμένη λίστα: [ Προηγούμενος | Δεδομένα | Επόμενος ] με Κεφαλή & Ουρά.`,
  syntaxDescription:
    'Οι συνδεδεμένες λίστες μελετώνται σε αφαιρετικό και διαγραμματικό επίπεδο (χωρίς κυκλικές λίστες). Επιλύουν το πρόβλημα του στατικού μεγέθους και της συνεχόμενης μνήμης των πινάκων: επιτρέπουν δυναμική αυξομείωση και ταχύτατη εισαγωγή ή διαγραφή κόμβων (οι αποσυνδεδεμένοι κόμβοι μένουν ως άχρηστα δεδομένα μέχρι την ανάκτηση μνήμης).',
  secondaryTheory: {
    title: '2. Σύγκριση Πίνακα vs Απλά & Διπλά Συνδεδεμένης Λίστας',
    headers: ['Χαρακτηριστικό', 'Μονοδιάστατος Πίνακας', 'Απλά Συνδεδεμένη Λίστα', 'Διπλά Συνδεδεμένη Λίστα'],
    rows: [
      {
        cells: ['Μέγεθος', 'Στατικό (προκαθορισμένο)', 'Δυναμικό (ελεύθερη αυξομείωση)', 'Δυναμικό (ελεύθερη αυξομείωση)'],
      },
      {
        cells: ['Θέσεις στη Μνήμη', 'Συνεχόμενες', 'Διάσπαρτες (με δείκτη Επόμενος)', 'Διάσπαρτες (Προηγούμενος & Επόμενος)'],
      },
      {
        cells: ['Προσπέλαση', 'Άμεση / Τυχαία (μέσω δείκτη)', 'Σειριακή (μόνο από Κεφαλή →)', 'Σειριακή (Κεφαλή ↔ Ουρά, αμφίδρομη)'],
      },
      {
        cells: ['Εισαγωγή / Διαγραφή', 'Δεν υποστηρίζονται ως δυναμικές πράξεις (απαιτούν μετατοπίσεις)', 'Γρήγορη (αλλαγή 1–2 δεικτών)', 'Γρήγορη (αλλά ενημέρωση 2–4 δεικτών)'],
      },
      {
        cells: ['Κατάσταση Κενής Δομής', 'Σταθερή δεσμευμένη μνήμη (π.χ. μετρητής στοιχείων = 0)', 'Κεφαλή = NULL (●)', 'Κεφαλή = NULL (●) και Ουρά = NULL (●)'],
      },
      {
        cells: ['Δυαδική Αναζήτηση', 'Ναι (όταν είναι ταξινομημένος)', 'Όχι (αδύνατη η άμεση πρόσβαση στο μέσο)', 'Όχι'],
      },
    ],
  },
  examples: LIST_EXAMPLES,
  traps: [
    {
      title: '1. Δεν υπάρχει τυχαία πρόσβαση στη λίστα',
      description:
        'Σε αντίθεση με τους πίνακες, σε μια συνδεδεμένη λίστα δεν μπορούμε να πάμε απευθείας στο 5ο στοιχείο, ούτε να εφαρμόσουμε δυαδική αναζήτηση.',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Μπορούμε να πηδήξουμε κατευθείαν στον 4ο κόμβο ή να κάνουμε δυαδική αναζήτηση.',
      goodCode: 'Η προσπέλαση ξεκινά από την Κεφαλή (ή και την Ουρά στη διπλή) ακολουθώντας διαδοχικά τους δείκτες.',
    },
    {
      title: '2. Η εισαγωγή & διαγραφή δεν μετακινεί δεδομένα',
      description:
        'Όταν εισάγουμε ή διαγράφουμε έναν κόμβο σε λίστα, τα υπόλοιπα στοιχεία μένουν ακίνητα στη μνήμη — αλλάζουν μόνο τα βέλη (δείκτες).',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Πρέπει να σπρώξουμε όλους τους επόμενους κόμβους μία θέση δεξιά.',
      goodCode: 'Αρκεί η ενημέρωση των δεικτών των γειτονικών κόμβων!',
    },
    {
      title: '3. Τι σημαίνει το σύμβολο ● (NULL)',
      description:
        'Το σύμβολο ● (NULL) δείχνει απουσία επόμενου (ή προηγούμενου) κόμβου: εμφανίζεται στον τελευταίο κόμβο, στον πρώτο κόμβο της διπλής λίστας και στην Κεφαλή όταν η λίστα είναι άδεια. Σε υλοποίηση με παράλληλους πίνακες (δείκτες 1..Ν), το 0 χρησιμοποιείται μόνο ως σύμβαση για το NULL — δεν αποτελεί τιμή δεδομένων ούτε θέση κόμβου.',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Ο τελευταίος κόμβος δείχνει πίσω στον πρώτο ή αποθηκεύει τον αριθμό 0 ως δεδομένο.',
      goodCode: 'Ο δείκτης του τελευταίου κόμβου είναι NULL (●) — τέλος λίστας (σε πίνακες 1..Ν συμβολίζεται συμβατικά με 0).',
    },
    {
      title: '4. Απλή vs Διπλά Συνδεδεμένη Λίστα',
      description:
        'Η διπλά συνδεδεμένη λίστα δίνει ευελιξία κίνησης και προς τις δύο κατευθύνσεις, αλλά απαιτεί περισσότερη μνήμη και πιο προσεκτική ενημέρωση δεικτών.',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Η διπλά συνδεδεμένη λίστα είναι πάντα καλύτερη σε όλα από την απλή.',
      goodCode: 'Κερδίζουμε αμφίδρομη διάσχιση (Κεφαλή & Ουρά), με κόστος επιπλέον μνήμης και πολυπλοκότητας.',
    },
    {
      title: '5. Ενημέρωση Κεφαλής & Σειρά Αλλαγής Δεικτών',
      description:
        'Όταν εισάγουμε ή διαγράφουμε κόμβο στην αρχή της λίστας, πρέπει να ενημερωθεί ο δείκτης Κεφαλή! Επίσης, κατά την εισαγωγή ενδιάμεσα συνδέουμε ΠΡΩΤΑ τον νέο κόμβο με τον επόμενο, ώστε να μη χαθεί η συνέχεια της λίστας.',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Αλλάζουμε πρώτα τον δείκτη του προηγούμενου να δείχνει στον νέο κόμβο (χάνοντας το υπόλοιπο της λίστας).',
      goodCode: 'Πρώτα: Νέος → Επόμενος. Έπειτα: Προηγούμενος → Νέος (ή Κεφαλή → Νέος στην αρχή).',
    },
  ],
};
