export const MIN = 40;
export const MAX = 160;

export const clampSize = (size: number) => Math.min(MAX, Math.max(MIN, size));

/** New photo size after dragging a corner. sx/sy say which way that corner grows: -1 left/top, 1 right/bottom. */
export const dragSize = (start: number, dx: number, dy: number, sx: number, sy: number) =>
  clampSize(start + (dx * sx + dy * sy) / 2);
