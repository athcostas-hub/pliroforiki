import type { ArrayCellStatus, ArrayPointer, ArrayVisItem, ArrayVisState } from '../../types/aepp';

export const LOOP_START_PATH: [number, number][] = [[225, 24]];
export const LOOP_INPUT_PATH: [number, number][] = [
  [225, 24],
  [225, 78],
];
export const LOOP_PREP_PATH: [number, number][] = [
  [225, 78],
  [225, 134],
];
export const LOOP_START_TO_PREP_PATH: [number, number][] = [
  [225, 24],
  [225, 134],
];
export const LOOP_PREP_STAY: [number, number][] = [[225, 134]];
export const LOOP_COND_ENTRY_PATH: [number, number][] = [
  [225, 134],
  [225, 214],
];
export const LOOP_COND_BACK_PATH: [number, number][] = [
  [225, 358],
  [225, 396],
  [52, 396],
  [52, 167],
  [225, 167],
  [225, 214],
];
export const LOOP_BODY_PATH: [number, number][] = [
  [225, 214],
  [225, 298],
];
export const LOOP_BODY_STAY: [number, number][] = [[225, 298]];
export const LOOP_STEP_PATH: [number, number][] = [
  [225, 298],
  [225, 358],
];
export const LOOP_EXIT_PATH: [number, number][] = [
  [225, 214],
  [398, 214],
  [398, 418],
  [225, 418],
  [225, 458],
];
export const LOOP_OUT_STAY: [number, number][] = [[225, 458]];
export const LOOP_END_PATH: [number, number][] = [
  [225, 458],
  [225, 508],
];

export const ANIM_DUMMY_PATH: [number, number][] = [[0, 0]];

export function buildVisItems(
  values: Array<number | string>,
  statusFn?: (index1Based: number, value: number | string) => ArrayCellStatus,
  idOffset = 1
): ArrayVisItem[] {
  return values.map((value, idx) => ({
    id: idx + idOffset,
    value,
    status: statusFn ? statusFn(idx + 1, value) : 'default',
  }));
}

export function makeTraversalState(opts: {
  arrayName: string;
  values: Array<number | string>;
  activeIndex?: number;
  statusFn?: (index1Based: number, value: number | string) => ArrayCellStatus;
  pointers?: ArrayPointer[];
  secondaryArrayName?: string;
  secondaryValues?: Array<number | string>;
  secondaryStatusFn?: (index1Based: number, value: number | string) => ArrayCellStatus;
  statusText?: string;
}): ArrayVisState {
  const {
    arrayName,
    values,
    activeIndex,
    statusFn,
    pointers,
    secondaryArrayName,
    secondaryValues,
    secondaryStatusFn,
    statusText,
  } = opts;

  return {
    arrayName,
    mode: 'traversal',
    items: buildVisItems(
      values,
      statusFn ?? ((i) => (activeIndex === i ? 'active' : 'default')),
      1
    ),
    pointers:
      pointers ??
      (activeIndex !== undefined && activeIndex >= 1 && activeIndex <= values.length
        ? [{ label: 'i', index: activeIndex, tone: 'sky' }]
        : []),
    secondaryArrayName,
    secondaryItems:
      secondaryValues && secondaryArrayName
        ? buildVisItems(secondaryValues, secondaryStatusFn, 101)
        : undefined,
    statusText,
  };
}
