import type {
  CodeExample,
  DSTreeEdge,
  DSTreeNode,
  SimStep,
  UnitContent,
} from '../../types/aepp';

function makeTreeStep(params: {
  condLabel: string;
  vars: Record<string, string | number>;
  explanation: string;
  subtitle?: string;
  treeBanner?: string;
  treeNodes: DSTreeNode[];
  treeEdges: DSTreeEdge[];
  traversalOrder?: Array<string | number>;
  traversalLabel?: string;
  highlights?: Array<{ label: string; text: string }>;
  stats?: Array<{ label: string; value: string | number }>;
  statusText?: string;
}): SimStep {
  return {
    lineIndex: -1,
    stateKind: 'neutral',
    activeNodeId: 'node-tree',
    condLabel: params.condLabel,
    path: [],
    vars: params.vars,
    outputs: [],
    explanation: params.explanation,
    dsState: {
      mode: 'tree',
      subtitle: params.subtitle,
      treeBanner: params.treeBanner,
      treeNodes: params.treeNodes,
      treeEdges: params.treeEdges,
      traversalOrder: params.traversalOrder,
      traversalLabel: params.traversalLabel,
      highlights: params.highlights,
      stats: params.stats,
      statusText: params.statusText,
    },
  };
}

const TREE_EXAMPLES: CodeExample[] = [
  {
    id: 'tree-family-terminology',
    title: 'Ορολογία & Γενεαλογικό Δένδρο',
    summary:
      'Αναγνώριση Ρίζας, Γονέων, Παιδιών, Αδελφιών, Φύλλων και Υποδένδρων πάνω στο γενεαλογικό δένδρο του σχολικού βιβλίου (Σχ. 1.3.10–1.3.12).',
    inputsSpec: [],
    presets: [
      { label: 'Γενεαλογικό Δένδρο (Ειρήνη)', values: { σενάριο: 1 } },
    ],
    lines: [],
    labels: { kind: 'ds-stage', input: 'Δένδρο', out: 'Ιεραρχία' },
    buildSteps() {
      const baseNodes: Array<{ id: number; label: string; x: number; y: number }> = [
        { id: 1, label: 'Ειρήνη', x: 280, y: 38 },
        { id: 2, label: 'Κώστας', x: 115, y: 122 },
        { id: 3, label: 'Μαρία', x: 280, y: 122 },
        { id: 4, label: 'Τάσος', x: 445, y: 122 },
        { id: 5, label: 'Νίκος', x: 65, y: 215 },
        { id: 6, label: 'Άννα', x: 165, y: 215 },
        { id: 7, label: 'Γιάννης', x: 395, y: 215 },
        { id: 8, label: 'Ελένη', x: 495, y: 215 },
      ];
      const edges: Array<[number, number]> = [
        [1, 2],
        [1, 3],
        [1, 4],
        [2, 5],
        [2, 6],
        [4, 7],
        [4, 8],
      ];

      const mapNodes = (
        statusMap: Record<number, DSTreeNode['status']>,
        roles: Record<number, string> = {}
      ): DSTreeNode[] =>
        baseNodes.map((n) => ({
          ...n,
          status: statusMap[n.id] ?? 'default',
          role: roles[n.id],
        }));

      const mapEdges = (activePairs: Array<[number, number]> = []): DSTreeEdge[] =>
        edges.map(([from, to]) => ({
          from,
          to,
          active: activePairs.some(([a, b]) => a === from && b === to),
        }));

      return [
        makeTreeStep({
          condLabel: 'Ρίζα του Δένδρου',
          vars: { Ρίζα: 'Ειρήνη', Επίπεδο: 0 },
          explanation:
            'Στην Πληροφορική τα δένδρα σχεδιάζονται ανεστραμμένα: η «Ρίζα» (Ειρήνη) βρίσκεται στην κορυφή και είναι ο μοναδικός κόμβος που δεν έχει γονέα.',
          subtitle: 'Γενεαλογικό Δένδρο (Σχ. 1.3.12)',
          treeNodes: mapNodes({ 1: 'active' }, { 1: 'Ρίζα' }),
          treeEdges: mapEdges(),
          highlights: [
            { label: 'Μοναδική Ρίζα', text: 'Κάθε μη κενό δένδρο έχει ακριβώς μία ρίζα' },
            { label: 'Ακμές', text: '8 κόμβοι συνδέονται με 7 ακμές (ν - 1)' },
          ],
          statusText: 'Επίπεδο 0: Η ρίζα «Ειρήνη»',
        }),
        makeTreeStep({
          condLabel: 'Γονέας, Παιδιά & Αδέλφια',
          vars: { Γονέας: 'Ειρήνη', Παιδιά: 'Κώστας, Μαρία, Τάσος' },
          explanation:
            'Η Ειρήνη είναι γονέας των κόμβων Κώστας, Μαρία και Τάσος. Επειδή οι τρεις τους έχουν τον ίδιο γονέα, ονομάζονται «Αδέλφια».',
          subtitle: 'Ιεραρχικές Σχέσεις',
          treeNodes: mapNodes(
            { 1: 'visited', 2: 'active', 3: 'active', 4: 'active' },
            { 1: 'Γονέας', 2: 'Αδελφός', 3: 'Αδελφή', 4: 'Αδελφός' }
          ),
          treeEdges: mapEdges([
            [1, 2],
            [1, 3],
            [1, 4],
          ]),
          statusText: 'Επίπεδο 1: Τα 3 παιδιά της ρίζας',
        }),
        makeTreeStep({
          condLabel: 'Φύλλα (Χωρίς Παιδιά)',
          vars: { Φύλλα: 'Νίκος, Άννα, Μαρία, Γιάννης, Ελένη', 'Πλήθος Φύλλων': 5 },
          explanation:
            'Οι κόμβοι που δεν έχουν κανένα παιδί ονομάζονται «Φύλλα» (εδώ: Νίκος, Άννα, Μαρία, Γιάννης, Ελένη). Πρόσεξε ότι και η Μαρία είναι φύλλο!',
          subtitle: 'Εντοπισμός Φύλλων',
          treeNodes: mapNodes(
            { 1: 'visited', 2: 'visited', 4: 'visited', 3: 'found', 5: 'found', 6: 'found', 7: 'found', 8: 'found' },
            { 3: 'Φύλλο', 5: 'Φύλλο', 6: 'Φύλλο', 7: 'Φύλλο', 8: 'Φύλλο' }
          ),
          treeEdges: mapEdges(),
          traversalOrder: ['Νίκος', 'Άννα', 'Μαρία', 'Γιάννης', 'Ελένη'],
          traversalLabel: 'Φύλλα του Δένδρου',
          statusText: 'Κάθε κόμβος χωρίς παιδιά είναι φύλλο, ανεξάρτητα από το επίπεδό του',
        }),
        makeTreeStep({
          condLabel: 'Υποδένδρο Κώστα',
          vars: { 'Ρίζα Υποδένδρου': 'Κώστας', Μέλη: 'Κώστας, Νίκος, Άννα' },
          explanation:
            'Κάθε κόμβος μαζί με όλους τους απογόνους του σχηματίζει ένα «Υποδένδρο» (αριστερό, μεσαίο ή δεξί υποδένδρο).',
          subtitle: 'Έννοια Υποδένδρου (Σχ. 1.3.14)',
          treeNodes: mapNodes(
            { 1: 'default', 2: 'active', 5: 'visited', 6: 'visited', 3: 'discarded', 4: 'discarded', 7: 'discarded', 8: 'discarded' },
            { 2: 'Υποδένδρο' }
          ),
          treeEdges: mapEdges([
            [2, 5],
            [2, 6],
          ]),
          statusText: 'Ο Κώστας με τα παιδιά του Νίκο και Άννα αποτελεί αυτοτελές υποδένδρο',
        }),
      ];
    },
  },
  {
    id: 'tree-vs-non-tree',
    title: 'Δένδρο vs Μη-Δένδρο',
    summary:
      'Πότε ένα σχήμα ΔΕΝ είναι δένδρο (Σχ. 1.3.13 βιβλίου): όταν υπάρχει κόμβος με δύο γονείς / κύκλος ή περισσότερες από μία ρίζες.',
    inputsSpec: [],
    presets: [
      { label: '1. Έγκυρο Δένδρο', values: { τύπος: 1 } },
      { label: '2. Κόμβος με 2 γονείς (Κύκλος)', values: { τύπος: 2 } },
      { label: '3. Δύο ξεχωριστές Ρίζες', values: { τύπος: 3 } },
    ],
    lines: [],
    labels: { kind: 'ds-stage', input: 'Κανόνες', out: 'Έλεγχος' },
    buildSteps(values) {
      const kind = values.τύπος === 2 ? 2 : values.τύπος === 3 ? 3 : 1;

      if (kind === 1) {
        const nodes: DSTreeNode[] = [
          { id: 1, label: 'Α', x: 280, y: 45, status: 'found', role: '1 Ρίζα' },
          { id: 2, label: 'Β', x: 165, y: 135, status: 'visited' },
          { id: 3, label: 'Γ', x: 395, y: 135, status: 'visited' },
          { id: 4, label: 'Δ', x: 105, y: 225, status: 'visited' },
          { id: 5, label: 'Ε', x: 225, y: 225, status: 'visited' },
        ];
        return [
          makeTreeStep({
            condLabel: 'Έγκυρο Δένδρο ✓',
            vars: { Ρίζες: 1, Κόμβοι: 5, Ακμές: 4 },
            explanation:
              'Η δομή είναι έγκυρο δένδρο: υπάρχει μία μοναδική ρίζα (Α), κάθε άλλος κόμβος έχει ακριβώς έναν γονέα και δεν σχηματίζεται κανένας κύκλος.',
            subtitle: 'Ικανοποιούνται όλοι οι κανόνες Δένδρου',
            treeNodes: nodes,
            treeEdges: [
              { from: 1, to: 2, active: true },
              { from: 1, to: 3, active: true },
              { from: 2, to: 4, active: true },
              { from: 2, to: 5, active: true },
            ],
            statusText: 'Έγκυρο δένδρο (5 κόμβοι, 4 ακμές)',
          }),
        ];
      }

      if (kind === 2) {
        const nodes: DSTreeNode[] = [
          { id: 1, label: 'Α', x: 280, y: 45, status: 'default' },
          { id: 2, label: 'Β', x: 165, y: 135, status: 'compare', role: 'Γονέας 1' },
          { id: 3, label: 'Γ', x: 395, y: 135, status: 'compare', role: 'Γονέας 2' },
          { id: 4, label: 'Δ', x: 280, y: 225, status: 'active', role: '2 γονείς!' },
        ];
        return [
          makeTreeStep({
            condLabel: 'Μη-Δένδρο (Κύκλος / 2 Γονείς)',
            vars: { Πρόβλημα: 'Ο κόμβος Δ έχει 2 γονείς (Β & Γ)' },
            explanation:
              'Σε ένα δένδρο κάθε κόμβος (εκτός της ρίζας) έχει αυστηρά έναν γονέα. Εδώ ο κόμβος Δ συνδέεται και με τον Β και με τον Γ, δημιουργώντας κλειστό βρόχο (Α-Β-Δ-Γ-Α)!',
            subtitle: 'Σχ. 1.3.13 — Παραβίαση Κανόνα Δένδρου',
            treeBanner: '✕ Δεν είναι Δένδρο: Ο κόμβος Δ έχει 2 γονείς (δημιουργείται κύκλος)',
            treeNodes: nodes,
            treeEdges: [
              { from: 1, to: 2 },
              { from: 1, to: 3 },
              { from: 2, to: 4, active: true },
              { from: 3, to: 4, active: true },
            ],
            statusText: 'Πρόκειται για Γράφο, ΟΧΙ για Δένδρο',
          }),
        ];
      }

      const nodes: DSTreeNode[] = [
        { id: 1, label: 'Α', x: 170, y: 55, status: 'active', role: 'Ρίζα 1' },
        { id: 2, label: 'Β', x: 390, y: 55, status: 'active', role: 'Ρίζα 2' },
        { id: 3, label: 'Γ', x: 170, y: 170, status: 'default' },
        { id: 4, label: 'Δ', x: 330, y: 170, status: 'default' },
        { id: 5, label: 'Ε', x: 450, y: 170, status: 'default' },
      ];
      return [
        makeTreeStep({
          condLabel: 'Μη-Δένδρο (2 Ρίζες / Αποσυνδεδεμένο)',
          vars: { Πρόβλημα: 'Υπάρχουν 2 κορυφές χωρίς γονέα (Α & Β)' },
          explanation:
            'Ένα δένδρο πρέπει να είναι ενιαίο και να έχει μία μόνο ρίζα. Εδώ υπάρχουν δύο ασύνδετα τμήματα (δάσος), άρα δεν είναι ένα δένδρο.',
          subtitle: 'Σχ. 1.3.13 — Δύο Ρίζες',
          treeBanner: '✕ Δεν είναι Δένδρο: Ένα δένδρο δεν μπορεί να έχει 2 ξεχωριστές ρίζες',
          treeNodes: nodes,
          treeEdges: [
            { from: 1, to: 3 },
            { from: 2, to: 4 },
            { from: 2, to: 5 },
          ],
          statusText: 'Απαιτείται ενιαία ιεραρχία με μία μοναδική ρίζα',
        }),
      ];
    },
  },
  {
    id: 'tree-applications',
    title: 'Εφαρμογές: Αρχεία, Έκφραση & Απόφαση',
    summary:
      'Πραγματικές εφαρμογές από το σχολικό βιβλίο: σύστημα αρχείων (/users/student), δένδρο αριθμητικής έκφρασης και δένδρο απόφασης (Σχ. 1.3.16, 1.3.20, 1.3.34).',
    inputsSpec: [],
    presets: [
      { label: 'Σύστημα Αρχείων', values: { εφαρμογή: 1 } },
      { label: 'Δένδρο Έκφρασης (a+b)*c', values: { εφαρμογή: 2 } },
      { label: 'Δένδρο Απόφασης Φρούτων', values: { εφαρμογή: 3 } },
    ],
    lines: [],
    labels: { kind: 'ds-stage', input: 'Εφαρμογή', out: 'Αποτέλεσμα' },
    buildSteps(values) {
      const app = values.εφαρμογή === 2 ? 2 : values.εφαρμογή === 3 ? 3 : 1;

      if (app === 1) {
        const nodes: DSTreeNode[] = [
          { id: 1, label: '/', x: 280, y: 40, status: 'visited', role: 'Ρίζα' },
          { id: 2, label: 'etc', x: 150, y: 125, status: 'default' },
          { id: 3, label: 'users', x: 375, y: 125, status: 'visited' },
          { id: 4, label: 'georgiou', x: 240, y: 220, status: 'default' },
          { id: 5, label: 'others', x: 375, y: 220, status: 'default' },
          { id: 6, label: 'student', x: 495, y: 220, status: 'found', role: 'Φάκελος' },
        ];
        return [
          makeTreeStep({
            condLabel: 'Διαδρομή: /users/student',
            vars: { Ρίζα: '/', Φάκελος: 'student' },
            explanation:
              'Το σύστημα φακέλων και αρχείων ενός υπολογιστή οργανώνεται ιεραρχικά ως δένδρο. Η διαδρομή /users/student ξεκινά από τη ρίζα «/», περνά από τον φάκελο «users» και καταλήγει στον φάκελο «student».',
            subtitle: 'Ιεραρχία Φακέλων (Σχ. 1.3.16)',
            treeNodes: nodes,
            treeEdges: [
              { from: 1, to: 2 },
              { from: 1, to: 3, active: true },
              { from: 3, to: 4 },
              { from: 3, to: 5 },
              { from: 3, to: 6, active: true },
            ],
            traversalOrder: ['/', 'users', 'student'],
            traversalLabel: 'Μονοπάτι από τη Ρίζα',
            statusText: 'Κάθε διαδρομή αρχείου είναι ένα μοναδικό μονοπάτι από τη ρίζα',
          }),
        ];
      }

      if (app === 2) {
        const nodes: DSTreeNode[] = [
          { id: 1, label: '*', x: 280, y: 42, status: 'active', role: 'Πράξη 2' },
          { id: 2, label: '+', x: 175, y: 125, status: 'compare', role: 'Πράξη 1' },
          { id: 3, label: 'c', x: 385, y: 125, status: 'found', role: 'Φύλλο' },
          { id: 4, label: 'a', x: 110, y: 215, status: 'found', role: 'Φύλλο' },
          { id: 5, label: 'b', x: 240, y: 215, status: 'found', role: 'Φύλλο' },
        ];
        return [
          makeTreeStep({
            condLabel: 'Έκφραση: (a + b) * c',
            vars: { 'Εσωτερικοί Κόμβοι': '+, * (Τελεστές)', Φύλλα: 'a, b, c (Τελεστέοι)' },
            explanation:
              'Στα δένδρα εκφράσεων (Σχ. 1.3.20), οι αριθμοί/μεταβλητές (a, b, c) τοποθετούνται στα φύλλα και οι πράξεις (+, *) στους εσωτερικούς κόμβους. Πρώτα υπολογίζεται το κάτω υποδένδρο (a + b) και μετά πολλαπλασιάζεται με το c.',
            subtitle: 'Δένδρο Αριθμητικής Έκφρασης (Σχ. 1.3.20)',
            treeNodes: nodes,
            treeEdges: [
              { from: 1, to: 2, active: true },
              { from: 1, to: 3, active: true },
              { from: 2, to: 4, active: true },
              { from: 2, to: 5, active: true },
            ],
            traversalOrder: ['a + b', '→', '(a + b) * c'],
            traversalLabel: 'Αποτίμηση από τα Φύλλα προς τη Ρίζα',
            statusText: 'Δεν χρειάζονται παρενθέσεις στο δένδρο: η ιεραρχία δείχνει τη σειρά πράξεων',
          }),
        ];
      }

      const nodes: DSTreeNode[] = [
        { id: 1, label: 'Χρώμα;', x: 280, y: 40, status: 'active', role: 'Ερώτηση 1' },
        { id: 2, label: 'Μέγεθος;', x: 165, y: 128, status: 'compare', role: 'Ερώτηση 2' },
        { id: 3, label: 'Ακτινίδιο / Μήλο', x: 405, y: 128, status: 'visited', role: 'Απόφαση' },
        { id: 4, label: 'Κεράσι', x: 95, y: 222, status: 'found', role: 'Φύλλο' },
        { id: 5, label: 'Φράουλα', x: 245, y: 222, status: 'found', role: 'Φύλλο' },
      ];
      return [
        makeTreeStep({
          condLabel: 'Δένδρο Απόφασης: Ταξινόμηση Φρούτου',
          vars: { Κριτήριο: 'Χρώμα -> Μέγεθος', Αποτέλεσμα: 'Τελική κατηγορία στο φύλλο' },
          explanation:
            'Ένα Δένδρο Απόφασης (Σχ. 1.3.19 / 1.3.34) βοηθά στην επιλογή μέσα από διαδοχικές ερωτήσεις (εσωτερικοί κόμβοι). Οι απαντήσεις οδηγούν στις ακμές, μέχρι να φτάσουμε στο τελικό συμπέρασμα (φύλλο).',
          subtitle: 'Δένδρο Απόφασης',
          treeNodes: nodes,
          treeEdges: [
            { from: 1, to: 2, label: 'Κόκκινο', active: true },
            { from: 1, to: 3, label: 'Πράσινο' },
            { from: 2, to: 4, label: 'Μικρό', active: true },
            { from: 2, to: 5, label: 'Μεσαίο' },
          ],
          traversalOrder: ['Χρώμα: Κόκκινο', 'Μέγεθος: Μικρό', 'Κεράσι'],
          traversalLabel: 'Μονοπάτι Απόφασης',
          statusText: 'Κάθε εσωτερικός κόμβος θέτει ένα κριτήριο και κάθε φύλλο δίνει την απόφαση',
        }),
      ];
    },
  },
  {
    id: 'tree-bst-search',
    title: 'Δυαδικό Δένδρο Αναζήτησης (ΔΔΑ)',
    summary:
      'Παράδειγμα βιβλίου (Σχ. 1.3.22–1.3.24): Στο ΔΔΑ, αριστερά βρίσκονται μικρότερες τιμές και δεξιά μεγαλύτερες — αναζητώντας το 5 απορρίπτουμε το μισό δένδρο σε κάθε βήμα!',
    inputsSpec: [],
    presets: [
      { label: 'Αναζήτηση: 5 (βρίσκεται)', values: { key: 5 } },
      { label: 'Αναζήτηση: 3 (βρίσκεται)', values: { key: 3 } },
      { label: 'Αναζήτηση: 7 (λείπει)', values: { key: 7 } },
    ],
    lines: [],
    labels: { kind: 'ds-stage', input: 'ΔΔΑ', out: 'Αναζήτηση' },
    buildSteps(values) {
      const key = values.key === 3 ? 3 : values.key === 7 ? 7 : 5;
      const specs: Array<{ id: number; label: number; x: number; y: number; parent?: number }> = [
        { id: 1, label: 4, x: 280, y: 36 },
        { id: 2, label: 2, x: 150, y: 105, parent: 1 },
        { id: 3, label: 8, x: 410, y: 105, parent: 1 },
        { id: 4, label: 1, x: 85, y: 180, parent: 2 },
        { id: 5, label: 3, x: 215, y: 180, parent: 2 },
        { id: 6, label: 6, x: 345, y: 180, parent: 3 },
        { id: 7, label: 9, x: 475, y: 180, parent: 3 },
        { id: 8, label: 5, x: 300, y: 248, parent: 6 },
      ];
      const childrenMap: Record<number, { left?: number; right?: number }> = {
        1: { left: 2, right: 3 },
        2: { left: 4, right: 5 },
        3: { left: 6, right: 7 },
        6: { left: 8 },
      };

      const steps: SimStep[] = [];
      let curr: number | undefined = 1;
      const discarded = new Set<number>();
      const trace: number[] = [];

      const discardSubtree = (id?: number) => {
        if (!id) return;
        discarded.add(id);
        discardSubtree(childrenMap[id]?.left);
        discardSubtree(childrenMap[id]?.right);
      };

      while (curr !== undefined) {
        const node = specs.find((s) => s.id === curr)!;
        const val = node.label;
        trace.push(val);

        if (val === key) {
          steps.push(
            makeTreeStep({
              condLabel: `Βρέθηκε το ${key}!`,
              vars: { Στόχος: key, Συγκρίσεις: trace.length, Αποτέλεσμα: 'Βρέθηκε' },
              explanation: `Συγκρίνοντας με τον κόμβο ${val}, βρήκαμε ακριβώς τον στόχο (${key}) σε μόλις ${trace.length} συγκρίσεις!`,
              subtitle: 'Αναζήτηση σε ΔΔΑ (Σχ. 1.3.24)',
              treeNodes: specs.map((s) => ({
                ...s,
                status: s.id === curr ? 'found' : discarded.has(s.id) ? 'discarded' : 'visited',
              })),
              treeEdges: specs
                .filter((s) => s.parent !== undefined)
                .map((s) => ({
                  from: s.parent!,
                  to: s.id,
                  active: trace.includes(s.label) && trace.includes(specs.find((p) => p.id === s.parent)!.label),
                })),
              traversalOrder: [...trace],
              traversalLabel: 'Συγκρίσεις από τη Ρίζα',
              statusText: `Επιτυχής εντοπισμός της τιμής ${key}`,
            })
          );
          return steps;
        }

        const goLeft = key < val;
        const nextId: number | undefined = goLeft
          ? childrenMap[curr]?.left
          : childrenMap[curr]?.right;
        discardSubtree(goLeft ? childrenMap[curr]?.right : childrenMap[curr]?.left);

        steps.push(
          makeTreeStep({
            condLabel: `${key} ${goLeft ? '<' : '>'} ${val} → ${goLeft ? 'Αριστερά' : 'Δεξιά'}`,
            vars: { Στόχος: key, 'Τρέχων Κόμβος': val, Κατεύθυνση: goLeft ? 'Αριστερό υποδένδρο' : 'Δεξί υποδένδρο' },
            explanation: goLeft
              ? `Επειδή ${key} < ${val}, αγνοούμε όλο το δεξί υποδένδρο και συνεχίζουμε αριστερά.`
              : `Επειδή ${key} > ${val}, αγνοούμε όλο το αριστερό υποδένδρο και συνεχίζουμε δεξιά.`,
            subtitle: 'Αναζήτηση σε ΔΔΑ (Σχ. 1.3.24)',
            treeNodes: specs.map((s) => ({
              ...s,
              status: s.id === curr ? 'active' : discarded.has(s.id) ? 'discarded' : 'default',
            })),
            treeEdges: specs
              .filter((s) => s.parent !== undefined)
              .map((s) => ({
                from: s.parent!,
                to: s.id,
                active: nextId !== undefined && s.parent === curr && s.id === nextId,
              })),
            traversalOrder: [...trace],
            traversalLabel: 'Μέχρι τώρα συγκρίσεις',
            statusText: `Σύγκριση με ${val} · Αποκλείεται το μισό υποδένδρο`,
          })
        );
        curr = nextId;
      }

      steps.push(
        makeTreeStep({
          condLabel: `Το ${key} δεν υπάρχει`,
          vars: { Στόχος: key, Συγκρίσεις: trace.length, Αποτέλεσμα: 'Δεν βρέθηκε' },
          explanation: `Δεν υπάρχει άλλο παιδί για έλεγχο στην κατεύθυνση που ψάχνουμε. Η τιμή ${key} δεν βρίσκεται στο ΔΔΑ!`,
          subtitle: 'Τερματισμός Αναζήτησης ΔΔΑ',
          treeNodes: specs.map((s) => ({
            ...s,
            status: discarded.has(s.id) ? 'discarded' : 'visited',
          })),
          treeEdges: specs
            .filter((s) => s.parent !== undefined)
            .map((s) => ({ from: s.parent!, to: s.id })),
          traversalOrder: [...trace, 'Κενό'],
          traversalLabel: 'Διαδρομή Ελέγχου',
          statusText: `Η αναζήτηση ολοκληρώθηκε σε ${trace.length} συγκρίσεις`,
        })
      );
      return steps;
    },
  },
  {
    id: 'tree-balanced-countries',
    title: 'Ισορροπημένο vs Μη Ισορροπημένο ΔΔΑ',
    summary:
      'Παράδειγμα χωρών του βιβλίου (Σχ. 1.3.25 & 1.3.26): Πώς η σωστή επιλογή ρίζας (Ιταλία) μειώνει το ύψος σε 3 επίπεδα, ενώ η κακή σειρά φτιάχνει αργή «αλυσίδα».',
    inputsSpec: [],
    presets: [
      { label: 'Ισορροπημένο (Ρίζα: Ιταλία)', values: { μορφή: 1 } },
      { label: 'Μη Ισορροπημένο (Αλυσίδα)', values: { μορφή: 2 } },
    ],
    lines: [],
    labels: { kind: 'ds-stage', input: 'Χώρες', out: 'Ταχύτητα' },
    buildSteps(values) {
      const skewed = values.μορφή === 2;

      if (!skewed) {
        const nodes: DSTreeNode[] = [
          { id: 1, label: 'Ιταλία', x: 280, y: 40, status: 'active', role: 'Ρίζα' },
          { id: 2, label: 'Ινδονησία', x: 145, y: 125, status: 'visited' },
          { id: 3, label: 'Κίνα', x: 415, y: 125, status: 'visited' },
          { id: 4, label: 'Ινδία', x: 75, y: 215, status: 'found' },
          { id: 5, label: 'Ισπανία', x: 210, y: 215, status: 'found' },
          { id: 6, label: 'Καναδάς', x: 350, y: 215, status: 'found' },
          { id: 7, label: 'Λετονία', x: 485, y: 215, status: 'found' },
        ];
        return [
          makeTreeStep({
            condLabel: 'Ισορροπημένο ΔΔΑ (Ύψος 3)',
            vars: { 'Στοιχεία': 7, 'Μέγιστες Συγκρίσεις': 3, Αλφαβητικά: 'Αριστερά < Ρίζα < Δεξιά' },
            explanation:
              'Όπως στον ταξινομημένο πίνακα [Ινδία, Ινδονησία, Ισπανία, Ιταλία, Καναδάς, Κίνα, Λετονία], επιλέγοντας τη μεσαία χώρα «Ιταλία» ως ρίζα, κάθε υποδένδρο έχει ίσο βάρος και οποιαδήποτε χώρα βρίσκεται σε το πολύ 3 βήματα!',
            subtitle: 'Ισορροπημένο Δένδρο Αναζήτησης (Σχ. 1.3.26)',
            treeNodes: nodes,
            treeEdges: [
              { from: 1, to: 2, active: true },
              { from: 1, to: 3, active: true },
              { from: 2, to: 4 },
              { from: 2, to: 5 },
              { from: 3, to: 6 },
              { from: 3, to: 7 },
            ],
            highlights: [
              { label: 'Αναλογία Δυαδικής Αναζήτησης', text: 'Η ρίζα «Ιταλία» αντιστοιχεί στο μεσαίο στοιχείο' },
              { label: 'Υψηλή Ταχύτητα', text: 'Μόλις 3 συγκρίσεις στη χειρότερη περίπτωση' },
            ],
            statusText: 'Ιδανική ισορροπία: ίδιας έκτασης αριστερό και δεξί υποδένδρο',
          }),
        ];
      }

      const nodes: DSTreeNode[] = [
        { id: 1, label: 'Ινδία', x: 105, y: 38, status: 'active', role: 'Ρίζα' },
        { id: 2, label: 'Ινδονησία', x: 185, y: 92, status: 'compare' },
        { id: 3, label: 'Ισπανία', x: 265, y: 146, status: 'compare' },
        { id: 4, label: 'Ιταλία', x: 345, y: 200, status: 'compare' },
        { id: 5, label: 'Καναδάς', x: 445, y: 248, status: 'found', role: 'Βαθύ φύλλο' },
      ];
      return [
        makeTreeStep({
          condLabel: 'Μη Ισορροπημένο ΔΔΑ (Αλυσίδα)',
          vars: { 'Μορφή': 'Μονόπλευρη αλυσίδα', Ταχύτητα: 'Ίδια με σειριακή αναζήτηση' },
          explanation:
            'Αν οι χώρες μπουν με αλφαβητική σειρά ξεκινώντας από το μικρότερο («Ινδία»), το δένδρο εκφυλίζεται σε ευθεία γραμμή! Χάνει το πλεονέκτημα της γρήγορης αναζήτησης.',
          subtitle: 'Μη Ισορροπημένο ΔΔΑ (Σχ. 1.3.25)',
          treeBanner: 'Προσοχή: Όταν το ΔΔΑ γέρνει μόνο από τη μία πλευρά, η αναζήτηση γίνεται αργή σαν απλή λίστα!',
          treeNodes: nodes,
          treeEdges: [
            { from: 1, to: 2, active: true },
            { from: 2, to: 3, active: true },
            { from: 3, to: 4, active: true },
            { from: 4, to: 5, active: true },
          ],
          statusText: 'Το δένδρο εκφυλίστηκε σε αλυσίδα χωρίς αριστερά παιδιά',
        }),
      ];
    },
  },
];

