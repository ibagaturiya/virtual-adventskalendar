// Map doors: an embedded Yandex map (works in Russia without a VPN) with one
// pin per place and the list under it. Tap a place to zoom the map to it.
import { useLayoutEffect, useRef, useState } from "react";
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

// Exhibitions running in Moscow in December 2026, for the artist.
// Dates from Eurotraveler (29.11.2026) and Правила жизни (08.12.2026).
const ART: Spot[] = [
  {
    name: "«Лев Бакст»",
    address: "Третьяковская галерея, Лаврушинский пер., 12",
    at: [55.74136, 37.62021],
    note: {
      de: "bis 18.4. · Retrospektive: Bilder, Grafik, Kostüme für Diaghilews Ballets Russes, Stoffentwürfe",
      en: "until 18 Apr · Retrospective: paintings, graphics, costumes for Diaghilev’s Ballets Russes, fabric designs",
      es: "hasta el 18/4 · Retrospectiva: pintura, gráfica, vestuario para los Ballets Rusos, diseños textiles",
      gsw: "bis 18.4. · Retrospektive: Bilder, Grafik, Kostüm für d Ballets Russes, Stoffentwürf",
      ru: "до 18.04 · Ретроспектива: живопись, графика, костюмы к «Русским сезонам», эскизы тканей",
      fr: "jusqu’au 18/4 · Rétrospective : peinture, dessin, costumes pour les Ballets russes, tissus",
    },
  },
  {
    name: "«Маркиза де Помпадур. Триумф рококо»",
    address: "ГМИИ им. Пушкина, Волхонка, 12",
    at: [55.74728, 37.60542],
    note: {
      de: "bis 14.3. · Französisches Rokoko: Boucher, Van Loo, Zeichnungen, Tapisserien",
      en: "until 14 Mar · French rococo: Boucher, Van Loo, drawings, tapestries",
      es: "hasta el 14/3 · Rococó francés: Boucher, Van Loo, dibujos, tapices",
      gsw: "bis 14.3. · Französischs Rokoko: Boucher, Van Loo, Zeichnige, Tapisserie",
      ru: "до 14.03 · Французское рококо: Буше, Ван Лоо, рисунки, шпалеры",
      fr: "jusqu’au 14/3 · Rococo français : Boucher, Van Loo, dessins, tapisseries",
    },
  },
  {
    name: "«Гюстав Файе и русские коллекционеры»",
    address: "ГМИИ им. Пушкина, Волхонка, 14",
    at: [55.74642, 37.60421],
    note: {
      de: "bis 28.2. · Gauguin, Pastelle von Redon, Matisse, van Goghs «Arena in Arles»",
      en: "until 28 Feb · Gauguin, Redon pastels, Matisse, Van Gogh’s Arena at Arles",
      es: "hasta el 28/2 · Gauguin, pasteles de Redon, Matisse, la Arena de Arlés de Van Gogh",
      gsw: "bis 28.2. · Gauguin, Pastell vom Redon, Matisse, em van Gogh sini «Arena in Arles»",
      ru: "до 28.02 · Гоген, пастели Редона, Матисс, «Арена в Арле» Ван Гога",
      fr: "jusqu’au 28/2 · Gauguin, pastels de Redon, Matisse, Les Arènes d’Arles de Van Gogh",
    },
  },
  {
    name: "«Вещи, идолы, бананы. 20 000 лет скульптуры»",
    address: "ГЭС-2, Болотная наб., 15",
    at: [55.74268, 37.61285],
    note: {
      de: "bis 4.4. · 20 000 Jahre Skulptur: von Venusfiguren bis Bernini, Louise Bourgeois, Cattelan",
      en: "until 4 Apr · 20,000 years of sculpture: from Venus figurines to Bernini, Louise Bourgeois, Cattelan",
      es: "hasta el 4/4 · 20 000 años de escultura: de las Venus a Bernini, Louise Bourgeois, Cattelan",
      gsw: "bis 4.4. · 20 000 Jahr Skulptur: vo Venusfigure bis Bernini, Louise Bourgeois, Cattelan",
      ru: "до 04.04 · 20 000 лет скульптуры: от палеолитических Венер до Бернини, Буржуа, Каттелана",
      fr: "jusqu’au 4/4 · 20 000 ans de sculpture : des Vénus à Bernini, Louise Bourgeois, Cattelan",
    },
  },
  {
    name: "«Врубель. Рождение нового искусства»",
    address: "Музей декоративного искусства, Делегатская, 3",
    at: [55.77449, 37.61054],
    note: {
      de: "bis 17.2. · Vrubels Keramik, Skulptur und ein Majolika-Kamin",
      en: "until 17 Feb · Vrubel’s ceramics, sculpture and a majolica fireplace",
      es: "hasta el 17/2 · Cerámica, escultura y una chimenea de mayólica de Vrúbel",
      gsw: "bis 17.2. · Em Vrubel sini Keramik, Skulptur und es Majolika-Cheminée",
      ru: "до 17.02 · Керамика, скульптура и майоликовый камин Врубеля",
      fr: "jusqu’au 17/2 · Céramiques, sculptures et cheminée en majolique de Vroubel",
    },
  },
  {
    name: "«Кандинский и Скрябин. Слышать цвет и видеть звук»",
    address: "Медиацентр «Зарядье», Варварка, 6",
    at: [55.75112, 37.63128],
    note: {
      de: "bis 20.5. · Farbe und Musik, Synästhesie, mit Kandinskys «Improvisation Nr. 20»",
      en: "until 20 May · Colour and music, synaesthesia, with Kandinsky’s Improvisation No. 20",
      es: "hasta el 20/5 · Color y música, sinestesia, con la Improvisación n.º 20 de Kandinsky",
      gsw: "bis 20.5. · Farb und Musig, Synästhesie, mit em Kandinsky sinere «Improvisation Nr. 20»",
      ru: "до 20.05 · Цвет и музыка, синестезия, «Импровизация №20» Кандинского",
      fr: "jusqu’au 20/5 · Couleur et musique, synesthésie, avec l’Improvisation n° 20 de Kandinsky",
    },
  },
  {
    name: "«Русский стиль»",
    address: "Третьяковка на Кадашёвской наб., 12",
    at: [55.74297, 37.61875],
    note: {
      de: "ab 15.12. · Neorussischer Stil um 1900: Vrubel, Gontscharowa, Roerich",
      en: "from 15 Dec · Neo-Russian style around 1900: Vrubel, Goncharova, Roerich",
      es: "desde el 15/12 · Estilo neorruso hacia 1900: Vrúbel, Goncharova, Roerich",
      gsw: "ab 15.12. · Neurussische Stil um 1900: Vrubel, Gontscharowa, Roerich",
      ru: "с 15.12 · Неорусский стиль около 1900: Врубель, Гончарова, Рерих",
      fr: "dès le 15/12 · Style néo-russe vers 1900 : Vroubel, Gontcharova, Roerich",
    },
  },
];

