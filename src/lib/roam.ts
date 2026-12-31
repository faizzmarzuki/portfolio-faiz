export type Spot = { x: number; y: number };

// Room a cursor needs with its speech bubble open.
export const ROOM = { width: 270, height: 130 };

/** A random spot where the bubble fits on screen, clear of the other cursors when there is space. */
export function pickSpot(width: number, height: number, others: Spot[], random = Math.random): Spot {
  let spot = { x: 0, y: 0 };
  for (let tries = 0; tries < 12; tries++) {
    spot = {
      x: 16 + random() * Math.max(0, width - ROOM.width - 32),
      y: 72 + random() * Math.max(0, height - ROOM.height - 160), // Clear of the top buttons and bottom bar.
    };
    const clear = others.every(
      (other) => Math.abs(spot.x - other.x) > ROOM.width || Math.abs(spot.y - other.y) > ROOM.height
    );
    if (clear) break;
  }
  return spot;
}

/** A random line, never the one just said. */
export function pickLine(lines: string[], last: string | null, random = Math.random) {
  const fresh = lines.filter((line) => line !== last);
  return fresh[Math.floor(random() * fresh.length)];
}
