import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { type CSSProperties, useState } from "react";
import approve from "../assets/guard-approve.webp";
import dashboard1200 from "../assets/guard-dashboard-1200.webp";
import dashboard from "../assets/guard-dashboard.webp";
import lost from "../assets/guard-lost.webp";
import paid from "../assets/guard-paid.webp";
import stripe from "../assets/guard-stripe.webp";
import trap from "../assets/guard-trap.webp";
import { guard } from "../data/guard";
import type { Language } from "../data/portfolio";
import { usePointerLight } from "../lib/pointerLight";

const shots = [
  { id: "approve", src: approve, full: approve, width: 900, height: 1942 },
  { id: "paid", src: paid, full: paid, width: 900, height: 2333 },
  { id: "dashboard", src: dashboard1200, full: dashboard, width: 1200, height: 1360, wide: 1.32 },
  { id: "trap", src: trap, full: trap, width: 900, height: 1564 },
  { id: "lost", src: lost, full: lost, width: 900, height: 2223 },
  { id: "stripe", src: stripe, full: stripe, width: 900, height: 441, wide: 1.55, light: true },
] as const;

/** Real screens of the app, fanned out like cards. The one in front opens in full. */
export function GuardScreens({ language }: { language: Language }) {
  const t = guard[language].screens;
  const [active, setActive] = useState(2);
  const [from, setFrom] = useState<number | null>(null);
  const ref = usePointerLight<HTMLDivElement>();
  const shot = shots[active];
  const go = (index: number) => setActive(Math.max(0, Math.min(shots.length - 1, index)));
  return (
    <div className="fan-block">
      <div
        ref={ref}
        className="fan"
        role="group"
        aria-label={t.label}
        onTouchStart={(e) => setFrom(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const moved = from === null ? 0 : e.changedTouches[0].clientX - from;
          if (Math.abs(moved) > 40) go(active + (moved < 0 ? 1 : -1));
          setFrom(null);
        }}
      >
        <div className="fan-in">
          {shots.map((item, i) => {
            const offset = i - active;
            const style = {
              "--o": offset,
              "--side": Math.sign(offset),
              "--far": Math.abs(offset),
              "--wide": "wide" in item ? item.wide : 1,
              "--shape": "light" in item ? item.width / item.height : 0.74 * ("wide" in item ? item.wide : 1),
              zIndex: 10 - Math.abs(offset),
            } as CSSProperties;
            return (
              <button key={item.id} type="button" className={`win fan-shot ${"light" in item ? "win-light" : ""}`} style={style} data-front={!offset} onClick={() => (offset ? go(i) : window.open(item.full, "_blank", "noreferrer"))} aria-label={offset ? t.items[item.id] : `${t.open} : ${t.items[item.id]}`} tabIndex={Math.abs(offset) > 2 ? -1 : 0}>
                <img src={item.src} alt="" width={item.width} height={item.height} loading="lazy" />
              </button>
            );
          })}
        </div>
      </div>
      <div className="fan-bar">
        <button type="button" onClick={() => go(active - 1)} disabled={!active} aria-label={shots[active - 1] ? t.items[shots[active - 1].id] : t.label}>
          <ChevronLeft size={20} />
        </button>
        <p aria-live="polite">
          <b>{t.items[shot.id]}</b>
          <a href={shot.full} target="_blank" rel="noreferrer" className="link-underline">
            <Maximize2 size={14} aria-hidden="true" /> {t.open}
          </a>
        </p>
        <button type="button" onClick={() => go(active + 1)} disabled={active === shots.length - 1} aria-label={shots[active + 1] ? t.items[shots[active + 1].id] : t.label}>
          <ChevronRight size={20} />
        </button>
      </div>
      <p className="mt-3 text-[0.9375rem] leading-snug text-muted">{t.note}</p>
    </div>
  );
}
