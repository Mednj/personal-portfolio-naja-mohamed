import { HandoffImage } from "./motion/HandoffImage";

export type DiagramImage = { still: string; flow: string; width: number; height: number };

/**
 * An architecture diagram, animated on large screens. Phones and visitors who prefer reduced motion
 * get the still picture; on a phone it keeps a readable size and scrolls sideways.
 */
export function Diagram({ image, alt, caption }: { image: DiagramImage; alt: string; caption: string }) {
  const { still, flow, width, height } = image;
  return (
    <figure className="reveal">
      <div className="overflow-x-auto rounded-[0.4rem] border hairline bg-white" tabIndex={0} role="group" aria-label={alt}>
        <a href={still} target="_blank" rel="noreferrer" className="block min-w-[44rem] sm:min-w-0">
          <HandoffImage
            key={still}
            sources={<source media="(min-width: 1024px) and (prefers-reduced-motion: no-preference)" srcSet={flow} />}
            src={still}
            alt={alt}
            className="h-auto w-full"
            width={width}
            height={height}
            loading="lazy"
          />
        </a>
      </div>
      <figcaption className="mt-3 text-[0.9375rem] leading-snug text-muted">{caption}</figcaption>
    </figure>
  );
}
