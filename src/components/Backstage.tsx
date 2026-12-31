import { Layers, X } from "lucide-react";
import { type ReactNode, useId, useRef, useState } from "react";
import { jobShots } from "../data/jobScreens";
import type { Language } from "../data/portfolio";
import { showcase } from "../data/showcase";
import { usePointerLight } from "../lib/pointerLight";

/** The long part of the JobWatcher story, closed behind a picture of it. Contents mount on first opening. */
export function Backstage({ language, children }: { language: Language; children: ReactNode }) {
  const t = showcase[language].backstage;
  const id = useId();
  const ref = usePointerLight<HTMLDivElement>();
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  return (
    <div className="backstage">
      <div ref={ref} className="backstage-door field" data-open={open}>
        <div className="backstage-copy">
          <h4>{t.title}</h4>
          <p>{t.text}</p>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => {
              setUsed(true);
              setOpen(!open);
            }}
          >
            {open ? <X size={18} /> : <Layers size={18} />}
            {open ? t.close : t.open}
          </button>
        </div>
        <div className="backstage-art" aria-hidden="true">
          <span className="win win-light">
            <img src={jobShots[language].light1000} alt="" width={1000} height={625} loading="lazy" />
          </span>
          <span className="win">
            <img src={jobShots[language].mobile} alt="" width={600} height={1300} loading="lazy" />
          </span>
        </div>
      </div>
      <div id={id} className="accordion" data-open={open} inert={!open}>
        <div>
          <div className="fold-body pt-10">
            {used && children}
            <button
              type="button"
              className="backstage-close link-underline"
              onClick={() => {
                setOpen(false);
                toggle.current?.focus({ preventScroll: true });
                ref.current?.scrollIntoView({ block: "center" });
              }}
            >
              {t.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
