import { type CSSProperties, useEffect, useRef } from "react";
import hpsLogo from "../assets/logos/hps-light.webp";
import { education, type Language, type portfolio } from "../data/portfolio";
import { schoolLogos } from "./Formation";

type Content = (typeof portfolio)[Language];

/** Studies and work on one line, oldest first, so the whole story reads at a glance. */
export function CareerPath({ content, language }: { content: Content; language: Language }) {
  const ref = useRef<HTMLOListElement>(null);
  const { about, experienceIntro, ui } = content;
  const { employer } = experienceIntro;
  const schools = education[language].map((item) => ({
    id: item.logo,
    href: "#education",
    years: item.period.match(/\d{4}/g) ?? [],
    title: item.title,
    place: item.school,
    note: item.logo === "polytech" ? ui.inProgress : undefined,
    logo: schoolLogos[item.logo],
  }));
  const work = { id: "hps", href: "#experience", years: employer.period.match(/\d{4}/g) ?? [], title: employer.role, place: "HPS", note: about.pathWork, logo: { src: hpsLogo, alt: "HPS", width: undefined, height: undefined } };
  const stops = [...schools.filter((s) => s.id !== "polytech").reverse(), work, ...schools.filter((s) => s.id === "polytech")];

  // The line is drawn once, when it comes into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.seen = "true";
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={ref} className="path" aria-label={about.path}>
      {stops.map(({ id, href, years, title, place, note, logo }, i) => (
        <li key={id} data-stop={id} style={{ "--i": i } as CSSProperties}>
          <a href={href}>
            <span className="path-logo">
              <img {...logo} />
            </span>
            <span className="path-text">
              <span className="path-years">{years.join(" – ")}</span>
              <b>{title}</b>
              <span>{place}</span>
              {note && <em>{note}</em>}
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}
