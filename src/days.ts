// What is behind each door, 1–31 December. Four kinds:
//   sport      – starts a timer (`breath`: in / hold / out / hold seconds,
//                repeated, 0 skips a step; `sides`: "Seite wechseln" halfway)
//   zusammen   – something we do together
//   kompliment – just for you
//   ankunft    – someone arrives; `arrival` names who (see ARRIVALS in App)
// Days marked "Füller" are placeholders until we have something better.
export type Kind = "sport" | "zusammen" | "kompliment" | "ankunft";

export type Challenge = {
  kind: Kind;
  title: string;
  text: string;
  seconds?: number;
  breath?: [number, number, number, number];
  sides?: boolean;
  arrival?: string;
};

export const KIND_LABEL: Record<Kind, string> = {
  sport: "Sport",
  zusammen: "Zusammen",
  kompliment: "Für dich",
  ankunft: "Ankunft",
};

export const DAYS: Challenge[] = [
  /* 1 */ { kind: "kompliment", title: "Künstlerin", text: "Du bist eine unglaublich kreative Künstlerin. Alles, was du anfasst, wird schöner." },
  /* 2 */ { kind: "sport", title: "Meditation", text: "Setz dich bequem hin, Augen zu, und folge dem Kreis: langsam ein, langsam aus.", seconds: 300, breath: [5, 0, 5, 0] },
  /* 3 Füller */ { kind: "sport", title: "Box-Atmung", text: "Ein, halten, aus, halten – je vier Sekunden.", seconds: 96, breath: [4, 4, 4, 4] },
  /* 4 */ { kind: "sport", title: "Kniebeugen", text: "Vier Sekunden runter, vier hoch. Knie zeigen in Richtung der Zehen.", seconds: 60 },
  /* 5 */ { kind: "kompliment", title: "Guter Rat", text: "Du hast immer einen guten Rat. Wer mit dir redet, geht klüger wieder weg." },
  /* 6 */ { kind: "sport", title: "Handstand", text: "Nikolaus steht Kopf! Hände eine Handbreit vor der Wand, Füße die Wand hochlaufen. Einfacher: Füße auf einen Stuhl.", seconds: 30 },
  /* 7 */ { kind: "zusammen", title: "Ruf uns an!", text: "Ruf uns heute an – wir machen am Telefon etwas zusammen." },
  /* 8 Füller */ { kind: "sport", title: "Herabschauender Hund", text: "Hände und Füße am Boden, Po zur Decke. Fersen sinken lassen, Kopf locker.", seconds: 45 },
  /* 9 */ { kind: "sport", title: "Dehnen", text: "Einmal durch den ganzen Körper: Nacken, Schultern, Rücken, Hüfte, Beine. Langsam, ohne zu wippen.", seconds: 300 },
  /* 10 */ { kind: "kompliment", title: "Heiße Schokolade", text: "Niemand macht so eine heiße Schokolade wie du. Niemand." },
  /* 11 Füller */ { kind: "sport", title: "Wandsitz", text: "Rücken an die Wand, Knie im rechten Winkel. Als säßest du auf einem unsichtbaren Stuhl.", seconds: 45 },
  /* 12 */ { kind: "zusammen", title: "Brettspiel", text: "Heute Abend spielen wir ein Brettspiel. Du darfst aussuchen." },
  /* 13 Füller */ { kind: "sport", title: "Baum", text: "Ein Fuß an die Innenseite des anderen Beins, Hände vor der Brust. Blick auf einen festen Punkt.", seconds: 60, sides: true },
  /* 14 */ { kind: "sport", title: "Autogenes Training", text: "Zehn Minuten nur für dich: hinlegen, Augen zu, schwer und warm werden.", seconds: 600 },
  /* 15 */ { kind: "ankunft", title: "Gleb kommt!", text: "Gleb ist auf dem Weg nach Hause.", arrival: "Gleb" },
  /* 16 Füller */ { kind: "sport", title: "Kerzenblick", text: "Schau ruhig in eine Kerzenflamme. Gedanken kommen und gehen lassen.", seconds: 120 },
  /* 17 */ { kind: "kompliment", title: "Massage-Expertin", text: "Deine Massagen sind legendär. Offiziell: Expertin." },
  /* 18 Füller */ { kind: "sport", title: "Krieger II", text: "Weiter Ausfallschritt, vorderes Knie gebeugt, Arme lang zur Seite. Blick über die vordere Hand.", seconds: 60, sides: true },
  /* 19 */ { kind: "zusammen", title: "Wald & Schnee", text: "Lass uns heute mit den Hunden in den Wald gehen – in den Schnee." },
  /* 20 Füller */ { kind: "sport", title: "4-7-8 Atmung", text: "Vier ein, sieben halten, acht aus. Die Einschlaf-Atmung.", seconds: 76, breath: [4, 7, 8, 0] },
  /* 21 Füller */ { kind: "sport", title: "Sonnengruß", text: "Wintersonnenwende – ab morgen wird es heller. Drei langsame Sonnengrüße.", seconds: 180 },
  /* 22 */ { kind: "kompliment", title: "Stil", text: "Du hast so einen guten Geschmack – bei Kleidung und bei Farben. Immer." },
  /* 23 Füller */ { kind: "sport", title: "Beine an die Wand", text: "Rücken auf den Boden, Beine die Wand hoch. Einfach liegen und atmen.", seconds: 180 },
  /* 24 */ { kind: "kompliment", title: "Unser Herz", text: "Frohe Weihnachten! Ohne dich würde diese Familie auseinanderfallen. Danke, dass du uns zusammenhältst." },
  /* 25 */ { kind: "zusammen", title: "Küche zu!", text: "Heute kochst du nicht. Den ganzen Tag. Wir kümmern uns." },
  /* 26 Füller */ { kind: "sport", title: "Drehsitz", text: "Aufrecht sitzen, zur Seite drehen, mit jeder Ausatmung etwas weiter.", seconds: 60, sides: true },
  /* 27 */ { kind: "ankunft", title: "Ivan kommt!", text: "Ivan ist da – oder fast.", arrival: "Ivan" },
  /* 28 */ { kind: "zusammen", title: "Liebesfilm", text: "Heute Abend: Decke, Sofa, ein Liebesfilm. Taschentücher bereitlegen." },
  /* 29 */ { kind: "ankunft", title: "Eloïse kommt!", text: "Heute Abend kommt Eloïse.", arrival: "Eloïse" },
  /* 30 Füller */ { kind: "sport", title: "Stille Minute", text: "Augen zu. Zähle alle Geräusche, die du hörst.", seconds: 60 },
  /* 31 */ { kind: "sport", title: "Handstand-Finale", text: "Silvester! Frei oder an der Wand – zeig dem alten Jahr die Fußsohlen.", seconds: 60 },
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
