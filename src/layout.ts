// Fits all doors into the space they are given, in many different sizes.
//
// The space becomes a fine grid of square cells (about 1.7 per door, shaped
// to the screen), and that rectangle is cut into exactly one piece per door
// (the days plus the open/close-all door, 0) by random straight cuts, like a
// real paper calendar. Same seed, same cut.

export const GAP = 8;

export type Rect = { x: number; y: number; w: number; h: number };
export type Layout = { cols: number; rows: number; cell: number; doors: (Rect & { day: number })[] };

function random(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function planLayout(width: number, height: number, seed: number, dayList: number[]): Layout {
  const rand = random(seed);
  const DOORS = dayList.length + 1;
  const TARGET_CELLS = Math.round(DOORS * 1.7);

  // A grid of square cells with the screen's shape.
  const cols = Math.max(4, Math.round(Math.sqrt((TARGET_CELLS * width) / height)));
  const rows = Math.max(4, Math.ceil(TARGET_CELLS / cols));
  const cell = Math.floor(Math.min((width - GAP * (cols - 1)) / cols, (height - GAP * (rows - 1)) / rows));

  // Cut until there is one piece per door. Bigger pieces are likelier to be cut, and
  // always across their longer side, so no door ends up a thin sliver.
  const rects: Rect[] = [{ x: 0, y: 0, w: cols, h: rows }];
  while (rects.length < DOORS) {
    const weights = rects.map((r) => (r.w * r.h > 1 ? (r.w * r.h) ** 1.6 : 0));
    let pick = rand() * weights.reduce((a, b) => a + b, 0);
    const i = weights.findIndex((wt) => (pick -= wt) < 0);
    const r = rects[i];
    const across = r.w > r.h || (r.w === r.h && rand() < 0.5);
    const len = across ? r.w : r.h;
    const at = 1 + Math.floor(rand() * (len - 1));
    rects.splice(
      i,
      1,
      across ? { ...r, w: at } : { ...r, h: at },
      across ? { ...r, x: r.x + at, w: r.w - at } : { ...r, y: r.y + at, h: r.h - at },
    );
  }

  // Hand out the days at random.
  const days = [0, ...dayList];
  for (let i = days.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [days[i], days[j]] = [days[j], days[i]];
  }
  // The open/close-all door stays small: swap it onto the smallest piece.
  const smallest = rects.reduce((m, r, i) => (r.w * r.h < rects[m].w * rects[m].h ? i : m), 0);
  const zero = days.indexOf(0);
  [days[zero], days[smallest]] = [days[smallest], days[zero]];
  return { cols, rows, cell, doors: rects.map((r, i) => ({ ...r, day: days[i] })) };
}
