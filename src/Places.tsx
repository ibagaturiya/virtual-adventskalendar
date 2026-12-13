// Map doors: an embedded Yandex map (works in Russia without a VPN) with one
// pin per place and the list under it. Tap a place to zoom the map to it.
import { useState } from "react";
import { lang, type Lang } from "./i18n";

type Spot = { name: string; address: string; at: [number, number]; note: Record<Lang, string> };

// Hot chocolate: the best NOT sweet in Moscow (bean-to-bar or ceremonial
// cacao, dark, on water or without milk). Afisha Daily (Oct 2025), T—Ж (Mar 2026).
const CHOCOLATE: Spot[] = [
  {
    name: "Неслучайно 0808",
    address: "Шмитовский пр., 10/7",
    at: [55.75915, 37.55266],
    note: {
      de: "Bean-to-bar, 70 / 80 / 100 %, ganz ohne Milch, dick und herb",
      en: "Bean-to-bar, 70 / 80 / 100 %, no milk at all, thick and tart",
      es: "Bean-to-bar, 70 / 80 / 100 %, sin leche, espeso y amargo",
      gsw: "Bean-to-bar, 70 / 80 / 100 %, ganz ohni Milch, dick und herb",
      ru: "Bean-to-bar, 70 / 80 / 100 %, совсем без молока, густой и терпкий",
      fr: "Bean-to-bar, 70 / 80 / 100 %, sans lait, épais et âpre",
    },
  },
  {
    name: "Foodroom Cacao",
    address: "Рождественский б-р, 1 (Центральный рынок)",
    at: [55.76675, 37.62417],
    note: {
      de: "Eigene Plantage in Ecuador, Zeremonien-Kakao aus 100 % Schokolade",
      en: "Own plantation in Ecuador, ceremonial cacao from 100 % chocolate",
      es: "Plantación propia en Ecuador, cacao ceremonial al 100 %",
      gsw: "Eigeti Plantasche in Ecuador, Zeremonie-Kakao us 100 % Schoggi",
      ru: "Своя плантация в Эквадоре, церемониальное какао на 100 % шоколаде",
      fr: "Plantation en Équateur, cacao cérémoniel 100 %",
    },
  },
  {
    name: "Ахимса",
    address: "Покровка, 27, стр. 1",
    at: [55.76017, 37.64849],
    note: {
      de: "Auf Wasser, ohne Zucker und Milch, dicke heiße Schokolade",
      en: "Made on water, no sugar or milk, thick hot chocolate",
      es: "Con agua, sin azúcar ni leche, chocolate espeso",
      gsw: "Uf Wasser, ohni Zucker und Milch, dicki heissi Schoggi",
      ru: "На воде, без сахара и молока, густой горячий шоколад",
      fr: "À l’eau, sans sucre ni lait, chocolat épais",
    },
  },
  {
    name: "Лицей",
    address: "Остоженка, 30, стр. 1",
    at: [55.73995, 37.59622],
    note: {
      de: "Bean-to-bar-Kakao, herb und streng, dazu dicke heiße Schokolade",
      en: "Bean-to-bar cocoa, tart and austere, plus thick hot chocolate",
      es: "Cacao bean-to-bar, amargo y sobrio, y chocolate espeso",
      gsw: "Bean-to-bar-Kakao, herb und sträng, derzue dicki heissi Schoggi",
      ru: "Bean-to-bar какао, терпкое и строгое, и густой горячий шоколад",
      fr: "Cacao bean-to-bar, âpre et sobre, et chocolat épais",
    },
  },
];

const CHOCOLATE_HEADING: Record<Lang, string> = {
  de: "Die beste nicht süße heiße Schokolade in Moskau",
  en: "Moscow’s best not-sweet hot chocolate",
  es: "El mejor chocolate caliente no dulce de Moscú",
  gsw: "Di bescht nöd-süess heiss Schoggi z Moskau",
  ru: "Лучший несладкий горячий шоколад Москвы",
  fr: "Le meilleur chocolat chaud pas sucré de Moscou",
};

type PlaceSet = { heading: Record<Lang, string>; spots: Spot[]; source: string };
export const SETS = {
  chocolate: { heading: CHOCOLATE_HEADING, spots: CHOCOLATE, source: "Afisha Daily · T—Ж" },
} satisfies Record<string, PlaceSet>;
export type SetName = keyof typeof SETS;

const mapUrl = (spots: Spot[], focus: number | null) => {
  const pins = spots.map((s) => `${s.at[1]},${s.at[0]}`).join("~");
  const [lat, lon] = focus === null ? [55.755, 37.605] : spots[focus].at;
  const zoom = focus === null ? 11 : 16;
  return `https://yandex.ru/map-widget/v1/?ll=${lon},${lat}&z=${zoom}&lang=${lang === "ru" ? "ru_RU" : "en_US"}&pt=${pins}`;
};
const openIn = (s: Spot) =>
  `https://yandex.ru/maps/213/moscow/?text=${encodeURIComponent(`${s.name}, ${s.address}`)}`;

export function Places({ set }: { set: SetName }) {
  const { heading, spots, source }: PlaceSet = SETS[set];
  const [focus, setFocus] = useState<number | null>(null);
  return (
    <div className="choco">
      <h3 className="choco-title">{heading[lang]}</h3>
      <iframe className="choco-map" src={mapUrl(spots, focus)} title={heading[lang]} allowFullScreen />
      <ul className="choco-list">
        {spots.map((s, i) => (
          <li key={s.name}>
            <button
              className={`choco-place${focus === i ? " on" : ""}`}
              onClick={() => setFocus(focus === i ? null : i)}
            >
              <strong>{s.name}</strong> <span>{s.note[lang]}</span>
            </button>
            <a className="choco-address" href={openIn(s)} target="_blank" rel="noreferrer">{s.address} ↗</a>
          </li>
        ))}
      </ul>
      <p className="surprise-source">{source}</p>
    </div>
  );
}
