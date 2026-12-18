import type {
  CodeExample,
  DSArrayRepresentation,
  DSGraphEdge,
  DSGraphNode,
  SimStep,
  UnitContent,
} from '../../types/aepp';

function buildGraphMatrixRep(
  graphNodes: DSGraphNode[],
  graphEdges: DSGraphEdge[]
): DSArrayRepresentation {
  const n = graphNodes.length;
  const idToIdx = new Map<string, number>();
  graphNodes.forEach((node, idx) => idToIdx.set(node.id, idx));

  const isDirected = graphEdges.some((e) => Boolean(e.directed));
  const isWeighted = graphEdges.some((e) => e.weight !== undefined);

  const grid: Array<Array<number | string>> = Array.from({ length: n }, () =>
    Array.from({ length: n }, () => 0)
  );
  const cellStatuses: Array<Array<'default' | 'active' | 'visited'>> = Array.from({ length: n }, () =>
    Array.from({ length: n }, () => 'default')
  );

  const edgeCountMap = new Map<string, number>();
  graphEdges.forEach((edge) => {
    const u = idToIdx.get(edge.from);
    const v = idToIdx.get(edge.to);
    if (u === undefined || v === undefined) return;
    const key = `${u}-${v}`;
    const prevCount = edgeCountMap.get(key) ?? 0;
    edgeCountMap.set(key, prevCount + 1);

    const val = isWeighted ? (edge.weight ?? 1) : prevCount + 1;
    const st: 'default' | 'active' | 'visited' =
      edge.status === 'active' ? 'active' : edge.status === 'visited' ? 'visited' : 'default';

    grid[u][v] = val;
    if (st === 'active' || cellStatuses[u][v] === 'default') {
      cellStatuses[u][v] = st;
    }

    if (!edge.directed) {
      grid[v][u] = val;
      if (st === 'active' || cellStatuses[v][u] === 'default') {
        cellStatuses[v][u] = st;
      }
    }
  });

  const activeNodes = graphNodes
    .map((node, idx) => (node.status === 'active' || node.status === 'found' ? idx : -1))
    .filter((idx) => idx >= 0);

  return {
    title: 'Υλοποίηση Γράφου με Πίνακα Γειτνίασης Γ[Ν, Ν]',
    caption: isWeighted
      ? 'Το στοιχείο Γ[i, j] αποθηκεύει το βάρος/κόστος της ακμής από τον κόμβο i στον κόμβο j (0 αν δεν συνδέονται).'
      : 'Το στοιχείο Γ[i, j] ισούται με 1 (ή το πλήθος παράλληλων ακμών) όταν υπάρχει ακμή i → j, αλλιώς 0.',
    kind: 'adj-matrix',
    matrix: {
      name: 'Γ',
      labels: graphNodes.map((node) => node.label ?? node.id),
      isDirected,
      isWeighted,
      grid,
      cellStatuses,
      activeNodes,
    },
  };
}

function makeGraphStep(params: {
  condLabel: string;
  vars: Record<string, string | number>;
  explanation: string;
  subtitle?: string;
  diagramCaption?: string;
  graphNodes: DSGraphNode[];
  graphEdges: DSGraphEdge[];
  auxLabel?: string;
  auxItems?: Array<string | number>;
  traversalOrder?: Array<string | number>;
  traversalLabel?: string;
  highlights?: Array<{ label: string; text: string }>;
  stats?: Array<{ label: string; value: string | number }>;
  statusText?: string;
}): SimStep {
  return {
    lineIndex: -1,
    stateKind: 'neutral',
    activeNodeId: 'node-graph',
    condLabel: params.condLabel,
    path: [],
    vars: params.vars,
    outputs: [],
    explanation: params.explanation,
    dsState: {
      mode: 'graph',
      subtitle: params.subtitle,
      diagramCaption: params.diagramCaption,
      graphNodes: params.graphNodes,
      graphEdges: params.graphEdges,
      auxLabel: params.auxLabel,
      auxItems: params.auxItems,
      traversalOrder: params.traversalOrder,
      traversalLabel: params.traversalLabel,
      arrayRepresentation: buildGraphMatrixRep(params.graphNodes, params.graphEdges),
      highlights: params.highlights,
      stats: params.stats,
      statusText: params.statusText,
    },
  };
}