const ART_HEADING: Record<Lang, string> = {
  de: "Ausstellungen in Moskau im Dezember",
  en: "Exhibitions in Moscow this December",
  es: "Exposiciones en Moscú este diciembre",
  gsw: "Usstellige z Moskau im Dezämber",
  ru: "Выставки Москвы в декабре",
  fr: "Expositions à Moscou en décembre",
};

// Second-hand, vintage and handmade ateliers: small, independent, not too
// pricey (no malls). T—Ж (Apr 2026), РИАМО (May 2026), RUSSPASS (Dec 2025).
// Second-hand shops move often: check their Telegram before going.
const STYLE: Spot[] = [
  {
    name: "Чарити Шоп",
    address: "Новокузнецкая, 1, стр. 1",
    at: [55.7403, 37.63005],
    note: {
      de: "Vintage, Second-Hand und rund 40 lokale Designer, günstig, ein Teil geht an Wohltätigkeit",
      en: "Vintage, second-hand and about 40 local designers, cheap, part goes to charity",
      es: "Vintage, segunda mano y unos 40 diseñadores locales, barato, parte va a beneficencia",
      gsw: "Vintage, Second-Hand und öppe 40 lokali Designer, günschtig, en Teil gaht a Wohltätigkeit",
      ru: "Винтаж, секонд-хенд и около 40 локальных дизайнеров, недорого, часть идёт на благотворительность",
      fr: "Vintage, seconde main et une quarantaine de créateurs locaux, pas cher, une part va aux œuvres",
    },
  },
  {
    name: "Ассорти",
    address: "Б. Трёхсвятительский пер., 2/1, стр. 7",
    at: [55.75468, 37.64551],
    note: {
      de: "Günstiger, gut ausgesuchter Second-Hand",
      en: "Cheap, well-curated second-hand",
      es: "Segunda mano barata y bien escogida",
      gsw: "Günschtige, guet uusgsuechte Second-Hand",
      ru: "Недорогой, хорошо отобранный секонд-хенд",
      fr: "Seconde main pas chère et bien choisie",
    },
  },
  {
    name: "Фрик Фрак",
    address: "Шаболовка, 25, корп. 1",
    at: [55.7226, 37.61184],
    note: {
      de: "Vintage der 50er–90er, rund 12 000 Teile, Hilfe beim Styling",
      en: "Vintage from the 50s–90s, about 12,000 pieces, styling help",
      es: "Vintage de los 50 a los 90, unas 12 000 prendas, ayuda de estilismo",
      gsw: "Vintage vo de 50er bis 90er, öppe 12 000 Stück, Hilf bim Styling",
      ru: "Винтаж 1950–90-х, около 12 000 вещей, помогут со стилем",
      fr: "Vintage des années 50 à 90, environ 12 000 pièces, conseils de style",
    },
  },
  {
    name: "Mix and Match Vintage",
    address: "Милютинский пер., 18, стр. 4",
    at: [55.76436, 37.63293],
    note: {
      de: "Europäisches Vintage der 70er–80er: Seide, Tweed, Kaschmir, nur bar",
      en: "European 70s–80s vintage: silk, tweed, cashmere, cash only",
      es: "Vintage europeo de los 70–80: seda, tweed, cachemira, solo efectivo",
      gsw: "Europäischs Vintage vo de 70er–80er: Siide, Tweed, Kaschmir, nur bar",
      ru: "Европейский винтаж 70–80-х: шёлк, твид, кашемир, только наличные",
      fr: "Vintage européen des années 70–80 : soie, tweed, cachemire, espèces uniquement",
    },
  },
  {
    name: "Strogo Vintage",
    address: "Сытинский пер., 8/2",
    at: [55.76438, 37.60161],
    note: {
      de: "Europäisches Design der 80er–90er: Jil Sander, Prada, Max Mara",
      en: "European 80s–90s design: Jil Sander, Prada, Max Mara",
      es: "Diseño europeo de los 80–90: Jil Sander, Prada, Max Mara",
      gsw: "Europäischs Design vo de 80er–90er: Jil Sander, Prada, Max Mara",
      ru: "Европейский дизайн 80–90-х: Jil Sander, Prada, Max Mara",
      fr: "Design européen des années 80–90 : Jil Sander, Prada, Max Mara",
    },
  },
  {
    name: "Slóve Space",
    address: "Кривоколенный пер., 14, стр. 1",
    at: [55.7623, 37.63706],
    note: {
      de: "Über 15 Vintage-Marken, lokale Designer und Kunst unter einem Dach, schöne Taschen",
      en: "15+ vintage brands, local designers and art under one roof, lovely bags",
      es: "Más de 15 marcas vintage, diseñadores locales y arte, bolsos bonitos",
      gsw: "Über 15 Vintage-Marke, lokali Designer und Kunscht unter eim Dach, schöni Täsche",
      ru: "Больше 15 винтажных брендов, локальные дизайнеры и искусство, красивые сумки",
      fr: "Plus de 15 marques vintage, créateurs locaux et art, jolis sacs",
    },
  },
  {
    name: "Click-Boutique",
    address: "Б. Дмитровка, 32, стр. 1",
    at: [55.76553, 37.6109],
    note: {
      de: "Alles handgemacht von russischen Kunsthandwerkern: Schmuck, Taschen, Strick",
      en: "All handmade by Russian craftspeople: jewellery, bags, knitwear",
      es: "Todo hecho a mano por artesanos rusos: joyas, bolsos, punto",
      gsw: "Alles handgmacht vo russische Handwerker: Schmuck, Täsche, Gstrickts",
      ru: "Всё ручной работы от российских мастеров: украшения, сумки, трикотаж",
      fr: "Tout fait main par des artisans russes : bijoux, sacs, tricots",
    },
  },
];

