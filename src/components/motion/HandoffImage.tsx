import { type ImgHTMLAttributes, type ReactNode, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../../lib/motion";

const loopMs = 1200;

type Props = ImgHTMLAttributes<HTMLImageElement> & { wrapperClassName?: string; sources?: ReactNode };

/**
 * Skeleton handoff: a shimmer loops while the image loads, then its next pass uncovers the image.
 * Give it `key={src}` when the source can change, and `<source>` elements to pick a picture by screen.
 */
export function HandoffImage({ wrapperClassName = "", sources, ...img }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState<"loading" | "reveal" | "done">("loading");
  const shownAt = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        shownAt.current = performance.now();
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !ready) return;
    if (prefersReducedMotion()) {
      setPhase("done");
      return;
    }
    // Let the pass in progress finish so the revealing one follows on from it.
    const elapsed = performance.now() - shownAt.current;
    const wait = elapsed < 80 ? 0 : loopMs - (elapsed % loopMs);
    const id = window.setTimeout(() => setPhase("reveal"), wait);
    return () => window.clearTimeout(id);
  }, [visible, ready]);

  return (
    <span ref={ref} className={`handoff ${wrapperClassName}`} data-phase={phase} data-visible={visible}>
      <picture className="contents">
        {sources}
        <img
          {...img}
          onLoad={() => setReady(true)}
          onError={() => setPhase("done")}
          onAnimationEnd={() => setPhase("done")}
        />
      </picture>
      {phase !== "done" && <span className="handoff-shimmer" aria-hidden="true" />}
    </span>
  );
}
