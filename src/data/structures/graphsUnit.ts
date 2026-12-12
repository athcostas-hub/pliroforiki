import type {
  CodeExample,
  DSGraphEdge,
  DSGraphNode,
  SimStep,
  UnitContent,
} from '../../types/aepp';

function makeGraphStep(params: {
  lineIndex: number;
  stateKind?: SimStep['stateKind'];
  condLabel: string;
  vars: Record<string, string | number>;
  outputs: string[];
  explanation: string;
  subtitle?: string;
  graphNodes: DSGraphNode[];
  graphEdges: DSGraphEdge[];
  auxLabel?: string;
  auxItems?: Array<string | number>;
  traversalOrder?: Array<string | number>;
  traversalLabel?: string;
  adjacencyMatrix?: { labels: string[]; rows: Array<Array<number | string>> };
  adjacencyList?: Array<{ node: string; neighbors: string[] }>;
  stats?: Array<{ label: string; value: string | number }>;
  statusText?: string;
}): SimStep {
  return {
    lineIndex: params.lineIndex,
    stateKind: params.stateKind ?? 'neutral',
    activeNodeId: 'node-graph',
    condLabel: params.condLabel,
    path: [],
    vars: params.vars,
    outputs: params.outputs,
    explanation: params.explanation,
    dsState: {
      mode: 'graph',
      subtitle: params.subtitle,
      graphNodes: params.graphNodes,
      graphEdges: params.graphEdges,
      auxLabel: params.auxLabel,
      auxItems: params.auxItems,
      traversalOrder: params.traversalOrder,
      traversalLabel: params.traversalLabel,
      adjacencyMatrix: params.adjacencyMatrix,
      adjacencyList: params.adjacencyList,
      stats: params.stats,
      statusText: params.statusText,
    },
  };
}

const LAYOUT_5: Array<{ id: string; x: number; y: number }> = [
  { id: 'A', x: 115, y: 65 },
  { id: 'B', x: 280, y: 48 },
  { id: 'C', x: 445, y: 65 },
  { id: 'D', x: 155, y: 210 },
  { id: 'E', x: 405, y: 210 },
];

const LAYOUT_6: Array<{ id: string; x: number; y: number }> = [
  { id: 'A', x: 105, y: 65 },
  { id: 'B', x: 280, y: 48 },
  { id: 'C', x: 455, y: 65 },
  { id: 'D', x: 105, y: 210 },
  { id: 'E', x: 280, y: 225 },
  { id: 'F', x: 455, y: 210 },
];

function nodesWithStatus(
  base: Array<{ id: string; x: number; y: number }>,
  statusMap: Record<string, DSGraphNode['status']>
): DSGraphNode[] {
  return base.map((n) => ({
    ...n,
    status: statusMap[n.id] ?? 'default',
  }));
}

