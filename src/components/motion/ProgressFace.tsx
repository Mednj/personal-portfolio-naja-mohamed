import { Check } from "lucide-react";
import type { ReactNode } from "react";

export type ProgressPhase = "idle" | "busy" | "done";

type Props = { phase: ProgressPhase; progress: number; label: ReactNode; doneLabel: string; variant: "solid" | "outline" };

/**
 * Button to progress: the face of a button that thins into a progress bar and then turns back.
 * Goes inside an <a> or <button> with the `progress-button` and `group` classes.
 */
export function ProgressFace({ phase, progress, label, doneLabel, variant }: Props) {
  return (
    <>
      <span className="progress-shape" data-variant={variant} aria-hidden="true">
        <span className="progress-fill" style={{ transform: `scaleX(${phase === "idle" ? 0 : progress})` }} />
      </span>
      <span className="magnetic-label grid place-items-center">
        <span className="progress-text" data-show={phase === "idle"}>
          {label}
        </span>
        <span className="progress-text" data-show={phase === "done"} aria-hidden={phase !== "done"}>
          {doneLabel}
          <Check size={16} />
        </span>
      </span>
    </>
  );
}
