// One challenge behind each door, 1–31 December. Every one starts a timer.
// `breath`: seconds for in / hold / out / hold, repeated (0 skips a step).
// `sides`: the timer calls "Seite wechseln" halfway.
export type Challenge = {
  title: string;
  text: string;
  seconds: number;
  breath?: [number, number, number, number];
  sides?: boolean;
};

export const DAYS: Challenge[] = [
  { title: "Ankommen", text: "Setz dich bequem hin und folge dem Kreis: langsam ein, langsam aus.", seconds: 64, breath: [4, 0, 4, 0] },
  { title: "Unterarmstütz", text: "Ellbogen unter die Schultern, Körper wie ein Brett. Bauch fest, weiteratmen.", seconds: 30 },
  { title: "Baum", text: "Ein Fuß an die Innenseite des anderen Beins, Hände vor der Brust. Blick auf einen festen Punkt.", seconds: 60, sides: true },
  { title: "Box-Atmung", text: "Ein, halten, aus, halten – je vier Sekunden. So beruhigen sich Navy Seals.", seconds: 96, breath: [4, 4, 4, 4] },
  { title: "Wandsitz", text: "Rücken an die Wand, Knie im rechten Winkel. Als säßest du auf einem unsichtbaren Stuhl.", seconds: 45 },
  { title: "Handstand an der Wand", text: "Nikolaus steht Kopf! Hände eine Handbreit vor der Wand, Füße die Wand hochlaufen. Einfacher: Füße auf einen Stuhl.", seconds: 30 },
  { title: "Herabschauender Hund", text: "Hände und Füße am Boden, Po zur Decke. Fersen sinken lassen, Kopf locker.", seconds: 45 },
  { title: "Langsame Kniebeugen", text: "Vier Sekunden runter, vier hoch. Knie zeigen in Richtung der Zehen.", seconds: 60 },
  { title: "4-7-8 Atmung", text: "Vier ein, sieben halten, acht aus. Die Einschlaf-Atmung.", seconds: 76, breath: [4, 7, 8, 0] },
  { title: "Krieger II", text: "Weiter Ausfallschritt, vorderes Knie gebeugt, Arme lang zur Seite. Blick über die vordere Hand.", seconds: 60, sides: true },
  { title: "Einbeinstand, Augen zu", text: "Auf einem Bein stehen und die Augen schließen. Schwieriger als es klingt.", seconds: 60, sides: true },
  { title: "Hampelmann", text: "Springen, Arme hoch, Beine auseinander – und zurück. Warm wird’s garantiert.", seconds: 45 },
  { title: "Kerzenblick", text: "Lucia-Tag. Schau ruhig in eine Kerzenflamme. Gedanken kommen und gehen lassen.", seconds: 120 },
  { title: "Kindhaltung", text: "Knie auseinander, Po auf die Fersen, Stirn zum Boden, Arme lang nach vorn.", seconds: 60 },
  { title: "Seitstütz", text: "Auf einem Unterarm, Hüfte hoch, Körper eine Linie.", seconds: 40, sides: true },
  { title: "Wechselatmung", text: "Rechtes Nasenloch zu, links ein. Wechseln, rechts aus. Und wieder zurück.", seconds: 120, breath: [4, 0, 4, 0] },
  { title: "Krähe", text: "Hocke, Hände auf den Boden, Knie an die Oberarme, Gewicht nach vorn. Ein Kissen vor dem Gesicht hilft.", seconds: 30 },
  { title: "Taube", text: "Ein Bein angewinkelt vor dir, das andere lang nach hinten. Tief in die Hüfte atmen.", seconds: 90, sides: true },
  { title: "Stille Minute", text: "Augen zu. Zähle alle Geräusche, die du hörst.", seconds: 60 },
  { title: "Brücke", text: "Rückenlage, Füße aufgestellt, Becken hoch. Schultern bleiben am Boden.", seconds: 45 },
  { title: "Sonnengruß", text: "Wintersonnenwende – ab morgen wird es heller. Drei langsame Sonnengrüße.", seconds: 180 },
  { title: "Hohlkörper", text: "Rückenlage, Arme und Beine lang und knapp über dem Boden. Lendenwirbel drückt in den Boden.", seconds: 30 },
  { title: "Nacken lösen", text: "Ohr Richtung Schulter sinken lassen, die andere Schulter schwer machen.", seconds: 60, sides: true },
  { title: "Dankbarkeits-Atmung", text: "Frohe Weihnachten! Mit jedem Ausatmen: ein Mensch, dem du dankbar bist.", seconds: 120, breath: [5, 0, 5, 0] },
  { title: "Drehsitz", text: "Nach dem Festessen: aufrecht sitzen, zur Seite drehen, mit jeder Ausatmung etwas weiter.", seconds: 60, sides: true },
  { title: "Beine an die Wand", text: "Zweiter Feiertag. Rücken auf den Boden, Beine die Wand hoch. Offiziell nichts tun.", seconds: 180 },
  { title: "Liegestütze", text: "So viele saubere Liegestütze wie möglich. Auf den Knien zählt auch.", seconds: 60 },
  { title: "Krieger III", text: "Oberkörper und hinteres Bein bilden eine Linie parallel zum Boden.", seconds: 40, sides: true },
  { title: "Delfin", text: "Wie der Hund, nur auf den Unterarmen. Die Vorstufe zum Kopfstand.", seconds: 45 },
  { title: "Kalt duschen", text: "Die letzten 30 Sekunden der Dusche eiskalt. Ruhig weiteratmen.", seconds: 30 },
  { title: "Handstand-Finale", text: "Silvester! Frei oder an der Wand – zeig dem alten Jahr die Fußsohlen.", seconds: 60 },
];

// Doors drawn twice as large.
export const BIG = new Set([6, 24, 31]);

// A known-good order, used if shuffling never finds a gap-free layout.
const ORDER = [
  13, 24, 7, 19, 2, 28, 11, 22, 5, 16, 30, 9, 1, 26, 18, 6, 14, 3, 21, 27, 10,
  17, 29, 4, 31, 23, 12, 8, 20, 15, 25,
];

// Lays the doors out the way CSS `grid-auto-flow: dense` does and reports
// whether they fill a clean rectangle of `cols` columns, with no holes.
function fillsGrid(order: number[], cols: number) {
  const taken: boolean[][] = [];
  const free = (r: number, c: number) => !taken[r]?.[c];
  for (const day of order) {
    const span = BIG.has(day) ? 2 : 1;
    if (span > cols) return false;
    for (let r = 0, placed = false; !placed; r++) {
      for (let c = 0; c + span <= cols && !placed; c++) {
        if (![0, span - 1].every((dr) => [0, span - 1].every((dc) => free(r + dr, c + dc)))) continue;
        for (let dr = 0; dr < span; dr++)
          for (let dc = 0; dc < span; dc++) (taken[r + dr] ??= [])[c + dc] = true;
        placed = true;
      }
    }
  }
  return taken.every((row) => row.filter(Boolean).length === cols);
}

// A new arrangement on every visit that still closes as a rectangle on both
// the desktop (8 columns) and phone (4 columns) grid.
export function shuffledOrder() {
  for (let attempt = 0; attempt < 500; attempt++) {
    const order = [...ORDER];
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (fillsGrid(order, 8) && fillsGrid(order, 4)) return order;
  }
  return ORDER;
}
