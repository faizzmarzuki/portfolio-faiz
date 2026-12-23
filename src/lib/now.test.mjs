// Run: node --test src/lib/now.test.mjs (Node 22.18+)
import assert from "node:assert/strict";
import test from "node:test";
import { nowState } from "./now.ts";

test("status follows the Kuala Lumpur week", () => {
  const at = (day, hour) => nowState(day, hour).state;
  assert.equal(at(1, 9), "At work");
  assert.equal(at(5, 17), "At work");
  assert.equal(at(5, 18), "Around");
  assert.equal(at(3, 20), "Building");
  assert.equal(at(6, 10), "Off the clock");
  assert.equal(at(0, 3), "Asleep");
  assert.equal(at(1, 6), "Asleep");
  assert.equal(at(1, 7), "Around");
});