const GRAPH_EXAMPLES: CodeExample[] = [
  {
    id: 'graph-undirected-degree',
    title: 'Μη Κατευθυνόμενος & Βαθμός',
    summary:
      'Υπολογισμός βαθμού deg(v) (πλήθος προσκείμενων ακμών) και επαλήθευση του Θεωρήματος Χειραψίας: Σ deg(v) = 2 * |E|.',
    inputsSpec: [{ name: 'κορυφή', min: 1, max: 5, step: 1 }],
    presets: [
      { label: 'Κορυφή B (2)', values: { κορυφή: 2 } },
      { label: 'Κορυφή D (4)', values: { κορυφή: 4 } },
      { label: 'Κορυφή A (1)', values: { κορυφή: 1 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Βαθμός_Κορυφής',
      'ΑΡΧΗ',
      '  βαθμός <- 0',
      '  ΓΙΑ v ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ A[κ, v] = 1 ΤΟΤΕ',
      '      βαθμός <- βαθμός + 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ βαθμός',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'κορυφή', out: 'ΓΡΑΨΕ βαθμός' },
    buildSteps(values) {
      const targetIdx = Math.max(1, Math.min(5, Math.trunc(values.κορυφή ?? 2))) - 1;
      const labels = ['A', 'B', 'C', 'D', 'E'];
      const targetName = labels[targetIdx];
      const edges: Array<[string, string]> = [
        ['A', 'B'],
        ['A', 'D'],
        ['B', 'C'],
        ['B', 'D'],
        ['B', 'E'],
        ['C', 'E'],
        ['D', 'E'],
      ];

      const neighbors = edges
        .filter(([u, v]) => u === targetName || v === targetName)
        .map(([u, v]) => (u === targetName ? v : u));

      const steps: SimStep[] = [
        makeGraphStep({
          lineIndex: 2,
          condLabel: `Επιλογή κορυφής ${targetName}`,
          vars: { κ: targetName, βαθμός: 0 },
          outputs: [],
          explanation: `Αρχικοποιούμε βαθμός <- 0 για να μετρήσουμε πόσες ακμές συνδέονται με την κορυφή ${targetName}.`,
          subtitle: 'Μη Κατευθυνόμενος Γράφος (5 κορυφές, 7 ακμές)',
          graphNodes: nodesWithStatus(LAYOUT_5, { [targetName]: 'active' }),
          graphEdges: edges.map(([from, to]) => ({ from, to, status: 'default' })),
          stats: [{ label: '|V|', value: 5 }, { label: '|E|', value: 7 }],
        }),
      ];

      let deg = 0;
      const foundNeighbors: string[] = [];
      neighbors.forEach((nb) => {
        deg += 1;
        foundNeighbors.push(nb);
        const st: Record<string, DSGraphNode['status']> = { [targetName]: 'active' };
        foundNeighbors.forEach((fn) => {
          st[fn] = 'visited';
        });

        steps.push(
          makeGraphStep({
            lineIndex: 5,
            stateKind: 'true',
            condLabel: `Γείτονας: ${nb}`,
            vars: { κ: targetName, v: nb, βαθμός: deg },
            outputs: [],
            explanation: `A[${targetName}, ${nb}] = 1 (υπάρχει ακμή {${targetName}, ${nb}}): βαθμός <- ${deg}.`,
            subtitle: 'Μη Κατευθυνόμενος Γράφος (5 κορυφές, 7 ακμές)',
            graphNodes: nodesWithStatus(LAYOUT_5, st),
            graphEdges: edges.map(([from, to]) => {
              const hit =
                (from === targetName && foundNeighbors.includes(to)) ||
                (to === targetName && foundNeighbors.includes(from));
              return { from, to, status: hit ? 'active' : 'default' };
            }),
            traversalOrder: [...foundNeighbors],
            traversalLabel: `Γείτονες της ${targetName}`,
            stats: [{ label: `deg(${targetName})`, value: deg }],
          })
        );
      });

      const finalSt: Record<string, DSGraphNode['status']> = { [targetName]: 'found' };
      foundNeighbors.forEach((fn) => {
        finalSt[fn] = 'visited';
      });
      steps.push(
        makeGraphStep({
          lineIndex: 8,
          stateKind: 'true',
          condLabel: `deg(${targetName}) = ${deg}`,
          vars: { κ: targetName, βαθμός: deg },
          outputs: [`deg(${targetName}) = ${deg}`],
          explanation: `Ο βαθμός της ${targetName} είναι ${deg}. Άθροισμα βαθμών όλων των κορυφών = 2+4+2+3+3 = 14 = 2 * |E|.`,
          subtitle: 'Μη Κατευθυνόμενος Γράφος (5 κορυφές, 7 ακμές)',
          graphNodes: nodesWithStatus(LAYOUT_5, finalSt),
          graphEdges: edges.map(([from, to]) => {
            const hit = from === targetName || to === targetName;
            return { from, to, status: hit ? 'visited' : 'default' };
          }),
          traversalOrder: foundNeighbors,
          traversalLabel: `Γείτονες της ${targetName}`,
          stats: [{ label: `deg(${targetName})`, value: deg }, { label: 'Σ deg(v)', value: '14 = 2*|E|' }],
        })
      );
      return steps;
    },
  },
  {
    id: 'graph-directed-inout',
    title: 'Κατευθυνόμενος (Είσοδος / Έξοδος)',
    summary:
      'Διάκριση βαθμού εισόδου (εισερχόμενα βέλη) και βαθμού εξόδου (εξερχόμενα βέλη) σε κατευθυνόμενο γράφο.',
    inputsSpec: [{ name: 'κορυφή', min: 1, max: 5, step: 1 }],
    presets: [
      { label: 'Κορυφή B (2)', values: { κορυφή: 2 } },
      { label: 'Κορυφή E (5)', values: { κορυφή: 5 } },
      { label: 'Κορυφή A (1)', values: { κορυφή: 1 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Είσοδος_Έξοδος',
      'ΑΡΧΗ',
      '  είσ <- 0; έξ <- 0',
      '  ΓΙΑ v ΑΠΟ 1 ΜΕΧΡΙ 5',
      '    ΑΝ A[v, κ] = 1 ΤΟΤΕ είσ <- είσ + 1',
      '    ΑΝ A[κ, v] = 1 ΤΟΤΕ έξ <- έξ + 1',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΡΑΨΕ είσ, έξ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'κορυφή', out: 'ΓΡΑΨΕ είσ, έξ' },
    buildSteps(values) {
      const targetIdx = Math.max(1, Math.min(5, Math.trunc(values.κορυφή ?? 2))) - 1;
      const labels = ['A', 'B', 'C', 'D', 'E'];
      const target = labels[targetIdx];
      const edges: Array<[string, string]> = [
        ['A', 'B'],
        ['A', 'D'],
        ['B', 'C'],
        ['B', 'E'],
        ['D', 'B'],
        ['C', 'E'],
        ['E', 'D'],
      ];

      const inNodes = edges.filter(([, to]) => to === target).map(([from]) => from);
      const outNodes = edges.filter(([from]) => from === target).map(([, to]) => to);

      return [
        makeGraphStep({
          lineIndex: 2,
          condLabel: `Στόχος: ${target}`,
          vars: { κ: target, είσ: 0, έξ: 0 },
          outputs: [],
          explanation: `Στον κατευθυνόμενο γράφο, κάθε τόξο (u -> v) έχει κατεύθυνση από u προς v.`,
          subtitle: 'Κατευθυνόμενος Γράφος (Διπλοί Βαθμοί)',
          graphNodes: nodesWithStatus(LAYOUT_5, { [target]: 'active' }),
          graphEdges: edges.map(([from, to]) => ({ from, to, directed: true, status: 'default' })),
          stats: [{ label: '|V|', value: 5 }, { label: 'Τόξα |E|', value: 7 }],
        }),
        makeGraphStep({
          lineIndex: 4,
          stateKind: 'true',
          condLabel: `Είσοδος(${target}) = ${inNodes.length}`,
          vars: { κ: target, είσ: inNodes.length, έξ: 0 },
          outputs: [],
          explanation: `Εισερχόμενα τόξα (στήλη ${target} στον πίνακα A[v, κ]): ${inNodes.length > 0 ? inNodes.map((u) => `${u}->${target}`).join(', ') : 'Κανένα'}.`,
          subtitle: 'Κατευθυνόμενος Γράφος (Διπλοί Βαθμοί)',
          graphNodes: nodesWithStatus(
            LAYOUT_5,
            Object.fromEntries([
              [target, 'active'],
              ...inNodes.map((n) => [n, 'queue']),
            ])
          ),
          graphEdges: edges.map(([from, to]) => ({
            from,
            to,
            directed: true,
            status: to === target ? 'active' : 'default',
          })),
          auxLabel: `Εισερχόμενες στη ${target}`,
          auxItems: inNodes,
          stats: [{ label: `deg_in(${target})`, value: inNodes.length }],
        }),
        makeGraphStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: `Έξοδος(${target}) = ${outNodes.length}`,
          vars: { κ: target, είσ: inNodes.length, έξ: outNodes.length },
          outputs: [],
          explanation: `Εξερχόμενα τόξα (γραμμή ${target} στον πίνακα A[κ, v]): ${outNodes.length > 0 ? outNodes.map((v) => `${target}->${v}`).join(', ') : 'Κανένα'}.`,
          subtitle: 'Κατευθυνόμενος Γράφος (Διπλοί Βαθμοί)',
          graphNodes: nodesWithStatus(
            LAYOUT_5,
            Object.fromEntries([
              [target, 'active'],
              ...outNodes.map((n) => [n, 'visited']),
            ])
          ),
          graphEdges: edges.map(([from, to]) => ({
            from,
            to,
            directed: true,
            status: from === target ? 'visited' : 'default',
          })),
          auxLabel: `Εξερχόμενες από ${target}`,
          auxItems: outNodes,
          stats: [{ label: `deg_out(${target})`, value: outNodes.length }],
        }),
        makeGraphStep({
          lineIndex: 7,
          stateKind: 'neutral',
          condLabel: `Είσ=${inNodes.length}, Έξ=${outNodes.length}`,
          vars: { κ: target, είσ: inNodes.length, έξ: outNodes.length },
          outputs: [`Είσοδος: ${inNodes.length}, Έξοδος: ${outNodes.length}`],
          explanation: `Σύνολο: Σ deg_in = Σ deg_out = |E| (7).`,
          subtitle: 'Κατευθυνόμενος Γράφος (Διπλοί Βαθμοί)',
          graphNodes: nodesWithStatus(LAYOUT_5, { [target]: 'found' }),
          graphEdges: edges.map(([from, to]) => ({
            from,
            to,
            directed: true,
            status: from === target ? 'visited' : to === target ? 'active' : 'default',
          })),
          stats: [
            { label: `deg_in(${target})`, value: inNodes.length },
            { label: `deg_out(${target})`, value: outNodes.length },
          ],
        }),
      ];
    },
  },
  {
    id: 'graph-adj-matrix',
    title: 'Πίνακας Γειτνίασης',
    summary:
      'Αναπαράσταση γράφου με δισδιάστατο πίνακα A[ν, ν]: το A[i, j] = 1 δείχνει ύπαρξη ακμής (συμμετρικός στους μη κατευθυνόμενους).',
    inputsSpec: [{ name: 'γραμμή', min: 1, max: 4, step: 1 }],
    presets: [
      { label: 'Γραμμή A (1)', values: { γραμμή: 1 } },
      { label: 'Γραμμή B (2)', values: { γραμμή: 2 } },
      { label: 'Γραμμή C (3)', values: { γραμμή: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Πίνακας_Γειτνίασης',
      'ΑΡΧΗ',
      '  ! A[i, j] = 1 αν υπάρχει ακμή (i, j)',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 4',
      '    ΑΝ A[i, j] = 1 ΤΟΤΕ',
      '      ΓΡΑΨΕ j',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'γραμμή', out: 'Γείτονες' },
    buildSteps(values) {
      const rIdx = Math.max(1, Math.min(4, Math.trunc(values.γραμμή ?? 1))) - 1;
      const labels = ['A', 'B', 'C', 'D'];
      const matrix = [
        [0, 1, 1, 0],
        [1, 0, 1, 1],
        [1, 1, 0, 1],
        [0, 1, 1, 0],
      ];
      const layout4 = [
        { id: 'A', x: 155, y: 65 },
        { id: 'B', x: 405, y: 65 },
        { id: 'C', x: 155, y: 205 },
        { id: 'D', x: 405, y: 205 },
      ];
      const edges: Array<[string, string]> = [
        ['A', 'B'],
        ['A', 'C'],
        ['B', 'C'],
        ['B', 'D'],
        ['C', 'D'],
      ];

      const rowName = labels[rIdx];
      const found: string[] = [];
      const steps: SimStep[] = [
        makeGraphStep({
          lineIndex: 2,
          condLabel: `Συμμετρικός Πίνακας A`,
          vars: { i: rowName },
          outputs: [],
          explanation: `Σε μη κατευθυνόμενο γράφο χωρίς βρόχους, η κύρια διαγώνιος έχει 0 και A[i, j] = A[j, i].`,
          subtitle: 'Πίνακας Γειτνίασης 4x4',
          graphNodes: nodesWithStatus(layout4, { [rowName]: 'active' }),
          graphEdges: edges.map(([from, to]) => ({ from, to, status: 'default' })),
          adjacencyMatrix: { labels, rows: matrix },
        }),
      ];

      matrix[rIdx].forEach((val, j) => {
        const colName = labels[j];
        if (val === 1) found.push(colName);
        const st: Record<string, DSGraphNode['status']> = { [rowName]: 'active' };
        found.forEach((f) => {
          st[f] = 'visited';
        });
        if (val === 0 && colName !== rowName) st[colName] = 'default';

        steps.push(
          makeGraphStep({
            lineIndex: val === 1 ? 5 : 4,
            stateKind: val === 1 ? 'true' : 'false',
            condLabel: `A[${rowName}, ${colName}] = ${val}`,
            vars: { i: rowName, j: colName, 'A[i,j]': val },
            outputs: [...found],
            explanation:
              val === 1
                ? `A[${rowName}, ${colName}] = 1: Η ${colName} είναι γείτονας της ${rowName} (έλεγχος σε O(1)!).`
                : `A[${rowName}, ${colName}] = 0: Δεν υπάρχει ακμή μεταξύ ${rowName} και ${colName}.`,
            subtitle: 'Πίνακας Γειτνίασης 4x4',
            graphNodes: nodesWithStatus(layout4, st),
            graphEdges: edges.map(([from, to]) => {
              const hit =
                (from === rowName && found.includes(to)) ||
                (to === rowName && found.includes(from));
              return { from, to, status: hit ? 'active' : 'default' };
            }),
            adjacencyMatrix: { labels, rows: matrix },
            traversalOrder: [...found],
            traversalLabel: `Γείτονες γραμμής ${rowName}`,
          })
        );
      });

      return steps;
    },
  },
  {
    id: 'graph-adj-list',
    title: 'Λίστες Γειτνίασης',
    summary:
      'Αναπαράσταση αραιού γράφου: κάθε κορυφή διατηρεί συνδεδεμένη λίστα μόνο με τους πραγματικούς της γείτονες (μνήμη V + E).',
    inputsSpec: [{ name: 'κορυφή', min: 1, max: 4, step: 1 }],
    presets: [
      { label: 'Λίστα A (1)', values: { κορυφή: 1 } },
      { label: 'Λίστα B (2)', values: { κορυφή: 2 } },
      { label: 'Λίστα D (4)', values: { κορυφή: 4 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Λίστα_Γειτνίασης',
      'ΑΡΧΗ',
      '  p <- Κεφαλή[κ]',
      '  ΟΣΟ p <> NIL ΕΠΑΝΑΛΑΒΕ',
      '    ΓΡΑΨΕ p^.κορυφή',
      '    p <- p^.επόμ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'κορυφή', out: 'ΓΡΑΨΕ p^.κορυφή' },
    buildSteps(values) {
      const kIdx = Math.max(1, Math.min(4, Math.trunc(values.κορυφή ?? 1))) - 1;
      const labels = ['A', 'B', 'C', 'D'];
      const adjList = [
        { node: 'A', neighbors: ['B', 'C'] },
        { node: 'B', neighbors: ['A', 'C', 'D'] },
        { node: 'C', neighbors: ['A', 'B'] },
        { node: 'D', neighbors: ['B'] },
      ];
      const layout4 = [
        { id: 'A', x: 155, y: 65 },
        { id: 'B', x: 405, y: 65 },
        { id: 'C', x: 155, y: 205 },
        { id: 'D', x: 405, y: 205 },
      ];
      const edges: Array<[string, string]> = [
        ['A', 'B'],
        ['A', 'C'],
        ['B', 'C'],
        ['B', 'D'],
      ];

      const kName = adjList[kIdx].node;
      const nbs = adjList[kIdx].neighbors;
      const visited: string[] = [];

      const steps: SimStep[] = [
        makeGraphStep({
          lineIndex: 2,
          condLabel: `p <- Κεφαλή[${kName}]`,
          vars: { κ: kName, p: nbs[0] },
          outputs: [],
          explanation: `Δεν σαρώνουμε μηδενικά όπως στον πίνακα! Ο δείκτης p ξεκινά από την αρχή της λίστας γειτνίασης της ${kName}.`,
          subtitle: 'Λίστες Γειτνίασης (Οικονομία Μνήμης)',
          graphNodes: nodesWithStatus(layout4, { [kName]: 'active' }),
          graphEdges: edges.map(([from, to]) => ({ from, to, status: 'default' })),
          adjacencyList: adjList,
          stats: [{ label: 'Μνήμη', value: 'O(|V| + |E|)' }],
        }),
      ];

      nbs.forEach((nb) => {
        visited.push(nb);
        const st: Record<string, DSGraphNode['status']> = { [kName]: 'active' };
        visited.forEach((v) => {
          st[v] = 'visited';
        });
        steps.push(
          makeGraphStep({
            lineIndex: 4,
            stateKind: 'true',
            condLabel: `Επίσκεψη ${nb}`,
            vars: { κ: kName, p: nb },
            outputs: [...visited],
            explanation: `p <> NIL: ΓΡΑΨΕ ${nb}, έπειτα p <- p^.επόμ.`,
            subtitle: 'Λίστες Γειτνίασης (Οικονομία Μνήμης)',
            graphNodes: nodesWithStatus(layout4, st),
            graphEdges: edges.map(([from, to]) => ({
              from,
              to,
              status:
                (from === kName && visited.includes(to)) || (to === kName && visited.includes(from))
                  ? 'active'
                  : 'default',
            })),
            adjacencyList: adjList,
            traversalOrder: [...visited],
            traversalLabel: `Λίστα ${labels[kIdx]}`,
          })
        );
      });

      steps.push(
        makeGraphStep({
          lineIndex: 6,
          stateKind: 'neutral',
          condLabel: 'p = NIL (Τέλος)',
          vars: { κ: kName, p: 'NIL' },
          outputs: [...visited],
          explanation: `Η λίστα γειτνίασης της ${kName} έφτασε στο NIL: επισκεφθήκαμε μόνο τους ${visited.length} πραγματικούς γείτονες.`,
          subtitle: 'Λίστες Γειτνίασης (Οικονομία Μνήμης)',
          graphNodes: nodesWithStatus(layout4, {
            [kName]: 'found',
            ...Object.fromEntries(visited.map((v) => [v, 'visited'])),
          }),
          graphEdges: edges.map(([from, to]) => ({
            from,
            to,
            status: from === kName || to === kName ? 'visited' : 'default',
          })),
          adjacencyList: adjList,
          traversalOrder: visited,
          traversalLabel: `Τελική Λίστα ${kName}`,
        })
      );

      return steps;
    },
  },
  {
    id: 'graph-bfs',
    title: 'Διάσχιση κατά Πλάτος (BFS)',
    summary:
      'Επίσκεψη κορυφών ανά επίπεδο απόστασης από την αφετηρία s με χρήση Ουράς (FIFO).',
    inputsSpec: [{ name: 'αφετηρία', min: 1, max: 3, step: 1 }],
    presets: [
      { label: 'Αφετηρία A (1)', values: { αφετηρία: 1 } },
      { label: 'Αφετηρία B (2)', values: { αφετηρία: 2 } },
      { label: 'Αφετηρία C (3)', values: { αφετηρία: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Διάσχιση_BFS',
      'ΑΡΧΗ',
      '  επισκ[s] <- ΑΛΗΘΗΣ; ΕΙΣΑΓΩΓΗ(Q, s)',
      '  ΟΣΟ ΟΧΙ ΚΕΝΗ(Q) ΕΠΑΝΑΛΑΒΕ',
      '    ΕΞΑΓΩΓΗ(Q, u)',
      '    ΓΡΑΨΕ u',
      '    ΓΙΑ κάθε γείτονα v του u',
      '      ΑΝ ΟΧΙ επισκ[v] ΤΟΤΕ',
      '        επισκ[v] <- ΑΛΗΘΗΣ; ΕΙΣΑΓΩΓΗ(Q, v)',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'αφετηρία', out: 'BFS' },
    buildSteps(values) {
      const startIdx = Math.max(1, Math.min(3, Math.trunc(values.αφετηρία ?? 1))) - 1;
      const startNode = ['A', 'B', 'C'][startIdx];
      const adj: Record<string, string[]> = {
        A: ['B', 'D'],
        B: ['A', 'C', 'E'],
        C: ['B', 'F'],
        D: ['A', 'E'],
        E: ['B', 'D', 'F'],
        F: ['C', 'E'],
      };
      const edges: Array<[string, string]> = [
        ['A', 'B'],
        ['A', 'D'],
        ['B', 'C'],
        ['B', 'E'],
        ['C', 'F'],
        ['D', 'E'],
        ['E', 'F'],
      ];

      const visited = new Set<string>([startNode]);
      const queue: string[] = [startNode];
      const printed: string[] = [];
      const steps: SimStep[] = [
        makeGraphStep({
          lineIndex: 2,
          stateKind: 'true',
          condLabel: `Αρχή από ${startNode}`,
          vars: { s: startNode, ουρά: `[${startNode}]` },
          outputs: [],
          explanation: `Σημειώνουμε επισκ[${startNode}] <- ΑΛΗΘΗΣ και εισάγουμε τη ${startNode} στην Ουρά Q.`,
          subtitle: 'BFS — Αναζήτηση κατά Πλάτος (Ουρά FIFO)',
          graphNodes: nodesWithStatus(LAYOUT_6, { [startNode]: 'queue' }),
          graphEdges: edges.map(([from, to]) => ({ from, to, status: 'default' })),
          auxLabel: 'Ουρά Q (FIFO)',
          auxItems: [...queue],
          traversalOrder: [],
          traversalLabel: 'Σειρά BFS',
        }),
      ];

      while (queue.length > 0) {
        const u = queue.shift()!;
        printed.push(u);
        const newEnqueued: string[] = [];
        for (const v of adj[u]) {
          if (!visited.has(v)) {
            visited.add(v);
            queue.push(v);
            newEnqueued.push(v);
          }
        }

        const st: Record<string, DSGraphNode['status']> = {};
        printed.forEach((p) => {
          st[p] = 'visited';
        });
        queue.forEach((q) => {
          st[q] = 'queue';
        });
        st[u] = 'active';

        steps.push(
          makeGraphStep({
            lineIndex: 5,
            stateKind: 'true',
            condLabel: `Εξαγωγή: ${u}`,
            vars: { u, ουρά: queue.length > 0 ? `[${queue.join(', ')}]` : 'Κενή' },
            outputs: [printed.join(' -> ')],
            explanation:
              newEnqueued.length > 0
                ? `Εξάγεται η ${u} και εκτυπώνεται. Οι ανεπισκέπτοι γείτονές της (${newEnqueued.join(', ')}) μπαίνουν στο τέλος της Ουράς.`
                : `Εξάγεται η ${u} και εκτυπώνεται. Όλοι οι γείτονές της έχουν ήδη μπει στην ουρά/επισκεφθεί.`,
            subtitle: 'BFS — Αναζήτηση κατά Πλάτος (Ουρά FIFO)',
            graphNodes: nodesWithStatus(LAYOUT_6, st),
            graphEdges: edges.map(([from, to]) => ({
              from,
              to,
              status:
                (from === u && newEnqueued.includes(to)) || (to === u && newEnqueued.includes(from))
                  ? 'active'
                  : printed.includes(from) && printed.includes(to)
                    ? 'visited'
                    : 'default',
            })),
            auxLabel: 'Ουρά Q (FIFO)',
            auxItems: [...queue],
            traversalOrder: [...printed],
            traversalLabel: 'Σειρά BFS',
            stats: [{ label: 'Επισκέψεις', value: `${printed.length}/6` }],
          })
        );
      }

      steps.push(
        makeGraphStep({
          lineIndex: 12,
          stateKind: 'neutral',
          condLabel: 'Ουρά Κενή (Τέλος BFS)',
          vars: { σειρά: printed.join(' -> ') },
          outputs: [printed.join(' -> ')],
          explanation: `Η Ουρά άδειασε! Τελική σειρά BFS: ${printed.join(' -> ')}.`,
          subtitle: 'BFS — Αναζήτηση κατά Πλάτος (Ουρά FIFO)',
          graphNodes: nodesWithStatus(
            LAYOUT_6,
            Object.fromEntries(printed.map((p) => [p, 'found']))
          ),
          graphEdges: edges.map(([from, to]) => ({ from, to, status: 'visited' })),
          auxLabel: 'Ουρά Q (FIFO)',
          auxItems: [],
          traversalOrder: printed,
          traversalLabel: 'Τελική Σειρά BFS',
        })
      );

      return steps;
    },
  },
  {
    id: 'graph-dfs',
    title: 'Διάσχιση κατά Βάθος (DFS)',
    summary:
      'Εξερεύνηση όσο πιο βαθιά γίνεται σε κάθε μονοπάτι πριν την επιστροφή (Backtracking) με χρήση Στοίβας (LIFO) ή Αναδρομής.',
    inputsSpec: [{ name: 'αφετηρία', min: 1, max: 3, step: 1 }],
    presets: [
      { label: 'Αφετηρία A (1)', values: { αφετηρία: 1 } },
      { label: 'Αφετηρία B (2)', values: { αφετηρία: 2 } },
      { label: 'Αφετηρία D (3)', values: { αφετηρία: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Διάσχιση_DFS',
      'ΑΡΧΗ',
      '  ΩΘΗΣΗ(S, s)',
      '  ΟΣΟ ΟΧΙ ΚΕΝΗ(S) ΕΠΑΝΑΛΑΒΕ',
      '    ΑΠΩΘΗΣΗ(S, u)',
      '    ΑΝ ΟΧΙ επισκ[u] ΤΟΤΕ',
      '      επισκ[u] <- ΑΛΗΘΗΣ; ΓΡΑΨΕ u',
      '      ΓΙΑ κάθε γείτονα v του u (αντίστροφα)',
      '        ΑΝ ΟΧΙ επισκ[v] ΤΟΤΕ ΩΘΗΣΗ(S, v)',
      '      ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'αφετηρία', out: 'DFS' },
    buildSteps(values) {
      const startIdx = Math.max(1, Math.min(3, Math.trunc(values.αφετηρία ?? 1))) - 1;
      const startNode = ['A', 'B', 'D'][startIdx];
      const adj: Record<string, string[]> = {
        A: ['B', 'D'],
        B: ['A', 'C', 'E'],
        C: ['B', 'F'],
        D: ['A', 'E'],
        E: ['B', 'D', 'F'],
        F: ['C', 'E'],
      };
      const edges: Array<[string, string]> = [
        ['A', 'B'],
        ['A', 'D'],
        ['B', 'C'],
        ['B', 'E'],
        ['C', 'F'],
        ['D', 'E'],
        ['E', 'F'],
      ];

      const visited = new Set<string>();
      const stack: string[] = [startNode];
      const printed: string[] = [];
      const steps: SimStep[] = [
        makeGraphStep({
          lineIndex: 2,
          stateKind: 'true',
          condLabel: `ΩΘΗΣΗ(${startNode})`,
          vars: { s: startNode, στοίβα: `[${startNode}]` },
          outputs: [],
          explanation: `Ωθούμε την αφετηρία ${startNode} στη Στοίβα S (LIFO).`,
          subtitle: 'DFS — Αναζήτηση κατά Βάθος (Στοίβα LIFO)',
          graphNodes: nodesWithStatus(LAYOUT_6, { [startNode]: 'queue' }),
          graphEdges: edges.map(([from, to]) => ({ from, to, status: 'default' })),
          auxLabel: 'Στοίβα S (LIFO, κορυφή δεξιά)',
          auxItems: [...stack],
          traversalOrder: [],
          traversalLabel: 'Σειρά DFS',
        }),
      ];

      while (stack.length > 0) {
        const u = stack.pop()!;
        if (visited.has(u)) continue;
        visited.add(u);
        printed.push(u);

        const toPush = [...adj[u]].reverse().filter((v) => !visited.has(v));
        toPush.forEach((v) => stack.push(v));

        const st: Record<string, DSGraphNode['status']> = {};
        printed.forEach((p) => {
          st[p] = 'visited';
        });
        stack.forEach((s) => {
          if (!visited.has(s)) st[s] = 'queue';
        });
        st[u] = 'active';

        steps.push(
          makeGraphStep({
            lineIndex: 6,
            stateKind: 'true',
            condLabel: `Απώθηση & Επίσκεψη: ${u}`,
            vars: { u, στοίβα: stack.length > 0 ? `[${stack.join(', ')}]` : 'Κενή' },
            outputs: [printed.join(' -> ')],
            explanation: `Επισκεπτόμαστε τη ${u} και ωθούμε στη Στοίβα τους ανεπισκέπτους γείτονες (${toPush.length > 0 ? toPush.join(', ') : 'κανέναν'}).`,
            subtitle: 'DFS — Αναζήτηση κατά Βάθος (Στοίβα LIFO)',
            graphNodes: nodesWithStatus(LAYOUT_6, st),
            graphEdges: edges.map(([from, to]) => ({
              from,
              to,
              status:
                from === u && toPush.includes(to)
                  ? 'active'
                  : to === u && toPush.includes(from)
                    ? 'active'
                    : printed.includes(from) && printed.includes(to)
                      ? 'visited'
                      : 'default',
            })),
            auxLabel: 'Στοίβα S (LIFO, κορυφή δεξιά)',
            auxItems: [...stack],
            traversalOrder: [...printed],
            traversalLabel: 'Σειρά DFS',
            stats: [{ label: 'Επισκέψεις', value: `${printed.length}/6` }],
          })
        );
      }

      steps.push(
        makeGraphStep({
          lineIndex: 12,
          stateKind: 'neutral',
          condLabel: 'Στοίβα Κενή (Τέλος DFS)',
          vars: { σειρά: printed.join(' -> ') },
          outputs: [printed.join(' -> ')],
          explanation: `Η Στοίβα άδειασε! Τελική σειρά DFS: ${printed.join(' -> ')}.`,
          subtitle: 'DFS — Αναζήτηση κατά Βάθος (Στοίβα LIFO)',
          graphNodes: nodesWithStatus(
            LAYOUT_6,
            Object.fromEntries(printed.map((p) => [p, 'found']))
          ),
          graphEdges: edges.map(([from, to]) => ({ from, to, status: 'visited' })),
          auxLabel: 'Στοίβα S (LIFO)',
          auxItems: [],
          traversalOrder: printed,
          traversalLabel: 'Τελική Σειρά DFS',
        })
      );

      return steps;
    },
  },
  {
    id: 'graph-weighted-path',
    title: 'Βεβαρημένος Γράφος & Κόστος',
    summary:
      'Σύγκριση κόστους δύο διαδρομών από την A στην F σε γράφο με βάρη ακμών (αποστάσεις/κόστος).',
    inputsSpec: [{ name: 'βάρος_BD', min: 1, max: 12, step: 1 }],
    presets: [
      { label: 'Κάτω διαδρομή φθηνότερη (BD=8)', values: { βάρος_BD: 8 } },
      { label: 'Άνω διαδρομή φθηνότερη (BD=2)', values: { βάρος_BD: 2 } },
      { label: 'Ίσο κόστος (BD=5)', values: { βάρος_BD: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Κόστος_Διαδρομής',
      'ΑΡΧΗ',
      '  ! Διαδρομή 1: A -> B -> D -> F',
      '  κόστος1 <- W[A,B] + W[B,D] + W[D,F]',
      '  ! Διαδρομή 2: A -> C -> E -> F',
      '  κόστος2 <- W[A,C] + W[C,E] + W[E,F]',
      '  ΑΝ κόστος1 <= κόστος2 ΤΟΤΕ ΓΡΑΨΕ κόστος1',
      '  ΑΛΛΙΩΣ ΓΡΑΨΕ κόστος2',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'βάρος_BD', out: 'Ελάχιστο Κόστος' },
    buildSteps(values) {
      const wBD = Math.trunc(values.βάρος_BD ?? 8);
      const layoutW = [
        { id: 'A', x: 85, y: 138 },
        { id: 'B', x: 220, y: 55 },
        { id: 'D', x: 365, y: 55 },
        { id: 'C', x: 220, y: 220 },
        { id: 'E', x: 365, y: 220 },
        { id: 'F', x: 485, y: 138 },
      ];
      const edges: Array<{ from: string; to: string; weight: number }> = [
        { from: 'A', to: 'B', weight: 3 },
        { from: 'B', to: 'D', weight: wBD },
        { from: 'D', to: 'F', weight: 2 },
        { from: 'A', to: 'C', weight: 4 },
        { from: 'C', to: 'E', weight: 3 },
        { from: 'E', to: 'F', weight: 3 },
        { from: 'B', to: 'C', weight: 6 },
      ];

      const cost1 = 3 + wBD + 2;
      const cost2 = 4 + 3 + 3; // 10
      const bestIs1 = cost1 <= cost2;

      return [
        makeGraphStep({
          lineIndex: 3,
          stateKind: 'true',
          condLabel: `Διαδρομή 1: ${cost1}`,
          vars: { W_BD: wBD, κόστος1: cost1 },
          outputs: [],
          explanation: `Υπολογισμός άνω διαδρομής A -> B -> D -> F: 3 + ${wBD} + 2 = ${cost1}.`,
          subtitle: 'Βεβαρημένος Γράφος (Κόστος Ακμών)',
          graphNodes: nodesWithStatus(layoutW, { A: 'active', B: 'active', D: 'active', F: 'active' }),
          graphEdges: edges.map((e) => ({
            ...e,
            status:
              (e.from === 'A' && e.to === 'B') ||
              (e.from === 'B' && e.to === 'D') ||
              (e.from === 'D' && e.to === 'F')
                ? 'active'
                : 'default',
          })),
          traversalOrder: ['A', 'B', 'D', 'F'],
          traversalLabel: 'Διαδρομή 1',
          stats: [{ label: 'Κόστος 1', value: cost1 }],
        }),
        makeGraphStep({
          lineIndex: 5,
          stateKind: 'true',
          condLabel: `Διαδρομή 2: ${cost2}`,
          vars: { κόστος1: cost1, κόστος2: cost2 },
          outputs: [],
          explanation: `Υπολογισμός κάτω διαδρομής A -> C -> E -> F: 4 + 3 + 3 = ${cost2}.`,
          subtitle: 'Βεβαρημένος Γράφος (Κόστος Ακμών)',
          graphNodes: nodesWithStatus(layoutW, { A: 'active', C: 'active', E: 'active', F: 'active' }),
          graphEdges: edges.map((e) => ({
            ...e,
            status:
              (e.from === 'A' && e.to === 'C') ||
              (e.from === 'C' && e.to === 'E') ||
              (e.from === 'E' && e.to === 'F')
                ? 'active'
                : 'default',
          })),
          traversalOrder: ['A', 'C', 'E', 'F'],
          traversalLabel: 'Διαδρομή 2',
          stats: [{ label: 'Κόστος 1', value: cost1 }, { label: 'Κόστος 2', value: cost2 }],
        }),
        makeGraphStep({
          lineIndex: bestIs1 ? 6 : 7,
          stateKind: 'true',
          condLabel: `Βέλτιστο: ${Math.min(cost1, cost2)}`,
          vars: { κόστος1: cost1, κόστος2: cost2, ελάχιστο: Math.min(cost1, cost2) },
          outputs: [String(Math.min(cost1, cost2))],
          explanation: bestIs1
            ? `κόστος1 (${cost1}) <= κόστος2 (${cost2}): Προτιμάται η διαδρομή A -> B -> D -> F με συνολικό βάρος ${cost1}.`
            : `κόστος2 (${cost2}) < κόστος1 (${cost1}): Προτιμάται η διαδρομή A -> C -> E -> F με συνολικό βάρος ${cost2}.`,
          subtitle: 'Βεβαρημένος Γράφος (Εύρεση Ελάχιστης Διαδρομής)',
          graphNodes: nodesWithStatus(
            layoutW,
            bestIs1
              ? { A: 'found', B: 'found', D: 'found', F: 'found' }
              : { A: 'found', C: 'found', E: 'found', F: 'found' }
          ),
          graphEdges: edges.map((e) => {
            const onPath = bestIs1
              ? (e.from === 'A' && e.to === 'B') ||
                (e.from === 'B' && e.to === 'D') ||
                (e.from === 'D' && e.to === 'F')
              : (e.from === 'A' && e.to === 'C') ||
                (e.from === 'C' && e.to === 'E') ||
                (e.from === 'E' && e.to === 'F');
            return { ...e, status: onPath ? 'visited' : 'default' };
          }),
          traversalOrder: bestIs1 ? ['A', 'B', 'D', 'F'] : ['A', 'C', 'E', 'F'],
          traversalLabel: 'Βέλτιστη Διαδρομή',
          stats: [{ label: 'Ελάχιστο Κόστος', value: Math.min(cost1, cost2) }],
        }),
      ];
    },
  },
  {
    id: 'graph-connected-cycle',
    title: 'Συνεκτικότητα & Ανίχνευση Κύκλου',
    summary:
      'Έλεγχος αν όλες οι κορυφές είναι προσβάσιμες (συνεκτικός γράφος) και αν η συνάντηση ήδη επισκεπτόμενου γείτονα σχηματίζει κύκλο.',
    inputsSpec: [{ name: 'γέφυρα_DE', min: 0, max: 1, step: 1 }],
    presets: [
      { label: 'Με κύκλο B-E-D (DE=1)', values: { γέφυρα_DE: 1 } },
      { label: 'Άκυκλος / Δέντρο (DE=0)', values: { γέφυρα_DE: 0 } },
      { label: 'Συνεκτικός με κύκλο', values: { γέφυρα_DE: 1 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Έλεγχος_Κύκλου',
      'ΑΡΧΗ',
      '  ! Κατά το DFS από την A:',
      '  ΑΝ v <> γονέας[u] ΚΑΙ επισκ[v] ΤΟΤΕ',
      '    κύκλος <- ΑΛΗΘΗΣ',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΑΝ πλήθος_επισκέψεων = |V| ΤΟΤΕ',
      '    ΓΡΑΨΕ "Συνεκτικός"',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'ds-stage', input: 'γέφυρα_DE', out: 'Συνεκτικότητα' },
    buildSteps(values) {
      const hasDE = Math.trunc(values.γέφυρα_DE ?? 1) === 1;
      const baseEdges: Array<[string, string]> = [
        ['A', 'B'],
        ['B', 'C'],
        ['A', 'D'],
        ['B', 'E'],
      ];
      if (hasDE) baseEdges.push(['D', 'E']);

      const steps: SimStep[] = [
        makeGraphStep({
          lineIndex: 2,
          condLabel: 'Εκκίνηση DFS από A',
          vars: { u: 'A', κύκλος: 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: 'Ξεκινάμε εξερεύνηση από την A: A -> B -> E.',
          subtitle: hasDE ? 'Γράφος με Κύκλο (A-B-E-D-A)' : 'Συνεκτικός Άκυκλος Γράφος (Δέντρο)',
          graphNodes: nodesWithStatus(LAYOUT_5, { A: 'visited', B: 'visited', E: 'active' }),
          graphEdges: baseEdges.map(([from, to]) => ({
            from,
            to,
            status:
              (from === 'A' && to === 'B') || (from === 'B' && to === 'E') ? 'visited' : 'default',
          })),
          traversalOrder: ['A', 'B', 'E'],
          traversalLabel: 'Μονοπάτι DFS',
        }),
        makeGraphStep({
          lineIndex: hasDE ? 4 : 5,
          stateKind: hasDE ? 'true' : 'false',
          condLabel: hasDE ? 'Εντοπίστηκε Κύκλος!' : 'Κανένας Κύκλος',
          vars: { u: 'E', v: 'D', κύκλος: hasDE ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          outputs: [],
          explanation: hasDE
            ? 'Από την E μέσω της ακμής (E, D) φτάνουμε στην D, η οποία οδηγεί πίσω στην ήδη επισκεπτόμενη A: εντοπίστηκε κύκλος A-B-E-D-A!'
            : 'Δεν υπάρχει η ακμή (D, E). Κανένας κόμβος δεν ξανασυναντά επισκεπτόμενο πρόγονο: ο γράφος είναι άκυκλος (Δέντρο)!',
          subtitle: hasDE ? 'Γράφος με Κύκλο (A-B-E-D-A)' : 'Συνεκτικός Άκυκλος Γράφος (Δέντρο)',
          graphNodes: nodesWithStatus(LAYOUT_5, {
            A: hasDE ? 'active' : 'visited',
            B: 'visited',
            C: 'visited',
            D: hasDE ? 'active' : 'visited',
            E: 'active',
          }),
          graphEdges: baseEdges.map(([from, to]) => ({
            from,
            to,
            status:
              hasDE &&
              ((from === 'A' && to === 'B') ||
                (from === 'B' && to === 'E') ||
                (from === 'D' && to === 'E') ||
                (from === 'A' && to === 'D'))
                ? 'active'
                : 'visited',
          })),
          traversalOrder: hasDE ? ['A', 'B', 'E', 'D', 'A'] : ['A', 'B', 'E', 'C', 'D'],
          traversalLabel: hasDE ? 'Κύκλος' : 'Επίσκεψη Δέντρου',
        }),
        makeGraphStep({
          lineIndex: 7,
          stateKind: 'true',
          condLabel: 'Συνεκτικός (5/5 κορυφές)',
          vars: { επισκέψεις: 5, '|V|': 5, κύκλος: hasDE ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ' },
          outputs: [hasDE ? 'Συνεκτικός με Κύκλο' : 'Συνεκτικός Άκυκλος (Δέντρο)'],
          explanation: `Και στις δύο περιπτώσεις επισκεφθήκαμε και τις 5 κορυφές από την A: ο γράφος είναι συνεκτικός.`,
          subtitle: hasDE ? 'Συνεκτικός με Κύκλο' : 'Συνεκτικός Άκυκλος (Δέντρο)',
          graphNodes: nodesWithStatus(LAYOUT_5, {
            A: 'found',
            B: 'found',
            C: 'found',
            D: 'found',
            E: 'found',
          }),
          graphEdges: baseEdges.map(([from, to]) => ({ from, to, status: 'visited' })),
          stats: [
            { label: 'Συνεκτικός', value: 'ΝΑΙ (5/5)' },
            { label: 'Κύκλος', value: hasDE ? 'ΝΑΙ' : 'ΟΧΙ' },
          ],
        }),
      ];

      return steps;
    },
  },
];

export const DS_GRAPHS_UNIT: UnitContent = {
  id: 'ds-graphs',
  shortTitle: 'Γράφοι',
  title: 'Γράφοι, Αναπαραστάσεις & Διασχίσεις (BFS / DFS)',
  subtitle:
    'Κορυφές, ακμές, κατευθυνόμενοι και βεβαρημένοι γράφοι, πίνακας & λίστες γειτνίασης, BFS (Ουρά) και DFS (Στοίβα).',
  syntaxTitle: '1. Ορισμός Γράφου G = (V, E) & Βασικές Ιδιότητες',
  syntaxCode: `! V: σύνολο κορυφών (κόμβων),  E: σύνολο ακμών
! Μη κατευθυνόμενος γράφος:
!   Σ άθροισμα βαθμών όλων των κορυφών = 2 * |E|
!   Μέγιστο πλήθος ακμών (απλός): |V| * (|V| - 1) / 2
! Κατευθυνόμενος γράφος:
!   Σ deg_in(v) = Σ deg_out(v) = |E|`,
  syntaxDescription:
    'Ο γράφος γενικεύει τα δέντρα επιτρέποντας κύκλους, μη συνεκτικά τμήματα και πολλές διαδρομές μεταξύ κορυφών. Αναπαρίσταται κυρίως με Πίνακα Γειτνίασης (ιδανικός για πυκνούς γράφους) ή Λίστες Γειτνίασης (ιδανικές για αραιούς γράφους).',
  secondaryTheory: {
    title: '2. Σύγκριση Πίνακα Γειτνίασης vs Λιστών Γειτνίασης',
    headers: ['Κριτήριο', 'Πίνακας Γειτνίασης', 'Λίστες Γειτνίασης'],
    rows: [
      {
        cells: ['Απαιτούμενη Μνήμη', 'O(|V|^2) — ανεξάρτητη από |E|', 'O(|V| + |E|) — ιδανική για αραιούς'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Έλεγχος ακμής (u, v)', 'O(1) — άμεση πρόσβαση A[u, v]', 'O(deg(u)) — αναζήτηση στη λίστα'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Εύρεση όλων των γειτόνων', 'O(|V|) — έλεγχος όλης της γραμμής', 'O(deg(u)) — μόνο οι πραγματικοί γείτονες'],
        monoColumns: [1, 2],
      },
      {
        cells: ['Βασικοί αλγόριθμοι διάσχισης', 'BFS (με Ουρά FIFO), DFS (με Στοίβα LIFO / Αναδρομή)', 'BFS (με Ουρά FIFO), DFS (με Στοίβα LIFO / Αναδρομή)'],
      },
    ],
  },
  examples: GRAPH_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Σύγχυση BFS (Ουρά) και DFS (Στοίβα)',
      description:
        'Η διάσχιση κατά πλάτος (BFS) επισκέπτεται πρώτα όλους τους κοντινούς γείτονες χρησιμοποιώντας Ουρά (FIFO), ενώ η κατά βάθος (DFS) χρησιμοποιεί Στοίβα (LIFO) ή αναδρομή.',
      badCode: `! BFS με Στοίβα (Λάθος δομή)`,
      goodCode: `! BFS -> Ουρά (FIFO) | DFS -> Στοίβα (LIFO)`,
    },
    {
      title: 'Παγίδα 2: Παράλειψη πίνακα επισκ[] σε κυκλικό γράφο',
      description:
        'Σε αντίθεση με τα δέντρα, οι γράφοι μπορεί να έχουν κύκλους! Αν δεν σημειώνουμε ποιες κορυφές επισκεφθήκαμε (επισκ[v] <- ΑΛΗΘΗΣ), οι BFS/DFS μπαίνουν σε άπειρο βρόχο.',
      badCode: `ΕΙΣΑΓΩΓΗ(Q, v) ! Χωρίς έλεγχο επισκ[v]`,
      goodCode: `ΑΝ ΟΧΙ επισκ[v] ΤΟΤΕ\n  επισκ[v] <- ΑΛΗΘΗΣ\n  ΕΙΣΑΓΩΓΗ(Q, v)\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 3: Σειρά δεικτών σε κατευθυνόμενο πίνακα γειτνίασης',
      description:
        'Σε κατευθυνόμενο γράφο η ακμή u -> v αποθηκεύεται στο A[u, v] = 1 (γραμμή u = προέλευση, στήλη v = προορισμός), όχι στο A[v, u]!',
      badCode: `! Βαθμός εξόδου κορυφής κ από στήλη κ (Λάθος)`,
      goodCode: `! Γραμμή κ -> Έξοδος A[κ, v] | Στήλη κ -> Είσοδος A[v, κ]`,
    },
    {
      title: 'Παγίδα 4: Πίνακας γειτνίασης σε αραιό γράφο με χιλιάδες κορυφές',
      description:
        'Για 10.000 κορυφές και λίγες ακμές, ο πίνακας γειτνίασης δεσμεύει 100.000.000 κελιά γεμάτα μηδενικά. Επιλέγουμε Λίστες Γειτνίασης.',
      badCode: `A[10000, 10000] ! Σπατάλη μνήμης O(|V|^2)`,
      goodCode: `! Λίστες Γειτνίασης -> O(|V| + |E|)`,
    },
  ],
};
