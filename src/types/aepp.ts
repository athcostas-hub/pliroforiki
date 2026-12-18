export type FlowchartKind =
  | 'sequence'
  | 'simple-if'
  | 'compound-if'
  | 'double-simple-if'
  | 'multi-if'
  | 'multi-if-3'
  | 'nested-if'
  | 'nested-if-then'
  | 'nested-if-both'
  | 'select-case'
  | 'switch-fanout'
  | 'while-loop'
  | 'repeat-loop'
  | 'guarded-repeat-loop'
  | 'for-loop'
  | 'for-if-loop'
  | 'for-multi-if-loop'
  | 'for-double-if-loop'
  | 'for-if-post-if-loop'
  | 'while-post-if-loop'
  | 'for-repeat-loop'
  | 'array-animation'
  | 'matrix-stage'
  | 'subprogram-stage'
  | 'ds-stage';

export type UnitId =
  | 'basics'
  | 'sequence'
  | 'simple-if'
  | 'compound-if'
  | 'multi-if'
  | 'nested-if'
  | 'select-case'
  | 'while-loop'
  | 'repeat-loop'
  | 'for-loop'
  | 'array-traversal'
  | 'array-input'
  | 'array-sum'
  | 'array-avg'
  | 'array-max'
  | 'array-min'
  | 'array-seq-search'
  | 'array-bin-search'
  | 'array-bubble-sort'
  | 'array-bubble-vs-quick'
  | 'array-seq-vs-bin'
  | 'array-stack'
  | 'array-queue'
  | 'matrix-traversal'
  | 'matrix-input'
  | 'matrix-sum'
  | 'matrix-avg'
  | 'matrix-max'
  | 'matrix-min'
  | 'matrix-row-swap'
  | 'matrix-bubble-sort'
  | 'sub-functions'
  | 'sub-procedures'
  | 'ds-lists'
  | 'ds-trees'
  | 'ds-graphs';

export type ViewTab = 'sim' | 'theory' | 'quiz';

export type StepStateKind = 'neutral' | 'true' | 'false';

export type BoxShape = 'rect' | 'parallelogram';

export type ArrayCellStatus =
  | 'default'
  | 'active'
  | 'compare'
  | 'swap'
  | 'found'
  | 'discarded'
  | 'sorted';

export interface ArrayVisItem {
  id: number;
  value: number | string;
  status?: ArrayCellStatus;
}

export interface ArrayPointer {
  label: string;
  index: number; // 1-based index
  tone?: 'sky' | 'emerald' | 'amber' | 'rose';
}

export interface ArrayVisState {
  arrayName: string;
  items: ArrayVisItem[];
  secondaryArrayName?: string;
  secondaryItems?: ArrayVisItem[];
  extraArrays?: Array<{
    name: string;
    items: ArrayVisItem[];
    pointer?: ArrayPointer;
  }>;
  circularInfo?: {
    capacity: number;
    front: number;
    rear: number;
    count: number;
    wrapped?: boolean;
    formula?: string;
  };
  pointers?: ArrayPointer[];
  comparePair?: [number, number]; // 1-based indices
  swapped?: boolean;
  target?: number | string;
  statusText?: string;
  mode?: 'traversal' | 'seq-search' | 'bin-search' | 'bubble-sort' | 'stack' | 'queue';
  stats?: Array<{ label: string; value: string | number }>;
}

export interface MatrixCellItem {
  id: number;
  value: number | string;
  status?: ArrayCellStatus;
}

export interface MatrixPointer {
  row?: number; // 1-based
  col?: number; // 1-based
  label: string;
  tone?: 'sky' | 'emerald' | 'amber' | 'rose';
}

export interface MatrixVisState {
  arrayName: string;
  rows: number;
  cols: number;
  grid: MatrixCellItem[][]; // rows x cols
  rowIds?: number[];
  rowLabels?: string[];
  colLabels?: string[];
  activeRow?: number; // 1-based
  activeCol?: number; // 1-based
  pointers?: MatrixPointer[];
  highlightPattern?: 'main-diag' | 'sec-diag' | 'upper-tri' | 'lower-tri' | 'border';
  swapRows?: [number, number]; // 1-based
  swapCols?: [number, number]; // 1-based
  compareCells?: Array<[number, number]>; // 1-based [row, col]
  swapped?: boolean;
  rowSummaries?: Array<string | number>;
  rowSummaryLabel?: string;
  colSummaries?: Array<string | number>;
  colSummaryLabel?: string;
  secondary1DName?: string;
  secondary1DItems?: ArrayVisItem[];
  statusText?: string;
  mode?: 'traversal' | 'input' | 'aggregate' | 'row-swap' | 'bubble-sort';
  sortAxis?: 'row' | 'col' | 'whole-row';
  stats?: Array<{ label: string; value: string | number }>;
}

