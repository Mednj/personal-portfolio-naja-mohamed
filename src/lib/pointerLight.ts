import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./motion";

/**
 * Lets windows react to the mouse. Inside the element, `--tx` and `--ty` run from -1 to 1 with the
 * pointer and return to 0 when it leaves; `--gx` follows it too but is unset at rest, so the light
 * slides off. `data-seen` is set once the element has scrolled into
 * view, which plays a single sweep of light, so touch screens get the shine too.
 */
export function usePointerLight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let frame = 0;
    const set = (x: number, y: number, inside: boolean) => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        el.style.setProperty("--tx", x.toFixed(3));
        el.style.setProperty("--ty", y.toFixed(3));
        if (inside) el.style.setProperty("--gx", x.toFixed(3));
        else el.style.removeProperty("--gx");
      });
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1, true);
    };
    const leave = () => set(0, 0, false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.seen = "true";
        observer.disconnect();
      },
      { threshold: 0.45 },
    );
    observer.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return ref;
}
