import { Plus } from "lucide-react";
import { type ReactNode, useId, useState } from "react";

/** A titled row that opens to show its details. Contents mount on first opening. */
export function Fold({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  return (
    <div className="border-t border-line/20 last:border-b">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          setUsed(true);
          setOpen(!open);
        }}
        className="group flex w-full items-center justify-between gap-6 py-4 text-left text-[clamp(1.35rem,2vw,1.75rem)] font-bold leading-tight tracking-tight transition-colors hover:text-signal"
      >
        {title}
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${open ? "rotate-45 border-signal bg-signal text-paper" : "border-line/25 group-hover:border-signal"}`}>
          <Plus size={18} />
        </span>
      </button>
      <div id={id} className="accordion" data-open={open} inert={!open}>
        <div>
          <div className="fold-body pb-10 pt-3">{used && children}</div>
        </div>
      </div>
    </div>
  );
}