export interface SubprogramBinding {
  actualName: string;
  actualValue: string | number;
  formalName: string;
  formalValue: string | number;
  mode: 'in' | 'inout' | 'out';
  changed?: boolean;
}

export interface SubprogramVarEntry {
  name: string;
  value: string | number;
  role?: 'param' | 'local' | 'return';
  highlight?: boolean;
}

export interface SubprogramStackFrame {
  name: string;
  kind: 'program' | 'function' | 'procedure';
  active?: boolean;
  note?: string;
  vars: SubprogramVarEntry[];
}

export interface SubprogramVisState {
  kind: 'function' | 'procedure';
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
}

export interface DSListNode {
  id: string | number;
  value: number | string;
  nextLabel?: string;
  prevLabel?: string;
  status?: 'default' | 'active' | 'highlight' | 'insert' | 'delete' | 'discarded';
}

export interface DSListPointer {
  label: string;
  nodeIndex: number; // 0-based index into listNodes (-1 for NULL)
  tone?: 'sky' | 'emerald' | 'amber' | 'rose';
}

export interface DSMemoryCompare {
  arrayTitle?: string;
  arrayCells: Array<{ addr: string; val: string | number; status?: 'default' | 'active' }>;
  listTitle?: string;
  listCells: Array<{
    addr: string;
    val: string | number;
    nextAddr: string;
    status?: 'default' | 'active' | 'highlight';
  }>;
}

export interface DSTreeNode {
  id: number;
  label: string | number;
  x: number;
  y: number;
  role?: string;
  status?: 'default' | 'active' | 'visited' | 'compare' | 'found' | 'discarded';
}

export interface DSTreeEdge {
  from: number;
  to: number;
  label?: string;
  active?: boolean;
}

export interface DSGraphNode {
  id: string;
  label?: string;
  subLabel?: string;
  x: number;
  y: number;
  status?: 'default' | 'active' | 'visited' | 'queue' | 'found';
}

export interface DSGraphEdge {
  from: string;
  to: string;
  weight?: number | string;
  label?: string;
  directed?: boolean;
  curveOffset?: number;
  status?: 'default' | 'active' | 'visited';
}

export interface DSArrayRepresentation {
  title: string;
  caption?: string;
  kind: 'parallel-arrays' | 'adj-matrix';
  pointers?: Array<{ label: string; value: number | string; tone?: 'sky' | 'emerald' | 'amber' | 'rose' }>;
  arrays?: Array<{
    name: string;
    values: Array<string | number>;
    cellStatuses?: Array<'default' | 'active' | 'highlight' | 'insert' | 'delete'>;
  }>;
  matrix?: {
    name: string;
    labels: string[];
    isDirected: boolean;
    isWeighted: boolean;
    grid: Array<Array<number | string>>;
    cellStatuses?: Array<Array<'default' | 'active' | 'visited'>>;
    activeNodes?: number[]; // 0-based indices
  };
}

export interface DataStructureVisState {
  mode: 'list' | 'tree' | 'graph';
  subtitle?: string;
  diagramCaption?: string;
  // List state
  listNodes?: DSListNode[];
  listPointers?: DSListPointer[];
  isDoubly?: boolean;
  hasTailPointer?: boolean;
  memoryCompare?: DSMemoryCompare;
  // Tree state
  treeNodes?: DSTreeNode[];
  treeEdges?: DSTreeEdge[];
  treeBanner?: string;
  traversalOrder?: Array<string | number>;
  traversalLabel?: string;
  // Graph state
  graphNodes?: DSGraphNode[];
  graphEdges?: DSGraphEdge[];
  auxLabel?: string;
  auxItems?: Array<string | number>;
  // Panhellenic array implementation view
  arrayRepresentation?: DSArrayRepresentation;
  stats?: Array<{ label: string; value: string | number }>;
  highlights?: Array<{ label: string; text: string }>;
  statusText?: string;
}

