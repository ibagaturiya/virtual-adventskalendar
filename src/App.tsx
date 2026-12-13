import { useEffect, useRef, useState } from "react";
import { BIG, DAYS, KIND_LABEL, shuffledOrder } from "./days";
import { Timer } from "./Timer";

// "?date=2026-12-24" pretends it is that day, for trying the calendar out.
const offset = (() => {
  const param = new URLSearchParams(location.search).get("date");
  const fake = param ? new Date(`${param}T00:00:01`).getTime() : NaN;
  return Number.isNaN(fake) ? 0 : fake - Date.now();
})();
const now = () => new Date(Date.now() + offset);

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
  const clear = () => {
    localStorage.setItem(key, "[]");
    setOpened([]);
  };
  return [opened, open, clear] as const;
}

export function App() {
  const time = useClock();
  const season = seasonOf(time);
  const target = new Date(season + 1, 0, 1);
  const newYear = time >= target;
  const [opened, open, closeAll] = useStoredList(`advent:${season}`);
  const [done, markDone] = useStoredList(`advent:done:${season}`);
  const [order] = useState(shuffledOrder);
  const [shown, setShown] = useState<number | null>(null);
  const [burst, setBurst] = useState<number | null>(null);
  const [toast, setToast] = useState<{ day: number; text: string } | null>(null);

  const unlocked = (day: number) => time >= new Date(season, 11, day);
  const isToday = (day: number) =>
    time.getMonth() === 11 && time.getDate() === day && time.getFullYear() === season;

  const clickDoor = (day: number) => {
    if (opened.includes(day)) return setShown(day);
    if (!unlocked(day)) {
      const days = Math.ceil((new Date(season, 11, day).getTime() - time.getTime()) / 864e5);
      setToast({ day, text: days === 1 ? "Morgen ist es so weit." : `Noch ${days} Tage Geduld.` });
      return;
    }
    open(day);
    setBurst(day);
    setTimeout(() => setShown(day), 750);
  };

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  return (
    <>
      <Snow />
      <main>
        <header className="hero">
          <h1 className="wordmark">
            {/* The title doubles as the way to swing every door shut again. */}
            <button onClick={closeAll} title="Alle Türchen schließen">
              Maschas Adventskalender 2027
            </button>
          </h1>
          {newYear ? (
            <p className="hello">Frohes neues Jahr {target.getFullYear()}! 🎉</p>
          ) : (
            <Countdown ms={target.getTime() - time.getTime()} year={target.getFullYear()} />
          )}
          <p className="progress">
            {opened.length} von 31 Türchen geöffnet
          </p>

        </header>

        <section className="doors" aria-label="Türchen">
          {order.map((day, i) => {
            const isOpen = opened.includes(day);
            const state = isOpen ? "open" : unlocked(day) ? "ready" : "locked";
            return (
              <button
                key={day}
                className={`door kind-${DAYS[day - 1].kind} pebble-${(day % 4) + 1}${BIG.has(day) ? " big" : ""}${isToday(day) ? " today" : ""}`}
                data-state={state}
                data-shake={toast?.day === day ? toast.text : undefined}
                style={{ "--i": i } as React.CSSProperties}
                onClick={() => clickDoor(day)}
                aria-label={`Türchen ${day}${state === "locked" ? ", noch verschlossen" : ""}`}
              >
                <span className="door-inside">
                  {isOpen && (
                    <span className="door-challenge">
                      <span className="door-title">{DAYS[day - 1].title}</span>
                      <span className="door-meta">{tileMeta(day, done.includes(day), season, time)}</span>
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
      </main>

      {toast && <div className="toast" role="status">{toast.text}</div>}
      <Surprise day={shown} time={time} season={season} onClose={() => setShown(null)} onFinish={(d) => !done.includes(d) && markDone(d)} />
    </>
  );
}

function Countdown({ ms, year }: { ms: number; year: number }) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const parts: [number, string][] = [
    [Math.floor(s / 86400), "Tage"],
    [Math.floor(s / 3600) % 24, "Std"],
    [Math.floor(s / 60) % 60, "Min"],
    [s % 60, "Sek"],
  ];
  return (
    <div className="countdown" aria-label={`Noch ${parts[0][0]} Tage bis Neujahr`}>
      <div className="countdown-row">
        {parts.map(([value, label], i) => (
          <div className={`chip pebble-${i + 1}`} key={label}>
            <span key={value} className="chip-value">{String(value).padStart(2, "0")}</span>
            <span className="chip-label">{label}</span>
          </div>
        ))}
      </div>
      <p className="countdown-caption">bis Neujahr {year}</p>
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
  if (!since && ms <= 0) return <div className="arrival here">{name} ist da!</div>;
  const parts: [number, string][] = [
    [Math.floor(s / 86400), "T"],
    [Math.floor(s / 3600) % 24, "Std"],
    [Math.floor(s / 60) % 60, "Min"],
    [s % 60, "Sek"],
  ];
  // Warms from stone to clay over the last 30 days; the text flips light once dark enough.
  const near = since ? 0 : Math.max(0, Math.min(1, 1 - ms / (30 * 864e5)));
  const heat = near * near; // gentle at first, deep in the last days
  return (
    <div
      className={`arrival${heat > 0.55 ? " hot" : ""}`}
      style={{ "--heat": `${Math.round(heat * 100)}%` } as React.CSSProperties}
    >
      <span className="arrival-name">{since ? `${name} ist zu Hause seit` : `${name} kommt in`}</span>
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
  s < 60 ? `${s} Sek` : s % 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} Min` : `${s / 60} Min`;

function tileMeta(day: number, isDone: boolean, season: number, time: Date) {
  const c = DAYS[day - 1];
  if (c.kind === "ankunft" && c.arrival) {
    const a = ARRIVALS.find((x) => x.name === c.arrival)!;
    const s = Math.floor(arrivalMs(a, season, time) / 1000);
    if (s <= 0) return `${a.name} ist da!`;
    const hms = [Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
    return <span className="door-countdown">{s >= 86400 && `${Math.floor(s / 86400)}T `}{hms}</span>;
  }
  if (isDone) return c.kind === "zusammen" ? "✓ abgemacht" : "✓ geschafft";
  return c.kind === "sport" && c.seconds ? duration(c.seconds) : KIND_LABEL[c.kind];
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
  useEffect(() => {
    setStarted(false);
    if (day) ref.current?.showModal();
    else ref.current?.close();
  }, [day]);
  const c = day ? DAYS[day - 1] : null;
  return (
    <dialog
      ref={ref}
      className="surprise"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && !started && onClose()}
    >
      {c && day && (
        <div className="surprise-card">
          {started ? (
            <Timer challenge={c} onFinish={() => onFinish(day)} onCancel={onClose} />
          ) : (
            <>
              <p className="surprise-day">
                {day}. Dezember · <span className={`kind-tag kind-${c.kind}`}>{KIND_LABEL[c.kind]}</span>
              </p>
              <h2 className="surprise-title">{c.title}</h2>
              <p className="surprise-text">{c.text}</p>
              {c.kind === "ankunft" && c.arrival && (() => {
                const a = ARRIVALS.find((x) => x.name === c.arrival)!;
                return <Arrival name={a.name} ms={arrivalMs(a, season, time)} />;
              })()}
              {c.kind === "sport" && c.seconds ? (
                <>
                  <p className="surprise-meta">
                    {duration(c.seconds)}
                    {c.breath && " · Atemkreis"}
                    {c.sides && " · beide Seiten"}
                  </p>
                  <button className="button" onClick={() => setStarted(true)} autoFocus>
                    Los geht’s
                  </button>
                </>
              ) : (
                <button
                  className="button"
                  autoFocus
                  onClick={() => {
                    if (c.kind === "zusammen") onFinish(day);
                    onClose();
                  }}
                >
                  {c.kind === "zusammen" ? "Abgemacht!" : c.kind === "kompliment" ? "Danke ♥" : "Juhu!"}
                </button>
              )}
            </>
          )}
          <button className="surprise-close" onClick={onClose} aria-label="Schließen">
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
