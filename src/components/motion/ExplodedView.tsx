import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../../lib/motion";

export type Layer = { short: string; name: string; text: string; face: ReactNode };
type Props = { title: string; intro: string; outro: string; layers: Layer[] };

// Where each phase sits along the scroll, from 0 (section pinned) to 1 (section released).
const tour = { from: 0.2, to: 0.86 };

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const between = (value: number, from: number, to: number) => clamp((value - from) / (to - from));
const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * Exploded view: a flat product tilts back, comes apart into labelled layers, shows them one at a
 * time from top to bottom, then snaps shut. Scrolling drives it; a label jumps to its layer.
 */
export function ExplodedView({ title, intro, outro, layers }: Props) {
  const section = useRef<HTMLDivElement>(null);
  // -1 before the tour, layers.length once it is over.
  const [active, setActive] = useState(-1);
  const [still] = useState(prefersReducedMotion);

  useEffect(() => {
    const el = section.current;
    if (!el || still) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - window.innerHeight));
      const tilt = smooth(between(p, 0.02, 0.12)) * (1 - smooth(between(p, 0.93, 0.99)));
      const open = smooth(between(p, 0.08, 0.19)) * (1 - between(p, 0.88, 0.94) ** 3);
      el.style.setProperty("--tilt", tilt.toFixed(4));
      el.style.setProperty("--open", open.toFixed(4));
      const step = Math.floor(((p - tour.from) / (tour.to - tour.from)) * layers.length);
      setActive(Math.max(-1, Math.min(layers.length, step)));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [still, layers.length]);

  function goTo(index: number) {
    const el = section.current;
    if (!el) return;
    if (still) {
      setActive(index === active ? -1 : index);
      return;
    }
    const p = tour.from + ((index + 0.5) / layers.length) * (tour.to - tour.from);
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + p * (el.offsetHeight - window.innerHeight) });
  }

  return (
    <div ref={section} className="exploded" data-still={still} style={{ "--count": layers.length } as CSSProperties}>
      <div className="exploded-pin shell">
        <div className="exploded-copy">
          <h4>{title}</h4>
          <div className="exploded-text" aria-hidden={still ? undefined : true}>
            {!still && (
              <>
                <p data-on={active < 0}>{intro}</p>
                <p data-on={active === layers.length}>{outro}</p>
              </>
            )}
            {layers.map((layer, i) => (
              <div key={layer.short} data-on={active === i}>
                <p className="exploded-name">{layer.name}</p>
                <p>{layer.text}</p>
              </div>
            ))}
          </div>
          {!still && (
            <div className="sr-only">
              <p>{intro}</p>
              <ol>
                {layers.map((layer) => (
                  <li key={layer.short}>
                    {layer.name}: {layer.text}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <div className="exploded-stage">
          {layers.map((layer, i) => (
            <div
              key={layer.short}
              className="exploded-layer"
              data-state={active < 0 || active === layers.length ? "rest" : i < active ? "lifted" : i === active ? "active" : "below"}
              style={{ "--i": i, zIndex: layers.length - i } as CSSProperties}
              aria-hidden="true"
            >
              <div className="exploded-plate">{layer.face}</div>
            </div>
          ))}
          <ol className="exploded-labels">
            {layers.map((layer, i) => (
              <li key={layer.short} style={{ "--i": i } as CSSProperties}>
                <button type="button" onClick={() => goTo(i)} aria-current={active === i ? "step" : undefined}>
                  {layer.short}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