const STYLE_HEADING: Record<Lang, string> = {
  de: "Second-Hand, Vintage und Ateliers in Moskau",
  en: "Second-hand, vintage and ateliers in Moscow",
  es: "Segunda mano, vintage y talleres en Moscú",
  gsw: "Second-Hand, Vintage und Ateliers z Moskau",
  ru: "Секонд-хенд, винтаж и мастерские Москвы",
  fr: "Seconde main, vintage et ateliers à Moscou",
};

// What the card says before the map: a small nudge and a button.
const TEASE: Record<string, Record<Lang, [string, string]>> = {
  chocolate: {
    de: ["Aber wenn du dich mal verwöhnen lassen willst …", "Zeig mir, wo"],
    en: ["But if you’d like to be treated for once …", "Show me where"],
    es: ["Pero si un día quieres que te mimen …", "Muéstrame dónde"],
    gsw: ["Aber wenn du dich mal wotsch la verwöhne …", "Zeig mer wo"],
    ru: ["Но если хочется, чтобы тебя побаловали …", "Покажи где"],
    fr: ["Mais si tu veux te faire gâter pour une fois …", "Montre-moi où"],
  },
  style: {
    de: ["Und wenn du Lust auf Stöbern hast …", "Zeig mir Läden"],
    en: ["And if you feel like browsing …", "Show me shops"],
    es: ["Y si te apetece curiosear …", "Muéstrame tiendas"],
    gsw: ["Und wenn du Luscht häsch zum Stöbere …", "Zeig mer Läde"],
    ru: ["А если захочется побродить по магазинам …", "Покажи места"],
    fr: ["Et si tu as envie de chiner …", "Montre-moi les boutiques"],
  },
  art: {
    de: ["Und wenn du mal Inspiration brauchst …", "Zeig mir Ausstellungen"],
    en: ["And if you need some inspiration …", "Show me exhibitions"],
    es: ["Y si necesitas inspiración …", "Muéstrame exposiciones"],
    gsw: ["Und wenn du mal Inspiration bruuchsch …", "Zeig mer Usstellige"],
    ru: ["А если нужно вдохновение …", "Покажи выставки"],
    fr: ["Et si tu as besoin d’inspiration …", "Montre-moi les expositions"],
  },
};

