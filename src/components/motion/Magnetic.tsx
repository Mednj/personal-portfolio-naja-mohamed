import { type ReactNode, useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/motion";

const field = 28;

/**
 * Magnetic button: the child leans toward a nearby mouse, and anything inside it marked
 * `magnetic-label` leans further. The wrapper itself never moves, so it is safe to measure.
 */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;

    const release = () => {
      window.cancelAnimationFrame(frame);
      el.dataset.near = "false";
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };
    const update = () => {
      const r = el.getBoundingClientRect();
      const near = x > r.left - field && x < r.right + field && y > r.top - field && y < r.bottom + field;
      if (!near) {
        if (el.dataset.near === "true") release();
        return;
      }
      el.dataset.near = "true";
      el.style.setProperty("--mx", ((x - r.left - r.width / 2) / (r.width / 2 + field)).toFixed(3));
      el.style.setProperty("--my", ((y - r.top - r.height / 2) / (r.height / 2 + field)).toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", release);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span ref={ref} className="magnetic">
      {children}
    </span>
  );
}
