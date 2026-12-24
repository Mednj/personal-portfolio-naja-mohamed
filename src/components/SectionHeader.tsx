import { Rich } from "./Rich";

type Props = { eyebrow: string; title: string; intro?: string };

/** Section opener: a plain section name, a one-line statement and an optional intro. */
export function SectionHeader({ eyebrow, title, intro }: Props) {
  return (
    <header>
      <h2 className="reveal text-[clamp(2.6rem,6vw,5.25rem)] font-bold leading-[0.98] tracking-tightest">{eyebrow}</h2>
      <p className="reveal mt-5 max-w-[34ch] text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.3] tracking-tight" style={{ ["--delay" as string]: "80ms" }}>
        <Rich text={title} accent />
      </p>
      {intro ? (
        <p className="reveal mt-4 max-w-[62ch] text-lg leading-[1.6] text-muted" style={{ ["--delay" as string]: "140ms" }}>
          {intro}
        </p>
      ) : null}
    </header>
  );
}