type PlaceSet = { heading: Record<Lang, string>; spots: Spot[]; source: string };
export const SETS = {
  chocolate: { heading: CHOCOLATE_HEADING, spots: CHOCOLATE, source: "Afisha Daily · T—Ж" },
  art: { heading: ART_HEADING, spots: ART, source: "Eurotraveler · Правила жизни" },
  style: { heading: STYLE_HEADING, spots: STYLE, source: "T—Ж · РИАМО · RUSSPASS" },
} satisfies Record<string, PlaceSet>;
export type SetName = keyof typeof SETS;

// Web-map maths: how far north a latitude sits on the flat map.
const mercY = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));

const mapUrl = (spots: Spot[], focus: number | null, w: number, h: number) => {
  const pins = spots.map((s) => `${s.at[1]},${s.at[0]}`).join("~");
  // Whole set: centred on its pins, at the closest zoom where all of them fit
  // inside the map's real size (with room for the pin heads and controls).
  const lats = spots.map((s) => s.at[0]);
  const lons = spots.map((s) => s.at[1]);
  const north = Math.max(...lats), south = Math.min(...lats);
  const east = Math.max(...lons), west = Math.min(...lons);
  const roomW = Math.max(100, w - 120); // zoom buttons on the right, margin on the left
  const roomH = Math.max(100, h - 90); // pin heads stick up ~40px, logo strip at the bottom
  const zoomW = Math.log2((360 * roomW) / (256 * Math.max(east - west, 1e-4)));
  const zoomH = Math.log2((2 * Math.PI * roomH) / (256 * Math.max(mercY(north) - mercY(south), 1e-6)));
  const fit = Math.max(9, Math.min(16, Math.floor(Math.min(zoomW, zoomH))));
  const [lat, lon] = focus === null ? [(north + south) / 2, (east + west) / 2] : spots[focus].at;
  const zoom = focus !== null ? 16 : fit;
  return `https://yandex.ru/map-widget/v1/?ll=${lon},${lat}&z=${zoom}&lang=${lang === "ru" ? "ru_RU" : "en_US"}&pt=${pins}`;
};
const openIn = (s: Spot) =>
  `https://yandex.ru/maps/213/moscow/?text=${encodeURIComponent(`${s.name}, ${s.address}`)}`;

export function Places({ set }: { set: SetName }) {
  const { heading, spots, source }: PlaceSet = SETS[set];
  const [focus, setFocus] = useState<number | null>(null);
  const [shown, setShown] = useState(false);
  // The map's size on screen decides the zoom.
  const mapRef = useRef<HTMLIFrameElement>(null);
  const [size, setSize] = useState({ w: 600, h: 340 });
  useLayoutEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const measure = () =>
      setSize((old) => (old.w === el.clientWidth && old.h === el.clientHeight ? old : { w: el.clientWidth, h: el.clientHeight }));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [shown]);
  if (!shown) {
    const [line, cta] = TEASE[set][lang];
    return (
      <div className="tease">
        <p className="surprise-text">{line}</p>
        <button className="button ghost" onClick={() => setShown(true)}>{cta} →</button>
      </div>
    );
  }
  return (
    <div className="choco">
      <h3 className="choco-title">{heading[lang]}</h3>
      <iframe ref={mapRef} className="choco-map" src={mapUrl(spots, focus, size.w, size.h)} title={heading[lang]} allowFullScreen />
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
