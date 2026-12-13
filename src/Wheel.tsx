import { useLayoutEffect, useRef, useState } from "react";
import { T } from "./i18n";
import { recipe } from "./recipes";

const FILLS = ["var(--paper)", "var(--stone)", "var(--line)"];
const R = 96;
const at = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return `${(r * Math.sin(a)).toFixed(2)} ${(-r * Math.cos(a)).toFixed(2)}`;
};

// Long names go on two lines, split at the space nearest the middle.
const lines = (title: string) => {
  if (title.length <= 13) return [title];
  const mid = title.length / 2;
  const spaces = [...title.matchAll(/ /g)].map((m) => m.index!);
  if (!spaces.length) return [title];
  const at = spaces.reduce((a, b) => (Math.abs(b - mid) < Math.abs(a - mid) ? b : a));
  return [title.slice(0, at), title.slice(at + 1)];
};
const ROOM = 70; // from just outside the hub (r 16) to inside the rim (r 90)
// First guess from the length (bold Futura is about 0.62em a letter), so it fits even before measuring.
const guess = (rows: string[]) => Math.min(11, ROOM / (Math.max(...rows.map((r) => r.length)) * 0.62));

// A wheel of fortune: spin it, and the slice under the pointer is the pick.
export function Wheel({ items, recipes }: { items: string[]; recipes?: boolean }) {
  const [reading, setReading] = useState(false);
  const [turn, setTurn] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [spinning, setSpinning] = useState(false);
  const seg = 360 / items.length;

  // Every name fits between the hub and the rim: shrink any that is too long.
  const svgRef = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    // Then measure for real, once fonts are in and the dialog is on screen.
    let alive = true;
    const fit = () =>
      svgRef.current?.querySelectorAll("text").forEach((t) => {
        const size = Number(t.getAttribute("font-size"));
        const widest = Math.max(...[...t.querySelectorAll("tspan")].map((s) => s.getComputedTextLength()));
        if (widest > ROOM) t.setAttribute("font-size", String((size * ROOM) / widest));
      });
    document.fonts.ready.then(() => requestAnimationFrame(() => alive && fit()));
    return () => {
      alive = false;
    };
  }, [items, reading]);

  const spin = () => {
    if (spinning) return;
    const i = Math.floor(Math.random() * items.length);
    const aim = i * seg + seg * (0.2 + Math.random() * 0.6); // somewhere inside slice i
    const rest = (((-aim - turn) % 360) + 360) % 360;
    setTurn(turn + 360 * 5 + rest);
    setPick(i);
    setSpinning(true);
    navigator.vibrate?.(30);
  };

  if (reading && pick !== null) {
    const r = recipe(pick);
    return (
      <div className="recipe">
        <h3 className="recipe-title">{items[pick]}</h3>
        <p className="surprise-meta">{r.time}</p>
        <h4>{T.ingredients}</h4>
        <ul>{r.ingredients.map((x) => <li key={x}>{x}</li>)}</ul>
        <h4>{T.method}</h4>
        <ol>{r.steps.map((x) => <li key={x}>{x}</li>)}</ol>
        <button className="button ghost" onClick={() => setReading(false)}>← {T.backToWheel}</button>
      </div>
    );
  }

  return (
    <div className="wheel">
      <button className="wheel-dial" onClick={spin} aria-label={T.spin}>
        <svg
          ref={svgRef}
          viewBox="-100 -100 200 200"
          style={{ transform: `rotate(${turn}deg)` }}
          onTransitionEnd={() => {
            setSpinning(false);
            navigator.vibrate?.([60, 40, 60]);
          }}
          aria-hidden="true"
        >
          {items.map((title, i) => {
            const a0 = i * seg;
            const mid = a0 + seg / 2;
            return (
              <g key={i}>
                <path
                  d={`M0 0 L${at(a0)} A${R} ${R} 0 0 1 ${at(a0 + seg)} Z`}
                  fill={FILLS[i % 3]}
                  stroke="var(--ink)"
                  strokeWidth="1.5"
                />
                <text
                  transform={`rotate(${mid - 90}) translate(53 0)`}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={guess(lines(title)).toFixed(2)}
                >
                  {lines(title).map((row, r, all) => (
                    <tspan key={r} x="0" dy={r === 0 ? `${-(all.length - 1) * 0.55}em` : "1.1em"}>
                      {row}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}
          <circle r="10" fill="var(--ink)" />
        </svg>
        <span className="wheel-pointer" />
      </button>
      <p key={spinning ? -1 : pick ?? -2} className="wheel-pick" aria-live="polite">
        {pick === null || spinning ? (
          "\u00a0"
        ) : recipes ? (
          <button className="wheel-recipe-link" onClick={() => setReading(true)}>
            {items[pick]} <small>{T.recipe} ›</small>
          </button>
        ) : (
          items[pick]
        )}
      </p>
      <button className="button ghost" onClick={spin} disabled={spinning}>
        {pick === null ? T.spin : T.spinAgain}
      </button>
    </div>
  );
}
