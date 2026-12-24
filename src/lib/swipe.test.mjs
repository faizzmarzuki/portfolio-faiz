import assert from "node:assert/strict";
import { test } from "node:test";
import { createSwipe } from "./swipe.ts";

test("one trackpad swipe moves one desktop, momentum included", () => {
  const swipe = createSwipe();
  const steps = Array.from({ length: 40 }, (_, i) => swipe(25, 2, i * 16));
  assert.deepEqual(steps.filter(Boolean), [1]);
  assert.equal(swipe(-80, 0, 2000), -1); // A new gesture after a pause, the other way.
});

test("scrolling down the page never swipes", () => {
  const swipe = createSwipe();
  for (let i = 0; i < 40; i++) assert.equal(swipe(8, 40, i * 16), 0);
});