const GRAPH_EXAMPLES: CodeExample[] = [
  {
    id: 'graph-vs-tree',
    title: 'Από Δένδρο σε Γράφο',
    summary:
      'Σύγκριση Δένδρου και Γράφου: κάθε δένδρο είναι γράφος, αλλά ένας γράφος επιτρέπει κύκλους, πολλαπλές συνδέσεις και απουσία ρίζας.',
    inputsSpec: [],
    presets: [
      { label: 'Δένδρο (Ιεραρχία)', values: { mode: 0 } },
      { label: 'Γράφος (Κύκλοι & Δεσμοί)', values: { mode: 1 } },
    ],
    lines: [],
    labels: {
      kind: 'ds-stage',
      input: '',
      out: '',
    },
    buildSteps: (values) => {
      const mode = values.mode ?? 0;

      if (mode === 0) {
        const baseNodes: DSGraphNode[] = [
          { id: 'Α', label: 'Α (Ρίζα)', x: 280, y: 46 },
          { id: 'Β', label: 'Β', x: 165, y: 128 },
          { id: 'Γ', label: 'Γ', x: 395, y: 128 },
          { id: 'Δ', label: 'Δ', x: 105, y: 215 },
          { id: 'Ε', label: 'Ε', x: 225, y: 215 },
          { id: 'Ζ', label: 'Ζ', x: 395, y: 215 },
        ];
        const baseEdges: DSGraphEdge[] = [
          { from: 'Α', to: 'Β', directed: true },
          { from: 'Α', to: 'Γ', directed: true },
          { from: 'Β', to: 'Δ', directed: true },
          { from: 'Β', to: 'Ε', directed: true },
          { from: 'Γ', to: 'Ζ', directed: true },
        ];

        return [
          makeGraphStep({
            condLabel: 'Ιδιότητα 1: Μοναδική Ρίζα',
            subtitle: 'Δένδρο (Ειδική περίπτωση Γράφου)',
            diagramCaption: 'Στο δένδρο υπάρχει 1 ρίζα (Α) από την οποία ξεκινούν όλα τα μονοπάτια',
            graphNodes: baseNodes.map((n) => (n.id === 'Α' ? { ...n, status: 'active' } : n)),
            graphEdges: baseEdges,
            stats: [
              { label: 'Κορυφές', value: 6 },
              { label: 'Ακμές', value: 5 },
              { label: 'Κύκλοι', value: '0 (Απαγορεύονται)' },
            ],
            highlights: [
              { label: 'Κορυφή Α', text: 'Είναι η ρίζα: δεν έχει κανέναν γονέα.' },
              { label: 'Σχέση', text: 'Κάθε δένδρο αποτελεί μια ειδική, περιορισμένη μορφή γράφου.' },
            ],
            vars: {
              'Τύπος Δομής': 'Δένδρο (και Γράφος)',
              'Ρίζα': 'Α (μοναδική)',
              'Κύκλοι': 'Όχι',
              'Πορεία': '1 κατεύθυνση (πάνω → κάτω)',
            },
            explanation:
              'Ένα δένδρο έχει μια ξεχωριστή κορυφή στην κορυφή (ρίζα Α) και αυστηρή ιεραρχία από πάνω προς τα κάτω.',
          }),
          makeGraphStep({
            condLabel: 'Ιδιότητα 2: Ακριβώς 1 γονέας',
            subtitle: 'Δένδρο (Ειδική περίπτωση Γράφου)',
            diagramCaption: 'Κάθε κόμβος εκτός της ρίζας έχει ακριβώς έναν γονέα και κανέναν κύκλο',
            graphNodes: baseNodes.map((n) =>
              n.id === 'Β' || n.id === 'Δ' || n.id === 'Ε' ? { ...n, status: 'visited' } : n
            ),
            graphEdges: baseEdges.map((e) =>
              e.from === 'Β' || e.to === 'Β' ? { ...e, status: 'visited' } : e
            ),
            stats: [
              { label: 'Κορυφές', value: 6 },
              { label: 'Ακμές', value: 5 },
              { label: 'Μοναδικό Μονοπάτι', value: 'Ναι' },
            ],
            highlights: [
              { label: 'Έλεγχος', text: 'Από τη ρίζα Α υπάρχει ένα και μοναδικό μονοπάτι προς κάθε κόμβο.' },
              { label: 'Συμπέρασμα', text: 'Αν προσθέσουμε σύνδεση Δ ↔ Ε ή Δ → Α, η δομή παύει να είναι δένδρο.' },
            ],
            vars: {
              'Τύπος Δομής': 'Δένδρο',
              'Γονείς ανά κόμβο': 'Ακριβώς 1 (εκτός ρίζας)',
              'Κύκλοι': '0',
              'Αντίστροφο': 'Όχι (δεν γυρίζει πίσω)',
            },
            explanation:
              'Επειδή δεν υπάρχουν κύκλοι ούτε δεύτεροι γονείς, η διαδρομή από τη ρίζα σε κάθε κόμβο είναι μοναδική.',
          }),
        ];
      }

      // Mode 1: General Graph
      const nodes: DSGraphNode[] = [
        { id: 'Α', label: 'Α', x: 160, y: 68 },
        { id: 'Β', label: 'Β', x: 390, y: 68 },
        { id: 'Γ', label: 'Γ', x: 115, y: 205 },
        { id: 'Δ', label: 'Δ', x: 280, y: 152 },
        { id: 'Ε', label: 'Ε', x: 435, y: 205 },
      ];
      const edges: DSGraphEdge[] = [
        { from: 'Α', to: 'Β' },
        { from: 'Α', to: 'Γ' },
        { from: 'Α', to: 'Δ' },
        { from: 'Β', to: 'Δ' },
        { from: 'Β', to: 'Ε' },
        { from: 'Γ', to: 'Δ' },
        { from: 'Δ', to: 'Ε' },
      ];

      return [
        makeGraphStep({
          condLabel: 'Χωρίς Ρίζα & Χωρίς Ιεραρχία',
          subtitle: 'Γενικός Γράφος',
          diagramCaption: 'Κάθε κορυφή μπορεί να συνδέεται ελεύθερα με όσες άλλες κορυφές θέλει',
          graphNodes: nodes.map((n) => (n.id === 'Δ' ? { ...n, status: 'active' } : n)),
          graphEdges: edges.map((e) =>
            e.from === 'Δ' || e.to === 'Δ' ? { ...e, status: 'active' } : e
          ),
          auxLabel: 'Γείτονες της κορυφής Δ',
          auxItems: ['Α', 'Β', 'Γ', 'Ε'],
          stats: [
            { label: 'Κορυφές', value: 5 },
            { label: 'Ακμές', value: 7 },
            { label: 'Ρίζα', value: 'Καμία' },
          ],
          highlights: [
            { label: 'Απουσία Ρίζας', text: 'Καμία κορυφή δεν έχει προνομιακή θέση στην κορυφή.' },
            { label: 'Πολλαπλοί Δεσμοί', text: 'Η κορυφή Δ συνδέεται ταυτόχρονα με 4 άλλες κορυφές.' },
          ],
          vars: {
            'Τύπος Δομής': 'Γενικός Γράφος',
            'Ρίζα': 'Δεν υπάρχει',
            'Συνδέσεις του Δ': 4,
            'Είναι Δένδρο;': 'Όχι',
          },
          explanation:
            'Στον γράφο καταργείται η έννοια της ρίζας και του "γονέα": οι κορυφές συνδέονται ελεύθερα μεταξύ τους.',
        }),
        makeGraphStep({
          condLabel: 'Παρουσία Κύκλου (Α - Β - Δ - Α)',
          subtitle: 'Γενικός Γράφος',
          diagramCaption: 'Σε έναν γράφο μπορούμε να ξεκινήσουμε από μια κορυφή και να επιστρέψουμε σε αυτήν (κύκλος)',
          graphNodes: nodes.map((n) =>
            n.id === 'Α' || n.id === 'Β' || n.id === 'Δ' ? { ...n, status: 'found' } : n
          ),
          graphEdges: edges.map((e) =>
            (e.from === 'Α' && e.to === 'Β') ||
            (e.from === 'Β' && e.to === 'Δ') ||
            (e.from === 'Α' && e.to === 'Δ')
              ? { ...e, status: 'visited' }
              : e
          ),
          traversalLabel: 'Κλειστό μονοπάτι (Κύκλος)',
          traversalOrder: ['Α', 'Β', 'Δ', 'Α'],
          stats: [
            { label: 'Κύκλος', value: 'Α — Β — Δ — Α' },
            { label: 'Είναι Δένδρο;', value: 'Όχι' },
          ],
          highlights: [
            { label: 'Βασικός Κανόνας', text: 'Επειδή περιέχει κύκλο, αυτός ο γράφος ΔΕΝ μπορεί να είναι δένδρο.' },
            { label: 'Χρήση', text: 'Ιδανικός για δρόμους, δίκτυα υπολογιστών και κοινωνικά δίκτυα.' },
          ],
          vars: {
            'Κύκλος': 'Α - Β - Δ - Α',
            'Περιορισμός': 'Επιτρέπονται κύκλοι',
            'Κανόνας': 'Κάθε δένδρο είναι γράφος, όχι το αντίστροφο',
          },
          explanation:
            'Η διαδρομή Α — Β — Δ — Α σχηματίζει κύκλο. Ένα δένδρο δεν επιτρέπει ποτέ κύκλους, ενώ ένας γράφος τούς επιτρέπει.',
        }),
      ];
    },
  },
  {
    id: 'graph-undirected-facebook',
    title: 'Μη Κατευθυνόμενος (Facebook)',
    summary:
      'Αμφίδρομες συνδέσεις φιλίας στο Facebook: αν ο Πέτρος είναι φίλος με τη Μαρία, τότε και η Μαρία είναι φίλη με τον Πέτρο.',
    inputsSpec: [],
    presets: [{ label: 'Κοινωνικό Δίκτυο (Φιλίες)', values: { p: 0 } }],
    lines: [],
    labels: {
      kind: 'ds-stage',
      input: '',
      out: '',
    },
    buildSteps: () => {
      const nodes: DSGraphNode[] = [
        { id: 'Μαρία', label: 'Μαρία', x: 135, y: 78 },
        { id: 'Πέτρος', label: 'Πέτρος', x: 285, y: 140 },
        { id: 'Ελένη', label: 'Ελένη', x: 135, y: 205 },
        { id: 'Νίκος', label: 'Νίκος', x: 435, y: 78 },
        { id: 'Άννα', label: 'Άννα', x: 435, y: 205 },
      ];
      const edges: DSGraphEdge[] = [
        { from: 'Μαρία', to: 'Πέτρος', directed: false },
        { from: 'Μαρία', to: 'Ελένη', directed: false },
        { from: 'Πέτρος', to: 'Ελένη', directed: false },
        { from: 'Πέτρος', to: 'Νίκος', directed: false },
        { from: 'Νίκος', to: 'Άννα', directed: false },
        { from: 'Πέτρος', to: 'Άννα', directed: false },
      ];

      return [
        makeGraphStep({
          condLabel: 'Ορισμός Μη Κατευθυνόμενου Γράφου',
          subtitle: 'Ακμές χωρίς βέλη (Αμφίδρομη σχέση)',
          diagramCaption: 'Οι κορυφές είναι τα προφίλ χρηστών και οι ακμές οι αμοιβαίες φιλίες',
          graphNodes: nodes,
          graphEdges: edges,
          stats: [
            { label: 'Χρήστες (Κορυφές)', value: 5 },
            { label: 'Φιλίες (Ακμές)', value: 6 },
            { label: 'Είδος Ακμής', value: 'Μη κατευθυνόμενη' },
          ],
          highlights: [
            { label: 'Συμμετρία', text: 'Οι γραμμές δεν έχουν βέλη γιατί η φιλία ισχύει και προς τις δύο κατευθύνσεις.' },
            { label: 'Παράδειγμα', text: 'Ο σύνδεσμος Μαρία — Πέτρος σημαίνει ότι βλέπει ο ένας το προφίλ του άλλου.' },
          ],
          vars: {
            'Πλατφόρμα': 'Facebook',
            'Σχέση': 'Αμφίδρομη φιλία',
            'Ακμές': 'Απλές γραμμές (χωρίς βέλη)',
          },
          explanation:
            'Στο Facebook η σχέση «είναι φίλος με» είναι αμφίδρομη: αρκεί μια απλή γραμμή χωρίς κατεύθυνση ανάμεσα σε δύο χρήστες.',
        }),
        makeGraphStep({
          condLabel: 'Αμφίδρομη Επικοινωνία: Πέτρος',
          subtitle: 'Καταμέτρηση φίλων κορυφής',
          diagramCaption: 'Η κορυφή Πέτρος συνδέεται άμεσα με 4 φίλους (Μαρία, Ελένη, Νίκος, Άννα)',
          graphNodes: nodes.map((n) =>
            n.id === 'Πέτρος' ? { ...n, status: 'active' } : { ...n, status: 'visited' }
          ),
          graphEdges: edges.map((e) =>
            e.from === 'Πέτρος' || e.to === 'Πέτρος' ? { ...e, status: 'active' } : e
          ),
          auxLabel: 'Κύκλος φίλων του Πέτρου',
          auxItems: ['Μαρία', 'Ελένη', 'Νίκος', 'Άννα'],
          stats: [
            { label: 'Φίλοι Πέτρου', value: 4 },
            { label: 'Κατεύθυνση', value: 'Αμφίδρομη (↔)' },
          ],
          highlights: [
            { label: 'Ακμή Πέτρος — Νίκος', text: 'Δεν ξεχωρίζουμε αρχή και τέλος: (Πέτρος, Νίκος) = (Νίκος, Πέτρος).' },
          ],
          vars: {
            'Επιλεγμένος Χρήστης': 'Πέτρος',
            'Συνδεδεμένοι Φίλοι': 4,
            'Ιδιότητα': 'Αμοιβαία σύνδεση',
          },
          explanation:
            'Όταν επιλέγουμε τον Πέτρο, βλέπουμε όλες τις αμφίδρομες φιλίες του. Κάθε σύνδεση μετράει το ίδιο και για τα δύο πρόσωπα.',
        }),
        makeGraphStep({
          condLabel: 'Κοινή Παρέα (Κύκλος Φιλίας)',
          subtitle: 'Κλειστό τρίγωνο φιλίας',
          diagramCaption: 'Η Μαρία, ο Πέτρος και η Ελένη είναι όλοι φίλοι μεταξύ τους σχηματίζοντας τρίγωνο',
          graphNodes: nodes.map((n) =>
            n.id === 'Μαρία' || n.id === 'Πέτρος' || n.id === 'Ελένη'
              ? { ...n, status: 'found' }
              : n
          ),
          graphEdges: edges.map((e) =>
            (e.from === 'Μαρία' && (e.to === 'Πέτρος' || e.to === 'Ελένη')) ||
            (e.from === 'Πέτρος' && e.to === 'Ελένη')
              ? { ...e, status: 'visited' }
              : e
          ),
          traversalLabel: 'Τρίγωνο φιλίας',
          traversalOrder: ['Μαρία', 'Πέτρος', 'Ελένη', 'Μαρία'],
          stats: [
            { label: 'Νίκος', value: '2 φίλοι (Πέτρος, Άννα)' },
            { label: 'Μαρία', value: '2 φίλοι (Πέτρος, Ελένη)' },
          ],
          highlights: [
            { label: 'Συμπέρασμα', text: 'Σε μη κατευθυνόμενο γράφο η σειρά των δύο κορυφών σε μια ακμή δεν έχει σημασία.' },
          ],
          vars: {
            'Εντοπισμένη Ομάδα': 'Μαρία, Πέτρος, Ελένη',
            'Τύπος Γράφου': 'Μη κατευθυνόμενος',
          },
          explanation:
            'Μέσα σε ένα κοινωνικό δίκτυο οι αμοιβαίες φιλίες σχηματίζουν ομάδες (τρίγωνα και κύκλους) που αναγνωρίζουμε εύκολα στο σχήμα.',
        }),
      ];
    },
  },
  {
    id: 'graph-directed-web-twitter',
    title: 'Κατευθυνόμενος (Twitter & WWW)',
    summary:
      'Στο Twitter και στις ιστοσελίδες (WWW) οι σύνδεσμοι έχουν κατεύθυνση (προέλευση → προορισμός).',
    inputsSpec: [],
    presets: [
      { label: 'Twitter (Follow)', values: { scene: 0 } },
      { label: 'Παγκόσμιος Ιστός (WWW)', values: { scene: 1 } },
    ],
    lines: [],
    labels: {
      kind: 'ds-stage',
      input: '',
      out: '',
    },
    buildSteps: (values) => {
      const scene = values.scene ?? 0;

      if (scene === 0) {
        const nodes: DSGraphNode[] = [
          { id: 'Ελένη', label: 'Ελένη', x: 145, y: 78 },
          { id: 'Κώστας', label: 'Κώστας', x: 415, y: 78 },
          { id: 'Άρης', label: 'Άρης', x: 145, y: 205 },
          { id: 'Σοφία', label: 'Σοφία', x: 415, y: 205 },
        ];
        const edgesBase: DSGraphEdge[] = [
          { from: 'Ελένη', to: 'Κώστας', directed: true },
          { from: 'Άρης', to: 'Κώστας', directed: true },
          { from: 'Σοφία', to: 'Ελένη', directed: true, curveOffset: -18 },
          { from: 'Ελένη', to: 'Σοφία', directed: true, curveOffset: -18 },
        ];

        return [
          makeGraphStep({
            condLabel: 'Μονόδρομο Follow (Α → Β)',
            subtitle: 'Κατευθυνόμενος Γράφος (Twitter)',
            diagramCaption: 'Η Ελένη και ο Άρης ακολουθούν τον Κώστα, χωρίς ο Κώστας να τους ακολουθεί πίσω',
            graphNodes: nodes.map((n) =>
              n.id === 'Κώστας' ? { ...n, status: 'active' } : n
            ),
            graphEdges: edgesBase.map((e) =>
              e.to === 'Κώστας' ? { ...e, status: 'active' } : e
            ),
            auxLabel: 'Ακολουθούν τον Κώστα (Εισερχόμενα βέλη)',
            auxItems: ['Ελένη → Κώστας', 'Άρης → Κώστας'],
            stats: [
              { label: 'Ακόλουθοι Κώστα', value: 2 },
              { label: 'Ακολουθεί ο Κώστας', value: 0 },
            ],
            highlights: [
              { label: 'Προέλευση → Προορισμός', text: 'Το βέλος δείχνει ποιος ακολουθεί ποιον. Η σχέση ΔΕΝ είναι υποχρεωτικά αμοιβαία.' },
            ],
            vars: {
              'Τύπος Γράφου': 'Κατευθυνόμενος',
              'Σύνδεση': 'Ελένη → Κώστας (μονόδρομος)',
              'Ερώτηση Κατανόησης': 'Τι γίνεται αν ακολουθήσει πίσω;',
            },
            explanation:
              'Στο Twitter η σχέση «ακολουθώ (follow)» είναι μονόδρομη. Τα βέλη φεύγουν από τον ακόλουθο και δείχνουν προς τον λογαριασμό που παρακολουθεί.',
          }),
          makeGraphStep({
            condLabel: 'Αμοιβαίο Follow (Ελένη ↔ Σοφία)',
            subtitle: 'Δύο αντίθετα βέλη μεταξύ ίδιων κορυφών',
            diagramCaption: 'Όταν δύο χρήστες ακολουθούν ο ένας τον άλλον, υπάρχουν δύο αντίθετα τόξα',
            graphNodes: nodes.map((n) =>
              n.id === 'Ελένη' || n.id === 'Σοφία' ? { ...n, status: 'found' } : n
            ),
            graphEdges: edgesBase.map((e) =>
              (e.from === 'Ελένη' && e.to === 'Σοφία') ||
              (e.from === 'Σοφία' && e.to === 'Ελένη')
                ? { ...e, status: 'visited' }
                : e
            ),
            auxLabel: 'Αμφίδρομη σχέση με 2 τόξα',
            auxItems: ['Ελένη → Σοφία', 'Σοφία → Ελένη'],
            stats: [
              { label: 'Μονόδρομο Follow', value: '1 βέλος' },
              { label: 'Αμοιβαίο Follow', value: '2 αντίθετα βέλη' },
            ],
            highlights: [
              { label: 'Παρατήρηση', text: 'Αν ο Κώστας ακολουθήσει πίσω την Ελένη, προσθέτουμε νέο βέλος Κώστας → Ελένη.' },
            ],
            vars: {
              'Σύνδεση': 'Ελένη → Σοφία & Σοφία → Ελένη',
              'Καινοτομία': 'Κατεύθυνση (προσανατολισμός)',
            },
            explanation:
              'Αν και οι δύο ακολουθούν ο ένας τον άλλον (Ελένη και Σοφία), στον κατευθυνόμενο γράφο αυτό φαίνεται με δύο αντίθετα βέλη.',
          }),
        ];
      }

      // Scene 1: WWW (Fig 1.3.29)
      const webNodes: DSGraphNode[] = [
        { id: 'R', label: 'Σελίδα R', x: 110, y: 78 },
        { id: 'Q', label: 'Σελίδα Q', x: 280, y: 66 },
        { id: 'C', label: 'Σελίδα C', x: 445, y: 112 },
        { id: 'Z', label: 'Σελίδα Z', x: 280, y: 205 },
        { id: 'H', label: 'Σελίδα H', x: 110, y: 205 },
      ];
      const webEdges: DSGraphEdge[] = [
        { from: 'R', to: 'Q', directed: true },
        { from: 'Q', to: 'C', directed: true },
        { from: 'R', to: 'H', directed: true },
        { from: 'H', to: 'Z', directed: true },
        { from: 'C', to: 'Z', directed: true, curveOffset: -20 },
        { from: 'Z', to: 'C', directed: true, curveOffset: -20 },
      ];

      return [
        makeGraphStep({
          condLabel: 'Μονόδρομοι Υπερσύνδεσμοι (Links)',
          subtitle: 'Παγκόσμιος Ιστός — WWW',
          diagramCaption: 'Κάθε ιστοσελίδα είναι κορυφή και κάθε υπερσύνδεσμος (link) είναι ένα κατευθυνόμενο τόξο',
          graphNodes: webNodes.map((n) =>
            n.id === 'R' || n.id === 'Q' ? { ...n, status: 'active' } : n
          ),
          graphEdges: webEdges.map((e) =>
            e.from === 'R' && e.to === 'Q' ? { ...e, status: 'active' } : e
          ),
          traversalLabel: 'Πλοήγηση από R',
          traversalOrder: ['Σελίδα R', 'Σελίδα Q', 'Σελίδα C'],
          stats: [
            { label: 'Ιστοσελίδες', value: 5 },
            { label: 'Υπερσύνδεσμοι', value: 6 },
          ],
          highlights: [
            { label: 'Μονόδρομος R → Q', text: 'Η σελίδα R έχει link προς την Q, αλλά η Q δεν έχει link επιστροφής προς την R.' },
          ],
          vars: {
            'Παράδειγμα': 'Παγκόσμιος Ιστός (WWW)',
            'Ενεργός Σύνδεσμος': 'Σελίδα R → Σελίδα Q',
            'Επιστροφή Q → R': 'Δεν υπάρχει',
          },
          explanation:
            'Στο Διαδίκτυο οι υπερσύνδεσμοι είναι μονόδρομοι: το ότι η σελίδα R σε οδηγεί στη σελίδα Q δεν σημαίνει ότι η Q περιέχει σύνδεσμο προς την R.',
        }),
        makeGraphStep({
          condLabel: 'Αμφίδρομοι Σύνδεσμοι (C ↔ Z)',
          subtitle: 'Παγκόσμιος Ιστός — WWW',
          diagramCaption: 'Οι σελίδες C και Z συνδέονται αμοιβαία με δύο αντίθετα βέλη (C → Z και Z → C)',
          graphNodes: webNodes.map((n) =>
            n.id === 'C' || n.id === 'Z' ? { ...n, status: 'found' } : n
          ),
          graphEdges: webEdges.map((e) =>
            (e.from === 'C' && e.to === 'Z') || (e.from === 'Z' && e.to === 'C')
              ? { ...e, status: 'visited' }
              : e
          ),
          auxLabel: 'Αμοιβαίοι σύνδεσμοι',
          auxItems: ['Σελίδα C → Σελίδα Z', 'Σελίδα Z → Σελίδα C'],
          stats: [
            { label: 'Τύπος Γράφου', value: 'Κατευθυνόμενος' },
            { label: 'Μεταξύ C & Z', value: '2 αντίθετοι σύνδεσμοι' },
          ],
          highlights: [
            { label: 'Συμπέρασμα', text: 'Ο Παγκόσμιος Ιστός είναι ένας τεράστιος κατευθυνόμενος γράφος.' },
          ],
          vars: {
            'Μονόδρομα links': 'R→Q, Q→C, R→H, H→Z',
            'Αμφίδρομα links': 'C→Z και Z→C',
          },
          explanation:
            'Όταν δύο ιστοσελίδες παραπέμπουν η μία στην άλλη (όπως οι C και Z), σχηματίζουν δύο αντίθετα κατευθυνόμενα τόξα.',
        }),
      ];
    },
  },
  {
    id: 'graph-weighted-taxi',
    title: 'Βεβαρημένος Γράφος (Κέντρο Ταξί)',
    summary:
      'Οι ακμές έχουν βάρη (αποστάσεις σε χιλιόμετρα) για να βρεθεί το πιο κοντινό ταξί στον επιβάτη.',
    inputsSpec: [],
    presets: [{ label: 'Κλήση Ταξί (Αποστάσεις σε km)', values: { t: 0 } }],
    lines: [],
    labels: {
      kind: 'ds-stage',
      input: '',
      out: '',
    },
    buildSteps: () => {
      const nodes: DSGraphNode[] = [
        { id: 'P', label: 'Επιβάτης', x: 280, y: 140 },
        { id: 'A', label: 'Ταξί Α', x: 115, y: 58 },
        { id: 'B', label: 'Ταξί Β', x: 280, y: 42 },
        { id: 'Γ', label: 'Ταξί Γ', x: 445, y: 58 },
        { id: 'Δ', label: 'Ταξί Δ', x: 115, y: 222 },
        { id: 'E', label: 'Ταξί Ε', x: 280, y: 238 },
        { id: 'ΣΤ', label: 'Ταξί ΣΤ', x: 445, y: 222 },
      ];
      const edges: DSGraphEdge[] = [
        { from: 'P', to: 'A', weight: '12 km' },
        { from: 'P', to: 'B', weight: '5 km' },
        { from: 'P', to: 'Γ', weight: '10 km' },
        { from: 'P', to: 'Δ', weight: '7 km' },
        { from: 'P', to: 'E', weight: '13 km' },
        { from: 'P', to: 'ΣΤ', weight: '20 km' },
      ];

      return [
        makeGraphStep({
          condLabel: 'Μοντελοποίηση ως Βεβαρημένος Γράφος',
          subtitle: 'Τηλεφωνικό Κέντρο Ταξί',
          diagramCaption: 'Κάθε ακμή έχει ένα βάρος (αριθμό): την απόσταση του κάθε ταξί από τον επιβάτη',
          graphNodes: nodes.map((n) => (n.id === 'P' ? { ...n, status: 'active' } : n)),
          graphEdges: edges,
          auxLabel: 'Αποστάσεις διαθέσιμων ταξί',
          auxItems: ['Α: 12 km', 'Β: 5 km', 'Γ: 10 km', 'Δ: 7 km', 'Ε: 13 km', 'ΣΤ: 20 km'],
          stats: [
            { label: 'Διαθέσιμα Ταξί', value: 6 },
            { label: 'Μέτρο Βάρους', value: 'Απόσταση (km)' },
          ],
          highlights: [
            { label: 'Βεβαρημένος Γράφος', text: 'Ονομάζεται ο γράφος στον οποίο κάθε ακμή συνοδεύεται από μια αριθμητική τιμή (βάρος).' },
          ],
          vars: {
            'Αφετηρία': 'Επιβάτης',
            'Επιλογές': '6 ταξί (Α έως ΣΤ)',
            'Κριτήριο': 'Ελάχιστη απόσταση (km)',
          },
          explanation:
            'Ένα τηλεφωνικό κέντρο ταξί βλέπει τον επιβάτη και τα 6 διαθέσιμα οχήματα ως κορυφές, ενώ οι αποστάσεις τους σημειώνονται ως βάρη πάνω στις ακμές.',
        }),
        makeGraphStep({
          condLabel: 'Σύγκριση Βαρών (5 km < 7 km < 10 km...)',
          subtitle: 'Αναζήτηση μικρότερης διαδρομής',
          diagramCaption: 'Συγκρίνουμε τα βάρη των ακμών για να εντοπίσουμε το πιο κοντινό όχημα',
          graphNodes: nodes.map((n) =>
            n.id === 'P'
              ? { ...n, status: 'active' }
              : n.id === 'B' || n.id === 'Δ'
                ? { ...n, status: 'queue' }
                : n
          ),
          graphEdges: edges.map((e) =>
            e.to === 'B' || e.to === 'Δ' ? { ...e, status: 'active' } : e
          ),
          stats: [
            { label: 'Ταξί Β', value: '5 km (Υποψήφιο)' },
            { label: 'Ταξί Δ', value: '7 km' },
            { label: 'Μακρύτερο (ΣΤ)', value: '20 km' },
          ],
          highlights: [
            { label: 'Γιατί μετράει το βάρος', text: 'Δεν αρκεί να ξέρουμε ποιοι συνδέονται, αλλά πόσο "κοστίζει" κάθε σύνδεση.' },
          ],
          vars: {
            'Υποψήφιο 1': 'Ταξί Δ (7 km)',
            'Υποψήφιο 2': 'Ταξί Β (5 km)',
            'Καλύτερο έως τώρα': 'Ταξί Β (5 km)',
          },
          explanation:
            'Από τις έξι ακμές ξεχωρίζουν οι μικρότερες αποστάσεις: το Ταξί Δ στα 7 km και το Ταξί Β στα 5 km.',
        }),
        makeGraphStep({
          condLabel: 'Επιλογή Βέλτιστης Διαδρομής: Ταξί Β',
          subtitle: 'Επιλογή Κοντινότερου Οχήματος',
          diagramCaption: 'Το κέντρο στέλνει το Ταξί Β, διότι έχει το μικρότερο βάρος ακμής (5 km)',
          graphNodes: nodes.map((n) =>
            n.id === 'P' || n.id === 'B' ? { ...n, status: 'found' } : n
          ),
          graphEdges: edges.map((e) => (e.to === 'B' ? { ...e, status: 'visited' } : e)),
          traversalLabel: 'Επιλεγμένο όχημα',
          traversalOrder: ['Ταξί Β', '5 km', 'Επιβάτης'],
          stats: [
            { label: 'Βέλτιστη Επιλογή', value: 'Ταξί Β' },
            { label: 'Ελάχιστο Βάρος', value: '5 km' },
          ],
          highlights: [
            { label: 'Εφαρμογή', text: 'Ίδια λογική χρησιμοποιούν τα GPS και οι χάρτες πλοήγησης για την πιο σύντομη διαδρομή.' },
          ],
          vars: {
            'Αποτέλεσμα': 'Αποστολή Ταξί Β',
            'Ελάχιστη Απόσταση': '5 km',
            'Είδος Δομής': 'Βεβαρημένος Γράφος',
          },
          explanation:
            'Επιλέγεται το Ταξί Β με απόσταση 5 km. Τα βάρη επιτρέπουν στους γράφους να βρίσκουν τη συντομότερη ή οικονομικότερη λύση.',
        }),
      ];
    },
  },
  {
    id: 'graph-konigsberg',
    title: 'Οι 7 Γέφυρες του Königsberg',
    summary:
      'Το ιστορικό πρόβλημα του Euler (1736): μπορούμε να περάσουμε από κάθε μία από τις 7 γέφυρες ακριβώς μία φορά;',
    inputsSpec: [],
    presets: [{ label: 'Πρόβλημα 7 Γεφυρών (Euler)', values: { k: 0 } }],
    lines: [],
    labels: {
      kind: 'ds-stage',
      input: '',
      out: '',
    },
    buildSteps: () => {
      // Classic Euler representation:
      // 4 landmasses: A (top), B (center island), C (bottom), D (right bank)
      // 7 bridges: 2 between A-B, 2 between B-C, 1 between A-D, 1 between B-D, 1 between C-D
      // Degrees: A=3, B=5, C=3, D=3 -> All 4 odd!
      const nodes: DSGraphNode[] = [
        { id: 'A', label: 'Περιοχή A', subLabel: '3 γέφυρες', x: 185, y: 46 },
        { id: 'B', label: 'Νησί B', subLabel: '5 γέφυρες', x: 185, y: 140 },
        { id: 'C', label: 'Περιοχή C', subLabel: '3 γέφυρες', x: 185, y: 234 },
        { id: 'D', label: 'Περιοχή D', subLabel: '3 γέφυρες', x: 430, y: 140 },
      ];
      const edges: DSGraphEdge[] = [
        { from: 'A', to: 'B', label: '1', curveOffset: -24 },
        { from: 'A', to: 'B', label: '2', curveOffset: 24 },
        { from: 'B', to: 'C', label: '3', curveOffset: -24 },
        { from: 'B', to: 'C', label: '4', curveOffset: 24 },
        { from: 'A', to: 'D', label: '5' },
        { from: 'B', to: 'D', label: '6' },
        { from: 'C', to: 'D', label: '7' },
      ];

      return [
        makeGraphStep({
          condLabel: 'Μετατροπή Χάρτη σε Γράφο (Euler)',
          subtitle: 'Ιστορικό Πρόβλημα Königsberg',
          diagramCaption: 'Οι 4 περιοχές ξηράς (A, B, C, D) γίνονται κορυφές και οι 7 γέφυρες γίνονται ακμές',
          graphNodes: nodes,
          graphEdges: edges,
          stats: [
            { label: 'Περιοχές (Κορυφές)', value: 4 },
            { label: 'Γέφυρες (Ακμές)', value: 7 },
          ],
          highlights: [
            { label: 'Η Ιδέα του Euler', text: 'Αντικατέστησε τα κτίρια και τα σχήματα του χάρτη μόνο με σημεία (κορυφές) και συνδέσεις (ακμές).' },
          ],
          vars: {
            'Πόλη': 'Königsberg (1736)',
            'Κορυφές': 'A, B, C, D',
            'Ακμές': '7 γέφυρες',
          },
          explanation:
            'Ο μαθηματικός Leonhard Euler έλυσε το διάσημο γρίφο μετατρέποντας τον χάρτη της πόλης σε γράφο: οι 4 όχθες/νησιά έγιναν κορυφές και οι 7 γέφυρες ακμές.',
        }),
        makeGraphStep({
          condLabel: 'Μέτρηση Γεφυρών ανά Περιοχή',
          subtitle: 'Όλες οι κορυφές έχουν περιττό πλήθος ακμών',
          diagramCaption: 'Κοιτάξτε τις γέφυρες κάθε περιοχής: A→3, B→5, C→3, D→3 (όλοι περιττοί αριθμοί!)',
          graphNodes: nodes.map((n) => ({ ...n, status: 'active' })),
          graphEdges: edges.map((e) =>
            e.from === 'B' || e.to === 'B' ? { ...e, status: 'active' } : e
          ),
          auxLabel: 'Πλήθος γεφυρών ανά κορυφή',
          auxItems: ['A: 3 (περιττός)', 'B: 5 (περιττός)', 'C: 3 (περιττός)', 'D: 3 (περιττός)'],
          stats: [
            { label: 'Κορυφές με περιττό πλήθος', value: '4 / 4' },
            { label: 'Απαιτείται για πέρασμα', value: '0 ή 2 περιττές' },
          ],
          highlights: [
            { label: 'Γιατί μετράει το πλήθος;', text: 'Κάθε φορά που μπαίνεις σε μια περιοχή και βγαίνεις από αυτήν, χρησιμοποιείς 2 γέφυρες (ζευγάρι).' },
          ],
          vars: {
            'Γέφυρες A': 3,
            'Γέφυρες B': 5,
            'Γέφυρες C': 3,
            'Γέφυρες D': 3,
          },
          explanation:
            'Σε κάθε ενδιάμεση περιοχή, όσες φορές μπαίνεις πρέπει να μπορείς και να βγεις (ζυγός αριθμός). Μόνο η αρχή και το τέλος της βόλτας επιτρέπεται να έχουν περιττό πλήθος γεφυρών.',
        }),
        makeGraphStep({
          condLabel: 'Συμπέρασμα: Αδύνατος Περίπατος!',
          subtitle: 'Γέννηση της Θεωρίας Γράφων',
          diagramCaption: 'Επειδή και οι 4 κορυφές έχουν περιττό πλήθος γεφυρών, ΔΕΝ γίνεται να περάσουμε από τις 7 γέφυρες από μία φορά',
          graphNodes: nodes.map((n) => ({ ...n, status: 'found' })),
          graphEdges: edges.map((e) => ({ ...e, status: 'visited' })),
          stats: [
            { label: 'Απάντηση', value: 'ΑΔΥΝΑΤΟ' },
            { label: 'Κληρονομιά', value: 'Αρχή της Θεωρίας Γράφων' },
          ],
          highlights: [
            { label: 'Βασικό Αποτέλεσμα', text: 'Ένα τόσο δύσκολο πρόβλημα λύθηκε αμέσως μόλις το αναπαραστήσαμε ως γράφο!' },
          ],
          vars: {
            'Λύση': 'Αδύνατο με 4 περιττές κορυφές',
            'Κανόνας Euler': 'Έως 2 περιττές κορυφές',
          },
          explanation:
            'Με 4 κορυφές να έχουν περιττό αριθμό γεφυρών (3, 5, 3, 3), ο περίπατος είναι αδύνατος. Έτσι γεννήθηκε η Θεωρία Γράφων!',
        }),
      ];
    },
  },
];

