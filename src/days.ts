// What is behind each door, 1–31 December. Four kinds:
//   sport      – starts a timer (`breath`: in / hold / out / hold seconds,
//                repeated, 0 skips a step; `sides`: "Seite wechseln" halfway)
//   zusammen   – something we do together
//   kompliment – just for you
//   ankunft    – someone arrives; `arrival` names who (see ARRIVALS in App)
// Only these days have a door; the rest of December has none.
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

export const DAYS: Record<number, Challenge> = {
  1: { kind: "kompliment", title: "Die kreativste Künstlerin", text: "Du bist eine unglaublich kreative Künstlerin." },
  2: { kind: "sport", title: "Meditation", text: "Setz dich bequem hin, Augen zu, und folge dem Kreis: langsam ein, langsam aus.", seconds: 300, breath: [5, 0, 5, 0] },
  4: { kind: "sport", title: "Kniebeugen", text: "Vier Sekunden runter, vier hoch. Knie zeigen in Richtung der Zehen.", seconds: 60 },
  5: { kind: "kompliment", title: "Der beste Rat", text: "Du gibst immer den besten Rat." },
  6: { kind: "sport", title: "Handstand", text: "Nikolaus steht Kopf! Hände eine Handbreit vor der Wand, Füße die Wand hochlaufen. Einfacher: Füße auf einen Stuhl.", seconds: 30 },
  7: { kind: "zusammen", title: "Ruf uns an!", text: "Ruf uns heute an – wir machen am Telefon etwas zusammen." },
  9: { kind: "sport", title: "Dehnen", text: "Einmal durch den ganzen Körper: Nacken, Schultern, Rücken, Hüfte, Beine. Langsam, ohne zu wippen.", seconds: 300 },
  10: { kind: "kompliment", title: "Die beste heiße Schokolade", text: "Niemand macht so eine gute heiße Schokolade wie du." },
  12: { kind: "zusammen", title: "Brettspiel", text: "Heute Abend spielen wir ein Brettspiel. Du darfst aussuchen." },
  14: { kind: "sport", title: "Autogenes Training", text: "Zehn Minuten nur für dich: hinlegen, Augen zu, schwer und warm werden.", seconds: 600 },
  15: { kind: "ankunft", title: "Gleb kommt!", text: "Gleb ist auf dem Weg nach Hause.", arrival: "Gleb" },
  17: { kind: "kompliment", title: "Die besten Massagen", text: "Du bist unsere Massage-Expertin." },
  19: { kind: "zusammen", title: "Wald & Schnee", text: "Lass uns heute mit den Hunden in den Wald gehen – in den Schnee." },
  22: { kind: "kompliment", title: "Der beste Geschmack", text: "Kleidung, Farben – du hast einfach Stil und den besten Geschmack." },
  24: { kind: "kompliment", title: "Unser Herz", text: "Frohe Weihnachten! Ohne dich würde diese Familie auseinanderfallen." },
  25: { kind: "zusammen", title: "Küche zu!", text: "Heute kochst du nicht. Den ganzen Tag. Wir kümmern uns." },
  27: { kind: "ankunft", title: "Ivan kommt!", text: "Ivan ist da – oder fast.", arrival: "Ivan" },
  28: { kind: "zusammen", title: "Liebesfilm", text: "Heute Abend: Decke, Sofa, ein Liebesfilm. Taschentücher bereitlegen." },
  29: { kind: "ankunft", title: "Eloïse kommt!", text: "Heute Abend kommt Eloïse.", arrival: "Eloïse" },
};

// The days that have a door, in order.
export const DOOR_DAYS = Object.keys(DAYS).map(Number);
