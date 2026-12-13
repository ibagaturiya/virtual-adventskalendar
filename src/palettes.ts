// Every page colour, by name, with its paper colour (tints the phone's
// browser bar). The colours themselves are the [data-palette] blocks in
// styles.css; index.html keeps the same list for the very first paint.
export const PALETTES: Record<string, string> = {
  "mint": "#cfeedd",
  "blush": "#f8d7e1",
  "sky": "#cfe4f8",
  "butter": "#f9eca9",
  "lilac": "#e2d6f8",
  "peach": "#fcd9c1",
  "plum": "#2c1f3a",
  "midnight": "#17223d",
  "espresso": "#2b1f19",
  "sage": "#e3e9dc",
  "aqua": "#c9eeee",
  "sand": "#efe3cf",
  "coral": "#ffd3c9",
  "rose": "#f3c9d9",
  "pistachio": "#e1efc6",
  "forest": "#1d2e25",
  "wine": "#3a1a22",
  "ocean": "#12303a",
};

// Remembers the last ten, so a colour never comes back within ten changes.
const KEY = "advent:palettes";
const MEMORY = 10;

export function nextPalette() {
  let recent: string[] = [];
  try {
    recent = JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    // Unreadable: start fresh.
  }
  const names = Object.keys(PALETTES).filter((n) => !recent.includes(n));
  const pick = names[Math.floor(Math.random() * names.length)];
  try {
    localStorage.setItem(KEY, JSON.stringify([pick, ...recent].slice(0, MEMORY)));
  } catch {
    // Private mode: still changes, just not remembered.
  }
  document.documentElement.setAttribute("data-palette", pick);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", PALETTES[pick]);
}
