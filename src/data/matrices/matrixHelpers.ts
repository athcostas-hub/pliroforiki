import type {
  ArrayCellStatus,
  ArrayVisItem,
  MatrixCellItem,
  MatrixPointer,
  MatrixVisState,
} from '../../types/aepp';

export const MATRIX_DUMMY_PATH: [number, number][] = [[0, 0]];

export interface MatrixToken {
  id: number;
  value: number | string;
}

export function toMatrixTokens(raw: Array<Array<number | string>>, idStart = 1): MatrixToken[][] {
  let nextId = idStart;
  return raw.map((row) =>
    row.map((value) => ({
      id: nextId++,
      value,
    }))
  );
}

export function buildMatrixGrid(
  values: Array<Array<number | string>>,
  statusFn?: (r: number, c: number, val: number | string) => ArrayCellStatus,
  idStart = 1
): MatrixCellItem[][] {
  let nextId = idStart;
  return values.map((row, rIdx) =>
    row.map((val, cIdx) => ({
      id: nextId++,
      value: val,
      status: statusFn ? statusFn(rIdx + 1, cIdx + 1, val) : 'default',
    }))
  );
}

export function snapshotTokens(
  tokens: MatrixToken[][],
  statusFn?: (r: number, c: number, val: number | string) => ArrayCellStatus
): MatrixCellItem[][] {
  return tokens.map((row, rIdx) =>
    row.map((cell, cIdx) => ({
      id: cell.id,
      value: cell.value,
      status: statusFn ? statusFn(rIdx + 1, cIdx + 1, cell.value) : 'default',
    }))
  );
}

export function buildMatrixState(opts: {
  arrayName: string;
  values: Array<Array<number | string>>;
  activeRow?: number;
  activeCol?: number;
  statusFn?: (r: number, c: number, val: number | string) => ArrayCellStatus;
  pointers?: MatrixPointer[];
  highlightPattern?: MatrixVisState['highlightPattern'];
  rowSummaries?: Array<string | number>;
  rowSummaryLabel?: string;
  colSummaries?: Array<string | number>;
  colSummaryLabel?: string;
  secondary1DName?: string;
  secondary1DItems?: ArrayVisItem[];
  rowLabels?: string[];
  colLabels?: string[];
  statusText?: string;
  mode?: MatrixVisState['mode'];
  stats?: Array<{ label: string; value: string | number }>;
}): MatrixVisState {
  const {
    arrayName,
    values,
    activeRow,
    activeCol,
    statusFn,
    pointers,
    highlightPattern,
    rowSummaries,
    rowSummaryLabel,
    colSummaries,
    colSummaryLabel,
    secondary1DName,
    secondary1DItems,
    rowLabels,
    colLabels,
    statusText,
    mode = 'traversal',
    stats,
  } = opts;

  const rows = values.length;
  const cols = rows > 0 ? values[0].length : 0;

  const computedPointers: MatrixPointer[] =
    pointers ??
    [
      ...(activeRow !== undefined && activeRow >= 1 && activeRow <= rows
        ? [{ row: activeRow, label: `i=${activeRow}`, tone: 'sky' as const }]
        : []),
      ...(activeCol !== undefined && activeCol >= 1 && activeCol <= cols
        ? [{ col: activeCol, label: 'j', tone: 'sky' as const }]
        : []),
    ];

  return {
    arrayName,
    rows,
    cols,
    grid: buildMatrixGrid(
      values,
      statusFn ?? ((r, c) => (r === activeRow && c === activeCol ? 'active' : 'default'))
    ),
    activeRow,
    activeCol,
    pointers: computedPointers,
    highlightPattern,
    rowSummaries,
    rowSummaryLabel,
    colSummaries,
    colSummaryLabel,
    secondary1DName,
    secondary1DItems,
    rowLabels,
    colLabels,
    statusText,
    mode,
    stats,
  };
}

export function makeMatrixStep(
  lineIndex: number,
  stateKind: 'neutral' | 'true' | 'false',
  vars: Record<string, string | number>,
  outputs: string[],
  explanation: string,
  matrixState: MatrixVisState,
  activeNodeId = 'node-body'
) {
  return {
    lineIndex,
    stateKind,
    activeNodeId,
    condLabel: '',
    path: MATRIX_DUMMY_PATH,
    vars,
    outputs,
    explanation,
    matrixState,
  };
}
