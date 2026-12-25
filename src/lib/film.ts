/** Which shot is on at `time` (ms), and how long it has been on. The film loops. */
export function shotAt(lengths: number[], time: number) {
  let into = time % lengths.reduce((sum, length) => sum + length, 0);
  let index = 0;
  while (into >= lengths[index]) into -= lengths[index++];
  return { index, into };
}

type Box = { x: number; y: number; width: number; height: number };

type Size = { width: number; height: number };
const MARGIN = 28; // Most backdrop to show beside the world when it is larger than the view.

/** Camera that centres `target` in the view, as large as fits with `pad` around it, up to `max`. */
export function frame(view: Size, world: Size, target: Box, pad: number, max: number) {
  const scale = Math.min(view.width / (target.width + pad * 2), view.height / (target.height + pad * 2), max);
  // Near an edge it stops there, so a close-up doesn't fill up with backdrop.
  const place = (room: number, size: number, middle: number) => {
    const spare = room - size * scale;
    if (spare > -MARGIN * 2) return spare / 2;
    return Math.min(MARGIN, Math.max(spare - MARGIN, room / 2 - scale * middle));
  };
  return {
    scale,
    x: place(view.width, world.width, target.x + target.width / 2),
    y: place(view.height, world.height, target.y + target.height / 2),
  };
}
