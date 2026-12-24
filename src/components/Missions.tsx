import type { CSSProperties } from "react";
import absaLogo from "../assets/logos/absa.svg";
import ersteLogo from "../assets/logos/erste.svg";
import fnbLogo from "../assets/logos/fnb.svg";
import hpsLight from "../assets/logos/hps-light.webp";
import hsbcLogo from "../assets/logos/hsbc.svg";
import thalesLogo from "../assets/logos/thales.svg";
import { countries, land } from "../data/missionMap";
import type { Language, portfolio } from "../data/portfolio";
import { usePointerLight } from "../lib/pointerLight";
import { missionArt } from "./missionArt";

type Content = (typeof portfolio)[Language];
type Mission = Content["experience"][number];
type Props = { employer: Content["experienceIntro"]["employer"]; missions: Mission[]; active: number; onSelect: (index: number) => void };

const logos: Record<string, { src: string; alt: string; w: number; h: number; size: string }> = {
  hsbc: { src: hsbcLogo, alt: "HSBC UK", w: 392, h: 85, size: "h-[1.1rem]" },
  thales: { src: thalesLogo, alt: "Thales", w: 484, h: 57, size: "h-[0.7rem]" },
  absa: { src: absaLogo, alt: "Absa", w: 400, h: 400, size: "h-7" },
  erste: { src: ersteLogo, alt: "Erste Group", w: 268, h: 134, size: "h-7" },
  fnb: { src: fnbLogo, alt: "FNB, FirstRand", w: 33, h: 33, size: "h-7" },
};

// Positions on the 300 x 380 map. Pins mark the country of the mission, not an office.
const home = [70.4, 135.3];
const routes: Record<string, { country: keyof typeof countries; to: [number, number] }[]> = {
  hsbc: [{ country: "uk", to: [91.1, 49.9] }],
  thales: [{ country: "za", to: [184, 339.9] }],
  erste: [
    { country: "at", to: [142.2, 74.7] },
    { country: "hu", to: [157.4, 76.6] },
  ],
  fnb: [{ country: "za", to: [171, 354.7] }],
};

/** A flight path from HPS, bowed to the left of the straight line. */
function arc([x, y]: [number, number]) {
  const [hx, hy] = home;
  const bow = 0.28;
  return `M${hx} ${hy}Q${(hx + x) / 2 + (y - hy) * bow} ${(hy + y) / 2 - (x - hx) * bow} ${x} ${y}`;
}

function MissionMap({ mission, place }: { mission: Mission; place: string }) {
  const route = routes[mission.logos[0]];
  return (
    <div className="mission-map" aria-hidden="true">
      <svg viewBox="0 0 300 380">
        <path d={land} className="mission-land" />
        {Object.entries(countries).map(([id, d]) => (
          <path key={id} d={d} className="mission-country" data-on={route.some((r) => r.country === id)} />
        ))}
        <g key={mission.client}>
          {route.map(({ to }) => (
            <g key={to[0]}>
              <path d={arc(to)} pathLength={100} className="mission-arc" />
              <path d={arc(to)} pathLength={100} className="mission-comet" />
              <circle cx={to[0]} cy={to[1]} r="5" className="mission-ping" />
              <circle cx={to[0]} cy={to[1]} r="4" className="mission-pin" />
            </g>
          ))}
        </g>
        <circle cx={home[0]} cy={home[1]} r="5" fill="#fff" />
        <text x={home[0] - 9} y={home[1] - 9} textAnchor="end" className="mission-home">
          HPS
        </text>
      </svg>
      <p>
        {place} <span>→</span> <b key={mission.region}>{mission.region}</b>
      </p>
    </div>
  );
}

/** The client missions: choosing one flies there from HPS and shows what was built, drawn and in words. */
export function Missions({ employer, missions, active, onSelect }: Props) {
  const ref = usePointerLight<HTMLDivElement>();
  return (
    <div ref={ref} id="missions" className="missions field mt-8 scroll-mt-20">
      <header className="missions-employer">
        <img src={hpsLight} alt="HPS" width={320} height={83} />
        <p>
          <b>{employer.role}</b>
          <span>{employer.company}</span>
        </p>
        <p>
          <b>{employer.period}</b>
          <span>{employer.place}</span>
        </p>
        <p className="missions-note">{employer.note}</p>
      </header>

      <div className="missions-tabs" role="group" aria-label={employer.choose}>
        {missions.map((mission, i) => (
          <button key={mission.client} type="button" aria-pressed={active === i} onClick={() => onSelect(i)}>
            <span className="missions-logos">
              {mission.logos.map((key) => {
                const logo = logos[key];
                return (
                  <span key={key}>
                    <img src={logo.src} alt={logo.alt} width={logo.w} height={logo.h} className={logo.size} />
                  </span>
                );
              })}
            </span>
            <b>{mission.client}</b>
            <span>{mission.region}</span>
          </button>
        ))}
      </div>

      <div className="missions-stage">
        <MissionMap mission={missions[active]} place="Casablanca" />
        <div className="missions-panels">
          {missions.map((mission, i) => (
            <article key={mission.client} className="mission" data-on={active === i} inert={active !== i}>
              <div className="mission-copy">
                <h3>{mission.title}</h3>
                <p className="mission-period">{mission.period}</p>
                <ul className="mission-points">
                  {mission.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <ul className="mission-tags">
                  {mission.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <div className="mission-show">
                <div className="mission-art">{missionArt[mission.logos[0]]}</div>
                {mission.metrics.length > 0 && (
                  <dl className="mission-metrics">
                    {mission.metrics.map(([value, label], n) => (
                      <div key={label} style={{ "--n": n } as CSSProperties}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {"source" in mission && <p className="mission-source">{mission.source}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
