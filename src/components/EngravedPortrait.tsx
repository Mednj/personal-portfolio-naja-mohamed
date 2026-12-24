import { type CSSProperties, type PointerEvent, useRef, useState } from "react";
import cutout from "../assets/portrait-cutout.webp";
import engraving from "../assets/portrait-engraving.webp";

// Rosette of a banknote: one curve, turned around the centre.
const rosette = Array.from({ length: 181 }, (_, i) => {
  const a = (i / 180) * Math.PI * 2;
  const r = 34 + 11 * Math.cos(a * 6);
  return `${i ? "L" : "M"}${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
}).join("");

/** The portrait as a line engraving. The pointer uncovers the photo underneath; a tap swaps the two. */
export function EngravedPortrait({ alt, toggle }: { alt: string; toggle: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [photo, setPhoto] = useState(false);

  function follow(e: PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--y", `${((e.clientY - r.top) / r.height) * 100}%`);
  }

  return (
    <button ref={ref} type="button" className="engraved" aria-pressed={photo} aria-label={`${alt}. ${toggle}`} onClick={() => setPhoto(!photo)} onPointerEnter={follow} onPointerMove={follow}>
      <svg viewBox="-50 -50 100 100" className="engraved-rosette" aria-hidden="true">
        {Array.from({ length: 20 }, (_, i) => (
          <path key={i} d={rosette} transform={`rotate(${i * 3}) scale(${1.25 - i * 0.028})`} />
        ))}
      </svg>
      <span className="engraved-paper" style={{ "--shape": `url(${cutout})` } as CSSProperties} />
      <span className="engraved-lines" style={{ "--art": `url(${engraving})` } as CSSProperties} />
      <span className="engraved-photo" aria-hidden="true">
        <img src={cutout} alt="" width={900} height={900} loading="lazy" />
      </span>
    </button>
  );
}
