import type { ArrayCellStatus, CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { makeMatrixStep, snapshotTokens, toMatrixTokens, type MatrixToken } from './matrixHelpers';

type SortVariant =
  | 'each-row-asc'
  | 'each-row-desc'
  | 'each-col-asc'
  | 'each-col-desc'
  | 'single-row-asc'
  | 'single-col-asc'
  | 'whole-rows-col1'
  | 'whole-rows-sum';

function makeMatrixBubbleEx(cfg: {
  id: string;
  title: string;
  summary: string;
  inputsSpec: CodeExample['inputsSpec'];
  presets: CodeExample['presets'];
  lines: string[];
  variant: SortVariant;
  initMatrix: (vals: Record<string, number>) => {
    grid: number[][];
    names?: string[];
  };
}): CodeExample {
  return {
    id: cfg.id,
    title: cfg.title,
    summary: cfg.summary,
    inputsSpec: cfg.inputsSpec,
    presets: cfg.presets,
    lines: cfg.lines,
    labels: { kind: 'matrix-stage', input: 'Δεδομένα 2D', out: 'Ταξινομημένος' },
    buildSteps(values) {
      const { grid, names } = cfg.initMatrix(values);
      const rows = grid.length;
      const cols = grid[0].length;
      const tokens: MatrixToken[][] = toMatrixTokens(grid);
      const rowIds = grid.map((_, idx) => idx + 1);
      const curNames = names ? [...names] : undefined;

      const sortAxis: 'row' | 'col' | 'whole-row' =
        cfg.variant === 'each-col-asc' ||
        cfg.variant === 'each-col-desc' ||
        cfg.variant === 'single-col-asc'
          ? 'col'
          : cfg.variant === 'whole-rows-col1' || cfg.variant === 'whole-rows-sum'
            ? 'whole-row'
            : 'row';

      let comps = 0;
      let swaps = 0;

      const rowSumsNow = () =>
        tokens.map((r) => r.reduce((acc, c) => acc + Number(c.value), 0));
      const trackedSums = rowSumsNow();

      const startLineIdx = Math.max(0, cfg.lines.findIndex((l) => l.trim() === 'ΑΡΧΗ'));
      const steps: SimStep[] = [
        makeMatrixStep(
          startLineIdx,
          'neutral',
          { Συγκρ: 0, Αντιμετ: 0 },
          [],
          'ΑΡΧΗ: Αρχικός δισδιάστατος πίνακας πριν ξεκινήσει η ταξινόμηση φυσαλίδας.',
          {
            arrayName: 'Α',
            rows,
            cols,
            grid: snapshotTokens(tokens),
            rowIds: [...rowIds],
            rowLabels: curNames ? [...curNames] : undefined,
            rowSummaries: cfg.variant === 'whole-rows-sum' ? [...trackedSums] : undefined,
            rowSummaryLabel: cfg.variant === 'whole-rows-sum' ? 'Σ[i]' : undefined,
            mode: 'bubble-sort',
            sortAxis,
            statusText: 'Αρχικός πίνακας — Έτοιμος για Bubble Sort (2D Κολώνες & Πίνακας)',
            stats: [
              { label: 'Συγκρίσεις', value: 0 },
              { label: 'Αντιμεταθέσεις', value: 0 },
            ],
          },
          'node-start'
        ),
      ];

      if (
        cfg.variant === 'each-row-asc' ||
        cfg.variant === 'each-row-desc' ||
        cfg.variant === 'single-row-asc'
      ) {
        const isDesc = cfg.variant === 'each-row-desc';
        const isSingle = cfg.variant === 'single-row-asc';
        const rowStart = isSingle
          ? Math.max(1, Math.min(rows, Math.trunc(values.γραμμή ?? 2)))
          : 1;
        const rowEnd = isSingle ? rowStart : rows;

        if (isSingle) {
          steps.push(
            makeMatrixStep(
              4,
              'neutral',
              { γ: rowStart, Συγκρ: comps, Αντιμετ: swaps },
              [],
              `ΔΙΑΒΑΣΕ γ (= ${rowStart}): Θα ταξινομηθεί αποκλειστικά η γραμμή ${rowStart}.`,
              {
                arrayName: 'Α',
                rows,
                cols,
                grid: snapshotTokens(tokens, (rr): ArrayCellStatus => (rr === rowStart ? 'compare' : 'discarded')),
                rowIds: [...rowIds],
                activeRow: rowStart,
                mode: 'bubble-sort',
                sortAxis: 'row',
                statusText: `Επιλεγμένη γραμμή γ = ${rowStart}`,
                stats: [
                  { label: 'Γραμμή', value: rowStart },
                  { label: 'Συγκρίσεις', value: comps },
                  { label: 'Αντιμεταθέσεις', value: swaps },
                ],
              },
              'node-input'
            )
          );
        }

        for (let r = rowStart; r <= rowEnd; r++) {
          if (!isSingle) {
            steps.push(
              makeMatrixStep(
                4,
                'neutral',
                { i: r, Συγκρ: comps, Αντιμετ: swaps },
                [],
                `ΓΙΑ i ← ${r}: Επιλογή γραμμής ${r} για ταξινόμηση φυσαλίδας.`,
                {
                  arrayName: 'Α',
                  rows,
                  cols,
                  grid: snapshotTokens(tokens, (rr): ArrayCellStatus =>
                    rr < r ? 'sorted' : rr === r ? 'default' : 'discarded'
                  ),
                  rowIds: [...rowIds],
                  activeRow: r,
                  mode: 'bubble-sort',
                  sortAxis: 'row',
                  statusText: `Ταξινόμηση γραμμής i = ${r}`,
                  stats: [
                    { label: 'Γραμμή', value: r },
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                }
              )
            );
          }

          for (let k = 2; k <= cols; k++) {
            steps.push(
              makeMatrixStep(
                5,
                'neutral',
                { [isSingle ? 'γ' : 'i']: r, k, Συγκρ: comps, Αντιμετ: swaps },
                [],
                `ΓΙΑ k ← ${k}: Πέρασμα k=${k} στη γραμμή ${r}.`,
                {
                  arrayName: 'Α',
                  rows,
                  cols,
                  grid: snapshotTokens(tokens, (rr, cc): ArrayCellStatus => {
                    if (rr < r && !isSingle) return 'sorted';
                    if (rr === r && cc < k - 1) return 'sorted';
                    if (rr !== r) return 'discarded';
                    return 'default';
                  }),
                  rowIds: [...rowIds],
                  activeRow: r,
                  mode: 'bubble-sort',
                  sortAxis: 'row',
                  statusText: `Γραμμή ${r}, πέρασμα k = ${k}`,
                  stats: [
                    { label: 'Γραμμή', value: r },
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                }
              )
            );

            for (let j = cols; j >= k; j--) {
              comps++;
              const a = Number(tokens[r - 1][j - 2].value);
              const b = Number(tokens[r - 1][j - 1].value);
              const needSwap = isDesc ? a < b : a > b;

              const makeRowState = (cellStatus: 'compare' | 'swap' | 'after', swappedNow = false) => ({
                arrayName: 'Α',
                rows,
                cols,
                grid: snapshotTokens(tokens, (rr, cc): ArrayCellStatus => {
                  if (rr < r && !isSingle) return 'sorted';
                  if (rr === r && (cc === j - 1 || cc === j)) return cellStatus === 'after' ? 'default' : cellStatus;
                  if (rr === r && cc < k - 1) return 'sorted';
                  if (rr !== r) return 'discarded';
                  return 'default';
                }),
                rowIds: [...rowIds],
                activeRow: r,
                activeCol: swappedNow ? j - 1 : j,
                compareCells: cellStatus === 'after' ? undefined : ([[r, j - 1], [r, j]] as Array<[number, number]>),
                swapped: swappedNow,
                mode: 'bubble-sort' as const,
                sortAxis: 'row' as const,
                statusText: swappedNow
                  ? `Αντιμετάθεση [${r},${j - 1}] ⇄ [${r},${j}]`
                  : `Γραμμή ${r}: σύγκριση [${r},${j - 1}]=${a} και [${r},${j}]=${b}`,
                stats: [
                  { label: 'Γραμμή', value: r },
                  { label: 'Συγκρίσεις', value: comps },
                  { label: 'Αντιμεταθέσεις', value: swaps },
                ],
              });

              steps.push(
                makeMatrixStep(
                  6,
                  'neutral',
                  { [isSingle ? 'γ' : 'i']: r, k, j, Αντιμετ: swaps },
                  [],
                  `ΓΙΑ j ← ${j}: Σύγκριση γειτονικών Α[${r},${j - 1}] και Α[${r},${j}].`,
                  makeRowState('compare', false)
                ),
                makeMatrixStep(
                  7,
                  needSwap ? 'true' : 'false',
                  { [isSingle ? 'γ' : 'i']: r, k, j, [`Α[${r},${j - 1}]`]: a, [`Α[${r},${j}]`]: b, Αντιμετ: swaps },
                  [],
                  needSwap
                    ? `Γραμμή ${r}: Α[${r},${j - 1}]=${a} ${isDesc ? '<' : '>'} Α[${r},${j}]=${b} → ΑΛΗΘΗΣ (αντιμετάθεση).`
                    : `Γραμμή ${r}: Α[${r},${j - 1}]=${a} ${isDesc ? '>=' : '<='} Α[${r},${j}]=${b} → Καμία αλλαγή.`,
                  makeRowState('compare', false),
                  'node-cond'
                )
              );

              if (needSwap) {
                steps.push(
                  makeMatrixStep(
                    8,
                    'true',
                    { [isSingle ? 'γ' : 'i']: r, k, j, temp: a, Αντιμετ: swaps },
                    [],
                    `temp ← Α[${r}, ${j - 1}] (= ${a}).`,
                    makeRowState('compare', false)
                  ),
                  makeMatrixStep(
                    9,
                    'true',
                    { [isSingle ? 'γ' : 'i']: r, k, j, temp: a, Αντιμετ: swaps },
                    [],
                    `Α[${r}, ${j - 1}] ← Α[${r}, ${j}] (= ${b}).`,
                    makeRowState('compare', false)
                  )
                );

                swaps++;
                const sw = tokens[r - 1][j - 2];
                tokens[r - 1][j - 2] = tokens[r - 1][j - 1];
                tokens[r - 1][j - 1] = sw;

                steps.push(
                  makeMatrixStep(
                    10,
                    'true',
                    { [isSingle ? 'γ' : 'i']: r, k, j, temp: a, Αντιμετ: swaps },
                    [],
                    `Α[${r}, ${j}] ← temp (= ${a}): Αντιμετάθεση Α[${r},${j - 1}] ⇄ Α[${r},${j}].`,
                    makeRowState('swap', true)
                  )
                );
              }

              steps.push(
                makeMatrixStep(
                  11,
                  'neutral',
                  { [isSingle ? 'γ' : 'i']: r, k, j, Αντιμετ: swaps },
                  [],
                  'ΤΕΛΟΣ_ΑΝ.',
                  makeRowState('after', false)
                ),
                makeMatrixStep(
                  12,
                  'neutral',
                  { [isSingle ? 'γ' : 'i']: r, k, j, Αντιμετ: swaps },
                  [],
                  j > k ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${j}): Μείωση j σε ${j - 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${j}): Τέλος περάσματος k=${k}.`,
                  makeRowState('after', false)
                )
              );
            }

            steps.push(
              makeMatrixStep(
                13,
                'neutral',
                { [isSingle ? 'γ' : 'i']: r, k, Συγκρ: comps, Αντιμετ: swaps },
                [],
                k < cols
                  ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (k=${k}): Η θέση [${r}, ${k - 1}] κλειδώθηκε. Επόμενο πέρασμα k=${k + 1}.`
                  : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (k=${k}): Η γραμμή ${r} ταξινομήθηκε!`,
                {
                  arrayName: 'Α',
                  rows,
                  cols,
                  grid: snapshotTokens(tokens, (rr, cc): ArrayCellStatus => {
                    if (rr < r && !isSingle) return 'sorted';
                    if (rr === r && (k === cols || cc <= k - 1)) return 'sorted';
                    if (rr !== r) return 'discarded';
                    return 'default';
                  }),
                  rowIds: [...rowIds],
                  activeRow: r,
                  mode: 'bubble-sort',
                  sortAxis: 'row',
                  statusText: k === cols ? `Ολοκληρώθηκε η γραμμή ${r}` : `Κλειδώθηκε το στοιχείο [${r}, ${k - 1}]`,
                  stats: [
                    { label: 'Γραμμή', value: r },
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                }
              )
            );
          }

          if (!isSingle) {
            steps.push(
              makeMatrixStep(
                14,
                'neutral',
                { i: r, Συγκρ: comps, Αντιμετ: swaps },
                [],
                r < rowEnd ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${r}): Επόμενη γραμμή i=${r + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${r}): Ολοκλήρωση όλων των γραμμών.`,
                {
                  arrayName: 'Α',
                  rows,
                  cols,
                  grid: snapshotTokens(tokens, (rr): ArrayCellStatus => (rr <= r ? 'sorted' : 'discarded')),
                  rowIds: [...rowIds],
                  activeRow: r,
                  mode: 'bubble-sort',
                  sortAxis: 'row',
                  statusText: `Ολοκληρώθηκε η γραμμή ${r}`,
                  stats: [
                    { label: 'Γραμμή', value: r },
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                }
              )
            );
          }
        }
      } else if (
        cfg.variant === 'each-col-asc' ||
        cfg.variant === 'each-col-desc' ||
        cfg.variant === 'single-col-asc'
      ) {
        const isDesc = cfg.variant === 'each-col-desc';
        const isSingle = cfg.variant === 'single-col-asc';
        const colStart = isSingle
          ? Math.max(1, Math.min(cols, Math.trunc(values.στήλη ?? 2)))
          : 1;
        const colEnd = isSingle ? colStart : cols;

        if (isSingle) {
          steps.push(
            makeMatrixStep(
              4,
              'neutral',
              { στ: colStart, Συγκρ: comps, Αντιμετ: swaps },
              [],
              `ΔΙΑΒΑΣΕ στ (= ${colStart}): Θα ταξινομηθεί αποκλειστικά η στήλη ${colStart}.`,
              {
                arrayName: 'Α',
                rows,
                cols,
                grid: snapshotTokens(tokens, (_rr, cc): ArrayCellStatus => (cc === colStart ? 'compare' : 'discarded')),
                rowIds: [...rowIds],
                activeCol: colStart,
                mode: 'bubble-sort',
                sortAxis: 'col',
                statusText: `Επιλεγμένη στήλη στ = ${colStart}`,
                stats: [
                  { label: 'Στήλη', value: colStart },
                  { label: 'Συγκρίσεις', value: comps },
                  { label: 'Αντιμεταθέσεις', value: swaps },
                ],
              },
              'node-input'
            )
          );
        }

        for (let c = colStart; c <= colEnd; c++) {
          if (!isSingle) {
            steps.push(
              makeMatrixStep(
                4,
                'neutral',
                { j: c, Συγκρ: comps, Αντιμετ: swaps },
                [],
                `ΓΙΑ j ← ${c}: Επιλογή στήλης ${c} για κάθετη ταξινόμηση φυσαλίδας.`,
                {
                  arrayName: 'Α',
                  rows,
                  cols,
                  grid: snapshotTokens(tokens, (_rr, cc): ArrayCellStatus =>
                    cc < c ? 'sorted' : cc === c ? 'default' : 'discarded'
                  ),
                  rowIds: [...rowIds],
                  activeCol: c,
                  mode: 'bubble-sort',
                  sortAxis: 'col',
                  statusText: `Ταξινόμηση στήλης j = ${c}`,
                  stats: [
                    { label: 'Στήλη', value: c },
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                }
              )
            );
          }

          for (let k = 2; k <= rows; k++) {
            steps.push(
              makeMatrixStep(
                5,
                'neutral',
                { [isSingle ? 'στ' : 'j']: c, k, Συγκρ: comps, Αντιμετ: swaps },
                [],
                `ΓΙΑ k ← ${k}: Πέρασμα k=${k} στη στήλη ${c}.`,
                {
                  arrayName: 'Α',
                  rows,
                  cols,
                  grid: snapshotTokens(tokens, (rr, cc): ArrayCellStatus => {
                    if (cc < c && !isSingle) return 'sorted';
                    if (cc === c && rr < k - 1) return 'sorted';
                    if (cc !== c) return 'discarded';
                    return 'default';
                  }),
                  rowIds: [...rowIds],
                  activeCol: c,
                  mode: 'bubble-sort',
                  sortAxis: 'col',
                  statusText: `Στήλη ${c}, πέρασμα k = ${k}`,
                  stats: [
                    { label: 'Στήλη', value: c },
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                }
              )
            );

            for (let i = rows; i >= k; i--) {
              comps++;
              const a = Number(tokens[i - 2][c - 1].value);
              const b = Number(tokens[i - 1][c - 1].value);
              const needSwap = isDesc ? a < b : a > b;

              const makeColState = (cellStatus: 'compare' | 'swap' | 'after', swappedNow = false) => ({
                arrayName: 'Α',
                rows,
                cols,
                grid: snapshotTokens(tokens, (rr, cc): ArrayCellStatus => {
                  if (cc < c && !isSingle) return 'sorted';
                  if (cc === c && (rr === i - 1 || rr === i)) return cellStatus === 'after' ? 'default' : cellStatus;
                  if (cc === c && rr < k - 1) return 'sorted';
                  if (cc !== c) return 'discarded';
                  return 'default';
                }),
                rowIds: [...rowIds],
                activeRow: swappedNow ? i - 1 : i,
                activeCol: c,
                compareCells: cellStatus === 'after' ? undefined : ([[i - 1, c], [i, c]] as Array<[number, number]>),
                swapped: swappedNow,
                mode: 'bubble-sort' as const,
                sortAxis: 'col' as const,
                statusText: swappedNow
                  ? `Αντιμετάθεση [${i - 1},${c}] ⇄ [${i},${c}]`
                  : `Στήλη ${c}: σύγκριση [${i - 1},${c}]=${a} και [${i},${c}]=${b}`,
                stats: [
                  { label: 'Στήλη', value: c },
                  { label: 'Συγκρίσεις', value: comps },
                  { label: 'Αντιμεταθέσεις', value: swaps },
                ],
              });

              steps.push(
                makeMatrixStep(
                  6,
                  'neutral',
                  { [isSingle ? 'στ' : 'j']: c, k, i, Αντιμετ: swaps },
                  [],
                  `ΓΙΑ i ← ${i}: Σύγκριση κάθετων κελιών Α[${i - 1},${c}] και Α[${i},${c}].`,
                  makeColState('compare', false)
                ),
                makeMatrixStep(
                  7,
                  needSwap ? 'true' : 'false',
                  { [isSingle ? 'στ' : 'j']: c, k, i, [`Α[${i - 1},${c}]`]: a, [`Α[${i},${c}]`]: b, Αντιμετ: swaps },
                  [],
                  needSwap
                    ? `Στήλη ${c}: Α[${i - 1},${c}]=${a} ${isDesc ? '<' : '>'} Α[${i},${c}]=${b} → Αντιμετάθεση!`
                    : `Στήλη ${c}: Α[${i - 1},${c}]=${a} ${isDesc ? '>=' : '<='} Α[${i},${c}]=${b} → Σωστή σειρά.`,
                  makeColState('compare', false),
                  'node-cond'
                )
              );

              if (needSwap) {
                steps.push(
                  makeMatrixStep(
                    8,
                    'true',
                    { [isSingle ? 'στ' : 'j']: c, k, i, temp: a, Αντιμετ: swaps },
                    [],
                    `temp ← Α[${i - 1}, ${c}] (= ${a}).`,
                    makeColState('compare', false)
                  ),
                  makeMatrixStep(
                    9,
                    'true',
                    { [isSingle ? 'στ' : 'j']: c, k, i, temp: a, Αντιμετ: swaps },
                    [],
                    `Α[${i - 1}, ${c}] ← Α[${i}, ${c}] (= ${b}).`,
                    makeColState('compare', false)
                  )
                );

                swaps++;
                const sw = tokens[i - 2][c - 1];
                tokens[i - 2][c - 1] = tokens[i - 1][c - 1];
                tokens[i - 1][c - 1] = sw;

                steps.push(
                  makeMatrixStep(
                    10,
                    'true',
                    { [isSingle ? 'στ' : 'j']: c, k, i, temp: a, Αντιμετ: swaps },
                    [],
                    `Α[${i}, ${c}] ← temp (= ${a}): Αντιμετάθεση Α[${i - 1},${c}] ⇄ Α[${i},${c}].`,
                    makeColState('swap', true)
                  )
                );
              }

              steps.push(
                makeMatrixStep(
                  11,
                  'neutral',
                  { [isSingle ? 'στ' : 'j']: c, k, i, Αντιμετ: swaps },
                  [],
                  'ΤΕΛΟΣ_ΑΝ.',
                  makeColState('after', false)
                ),
                makeMatrixStep(
                  12,
                  'neutral',
                  { [isSingle ? 'στ' : 'j']: c, k, i, Αντιμετ: swaps },
                  [],
                  i > k ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${i}): Μείωση i σε ${i - 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${i}): Τέλος περάσματος k=${k}.`,
                  makeColState('after', false)
                )
              );
            }

            steps.push(
              makeMatrixStep(
                13,
                'neutral',
                { [isSingle ? 'στ' : 'j']: c, k, Συγκρ: comps, Αντιμετ: swaps },
                [],
                k < rows
                  ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (k=${k}): Η θέση [${k - 1}, ${c}] κλειδώθηκε. Επόμενο πέρασμα k=${k + 1}.`
                  : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (k=${k}): Η στήλη ${c} ταξινομήθηκε!`,
                {
                  arrayName: 'Α',
                  rows,
                  cols,
                  grid: snapshotTokens(tokens, (rr, cc): ArrayCellStatus => {
                    if (cc < c && !isSingle) return 'sorted';
                    if (cc === c && (k === rows || rr <= k - 1)) return 'sorted';
                    if (cc !== c) return 'discarded';
                    return 'default';
                  }),
                  rowIds: [...rowIds],
                  activeCol: c,
                  mode: 'bubble-sort',
                  sortAxis: 'col',
                  statusText: k === rows ? `Ολοκληρώθηκε η στήλη ${c}` : `Κλειδώθηκε το στοιχείο [${k - 1}, ${c}]`,
                  stats: [
                    { label: 'Στήλη', value: c },
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                }
              )
            );
          }

          if (!isSingle) {
            steps.push(
              makeMatrixStep(
                14,
                'neutral',
                { j: c, Συγκρ: comps, Αντιμετ: swaps },
                [],
                c < colEnd ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Επόμενη στήλη j=${c + 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Ολοκλήρωση όλων των στηλών.`,
                {
                  arrayName: 'Α',
                  rows,
                  cols,
                  grid: snapshotTokens(tokens, (_rr, cc): ArrayCellStatus => (cc <= c ? 'sorted' : 'discarded')),
                  rowIds: [...rowIds],
                  activeCol: c,
                  mode: 'bubble-sort',
                  sortAxis: 'col',
                  statusText: `Ολοκληρώθηκε η στήλη ${c}`,
                  stats: [
                    { label: 'Στήλη', value: c },
                    { label: 'Συγκρίσεις', value: comps },
                    { label: 'Αντιμεταθέσεις', value: swaps },
                  ],
                }
              )
            );
          }
        }
      } else {
        // Whole-row sorting: either by 1st column ('whole-rows-col1') or by row sum ('whole-rows-sum')
        const isSumMode = cfg.variant === 'whole-rows-sum';
        for (let k = 2; k <= rows; k++) {
          steps.push(
            makeMatrixStep(
              5,
              'neutral',
              { k, Συγκρ: comps, Αντιμετ: swaps },
              [],
              `ΓΙΑ k ← ${k}: Πέρασμα k=${k} ταξινόμησης ολόκληρων γραμμών.`,
              {
                arrayName: 'Α',
                rows,
                cols,
                grid: snapshotTokens(tokens, (rr): ArrayCellStatus => (rr < k - 1 ? 'sorted' : 'default')),
                rowIds: [...rowIds],
                rowLabels: curNames ? [...curNames] : undefined,
                rowSummaries: isSumMode ? [...trackedSums] : undefined,
                rowSummaryLabel: isSumMode ? 'Σ[i]' : undefined,
                mode: 'bubble-sort',
                sortAxis: 'whole-row',
                statusText: `Πέρασμα k = ${k}`,
                stats: [
                  { label: 'Συγκρίσεις', value: comps },
                  { label: 'Αντιμεταθέσεις', value: swaps },
                ],
              }
            )
          );

          for (let i = rows; i >= k; i--) {
            comps++;
            const keyPrev = isSumMode ? trackedSums[i - 2] : Number(tokens[i - 2][0].value);
            const keyCurr = isSumMode ? trackedSums[i - 1] : Number(tokens[i - 1][0].value);
            const needSwap = keyPrev > keyCurr;

            const makeWholeRowState = (
              highlightMode: 'compare' | 'swap' | 'after',
              activeColIdx?: number,
              swappedNow = false,
              status?: string
            ) => ({
              arrayName: 'Α',
              rows,
              cols,
              grid: snapshotTokens(tokens, (rr, cc): ArrayCellStatus => {
                if (rr < k - 1) return 'sorted';
                if (rr === i - 1 || rr === i) {
                  if (highlightMode === 'after') return 'default';
                  if (activeColIdx !== undefined) {
                    if (cc === activeColIdx) return highlightMode;
                    return 'compare';
                  }
                  return highlightMode;
                }
                return 'default';
              }),
              rowIds: [...rowIds],
              rowLabels: curNames ? [...curNames] : undefined,
              rowSummaries: isSumMode ? [...trackedSums] : undefined,
              rowSummaryLabel: isSumMode ? 'Σ[i]' : undefined,
              activeCol: activeColIdx,
              swapRows: swappedNow ? ([i - 1, i] as [number, number]) : undefined,
              swapped: swappedNow,
              mode: 'bubble-sort' as const,
              sortAxis: 'whole-row' as const,
              statusText: status ?? `Σύγκριση γραμμών ${i - 1} (${keyPrev}) vs ${i} (${keyCurr})`,
              stats: [
                { label: 'Συγκρίσεις', value: comps },
                { label: 'Αντιμεταθέσεις', value: swaps },
              ],
            });

            steps.push(
              makeMatrixStep(
                6,
                'neutral',
                { k, i, Αντιμετ: swaps },
                [],
                `ΓΙΑ i ← ${i}: Σύγκριση γειτονικών γραμμών ${i - 1} και ${i}.`,
                makeWholeRowState('compare')
              ),
              makeMatrixStep(
                7,
                needSwap ? 'true' : 'false',
                {
                  k,
                  i,
                  [isSumMode ? `Σ[${i - 1}]` : `Α[${i - 1},1]`]: keyPrev,
                  [isSumMode ? `Σ[${i}]` : `Α[${i},1]`]: keyCurr,
                  Αντιμετ: swaps,
                },
                [],
                needSwap
                  ? `Κριτήριο γραμμής ${i - 1} (${keyPrev}) > γραμμής ${i} (${keyCurr}) → Ανταλλαγή ολόκληρων γραμμών!`
                  : `Κριτήριο γραμμής ${i - 1} (${keyPrev}) <= γραμμής ${i} (${keyCurr}) → Σωστή σειρά γραμμών.`,
                makeWholeRowState('compare'),
                'node-cond'
              )
            );

            if (needSwap) {
              swaps++;
              if (isSumMode) {
                // Lines 8..10: swap Σ[i - 1] ↔ Σ[i]
                steps.push(
                  makeMatrixStep(
                    8,
                    'true',
                    { k, i, temp: keyPrev, Αντιμετ: swaps },
                    [],
                    `temp ← Σ[${i - 1}] (= ${keyPrev}).`,
                    makeWholeRowState('compare', undefined, false, `temp ← Σ[${i - 1}] (${keyPrev})`)
                  ),
                  makeMatrixStep(
                    9,
                    'true',
                    { k, i, temp: keyPrev, Αντιμετ: swaps },
                    [],
                    `Σ[${i - 1}] ← Σ[${i}] (= ${keyCurr}).`,
                    makeWholeRowState('compare', undefined, false, `Σ[${i - 1}] ← ${keyCurr}`)
                  )
                );
                [trackedSums[i - 2], trackedSums[i - 1]] = [trackedSums[i - 1], trackedSums[i - 2]];
                steps.push(
                  makeMatrixStep(
                    10,
                    'true',
                    { k, i, temp: keyPrev, Αντιμετ: swaps },
                    [],
                    `Σ[${i}] ← temp (= ${keyPrev}): Ανταλλάχθηκαν τα Σ[${i - 1}] ⇄ Σ[${i}].`,
                    makeWholeRowState('swap', undefined, true, `Σ[${i - 1}] ⇄ Σ[${i}]`)
                  )
                );

                // Lines 11..15: ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ cols swap Α[i-1, j] ↔ Α[i, j]
                for (let c = 1; c <= cols; c++) {
                  const v1 = tokens[i - 2][c - 1].value;
                  const v2 = tokens[i - 1][c - 1].value;
                  steps.push(
                    makeMatrixStep(
                      11,
                      'neutral',
                      { k, i, j: c, Αντιμετ: swaps },
                      [],
                      `ΓΙΑ j ← ${c}: Ανταλλαγή στήλης ${c} των γραμμών ${i - 1} και ${i}.`,
                      makeWholeRowState('compare', c, false, `ΓΙΑ j = ${c}: Α[${i - 1},${c}] ⇄ Α[${i},${c}]`)
                    ),
                    makeMatrixStep(
                      12,
                      'neutral',
                      { k, i, j: c, temp: v1, Αντιμετ: swaps },
                      [],
                      `temp ← Α[${i - 1}, ${c}] (= ${v1}).`,
                      makeWholeRowState('compare', c, false, `temp ← ${v1}`)
                    ),
                    makeMatrixStep(
                      13,
                      'neutral',
                      { k, i, j: c, temp: v1, Αντιμετ: swaps },
                      [],
                      `Α[${i - 1}, ${c}] ← Α[${i}, ${c}] (= ${v2}).`,
                      makeWholeRowState('compare', c, false, `Α[${i - 1}, ${c}] ← ${v2}`)
                    )
                  );
                  const sw = tokens[i - 2][c - 1];
                  tokens[i - 2][c - 1] = tokens[i - 1][c - 1];
                  tokens[i - 1][c - 1] = sw;
                  if (c === cols) {
                    [rowIds[i - 2], rowIds[i - 1]] = [rowIds[i - 1], rowIds[i - 2]];
                  }
                  steps.push(
                    makeMatrixStep(
                      14,
                      'true',
                      { k, i, j: c, temp: v1, Αντιμετ: swaps },
                      [],
                      `Α[${i}, ${c}] ← temp (= ${v1}): Α[${i - 1},${c}] ⇄ Α[${i},${c}].`,
                      makeWholeRowState('swap', c, true, `Αντιμετάθεση Α[${i - 1},${c}] ⇄ Α[${i},${c}]`)
                    ),
                    makeMatrixStep(
                      15,
                      'neutral',
                      { k, i, j: c, Αντιμετ: swaps },
                      [],
                      c < cols ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Επόμενη στήλη.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${cols}): Αντιμετατέθηκαν ολόκληρες οι γραμμές ${i - 1} ⇄ ${i}.`,
                      makeWholeRowState('compare', c, false, c < cols ? `Ολοκληρώθηκε η στήλη ${c}` : `Αντιμετάθεση Γραμμής ${i - 1} ⇄ Γραμμής ${i}`)
                    )
                  );
                }
              } else {
                // whole-rows-col1: Lines 8..12 ΓΙΑ j swap Α, then 13..15 swap ΟΝ
                for (let c = 1; c <= cols; c++) {
                  const v1 = tokens[i - 2][c - 1].value;
                  const v2 = tokens[i - 1][c - 1].value;
                  steps.push(
                    makeMatrixStep(
                      8,
                      'neutral',
                      { k, i, j: c, Αντιμετ: swaps },
                      [],
                      `ΓΙΑ j ← ${c}: Ανταλλαγή στήλης ${c} των γραμμών ${i - 1} και ${i}.`,
                      makeWholeRowState('compare', c, false, `ΓΙΑ j = ${c}: Α[${i - 1},${c}] ⇄ Α[${i},${c}]`)
                    ),
                    makeMatrixStep(
                      9,
                      'neutral',
                      { k, i, j: c, temp: v1, Αντιμετ: swaps },
                      [],
                      `temp ← Α[${i - 1}, ${c}] (= ${v1}).`,
                      makeWholeRowState('compare', c, false, `temp ← ${v1}`)
                    ),
                    makeMatrixStep(
                      10,
                      'neutral',
                      { k, i, j: c, temp: v1, Αντιμετ: swaps },
                      [],
                      `Α[${i - 1}, ${c}] ← Α[${i}, ${c}] (= ${v2}).`,
                      makeWholeRowState('compare', c, false, `Α[${i - 1}, ${c}] ← ${v2}`)
                    )
                  );
                  const sw = tokens[i - 2][c - 1];
                  tokens[i - 2][c - 1] = tokens[i - 1][c - 1];
                  tokens[i - 1][c - 1] = sw;
                  steps.push(
                    makeMatrixStep(
                      11,
                      'true',
                      { k, i, j: c, temp: v1, Αντιμετ: swaps },
                      [],
                      `Α[${i}, ${c}] ← temp (= ${v1}): Α[${i - 1},${c}] ⇄ Α[${i},${c}].`,
                      makeWholeRowState('swap', c, true, `Αντιμετάθεση Α[${i - 1},${c}] ⇄ Α[${i},${c}]`)
                    ),
                    makeMatrixStep(
                      12,
                      'neutral',
                      { k, i, j: c, Αντιμετ: swaps },
                      [],
                      c < cols ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Επόμενη στήλη.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${cols}): Ανταλλάχθηκαν όλες οι στήλες του Α.`,
                      makeWholeRowState('compare', c, false, c < cols ? `Ολοκληρώθηκε η στήλη ${c}` : 'Τώρα ανταλλάσσουμε και τα ονόματα ΟΝ')
                    )
                  );
                }
                const n1 = curNames ? curNames[i - 2] : '';
                const n2 = curNames ? curNames[i - 1] : '';
                steps.push(
                  makeMatrixStep(
                    13,
                    'neutral',
                    { k, i, προσ_ον: n1, Αντιμετ: swaps },
                    [],
                    `προσ_ον ← ΟΝ[${i - 1}] ('${n1}').`,
                    makeWholeRowState('compare', undefined, false, `προσ_ον ← '${n1}'`)
                  ),
                  makeMatrixStep(
                    14,
                    'neutral',
                    { k, i, προσ_ον: n1, Αντιμετ: swaps },
                    [],
                    `ΟΝ[${i - 1}] ← ΟΝ[${i}] ('${n2}').`,
                    makeWholeRowState('compare', undefined, false, `ΟΝ[${i - 1}] ← '${n2}'`)
                  )
                );
                [rowIds[i - 2], rowIds[i - 1]] = [rowIds[i - 1], rowIds[i - 2]];
                if (curNames) {
                  [curNames[i - 2], curNames[i - 1]] = [curNames[i - 1], curNames[i - 2]];
                }
                steps.push(
                  makeMatrixStep(
                    15,
                    'true',
                    { k, i, προσ_ον: n1, Αντιμετ: swaps },
                    [],
                    `ΟΝ[${i}] ← προσ_ον ('${n1}'): Αντιμετατέθηκαν ολόκληρες οι γραμμές ${i - 1} ⇄ ${i} + ΟΝ.`,
                    makeWholeRowState('swap', undefined, true, `Αντιμετάθεση Γραμμής ${i - 1} ⇄ Γραμμής ${i}`)
                  )
                );
              }
            }

            steps.push(
              makeMatrixStep(
                16,
                'neutral',
                { k, i, Αντιμετ: swaps },
                [],
                'ΤΕΛΟΣ_ΑΝ.',
                makeWholeRowState('after', undefined, false, `Τέλος ελέγχου γραμμών ${i - 1} και ${i}`)
              ),
              makeMatrixStep(
                17,
                'neutral',
                { k, i, Αντιμετ: swaps },
                [],
                i > k ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${i}): Μείωση i σε ${i - 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${i}): Τέλος περάσματος k=${k}.`,
                makeWholeRowState('after', undefined, false, `Τέλος επανάληψης i=${i}`)
              )
            );
          }

          steps.push(
            makeMatrixStep(
              18,
              'neutral',
              { k, Συγκρ: comps, Αντιμετ: swaps },
              [],
              k < rows
                ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (k=${k}): Η γραμμή ${k - 1} κλειδώθηκε στη σωστή θέση.`
                : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (k=${k}): Όλες οι γραμμές ταξινομήθηκαν!`,
              {
                arrayName: 'Α',
                rows,
                cols,
                grid: snapshotTokens(tokens, (rr): ArrayCellStatus => (k === rows || rr <= k - 1 ? 'sorted' : 'default')),
                rowIds: [...rowIds],
                rowLabels: curNames ? [...curNames] : undefined,
                rowSummaries: isSumMode ? [...trackedSums] : undefined,
                rowSummaryLabel: isSumMode ? 'Σ[i]' : undefined,
                mode: 'bubble-sort',
                sortAxis: 'whole-row',
                statusText: k === rows ? 'Όλες οι γραμμές ταξινομήθηκαν' : `Κλειδώθηκε η γραμμή ${k - 1}`,
                stats: [
                  { label: 'Συγκρίσεις', value: comps },
                  { label: 'Αντιμεταθέσεις', value: swaps },
                ],
              }
            )
          );
        }
      }

      const finalRowSums = cfg.variant === 'whole-rows-sum' ? rowSumsNow() : undefined;
      steps.push(
        makeMatrixStep(
          cfg.lines.length - 1,
          'true',
          { Συγκρ: comps, Αντιμετ: swaps },
          [],
          `ΤΕΛΟΣ: Ολοκληρώθηκε η ταξινόμηση (${comps} συγκρίσεις, ${swaps} αντιμεταθέσεις).`,
          {
            arrayName: 'Α',
            rows,
            cols,
            grid: snapshotTokens(tokens, (rr, cc): ArrayCellStatus => {
              if (cfg.variant === 'single-row-asc') {
                const targetR = Math.max(1, Math.min(rows, Math.trunc(values.γραμμή ?? 2)));
                return rr === targetR ? 'sorted' : 'discarded';
              }
              if (cfg.variant === 'single-col-asc') {
                const targetC = Math.max(1, Math.min(cols, Math.trunc(values.στήλη ?? 2)));
                return cc === targetC ? 'sorted' : 'discarded';
              }
              return 'sorted';
            }),
            rowIds: [...rowIds],
            rowLabels: curNames ? [...curNames] : undefined,
            rowSummaries: finalRowSums,
            rowSummaryLabel: cfg.variant === 'whole-rows-sum' ? 'Σ[i]' : undefined,
            mode: 'bubble-sort',
            sortAxis,
            statusText: `Ολοκληρώθηκε! (${comps} συγκρίσεις, ${swaps} αντιμεταθέσεις)`,
            stats: [
              { label: 'Συγκρίσεις', value: comps },
              { label: 'Αντιμεταθέσεις', value: swaps },
            ],
          },
          'node-end'
        )
      );

      return steps;
    },
  };
}

const MATRIX_BUBBLE_EXAMPLES: CodeExample[] = [
  makeMatrixBubbleEx({
    id: 'mat-bsort-rows-asc',
    title: 'Κάθε γραμμή αύξουσα',
    summary: 'Εξωτερικός βρόχος i στις γραμμές (3×7) και εσωτερική φυσαλίδα στα j (3 εμφωλευμένοι βρόχοι).',
    inputsSpec: [{ name: 'κορυφή', min: 10, max: 60, step: 5 }],
    presets: [
      { label: 'κορυφή = 45', values: { κορυφή: 45 } },
      { label: 'κορυφή = 60', values: { κορυφή: 60 } },
      { label: 'κορυφή = 15', values: { κορυφή: 15 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φυσαλίδα_Ανά_Γραμμή',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 7], i, k, j, temp',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 7',
      '      ΓΙΑ j ΑΠΟ 7 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '        ΑΝ Α[i, j - 1] > Α[i, j] ΤΟΤΕ',
      '          temp ← Α[i, j - 1]',
      '          Α[i, j - 1] ← Α[i, j]',
      '          Α[i, j] ← temp',
      '        ΤΕΛΟΣ_ΑΝ',
      '      ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'each-row-asc',
    initMatrix: (vals) => {
      const p = Math.trunc(vals.κορυφή ?? 45);
      return {
        grid: [
          [p, 18, 52, 12, 36, 24, 41],
          [29, 14, 48, 20, 56, 11, 33],
          [35, 25, 10, 44, 19, 51, 22],
        ],
      };
    },
  }),
  makeMatrixBubbleEx({
    id: 'mat-bsort-rows-desc',
    title: 'Κάθε γραμμή φθίνουσα',
    summary: 'Αλλαγή του τελεστή σύγκρισης σε Α[i, j - 1] < Α[i, j] για φθίνουσα διάταξη ανά γραμμή (3×7).',
    inputsSpec: [{ name: 'βάση', min: 10, max: 30, step: 10 }],
    presets: [
      { label: 'βάση = 10', values: { βάση: 10 } },
      { label: 'βάση = 20', values: { βάση: 20 } },
      { label: 'βάση = 30', values: { βάση: 30 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φυσαλίδα_Γραμμών_Φθίνουσα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 7], i, k, j, temp',
      'ΑΡΧΗ',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3',
      '    ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 7',
      '      ΓΙΑ j ΑΠΟ 7 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '        ΑΝ Α[i, j - 1] < Α[i, j] ΤΟΤΕ',
      '          temp ← Α[i, j - 1]',
      '          Α[i, j - 1] ← Α[i, j]',
      '          Α[i, j] ← temp',
      '        ΤΕΛΟΣ_ΑΝ',
      '      ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'each-row-desc',
    initMatrix: (vals) => {
      const b = Math.trunc(vals.βάση ?? 10);
      return {
        grid: [
          [b, 35, 19, 48, 27, 54, 16],
          [14, 28, b + 15, 41, 18, 52, 23],
          [11, 24, 46, 17, 39, 15, 31],
        ],
      };
    },
  }),
  makeMatrixBubbleEx({
    id: 'mat-bsort-cols-asc',
    title: 'Κάθε στήλη αύξουσα',
    summary: 'Εξωτερικός βρόχος j στις 6 στήλες και εσωτερικές συγκρίσεις κατακόρυφα: Α[i - 1, j] > Α[i, j].',
    inputsSpec: [{ name: 'κορυφή', min: 15, max: 55, step: 10 }],
    presets: [
      { label: 'κορυφή = 45', values: { κορυφή: 45 } },
      { label: 'κορυφή = 25', values: { κορυφή: 25 } },
      { label: 'κορυφή = 55', values: { κορυφή: 55 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φυσαλίδα_Ανά_Στήλη',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5, 6], j, k, i, temp',
      'ΑΡΧΗ',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 6',
      '    ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 5',
      '      ΓΙΑ i ΑΠΟ 5 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '        ΑΝ Α[i - 1, j] > Α[i, j] ΤΟΤΕ',
      '          temp ← Α[i - 1, j]',
      '          Α[i - 1, j] ← Α[i, j]',
      '          Α[i, j] ← temp',
      '        ΤΕΛΟΣ_ΑΝ',
      '      ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'each-col-asc',
    initMatrix: (vals) => {
      const p = Math.trunc(vals.κορυφή ?? 45);
      return {
        grid: [
          [p, 38, 29, 44, 18, 51],
          [22, 16, 42, 19, 47, 26],
          [34, 49, 15, 36, 23, 12],
          [12, 24, 31, 52, 39, 41],
          [28, 11, 46, 25, 14, 33],
        ],
      };
    },
  }),
  makeMatrixBubbleEx({
    id: 'mat-bsort-cols-desc',
    title: 'Κάθε στήλη φθίνουσα',
    summary: 'Κάθετη φυσαλίδα σε 6 στήλες από το μεγαλύτερο επάνω προς το μικρότερο κάτω.',
    inputsSpec: [{ name: 'βάση', min: 5, max: 25, step: 10 }],
    presets: [
      { label: 'βάση = 5', values: { βάση: 5 } },
      { label: 'βάση = 15', values: { βάση: 15 } },
      { label: 'βάση = 25', values: { βάση: 25 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φυσαλίδα_Στηλών_Φθίνουσα',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5, 6], j, k, i, temp',
      'ΑΡΧΗ',
      '  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 6',
      '    ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 5',
      '      ΓΙΑ i ΑΠΟ 5 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '        ΑΝ Α[i - 1, j] < Α[i, j] ΤΟΤΕ',
      '          temp ← Α[i - 1, j]',
      '          Α[i - 1, j] ← Α[i, j]',
      '          Α[i, j] ← temp',
      '        ΤΕΛΟΣ_ΑΝ',
      '      ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'each-col-desc',
    initMatrix: (vals) => {
      const b = Math.trunc(vals.βάση ?? 5);
      return {
        grid: [
          [b, 14, 21, 17, 29, 12],
          [33, 27, 18, 45, 14, 38],
          [19, 42, 36, 22, 48, 25],
          [40, 11, 29, 51, 31, 44],
          [26, 35, 44, 15, 22, 19],
        ],
      };
    },
  }),
  makeMatrixBubbleEx({
    id: 'mat-bsort-single-row',
    title: 'Μόνο επιλεγμένη γραμμή γ',
    summary: 'Ταξινομεί αποκλειστικά τη δοθείσα γραμμή γ (8 στήλες), αφήνοντας τις άλλες ανέπαφες.',
    inputsSpec: [{ name: 'γραμμή', min: 1, max: 3, step: 1 }],
    presets: [
      { label: 'γραμμή = 2', values: { γραμμή: 2 } },
      { label: 'γραμμή = 1', values: { γραμμή: 1 } },
      { label: 'γραμμή = 3', values: { γραμμή: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ταξινόμηση_Μίας_Γραμμής',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[3, 8], γ, k, j, temp',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ γ',
      '  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 8',
      '    ΓΙΑ j ΑΠΟ 8 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[γ, j - 1] > Α[γ, j] ΤΟΤΕ',
      '        temp ← Α[γ, j - 1]',
      '        Α[γ, j - 1] ← Α[γ, j]',
      '        Α[γ, j] ← temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'single-row-asc',
    initMatrix: () => ({
      grid: [
        [54, 18, 41, 12, 37, 25, 49, 15],
        [58, 22, 39, 14, 48, 28, 19, 34],
        [43, 19, 55, 16, 31, 46, 11, 27],
      ],
    }),
  }),
  makeMatrixBubbleEx({
    id: 'mat-bsort-single-col',
    title: 'Μόνο επιλεγμένη στήλη στ',
    summary: 'Δύο βρόχοι k και i με σταθερή τη στήλη στ στον πίνακα Α[6, 6].',
    inputsSpec: [{ name: 'στήλη', min: 1, max: 6, step: 1 }],
    presets: [
      { label: 'στήλη = 2', values: { στήλη: 2 } },
      { label: 'στήλη = 1', values: { στήλη: 1 } },
      { label: 'στήλη = 5', values: { στήλη: 5 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ταξινόμηση_Μίας_Στήλης',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[6, 6], στ, k, i, temp',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ στ',
      '  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 6',
      '    ΓΙΑ i ΑΠΟ 6 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[i - 1, στ] > Α[i, στ] ΤΟΤΕ',
      '        temp ← Α[i - 1, στ]',
      '        Α[i - 1, στ] ← Α[i, στ]',
      '        Α[i, στ] ← temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'single-col-asc',
    initMatrix: () => ({
      grid: [
        [48, 52, 29, 41, 56, 33],
        [21, 19, 46, 17, 28, 51],
        [54, 38, 14, 30, 44, 18],
        [15, 24, 35, 52, 19, 42],
        [39, 11, 50, 22, 34, 27],
        [26, 45, 18, 13, 12, 36],
      ],
    }),
  }),
  makeMatrixBubbleEx({
    id: 'mat-bsort-whole-rows-col1',
    title: 'Ταξινόμηση γραμμών βάσει 1ης στήλης',
    summary: 'Συγκρίνει Α[i-1, 1] > Α[i, 1] και αντιμεταθέτει ΟΛΟΚΛΗΡΕΣ τις 5 γραμμές (6 στήλες) + παράλληλο ΟΝ[i].',
    inputsSpec: [{ name: 'πρώτη', min: 10, max: 55, step: 5 }],
    presets: [
      { label: '1η = 45', values: { πρώτη: 45 } },
      { label: '1η = 55', values: { πρώτη: 55 } },
      { label: '1η = 10', values: { πρώτη: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ταξινόμηση_Γραμμών_Βάσει_Στήλης',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5, 6], k, i, j, temp',
      '  ΧΑΡΑΚΤΗΡΕΣ: ΟΝ[5], προσ_ον',
      'ΑΡΧΗ',
      '  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΓΙΑ i ΑΠΟ 5 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Α[i - 1, 1] > Α[i, 1] ΤΟΤΕ',
      '        ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 6',
      '          temp ← Α[i - 1, j]',
      '          Α[i - 1, j] ← Α[i, j]',
      '          Α[i, j] ← temp',
      '        ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '        προσ_ον ← ΟΝ[i - 1]',
      '        ΟΝ[i - 1] ← ΟΝ[i]',
      '        ΟΝ[i] ← προσ_ον',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'whole-rows-col1',
    initMatrix: (vals) => {
      const f = Math.trunc(vals.πρώτη ?? 45);
      return {
        grid: [
          [f, 18, 22, 34, 15, 29],
          [20, 31, 15, 44, 27, 19],
          [50, 14, 29, 21, 38, 12],
          [12, 42, 19, 28, 16, 35],
          [32, 25, 40, 11, 23, 30],
        ],
        names: ['Άλφα', 'Βήτα', 'Γάμα', 'Δέλτα', 'Έψιλον'],
      };
    },
  }),
  makeMatrixBubbleEx({
    id: 'mat-bsort-whole-rows-sum',
    title: 'Ταξινόμηση γραμμών βάσει αθροίσματος',
    summary: 'Κλασικό θέμα Πανελλαδικών: ταξινόμηση 5 γραμμών Α[5, 6] βάσει του παράλληλου αθροίσματος Σ[i].',
    inputsSpec: [{ name: 'ενίσχυση', min: 0, max: 40, step: 20 }],
    presets: [
      { label: 'ενίσχυση = 0', values: { ενίσχυση: 0 } },
      { label: 'ενίσχυση = 20', values: { ενίσχυση: 20 } },
      { label: 'ενίσχυση = 40', values: { ενίσχυση: 40 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ταξινόμηση_Βάσει_Αθροίσματος',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[5, 6], Σ[5], k, i, j, temp',
      'ΑΡΧΗ',
      '  ! Έχουν υπολογιστεί τα στοιχεία του Σ[5]',
      '  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 5',
      '    ΓΙΑ i ΑΠΟ 5 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Σ[i - 1] > Σ[i] ΤΟΤΕ',
      '        temp ← Σ[i - 1]',
      '        Σ[i - 1] ← Σ[i]',
      '        Σ[i] ← temp',
      '        ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 6',
      '          temp ← Α[i - 1, j]',
      '          Α[i - 1, j] ← Α[i, j]',
      '          Α[i, j] ← temp',
      '        ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    variant: 'whole-rows-sum',
    initMatrix: (vals) => {
      const b = Math.trunc(vals.ενίσχυση ?? 0);
      return {
        grid: [
          [22 + b, 18, 25, 14, 19, 12],
          [10, 14, 12, 16, 11, 15],
          [19, 24, 16, 22, 18, 20],
          [11, 13, 9, 12, 10, 14],
          [26, 17, 21, 15, 24, 13],
        ],
      };
    },
  }),
  {
    id: 'mat-bsort-flatten-2d-1d',
    title: 'Μετατροπή 2D → 1D, ταξινόμηση & επαναφορά',
    summary: 'Εξομάλυνση του Α[2, 3] στον Β[6], ταξινόμηση φυσαλίδας του Β και επαναφορά ταξινομημένου στον Α.',
    inputsSpec: [{ name: 'κορυφή', min: 10, max: 90, step: 1 }],
    presets: [
      { label: 'κορυφή = 42', values: { κορυφή: 42 } },
      { label: 'κορυφή = 90', values: { κορυφή: 90 } },
      { label: 'κορυφή = 10', values: { κορυφή: 10 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ολική_Ταξινόμηση_2D_Μέσω_1D',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: Α[2, 3], Β[6], i, j, k, temp',
      'ΑΡΧΗ',
      '  k ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 2',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      k ← k + 1',
      '      Β[k] ← Α[i, j]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΓΙΑ i ΑΠΟ 2 ΜΕΧΡΙ 6',
      '    ΓΙΑ j ΑΠΟ 6 ΜΕΧΡΙ i ΜΕ_ΒΗΜΑ -1',
      '      ΑΝ Β[j - 1] > Β[j] ΤΟΤΕ',
      '        temp ← Β[j - 1]',
      '        Β[j - 1] ← Β[j]',
      '        Β[j] ← temp',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  k ← 0',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 2',
      '    ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ 3',
      '      k ← k + 1',
      '      Α[i, j] ← Β[k]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'matrix-stage', input: 'Α[2,3] ↔ Β[6]', out: 'Ολικά ταξινομημένος Α' },
    buildSteps(values) {
      const top = Math.trunc(values.κορυφή ?? 42);
      const grid: number[][] = [
        [top, 14, 31],
        [25, 8, 19],
      ];
      const flat: Array<number | string> = ['?', '?', '?', '?', '?', '?'];
      const toGridCells = (
        statusFn?: (r: number, c: number) => ArrayCellStatus
      ) =>
        grid.map((row, ri) =>
          row.map((val, ci) => ({
            id: ri * 10 + ci + 1,
            value: val,
            status: statusFn ? statusFn(ri + 1, ci + 1) : ('default' as ArrayCellStatus),
          }))
        );
      const toFlatItems = (
        statusFn?: (idx1: number) => ArrayCellStatus
      ) =>
        flat.map((val, idx) => ({
          id: idx + 1,
          value: val,
          status: statusFn ? statusFn(idx + 1) : ('default' as ArrayCellStatus),
        }));

      const steps: SimStep[] = [
        makeMatrixStep(
          3,
          'neutral',
          { Φάση: '1/3 Εξομάλυνση', k: '?' },
          [],
          'ΑΡΧΗ: Μετατροπή Α[2, 3] → Β[6], ταξινόμηση φυσαλίδας στον Β και επαναφορά στον Α.',
          {
            arrayName: 'Α',
            rows: 2,
            cols: 3,
            grid: toGridCells(),
            secondary1DName: 'Β',
            secondary1DItems: toFlatItems(),
            mode: 'bubble-sort',
            statusText: 'Έναρξη προγράμματος',
          },
          'node-start'
        ),
        makeMatrixStep(
          4,
          'neutral',
          { Φάση: '1/3 Εξομάλυνση', k: 0 },
          [],
          'k ← 0: Αρχικοποίηση δείκτη του μονοδιάστατου πίνακα Β[6].',
          {
            arrayName: 'Α',
            rows: 2,
            cols: 3,
            grid: toGridCells(),
            secondary1DName: 'Β',
            secondary1DItems: toFlatItems(),
            mode: 'bubble-sort',
            statusText: 'Φάση 1/3: Αντιγραφή Α[2, 3] → Β[6]',
          }
        ),
      ];

      // Phase 1: Flatten 2D -> 1D
      let k = 0;
      for (let r = 1; r <= 2; r++) {
        steps.push(
          makeMatrixStep(
            5,
            'neutral',
            { i: r, j: '?', k },
            [],
            `ΓΙΑ i ← ${r}: Ανάγνωση γραμμής ${r} του πίνακα Α.`,
            {
              arrayName: 'Α',
              rows: 2,
              cols: 3,
              grid: toGridCells((rr, cc) => ((rr - 1) * 3 + cc <= k ? 'found' : 'default')),
              activeRow: r,
              secondary1DName: 'Β',
              secondary1DItems: toFlatItems((idx) => (idx <= k ? 'found' : 'default')),
              mode: 'bubble-sort',
              statusText: `Φάση 1/3: Γραμμή i = ${r}`,
            }
          )
        );
        for (let c = 1; c <= 3; c++) {
          steps.push(
            makeMatrixStep(
              6,
              'neutral',
              { i: r, j: c, k },
              [],
              `ΓΙΑ j ← ${c}: Στοιχείο Α[${r}, ${c}] = ${grid[r - 1][c - 1]}.`,
              {
                arrayName: 'Α',
                rows: 2,
                cols: 3,
                grid: toGridCells((rr, cc) => (rr === r && cc === c ? 'active' : (rr - 1) * 3 + cc <= k ? 'found' : 'default')),
                activeRow: r,
                activeCol: c,
                secondary1DName: 'Β',
                secondary1DItems: toFlatItems((idx) => (idx <= k ? 'found' : 'default')),
                mode: 'bubble-sort',
                statusText: `Στήλη j = ${c}`,
              }
            )
          );
          k++;
          steps.push(
            makeMatrixStep(
              7,
              'neutral',
              { i: r, j: c, k },
              [],
              `k ← k + 1 (= ${k}): Επόμενη θέση στον πίνακα Β.`,
              {
                arrayName: 'Α',
                rows: 2,
                cols: 3,
                grid: toGridCells((rr, cc) => (rr === r && cc === c ? 'active' : (rr - 1) * 3 + cc < k ? 'found' : 'default')),
                activeRow: r,
                activeCol: c,
                secondary1DName: 'Β',
                secondary1DItems: toFlatItems((idx) => (idx < k ? 'found' : 'default')),
                mode: 'bubble-sort',
                statusText: `k ← ${k}`,
              }
            )
          );
          flat[k - 1] = grid[r - 1][c - 1];
          steps.push(
            makeMatrixStep(
              8,
              'true',
              { i: r, j: c, k, [`Β[${k}]`]: flat[k - 1] },
              [],
              `Β[${k}] ← Α[${r}, ${c}] (= ${flat[k - 1]}).`,
              {
                arrayName: 'Α',
                rows: 2,
                cols: 3,
                grid: toGridCells((rr, cc) => (rr === r && cc === c ? 'active' : (rr - 1) * 3 + cc < k ? 'found' : 'default')),
                activeRow: r,
                activeCol: c,
                secondary1DName: 'Β',
                secondary1DItems: toFlatItems((idx) => (idx === k ? 'active' : idx < k ? 'found' : 'default')),
                mode: 'bubble-sort',
                statusText: `Εξομάλυνση: Β[${k}] ← Α[${r}, ${c}] (${flat[k - 1]})`,
              }
            ),
            makeMatrixStep(
              9,
              'neutral',
              { i: r, j: c, k },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Επόμενη στήλη.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=3): Τέλος γραμμής ${r}.`,
              {
                arrayName: 'Α',
                rows: 2,
                cols: 3,
                grid: toGridCells((rr, cc) => ((rr - 1) * 3 + cc <= k ? 'found' : 'default')),
                activeRow: r,
                activeCol: c,
                secondary1DName: 'Β',
                secondary1DItems: toFlatItems((idx) => (idx <= k ? 'found' : 'default')),
                mode: 'bubble-sort',
                statusText: `Αντιγράφηκε το Β[${k}]`,
              }
            )
          );
        }
        steps.push(
          makeMatrixStep(
            10,
            'neutral',
            { i: r, k },
            [],
            r < 2 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${r}): Επόμενη γραμμή.` : 'ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=2): Ολοκληρώθηκε η εξομάλυνση στον Β[6].',
            {
              arrayName: 'Α',
              rows: 2,
              cols: 3,
              grid: toGridCells((rr, cc) => ((rr - 1) * 3 + cc <= k ? 'found' : 'default')),
              activeRow: r,
              secondary1DName: 'Β',
              secondary1DItems: toFlatItems((idx) => (idx <= k ? 'found' : 'default')),
              mode: 'bubble-sort',
              statusText: r < 2 ? `Ολοκληρώθηκε η γραμμή ${r}` : 'Ολοκληρώθηκε η εξομάλυνση Α → Β',
            }
          )
        );
      }

      // Phase 2: Bubble sort 1D array Β
      const nums = flat.map((v) => Number(v));
      let swaps = 0;
      for (let pass = 2; pass <= 6; pass++) {
        steps.push(
          makeMatrixStep(
            11,
            'neutral',
            { Φάση: '2/3 Φυσαλίδα Β', i: pass, Αντιμετ: swaps },
            [],
            `ΓΙΑ i ← ${pass}: Πέρασμα i=${pass} ταξινόμησης φυσαλίδας στον Β[6].`,
            {
              arrayName: 'Α',
              rows: 2,
              cols: 3,
              grid: toGridCells(() => 'discarded'),
              secondary1DName: 'Β',
              secondary1DItems: toFlatItems((idx) => (idx < pass - 1 ? 'sorted' : 'default')),
              mode: 'bubble-sort',
              statusText: `Φάση 2/3 (Bubble Sort στον Β): Πέρασμα i = ${pass}`,
              stats: [{ label: 'Αντιμεταθέσεις Β', value: swaps }],
            }
          )
        );
        for (let j = 6; j >= pass; j--) {
          const a = nums[j - 2];
          const b = nums[j - 1];
          const needSwap = a > b;
          steps.push(
            makeMatrixStep(
              12,
              'neutral',
              { Φάση: '2/3 Φυσαλίδα Β', i: pass, j, Αντιμετ: swaps },
              [],
              `ΓΙΑ j ← ${j}: Σύγκριση Β[${j - 1}] (${a}) και Β[${j}] (${b}).`,
              {
                arrayName: 'Α',
                rows: 2,
                cols: 3,
                grid: toGridCells(() => 'discarded'),
                secondary1DName: 'Β',
                secondary1DItems: toFlatItems((idx) =>
                  idx === j - 1 || idx === j ? 'compare' : idx < pass - 1 ? 'sorted' : 'default'
                ),
                mode: 'bubble-sort',
                statusText: `Σύγκριση Β[${j - 1}]=${a} με Β[${j}]=${b}`,
                stats: [{ label: 'Αντιμεταθέσεις Β', value: swaps }],
              }
            ),
            makeMatrixStep(
              13,
              needSwap ? 'true' : 'false',
              { Φάση: '2/3 Φυσαλίδα Β', i: pass, j, [`Β[${j - 1}]`]: a, [`Β[${j}]`]: b, Αντιμετ: swaps },
              [],
              needSwap
                ? `ΑΝ Β[${j - 1}]=${a} > Β[${j}]=${b} → ΑΛΗΘΗΣ! Αντιμετάθεση.`
                : `ΑΝ Β[${j - 1}]=${a} > Β[${j}]=${b} → ΨΕΥΔΗΣ (σωστή σειρά).`,
              {
                arrayName: 'Α',
                rows: 2,
                cols: 3,
                grid: toGridCells(() => 'discarded'),
                secondary1DName: 'Β',
                secondary1DItems: toFlatItems((idx) =>
                  idx === j - 1 || idx === j ? 'compare' : idx < pass - 1 ? 'sorted' : 'default'
                ),
                mode: 'bubble-sort',
                statusText: `Έλεγχος Β[${j - 1}] > Β[${j}]`,
                stats: [{ label: 'Αντιμεταθέσεις Β', value: swaps }],
              },
              'node-cond'
            )
          );
          if (needSwap) {
            steps.push(
              makeMatrixStep(
                14,
                'true',
                { Φάση: '2/3 Φυσαλίδα Β', i: pass, j, temp: a, Αντιμετ: swaps },
                [],
                `temp ← Β[${j - 1}] (= ${a}).`,
                {
                  arrayName: 'Α',
                  rows: 2,
                  cols: 3,
                  grid: toGridCells(() => 'discarded'),
                  secondary1DName: 'Β',
                  secondary1DItems: toFlatItems((idx) =>
                    idx === j - 1 || idx === j ? 'compare' : idx < pass - 1 ? 'sorted' : 'default'
                  ),
                  mode: 'bubble-sort',
                  statusText: `temp ← ${a}`,
                  stats: [{ label: 'Αντιμεταθέσεις Β', value: swaps }],
                }
              ),
              makeMatrixStep(
                15,
                'true',
                { Φάση: '2/3 Φυσαλίδα Β', i: pass, j, temp: a, Αντιμετ: swaps },
                [],
                `Β[${j - 1}] ← Β[${j}] (= ${b}).`,
                {
                  arrayName: 'Α',
                  rows: 2,
                  cols: 3,
                  grid: toGridCells(() => 'discarded'),
                  secondary1DName: 'Β',
                  secondary1DItems: toFlatItems((idx) =>
                    idx === j - 1 || idx === j ? 'compare' : idx < pass - 1 ? 'sorted' : 'default'
                  ),
                  mode: 'bubble-sort',
                  statusText: `Β[${j - 1}] ← ${b}`,
                  stats: [{ label: 'Αντιμεταθέσεις Β', value: swaps }],
                }
              )
            );
            swaps++;
            const tmp = nums[j - 2];
            nums[j - 2] = nums[j - 1];
            nums[j - 1] = tmp;
            for (let t = 0; t < 6; t++) flat[t] = nums[t];
            steps.push(
              makeMatrixStep(
                16,
                'true',
                { Φάση: '2/3 Φυσαλίδα Β', i: pass, j, temp: a, Αντιμετ: swaps },
                [],
                `Β[${j}] ← temp (= ${a}): Αντιμετάθεση Β[${j - 1}] ⇄ Β[${j}].`,
                {
                  arrayName: 'Α',
                  rows: 2,
                  cols: 3,
                  grid: toGridCells(() => 'discarded'),
                  secondary1DName: 'Β',
                  secondary1DItems: toFlatItems((idx) =>
                    idx === j - 1 || idx === j ? 'swap' : idx < pass - 1 ? 'sorted' : 'default'
                  ),
                  swapped: true,
                  mode: 'bubble-sort',
                  statusText: `Φάση 2/3 (Bubble Sort στον Β): Αντιμετάθεση Β[${j - 1}] ⇄ Β[${j}]`,
                  stats: [{ label: 'Αντιμεταθέσεις Β', value: swaps }],
                },
                'node-swap'
              )
            );
          }
          steps.push(
            makeMatrixStep(
              17,
              'neutral',
              { Φάση: '2/3 Φυσαλίδα Β', i: pass, j, Αντιμετ: swaps },
              [],
              'ΤΕΛΟΣ_ΑΝ.',
              {
                arrayName: 'Α',
                rows: 2,
                cols: 3,
                grid: toGridCells(() => 'discarded'),
                secondary1DName: 'Β',
                secondary1DItems: toFlatItems((idx) => (idx < pass - 1 ? 'sorted' : 'default')),
                mode: 'bubble-sort',
                statusText: `Τέλος σύγκρισης j=${j}`,
                stats: [{ label: 'Αντιμεταθέσεις Β', value: swaps }],
              }
            ),
            makeMatrixStep(
              18,
              'neutral',
              { Φάση: '2/3 Φυσαλίδα Β', i: pass, j, Αντιμετ: swaps },
              [],
              j > pass ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${j}): Μείωση j σε ${j - 1}.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${j}): Τέλος περάσματος i=${pass}.`,
              {
                arrayName: 'Α',
                rows: 2,
                cols: 3,
                grid: toGridCells(() => 'discarded'),
                secondary1DName: 'Β',
                secondary1DItems: toFlatItems((idx) => (idx < pass - 1 ? 'sorted' : 'default')),
                mode: 'bubble-sort',
                statusText: `Τέλος j=${j}`,
                stats: [{ label: 'Αντιμεταθέσεις Β', value: swaps }],
              }
            )
          );
        }
        steps.push(
          makeMatrixStep(
            19,
            'neutral',
            { Φάση: '2/3 Φυσαλίδα Β', i: pass, Αντιμετ: swaps },
            [],
            pass < 6
              ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${pass}): Το Β[${pass - 1}] κλειδώθηκε.`
              : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=6): Ο Β[6] ταξινομήθηκε αύξουσα: [${nums.join(', ')}].`,
            {
              arrayName: 'Α',
              rows: 2,
              cols: 3,
              grid: toGridCells(() => 'discarded'),
              secondary1DName: 'Β',
              secondary1DItems: toFlatItems((idx) => (pass === 6 || idx <= pass - 1 ? 'sorted' : 'default')),
              mode: 'bubble-sort',
              statusText: pass === 6 ? 'Ο Β[6] ταξινομήθηκε πλήρως' : `Κλειδώθηκε το Β[${pass - 1}]`,
              stats: [{ label: 'Αντιμεταθέσεις Β', value: swaps }],
            }
          )
        );
      }

      steps.push(
        makeMatrixStep(
          20,
          'true',
          { Φάση: '3/3 Επαναφορά', k: 0, Αντιμετ: swaps },
          [],
          `k ← 0: Ο μονοδιάστατος Β[6] ταξινομήθηκε αύξουσα: [${nums.join(', ')}]. Ξεκινάμε την επαναφορά στον Α[2, 3].`,
          {
            arrayName: 'Α',
            rows: 2,
            cols: 3,
            grid: toGridCells(),
            secondary1DName: 'Β',
            secondary1DItems: toFlatItems(() => 'sorted'),
            mode: 'bubble-sort',
            statusText: 'Ο Β[6] είναι ταξινομημένος — Έναρξη επαναφοράς στον Α[2, 3]',
          },
          'node-mid'
        )
      );

      // Phase 3: Restore 1D -> 2D
      k = 0;
      for (let r = 1; r <= 2; r++) {
        steps.push(
          makeMatrixStep(
            21,
            'neutral',
            { Φάση: '3/3 Επαναφορά', i: r, k },
            [],
            `ΓΙΑ i ← ${r}: Επαναφορά στη γραμμή ${r} του Α.`,
            {
              arrayName: 'Α',
              rows: 2,
              cols: 3,
              grid: toGridCells((rr, cc) => ((rr - 1) * 3 + cc <= k ? 'sorted' : 'default')),
              activeRow: r,
              secondary1DName: 'Β',
              secondary1DItems: toFlatItems(() => 'sorted'),
              mode: 'bubble-sort',
              statusText: `Επαναφορά γραμμής i = ${r}`,
            }
          )
        );
        for (let c = 1; c <= 3; c++) {
          steps.push(
            makeMatrixStep(
              22,
              'neutral',
              { Φάση: '3/3 Επαναφορά', i: r, j: c, k },
              [],
              `ΓΙΑ j ← ${c}: Στήλη ${c} της γραμμής ${r}.`,
              {
                arrayName: 'Α',
                rows: 2,
                cols: 3,
                grid: toGridCells((rr, cc) => (rr === r && cc === c ? 'active' : (rr - 1) * 3 + cc <= k ? 'sorted' : 'default')),
                activeRow: r,
                activeCol: c,
                secondary1DName: 'Β',
                secondary1DItems: toFlatItems(() => 'sorted'),
                mode: 'bubble-sort',
                statusText: `Θέση Α[${r}, ${c}]`,
              }
            )
          );
          k++;
          steps.push(
            makeMatrixStep(
              23,
              'neutral',
              { Φάση: '3/3 Επαναφορά', i: r, j: c, k },
              [],
              `k ← k + 1 (= ${k}).`,
              {
                arrayName: 'Α',
                rows: 2,
                cols: 3,
                grid: toGridCells((rr, cc) => (rr === r && cc === c ? 'active' : (rr - 1) * 3 + cc < k ? 'sorted' : 'default')),
                activeRow: r,
                activeCol: c,
                secondary1DName: 'Β',
                secondary1DItems: toFlatItems((idx) => (idx === k ? 'active' : 'sorted')),
                mode: 'bubble-sort',
                statusText: `k ← ${k}`,
              }
            )
          );
          grid[r - 1][c - 1] = nums[k - 1];
          steps.push(
            makeMatrixStep(
              24,
              'true',
              { i: r, j: c, k, [`Α[${r},${c}]`]: nums[k - 1] },
              [],
              `Α[${r}, ${c}] ← Β[${k}] (= ${nums[k - 1]}).`,
              {
                arrayName: 'Α',
                rows: 2,
                cols: 3,
                grid: toGridCells((rr, cc) =>
                  rr === r && cc === c ? 'active' : (rr - 1) * 3 + cc < k ? 'sorted' : 'default'
                ),
                activeRow: r,
                activeCol: c,
                secondary1DName: 'Β',
                secondary1DItems: toFlatItems((idx) => (idx === k ? 'active' : 'sorted')),
                mode: 'bubble-sort',
                statusText: `Επαναφορά: Α[${r}, ${c}] ← Β[${k}] (${nums[k - 1]})`,
              },
              'node-restore'
            ),
            makeMatrixStep(
              25,
              'neutral',
              { i: r, j: c, k },
              [],
              c < 3 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=${c}): Επόμενη στήλη.` : `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (j=3): Τέλος γραμμής ${r}.`,
              {
                arrayName: 'Α',
                rows: 2,
                cols: 3,
                grid: toGridCells((rr, cc) => ((rr - 1) * 3 + cc <= k ? 'sorted' : 'default')),
                activeRow: r,
                activeCol: c,
                secondary1DName: 'Β',
                secondary1DItems: toFlatItems(() => 'sorted'),
                mode: 'bubble-sort',
                statusText: `Επαναφέρθηκε το Α[${r}, ${c}]`,
              }
            )
          );
        }
        steps.push(
          makeMatrixStep(
            26,
            'neutral',
            { i: r, k },
            [],
            r < 2 ? `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=${r}): Επόμενη γραμμή.` : 'ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ (i=2): Ολοκληρώθηκε η επαναφορά στον Α[2, 3].',
            {
              arrayName: 'Α',
              rows: 2,
              cols: 3,
              grid: toGridCells((rr, cc) => ((rr - 1) * 3 + cc <= k ? 'sorted' : 'default')),
              activeRow: r,
              secondary1DName: 'Β',
              secondary1DItems: toFlatItems(() => 'sorted'),
              mode: 'bubble-sort',
              statusText: r < 2 ? `Ολοκληρώθηκε η γραμμή ${r}` : 'Ολοκληρώθηκε η επαναφορά',
            }
          )
        );
      }

      steps.push(
        makeMatrixStep(
          27,
          'true',
          { Αντιμετ: swaps, Αποτέλεσμα: 'Ολικά ταξινομημένος' },
          [],
          'Όλα τα στοιχεία του Α[2, 3] είναι πλέον ολικά ταξινομημένα σε αύξουσα διάταξη κατά γραμμές!',
          {
            arrayName: 'Α',
            rows: 2,
            cols: 3,
            grid: toGridCells(() => 'sorted'),
            secondary1DName: 'Β',
            secondary1DItems: toFlatItems(() => 'sorted'),
            mode: 'bubble-sort',
            statusText: 'Ολοκληρώθηκε! Α[2, 3] ολικά ταξινομημένος μέσω Β[6]',
          },
          'node-end'
        )
      );
      return steps;
    },
  },
];

export const MATRIX_BUBBLE_SORT_UNIT: UnitContent = {
  id: 'matrix-bubble-sort',
  shortTitle: 'Φυσαλίδα ανά γραμμή/στήλη',
  title: 'Ταξινόμηση Φυσαλίδας ανά Γραμμή & Στήλη (2D Κολώνες)',
  subtitle:
    'Εφαρμογή Bubble Sort σε κάθε γραμμή (3 βρόχοι), σε κάθε στήλη, σε μία επιλεγμένη γραμμή/στήλη, και ταξινόμηση ολόκληρων γραμμών βάσει παράλληλου κριτηρίου — με ζωντανή απεικόνιση με 2D κολώνες.',
  syntaxTitle: '1. Ταξινόμηση Κάθε Γραμμής Α[Μ, Ν] (3 Εμφωλευμένοι Βρόχοι)',
  syntaxCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ               ! Εξωτερικός βρόχος επιλογής γραμμής
  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ Ν             ! Αριθμός περασμάτων φυσαλίδας
    ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1
      ΑΝ Α[i, j - 1] > Α[i, j] ΤΟΤΕ
        temp ← Α[i, j - 1]
        Α[i, j - 1] ← Α[i, j]
        Α[i, j] ← temp
      ΤΕΛΟΣ_ΑΝ
    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
  syntaxDescription:
    'Όταν ταξινομούμε κάθε γραμμή ανεξάρτητα, «τυλίγουμε» τον κλασικό αλγόριθμο φυσαλίδας με ένα εξωτερικό ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ. Για ταξινόμηση κάθε στήλης ανεξάρτητα, το εξωτερικό ΓΙΑ γίνεται ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν και συγκρίνουμε Α[i - 1, j] με Α[i, j]. Προσοχή στην περίπτωση ταξινόμησης ΟΛΟΚΛΗΡΩΝ γραμμών βάσει κριτηρίου (π.χ. Σ[i]): τότε όταν γίνεται αντιμετάθεση, ανταλλάσσουμε και τις Ν στήλες των γραμμών i-1 και i!',
  secondaryTheory: {
    title: '2. Τα Πέντε Μοντέλα Ταξινόμησης 2D Πίνακα Α[Μ, Ν]',
    headers: ['Μοντέλο', 'Τι Αλλάζει Θέση', 'Κρίσιμο Σημείο Σύνταξης'],
    rows: [
      {
        cells: ['Ανά γραμμή ανεξάρτητα', 'Στοιχεία εντός της ίδιας γραμμής i', 'Σταθερό i: σύγκριση Α[i, j-1] με Α[i, j]'],
        monoColumns: [2],
      },
      {
        cells: ['Ανά στήλη ανεξάρτητα', 'Στοιχεία εντός της ίδιας στήλης j', 'Σταθερό j: σύγκριση Α[i-1, j] με Α[i, j]'],
        monoColumns: [2],
      },
      {
        cells: ['Ολόκληρες γραμμές βάσει Σ[i]', 'Συγχρονισμένα Σ[i] + όλες οι στήλες του Α', 'Ανταλλαγή Σ[i-1]↔Σ[i] ΚΑΙ βρόχος ΓΙΑ j 1..Ν στο Α'],
        monoColumns: [2],
      },
      {
        cells: ['Μόνο μία γραμμή γ / στήλη στ', 'Μία συγκεκριμένη γραμμή ή στήλη', '2 βρόχοι (όχι 3!), σταθερός δείκτης γ ή στ'],
        monoColumns: [2],
      },
      {
        cells: ['Ολική ταξινόμηση 2D → 1D → 2D', 'Όλα τα Μ×Ν στοιχεία συνολικά', 'Εξομάλυνση σε Β[Μ*Ν], φυσαλίδα στον Β, επαναφορά στον Α'],
        monoColumns: [2],
      },
    ],
  },
  examples: MATRIX_BUBBLE_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Μετακίνηση μόνο της 1ης στήλης αντί ολόκληρης γραμμής',
      description:
        'Όταν η εκφώνηση ζητά «να ταξινομηθεί ο πίνακας Α βάσει της 1ης στήλης (ή του Σ[i])», αν ανταλλάξουμε μόνο το Σ[i] ή το Α[i, 1], χαλάνε οι αντιστοιχίες των υπόλοιπων στηλών!',
      badCode: `ΑΝ Σ[i - 1] > Σ[i] ΤΟΤΕ\n  temp ← Σ[i - 1]\n  Σ[i - 1] ← Σ[i]\n  Σ[i] ← temp\n  ! Ξεχάστηκε ο βρόχος ΓΙΑ j για το Α!\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ Σ[i - 1] > Σ[i] ΤΟΤΕ\n  temp ← Σ[i - 1]\n  Σ[i - 1] ← Σ[i]\n  Σ[i] ← temp\n  ΓΙΑ j ΑΠΟ 1 ΜΕΧΡΙ Ν\n    temp ← Α[i - 1, j]\n    Α[i - 1, j] ← Α[i, j]\n    Α[i, j] ← temp\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 2: Σύγχυση ορίων k και j στον πίνακα Μ × Ν',
      description:
        'Στην ταξινόμηση γραμμών, ο κλασικός πίνακας κάθε γραμμής έχει Ν στοιχεία (στήλες), άρα ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ Ν και ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ k. Στις στήλες έχει Μ στοιχεία!',
      badCode: `! Για Α[3, 5] (Μ=3, Ν=5):\nΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3\n  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 3 ! Έβαλε Μ αντί Ν!\n    ! ... σώμα φυσαλίδας\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ 3\n  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ 5\n    ΓΙΑ j ΑΠΟ 5 ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1\n      ! ... σύγκριση & αντιμετάθεση\n    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 3: Ίδια μεταβλητή ελέγχου (i) σε εξωτερικό και εσωτερικό βρόχο',
      description:
        'Στη φυσαλίδα με 3 βρόχους, κάθε βρόχος ΓΙΑ πρέπει να έχει ΔΙΚΗ του μεταβλητή (π.χ. i, k, j), ποτέ δύο εμφωλευμένα ΓΙΑ i.',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ Ν\n    ΓΙΑ i ΑΠΟ Ν ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1\n      ! Σύγκρουση δείκτη i!\n    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Μ\n  ΓΙΑ k ΑΠΟ 2 ΜΕΧΡΙ Ν\n    ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1\n      ! ... σύγκριση & αντιμετάθεση\n    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\n  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 4: Σύγκριση Α[i, j-1] με j από 1 (υποχείλιση Α[i, 0])',
      description:
        'Το εσωτερικό j σταματά στο k >= 2, ώστε το j - 1 να είναι τουλάχιστον 1 και να μη βγούμε εκτός ορίων Α[i, 0].',
      badCode: `ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ 1 ΜΕ_ΒΗΜΑ -1\n  ΑΝ Α[i, j - 1] > Α[i, j] ΤΟΤΕ\n    ! Όταν j = 1 → σφάλμα Α[i, 0]!\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΓΙΑ j ΑΠΟ Ν ΜΕΧΡΙ k ΜΕ_ΒΗΜΑ -1 ! k >= 2\n  ΑΝ Α[i, j - 1] > Α[i, j] ΤΟΤΕ\n    ! Αντιμετάθεση Α[i, j - 1] ⇄ Α[i, j]\n  ΤΕΛΟΣ_ΑΝ\nΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
    },
    {
      title: 'Παγίδα 5: Ταξινόμηση γραμμών με 2ο κριτήριο (π.χ. ισοπαλία σε στήλη)',
      description:
        'Όταν ταξινομούμε γραμμές κατά φθίνουσα στήλη 1 (Α[j, 1]) και σε ισοπαλία κατά αύξουσα στήλη 2 (Α[j, 2]), ελέγχουμε (Α[j-1,1] < Α[j,1]) Ή (Α[j-1,1] = Α[j,1] ΚΑΙ Α[j-1,2] > Α[j,2]) και ανταλλάσσουμε ΟΛΗ τη γραμμή.',
      badCode: `ΑΝ Α[j - 1, 1] <= Α[j, 1] ΤΟΤΕ\n  ! Ανταλλαγή γραμμών j-1 και j\nΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ (Α[j - 1, 1] < Α[j, 1]) Ή (Α[j - 1, 1] = Α[j, 1] ΚΑΙ Α[j - 1, 2] > Α[j, 2]) ΤΟΤΕ\n  ! Ανταλλαγή όλων των στηλών 1..Ν\nΤΕΛΟΣ_ΑΝ`,
    },
  ],
};