export interface ModuleNavItem {
  id: string;
  title: string;
  unitId?: UnitId;
  ready: boolean;
  children?: ModuleNavItem[];
}

export interface SimStep {
  lineIndex: number;
  stateKind: StepStateKind;
  activeNodeId: string;
  condLabel: string;
  path: Array<[number, number]>;
  vars: Record<string, string | number>;
  outputs: string[];
  explanation: string;
  arrayState?: ArrayVisState;
  matrixState?: MatrixVisState;
  subprogramState?: SubprogramVisState;
  dsState?: DataStructureVisState;
}

export interface FlowchartLabels {
  kind: FlowchartKind;
  input?: string;
  proc1?: string;
  proc1Shape?: BoxShape;
  proc2?: string;
  proc2Shape?: BoxShape;
  proc3?: string;
  proc3Shape?: BoxShape;
  cond1?: string;
  cond2?: string;
  cond3?: string;
  guardCond?: string;
  switchExpr?: string;
  trueBox?: string;
  trueShape?: BoxShape;
  falseBox?: string;
  falseShape?: BoxShape;
  b1Box?: string;
  b1Shape?: BoxShape;
  b2Box?: string;
  b2Shape?: BoxShape;
  b3Box?: string;
  b3Shape?: BoxShape;
  c1Label?: string;
  c1Box?: string;
  c1Shape?: BoxShape;
  c2Label?: string;
  c2Box?: string;
  c2Shape?: BoxShape;
  c3Label?: string;
  c3Box?: string;
  c3Shape?: BoxShape;
  c4Label?: string;
  c4Box?: string;
  c4Shape?: BoxShape;
  prepBox?: string;
  prepShape?: BoxShape;
  bodyBox?: string;
  bodyShape?: BoxShape;
  stepBox?: string;
  stepShape?: BoxShape;
  stepDashed?: boolean;
  postCond?: string;
  postTrueBox?: string;
  postTrueShape?: BoxShape;
  postFalseBox?: string;
  postFalseShape?: BoxShape;
  out: string;
}

export interface InputFieldSpec {
  name: string;
  min: number;
  max: number;
  step: number;
}

export interface InputPreset {
  label: string;
  values: Record<string, number>;
}

export type ConversionTarget =
  | 'ΓΙΑ'
  | 'ΟΣΟ'
  | 'ΜΕΧΡΙΣ_ΟΤΟΥ'
  | '2 Απλά ΑΝ'
  | 'Απλά ΑΝ'
  | 'Λογική Εκχώρηση'
  | 'ΕΠΙΛΕΞΕ'
  | 'Πολλαπλή ΑΝ'
  | 'Εμφωλευμένη ΑΝ';

export interface LoopConversion {
  targetLoop: ConversionTarget;
  title: string;
  lines: string[];
  note: string;
  labels?: FlowchartLabels;
  buildSteps?: (values: Record<string, number>) => SimStep[];
}

export interface CodeExample {
  id: string;
  title: string;
  summary: string;
  inputsSpec: InputFieldSpec[];
  presets: InputPreset[];
  lines: string[];
  getLines?: (values: Record<string, number>) => string[];
  loopConversions?: LoopConversion[];
  labels: FlowchartLabels;
  buildSteps: (values: Record<string, number>) => SimStep[];
}

export interface TheoryTrap {
  title: string;
  description: string;
  badCode: string;
  goodCode: string;
  badLabel?: string;
  goodLabel?: string;
}

export interface TheoryTable {
  title: string;
  headers: string[];
  rows: Array<{
    cells: string[];
    monoColumns?: number[];
  }>;
}

export interface UnitContent {
  id: UnitId;
  shortTitle: string;
  title: string;
  subtitle: string;
  syntaxTitle: string;
  syntaxCode: string;
  syntaxDescription: string;
  secondaryTheory: TheoryTable;
  extraTables?: TheoryTable[];
  examples: CodeExample[];
  traps: TheoryTrap[];
  embedHtmlPath?: string;
}

export interface QuizQuestion {
  id: string;
  unitId: UnitId;
  level?: 'basic' | 'advanced';
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}
