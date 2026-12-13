import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { DAYS, DOOR_DAYS } from "./days";
import { GAP, planLayout } from "./layout";
import { LANGS, T, lang, nameOf, setLang, textOf, titleOf, type Lang } from "./i18n";
import { nextPalette } from "./palettes";
import { Timer } from "./Timer";
import { Wheel } from "./Wheel";
import { Places } from "./Places";
import { Flights } from "./Flights";

// "?date=2026-12-24" pretends it is that day, for trying the calendar out.
const offset = (() => {
  const param = new URLSearchParams(location.search).get("date");
  const fake = param ? new Date(`${param}T00:00:01`).getTime() : NaN;
  return Number.isNaN(fake) ? 0 : fake - Date.now();
})();
const now = () => new Date(Date.now() + offset);
// "?dev" opens every door (for trying things out); without it the dates rule.
const DEV = new URLSearchParams(location.search).has("dev");
// "?dev-date-tester" adds a slider to step through the days and see each one as she will.
const TESTER = new URLSearchParams(location.search).has("dev-date-tester");
// The tester keeps its own doors, fresh on every load, and never touches hers.
const STORE = TESTER ? "advent:tester" : "advent";
if (TESTER) Object.keys(localStorage).filter((k) => k.startsWith("advent:tester")).forEach((k) => localStorage.removeItem(k));

