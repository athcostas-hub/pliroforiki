import type {
  CodeExample,
  DSTreeEdge,
  DSTreeNode,
  SimStep,
  UnitContent,
} from '../../types/aepp';

function makeTreeStep(params: {
  lineIndex: number;
  stateKind?: SimStep['stateKind'];
  condLabel: string;
  vars: Record<string, string | number>;
  outputs: string[];
  explanation: string;
  subtitle?: string;
  treeNodes: DSTreeNode[];
  treeEdges: DSTreeEdge[];
  traversalOrder?: Array<string | number>;
  traversalLabel?: string;
  stats?: Array<{ label: string; value: string | number }>;
  statusText?: string;
}): SimStep {
  return {
    lineIndex: params.lineIndex,
    stateKind: params.stateKind ?? 'neutral',
    activeNodeId: 'node-tree',
    condLabel: params.condLabel,
    path: [],
    vars: params.vars,
    outputs: params.outputs,
    explanation: params.explanation,
    dsState: {
      mode: 'tree',
      subtitle: params.subtitle,
      treeNodes: params.treeNodes,
      treeEdges: params.treeEdges,
      traversalOrder: params.traversalOrder,
      traversalLabel: params.traversalLabel,
      stats: params.stats,
      statusText: params.statusText,
    },
  };
}

interface BaseTreeSpec {
  id: number;
  label: string | number;
  x: number;
  y: number;
  parent?: number;
}

const STD_TREE_7: BaseTreeSpec[] = [
  { id: 1, label: 50, x: 280, y: 42 },
  { id: 2, label: 30, x: 150, y: 120, parent: 1 },
  { id: 3, label: 70, x: 410, y: 120, parent: 1 },
  { id: 4, label: 20, x: 85, y: 210, parent: 2 },
  { id: 5, label: 40, x: 215, y: 210, parent: 2 },
  { id: 6, label: 60, x: 345, y: 210, parent: 3 },
  { id: 7, label: 80, x: 475, y: 210, parent: 3 },
];

function buildTreeNodes(
  specs: BaseTreeSpec[],
  statusMap: Record<number, DSTreeNode['status']>
): DSTreeNode[] {
  return specs.map((s) => ({
    id: s.id,
    label: s.label,
    x: s.x,
    y: s.y,
    status: statusMap[s.id] ?? 'default',
  }));
}

function buildTreeEdges(
  specs: BaseTreeSpec[],
  activePairs: Array<[number, number]> = []
): DSTreeEdge[] {
  return specs
    .filter((s) => s.parent !== undefined)
    .map((s) => ({
      from: s.parent!,
      to: s.id,
      active: activePairs.some(([a, b]) => a === s.parent && b === s.id),
    }));
}

