import { useState } from "react";
import { T } from "./i18n";

const FILLS = ["var(--paper)", "var(--stone)", "var(--line)"];
const R = 96;
const at = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return `${(r * Math.sin(a)).toFixed(2)} ${(-r * Math.cos(a)).toFixed(2)}`;
};

// A wheel of fortune: spin it, and the slice under the pointer is the pick.
export function Wheel({ items }: { items: string[] }) {
  const [turn, setTurn] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [spinning, setSpinning] = useState(false);
  const seg = 360 / items.length;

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

  return (
    <div className="wheel">
      <button className="wheel-dial" onClick={spin} aria-label={T.spin}>
        <svg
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
            const size = Math.max(6, Math.min(11, 150 / title.length));
            return (
              <g key={i}>
                <path
                  d={`M0 0 L${at(a0)} A${R} ${R} 0 0 1 ${at(a0 + seg)} Z`}
                  fill={FILLS[i % 3]}
                  stroke="var(--ink)"
                  strokeWidth="1.5"
                />
                <text
                  transform={`rotate(${mid - 90}) translate(56 0)`}
                  fontSize={size}
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {title}
                </text>
              </g>
            );
          })}
          <circle r="10" fill="var(--ink)" />
        </svg>
        <span className="wheel-pointer" />
      </button>
      <p key={spinning ? -1 : pick ?? -2} className="wheel-pick" aria-live="polite">
        {pick !== null && !spinning ? items[pick] : " "}
      </p>
      <button className="button ghost" onClick={spin} disabled={spinning}>
        {pick === null ? T.spin : T.spinAgain}
      </button>
    </div>
  );
}
