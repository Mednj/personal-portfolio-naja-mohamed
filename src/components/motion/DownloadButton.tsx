import { ArrowDown } from "lucide-react";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { trackProgress } from "../../lib/motion";
import { Magnetic } from "./Magnetic";
import { ProgressFace, type ProgressPhase } from "./ProgressFace";

type Props = { href: string; label: string; busyLabel: string; doneLabel: string };

/** Fetches the file with real progress, then hands over to the browser's own download of the same URL. */
export function DownloadButton({ href, label, busyLabel, doneLabel }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const native = useRef(false);
  const [phase, setPhase] = useState<ProgressPhase>("idle");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (phase !== "done") return;
    const id = window.setTimeout(() => setPhase("idle"), 1800);
    return () => window.clearTimeout(id);
  }, [phase]);

  async function onClick(e: MouseEvent<HTMLAnchorElement>) {
    if (native.current || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (phase === "busy") return;
    setProgress(0);
    setPhase("busy");

    let fraction: number | null = null;
    const load = async () => {
      const res = await fetch(href, { signal: AbortSignal.timeout(8000) });
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
      const total = res.headers.get("content-encoding") ? 0 : Number(res.headers.get("content-length"));
      const reader = res.body.getReader();
      let received = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) return;
        received += value.length;
        if (total) fraction = Math.min(1, received / total);
      }
    };

    let ok = true;
    try {
      await trackProgress(load(), setProgress, { measured: () => fraction });
    } catch {
      ok = false; // The browser's own download below still gets its chance.
    }
    native.current = true;
    ref.current?.click();
    native.current = false;
    setPhase(ok ? "done" : "idle");
  }

  return (
    <>
      <Magnetic>
        <a ref={ref} href={href} download onClick={onClick} className="progress-button group" data-phase={phase}>
          <ProgressFace
            phase={phase}
            progress={progress}
            variant="solid"
            doneLabel={doneLabel}
            label={
              <>
                {label}
                <ArrowDown size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </>
            }
          />
        </a>
      </Magnetic>
      <span role="status" className="sr-only">
        {phase === "busy" ? busyLabel : phase === "done" ? doneLabel : ""}
      </span>
    </>
  );
}
