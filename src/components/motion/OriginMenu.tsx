import { ChevronDown } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

type Props = { label: ReactNode; children: (close: () => void) => ReactNode };

/** Origin-aware menu: the panel scales out of the centre of the button that opened it. */
export function OriginMenu({ label, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  function toggle() {
    if (!open && root.current && button.current && panel.current) {
      // offsetLeft/Top ignore the panel's own scale, so this is its resting position.
      const b = button.current;
      const p = panel.current;
      const x = b.offsetLeft + b.offsetWidth / 2 - p.offsetLeft;
      const y = b.offsetTop + b.offsetHeight / 2 - p.offsetTop;
      p.style.transformOrigin = `${x}px ${y}px`;
    }
    setOpen(!open);
  }

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button ref={button} type="button" onClick={toggle} aria-expanded={open} className="flex items-baseline gap-1.5 text-[0.9375rem]">
        {label}
        <ChevronDown size={13} className={`self-center transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div ref={panel} className="origin-menu" data-open={open}>
        {children(() => setOpen(false))}
      </div>
    </div>
  );
}
