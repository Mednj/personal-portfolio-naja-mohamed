import { Maximize2 } from "lucide-react";
import type { CSSProperties } from "react";
import { usePointerLight } from "../lib/pointerLight";

/** A region of a screenshot: `zoom` is the image width relative to the window, x and y the hidden share of the image. */
export type Shot = { src: string; srcSet?: string; sizes?: string; width: number; height: number; zoom?: number; x?: number; y?: number; ratio: number };
type Place = { left: string; top: string; width: string };
type Props = {
  tone: "blue" | "coral";
  /** Resting turn of the windows, in degrees. */
  side: number;
  back: Shot;
  backAt: Place;
  front: Shot;
  frontAt: Place;
  href: string;
  alt: string;
  openLabel: string;
};

function Window({ shot, at, alt, front }: { shot: Shot; at: Place; alt: string; front?: boolean }) {
  const { zoom = 1, x = 0, y = 0, ratio } = shot;
  return (
    <span className={`win win-light ${front ? "win-front" : ""}`} style={{ "--left": at.left, "--top": at.top, "--width": at.width, "--ratio": ratio, aspectRatio: ratio } as CSSProperties}>
      <img
        key={shot.src + x + y}
        src={shot.src}
        srcSet={shot.srcSet}
        sizes={shot.sizes}
        width={shot.width}
        height={shot.height}
        alt={alt}
        loading="lazy"
        style={{ width: `${zoom * 100}%`, transform: `translate(${-x}%, ${-y}%)` }}
      />
    </span>
  );
}

/** Two overlapping windows of a real app on a coloured stage. They turn towards the pointer and catch the light. */
export function WindowStage({ tone, side, back, backAt, front, frontAt, href, alt, openLabel }: Props) {
  const ref = usePointerLight<HTMLAnchorElement>();
  return (
    <a ref={ref} href={href} target="_blank" rel="noreferrer" className="stage" data-tone={tone} style={{ "--side": `${side}deg` } as CSSProperties}>
      <span className="stage-in">
        <Window shot={back} at={backAt} alt={alt} />
        <Window shot={front} at={frontAt} alt="" front />
      </span>
      <span className="stage-open">
        <Maximize2 size={15} />
        {openLabel}
      </span>
    </a>
  );
}
