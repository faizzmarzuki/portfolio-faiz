const REST = 160; // ms without a wheel event that ends a gesture, momentum included.
const FAR = 60; // px sideways that count as a swipe.

/** Turns sideways trackpad scrolling into one step per gesture: 1 right, -1 left, 0 not a swipe (yet). */
export function createSwipe() {
  let sum = 0;
  let last = -Infinity;
  let spent = false;
  return (dx: number, dy: number, time: number): -1 | 0 | 1 => {
    if (time - last > REST) {
      sum = 0;
      spent = false;
    }
    last = time;
    if (spent) return 0;
    if (Math.abs(dx) <= Math.abs(dy)) {
      sum = 0;
      return 0;
    }
    sum += dx;
    if (Math.abs(sum) < FAR) return 0;
    spent = true;
    return sum > 0 ? 1 : -1;
  };
}
