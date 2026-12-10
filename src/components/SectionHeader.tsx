import { Rich } from "./Rich";

type Props = { index: string; eyebrow: string; title: string; intro?: string };

export function SectionHeader({ index, eyebrow, title, intro }: Props) {
  return (
    <header className="grid gap-6 border-t hairline pt-6 lg:grid-cols-12 lg:gap-8">
      <p className="label reveal lg:col-span-3">
        <span className="text-ink">({index})</span>
        <span className="mx-2">—</span>
        {eyebrow}
      </p>
      <div className="lg:col-span-9">
        <h2 className="reveal text-[clamp(2.4rem,5.6vw,5.5rem)] font-medium leading-[0.95] tracking-tightest" style={{ ["--delay" as string]: "80ms" }}>
          <Rich text={title} accent />
        </h2>
        {intro ? (
          <p className="reveal mt-8 max-w-2xl text-lg leading-relaxed text-muted" style={{ ["--delay" as string]: "160ms" }}>
            {intro}
          </p>
        ) : null}
      </div>
    </header>
  );
}
