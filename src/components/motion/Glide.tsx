import { useEffect, useLayoutEffect, useRef } from "react";

const lead = "0.22s cubic-bezier(0.3, 0, 0.2, 1)";
const trail = "0.52s cubic-bezier(0.3, 0, 0.1, 1)";

/**
 * Tab pill glide: a marker that travels between the `[data-glide]` children of its parent.
 * The edge facing the new tab moves first, the opposite edge catches up.
 * The parent must be `position: relative` and keep the same item elements between renders.
 */
export function Glide({ active, className }: { active: number; className: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const current = useRef(active);

  function place(animate: boolean) {
    const el = ref.current;
    const parent = el?.parentElement;
    const item = parent?.querySelectorAll<HTMLElement>("[data-glide]")[current.current];
    if (!el || !parent || !item) return;
    const next = {
      left: item.offsetLeft,
      top: item.offsetTop,
      right: parent.clientWidth - item.offsetLeft - item.offsetWidth,
      bottom: parent.clientHeight - item.offsetTop - item.offsetHeight,
    };
    const forward = next.left > parseFloat(el.style.left || "0");
    const down = next.top > parseFloat(el.style.top || "0");
    el.style.transition = animate
      ? `left ${forward ? trail : lead}, right ${forward ? lead : trail}, top ${down ? trail : lead}, bottom ${down ? lead : trail}`
      : "none";
    for (const [side, value] of Object.entries(next)) el.style.setProperty(side, `${value}px`);
  }

  useLayoutEffect(() => {
    const changed = current.current !== active;
    current.current = active;
    place(changed);
  }, [active]);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const observer = new ResizeObserver(() => place(false));
    observer.observe(parent);
    parent.querySelectorAll("[data-glide]").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return <span ref={ref} aria-hidden="true" className={`pointer-events-none absolute ${className}`} />;
}
