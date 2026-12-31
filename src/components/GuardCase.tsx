import { type CSSProperties } from "react";
import full from "../assets/guard-film-1080.mp4";
import small from "../assets/guard-film-720.mp4";
import poster from "../assets/guard-film.webp";
import { filmChapters, filmLength, filmLines, guard, guardRepo } from "../data/guard";
import type { Language } from "../data/portfolio";
import { ArrowLink } from "./ArrowLink";
import { AttackWall } from "./AttackWall";
import { GuardDemo } from "./GuardDemo";
import { GuardScreens } from "./GuardScreens";
import { NoteCards } from "./NoteCards";
import { type Film, ProjectFilm } from "./ProjectFilm";

const film: Omit<Film, "text"> = { small, full, poster, length: filmLength, chapters: filmChapters, lines: filmLines };

type Props = { language: Language; notesTitle: string; cards: { hint: string; all: string; none: string } };

/** Agent Pay Guard, the main project: its film, its screens, a payment to follow, its attacks and its engineering. */
export function GuardCase({ language, notesTitle, cards }: Props) {
  const t = guard[language];
  return (
    <article id="agent-pay-guard" className="scroll-mt-20 mt-16 sm:mt-24">
      <div className="grid gap-x-8 gap-y-5 lg:grid-cols-12 lg:items-end">
        <div className="min-w-0 lg:col-span-5">
          <h3 className="reveal text-balance text-[clamp(2.2rem,3.6vw,3.25rem)] font-bold leading-[0.98] tracking-tightest">{t.name}</h3>
          <p className="mt-3 text-lg text-muted">{t.kicker}</p>
        </div>
        <p className="reveal text-lg leading-[1.6] lg:col-span-7">{t.description}</p>
      </div>
      <ProjectFilm film={{ ...film, text: t.film }} language={language} />
      <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="min-w-0 lg:col-span-5">
          <dl className="grid gap-5">
            {t.metrics.map(([value, label], i) => (
              <div key={label} className="reveal grid grid-cols-[4.75rem_1fr] items-center gap-4 border-b hairline pb-5" style={{ "--delay": `${i * 70}ms` } as CSSProperties}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-6xl font-bold leading-none tracking-tightest">{value}</dd>
                <dd className="text-lg leading-snug">{label}</dd>
              </div>
            ))}
          </dl>
          <div className="reveal mt-8 flex flex-wrap gap-3">
            <ArrowLink href={guardRepo} variant="solid" external>
              {t.code}
            </ArrowLink>
            <ArrowLink href={`${guardRepo}/blob/main/docs/security.md`} external>
              {t.security}
            </ArrowLink>
          </div>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <GuardScreens language={language} />
        </div>
      </div>
      <div className="full-bleed my-12 sm:my-16">
        <GuardDemo language={language} />
      </div>
      <AttackWall language={language} />
      <NoteCards title={notesTitle} set="guard" questions={t.questions} answers={t.answers} labels={cards} />
      <p className="mt-2 text-[0.9375rem] text-muted">{t.footnote}</p>
    </article>
  );
}
