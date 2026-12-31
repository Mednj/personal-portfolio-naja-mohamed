import { Check, RotateCcw, X } from "lucide-react";
import { type CSSProperties, useEffect, useMemo, useRef, useState } from "react";
import { type Check as Rule, guard, playScenario, type ScenarioId } from "../data/guard";
import type { Language } from "../data/portfolio";
import { prefersReducedMotion } from "../lib/motion";
import { GuardWorld } from "./GuardWorld";

const order: ScenarioId[] = ["normal", "trap", "swap", "bargain", "lost", "frozen"];
const stepMs = 2300;

/** A visitor follows an agent's purchase through the Guard, and plays the person who approves it. */
export function GuardDemo({ language }: { language: Language }) {
  const t = guard[language].demo;
  const [scenario, setScenario] = useState<ScenarioId>("normal");
  const [budget, setBudget] = useState(30);
  const [at, setAt] = useState(0);
  const [rejected, setRejected] = useState(false);
  const [started, setStarted] = useState(false);
  const [near, setNear] = useState(false);
  const seen = started && near;
  const flow = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const feed = useRef<HTMLOListElement>(null);

  const steps = useMemo(() => playScenario(language, scenario, budget * 100), [language, scenario, budget]);
  const index = Math.min(at, steps.length - 1);
  const step = steps[index];
  const past = steps.slice(0, index + 1);
  const lines = past.flatMap((s, i) => (s.lines ?? []).map((line, j) => ({ ...line, id: `${scenario}${i}-${j}` })));
  // The verdict of the last check stays on screen while the payment moves on.
  const rules: Rule[] = past.reduce<Rule[]>((last, s) => s.checks ?? last, []);
  const verdict = rejected ? { ...t.rejected, tone: "refused" as const } : step.verdict;
  const failed = step.checks?.some((c) => !c.ok);

  // The story starts once the scene is on screen, then goes on while any part of the demo is:
  // the conversation and the checks sit below the scene.
  useEffect(() => {
    if (!flow.current || !grid.current) return;
    const scene = new IntersectionObserver(([entry]) => entry.isIntersecting && setStarted(true), { threshold: 0.25 });
    const whole = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting));
    scene.observe(flow.current);
    whole.observe(grid.current);
    return () => {
      scene.disconnect();
      whole.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!seen || rejected || step.wait || index >= steps.length - 1) return;
    const id = window.setTimeout(() => setAt(index + 1), prefersReducedMotion() ? 1200 : stepMs);
    return () => window.clearTimeout(id);
  }, [seen, rejected, step, index, steps.length]);

  useEffect(() => {
    feed.current?.scrollTo({ top: feed.current.scrollHeight, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [lines.length, step.wait]);

  function play(id: ScenarioId) {
    setScenario(id);
    setRejected(false);
    setAt(0);
    // On a phone the scene sits below the list, so bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) flow.current?.scrollIntoView({ block: "start" });
  }

  function changeBudget(value: number) {
    setBudget(value);
    setScenario("normal");
    setRejected(false);
    setAt(0);
  }

  return (
    <div id="guard-demo" className="demo field">
      <div className="shell">
        <h4 className="demo-title">{t.title}</h4>
        <p className="demo-intro">{t.intro}</p>

        <div ref={grid} className="guard-grid">
          <div className="guard-input">
            <p className="demo-label" id="guard-scenarios">
              {t.choose}
            </p>
            <ul className="guard-scenarios" aria-labelledby="guard-scenarios">
              {order.map((id) => (
                <li key={id}>
                  <button type="button" aria-pressed={scenario === id} onClick={() => play(id)}>
                    {t.scenarios[id]}
                  </button>
                </li>
              ))}
            </ul>
            <div className="guard-budget">
              <label className="demo-label" htmlFor="guard-budget">
                {t.budget}
              </label>
              <output htmlFor="guard-budget">{language === "fr" ? `${budget} €` : `€${budget}`}</output>
              <input id="guard-budget" type="range" min={10} max={120} step={5} value={budget} style={{ "--at": (budget - 10) / 110 } as CSSProperties} onChange={(e) => changeBudget(Number(e.target.value))} />
              <p className="demo-sub">{t.hint}</p>
            </div>
          </div>

            <div ref={flow} className="guard-scene" data-tone={verdict?.tone} role="group" aria-label={t.scene}>
              <div className="guard-world">
              <GuardWorld
                labels={t.stations}
                focus={step.at}
                token={rejected ? "refused" : (step.token ?? "open")}
                entries={2 + index * 2}
                tricked={scenario === "trap" && index > 0}
                frozen={scenario === "frozen"}
                door={step.at !== "guard" ? "shut" : failed ? "alarm" : "scan"}
                muted={scenario === "lost" && index >= 2 && index < steps.length - 1}
              />
              {verdict && (
                <div className="guard-verdict" data-tone={verdict.tone} key={scenario + index + String(rejected)}>
                  <b>{verdict.code}</b>
                  <span>{verdict.title}</span>
                </div>
              )}
              </div>
              <div className="guard-foot">
                <p className="guard-say" aria-live="polite">
                  <span key={scenario + index + String(rejected)}>
                    {rejected ? t.rejected.text : step.say}
                    {!rejected && verdict && <strong> {verdict.text}</strong>}
                  </span>
                </p>
                <div className="guard-actions">
                  {step.wait === "approve" && !rejected ? (
                    <>
                      <button type="button" className="is-main" onClick={() => setAt(index + 1)}>
                        <Check size={18} />
                        {t.approve}
                      </button>
                      <button type="button" onClick={() => setRejected(true)}>
                        <X size={18} />
                        {t.reject}
                      </button>
                    </>
                  ) : step.wait === "drop" ? (
                    <button type="button" className="is-main" onClick={() => setAt(index + 1)}>
                      {t.drop}
                    </button>
                  ) : verdict ? (
                    <button type="button" onClick={() => play(scenario)}>
                      <RotateCcw size={17} />
                      {t.replay}
                    </button>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="guard-panel guard-talk">
              <p className="demo-label">{t.talk}</p>
              <ol ref={feed} tabIndex={0} aria-label={t.talk}>
                {lines.map((line) => (
                  <li key={line.id} data-who={line.who}>
                    <b>{t.who[line.who]}</b>
                    {line.mono ? <code>{line.text}</code> : <span>{line.text}</span>}
                  </li>
                ))}
              </ol>
            </div>

            <div className="guard-panel guard-rules">
              <p className="demo-label">{t.rules}</p>
              {rules.length ? (
                <ul key={scenario + rules.map((r) => r.text).join()}>
                  {rules.map((rule, i) => (
                    <li key={rule.text} data-ok={rule.ok} style={{ "--i": i } as CSSProperties}>
                      <span>{rule.ok ? <Check size={16} strokeWidth={3} /> : <X size={16} strokeWidth={3} />}</span>
                      {rule.text}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="guard-none">{t.noRules}</p>
              )}
            </div>
        </div>
        <p className="demo-footnote">{t.footnote}</p>
      </div>
    </div>
  );
}
