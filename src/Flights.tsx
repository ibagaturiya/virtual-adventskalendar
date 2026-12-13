// Flights of whoever is coming, shown in their arrival door. Times are the
// airports' local times (Zürich and Belgrade +01:00, Istanbul and Moscow +03:00).
// No booking codes or full names here: the page may be public.
import { lang, type Lang } from "./i18n";

type Leg = { no: string; from: string; to: string; dep: string; arr: string };

export const FLIGHTS: Record<string, Leg[]> = {
  Gleb: [
    { no: "PC 950", from: "ZRH", to: "SAW", dep: "2026-12-15T14:50+01:00", arr: "2026-12-15T19:45+03:00" },
    { no: "VF 277", from: "SAW", to: "VKO", dep: "2026-12-16T00:45+03:00", arr: "2026-12-16T05:00+03:00" },
  ],
  Ivan: [
    { no: "JU 333", from: "ZRH", to: "BEG", dep: "2026-12-26T15:05+01:00", arr: "2026-12-26T16:50+01:00" },
    { no: "JU 138", from: "BEG", to: "SVO", dep: "2026-12-26T21:50+01:00", arr: "2026-12-27T03:05+03:00" },
  ],
  Eloïse: [
    { no: "JU 331", from: "ZRH", to: "BEG", dep: "2026-12-29T09:30+01:00", arr: "2026-12-29T11:15+01:00" },
    { no: "JU 134", from: "BEG", to: "SVO", dep: "2026-12-29T18:25+01:00", arr: "2026-12-29T23:40+03:00" },
  ],
};

const CITY: Record<string, Record<Lang, string>> = {
  ZRH: { de: "Zürich", en: "Zurich", es: "Zúrich", gsw: "Züri", ru: "Цюрих", fr: "Zurich" },
  SAW: { de: "Istanbul", en: "Istanbul", es: "Estambul", gsw: "Istanbul", ru: "Стамбул", fr: "Istanbul" },
  BEG: { de: "Belgrad", en: "Belgrade", es: "Belgrado", gsw: "Belgrad", ru: "Белград", fr: "Belgrade" },
  VKO: { de: "Moskau", en: "Moscow", es: "Moscú", gsw: "Moskau", ru: "Москва", fr: "Moscou" },
  SVO: { de: "Moskau", en: "Moscow", es: "Moscú", gsw: "Moskau", ru: "Москва", fr: "Moscou" },
};

const WORDS: Record<Lang, { planned: string; air: string; landed: string; change: string; hours: string; byPlan: string; live: string }> = {
  de: { planned: "geplant", air: "in der Luft", landed: "gelandet", change: "Umstieg in", hours: "Std", byPlan: "Status laut Flugplan", live: "Live-Status" },
  en: { planned: "scheduled", air: "in the air", landed: "landed", change: "Layover in", hours: "h", byPlan: "Status by timetable", live: "Live status" },
  es: { planned: "programado", air: "en el aire", landed: "aterrizó", change: "Escala en", hours: "h", byPlan: "Estado según horario", live: "Estado en vivo" },
  gsw: { planned: "plant", air: "i de Luft", landed: "glandet", change: "Umstiig in", hours: "Std", byPlan: "Status nach Flugplan", live: "Live-Status" },
  ru: { planned: "ожидается", air: "в воздухе", landed: "приземлился", change: "Пересадка в", hours: "ч", byPlan: "Статус по расписанию", live: "Онлайн-статус" },
  fr: { planned: "prévu", air: "en vol", landed: "atterri", change: "Correspondance à", hours: "h", byPlan: "Statut selon l’horaire", live: "Statut en direct" },
};

// "2026-12-15T14:50+01:00" → "14:50" and "15.12." (the airport's own clock).
const clock = (iso: string) => iso.slice(11, 16);
const day = (iso: string) => `${iso.slice(8, 10)}.${iso.slice(5, 7)}.`;
const live = (no: string) => `https://www.flightradar24.com/data/flights/${no.replace(" ", "").toLowerCase()}`;

export function Flights({ who, time }: { who: string; time: Date }) {
  const legs = FLIGHTS[who];
  if (!legs) return null;
  const w = WORDS[lang];
  const now = time.getTime();
  return (
    <div className="flights">
      {legs.map((leg, i) => {
        const dep = Date.parse(leg.dep);
        const arr = Date.parse(leg.arr);
        const [status, cls] = now >= arr ? [w.landed, "landed"] : now >= dep ? [w.air, "air"] : [w.planned, "planned"];
        const prev = legs[i - 1];
        const wait = prev ? Math.round((dep - Date.parse(prev.arr)) / 36e5) : 0;
        return (
          <div key={leg.no}>
            {prev && (
              <p className="flight-change">
                {w.change} {CITY[leg.from][lang]} · {wait} {w.hours}
              </p>
            )}
            <div className="flight">
              <span className="flight-no">{leg.no}</span>
              <span className="flight-route">
                <b>{clock(leg.dep)}</b> {CITY[leg.from][lang]} {leg.from}
                <span className="flight-arrow">→</span>
                <b>{clock(leg.arr)}</b> {CITY[leg.to][lang]} {leg.to}
              </span>
              <span className="flight-day">{day(leg.dep)}</span>
              <span className={`flight-status ${cls}`}>{status}</span>
              <a className="flight-live" href={live(leg.no)} target="_blank" rel="noreferrer">{w.live} ↗</a>
            </div>
          </div>
        );
      })}
      <p className="flight-note">{w.byPlan}</p>
    </div>
  );
}
