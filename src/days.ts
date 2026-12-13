// What is behind each door: your own lines, nothing invented. Four kinds:
//   sport      – starts a timer if it has `seconds` (`breath`: in / hold /
//                out / hold seconds, repeated; `sides`: switch halfway)
//   zusammen   – something we do together
//   kompliment – just for you
//   ankunft    – someone arrives; `arrival` names who (see ARRIVALS in App)
// Each door is a December date, 13 to 31, and opens from that day on.
// Arrivals sit on the day the person lands.
export type Kind = "sport" | "zusammen" | "kompliment" | "ankunft";

export type Challenge = {
  kind: Kind;
  title: string;
  text?: string;
  seconds?: number;
  breath?: [number, number, number, number];
  sides?: boolean;
  arrival?: string;
  audio?: string; // file in public/, played along with the timer
  video?: string; // file in public/, plays in the door instead of the timer
  source?: { by: string; url: string }; // credit for someone else's video
  map?: import("./Places").SetName; // a Yandex map of places (see Places.tsx)
  wheel?: "movies" | "food"; // spin wheel; the choices per language live in i18n
};

// Keyed by the December date painted on the door.
export const DAYS: Record<number, Challenge> = {
  13: { kind: "kompliment", title: "Du machst die beste heiße Schokolade", map: "chocolate" },
  14: { kind: "sport", title: "Handstand", seconds: 60 },
  15: { kind: "zusammen", title: "Lass uns ein Brettspiel spielen" },
  16: { kind: "ankunft", title: "Gleb kommt", arrival: "Gleb" },
  17: { kind: "kompliment", title: "Du hast immer einen guten Rat" },
  18: {
    kind: "sport",
    title: "Dehnen",
    seconds: 992,
    video: "dehnen.mp4",
    source: { by: "Mady Morrison", url: "https://www.youtube.com/watch?v=g_tea8ZNk5A" },
  },
  19: { kind: "zusammen", title: "Lass uns einen Liebesfilm schauen", wheel: "movies" },
  20: { kind: "kompliment", title: "Stilvoll\u00a0– guter Geschmack bei Kleidung und Farben", map: "style" },
  21: { kind: "sport", title: "Meditation", seconds: 900, breath: [5, 0, 5, 0] },
  22: { kind: "zusammen", title: "Lass uns heute mit den Hunden in den Wald gehen\u00a0– in den Schnee?" },
  23: { kind: "kompliment", title: "Du hältst unsere Familie zusammen" },
  24: { kind: "kompliment", title: "Massage-Expertin" },
  25: { kind: "kompliment", title: "Du bist eine großartige, kreative Künstlerin", map: "art" },
  26: { kind: "sport", title: "Ruf uns an\u00a0– wir machen am Telefon etwas zusammen" },
  27: { kind: "ankunft", title: "Ivan kommt", arrival: "Ivan" },
  28: { kind: "zusammen", title: "Du kochst heute den ganzen Tag nicht", text: "Savva, Gleb, Papa und Ivan kochen\u00a0– du probierst nur.", wheel: "food" },
  29: { kind: "ankunft", title: "Eloïse kommt", arrival: "Eloïse" },
  30: { kind: "sport", title: "Beugen", seconds: 900 },
  31: { kind: "sport", title: "Autogenes Training", seconds: 958, audio: "autogenes-training.mp3" },
};
export const DOOR_DAYS = Object.keys(DAYS).map(Number);
