import { Check, Minus } from "lucide-react";
import { type FormEvent, Fragment, useEffect, useMemo, useRef, useState } from "react";
import type { Language } from "../data/portfolio";
import { demoOffers, demoSearches, type Offer, showcase } from "../data/showcase";
import { type Match, matchTitle, mentions } from "../lib/jobMatch";
import { prefersReducedMotion } from "../lib/motion";
import { TelegramAlert } from "./TelegramAlert";

type Action = "applied" | "not_relevant" | "block";
type Question = "today" | "why" | "applied";

// Labels and messages come from the real bot (job-watcher: app/telegram.py), which writes in English.
const actions: [Action, string, string][] = [
  ["applied", "✓ Applied", "✓ Marked as applied"],
  ["not_relevant", "Not relevant", "✓ Marked not relevant"],
  ["block", "Block company", "✓ Company blocked"],
];
const alerted = (match: Match) => match.tier === "strong" || match.tier === "possible";

/** A visitor sends an offer through JobWatcher: match, Telegram alert, then questions to Claude. */
export function JobWatcherDemo({ language }: { language: Language }) {
  const t = showcase[language].demo;
  const [search, setSearch] = useState(demoSearches[0]);
  const [custom, setCustom] = useState<Offer | null>(null);
  const [draft, setDraft] = useState("");
  const [selected, setSelected] = useState(demoOffers[0].id);
  const [done, setDone] = useState<Record<string, Action>>({});
  const [question, setQuestion] = useState<Question | null>("today");
  const [thinking, setThinking] = useState(false);
  // 0 reading the title, 1 verdict, 2 phone; Claude then explains the result.
  const [phase, setPhase] = useState(2);
  const [run, setRun] = useState(0);
  const flow = useRef<HTMLDivElement>(null);

  const offers = useMemo(() => (custom ? [...demoOffers, { ...custom, company: t.customCompany }] : demoOffers), [custom, t.customCompany]);
  const matches = useMemo(() => new Map(offers.map((o) => [o.id, matchTitle(o.title, search)])), [offers, search]);
  const offer = offers.find((o) => o.id === selected) ?? offers[0];
  const match = matches.get(offer.id)!;
  const tier = t.tiers[match.tier ?? "none"];

  useEffect(() => {
    if (!run) return;
    if (prefersReducedMotion()) {
      setPhase(2);
      setQuestion("why");
      return;
    }
    setPhase(0);
    const verdict = window.setTimeout(() => setPhase(1), 800);
    const phone = window.setTimeout(() => setPhase(2), 1500);
    const claude = window.setTimeout(() => ask("why"), 2300);
    return () => {
      window.clearTimeout(verdict);
      window.clearTimeout(phone);
      window.clearTimeout(claude);
    };
  }, [run]);

  useEffect(() => {
    if (!thinking) return;
    const id = window.setTimeout(() => setThinking(false), prefersReducedMotion() ? 0 : 900);
    return () => window.clearTimeout(id);
  }, [thinking, question]);

  function play(id: string) {
    setSelected(id);
    setQuestion(null);
    setRun((n) => n + 1);
    // On a phone the result sits below the list, so bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) flow.current?.scrollIntoView({ block: "start" });
  }

  function testCustom(e: FormEvent) {
    e.preventDefault();
    const title = draft.trim();
    if (!title) return;
    const id = "custom:1";
    setCustom({ id, title, company: "", place: "Lyon", contract: "CDI", source: "LinkedIn", minutes: 1 });
    setDone(({ [id]: _, ...rest }) => rest);
    play(id);
  }

  function act(action: Action | null) {
    setDone(({ [offer.id]: _, ...rest }) => (action ? { ...rest, [offer.id]: action } : rest));
  }

  function ask(next: Question) {
    setQuestion(next);
    setThinking(true);
  }

  const inSearch = offers.filter((o) => alerted(matches.get(o.id)!) && done[o.id] !== "block" && done[o.id] !== "not_relevant");
  const applied = offers.filter((o) => done[o.id] === "applied");
  const searchName = search.trim();

  return (
    <div id="jobwatcher-demo" className="demo field">
      <div className="shell">
        <h4 className="demo-title">{t.title}</h4>
        <p className="demo-intro">{t.intro}</p>

        <div className="demo-grid">
          <div className="demo-input">
            <label className="demo-label" htmlFor="demo-search">
              {t.searchLabel}
            </label>
            <input id="demo-search" className="demo-field" value={search} maxLength={60} onChange={(e) => setSearch(e.target.value)} autoComplete="off" spellCheck={false} />
            <div className="demo-chips">
              {demoSearches.map((item) => (
                <button key={item} type="button" aria-pressed={search === item} onClick={() => setSearch(item)}>
                  {item}
                </button>
              ))}
            </div>

            <p className="demo-label mt-8" id="demo-offers">
              {t.offersLabel}
            </p>
            <ul className="demo-offers" aria-labelledby="demo-offers">
              {offers.map((o) => (
                <li key={o.id}>
                  <button type="button" aria-pressed={o.id === offer.id} onClick={() => play(o.id)}>
                    <b>{o.title}</b>
                    <span>
                      {o.company} · {o.place}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <form onSubmit={testCustom} className="mt-6">
              <label className="demo-label" htmlFor="demo-custom">
                {t.customLabel}
              </label>
              <div className="demo-custom">
                <input id="demo-custom" className="demo-field" value={draft} maxLength={80} placeholder={t.customPlaceholder} onChange={(e) => setDraft(e.target.value)} autoComplete="off" />
                <button type="submit" disabled={!draft.trim()}>
                  {t.customButton}
                </button>
              </div>
            </form>
          </div>

          <div ref={flow} className="demo-flow">
            <section className="demo-panel demo-match" data-tier={phase > 0 ? (match.tier ?? "none") : "reading"}>
              <p className="demo-label">{t.matchLabel}</p>
              <p className="demo-offer-title" key={`${offer.id}-${run}`} data-reading={phase === 0}>
                <MarkedTitle title={offer.title} match={match} show={phase > 0} />
              </p>
              {searchName ? (
                <>
                  <ul className="demo-terms" data-on={phase > 0}>
                    {match.terms.map((hit, i) => (
                      <li key={`${hit.term}-${i}`} data-hit={hit.via !== null}>
                        {hit.via !== null ? <Check size={16} aria-hidden="true" /> : <Minus size={16} aria-hidden="true" />}
                        <b>{hit.term}</b>
                        <span>{hit.via === null ? t.missing : hit.equivalent ? `${t.via} ${hit.via}` : t.found}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="demo-verdict" role="status">
                    {phase === 0 ? (
                      <b>{t.reading}…</b>
                    ) : (
                      <>
                        <b>{tier.name}</b>
                        <p>{match.tier === null && mentions(offer.place, search) ? t.placeTrap(offer.place) : tier.text}</p>
                      </>
                    )}
                  </div>
                </>
              ) : (
                <p className="demo-verdict">{t.emptySearch}</p>
              )}
            </section>

            <section className="demo-panel demo-phone">
              <p className="demo-label">{t.phoneLabel}</p>
              <div className="tg-screen">
                <p className="tg-head">JobWatcher</p>
                {phase < 2 ? (
                  <p className="tg-empty">{t.waiting}…</p>
                ) : alerted(match) ? (
                  <div className="tg-incoming" key={`${offer.id}-${run}`}>
                    <TelegramAlert
                      first={`⚡ Published ${offer.minutes} min ago`}
                      source={offer.source}
                      title={offer.title}
                      details={`${offer.company} · ${offer.place} · ${offer.contract}`}
                      context={`${searchName} · ${match.tier === "strong" ? "Strong" : "Possible"} match`}
                    />
                    <div className="tg-actions">
                      {done[offer.id] ? (
                        <>
                          <span role="status">{actions.find(([key]) => key === done[offer.id])![2]}</span>
                          <button type="button" className="tg-undo" onClick={() => act(null)}>
                            {t.undo}
                          </button>
                        </>
                      ) : (
                        actions.map(([key, label]) => (
                          <button key={key} type="button" onClick={() => act(key)}>
                            {label}
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="tg-empty">
                    <b>{t.silent}</b>
                    <p>{t.silentNote}</p>
                  </div>
                )}
              </div>
            </section>

            <section className="demo-panel demo-claude">
              <p className="demo-label">{t.claudeLabel}</p>
              <p className="demo-sub">{t.claudeNote}</p>
              <div className="claude-thread" aria-live="polite">
                {question && (
                  <>
                    <p className="claude-you">{t.questions[question]}</p>
                    {thinking ? (
                      <p className="claude-wait">{t.thinking}…</p>
                    ) : (
                      <Answer question={question} language={language} offer={offer} match={match} search={searchName} inSearch={inSearch} applied={applied} />
                    )}
                  </>
                )}
              </div>
              <p className="demo-sub">{t.ask}</p>
              <div className="demo-chips">
                {(["today", "why", "applied"] as const).map((key) => (
                  <button key={key} type="button" aria-pressed={question === key} onClick={() => ask(key)}>
                    {t.questions[key]}
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>
        <p className="demo-footnote">{t.footnote}</p>
      </div>
    </div>
  );
}

function MarkedTitle({ title, match, show }: { title: string; match: Match; show: boolean }) {
  let from = 0;
  const parts = match.words.map((word, i) => {
    const before = title.slice(from, word.start);
    from = word.start + word.raw.length;
    return (
      <Fragment key={word.start}>
        {before}
        <span data-hit={show && match.marked.has(i)}>{word.raw}</span>
      </Fragment>
    );
  });
  return (
    <>
      {parts}
      {title.slice(from)}
    </>
  );
}

type AnswerProps = { question: Question; language: Language; offer: Offer; match: Match; search: string; inSearch: Offer[]; applied: Offer[] };

/** Tool names and arguments are those of the real MCP server; the wording is simulated. */
function Answer({ question, language, offer, match, search, inSearch, applied }: AnswerProps) {
  const a = showcase[language].demo.answers;
  const quote = (text: string) => (language === "fr" ? `« ${text} »` : `“${text}”`);
  let call: string;
  let text: string;
  let list: Offer[] = [];

  if (question === "today") {
    call = `search_jobs(period="today", search_name="${search}")`;
    text = inSearch.length ? a.today(inSearch.length, search) : a.todayNone(search);
    list = inSearch;
  } else if (question === "applied") {
    call = "list_applications()";
    text = applied.length ? a.applied : a.appliedNone;
    list = applied;
  } else {
    call = `get_job(job_key="${offer.id}")`;
    const hits = match.terms.filter((h) => h.via !== null).map((h) => (h.equivalent ? a.equals(h.via!, h.term) : quote(h.via!))).join(a.and);
    const missing = match.terms.filter((h) => h.via === null).map((h) => quote(h.term)).join(a.and);
    text =
      match.tier === "strong"
        ? a.why(offer.title, hits)
        : match.tier === "possible"
          ? a.whyPartly(offer.title, hits, missing)
          : match.tier === "near"
            ? a.whyNear(offer.title)
            : a.whyNone;
  }

  return (
    <div className="claude-answer">
      <code>{call}</code>
      <p>{text}</p>
      {list.length > 0 && (
        <ul>
          {list.map((o) => (
            <li key={o.id}>
              <b>{o.title}</b>, {o.company}, {o.place}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
