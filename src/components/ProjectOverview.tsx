import guard1200 from "../assets/guard-dashboard-1200.webp";
import incident1200 from "../assets/incident-incidents-1200.webp";
import incident800 from "../assets/incident-incidents-800.webp";
import deals1200 from "../assets/deals-deals-1200.webp";
import deals800 from "../assets/deals-deals-800.webp";
import { jobShots } from "../data/jobScreens";
import type { Language } from "../data/portfolio";
import { showcase } from "../data/showcase";
import { usePointerLight } from "../lib/pointerLight";
import { ArrowLink } from "./ArrowLink";
import { TestCard } from "./TestCard";

const shotsIn = (language: Language) => ({
  "agent-pay-guard": { src: guard1200, srcSet: undefined, width: 1200, height: 1360 },
  jobwatcher: { src: jobShots[language].dashboard1000, srcSet: undefined, width: 1000, height: 625 },
  "incident-platform": { src: incident1200, srcSet: `${incident800} 800w, ${incident1200} 1200w`, width: 1200, height: 750 },
  "deals-watcher": { src: deals1200, srcSet: `${deals800} 800w, ${deals1200} 1200w`, width: 1200, height: 750 },
});

/** The projects told the same way, the main one first and larger, before the detail of each. */
export function ProjectOverview({ language }: { language: Language }) {
  const { labels, more, film, flagship, items } = showcase[language].overview;
  const shots = shotsIn(language);
  const ref = usePointerLight<HTMLUListElement>();
  return (
    <ul ref={ref} className="overview">
      {items.map(({ id, name, tag, problem, built, key, action }) => (
        <li key={id} data-project={id}>
          <a href={`#${id}`} className="overview-shot" tabIndex={-1} aria-hidden="true">
            <span className="win">
              <img {...shots[id]} sizes={id === "agent-pay-guard" ? "(min-width: 640px) 60vw, 90vw" : "(min-width: 1024px) 28vw, 90vw"} alt="" loading="lazy" />
            </span>
            {id === "agent-pay-guard" && <TestCard label={showcase[language].testCard} />}
          </a>
          <div className="overview-copy">
            {id === "agent-pay-guard" && <p className="label mb-3">{flagship}</p>}
            <h3>{name}</h3>
            <p className="overview-tag">{tag}</p>
            <dl>
              {[problem, built, key].map((text, i) => (
                <div key={labels[i]}>
                  <dt>{labels[i]}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            <div className="overview-links">
              <ArrowLink href={action.href} variant="solid" external={action.href.startsWith("http")}>
                {action.label}
              </ArrowLink>
              <a href={`#${id}`} className="link-underline" aria-label={`${id === "agent-pay-guard" ? film : more} : ${name}`}>
                {id === "agent-pay-guard" ? film : more}
              </a>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