function useClock() {
  const [time, setTime] = useState(now);
  useEffect(() => {
    const id = setInterval(() => setTime(now()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

// January still belongs to the December before it.
const seasonOf = (d: Date) => (d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear());

function useStoredList(key: string) {
  const [opened, setOpened] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? "[]");
    } catch {
      return [];
    }
  });
  const open = (day: number) =>
    setOpened((list) => {
      const next = [...list, day];
      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  const set = (next: number[]) => {
    localStorage.setItem(key, JSON.stringify(next));
    setOpened(next);
  };
  return [opened, open, set] as const;
}

export function App() {
  const clock = useClock();
  const season = seasonOf(clock);
  // Tester: same time of day, but on the December day picked with the slider (32 = 1 January).
  const [testDay, setTestDay] = useState(() => (clock.getMonth() === 11 ? clock.getDate() : 12));
  const time = useMemo(() => {
    if (!TESTER) return clock;
    const t = new Date(clock);
    t.setFullYear(season, 11, testDay);
    return t;
  }, [clock, season, testDay]);
  const target = new Date(season + 1, 0, 1);
  const newYear = time >= target;
  const [opened, open, setOpened] = useStoredList(`${STORE}:dates:${season}`);
  const [done, markDone] = useStoredList(`${STORE}:dates-done:${season}`);
  const newSeed = () => (Math.random() * 2 ** 32) >>> 0;
  const [seed, setSeed] = useState(newSeed);
  const [, setLangState] = useState(lang);

  // The doors get exactly the space left under the header.
  const areaRef = useRef<HTMLDivElement>(null);
  const [area, setArea] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = areaRef.current!;
    const measure = () => setArea({ w: Math.floor(el.clientWidth), h: Math.floor(el.clientHeight) });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const layout = useMemo(() => (area.w ? planLayout(area.w, area.h, seed, DOOR_DAYS) : null), [area.w, area.h, seed]);
  const [shown, setShown] = useState<number | null>(null);
  const [burst, setBurst] = useState<number | null>(null);

  // Which December day it is: 0 before December, 32 once it's January.
  const todayN = time.getFullYear() > season ? 32 : time.getMonth() === 11 ? time.getDate() : 0;
  const when = (day: number) => (day < todayN ? "past" : day === todayN ? "today" : "future");
  // A door opens from its December date on.
  const canOpen = (day: number) => DEV || day <= todayN;
  const [shake, setShake] = useState<number | null>(null);
  const clickDoor = (day: number) => {
    if (opened.includes(day) && canOpen(day)) return setShown(day);
    if (!canOpen(day)) {
      setShake(day);
      setTimeout(() => setShake((d) => (d === day ? null : d)), 2200);
      return;
    }
    open(day);
    setBurst(day);
    setTimeout(() => setShown(day), 750);
  };

  // The extra door: closes every door if any is open, else opens the days
  // that have been. Today's door is always hers to open by hand.
  const openCount = DOOR_DAYS.filter((d) => opened.includes(d) && canOpen(d)).length;
  const anyOpen = openCount > 0;
  const toggleAll = () =>
    setOpened(anyOpen ? [] : DOOR_DAYS.filter((d) => (DEV ? true : d < todayN)));

  return (
    <>
      <Snow />
      <main className={TESTER ? "with-tester" : undefined}>
        <header className="hero">
          <h1 className="wordmark">
            {/* The title shuffles the doors and picks a new colour. */}
            <button
              onClick={() => {
                setSeed(newSeed());
                nextPalette();
              }}
              title={T.shuffle}
            >
              {T.title}
            </button>
          </h1>
          {newYear ? (
            <p className="hello">{T.happyNewYear(target.getFullYear())}</p>
          ) : (
            <Countdown ms={target.getTime() - time.getTime()} year={target.getFullYear()} />
          )}
          <div className="hero-foot">
          <p className="progress">
            {shake
              ? T.locked(shake)
              : T.progress(openCount, DOOR_DAYS.length)}
          </p>
          <select
            className="lang"
            value={lang}
            aria-label="Sprache / Language"
            onChange={(e) => {
              setLang(e.target.value as Lang);
              setLangState(e.target.value as Lang);
            }}
          >
            {Object.entries(LANGS).map(([code, name]) => (
              <option key={code} value={code}>{name}</option>
            ))}
          </select>
          </div>

        </header>

        <div className="doors-area" ref={areaRef}>
        {layout && (
        <section
          key={seed}
          className="doors"
          aria-label="Türchen"
          style={{
            gridTemplateColumns: `repeat(${layout.cols}, ${layout.cell}px)`,
            gridTemplateRows: `repeat(${layout.rows}, ${layout.cell}px)`,
            gap: GAP,
          }}
        >
          {layout.doors.map(({ day, x, y, w, h }, i) => {
            const place = { gridColumn: `${x + 1} / span ${w}`, gridRow: `${y + 1} / span ${h}`, "--i": i } as React.CSSProperties;
            const big = w >= 2 && h >= 2;
            if (day === 0)
              return (
                <button
                  key="all"
                  className="door door-all pebble-2"
                  data-state="ready"
                  style={place}
                  onClick={toggleAll}
                  aria-label={anyOpen ? T.closeAll : T.openAll}
                >
                  <span className="door-leaf">
                    <span className="door-all-label">{anyOpen ? T.closeAll : T.openAll}</span>
                  </span>
                </button>
              );
            const isOpen = opened.includes(day) && canOpen(day);
            const today = when(day) === "today";
            return (
              <button
                key={day}
                className={`door kind-${DAYS[day].kind} pebble-${(day % 4) + 1}${big ? " big" : ""}${today ? " today" : ""}`}
                data-state={isOpen ? "open" : canOpen(day) ? "ready" : "locked"}
                data-when={when(day)}
                data-shake={shake === day || undefined}
                style={place}
                onClick={() => clickDoor(day)}
                onContextMenu={(e) => {
                  // Right click (long press on phones) closes an open door again.
                  if (!isOpen) return;
                  e.preventDefault();
                  setOpened(opened.filter((d) => d !== day));
                }}
                aria-label={isOpen ? titleOf(day) : T.door(day)}
              >
                <span className="door-inside">
                  {isOpen && (
                    <span className="door-challenge">
                      <FitText text={titleOf(day)} size={`${w}x${h}x${layout.cell}`} />
                      {tileMeta(day, done.includes(day), season, time)}
                    </span>
                  )}
                </span>
                <span className="door-leaf">
                  <span className="door-number">{day}</span>
                </span>
                {burst === day && <Burst onDone={() => setBurst(null)} />}
              </button>
            );
          })}
        </section>
        )}
        </div>
      </main>

      {TESTER && (
        <label className="tester">
          <span>Tester</span>
          <input type="range" min={12} max={32} value={testDay} onChange={(e) => setTestDay(+e.target.value)} />
          <b>{testDay > 31 ? "1. Jan" : `${testDay}. Dez`}</b>
        </label>
      )}
      <Surprise day={shown} time={time} season={season} onClose={() => setShown(null)} onFinish={(d) => !done.includes(d) && markDone(d)} />
    </>
  );
}

function Countdown({ ms, year }: { ms: number; year: number }) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const parts: [number, string][] = [
    [Math.floor(s / 86400), T.units[0]],
    [Math.floor(s / 3600) % 24, T.units[1]],
    [Math.floor(s / 60) % 60, T.units[2]],
    [s % 60, T.units[3]],
  ];
  return (
    <div className="countdown">
      <div className="countdown-row">
        {parts.map(([value, label], i) => (
          <div className={`chip pebble-${i + 1}`} key={label}>
            <span key={value} className="chip-value">{String(value).padStart(2, "0")}</span>
            <span className="chip-label">{label}</span>
          </div>
        ))}
      </div>
      <p className="countdown-caption">{T.untilNewYear(year)}</p>
    </div>
  );
}

// Who is coming, and when (Moscow time = UTC+3, no daylight saving).
// `since` counts up instead of down.
const ARRIVALS = [
  { name: "Savva", at: "2010-09-11T00:00", since: true },
  { name: "Gleb", at: "12-16T05:00" },
  { name: "Ivan", at: "12-27T03:05" },
  { name: "Eloïse", at: "12-29T23:40" },
];

const arrivalMs = (a: (typeof ARRIVALS)[number], season: number, time: Date) =>
  Date.parse(`${a.since ? "" : `${season}-`}${a.at}:00+03:00`) - time.getTime();

function Arrival({ name, ms, since }: { name: string; ms: number; since?: boolean }) {
  const s = Math.floor(Math.abs(ms) / 1000);
  if (!since && ms <= 0) return <div className="arrival here">{T.isHere(name)}</div>;
  const parts: [number, string][] = [
    [Math.floor(s / 86400), T.dayShort],
    [Math.floor(s / 3600) % 24, T.units[1]],
    [Math.floor(s / 60) % 60, T.units[2]],
    [s % 60, T.units[3]],
  ];
  // Warms from stone to clay over the last 30 days; the text flips light once dark enough.
  const near = since ? 0 : Math.max(0, Math.min(1, 1 - ms / (30 * 864e5)));
  const heat = near * near; // gentle at first, deep in the last days
  return (
    <div
      className={`arrival${heat > 0.55 ? " hot" : ""}`}
      style={{ "--heat": `${Math.round(heat * 100)}%` } as React.CSSProperties}
    >
      <span className="arrival-name">{since ? `${name} ist zu Hause seit` : T.comesIn(name)}</span>
      <span className="arrival-time">
        {parts.map(([n, unit], i) => (
          <span key={unit}>
            {i ? String(n).padStart(2, "0") : n}
            <small>{unit}</small>
          </span>
        ))}
      </span>
    </div>
  );
}

const duration = (s: number) =>
  s < 60 ? `${s} ${T.sec}` : s % 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} ${T.min}` : `${s / 60} ${T.min}`;

function tileMeta(day: number, isDone: boolean, season: number, time: Date) {
  const c = DAYS[day];
  if (c.kind === "ankunft" && c.arrival) {
    const a = ARRIVALS.find((x) => x.name === c.arrival)!;
    const s = Math.floor(arrivalMs(a, season, time) / 1000);
    if (s <= 0) return T.isHere(nameOf(a.name));
    const hms = [Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
    return <span className="door-meta door-countdown">{s >= 86400 && `${Math.floor(s / 86400)}${T.dayShort} `}{hms}</span>;
  }
  if (isDone) return <span className="door-meta">✓</span>;
  return c.seconds ? <span className="door-meta">{c.audio && <svg className="sound-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" /></svg>}{duration(c.seconds)}</span> : null;
}

// Largest font size at which the whole line fits its door, never cut off.
function FitText({ text, size }: { text: string; size: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const box = el.closest(".door-inside")!;
    const wrap = el.parentElement!;
    let px = Math.min(30, Math.floor(box.clientWidth / 4.5));
    const fits = () => wrap.scrollHeight <= box.clientHeight * 0.84 && el.scrollWidth <= el.clientWidth;
    for (el.style.fontSize = `${px}px`; px > 8 && !fits(); px--) el.style.fontSize = `${px - 1}px`;
  }, [text, size]);
  return <span ref={ref} className="door-title">{text}</span>;
}

function Surprise({ day, time, season, onClose, onFinish }: {
  day: number | null;
  time: Date;
  season: number;
  onClose: () => void;
  onFinish: (day: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [started, setStarted] = useState(false);
  const audio = useRef<HTMLAudioElement>(undefined);
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    setStarted(false);
    if (day) ref.current?.showModal();
    else ref.current?.close();
  }, [day]);
  const c = day ? DAYS[day] : null;
  return (
    <dialog
      ref={ref}
      className="surprise"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && !started && onClose()}
    >
      {c && day && (
        <div className="surprise-card">
          {c.video && (
            <video
              ref={video}
              className="surprise-video"
              src={import.meta.env.BASE_URL + c.video}
              hidden={!started}
              controls
              playsInline
              preload="metadata"
              onEnded={() => onFinish(day)}
            />
          )}
          {c.source && started && (
            <a className="surprise-source" href={c.source.url} target="_blank" rel="noreferrer">
              {T.videoBy(c.source.by)} · YouTube
            </a>
          )}
          {started && c.video ? null : started ? (
            <Timer challenge={{ ...c, title: titleOf(day) }} audio={audio.current} onFinish={() => onFinish(day)} onCancel={onClose} />
          ) : (
            <>
              <h2 className="surprise-title">{titleOf(day)}</h2>
              {textOf(day) && <p className="surprise-text">{textOf(day)}</p>}
              {c.map && <Places set={c.map} />}
              {c.wheel && <Wheel key={c.wheel} items={T[c.wheel]} recipes={c.wheel === "food"} />}
              {(c.audio || c.video) && <p className="sound-hint"><svg className="sound-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" /></svg>{T.soundOn}</p>}
              {c.kind === "ankunft" && c.arrival && (() => {
                const a = ARRIVALS.find((x) => x.name === c.arrival)!;
                return (
                  <>
                    <Arrival name={nameOf(a.name)} ms={arrivalMs(a, season, time)} />
                    <Flights who={a.name} time={time} />
                  </>
                );
              })()}
              {c.kind === "sport" && c.seconds ? (
                <>
                  <p className="surprise-meta">
                    {duration(c.seconds)}
                    {c.source && ` · ${T.videoBy(c.source.by)}`}
                    {c.breath && ` · ${T.breath}`}
                    {c.sides && ` · ${T.sides}`}
                  </p>
                  <button
                    className="button"
                    autoFocus
                    onClick={() => {
                      // Started inside the tap, so phones allow the sound.
                      audio.current = c.audio ? new Audio(import.meta.env.BASE_URL + c.audio) : undefined;
                      audio.current?.play();
                      video.current?.play();
                      setStarted(true);
                    }}
                  >
                    {T.start}
                  </button>
                </>
              ) : (
                <button
                  className="button"
                  autoFocus
                  onClick={() => {
                    if (c.kind === "zusammen" || c.kind === "sport") onFinish(day);
                    onClose();
                  }}
                >
                  {c.kind === "kompliment" ? T.thanks : c.kind === "ankunft" ? T.yay : T.deal}
                </button>
              )}
            </>
          )}
          <button className="surprise-close" onClick={onClose} aria-label={T.close}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
      )}
    </dialog>
  );
}

function Burst({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const id = setTimeout(onDone, 1200);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <span className="burst" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <i key={i} style={{ "--a": `${i * 36}deg` } as React.CSSProperties} />
      ))}
    </span>
  );
}

function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <i
          key={i}
          style={
            {
              "--x": `${(i * 37) % 100}vw`,
              "--d": `${9 + (i % 7) * 2}s`,
              "--delay": `${-(i * 1.7)}s`,
              "--s": `${4 + (i % 4) * 2}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
