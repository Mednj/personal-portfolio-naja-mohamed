import incident1200 from "../assets/incident-incidents-1200.webp";
import incident800 from "../assets/incident-incidents-800.webp";
import job1000 from "../assets/jobwatcher-dashboard-1000.webp";
import ps5 from "../assets/ps5-watcher-900.webp";
import type { Language } from "../data/portfolio";
import { showcase } from "../data/showcase";
import { usePointerLight } from "../lib/pointerLight";
import { ArrowLink } from "./ArrowLink";

const shots = {
  jobwatcher: { src: job1000, srcSet: undefined, width: 1000, height: 625 },
  "incident-platform": { src: incident1200, srcSet: `${incident800} 800w, ${incident1200} 1200w`, width: 1200, height: 750 },
  "ps5-watcher": { src: ps5, srcSet: undefined, width: 900, height: 1127 },
};

/** The three projects side by side, told the same way, before the detail of each. */
export function ProjectOverview({ language }: { language: Language }) {
  const { labels, more, items } = showcase[language].overview;
  const ref = usePointerLight<HTMLUListElement>();
  return (
    <ul ref={ref} className="overview">
      {items.map(({ id, name, tag, problem, built, key, action }) => (
        <li key={id} data-project={id}>
          <a href={`#${id}`} className="overview-shot" tabIndex={-1} aria-hidden="true">
            <span className="win">
              <img {...shots[id]} sizes="(min-width: 1024px) 28vw, 90vw" alt="" loading="lazy" />
            </span>
          </a>
          <div className="overview-copy">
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
              <a href={`#${id}`} className="link-underline" aria-label={`${more} : ${name}`}>
                {more}
              </a>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
