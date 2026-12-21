import { Search, X } from "lucide-react";
import { useRef, useState } from "react";

type Props = { label: string; placeholder: string; clearLabel: string; value: string; onChange: (value: string) => void };

/** Search expand: the icon unrolls into the field and rides its edge aside. */
export function SearchExpand({ label, placeholder, clearLabel, value, onChange }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  function close() {
    onChange("");
    setOpen(false);
    button.current?.focus();
  }

  return (
    <div className="relative flex items-center" role="search">
      <div className="search-expand" data-open={open}>
        <input
          ref={input}
          type="text"
          enterKeyHint="search"
          autoComplete="off"
          spellCheck={false}
          aria-label={label}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
            if (e.key === "Enter") input.current?.blur();
          }}
          onBlur={(e) => {
            if (!value && e.relatedTarget !== button.current) setOpen(false);
          }}
        />
        <button
          ref={button}
          type="button"
          aria-label={open ? clearLabel : label}
          aria-expanded={open}
          onClick={() => {
            if (open) return close();
            setOpen(true);
            // The field is hidden until this render lands.
            window.requestAnimationFrame(() => input.current?.focus());
          }}
        >
          <Search size={18} className="search-icon" data-show={!open || !value} />
          <X size={18} className="search-icon" data-show={open && !!value} />
        </button>
      </div>
      <span aria-hidden="true" className={`label pointer-events-none absolute left-16 whitespace-nowrap transition-opacity duration-300 ${open ? "opacity-0" : ""}`}>
        {label}
      </span>
    </div>
  );
}
