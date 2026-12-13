import { useEffect, useRef, useState } from "react";
import type { Challenge } from "./days";

const LEAD = 3; // "3, 2, 1" before the clock starts
const STEPS = ["Einatmen", "Halten", "Ausatmen", "Halten"];
const R = 96;
const CIRCLE = 2 * Math.PI * R;

// Seconds elapsed, pausable.
function useStopwatch() {
  const [running, setRunning] = useState(true);
  const acc = useRef(0);
  const since = useRef(performance.now());
  const [, tick] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => tick((n) => n + 1), 100);
    return () => clearInterval(id);
  }, [running]);
  const toggle = () => {
    if (running) acc.current += performance.now() - since.current;
    else since.current = performance.now();
    setRunning(!running);
  };
  const elapsed = (acc.current + (running ? performance.now() - since.current : 0)) / 1000;
  return { elapsed, running, toggle };
}

function breathStep(pattern: number[], t: number) {
  const cycle = pattern.reduce((a, b) => a + b, 0);
  let pos = t % cycle;
  for (let i = 0; i < 4; i++) {
    if (pos < pattern[i]) return { i, left: pattern[i] - pos };
    pos -= pattern[i];
  }
  return { i: 0, left: pattern[0] };
}

const buzz = (ms: number | number[]) => navigator.vibrate?.(ms);

export function Timer({ challenge, onFinish, onCancel }: {
  challenge: Challenge;
  onFinish: () => void;
  onCancel: () => void;
}) {
  const { elapsed, running, toggle } = useStopwatch();
  const t = elapsed - LEAD;
  const total = challenge.seconds ?? 0;
  const done = t >= total;
  const remaining = Math.max(0, Math.ceil(total - t));

  let label = "Los!";
  let scale = 1;
  let ease = 0.4;
  if (t < 0) label = "Bereit?";
  else if (challenge.breath) {
    const step = breathStep(challenge.breath, t);
    label = STEPS[step.i];
    scale = step.i < 2 ? 1 : 0.62;
    ease = challenge.breath[step.i];
  } else if (challenge.sides) {
    label = t < total / 2 ? "Erste Seite" : t < total / 2 + 2 ? "Seite wechseln!" : "Zweite Seite";
  } else if (t > 1.5) label = "Halten";

  // Little buzzes at the start, the side switch, and the end.
  const label$ = useRef(label);
  useEffect(() => {
    if (label$.current !== label && (label === "Los!" || label === "Seite wechseln!")) buzz(200);
    label$.current = label;
  }, [label]);
  useEffect(() => {
    if (done) {
      buzz([120, 80, 120]);
      onFinish();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const progress = t < 0 ? 0 : Math.min(1, t / total);
  const big = t < 0 ? String(Math.ceil(-t)) : `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`;

  if (done) {
    return (
      <div className="timer">
        <p className="timer-done">Geschafft!</p>
        <p className="surprise-text">{challenge.title} – erledigt. Bis morgen!</p>
        <button className="button" onClick={onCancel} autoFocus>Schön!</button>
      </div>
    );
  }

  return (
    <div className="timer">
      <div className="timer-dial">
        <span
          className="timer-blob"
          style={{ transform: `scale(${t < 0 ? 0.62 : scale})`, transitionDuration: `${ease}s` }}
        />
        <svg viewBox="0 0 220 220" aria-hidden="true">
          <circle className="timer-track" cx="110" cy="110" r={R} />
          <circle
            className="timer-progress"
            cx="110"
            cy="110"
            r={R}
            strokeDasharray={CIRCLE}
            strokeDashoffset={CIRCLE * (1 - progress)}
          />
        </svg>
        <div className="timer-readout" aria-live="polite">
          <span key={t < 0 ? big : "run"} className="timer-big">{big}</span>
          <span key={label} className="timer-label">{label}</span>
        </div>
      </div>
      <div className="timer-actions">
        <button className="button ghost" onClick={onCancel}>Abbrechen</button>
        <button className="button" onClick={toggle}>{running ? "Pause" : "Weiter"}</button>
      </div>
    </div>
  );
}
