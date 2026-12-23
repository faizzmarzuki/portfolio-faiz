import assert from "node:assert/strict";
import { test } from "node:test";
import { dragSize, MAX, MIN } from "./photo-size.ts";

test("dragging any corner outwards grows the photo, inwards shrinks it, within limits", () => {
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    assert.equal(dragSize(56, 20 * sx, 20 * sy, sx, sy), 76);
    assert.equal(dragSize(56, -10 * sx, -10 * sy, sx, sy), 46);
    assert.equal(dragSize(56, 999 * sx, 999 * sy, sx, sy), MAX);
    assert.equal(dragSize(56, -999 * sx, -999 * sy, sx, sy), MIN);
  }
});