export const DS_TREES_UNIT: UnitContent = {
  id: 'ds-trees',
  shortTitle: 'Δέντρα',
  title: 'Δομές Δεδομένων: Δένδρα & Δυαδικά Δένδρα Αναζήτησης',
  subtitle:
    'Μη γραμμική ιεραρχική δομή δεδομένων: Ρίζα, Κόμβοι, Ακμές, Φύλλα, Εφαρμογές και Δυαδικά Δένδρα Αναζήτησης (χωρίς κώδικα).',
  syntaxTitle: '1. Βασικές Έννοιες & Κανόνες Δένδρων (Ύλη Γ΄ Λυκείου)',
  syntaxCode: `• Ιεραρχική δομή (ανεστραμμένη): Η Ρίζα στην κορυφή, τα Φύλλα στο κάτω μέρος.
• Κανόνες: Ακριβώς 1 Ρίζα (χωρίς γονέα), κάθε άλλος κόμβος έχει 1 γονέα, ΚΑΝΕΝΑΣ κύκλος.
• Φύλλα: Οι κόμβοι που δεν έχουν κανένα παιδί.
• Δυαδικό Δένδρο: Κάθε κόμβος έχει το πολύ 2 παιδιά (αριστερό και δεξί).
• Δυαδικό Δένδρο Αναζήτησης (ΔΔΑ): Αριστερό υποδένδρο < Κόμβος < Δεξί υποδένδρο.`,
  syntaxDescription:
    'Στο σχολικό εγχειρίδιο (Γ΄ Λυκείου) τα δένδρα μελετώνται διαγραμματικά και αφαιρετικά (χωρίς κώδικα). Κάθε δένδρο με N κόμβους έχει ακριβώς N - 1 ακμές, ενώ χρησιμοποιείται σε συστήματα αρχείων, γενεαλογικά δένδρα, δένδρα απόφασης, δένδρα εκφράσεων και ταχύτατες αναζητήσεις (ΔΔΑ).',
  secondaryTheory: {
    title: '2. Ορολογία, Ιδιότητες & Είδη Δένδρων',
    headers: ['Όρος / Ιδιότητα', 'Σημασία / Κανόνας', 'Παράδειγμα / Εξέταση'],
    rows: [
      {
        cells: ['Ρίζα (Root)', 'Ο μοναδικός κόμβος στην κορυφή χωρίς γονέα (Επίπεδο 0)', 'Ο φάκελος «/» ή ο αρχικός κόμβος απόφασης'],
      },
      {
        cells: ['Φύλλα (Τερματικοί)', 'Οι κόμβοι που δεν έχουν κανένα παιδί', 'Οι αριθμοί (τελεστέοι) σε δένδρο έκφρασης'],
      },
      {
        cells: ['Σχέση Κόμβων - Ακμών', 'Σε κάθε δένδρο με N κόμβους: Ακμές = N - 1', 'Π.χ. δένδρο με 8 κόμβους έχει ακριβώς 7 ακμές'],
      },
      {
        cells: ['Δυαδικό Δένδρο', 'Διατεταγμένο δένδρο με το πολύ 2 παιδιά ανά κόμβο', 'Δένδρο έκφρασης (a + b) * c (όχι ΔΔΑ)'],
      },
      {
        cells: ['ΔΔΑ (BST) & Ισορροπία', 'Αριστερά < Κόμβος < Δεξιά (αναδρομικά σε υποδένδρα)', 'Ισορροπημένο: ~log2(N) συγκρίσεις · Εκφυλισμένο: N'],
      },
    ],
  },
  examples: TREE_EXAMPLES,
  traps: [
    {
      title: '1. Κόμβος με δύο γονείς δεν είναι Δένδρο',
      description:
        'Αν έστω και ένας κόμβος έχει δύο γονείς, δημιουργείται κλειστός κύκλος: η δομή είναι πλέον γράφος και όχι δένδρο.',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Ένα παιδί σε δένδρο μπορεί να συνδέεται με δύο διαφορετικούς γονείς.',
      goodCode: 'Κάθε κόμβος (εκτός της ρίζας) έχει αυστηρά έναν μόνο γονέα.',
    },
    {
      title: '2. Τα φύλλα δεν βρίσκονται πάντα στο τελευταίο επίπεδο',
      description:
        'Φύλλο είναι οποιοσδήποτε κόμβος δεν έχει παιδιά, ακόμα κι αν βρίσκεται ψηλότερα από άλλους κλάδους του δένδρου.',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Φύλλα είναι μόνο οι κόμβοι της πιο κάτω γραμμής.',
      goodCode: 'Φύλλο = κάθε κόμβος χωρίς παιδιά (ανεξάρτητα από το βάθος του).',
    },
    {
      title: '3. Ιδιότητα ΔΔΑ σε ολόκληρο το υποδένδρο',
      description:
        'Σε ένα Δυαδικό Δένδρο Αναζήτησης δεν αρκεί μόνο το άμεσο αριστερό παιδί να είναι μικρότερο από τη ρίζα — ΟΛΟΚΛΗΡΟ το αριστερό υποδένδρο πρέπει να έχει τιμές μικρότερες από τη ρίζα.',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Αρκεί το αριστερό παιδί < ρίζα και το δεξί παιδί > ρίζα.',
      goodCode: 'Κάθε τιμή του αριστερού υποδένδρου είναι μικρότερη από τη ρίζα και κάθε τιμή του δεξιού μεγαλύτερη.',
    },
    {
      title: '4. Διάκριση Δυαδικού Δένδρου από ΔΔΑ',
      description:
        'Κάθε Δυαδικό Δένδρο Αναζήτησης είναι δυαδικό δένδρο, αλλά δεν ισχύει το αντίστροφο (π.χ. ένα δένδρο έκφρασης είναι δυαδικό, αλλά όχι ΔΔΑ).',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Όλα τα δυαδικά δένδρα έχουν διάταξη μικρότερο-αριστερά, μεγαλύτερο-δεξιά.',
      goodCode: 'Μόνο τα Δυαδικά Δένδρα Αναζήτησης (ΔΔΑ) ακολουθούν τον κανόνα διάταξης τιμών.',
    },
    {
      title: '5. Σχέση Ακμών = N - 1 & Εκφυλισμένο ΔΔΑ',
      description:
        'Επειδή κάθε κόμβος (εκτός της ρίζας) έχει έναν μοναδικό γονέα, ένα δένδρο με N κόμβους έχει ΠΑΝΤΑ N - 1 ακμές. Επίσης, αν τα στοιχεία μπουν ταξινομημένα σε ΔΔΑ, το δένδρο εκφυλίζεται σε γραμμική αλυσίδα ύψους N.',
      badLabel: 'Συχνή Παρανόηση',
      goodLabel: 'Σωστή Ιδέα',
      badCode: 'Κάθε ΔΔΑ εξασφαλίζει πάντα ταχύτατη αναζήτηση (σαν δυαδική).',
      goodCode: 'Ισχύει μόνο σε ισορροπημένο ΔΔΑ — αν εισάγουμε ταξινομημένα στοιχεία, εκφυλίζεται (N βήματα)!',
    },
  ],
};
