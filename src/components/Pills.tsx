import { Glide } from "./motion/Glide";

/** A row of choices with a marker that glides to the selected one. */
export function Pills({ label, items, active, onSelect, className = "" }: { label: string; items: string[]; active: number; onSelect: (index: number) => void; className?: string }) {
  return (
    <div className={`relative flex flex-wrap gap-2 ${className}`} role="group" aria-label={label}>
      <Glide active={active} className="rounded-full bg-ink" />
      {items.map((item, i) => (
        <button
          key={i}
          data-glide
          type="button"
          onClick={() => onSelect(i)}
          aria-pressed={active === i}
          className={`relative rounded-full border px-4 py-2 text-[0.9375rem] transition-colors duration-300 ${
            active === i ? "border-transparent text-paper" : "hairline text-muted hover:border-signal hover:text-ink"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
