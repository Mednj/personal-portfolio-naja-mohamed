import { Rich } from "./Rich";

type Props = { eyebrow: string; title: string; intro?: string };

/** Section opener: a plain section name, a one-line statement and an optional intro. */
export function SectionHeader({ eyebrow, title, intro }: Props) {
  return (
    <header className="grid gap-x-8 gap-y-4 lg:grid-cols-12 lg:items-end">
      <h2 className="reveal lg:col-span-5 text-[clamp(2.6rem,5.4vw,4.75rem)] font-bold leading-[0.98] tracking-tightest">{eyebrow}</h2>
      <div className="lg:col-span-7">
        <p className="reveal max-w-[44ch] text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.3] tracking-tight" style={{ ["--delay" as string]: "80ms" }}>
          <Rich text={title} accent />
        </p>
        {intro ? (
          <p className="reveal mt-3 max-w-[70ch] text-lg leading-[1.6] text-muted" style={{ ["--delay" as string]: "140ms" }}>
            {intro}
          </p>
        ) : null}
      </div>
    </header>
  );
}
