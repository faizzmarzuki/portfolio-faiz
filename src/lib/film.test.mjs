import assert from "node:assert/strict";
import { test } from "node:test";
import { frame, shotAt } from "./film.ts";

test("shots follow each other and the film loops", () => {
  const lengths = [1000, 500];
  assert.deepEqual(shotAt(lengths, 0), { index: 0, into: 0 });
  assert.deepEqual(shotAt(lengths, 999), { index: 0, into: 999 });
  assert.deepEqual(shotAt(lengths, 1000), { index: 1, into: 0 });
  assert.deepEqual(shotAt(lengths, 1600), { index: 0, into: 100 });
});

const view = { width: 1000, height: 600 };
const world = { width: 1000, height: 600 };

test("the camera centres its target, fits it and respects the largest zoom", () => {
  const target = { x: 400, y: 250, width: 200, height: 100 };
  assert.deepEqual(frame(view, world, target, 0, 10), { scale: 5, x: -2000, y: -1200 });
  assert.equal(frame(view, world, target, 0, 2).scale, 2);
});

test("the camera stops at the edges and centres a world smaller than the view", () => {
  const corner = { x: 0, y: 500, width: 200, height: 100 };
  assert.deepEqual(frame(view, world, corner, 0, 2), { scale: 2, x: 28, y: -628 });
  assert.deepEqual(frame(view, world, { x: 0, y: 0, ...world }, 100, 1), { scale: 0.75, x: 125, y: 75 });
});
