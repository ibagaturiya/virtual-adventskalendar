// What is behind each door: your own lines, nothing invented. Four kinds:
//   sport      – starts a timer if it has `seconds` (`breath`: in / hold /
//                out / hold seconds, repeated; `sides`: switch halfway)
//   zusammen   – something we do together
//   kompliment – just for you
//   ankunft    – someone arrives; `arrival` names who (see ARRIVALS in App)
// The doors carry no numbers and no dates: any one can be opened any time.
export type Kind = "sport" | "zusammen" | "kompliment" | "ankunft";

export type Challenge = {
  kind: Kind;
  title: string;
  text?: string;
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

// Keyed by a door id (1, 2, 3 …), which is never shown.
const LIST: Challenge[] = [
  { kind: "ankunft", title: "Gleb kommt", arrival: "Gleb" },
  { kind: "ankunft", title: "Ivan kommt", arrival: "Ivan" },
  { kind: "ankunft", title: "Eloïse kommt", arrival: "Eloïse" },

  { kind: "sport", title: "Handstand", seconds: 60 },
  { kind: "sport", title: "Meditation", seconds: 900, breath: [5, 0, 5, 0] },
  { kind: "sport", title: "Beugen", seconds: 900 },
  { kind: "sport", title: "Dehnen", seconds: 900 },
  { kind: "sport", title: "Ruf uns an – wir machen am Telefon etwas zusammen" },
  { kind: "sport", title: "Autogenes Training", text: "Video, 10 Minuten", seconds: 600 },

  { kind: "zusammen", title: "Lass uns heute mit den Hunden in den Wald gehen – in den Schnee?" },
  { kind: "zusammen", title: "Lass uns ein Brettspiel spielen" },
  { kind: "zusammen", title: "Lass uns einen Liebesfilm schauen" },
  { kind: "zusammen", title: "Du kochst heute den ganzen Tag nicht" },

  { kind: "kompliment", title: "Du bist eine großartige, kreative Künstlerin" },
  { kind: "kompliment", title: "Du hältst unsere Familie zusammen" },
  { kind: "kompliment", title: "Du hast immer einen guten Rat" },
  { kind: "kompliment", title: "Massage-Expertin" },
  { kind: "kompliment", title: "Stilvoll – guter Geschmack bei Kleidung und Farben" },
  { kind: "kompliment", title: "Du machst die beste heiße Schokolade" },
];

export const DAYS: Record<number, Challenge> = Object.fromEntries(LIST.map((c, i) => [i + 1, c]));
export const DOOR_DAYS = LIST.map((_, i) => i + 1);
