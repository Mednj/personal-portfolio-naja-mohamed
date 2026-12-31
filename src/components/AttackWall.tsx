import { RotateCcw } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { attacks, guard } from "../data/guard";
import type { Language } from "../data/portfolio";
import { prefersReducedMotion } from "../lib/motion";

/** The attack suite: twenty-six attacks thrown one after the other, each stopped with its code. */
export function AttackWall({ language }: { language: Language }) {
  const t = guard[language].wall;
  const ref = useRef<HTMLDivElement>(null);
  const [stopped, setStopped] = useState(0);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: 0.2 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || stopped >= attacks.length) return;
    if (prefersReducedMotion()) {
      setStopped(attacks.length);
      return;
    }
    const id = window.setTimeout(() => setStopped(stopped + 1), stopped ? 170 : 500);
    return () => window.clearTimeout(id);
  }, [seen, stopped]);

  return (
    <div className="wall">
      <div className="wall-copy">
        <h4>{t.title}</h4>
        <p>{t.text}</p>
        <ul className="wall-groups">
          {t.groups.map((name, i) => (
            <li key={name} data-group={i}>
              {name}
            </li>
          ))}
        </ul>
      </div>
      <div ref={ref} className="wall-grid">
        <div className="wall-count">
          <b>
            {stopped}
            <small>/{attacks.length}</small>
          </b>
          <span>{t.stopped}</span>
          <button type="button" onClick={() => setStopped(0)} disabled={stopped < attacks.length} aria-label={t.replay} title={t.replay}>
            <RotateCcw size={18} />
          </button>
        </div>
        <ul>
          {attacks.map(([group, fr, en, code], i) => (
            <li key={en} data-group={group} data-stopped={i < stopped} style={{ "--r": `${((i * 37) % 9) - 4}deg` } as CSSProperties}>
              <span>{language === "fr" ? fr : en}</span>
              <b>{code}</b>
            </li>
          ))}
        </ul>
      </div>
      <p className="wall-note">{t.note}</p>
    </div>
  );
}
