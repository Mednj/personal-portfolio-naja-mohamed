import { type CSSProperties, useEffect } from "react";
import absaLogo from "../assets/logos/absa.svg";
import ersteLogo from "../assets/logos/erste.svg";
import fnbLogo from "../assets/logos/fnb.svg";
import hsbcLogo from "../assets/logos/hsbc.svg";
import polytechLogo from "../assets/schools/polytech-lyon.webp";
import { cvHref, type Language, portfolio } from "../data/portfolio";
import { showcase } from "../data/showcase";
import { prefersReducedMotion } from "../lib/motion";
import { usePointerLight } from "../lib/pointerLight";
import { ArrowLink } from "./ArrowLink";
import { EngravedPortrait } from "./EngravedPortrait";
import { DownloadButton } from "./motion/DownloadButton";

const banks = [
  { src: hsbcLogo, alt: "HSBC UK" },
  { src: absaLogo, alt: "ABSA" },
  { src: ersteLogo, alt: "Erste Bank" },
  { src: fnbLogo, alt: "FirstRand Bank" },
];
const keys = ["Java", "Spring Boot", "Kafka"];

/** The opening screen: who Mohamed is, with one card for each part of the story. */
export function Hero({ language }: { language: Language }) {
  const { ui } = portfolio[language];
  const t = showcase[language].hero;
  const root = usePointerLight<HTMLElement>();

  // The three parts of the sentence light up in turn, each with its card. Nothing moves between two beats.
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    let beat = 0;
    const id = window.setInterval(() => {
      if (document.hidden || el.hasAttribute("data-paused")) return;
      el.dataset.beat = String(beat++ % 3);
    }, 3000);
    return () => window.clearInterval(id);
  }, [root]);

  return (
    <section ref={root} id="top" className="hero field">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <h1>
            <span>{t.name}</span> <span className="hero-role">{t.role}</span>
          </h1>
          <p className="hero-focus">{t.focus}</p>
          <p className="hero-statement">
            {t.statement.map(({ text, href }) =>
              href ? (
                <a key={text} href={href}>
                  {text}
                </a>
              ) : (
                text
              ),
            )}
          </p>
          <div className="hero-actions mt-7 flex flex-wrap items-center gap-3">
            <ArrowLink href="#experience" variant="sun">
              {t.experience}
            </ArrowLink>
            <DownloadButton href={cvHref} label={ui.downloadCv} busyLabel={ui.downloadingCv} doneLabel={ui.downloadedCv} />
          </div>
        </div>

        <div className="me">
          <div className="me-stage">
            <div className="me-portrait">
              <EngravedPortrait alt="Mohamed Naja" toggle={ui.portraitToggle} />
            </div>
            <a href="#education" className="me-card me-school">
              <span className="me-in">
                <img src={polytechLogo} alt="Polytech Lyon" width={341} height={106} />
                <b>{t.degree}</b>
                <span>{t.school}</span>
              </span>
            </a>
            <a href="#experience" className="me-card me-work">
              <span className="me-in">
                <b>{t.work}</b>
                <span>{t.workNote}</span>
                <span className="me-banks">
                  {banks.map((bank) => (
                    <img key={bank.alt} src={bank.src} alt={bank.alt} />
                  ))}
                </span>
              </span>
            </a>
            <a href="#skills" className="me-card me-keys" aria-label={`${ui.stack}: ${keys.join(", ")}`}>
              <span className="me-in">
                {keys.map((key, i) => (
                  <kbd key={key} style={{ "--i": i } as CSSProperties}>
                    {key}
                  </kbd>
                ))}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
