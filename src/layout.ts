// Fits all doors into the space they are given, without scrolling.
//
// The grid holds the 31 days plus the open/close-all door (0). It tries every
// column/row count, keeps those that come out as an exact rectangle once some
// doors are drawn 2×2, and picks the one with the largest doors. The order is
// a seeded shuffle, so the same seed gives the same arrangement.

export const GAP = 10;
const ALL_DOOR = 0;
const CELLS = 32;

// Which days get to be big, in order, when the rectangle needs big doors.
const BIG_PRIORITY = [24, 31, 6, 15, 27, 29, 1, 19];

export type Layout = {
  cols: number;
  rows: number;
  cell: number;
  order: number[];
  big: Set<number>;
};

function random(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Places the doors the way CSS `grid-auto-flow: dense` does and reports
// whether they fill `cols` columns with no holes.
function fills(order: number[], cols: number, big: Set<number>) {
  const taken: boolean[][] = [];
  const free = (r: number, c: number) => !taken[r]?.[c];
  for (const day of order) {
    const span = big.has(day) ? 2 : 1;
    for (let r = 0, placed = false; !placed; r++) {
      for (let c = 0; c + span <= cols && !placed; c++) {
        if (!free(r, c) || !free(r, c + span - 1) || !free(r + span - 1, c) || !free(r + span - 1, c + span - 1)) continue;
        for (let dr = 0; dr < span; dr++)
          for (let dc = 0; dc < span; dc++) (taken[r + dr] ??= [])[c + dc] = true;
        placed = true;
      }
    }
  }
  return taken.every((row) => row.filter(Boolean).length === cols);
}

export function planLayout(width: number, height: number, seed: number): Layout {
  const rand = random(seed);
  const options: { cols: number; rows: number; cell: number; bigs: number }[] = [];
  for (let cols = 3; cols <= 16; cols++) {
    for (let rows = 2; rows <= 16; rows++) {
      const extra = cols * rows - CELLS; // each big door adds 3 cells
      if (extra < 0 || extra % 3 || extra / 3 > BIG_PRIORITY.length) continue;
      const cell = Math.min((width - GAP * (cols - 1)) / cols, (height - GAP * (rows - 1)) / rows);
      options.push({ cols, rows, cell: Math.floor(cell), bigs: extra / 3 });
    }
  }
  // Biggest doors first, but among options within 10% of the biggest, prefer
  // about three big doors: it looks more like a real calendar.
  const best = Math.max(...options.map((o) => o.cell));
  const score = (o: (typeof options)[number]) => (o.cell >= best * 0.9 ? 1e6 - Math.abs(o.bigs - 3) * 1e3 : 0) + o.cell;
  options.sort((a, b) => score(b) - score(a));

  const days = [ALL_DOOR, ...Array.from({ length: 31 }, (_, i) => i + 1)];
  for (const { cols, rows, cell, bigs } of options) {
    const big = new Set(BIG_PRIORITY.slice(0, bigs));
    for (let attempt = 0; attempt < 200; attempt++) {
      const order = [...days];
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      if (bigs === 0 || fills(order, cols, big)) return { cols, rows, cell, order, big };
    }
  }
  // Never expected; a plain 4×8 grid in day order.
  const cell = Math.floor(Math.min((width - GAP * 3) / 4, (height - GAP * 7) / 8));
  return { cols: 4, rows: 8, cell, order: days, big: new Set() };
}