export const DS_GRAPHS_UNIT: UnitContent = {
  id: 'ds-graphs',
  shortTitle: 'Γράφοι',
  title: 'Δομές Δεδομένων: Γράφοι',
  subtitle:
    'Κορυφές, ακμές, κατευθυνόμενοι και μη κατευθυνόμενοι γράφοι, βάρη και χαρακτηριστικά παραδείγματα (WWW, Facebook, Twitter, Königsberg).',
  syntaxTitle: '1. Τι είναι ο Γράφος & Πού Χρησιμοποιείται',
  syntaxCode:
    'Σύνολο κορυφών (κόμβων) και ακμών (τόξων) που συνδέουν ζεύγη κορυφών.\n' +
    'Γενικότερη μη γραμμική / μη ιεραρχική δομή από το δένδρο: δεν υπάρχει ρίζα και επιτρέπονται κύκλοι.\n' +
    'Μη κατευθυνόμενος γράφος: αμφίδρομες συνδέσεις (χωρίς βέλη, π.χ. φιλίες Facebook).\n' +
    'Κατευθυνόμενος γράφος: μονόδρομες συνδέσεις με βέλος προέλευση → προορισμός (π.χ. WWW, Twitter).\n' +
    'Βεβαρημένος γράφος: οι ακμές φέρουν αριθμητικό βάρος (π.χ. αποστάσεις, χρόνος, κόστος).',
  syntaxDescription:
    'Ένας γράφος αποτελείται από ένα σύνολο κορυφών (n) και ένα σύνολο ακμών (m) που συνδέουν ζεύγη κορυφών. Κάθε δένδρο είναι ειδική περίπτωση συνεκτικού γράφου χωρίς κύκλους (m = n - 1), ενώ στους γράφους επιτρέπονται κύκλοι, ελεύθερες συνδέσεις και βάρη, με έμφαση στη μοντελοποίηση δικτύων και στις διαδρομές Euler (7 Γέφυρες Königsberg).',
  secondaryTheory: {
    title: '2. Σύγκριση & Ιδιότητες: Δένδρα, Μη Κατευθυνόμενοι & Κατευθυνόμενοι Γράφοι',
    headers: ['Χαρακτηριστικό', 'Δένδρο', 'Μη Κατευθυνόμενος Γράφος', 'Κατευθυνόμενος Γράφος'],
    rows: [
      {
        cells: ['Υπάρχει Ρίζα;', 'Ναι, μοναδική κορυφή στην κορυφή', 'Όχι', 'Όχι'],
      },
      {
        cells: ['Επιτρέπονται Κύκλοι;', 'Όχι (απαγορεύονται αυστηρά)', 'Ναι', 'Ναι'],
      },
      {
        cells: ['Κατεύθυνση Ακμών', 'Ιεραρχική (γονέας → παιδί)', 'Αμφίδρομη (χωρίς βέλη)', 'Μονόδρομη (με βέλος →)'],
      },
      {
        cells: ['Πλήθος Ακμών (m)', 'Πάντα m = n - 1 (συνεκτικό)', 'Έως n * (n - 1) / 2 (απλός)', 'Έως n * (n - 1) (απλός, χωρίς βρόχους)'],
      },
      {
        cells: ['Βαθμός Κορυφής & Euler', 'Κάθε κόμβος έχει 1 γονέα (εκτός ρίζας)', 'Άθροισμα βαθμών = 2 * m · Euler: 0 ή 2 περιττές', 'Διάκριση εσωτερικού & εξωτερικού βαθμού'],
      },
      {
        cells: ['Χαρακτηριστικά Παραδείγματα', 'Δένδρο φακέλων, Αποφάσεων, ΔΔΑ', 'Φιλίες Facebook, 7 Γέφυρες Euler', 'Παγκόσμιος Ιστός (WWW), Twitter'],
      },
      {
        cells: ['Με Βάρη στις Ακμές', 'Σπάνια (συνήθως σε γράφους)', 'Βεβαρημένος (π.χ. αποστάσεις χάρτη)', 'Βεβαρημένος (π.χ. μονόδρομοι πόλης)'],
      },
    ],
  },
  examples: GRAPH_EXAMPLES,
  traps: [
    {
      title: '1. «Κάθε γράφος είναι δένδρο»',
      description:
        'Προσοχή στη φορά της πρότασης! Τα δένδρα είναι υποσύνολο των γράφων, όχι το αντίστροφο.',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Κάθε γράφος είναι και δένδρο, αφού αποτελείται από κόμβους και ακμές.',
      goodCode: 'Κάθε δένδρο είναι γράφος, αλλά ένας γράφος με κύκλους ή χωρίς ρίζα ΔΕΝ είναι δένδρο.',
    },
    {
      title: '2. Σύγχυση Facebook (Αμφίδρομο) vs Twitter (Μονόδρομο)',
      description:
        'Στο Facebook η φιλία ισχύει υποχρεωτικά και για τους δύο, ενώ στο Twitter (και στο WWW) η σύνδεση έχει κατεύθυνση.',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Τόσο το Facebook όσο και το Twitter είναι μη κατευθυνόμενοι γράφοι.',
      goodCode: 'Facebook → Μη κατευθυνόμενος (αμφίδρομος) · Twitter & WWW → Κατευθυνόμενοι (με βέλη).',
    },
    {
      title: '3. «Αμφίδρομη σύνδεση» σε Κατευθυνόμενο Γράφο',
      description:
        'Σε έναν κατευθυνόμενο γράφο (π.χ. WWW ή Twitter), δύο κόμβοι μπορούν να συνδέονται αμοιβαία μόνο με δύο αντίθετα βέλη.',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Αν μια ιστοσελίδα C δείχνει στη Z, τότε αυτόματα και η Z δείχνει στη C.',
      goodCode: 'Αν η C δείχνει στη Z και η Z δείχνει στην C, σχεδιάζουμε δύο ξεχωριστά αντίθετα τόξα (C → Z και Z → C).',
    },
    {
      title: '4. Μοντελοποίηση των 7 Γεφυρών του Königsberg',
      description:
        'Οι μαθητές συχνά μπερδεύουν τι αναπαριστούν οι κορυφές και τι οι ακμές στο πρόβλημα του Euler.',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Οι γέφυρες είναι οι κορυφές του γράφου και τα ποτάμια οι ακμές.',
      goodCode: 'Οι 4 περιοχές ξηράς είναι οι κορυφές (A, B, C, D) και οι 7 γέφυρες είναι οι ακμές μεταξύ τους.',
    },
    {
      title: '5. Κριτήριο Διαδρομής Euler & Άθροισμα Βαθμών = 2 * m',
      description:
        'Σε κάθε μη κατευθυνόμενο γράφο, το άθροισμα των βαθμών όλων των κορυφών είναι ίσο με 2 * m (πάντα άρτιος). Για να διασχίσουμε κάθε ακμή ακριβώς 1 φορά (σε συνεκτικό γράφο): αν θέλουμε να επιστρέψουμε στην αφετηρία, ΟΛΕΣ οι κορυφές πρέπει να έχουν άρτιο βαθμό (0 περιττές)· αν τερματίσουμε σε άλλη κορυφή, ακριβώς 2 κορυφές έχουν περιττό βαθμό.',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Αν ένας γράφος έχει 2 κορυφές περιττού βαθμού, μπορώ να περάσω κάθε ακμή μία φορά και να γυρίσω στην αρχή.',
      goodCode: 'Σε συνεκτικό γράφο: 0 περιττές → κλειστή διαδρομή (επιστροφή στην αφετηρία). 2 περιττές → ανοικτή διαδρομή (αρχή ≠ τέλος).',
    },
    {
      title: '6. Εισερχόμενος vs Εξερχόμενος Βαθμός σε Κατευθυνόμενο Γράφο',
      description:
        'Σε έναν κατευθυνόμενο γράφο δεν μιλάμε απλώς για έναν ενιαίο βαθμό: διακρίνουμε τον εισερχόμενο βαθμό (πόσα βέλη καταλήγουν ΣΤΗΝ κορυφή) και τον εξερχόμενο βαθμό (πόσα βέλη ξεκινούν ΑΠΟ την κορυφή). Επιπλέον, το άθροισμα όλων των εισερχόμενων βαθμών ισούται με το άθροισμα όλων των εξερχόμενων και με το πλήθος των τόξων m (Σ in = Σ out = m).',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Αν μια κορυφή Β έχει 3 βέλη που φεύγουν (Β → Χ) και 1 που φτάνει (Α → Β), ο εισερχόμενος βαθμός της είναι 3 (ή 4).',
      goodCode: 'Εισερχόμενος βαθμός της Β = 1 (βέλη που μπαίνουν), εξερχόμενος = 3 (βέλη που βγαίνουν) · συνολικός βαθμός = 1 + 3 = 4.',
    },
  ],
};