const TREE_EXAMPLES: CodeExample[] = [
  {
    id: 'tree-basics',
    title: 'Ρίζα, Επίπεδα & Φύλλα',
    summary:
      'Αναγνώριση ρίζας, εσωτερικών κόμβων, φύλλων (κόμβων χωρίς παιδιά) και ύψους δυαδικού δέντρου.',
    inputsSpec: [{ name: 'ρίζα', min: 10, max: 90, step: 5 }],
    presets: [
      { label: 'Ρίζα 50 (7 κόμβοι)', values: { ρίζα: 50 } },
      { label: 'Ρίζα 30', values: { ρίζα: 30 } },
      { label: 'Ρίζα 80', values: { ρίζα: 80 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Δομή_Δέντρου',
      'ΑΡΧΗ',
      '  ! Επίπεδο 0: Ρίζα p',
      '  ! Επίπεδο 1: Αριστερό & Δεξί παιδί',
      '  ! Επίπεδο 2: Φύλλα (αρ = NIL, δεξ = NIL)',
      '  ύψος <- 3',
      '  φύλλα <- 4',
      '  ΓΡΑΨΕ ύψος, φύλλα',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'ρίζα', out: 'ΓΡΑΨΕ ύψος, φύλλα' },
    buildSteps(values) {
      const r = Math.trunc(values.ρίζα ?? 50);
      const specs: BaseTreeSpec[] = [
        { id: 1, label: r, x: 280, y: 42 },
        { id: 2, label: r - 20, x: 150, y: 120, parent: 1 },
        { id: 3, label: r + 20, x: 410, y: 120, parent: 1 },
        { id: 4, label: r - 30, x: 85, y: 210, parent: 2 },
        { id: 5, label: r - 10, x: 215, y: 210, parent: 2 },
        { id: 6, label: r + 10, x: 345, y: 210, parent: 3 },
        { id: 7, label: r + 30, x: 475, y: 210, parent: 3 },
      ];

      return [
        makeTreeStep({
          lineIndex: 2,
          stateKind: 'true',
          condLabel: 'Επίπεδο 0: Ρίζα',
          vars: { επίπεδο: 0, ρίζα: r },
          outputs: [],
          explanation: `Ο κόμβος ${r} είναι η ρίζα του δέντρου (δεν έχει γονέα) και βρίσκεται στο επίπεδο 0.`,
          subtitle: 'Ιεραρχία Δυαδικού Δέντρου',
          treeNodes: buildTreeNodes(specs, { 1: 'active' }),
          treeEdges: buildTreeEdges(specs),
          stats: [{ label: 'Ρίζα', value: r }, { label: 'Επίπεδο', value: 0 }],
        }),
        makeTreeStep({
          lineIndex: 3,
          stateKind: 'true',
          condLabel: 'Επίπεδο 1: Εσωτερικοί',
          vars: { επίπεδο: 1, αριστερό: r - 20, δεξί: r + 20 },
          outputs: [],
          explanation: `Οι κόμβοι ${r - 20} και ${r + 20} είναι παιδιά της ρίζας και έχουν δικά τους παιδιά (εσωτερικοί κόμβοι).`,
          subtitle: 'Ιεραρχία Δυαδικού Δέντρου',
          treeNodes: buildTreeNodes(specs, { 1: 'visited', 2: 'active', 3: 'active' }),
          treeEdges: buildTreeEdges(specs, [
            [1, 2],
            [1, 3],
          ]),
          stats: [{ label: 'Επίπεδο', value: 1 }, { label: 'Εσωτερικοί', value: 3 }],
        }),
        makeTreeStep({
          lineIndex: 4,
          stateKind: 'true',
          condLabel: 'Επίπεδο 2: Φύλλα',
          vars: { επίπεδο: 2, φύλλα: 4 },
          outputs: [],
          explanation: `Οι κόμβοι ${r - 30}, ${r - 10}, ${r + 10}, ${r + 30} δεν έχουν παιδιά (δείκτες NIL): ονομάζονται φύλλα.`,
          subtitle: 'Ιεραρχία Δυαδικού Δέντρου',
          treeNodes: buildTreeNodes(specs, {
            1: 'visited',
            2: 'visited',
            3: 'visited',
            4: 'found',
            5: 'found',
            6: 'found',
            7: 'found',
          }),
          treeEdges: buildTreeEdges(specs, [
            [2, 4],
            [2, 5],
            [3, 6],
            [3, 7],
          ]),
          traversalOrder: [r - 30, r - 10, r + 10, r + 30],
          traversalLabel: 'Φύλλα Δέντρου',
          stats: [{ label: 'Φύλλα', value: 4 }, { label: 'Επίπεδα', value: '0, 1, 2' }],
        }),
        makeTreeStep({
          lineIndex: 7,
          stateKind: 'neutral',
          condLabel: 'Σύνοψη',
          vars: { κόμβοι: 7, ύψος: 3, φύλλα: 4 },
          outputs: ['Ύψος: 3, Φύλλα: 4'],
          explanation: 'Το δέντρο έχει 7 κόμβους, 6 ακμές (ν - 1), μέγιστο πλήθος επιπέδων 3 (ύψος 3) και 4 φύλλα.',
          subtitle: 'Ιεραρχία Δυαδικού Δέντρου',
          treeNodes: buildTreeNodes(specs, {
            1: 'visited',
            2: 'visited',
            3: 'visited',
            4: 'visited',
            5: 'visited',
            6: 'visited',
            7: 'visited',
          }),
          treeEdges: buildTreeEdges(specs),
          stats: [{ label: 'Κόμβοι (ν)', value: 7 }, { label: 'Ακμές (ν-1)', value: 6 }],
        }),
      ];
    },
  },
  {
    id: 'tree-preorder',
    title: 'Προδιατεταγμένη Διάσχιση (Ρ-Α-Δ)',
    summary:
      'Αναδρομική επίσκεψη Ρίζα -> Αριστερό υποδέντρο -> Δεξί υποδέντρο (Preorder).',
    inputsSpec: [{ name: 'μετατόπιση', min: 0, max: 20, step: 5 }],
    presets: [
      { label: 'Τιμές +0', values: { μετατόπιση: 0 } },
      { label: 'Τιμές +10', values: { μετατόπιση: 10 } },
      { label: 'Τιμές +5', values: { μετατόπιση: 5 } },
    ],
    lines: [
      'ΔΙΑΔΙΚΑΣΙΑ Προδιατεταγμένη(p)',
      'ΑΡΧΗ',
      '  ΑΝ p <> NIL ΤΟΤΕ',
      '    ΓΡΑΨΕ p^.δεδ',
      '    ΚΑΛΕΣΕ Προδιατεταγμένη(p^.αρ)',
      '    ΚΑΛΕΣΕ Προδιατεταγμένη(p^.δεξ)',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
    ],
    labels: { kind: 'ds-stage', input: 'ρίζα', out: 'Προδιατεταγμένη' },
    buildSteps(values) {
      const off = Math.trunc(values.μετατόπιση ?? 0);
      const specs = STD_TREE_7.map((s) => ({ ...s, label: Number(s.label) + off }));
      const orderIds = [1, 2, 4, 5, 3, 6, 7];
      const visited: number[] = [];
      const orderVals: number[] = [];
      const steps: SimStep[] = [];

      orderIds.forEach((id) => {
        const node = specs.find((s) => s.id === id)!;
        const parentEdge: Array<[number, number]> = node.parent ? [[node.parent, node.id]] : [];
        const statusMap: Record<number, DSTreeNode['status']> = {};
        visited.forEach((v) => {
          statusMap[v] = 'visited';
        });
        statusMap[id] = 'active';
        orderVals.push(Number(node.label));
        visited.push(id);

        steps.push(
          makeTreeStep({
            lineIndex: 3,
            stateKind: 'true',
            condLabel: `Ρ-Α-Δ: ${node.label}`,
            vars: { p: node.label, βήμα: visited.length },
            outputs: [orderVals.join(', ')],
            explanation: `ΓΡΑΨΕ p^.δεδ (${node.label}) πριν από τα παιδιά του. Έπειτα καλείται πρώτα το αριστερό υποδέντρο και μετά το δεξί.`,
            subtitle: 'Ρίζα -> Αριστερό -> Δεξί',
            treeNodes: buildTreeNodes(specs, statusMap),
            treeEdges: buildTreeEdges(specs, parentEdge),
            traversalOrder: [...orderVals],
            traversalLabel: 'Προδιατεταγμένη',
            stats: [{ label: 'Επισκέψεις', value: `${visited.length}/7` }],
          })
        );
      });

      const finalMap: Record<number, DSTreeNode['status']> = {};
      orderIds.forEach((id) => {
        finalMap[id] = 'found';
      });
      steps.push(
        makeTreeStep({
          lineIndex: 7,
          stateKind: 'neutral',
          condLabel: 'Ολοκλήρωση',
          vars: { σειρά: orderVals.join(' -> ') },
          outputs: [orderVals.join(', ')],
          explanation: `Ολοκληρώθηκε η Προδιατεταγμένη διάσχιση (Ρ-Α-Δ): ${orderVals.join(' -> ')}.`,
          subtitle: 'Ρίζα -> Αριστερό -> Δεξί',
          treeNodes: buildTreeNodes(specs, finalMap),
          treeEdges: buildTreeEdges(specs),
          traversalOrder: orderVals,
          traversalLabel: 'Τελική Σειρά',
          stats: [{ label: 'Αλγόριθμος', value: 'Preorder (Ρ-Α-Δ)' }],
        })
      );
      return steps;
    },
  },
  {
    id: 'tree-inorder',
    title: 'Ενδοδιατεταγμένη Διάσχιση (Α-Ρ-Δ)',
    summary:
      'Επίσκεψη Αριστερό -> Ρίζα -> Δεξί (Inorder): σε Δέντρο Αναζήτησης (BST) δίνει τα στοιχεία ταξινομημένα!',
    inputsSpec: [{ name: 'μετατόπιση', min: 0, max: 20, step: 5 }],
    presets: [
      { label: 'Τιμές +0 (BST)', values: { μετατόπιση: 0 } },
      { label: 'Τιμές +10 (BST)', values: { μετατόπιση: 10 } },
      { label: 'Τιμές +5 (BST)', values: { μετατόπιση: 5 } },
    ],
    lines: [
      'ΔΙΑΔΙΚΑΣΙΑ Ενδοδιατεταγμένη(p)',
      'ΑΡΧΗ',
      '  ΑΝ p <> NIL ΤΟΤΕ',
      '    ΚΑΛΕΣΕ Ενδοδιατεταγμένη(p^.αρ)',
      '    ΓΡΑΨΕ p^.δεδ',
      '    ΚΑΛΕΣΕ Ενδοδιατεταγμένη(p^.δεξ)',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
    ],
    labels: { kind: 'ds-stage', input: 'ρίζα', out: 'Ενδοδιατεταγμένη' },
    buildSteps(values) {
      const off = Math.trunc(values.μετατόπιση ?? 0);
      const specs = STD_TREE_7.map((s) => ({ ...s, label: Number(s.label) + off }));
      const orderIds = [4, 2, 5, 1, 6, 3, 7];
      const visited: number[] = [];
      const orderVals: number[] = [];
      const steps: SimStep[] = [
        makeTreeStep({
          lineIndex: 3,
          stateKind: 'neutral',
          condLabel: 'Κάθοδος αριστερά',
          vars: { p: specs[0].label },
          outputs: [],
          explanation: 'Πριν εκτυπωθεί η ρίζα, κατεβαίνουμε τέρμα αριστερά στο αριστερό υποδέντρο.',
          subtitle: 'Αριστερό -> Ρίζα -> Δεξί',
          treeNodes: buildTreeNodes(specs, { 1: 'compare', 2: 'compare', 4: 'active' }),
          treeEdges: buildTreeEdges(specs, [
            [1, 2],
            [2, 4],
          ]),
          traversalOrder: [],
          traversalLabel: 'Ενδοδιατεταγμένη',
          stats: [{ label: 'Επισκέψεις', value: '0/7' }],
        }),
      ];

      orderIds.forEach((id) => {
        const node = specs.find((s) => s.id === id)!;
        const statusMap: Record<number, DSTreeNode['status']> = {};
        visited.forEach((v) => {
          statusMap[v] = 'visited';
        });
        statusMap[id] = 'active';
        orderVals.push(Number(node.label));
        visited.push(id);

        steps.push(
          makeTreeStep({
            lineIndex: 4,
            stateKind: 'true',
            condLabel: `Α-Ρ-Δ: ${node.label}`,
            vars: { p: node.label, βήμα: visited.length },
            outputs: [orderVals.join(', ')],
            explanation: `Μετά το αριστερό υποδέντρο, ΓΡΑΨΕ p^.δεδ (${node.label}) και έπειτα επίσκεψη στο δεξί υποδέντρο.`,
            subtitle: 'Αριστερό -> Ρίζα -> Δεξί',
            treeNodes: buildTreeNodes(specs, statusMap),
            treeEdges: buildTreeEdges(specs, node.parent ? [[node.parent, node.id]] : []),
            traversalOrder: [...orderVals],
            traversalLabel: 'Ενδοδιατεταγμένη',
            stats: [{ label: 'Επισκέψεις', value: `${visited.length}/7` }],
          })
        );
      });

      const finalMap: Record<number, DSTreeNode['status']> = {};
      orderIds.forEach((id) => {
        finalMap[id] = 'found';
      });
      steps.push(
        makeTreeStep({
          lineIndex: 7,
          stateKind: 'true',
          condLabel: 'Ταξινομημένη Έξοδος!',
          vars: { σειρά: orderVals.join(' -> ') },
          outputs: [orderVals.join(', ')],
          explanation: `Επειδή το δέντρο είναι BST, η Ενδοδιατεταγμένη διάσχιση (Α-Ρ-Δ) έδωσε ταξινομημένη ακολουθία: ${orderVals.join(' < ')}.`,
          subtitle: 'Αριστερό -> Ρίζα -> Δεξί',
          treeNodes: buildTreeNodes(specs, finalMap),
          treeEdges: buildTreeEdges(specs),
          traversalOrder: orderVals,
          traversalLabel: 'Τελική Σειρά (Αύξουσα)',
          stats: [{ label: 'Αλγόριθμος', value: 'Inorder (Α-Ρ-Δ)' }],
        })
      );
      return steps;
    },
  },
  {
    id: 'tree-postorder',
    title: 'Μεταδιατεταγμένη Διάσχιση (Α-Δ-Ρ)',
    summary:
      'Επίσκεψη Αριστερό -> Δεξί -> Ρίζα (Postorder): η ρίζα κάθε υποδέντρου επεξεργάζεται τελευταία (κατάλληλη για διαγραφή).',
    inputsSpec: [{ name: 'μετατόπιση', min: 0, max: 20, step: 5 }],
    presets: [
      { label: 'Τιμές +0', values: { μετατόπιση: 0 } },
      { label: 'Τιμές +10', values: { μετατόπιση: 10 } },
      { label: 'Τιμές +5', values: { μετατόπιση: 5 } },
    ],
    lines: [
      'ΔΙΑΔΙΚΑΣΙΑ Μεταδιατεταγμένη(p)',
      'ΑΡΧΗ',
      '  ΑΝ p <> NIL ΤΟΤΕ',
      '    ΚΑΛΕΣΕ Μεταδιατεταγμένη(p^.αρ)',
      '    ΚΑΛΕΣΕ Μεταδιατεταγμένη(p^.δεξ)',
      '    ΓΡΑΨΕ p^.δεδ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΔΙΑΔΙΚΑΣΙΑΣ',
    ],
    labels: { kind: 'ds-stage', input: 'ρίζα', out: 'Μεταδιατεταγμένη' },
    buildSteps(values) {
      const off = Math.trunc(values.μετατόπιση ?? 0);
      const specs = STD_TREE_7.map((s) => ({ ...s, label: Number(s.label) + off }));
      const orderIds = [4, 5, 2, 6, 7, 3, 1];
      const visited: number[] = [];
      const orderVals: number[] = [];
      const steps: SimStep[] = [];

      orderIds.forEach((id) => {
        const node = specs.find((s) => s.id === id)!;
        const statusMap: Record<number, DSTreeNode['status']> = {};
        visited.forEach((v) => {
          statusMap[v] = 'visited';
        });
        statusMap[id] = 'active';
        orderVals.push(Number(node.label));
        visited.push(id);

        steps.push(
          makeTreeStep({
            lineIndex: 5,
            stateKind: 'true',
            condLabel: `Α-Δ-Ρ: ${node.label}`,
            vars: { p: node.label, βήμα: visited.length },
            outputs: [orderVals.join(', ')],
            explanation: `Αφού ολοκληρωθούν και τα δύο υποδέντρα, εκτελείται ΓΡΑΨΕ p^.δεδ (${node.label}).`,
            subtitle: 'Αριστερό -> Δεξί -> Ρίζα',
            treeNodes: buildTreeNodes(specs, statusMap),
            treeEdges: buildTreeEdges(specs, node.parent ? [[node.parent, node.id]] : []),
            traversalOrder: [...orderVals],
            traversalLabel: 'Μεταδιατεταγμένη',
            stats: [{ label: 'Επισκέψεις', value: `${visited.length}/7` }],
          })
        );
      });

      const finalMap: Record<number, DSTreeNode['status']> = {};
      orderIds.forEach((id) => {
        finalMap[id] = 'found';
      });
      steps.push(
        makeTreeStep({
          lineIndex: 7,
          stateKind: 'neutral',
          condLabel: 'Τελευταία η Ρίζα',
          vars: { σειρά: orderVals.join(' -> ') },
          outputs: [orderVals.join(', ')],
          explanation: `Στη Μεταδιατεταγμένη (Α-Δ-Ρ), η κύρια ρίζα (${specs[0].label}) εμφανίζεται πάντα τελευταία!`,
          subtitle: 'Αριστερό -> Δεξί -> Ρίζα',
          treeNodes: buildTreeNodes(specs, finalMap),
          treeEdges: buildTreeEdges(specs),
          traversalOrder: orderVals,
          traversalLabel: 'Τελική Σειρά',
          stats: [{ label: 'Αλγόριθμος', value: 'Postorder (Α-Δ-Ρ)' }],
        })
      );
      return steps;
    },
  },
  {
    id: 'tree-level-order',
    title: 'Διάσχιση κατά Επίπεδα (BFS)',
    summary:
      'Επίσκεψη των κόμβων ανά επίπεδο (από πάνω προς τα κάτω και αριστερά προς δεξιά) με χρήση Ουράς.',
    inputsSpec: [{ name: 'μετατόπιση', min: 0, max: 20, step: 5 }],
    presets: [
      { label: 'Τιμές +0', values: { μετατόπιση: 0 } },
      { label: 'Τιμές +10', values: { μετατόπιση: 10 } },
      { label: 'Τιμές +5', values: { μετατόπιση: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Διάσχιση_Επιπέδων',
      'ΑΡΧΗ',
      '  ΑΡΧΙΚΟΠΟΙΗΣΗ Ουρά Q',
      '  ΕΙΣΑΓΩΓΗ(Q, ρίζα)',
      '  ΟΣΟ ΟΧΙ ΚΕΝΗ(Q) ΕΠΑΝΑΛΑΒΕ',
      '    ΕΞΑΓΩΓΗ(Q, p)',
      '    ΓΡΑΨΕ p^.δεδ',
      '    ΑΝ p^.αρ <> NIL ΤΟΤΕ ΕΙΣΑΓΩΓΗ(Q, p^.αρ)',
      '    ΑΝ p^.δεξ <> NIL ΤΟΤΕ ΕΙΣΑΓΩΓΗ(Q, p^.δεξ)',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'ρίζα', out: 'Κατά Επίπεδα' },
    buildSteps(values) {
      const off = Math.trunc(values.μετατόπιση ?? 0);
      const specs = STD_TREE_7.map((s) => ({ ...s, label: Number(s.label) + off }));
      const orderIds = [1, 2, 3, 4, 5, 6, 7];
      const visited: number[] = [];
      const orderVals: number[] = [];
      const steps: SimStep[] = [];

      const queueAfterStep: Record<number, number[]> = {
        1: [2, 3],
        2: [3, 4, 5],
        3: [4, 5, 6, 7],
        4: [5, 6, 7],
        5: [6, 7],
        6: [7],
        7: [],
      };

      orderIds.forEach((id) => {
        const node = specs.find((s) => s.id === id)!;
        const statusMap: Record<number, DSTreeNode['status']> = {};
        visited.forEach((v) => {
          statusMap[v] = 'visited';
        });
        (queueAfterStep[id] ?? []).forEach((qid) => {
          if (!visited.includes(qid)) statusMap[qid] = 'compare';
        });
        statusMap[id] = 'active';
        orderVals.push(Number(node.label));
        visited.push(id);
        const qLabels = (queueAfterStep[id] ?? []).map((qid) => specs.find((s) => s.id === qid)!.label);

        steps.push(
          makeTreeStep({
            lineIndex: 6,
            stateKind: 'true',
            condLabel: `Εξαγωγή: ${node.label}`,
            vars: { p: node.label, ουρά: qLabels.length > 0 ? `[${qLabels.join(', ')}]` : 'Κενή' },
            outputs: [orderVals.join(', ')],
            explanation: `Εξάγεται ο ${node.label} από την ουρά, εκτυπώνεται, και τα παιδιά του (αν υπάρχουν) μπαίνουν στο τέλος της ουράς.`,
            subtitle: 'BFS Δέντρου με Ουρά (FIFO)',
            treeNodes: buildTreeNodes(specs, statusMap),
            treeEdges: buildTreeEdges(specs, node.parent ? [[node.parent, node.id]] : []),
            traversalOrder: [...orderVals],
            traversalLabel: 'Διάσχιση κατά Επίπεδα',
            stats: [{ label: 'Ουρά Q', value: qLabels.length > 0 ? qLabels.join(', ') : 'Κενή' }],
          })
        );
      });

      const finalMap: Record<number, DSTreeNode['status']> = {};
      orderIds.forEach((id) => {
        finalMap[id] = 'found';
      });
      steps.push(
        makeTreeStep({
          lineIndex: 10,
          stateKind: 'neutral',
          condLabel: 'Ουρά Κενή',
          vars: { σειρά: orderVals.join(' -> ') },
          outputs: [orderVals.join(', ')],
          explanation: `Ολοκληρώθηκε η διάσχιση κατά επίπεδα: ${orderVals.join(' -> ')}.`,
          subtitle: 'BFS Δέντρου με Ουρά (FIFO)',
          treeNodes: buildTreeNodes(specs, finalMap),
          treeEdges: buildTreeEdges(specs),
          traversalOrder: orderVals,
          traversalLabel: 'Τελική Σειρά (Επίπεδα)',
          stats: [{ label: 'Επίπεδα', value: '0 -> 1 -> 2' }],
        })
      );
      return steps;
    },
  },
  {
    id: 'tree-bst-search',
    title: 'Αναζήτηση σε Δέντρο BST',
    summary:
      'Αναζήτηση τιμής key σε Δυαδικό Δέντρο Αναζήτησης (αριστερά < ρίζα < δεξιά) απορρίπτοντας το μισό δέντρο σε κάθε βήμα.',
    inputsSpec: [{ name: 'key', min: 10, max: 90, step: 10 }],
    presets: [
      { label: 'Βρέθηκε (key = 40)', values: { key: 40 } },
      { label: 'Βρέθηκε (key = 60)', values: { key: 60 } },
      { label: 'Δεν υπάρχει (key = 55)', values: { key: 55 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Αναζήτηση_BST',
      'ΑΡΧΗ',
      '  p <- ρίζα',
      '  βρέθηκε <- ΨΕΥΔΗΣ',
      '  ΟΣΟ p <> NIL ΚΑΙ ΟΧΙ βρέθηκε ΕΠΑΝΑΛΑΒΕ',
      '    ΑΝ p^.δεδ = key ΤΟΤΕ',
      '      βρέθηκε <- ΑΛΗΘΗΣ',
      '    ΑΛΛΙΩΣ_ΑΝ key < p^.δεδ ΤΟΤΕ',
      '      p <- p^.αρ',
      '    ΑΛΛΙΩΣ',
      '      p <- p^.δεξ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ βρέθηκε',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'key', out: 'ΓΡΑΨΕ βρέθηκε' },
    buildSteps(values) {
      const key = Math.trunc(values.key ?? 40);
      const specs = STD_TREE_7;
      const childrenMap: Record<number, { left?: number; right?: number }> = {
        1: { left: 2, right: 3 },
        2: { left: 4, right: 5 },
        3: { left: 6, right: 7 },
      };

      const steps: SimStep[] = [];
      let curr: number | undefined = 1;
      const discarded = new Set<number>();
      const pathTrace: Array<string | number> = [];

      const markSubtreeDiscarded = (rootId?: number) => {
        if (!rootId) return;
        discarded.add(rootId);
        markSubtreeDiscarded(childrenMap[rootId]?.left);
        markSubtreeDiscarded(childrenMap[rootId]?.right);
      };

      while (curr !== undefined) {
        const node = specs.find((s) => s.id === curr)!;
        const val = Number(node.label);
        pathTrace.push(val);

        const statusMap: Record<number, DSTreeNode['status']> = {};
        discarded.forEach((d) => {
          statusMap[d] = 'discarded';
        });
        statusMap[curr] = 'active';

        if (val === key) {
          statusMap[curr] = 'found';
          steps.push(
            makeTreeStep({
              lineIndex: 6,
              stateKind: 'true',
              condLabel: `Βρέθηκε το ${key}!`,
              vars: { p: val, key, βρέθηκε: 'ΑΛΗΘΗΣ' },
              outputs: ['ΑΛΗΘΗΣ'],
              explanation: `p^.δεδ = ${key}: Ο κόμβος βρέθηκε! Δεν χρειάζεται να ελεγχθεί κανένας άλλος κόμβος.`,
              subtitle: 'Αναζήτηση σε Δυαδικό Δέντρο Αναζήτησης (BST)',
              treeNodes: buildTreeNodes(specs, statusMap),
              treeEdges: buildTreeEdges(specs, node.parent ? [[node.parent, node.id]] : []),
              traversalOrder: [...pathTrace],
              traversalLabel: 'Διαδρομή Αναζήτησης',
              stats: [{ label: 'Συγκρίσεις', value: pathTrace.length }],
            })
          );
          return steps;
        }

        const goLeft = key < val;
        const nextId: number | undefined = goLeft
          ? childrenMap[curr]?.left
          : childrenMap[curr]?.right;
        markSubtreeDiscarded(goLeft ? childrenMap[curr]?.right : childrenMap[curr]?.left);

        steps.push(
          makeTreeStep({
            lineIndex: goLeft ? 8 : 10,
            stateKind: 'false',
            condLabel: `${key} ${goLeft ? '<' : '>'} ${val}`,
            vars: { p: val, key, βρέθηκε: 'ΨΕΥΔΗΣ' },
            outputs: [],
            explanation: goLeft
              ? `${key} < ${val}: Κατευθυνόμαστε στο αριστερό παιδί (απορρίπτεται όλο το δεξί υποδέντρο).`
              : `${key} > ${val}: Κατευθυνόμαστε στο δεξί παιδί (απορρίπτεται όλο το αριστερό υποδέντρο).`,
            subtitle: 'Αναζήτηση σε Δυαδικό Δέντρο Αναζήτησης (BST)',
            treeNodes: buildTreeNodes(specs, statusMap),
            treeEdges: buildTreeEdges(specs, nextId ? [[curr, nextId]] : []),
            traversalOrder: [...pathTrace],
            traversalLabel: 'Διαδρομή Αναζήτησης',
            stats: [{ label: 'Συγκρίσεις', value: pathTrace.length }],
          })
        );
        curr = nextId;
      }

      const finalMap: Record<number, DSTreeNode['status']> = {};
      specs.forEach((s) => {
        if (discarded.has(s.id)) finalMap[s.id] = 'discarded';
      });
      steps.push(
        makeTreeStep({
          lineIndex: 13,
          stateKind: 'false',
          condLabel: 'p = NIL (Αποτυχία)',
          vars: { p: 'NIL', key, βρέθηκε: 'ΨΕΥΔΗΣ' },
          outputs: ['ΨΕΥΔΗΣ'],
          explanation: `Ο δείκτης p έγινε NIL: Η τιμή ${key} δεν υπάρχει στο δέντρο BST.`,
          subtitle: 'Αναζήτηση σε Δυαδικό Δέντρο Αναζήτησης (BST)',
          treeNodes: buildTreeNodes(specs, finalMap),
          treeEdges: buildTreeEdges(specs),
          traversalOrder: [...pathTrace, 'NIL'],
          traversalLabel: 'Διαδρομή Αναζήτησης',
          stats: [{ label: 'Συγκρίσεις', value: pathTrace.length }],
        })
      );
      return steps;
    },
  },
  {
    id: 'tree-bst-insert',
    title: 'Εισαγωγή Νέου Κόμβου σε BST',
    summary:
      'Εύρεση της κατάλληλης κενής θέσης φύλλου (NIL) ώστε να διατηρηθεί η ιδιότητα του BST.',
    inputsSpec: [{ name: 'νέος', min: 15, max: 85, step: 10 }],
    presets: [
      { label: 'Εισαγωγή 35', values: { νέος: 35 } },
      { label: 'Εισαγωγή 65', values: { νέος: 65 } },
      { label: 'Εισαγωγή 85', values: { νέος: 85 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Εισαγωγή_BST',
      'ΑΡΧΗ',
      '  p <- ρίζα',
      '  ΟΣΟ p <> NIL ΕΠΑΝΑΛΑΒΕ',
      '    πατ <- p',
      '    ΑΝ x < p^.δεδ ΤΟΤΕ',
      '      p <- p^.αρ',
      '    ΑΛΛΙΩΣ',
      '      p <- p^.δεξ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΔΗΜΙΟΥΡΓΙΑ_ΚΟΜΒΟΥ(νέος, x)',
      '  ΑΝ x < πατ^.δεδ ΤΟΤΕ πατ^.αρ <- νέος',
      '  ΑΛΛΙΩΣ πατ^.δεξ <- νέος',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'x', out: 'Νέο BST' },
    buildSteps(values) {
      const x = Math.trunc(values.νέος ?? 35);
      const specs: BaseTreeSpec[] = [
        { id: 1, label: 50, x: 280, y: 38 },
        { id: 2, label: 30, x: 155, y: 105, parent: 1 },
        { id: 3, label: 70, x: 405, y: 105, parent: 1 },
        { id: 4, label: 20, x: 90, y: 178, parent: 2 },
        { id: 5, label: 40, x: 220, y: 178, parent: 2 },
        { id: 6, label: 60, x: 340, y: 178, parent: 3 },
        { id: 7, label: 80, x: 470, y: 178, parent: 3 },
      ];
      const childrenMap: Record<number, { left?: number; right?: number }> = {
        1: { left: 2, right: 3 },
        2: { left: 4, right: 5 },
        3: { left: 6, right: 7 },
      };

      const steps: SimStep[] = [];
      let curr: number | undefined = 1;
      let parentId = 1;
      const visited: number[] = [];

      while (curr !== undefined) {
        const node = specs.find((s) => s.id === curr)!;
        const val = Number(node.label);
        const goLeft = x < val;
        const nextId: number | undefined = goLeft
          ? childrenMap[curr]?.left
          : childrenMap[curr]?.right;
        const statusMap: Record<number, DSTreeNode['status']> = {};
        visited.forEach((v) => {
          statusMap[v] = 'visited';
        });
        statusMap[curr] = 'active';
        visited.push(curr);

        steps.push(
          makeTreeStep({
            lineIndex: goLeft ? 6 : 8,
            stateKind: 'true',
            condLabel: `${x} ${goLeft ? '<' : '>='} ${val}`,
            vars: { πατ: val, x },
            outputs: [],
            explanation: `πατ <- ${val}. Επειδή ${x} ${goLeft ? '<' : '>='} ${val}, κατεβαίνουμε ${goLeft ? 'αριστερά' : 'δεξιά'}.`,
            subtitle: 'Εισαγωγή Νέου Κόμβου ως Φύλλο',
            treeNodes: buildTreeNodes(specs, statusMap),
            treeEdges: buildTreeEdges(specs, nextId ? [[curr, nextId]] : []),
            traversalOrder: visited.map((id) => specs.find((s) => s.id === id)!.label),
            traversalLabel: 'Μονοπάτι Καθόδου',
          })
        );

        parentId = curr;
        curr = nextId;
      }

      const parentSpec = specs.find((s) => s.id === parentId)!;
      const isLeftChild = x < Number(parentSpec.label);
      const newX = isLeftChild ? parentSpec.x - 42 : parentSpec.x + 42;
      const newNode: BaseTreeSpec = {
        id: 8,
        label: x,
        x: Math.max(45, Math.min(515, newX)),
        y: 248,
        parent: parentId,
      };
      const withInserted = [...specs, newNode];
      const finalMap: Record<number, DSTreeNode['status']> = {};
      visited.forEach((v) => {
        finalMap[v] = 'visited';
      });
      finalMap[8] = 'found';

      steps.push(
        makeTreeStep({
          lineIndex: isLeftChild ? 12 : 13,
          stateKind: 'true',
          condLabel: `Σύνδεση ${x} στο ${parentSpec.label}`,
          vars: { πατ: parentSpec.label, νέος: x },
          outputs: [`Εισήχθη ο ${x} ${isLeftChild ? 'αριστερά' : 'δεξιά'} του ${parentSpec.label}`],
          explanation: `Δημιουργείται ο κόμβος ${x} και συνδέεται ως ${isLeftChild ? 'αριστερό' : 'δεξί'} παιδί του ${parentSpec.label}.`,
          subtitle: 'Εισαγωγή Νέου Κόμβου ως Φύλλο',
          treeNodes: buildTreeNodes(withInserted, finalMap),
          treeEdges: buildTreeEdges(withInserted, [[parentId, 8]]),
          traversalOrder: [...visited.map((id) => specs.find((s) => s.id === id)!.label), x],
          traversalLabel: 'Τελική Θέση BST',
          stats: [{ label: 'Νέος Κόμβος', value: x }, { label: 'Σύνολο', value: 8 }],
        })
      );
      return steps;
    },
  },
  {
    id: 'tree-expression',
    title: 'Δέντρο Έκφρασης & Αποτίμηση',
    summary:
      'Αναπαράσταση της έκφρασης (α + β) * (γ - δ) σε δυαδικό δέντρο: φύλλα οι τελεστέοι και εσωτερικοί κόμβοι οι τελεστές.',
    inputsSpec: [
      { name: 'α', min: 1, max: 15, step: 1 },
      { name: 'δ', min: 1, max: 6, step: 1 },
    ],
    presets: [
      { label: '(3 + 5) * (9 - 2)', values: { α: 3, δ: 2 } },
      { label: '(6 + 5) * (9 - 4)', values: { α: 6, δ: 4 } },
      { label: '(2 + 5) * (9 - 6)', values: { α: 2, δ: 6 } },
    ],
    lines: [
      'ΣΥΝΑΡΤΗΣΗ Αποτίμηση(p): ΑΚΕΡΑΙΑ',
      'ΑΡΧΗ',
      '  ΑΝ p^.αρ = NIL ΚΑΙ p^.δεξ = NIL ΤΟΤΕ',
      '    Αποτίμηση <- Αριθμός(p^.δεδ)',
      '  ΑΛΛΙΩΣ',
      '    αριστ <- Αποτίμηση(p^.αρ)',
      '    δεξι <- Αποτίμηση(p^.δεξ)',
      '    Αποτίμηση <- Εφαρμογή(p^.δεδ, αριστ, δεξι)',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΣΥΝΑΡΤΗΣΗΣ',
    ],
    labels: { kind: 'ds-stage', input: 'α, δ', out: 'Αποτίμηση' },
    buildSteps(values) {
      const a = Math.trunc(values.α ?? 3);
      const b = 5;
      const g = 9;
      const d = Math.trunc(values.δ ?? 2);
      const leftVal = a + b;
      const rightVal = g - d;
      const total = leftVal * rightVal;

      const specs: BaseTreeSpec[] = [
        { id: 1, label: '*', x: 280, y: 42 },
        { id: 2, label: '+', x: 150, y: 120, parent: 1 },
        { id: 3, label: '-', x: 410, y: 120, parent: 1 },
        { id: 4, label: a, x: 85, y: 210, parent: 2 },
        { id: 5, label: b, x: 215, y: 210, parent: 2 },
        { id: 6, label: g, x: 345, y: 210, parent: 3 },
        { id: 7, label: d, x: 475, y: 210, parent: 3 },
      ];

      return [
        makeTreeStep({
          lineIndex: 2,
          stateKind: 'neutral',
          condLabel: 'Φύλλα = Τελεστέοι',
          vars: { α: a, β: b, γ: g, δ: d },
          outputs: [],
          explanation: `Τα φύλλα (${a}, ${b}, ${g}, ${d}) περιέχουν τους αριθμούς και οι εσωτερικοί κόμβοι (+, -, *) τους τελεστές.`,
          subtitle: `Έκφραση: (${a} + ${b}) * (${g} - ${d})`,
          treeNodes: buildTreeNodes(specs, { 4: 'active', 5: 'active', 6: 'active', 7: 'active' }),
          treeEdges: buildTreeEdges(specs),
          traversalOrder: [`(${a} + ${b}) * (${g} - ${d})`],
          traversalLabel: 'Ενδοδιατεταγμένη Έκφραση',
        }),
        makeTreeStep({
          lineIndex: 7,
          stateKind: 'true',
          condLabel: `Αριστερό: ${a} + ${b} = ${leftVal}`,
          vars: { αριστ: leftVal },
          outputs: [],
          explanation: `Μεταδιατεταγμένη αποτίμηση (Α-Δ-Ρ) του αριστερού υποδέντρου: ${a} + ${b} = ${leftVal}.`,
          subtitle: `Έκφραση: (${a} + ${b}) * (${g} - ${d})`,
          treeNodes: buildTreeNodes(specs, { 4: 'visited', 5: 'visited', 2: 'found' }),
          treeEdges: buildTreeEdges(specs, [
            [2, 4],
            [2, 5],
          ]),
          traversalOrder: [a, b, '+', '=>', leftVal],
          traversalLabel: 'Μεταδιατεταγμένη Αποτίμηση',
        }),
        makeTreeStep({
          lineIndex: 7,
          stateKind: 'true',
          condLabel: `Δεξί: ${g} - ${d} = ${rightVal}`,
          vars: { αριστ: leftVal, δεξι: rightVal },
          outputs: [],
          explanation: `Αποτίμηση του δεξιού υποδέντρου: ${g} - ${d} = ${rightVal}.`,
          subtitle: `Έκφραση: (${a} + ${b}) * (${g} - ${d})`,
          treeNodes: buildTreeNodes(specs, {
            4: 'visited',
            5: 'visited',
            2: 'visited',
            6: 'visited',
            7: 'visited',
            3: 'found',
          }),
          treeEdges: buildTreeEdges(specs, [
            [3, 6],
            [3, 7],
          ]),
          traversalOrder: [a, b, '+', g, d, '-', '=>', `${leftVal}, ${rightVal}`],
          traversalLabel: 'Μεταδιατεταγμένη Αποτίμηση',
        }),
        makeTreeStep({
          lineIndex: 9,
          stateKind: 'true',
          condLabel: `Αποτέλεσμα: ${total}`,
          vars: { αριστ: leftVal, δεξι: rightVal, αποτέλεσμα: total },
          outputs: [String(total)],
          explanation: `Στη ρίζα εκτελείται ${leftVal} * ${rightVal} = ${total}. Η Μεταδιατεταγμένη (Α-Δ-Ρ) αντιστοιχεί στη Μεταθεματική γραφή!`,
          subtitle: `Έκφραση: (${a} + ${b}) * (${g} - ${d}) = ${total}`,
          treeNodes: buildTreeNodes(specs, {
            1: 'found',
            2: 'visited',
            3: 'visited',
            4: 'visited',
            5: 'visited',
            6: 'visited',
            7: 'visited',
          }),
          treeEdges: buildTreeEdges(specs, [
            [1, 2],
            [1, 3],
          ]),
          traversalOrder: [a, b, '+', g, d, '-', '*', '=', total],
          traversalLabel: 'Μεταθεματική (Postorder)',
          stats: [{ label: 'Τελική Τιμή', value: total }],
        }),
      ];
    },
  },
];

export const DS_TREES_UNIT: UnitContent = {
  id: 'ds-trees',
  shortTitle: 'Δέντρα',
  title: 'Δέντρα & Δυαδικά Δέντρα Αναζήτησης',
  subtitle:
    'Ρίζα, φύλλα, ύψος, αναδρομικές διασχίσεις (Ρ-Α-Δ, Α-Ρ-Δ, Α-Δ-Ρ), διάσχιση κατά επίπεδα και Δυαδικά Δέντρα Αναζήτησης (BST).',
  syntaxTitle: '1. Ορισμός Δέντρου & Ιδιότητα Δυαδικού Δέντρου Αναζήτησης (BST)',
  syntaxCode: `! Κάθε κόμβος δυαδικού δέντρου έχει 3 πεδία:
! [ αριστερό (αρ) | δεδομένα (δεδ) | δεξί (δεξ) ]

! Ιδιότητα Δυαδικού Δέντρου Αναζήτησης (BST):
! Για κάθε κόμβο x:
!   Όλοι οι κόμβοι στο x^.αρ  <  x^.δεδ
!   Όλοι οι κόμβοι στο x^.δεξ >= x^.δεδ`,
  syntaxDescription:
    'Ένα δέντρο με ν κόμβους είναι μια ιεραρχική, συνδεδεμένη, άκυκλη δομή δεδομένων με ακριβώς ν - 1 ακμές. Κάθε κόμβος (εκτός από τη ρίζα) έχει ακριβώς έναν γονέα, ενώ οι κόμβοι χωρίς παιδιά ονομάζονται φύλλα.',
  secondaryTheory: {
    title: '2. Διασχίσεις Δυαδικών Δέντρων & Χρήσεις',
    headers: ['Διάσχιση', 'Σειρά Επίσκεψης', 'Βασική Εφαρμογή'],
    rows: [
      {
        cells: ['Προδιατεταγμένη (Preorder)', 'Ρίζα -> Αριστερό -> Δεξί (Ρ-Α-Δ)', 'Αντιγραφή δέντρου, προθεματική έκφραση'],
        monoColumns: [1],
      },
      {
        cells: ['Ενδοδιατεταγμένη (Inorder)', 'Αριστερό -> Ρίζα -> Δεξί (Α-Ρ-Δ)', 'Ταξινομημένη εκτύπωση σε BST!'],
        monoColumns: [1],
      },
      {
        cells: ['Μεταδιατεταγμένη (Postorder)', 'Αριστερό -> Δεξί -> Ρίζα (Α-Δ-Ρ)', 'Αποτίμηση έκφρασης, ασφαλής διαγραφή δέντρου'],
        monoColumns: [1],
      },
      {
        cells: ['Κατά Επίπεδα (BFS)', 'Επίπεδο 0 -> 1 -> 2 ... (με Ουρά)', 'Επίσκεψη ανά όροφο / ελάχιστο βάθος'],
        monoColumns: [1],
      },
    ],
  },
  examples: TREE_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Πλήθος ακμών σε δέντρο με ν κόμβους',
      description:
        'Ένα δέντρο με ν κορυφές έχει πάντα ακριβώς ν - 1 ακμές. Αν προσθέσουμε έστω και 1 ακμή δημιουργείται κύκλος, ενώ αν αφαιρέσουμε 1 αποσυνδέεται.',
      badCode: `! Δέντρο 7 κόμβων -> 7 ακμές (Λάθος)`,
      goodCode: `! Δέντρο 7 κόμβων -> 6 ακμές (ν - 1)`,
    },
    {
      title: 'Παγίδα 2: Σύγχυση των τριών διασχίσεων (Ρ-Α-Δ, Α-Ρ-Δ, Α-Δ-Ρ)',
      description:
        'Το όνομα της διάσχισης δείχνει ΠΟΤΕ επισκεπτόμαστε τη Ρίζα: Προ- (πρώτη), Ενδο- (στη μέση), Μετα- (τελευταία). Το Αριστερό προηγείται πάντα του Δεξιού.',
      badCode: `! Μεταδιατεταγμένη: Ρίζα -> Αριστ -> Δεξί (Λάθος)`,
      goodCode: `! Μεταδιατεταγμένη: Αριστ -> Δεξί -> Ρίζα`,
    },
    {
      title: 'Παγίδα 3: Έλεγχος BST μόνο με τα άμεσα παιδιά',
      description:
        'Δεν αρκεί το αριστερό παιδί να είναι μικρότερο από τη ρίζα — ΟΛΟΚΛΗΡΟ το αριστερό υποδέντρο πρέπει να είναι μικρότερο από τη ρίζα.',
      badCode: `50 -> (αρ: 30 -> (δεξ: 60)) ! Το 60 > 50: ΟΧΙ BST`,
      goodCode: `50 -> (αρ: 30 -> (δεξ: 40)) ! Όλα < 50: BST`,
    },
    {
      title: 'Παγίδα 4: Παράλειψη συνθήκης τερματισμού p <> NIL',
      description:
        'Οι αναδρομικές διασχίσεις δέντρων πρέπει να ξεκινούν πάντα με έλεγχο ΑΝ p <> NIL ΤΟΤΕ, αλλιώς προσπαθούν να διαβάσουν p^.δεδ από NIL.',
      badCode: `ΓΡΑΨΕ p^.δεδ\nΚΑΛΕΣΕ Διάσχιση(p^.αρ)`,
      goodCode: `ΑΝ p <> NIL ΤΟΤΕ\n  ΓΡΑΨΕ p^.δεδ\n  ΚΑΛΕΣΕ Διάσχιση(p^.αρ)\nΤΕΛΟΣ_ΑΝ`,
    },
  ],
};
