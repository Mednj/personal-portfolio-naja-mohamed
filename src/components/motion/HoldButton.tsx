import { type KeyboardEvent, useEffect, useRef, useState } from "react";

type Props = { label: string; confirmLabel: string; onConfirm: () => void; holdMs?: number };

const drainMs = 320;

/**
 * Hold to confirm: fills while held, drains back if released early.
 * Works with pointer, Space and Enter. Assistive tech that can only "click" gets a two-step confirm.
 */
export function HoldButton({ label, confirmLabel, onConfirm, holdMs = 900 }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const frame = useRef(0);
  const progress = useRef(0);
  const holding = useRef(false);
  const pointerUsed = useRef(false);
  const [armed, setArmed] = useState(false);

  useEffect(() => () => window.cancelAnimationFrame(frame.current), []);

  function run() {
    window.cancelAnimationFrame(frame.current);
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.max(0, now - last);
      last = now;
      progress.current += holding.current ? dt / holdMs : -dt / drainMs;
      progress.current = Math.min(1, Math.max(0, progress.current));
      ref.current?.style.setProperty("--hold", String(progress.current));
      if (progress.current === 1) {
        holding.current = false;
        progress.current = 0;
        onConfirm();
      } else if (holding.current || progress.current > 0) {
        frame.current = window.requestAnimationFrame(tick);
      }
    };
    frame.current = window.requestAnimationFrame(tick);
  }

  function start() {
    if (holding.current) return;
    holding.current = true;
    run();
  }

  function stop() {
    if (!holding.current) return;
    holding.current = false;
    run();
  }

  function onKey(e: KeyboardEvent, down: boolean) {
    if (e.key !== " " && e.key !== "Enter") return;
    e.preventDefault();
    if (!down) stop();
    else if (!e.repeat) start();
  }

  const text = armed ? confirmLabel : label;
  return (
    <button
      ref={ref}
      type="button"
      className="hold-button"
      onPointerDown={(e) => {
        pointerUsed.current = true;
        if (e.button === 0) start();
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => onKey(e, true)}
      onKeyUp={(e) => onKey(e, false)}
      onBlur={() => {
        stop();
        setArmed(false);
      }}
      onClick={() => {
        if (pointerUsed.current) {
          pointerUsed.current = false;
          return;
        }
        if (armed) onConfirm();
        else setArmed(true);
      }}
    >
      {text}
      <span className="hold-fill" aria-hidden="true">
        {text}
      </span>
    </button>
  );
}
