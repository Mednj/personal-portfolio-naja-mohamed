import { useState } from "react";
import { Glide } from "./motion/Glide";
import { type Shot, WindowStage } from "./WindowStage";

type Place = { left: string; top: string; width: string };
/** One capture in three sizes, and the detail shown in the front window. */
export type Screen = { label: string; full: string; w: number; m: string; s: string; detail: Pick<Shot, "zoom" | "x" | "y" | "ratio">; front?: Place };
type Props = {
  screens: Screen[];
  name: string;
  tone: "blue" | "coral";
  side: number;
  backAt: Place;
  frontAt: Place;
  openLabel: string;
  caption: string;
};

/** Screens of an app: the chosen one on a stage, the others as thumbnails under it. */
export function ScreenGallery({ screens, name, tone, side, backAt, frontAt, openLabel, caption }: Props) {
  const [view, setView] = useState(0);
  const screen = screens[view];
  return (
    <>
      <WindowStage
        tone={tone}
        side={side}
        back={{ src: screen.m, srcSet: `${screen.s} 800w, ${screen.m} 1200w, ${screen.full} ${screen.w}w`, sizes: "(min-width: 1024px) 56vw, 95vw", width: 1600, height: 1000, ratio: 1.6 }}
        backAt={backAt}
        front={{ src: screen.full, width: 1600, height: 1000, ...screen.detail }}
        frontAt={screen.front ?? frontAt}
        href={screen.full}
        alt={`${name}: ${screen.label}`}
        openLabel={openLabel}
      />
      <div className="relative mt-3 grid grid-cols-4 gap-2" role="group" aria-label={name}>
        {screens.map((item, i) => (
          <button
            key={item.s}
            data-glide
            type="button"
            onClick={() => setView(i)}
            aria-pressed={view === i}
            className="overflow-hidden rounded-[0.35rem] border hairline text-left transition-colors hover:border-signal"
          >
            <img src={item.s} alt="" className="aspect-[16/10] w-full object-cover object-left-top" width={800} height={500} loading="lazy" />
            <span className="block border-t hairline px-1 py-2 text-[clamp(0.65rem,3.3vw,0.75rem)] leading-tight tracking-tight text-muted sm:px-2.5 sm:leading-snug sm:tracking-normal sm:text-[0.9375rem]">
              {item.label}
            </span>
          </button>
        ))}
        <Glide active={view} className="rounded-[0.35rem] border-2 border-ink" />
      </div>
      <p className="mt-3 text-[0.9375rem] leading-snug text-muted">{caption}</p>
    </>
  );
}
