import { useState } from "react";

type Props = { on: boolean; onToggle: () => void; label: string };

/** Toggle squash: the knob stretches as it slides, then lands round. */
export function ThemeToggle({ on, onToggle, label }: Props) {
  const [touched, setTouched] = useState(false);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => {
        setTouched(true);
        onToggle();
      }}
      className="squash-toggle group"
      data-on={on}
      data-touched={touched}
    >
      <span className="squash-knob bg-ink group-hover:bg-signal" />
    </button>
  );
}
