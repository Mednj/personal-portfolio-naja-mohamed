import { Rich } from "./Rich";

type Props = { index: string; eyebrow: string; title: string; intro?: string };

/**
 * Section opener: a large, plain section name so visitors always know where they are,
 * followed by a one-line statement and an optional intro.
 */
export function SectionHeader({ index, eyebrow, title, intro }: Props) {
  return (
    <header className="border-t hairline pt-6">
      <div className="flex items-baseline justify-between gap-6">
        <h2 className="reveal text-[clamp(3rem,8.5vw,8rem)] font-medium leading-[0.95] tracking-tightest">{eyebrow}</h2>
        <span className="label shrink-0 text-ink">({index})</span>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
        <p
          className="reveal text-[clamp(1.5rem,2.6vw,2.3rem)] font-normal leading-[1.2] tracking-tight lg:col-span-8 lg:col-start-5"
          style={{ ["--delay" as string]: "80ms" }}
        >
          <Rich text={title} accent />
        </p>
        {intro ? (
          <p
            className="reveal max-w-[62ch] text-lg leading-[1.7] text-muted lg:col-span-8 lg:col-start-5"
            style={{ ["--delay" as string]: "140ms" }}
          >
            {intro}
          </p>
        ) : null}
      </div>
    </header>
  );
}
