import assert from "node:assert/strict";
import { test } from "node:test";
import { pickLine, pickSpot, ROOM } from "./roam.ts";

test("spots keep the bubble on screen and off the other cursors", () => {
  const other = { x: 500, y: 300 };
  for (let i = 0; i < 500; i++) {
    const { x, y } = pickSpot(1440, 900, []);
    assert.ok(x >= 16 && x + ROOM.width <= 1440 && y >= 72 && y + ROOM.height <= 900);
  }
  const rolls = [500 / 1138, 0.35, 0, 0]; // First try lands on the other cursor, second does not.
  assert.deepEqual(pickSpot(1440, 900, [{ x: 1100, y: 700 }, other], () => rolls.shift()), { x: 16, y: 72 });
  assert.deepEqual(pickSpot(200, 100, [other], () => 0.5), { x: 16, y: 72 }); // Tiny window still ends.
});

test("the same line is never said twice in a row", () => {
  for (let i = 0; i < 50; i++) assert.equal(pickLine(["a", "b"], "a"), "b");
});
