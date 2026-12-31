import { Check, Pause, Play, X } from "lucide-react";
import { type CSSProperties, useEffect, useState } from "react";
import incident1200 from "../assets/incident-incidents-1200.webp";
import incident800 from "../assets/incident-incidents-800.webp";
import incident from "../assets/incident-incidents.webp";
import guard1200 from "../assets/guard-dashboard-1200.webp";
import guard from "../assets/guard-dashboard.webp";
import ps5 from "../assets/ps5-watcher.webp";
import ps5900 from "../assets/ps5-watcher-900.webp";
import { cvHref, type Language, portfolio } from "../data/portfolio";
import { showcase } from "../data/showcase";
import { prefersReducedMotion } from "../lib/motion";
import { usePointerLight } from "../lib/pointerLight";
import { ArrowLink } from "./ArrowLink";
import { DownloadButton } from "./motion/DownloadButton";
import { TestCard } from "./TestCard";

const beatMs = 2200;
const beats = 5;
const windowSizes = "(min-width: 1024px) 62vw, (min-width: 640px) 100vw, 170vw";

const box = (x: number, y: number, w: number, h: number) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` });

// Two rows of the purchases table in the dashboard screenshot.
const guardRows = { paid: box(3.4, 40.4, 93.2, 5.2), trap: box(3.4, 30.4, 93.2, 5.2) };

/** The opening screen: three real projects running, one at a time. */
export function Hero({ language }: { language: Language }) {
  const { ui } = portfolio[language];
  const t = showcase[language].hero;
  const scenes = showcase[language].projects.slice(0, 3);
  const root = usePointerLight<HTMLElement>();
  const [still] = useState(prefersReducedMotion);
  const [playing, setPlaying] = useState(!still);
  const [seen, setSeen] = useState(true);
  const [{ scene, beat }, setAt] = useState({ scene: 0, beat: still ? beats - 1 : 0 });

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [root]);

  const running = playing && seen;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setAt((at) => (at.beat < beats - 1 ? { ...at, beat: at.beat + 1 } : { scene: (at.scene + 1) % scenes.length, beat: 0 }));
    }, beatMs);
    return () => window.clearInterval(id);
  }, [running, scene, scenes.length]);

  // Each scene keeps its last state while it fades out.
  const beatOf = (index: number) => (index === scene ? beat : beats - 1);

  return (
    <section ref={root} id="top" className="hero field">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <h1>
            <span>{t.name}</span> <span className="hero-role">{t.role}</span>
          </h1>
          <p className="hero-focus">{t.focus}</p>
          <p className="hero-statement">{t.statement}</p>
          <div className="hero-actions mt-7 flex flex-wrap items-center gap-3">
            <ArrowLink href="#experience" variant="sun">
              {t.experience}
            </ArrowLink>
            <DownloadButton href={cvHref} label={ui.downloadCv} busyLabel={ui.downloadingCv} doneLabel={ui.downloadedCv} />
          </div>
        </div>

        <div className="hero-show" role="group" aria-label={t.stage}>
          <div className="hero-stage">
            <div className="scene" data-scene="guard" data-on={scene === 0} aria-hidden={scene !== 0}>
              <div className="scene-window win">
                <div className="scene-shot">
                  <img src={guard1200} srcSet={`${guard1200} 1200w, ${guard} 2400w`} sizes={windowSizes} alt={`${scenes[0].name}: ${scenes[0].line}`} width={2400} height={2720} fetchPriority="high" />
                  <span className="scene-ring" style={beatOf(0) > 3 ? guardRows.trap : guardRows.paid} data-on={beatOf(0) >= 3} />
                </div>
              </div>
              <div className="scene-guard" data-beat={beatOf(0)} aria-hidden="true">
                <TestCard label={t.guard.card} />
                <div className="win win-light">
                  <p className="scene-game">Orbit Salvage</p>
                  <p>{t.guard.budget}</p>
                  <ol>
                    {t.guard.steps.map((text, i) => (
                      <li key={text} data-in={beatOf(0) >= i}>
                        <Check size={15} strokeWidth={3.2} />
                        {text}
                      </li>
                    ))}
                  </ol>
                  <p className="scene-trap" data-in={beatOf(0) > 3}>
                    <X size={15} strokeWidth={3.2} />
                    {t.guard.trap}
                  </p>
                </div>
              </div>
            </div>

            <div className="scene" data-scene="incident" data-on={scene === 1} aria-hidden={scene !== 1}>
              <div className="scene-window win">
                <div className="scene-shot">
                  <img src={incident1200} srcSet={`${incident800} 800w, ${incident1200} 1200w, ${incident} 2000w`} sizes={windowSizes} alt={`${scenes[1].name}: ${scenes[1].line}`} width={2000} height={1250} loading="lazy" />
                  <span className="scene-ring" style={box(20.6, 29.9, 22.2, 20.8)} data-on={beatOf(1) >= 3} />
                </div>
              </div>
              <div className="scene-card win win-light" data-merged={beatOf(1) >= 3} aria-hidden="true">
                <p className="scene-count">
                  <b>{[3, 9, 14, 18, 18][beatOf(1)]}</b> {t.incident.logs}
                </p>
                <div className="scene-logs">
                  {[0, 1, 2, 3].map((i) => (
                    <code key={i} style={{ "--i": i } as CSSProperties} data-in={i <= beatOf(1)}>
                      ERROR checkout-api PaymentProviderTimeout
                    </code>
                  ))}
                </div>
                <p className="scene-verdict">{t.incident.grouped}</p>
              </div>
            </div>

            <div className="scene" data-scene="deals" data-on={scene === 2} aria-hidden={scene !== 2}>
              <div className="scene-window win">
                <div className="scene-shot">
                  <img src={ps5900} srcSet={`${ps5900} 900w, ${ps5} 1265w`} sizes={windowSizes} alt={`${scenes[2].name}: ${scenes[2].line}`} width={1265} height={1584} loading="lazy" />
                </div>
              </div>
              <div className="scene-card win win-light" aria-hidden="true">
                <p className="scene-game">Demon’s Souls</p>
                <p>{t.deals.rule}</p>
                <ul className="scene-deals">
                  {[22, 17, 14].map((price, i) => (
                    <li key={price} data-in={beatOf(2) > i} data-ok={price <= 15}>
                      <b>{language === "fr" ? `${price} €` : `€${price}`}</b>
                      <span>{price <= 15 ? t.deals.ok : t.deals.over}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="hero-switch">
            {scenes.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={scene === i}
                data-running={running}
                onClick={() => setAt({ scene: i, beat: still ? beats - 1 : 0 })}
              >
                <span className="hero-bar">
                  <span style={{ transform: `scaleX(${scene === i ? (beat + 1) / beats : 0})` }} />
                </span>
                <b>{item.name}</b>
                <span className="hero-line">{item.line}</span>
              </button>
            ))}
          </div>
          <div className="hero-foot">
            {!still && (
              <button type="button" className="hero-pause" onClick={() => setPlaying(!playing)} aria-label={playing ? t.pause : t.play}>
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
            )}
            <a href={`#${scenes[scene].id}`} className="link-underline">
              {t.see}
            </a>
            <span>{t.demoData}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
