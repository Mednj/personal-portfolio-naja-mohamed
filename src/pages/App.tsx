import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import incidentGuided from "../assets/incident-guided.webp";
import incidentGuided1200 from "../assets/incident-guided-1200.webp";
import incidentGuided800 from "../assets/incident-guided-800.webp";
import incidentIncidents from "../assets/incident-incidents.webp";
import incidentIncidents1200 from "../assets/incident-incidents-1200.webp";
import incidentIncidents800 from "../assets/incident-incidents-800.webp";
import incidentOverview from "../assets/incident-overview.webp";
import incidentOverview1200 from "../assets/incident-overview-1200.webp";
import incidentOverview800 from "../assets/incident-overview-800.webp";
import incidentPipeline from "../assets/incident-pipeline.webp";
import incidentPipeline1200 from "../assets/incident-pipeline-1200.webp";
import incidentPipeline800 from "../assets/incident-pipeline-800.webp";
import jobDashboard from "../assets/jobwatcher-dashboard.webp";
import jobDashboard1000 from "../assets/jobwatcher-dashboard-1000.webp";
import jobLight from "../assets/jobwatcher-light.webp";
import jobLight1000 from "../assets/jobwatcher-light-1000.webp";
import jobSources from "../assets/jobwatcher-sources.webp";
import jobSources1000 from "../assets/jobwatcher-sources-1000.webp";
import jobMobile from "../assets/jobwatcher-mobile.webp";
import jobTelegram from "../assets/jobwatcher-telegram.webp";
import jobTelegramActions from "../assets/jobwatcher-telegram-actions.webp";
import jobCicd from "../assets/jobwatcher-cicd.webp";
import jobArchitecture from "../assets/jobwatcher-architecture.webp";
import jobArchitecture1200 from "../assets/jobwatcher-architecture-1200.webp";
import portrait240 from "../assets/portrait-240.webp";
import portrait480 from "../assets/portrait-480.webp";
import watcherScreenshot from "../assets/ps5-watcher.webp";
import watcherScreenshot900 from "../assets/ps5-watcher-900.webp";
import absaLogo from "../assets/logos/absa.svg";
import ersteLogo from "../assets/logos/erste.svg";
import fnbLogo from "../assets/logos/fnb.svg";
import hpsDark from "../assets/logos/hps-dark.webp";
import hpsLight from "../assets/logos/hps-light.webp";
import hsbcLogo from "../assets/logos/hsbc.svg";
import thalesLogo from "../assets/logos/thales.svg";
import cpgeLogo from "../assets/schools/cpge.webp";
import emsiLogo from "../assets/schools/emsi.webp";
import polytechLogo from "../assets/schools/polytech-lyon.webp";
import { ArrowLink } from "../components/ArrowLink";
import { Clock } from "../components/Clock";
import { DownloadButton } from "../components/motion/DownloadButton";
import { Glide } from "../components/motion/Glide";
import { HandoffImage } from "../components/motion/HandoffImage";
import { HoldButton } from "../components/motion/HoldButton";
import { Magnetic } from "../components/motion/Magnetic";
import { ProgressFace } from "../components/motion/ProgressFace";
import { SearchExpand } from "../components/motion/SearchExpand";
import { Navbar } from "../components/Navbar";
import { Rich } from "../components/Rich";
import { SectionHeader } from "../components/SectionHeader";
import {
  awsLearning,
  certifications,
  cloudPractice,
  contactFormKey,
  cvHref,
  dealWatcher,
  dealWatcherStack,
  education,
  email,
  github,
  jobWatcher,
  jobWatcherStack,
  type Language,
  linkedin,
  phone,
  portfolio,
  skills,
} from "../data/portfolio";
import { trackProgress } from "../lib/motion";
import { findUsage } from "../lib/techSearch";
import { useReveal } from "../lib/useReveal";

type Content = (typeof portfolio)[Language];
type Ui = Content["ui"];

const clientLogos: Record<string, { src: string; alt: string; className: string; w: number; h: number }> = {
  hsbc: { src: hsbcLogo, alt: "HSBC UK", className: "h-5 sm:h-7", w: 392, h: 85 },
  thales: { src: thalesLogo, alt: "Thales", className: "h-3 sm:h-5", w: 484, h: 57 },
  absa: { src: absaLogo, alt: "Absa", className: "h-7 sm:h-9", w: 400, h: 400 },
  erste: { src: ersteLogo, alt: "Erste Group", className: "h-8 sm:h-10", w: 268, h: 134 },
  fnb: { src: fnbLogo, alt: "FNB, FirstRand", className: "h-7 sm:h-9", w: 33, h: 33 },
};

const schoolLogos: Record<string, { src: string; alt: string; w: number; h: number; tile: string; img: string }> = {
  polytech: { src: polytechLogo, alt: "Polytech Lyon", w: 341, h: 106, tile: "px-3 sm:px-4", img: "h-7 w-auto sm:h-8" },
  emsi: { src: emsiLogo, alt: "EMSI", w: 208, h: 204, tile: "w-12 justify-center sm:w-14", img: "h-9 w-auto sm:h-10" },
  cpge: { src: cpgeLogo, alt: "CPGE", w: 225, h: 225, tile: "w-12 sm:w-14", img: "h-full w-full object-cover" },
};

const delay = (ms: number) => ({ ["--delay" as string]: `${ms}ms` });

const ticker = [
  "Java 17",
  "Spring Boot",
  "Kafka",
  "Avro",
  "Schema Registry",
  "Kubernetes",
  "Helm",
  "gRPC",
  "PostgreSQL",
  "Oracle",
  "Docker",
  "Python",
  "FastAPI",
  "PowerCARD",
  "Visa",
  "Mastercard",
];

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return saved === "en" || saved === "fr" ? saved : "fr";
  });
  const [loaded, setLoaded] = useState(false);
  const [mission, setMission] = useState<number | null>(0);
  const content = portfolio[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.metaTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", content.metaDescription);
    localStorage.setItem("language", language);
  }, [content.metaDescription, content.metaTitle, language]);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setLoaded(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  useReveal(language);

  function goToMission(index: number) {
    const root = document.documentElement;
    root.classList.add("instant-accordion");
    flushSync(() => setMission(index));
    const target = document.getElementById(`mission-${index}`);
    target?.classList.add("is-in");
    target?.scrollIntoView();
    root.classList.remove("instant-accordion");
  }

  return (
    <div className={`grain min-h-screen ${loaded ? "is-loaded" : ""}`}>
      <Navbar language={language} onLanguageChange={setLanguage} />
      <main id="home">
        <Hero content={content} />
        <About content={content} />
        <Experience content={content} open={mission} setOpen={setMission} />
        <Projects content={content} language={language} />
        <Skills content={content} language={language} onMission={goToMission} />
        <Education content={content} language={language} />
        <Contact content={content} />
      </main>
      <Footer content={content} />
    </div>
  );
}

/* ------------------------------------------------------------------ Hero */

function Hero({ content }: { content: Content }) {
  const { hero, ui } = content;
  return (
    <section className="relative flex flex-col pt-24 md:min-h-[100svh]">
      <div className="shell flex flex-1 flex-col">
        <div className="grid grid-cols-2 gap-4 border-b hairline pb-4 md:grid-cols-4">
          <p className="label">{hero.role}</p>
          <p className="label hidden md:block">{hero.focus}</p>
          <p className="label hidden md:block">45.76° N, 4.88° E</p>
          <p className="label flex items-center justify-end gap-2">
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-signal" />
            {hero.status}
          </p>
        </div>

        <h1 className="mt-[4vh] select-none font-medium leading-[0.82] tracking-tightest" aria-label="Mohamed Naja">
          <span className="mask-line text-[clamp(4.2rem,17.5vw,17rem)]">
            <span style={delay(100)}>Mohamed</span>
          </span>
          <span className="mask-line text-[clamp(4.2rem,17.5vw,17rem)]">
            <span style={delay(220)}>
              <span className="flex items-end justify-end gap-[2vw]">
              <span className="relative mb-[0.08em] hidden aspect-[4/5] w-[clamp(7rem,13vw,13rem)] overflow-hidden rounded-[0.4rem] md:block">
                <img
                  src={portrait480}
                  srcSet={`${portrait240} 240w, ${portrait480} 480w`}
                  sizes="13vw"
                  alt=""
                  className="portrait h-full w-full object-cover object-[50%_20%]"
                  width={480}
                  height={480}
                  fetchPriority="high"
                />
              </span>
              <span>
                Naja<span className="text-signal">.</span>
              </span>
              </span>
            </span>
          </span>
        </h1>

        <div className="mt-auto grid gap-10 pb-8 pt-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="flex items-start gap-5 lg:col-span-6">
            <img
              src={portrait240}
              alt="Mohamed NAJA"
              className="portrait aspect-[4/5] w-24 shrink-0 rounded-[0.3rem] object-cover object-[50%_20%] md:hidden"
              width={240}
              height={240}
            />
            <p className="reveal max-w-xl text-[clamp(1.35rem,2.2vw,2rem)] leading-[1.2] tracking-tight" style={delay(400)}>
              <Rich text={hero.statement} accent />
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-4 lg:col-span-5 lg:col-start-8">
            {hero.stats.map(([value, label], i) => (
              <div key={label} className="reveal border-t hairline pt-3" style={delay(480 + i * 80)}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-[clamp(2rem,3.6vw,3.4rem)] font-medium leading-none tracking-tightest tabular-nums">{value}</dd>
                <dd className="mt-2 text-sm leading-snug text-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-y hairline">
        <div className="shell flex items-center gap-6 py-3">
          <a href="#about" className="label hidden shrink-0 items-center gap-2 text-ink sm:flex">
            <ArrowDown size={12} /> {ui.scroll}
          </a>
          <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
            <div className="flex w-max animate-marquee gap-8 font-mono text-xs uppercase tracking-[0.1em] text-muted">
              {[...ticker, ...ticker].map((item, i) => (
                <span key={i} className="flex items-center gap-8 whitespace-nowrap">
                  <span>
                    <span className="text-signal">TX-{String((i % ticker.length) + 1).padStart(4, "0")}</span> {item}{" "}
                    <span className="text-ink">✓</span>
                  </span>
                  <span aria-hidden>/</span>
                </span>
              ))}
            </div>
          </div>
          <span className="label hidden shrink-0 md:inline">
            {ui.localTime} <Clock />
          </span>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- About */

function About({ content }: { content: Content }) {
  const { about } = content;
  return (
    <section id="about" className="scroll-mt-16 py-24 sm:py-36">
      <div className="shell">
        <SectionHeader index={about.index} eyebrow={about.eyebrow} title={about.title} />
        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <dl className="order-2 grid grid-cols-2 gap-x-6 gap-y-8 self-start lg:order-1 lg:col-span-3 lg:grid-cols-1">
            {about.facts.map(([label, value], i) => (
              <div key={label} className="reveal" style={delay(i * 60)}>
                <dt className="label">{label}</dt>
                <dd className="mt-2 text-base leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="order-1 lg:order-2 lg:col-span-8 lg:col-start-5">
            <p className="reveal max-w-[40ch] text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.4]">{about.lead}</p>
            <div className="mt-10 grid gap-8 text-[17px] leading-[1.75] text-muted md:grid-cols-2">
              {about.paragraphs.map((paragraph, i) => (
                <p key={paragraph} className="reveal" style={delay(100 + i * 80)}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Experience */

function Experience({ content, open, setOpen }: { content: Content; open: number | null; setOpen: (index: number | null) => void }) {
  const { experienceIntro: intro, experience, ui } = content;

  return (
    <section id="experience" className="scroll-mt-16 band py-24 sm:py-36">
      <div className="shell">
        <SectionHeader index={intro.index} eyebrow={intro.eyebrow} title={intro.title} intro={intro.intro} />

        <div className="reveal mt-16 grid gap-6 border-y border-line/15 py-8 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            <p className="label">{ui.employer}</p>
            <img src={hpsDark} alt="HPS" className="mt-5 h-9 w-auto dark:hidden" width={320} height={83} />
            <img src={hpsLight} alt="HPS" className="mt-5 hidden h-9 w-auto dark:block" width={320} height={83} />
          </div>
          <div className="md:col-span-5">
            <p className="text-2xl font-medium tracking-tight">{intro.employer.company}</p>
            <p className="mt-1 font-serif text-xl italic text-signal">{intro.employer.role}</p>
          </div>
          <div className="text-base leading-[1.65] text-muted md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-ink">
              {intro.employer.period} · {intro.employer.place}
            </p>
            <p className="mt-3">{intro.employer.note}</p>
          </div>
        </div>

        <ol className="mt-4">
          {experience.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.client} id={`mission-${i}`} className="reveal scroll-mt-20 border-b border-line/15" style={delay(i * 70)}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-7 text-left md:grid-cols-12 md:gap-8"
                >
                  <span className="font-mono text-xs text-muted md:col-span-1">02.{i + 1}</span>
                  <span className="flex flex-col gap-4 md:col-span-4">
                    <span className="flex flex-wrap gap-2">
                      {item.logos.map((key) => {
                        const logo = clientLogos[key];
                        return (
                          <span key={key} className="flex h-11 items-center rounded-md border border-black/5 bg-white px-3 shadow-sm sm:h-14 sm:px-4">
                            <img src={logo.src} alt={logo.alt} className={`${logo.className} w-auto`} width={logo.w} height={logo.h} loading="lazy" />
                          </span>
                        );
                      })}
                    </span>
                    <span className="block text-[clamp(1.8rem,3.4vw,3rem)] font-medium leading-none tracking-tightest transition-colors duration-300 group-hover:text-signal">
                      {item.client}
                    </span>
                  </span>
                  <span className="col-span-3 col-start-2 row-start-2 text-base text-ink/80 md:col-span-4 md:col-start-auto md:row-start-auto">
                    {item.title}
                    {item.metrics.length > 0 && (
                      <span className="mt-2 block font-mono text-xs uppercase leading-6 tracking-[0.08em] text-signal">
                        {item.metrics.slice(0, 2).map(([v, l]) => `${v} ${l}`).join(" · ")}
                      </span>
                    )}
                  </span>
                  <span className="hidden font-mono text-xs uppercase tracking-[0.1em] text-muted md:col-span-2 md:block">
                    {item.region}
                  </span>
                  <span className="col-start-3 row-start-1 flex justify-end md:col-span-1 md:col-start-auto md:row-start-auto">
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-full border transition-all duration-500 ${
                        isOpen ? "rotate-45 border-signal bg-signal text-paper" : "border-line/25 group-hover:border-signal"
                      }`}
                    >
                      <Plus size={16} />
                    </span>
                  </span>
                </button>
                <div className="accordion" data-open={isOpen}>
                  <div>
                    <div className="grid gap-8 pb-10 md:grid-cols-12 md:gap-8">
                      <div className="md:col-span-4 md:col-start-2">
                        <p className="font-serif text-xl italic text-ink/80">{item.period}</p>
                        {item.metrics.length > 0 && (
                          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6">
                            {item.metrics.map(([value, label]) => (
                              <div key={label}>
                                <p className="text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-none tracking-tightest">{value}</p>
                                <p className="mt-2 text-sm text-muted">{label}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="md:col-span-6">
                        <ul className="space-y-4">
                          {item.bullets.map((bullet, b) => (
                            <li key={bullet} className="grid grid-cols-[2rem_1fr] text-[17px] leading-[1.7] text-ink/85">
                              <span className="font-mono text-xs leading-7 text-signal">{String(b + 1).padStart(2, "0")}</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-6 font-mono text-[11px] uppercase leading-6 tracking-[0.1em] text-muted">
                          {item.tags.join(" · ")}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Projects */

function Projects({ content, language }: { content: Content; language: Language }) {
  const { projects: p, ui } = content;
  const jobs = jobWatcher[language];
  const watcher = dealWatcher[language];
  const [jobView, setJobView] = useState(0);
  const jobScreens = [
    { src: jobDashboard1000, full: jobDashboard, w: 1800, label: language === "fr" ? "Radar des offres" : "Opportunity radar" },
    { src: jobLight1000, full: jobLight, w: 1400, label: language === "fr" ? "Mode clair" : "Light mode" },
    { src: jobSources1000, full: jobSources, w: 1400, label: language === "fr" ? "Performance des sources" : "Source performance" },
  ];
  const jobPhones = [jobMobile, jobTelegram, jobTelegramActions];
  const [incidentView, setIncidentView] = useState(0);
  const incidentScreens = [
    { full: incidentIncidents, m: incidentIncidents1200, s: incidentIncidents800, label: "Incidents" },
    { full: incidentOverview, m: incidentOverview1200, s: incidentOverview800, label: language === "fr" ? "Vue d’ensemble" : "Overview" },
    { full: incidentGuided, m: incidentGuided1200, s: incidentGuided800, label: language === "fr" ? "Démo guidée" : "Guided demo" },
    { full: incidentPipeline, m: incidentPipeline1200, s: incidentPipeline800, label: language === "fr" ? "Pipeline Kafka" : "Kafka pipeline" },
  ];

  return (
    <section id="projects" className="scroll-mt-16 py-24 sm:py-36">
      <div className="shell">
        <SectionHeader index={p.index} eyebrow={p.eyebrow} title={p.title} intro={p.intro} />

        {/* Case 01 — Incident platform */}
        <article id="incident-platform" className="scroll-mt-20 mt-20">
          <CaseHeader n="03.1" kicker={p.kicker} title={p.projectTitle} />
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p className="reveal text-xl leading-[1.6]">{p.description}</p>
              <div className="reveal mt-8 flex flex-wrap gap-3" style={delay(80)}>
                <ArrowLink href={p.liveDemoUrl} variant="solid" external>
                  {p.liveDemoLabel}
                </ArrowLink>
                <ArrowLink href={p.repoUrl} external>
                  {p.repoLabel}
                </ArrowLink>
              </div>
              <dl className="mt-12 grid grid-cols-3 gap-4">
                {p.metrics.map(([value, label], i) => (
                  <div key={label} className="reveal border-t hairline pt-3" style={delay(i * 70)}>
                    <dt className="sr-only">{label}</dt>
                    <dd className="text-5xl font-medium leading-none tracking-tightest">{value}</dd>
                    <dd className="mt-2 text-sm leading-snug text-muted">{label}</dd>
                  </div>
                ))}
              </dl>
              <dl className="mt-10 space-y-5 border-t hairline pt-6">
                <MetaRow label={ui.status} value={p.status} />
                <MetaRow label={ui.stack} value={p.stack.join(" · ")} />
              </dl>
            </div>
            <div className="lg:col-span-7">
              <Frame caption={ui.incidentCaption}>
                <a href={incidentScreens[incidentView].full} target="_blank" rel="noreferrer" className="block">
                  <HandoffImage
                    key={incidentScreens[incidentView].m}
                    src={incidentScreens[incidentView].m}
                    srcSet={`${incidentScreens[incidentView].s} 800w, ${incidentScreens[incidentView].m} 1200w, ${incidentScreens[incidentView].full} 2000w`}
                    sizes="(min-width: 1024px) 55vw, 92vw"
                    loading="lazy"
                    alt={`${p.projectTitle}: ${incidentScreens[incidentView].label}`}
                    className="aspect-[16/10] w-full object-cover object-top"
                    width={2000}
                    height={1250}
                  />
                </a>
              </Frame>
              <div className="relative mt-3 grid grid-cols-4 gap-2" role="group" aria-label={p.projectTitle}>
                {incidentScreens.map((screen, i) => (
                  <button
                    key={i}
                    data-glide
                    type="button"
                    onClick={() => setIncidentView(i)}
                    aria-pressed={incidentView === i}
                    className="overflow-hidden rounded-[0.35rem] border hairline text-left transition-colors hover:border-signal"
                  >
                    <img src={screen.s} alt="" className="aspect-[16/10] w-full object-cover object-left-top" width={800} height={500} loading="lazy" />
                    <span className="block border-t hairline px-2.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                      {screen.label}
                    </span>
                  </button>
                ))}
                <Glide active={incidentView} className="rounded-[0.35rem] border-2 border-ink" />
              </div>
            </div>
          </div>
          <Notes title={ui.engineering} items={p.highlights} note={p.note} />
        </article>

        {/* Case 02 — JobWatcher */}
        <article id="jobwatcher" className="scroll-mt-20 mt-32">
          <CaseHeader n="03.2" kicker={jobs.eyebrow} title="JobWatcher" />
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <figure className="reveal overflow-hidden rounded-[0.4rem] border hairline bg-[#10171c]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-white/60">
                  <span>JobWatcher / {jobScreens[jobView].label}</span>
                  <span className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-signal" />
                  </span>
                </div>
                <a href={jobScreens[jobView].full} target="_blank" rel="noreferrer" className="block">
                  <HandoffImage
                    key={jobScreens[jobView].src}
                    src={jobScreens[jobView].src}
                    srcSet={`${jobScreens[jobView].src} 1000w, ${jobScreens[jobView].full} ${jobScreens[jobView].w}w`}
                    sizes="(min-width: 1024px) 55vw, 92vw"
                    alt={`JobWatcher: ${jobScreens[jobView].label}`}
                    className="aspect-[8/5] w-full object-cover object-left-top"
                    width={1000}
                    height={625}
                    loading="lazy"
                  />
                </a>
              </figure>
              <div className="relative mt-3 flex flex-wrap gap-2" role="group" aria-label="JobWatcher screenshots">
                <Glide active={jobView} className="rounded-full bg-ink" />
                {jobScreens.map((screen, i) => (
                  <button
                    key={i}
                    data-glide
                    type="button"
                    onClick={() => setJobView(i)}
                    aria-pressed={jobView === i}
                    className={`relative rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-300 ${
                      jobView === i ? "border-transparent text-paper" : "hairline text-muted hover:border-signal hover:text-ink"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")} {screen.label}
                  </button>
                ))}
              </div>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                {jobs.screensNote}
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="reveal text-xl leading-[1.6]">{jobs.description}</p>
              <div className="reveal mt-8 flex flex-wrap gap-3" style={delay(80)}>
                <ArrowLink href="https://job-watcher.yndevs.com/" variant="solid" external>
                  {jobs.liveLabel}
                </ArrowLink>
                <ArrowLink href="https://github.com/Mednj/job-watcher" external>
                  {jobs.repoLabel}
                </ArrowLink>
                <ArrowLink href="https://github.com/Mednj/mcp-integration-for-job-application" external>
                  {jobs.mcpLabel}
                </ArrowLink>
              </div>
              <dl className="mt-10 space-y-5 border-t hairline pt-6">
                <MetaRow
                  label={ui.stack}
                  value={jobWatcherStack.join(" · ")}
                />
              </dl>
            </div>
          </div>
          {/* Dashboard ↔ Telegram */}
          <div className="mt-20 grid gap-10 border-t hairline pt-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p className="label">{jobs.telegram.kicker}</p>
              <p className="reveal mt-4 text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-[1.05] tracking-tightest">{jobs.telegram.title}</p>
              <p className="mt-5 text-[17px] leading-[1.65] text-muted">{jobs.telegram.intro}</p>
              <StepList steps={jobs.telegram.steps} />
            </div>
            <div className="lg:col-span-7">
              <div className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
                {jobPhones.map((src, i) => (
                  <figure key={src} className="reveal w-[62%] shrink-0 snap-start sm:w-auto" style={delay(i * 80)}>
                    <a href={src} target="_blank" rel="noreferrer" className="block rounded-[1.7rem] border border-white/10 bg-[#0b0f13] p-1.5 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.6)]">
                      <HandoffImage wrapperClassName="rounded-[1.3rem]" src={src} alt={`JobWatcher: ${jobs.telegram.phones[i]}`} className="aspect-[6/13] w-full rounded-[1.3rem] object-cover object-top" width={600} height={1300} loading="lazy" />
                    </a>
                    <figcaption className="mt-3 font-mono text-[11px] uppercase leading-5 tracking-[0.08em] text-muted">
                      <span className="text-signal">{String(i + 1).padStart(2, "0")}</span> {jobs.telegram.phones[i]}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{jobs.telegram.phoneNote}</p>
            </div>
          </div>

          <div className="mt-20 border-t hairline pt-10">
            <p className="label">{jobs.architectureTitle}</p>
            <div className="mt-5">
              <Frame caption={jobs.architectureCaption}>
                <a href={jobArchitecture} target="_blank" rel="noreferrer" className="block">
                  <HandoffImage
                    src={jobArchitecture1200}
                    srcSet={`${jobArchitecture1200} 1200w, ${jobArchitecture} 2080w`}
                    sizes="92vw"
                    loading="lazy"
                    alt={jobs.architectureTitle}
                    className="w-full"
                    width={2080}
                    height={1090}
                  />
                </a>
              </Frame>
            </div>
          </div>
          {/* Deployment & testing */}
          <div className="mt-20 grid gap-10 border-t hairline pt-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p className="label">{jobs.deploy.kicker}</p>
              <p className="reveal mt-4 text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-[1.05] tracking-tightest">{jobs.deploy.title}</p>
              <p className="mt-5 text-[17px] leading-[1.65] text-muted">{jobs.deploy.intro}</p>
              <StepList steps={jobs.deploy.steps} />
              <div className="mt-8">
                <ArrowLink href="https://github.com/Mednj/job-watcher/blob/main/docs/CI_CD.md" external>
                  {jobs.deploy.docsLabel}
                </ArrowLink>
              </div>
            </div>
            <div className="lg:col-span-7">
              <Frame caption={jobs.deploy.caption}>
                <a href={jobCicd} target="_blank" rel="noreferrer" className="block">
                  <HandoffImage src={jobCicd} alt={jobs.deploy.title} className="w-full" width={1344} height={1038} loading="lazy" />
                </a>
              </Frame>
            </div>
          </div>
          <Notes title={ui.engineering} items={jobs.highlights} note={jobs.note} />
        </article>

        {/* Case 03 — PS5 Deals Watcher */}
        <article id="ps5-watcher" className="scroll-mt-20 mt-32">
          <CaseHeader n="03.3" kicker={watcher.eyebrow} title={watcher.title} />
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p className="reveal text-xl leading-[1.6]">{watcher.description}</p>
              <div className="reveal mt-8 flex flex-wrap gap-3" style={delay(80)}>
                <ArrowLink href="https://github.com/Mednj/ps5-deal-watcher" external>
                  {watcher.repoLabel}
                </ArrowLink>
                <ArrowLink href="https://github.com/Mednj/ps5-deal-watcher#readme" external>
                  README
                </ArrowLink>
              </div>
              <div className="mt-12 border-t hairline pt-6">
                <p className="label">{ui.architecture}</p>
                <ol className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                  {watcher.flow.map((step, i) => (
                    <li key={step} className="flex items-center gap-3">
                      <span className="rounded-full border hairline px-3 py-1.5">{step}</span>
                      {i < watcher.flow.length - 1 ? <span className="text-signal">→</span> : null}
                    </li>
                  ))}
                </ol>
              </div>
              <dl className="mt-10 space-y-5 border-t hairline pt-6">
                <MetaRow label={ui.stack} value={dealWatcherStack.join(" · ")} />
              </dl>
            </div>
            <div className="lg:col-span-7">
              <Frame caption={ui.watcherCaption}>
                <a href={watcherScreenshot} target="_blank" rel="noreferrer">
                  <HandoffImage
                    src={watcherScreenshot900}
                    alt={language === "fr" ? "Capture réelle du tableau de bord PS5 Deals Watcher" : "Actual PS5 Deals Watcher dashboard screenshot"}
                    className="max-h-[560px] w-full object-cover object-top"
                    width={900}
                    height={1127}
                    loading="lazy"
                  />
                </a>
              </Frame>
            </div>
          </div>
          <Notes title={ui.engineering} items={watcher.highlights} note={watcher.note} />
        </article>
      </div>
    </section>
  );
}

function CaseHeader({ n, kicker, title }: { n: string; kicker: string; title: string }) {
  return (
    <header className="grid gap-4 border-t border-line/40 pt-5 lg:grid-cols-12 lg:gap-8">
      <p className="label lg:col-span-3">
        <span className="text-ink">{n}</span>
        <span className="mx-2">—</span>
        {kicker}
      </p>
      <h3 className="reveal text-[clamp(2.2rem,4.6vw,4.4rem)] font-medium leading-[0.95] tracking-tightest lg:col-span-9">{title}</h3>
    </header>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] gap-4 text-sm">
      <dt className="label pt-0.5">{label}</dt>
      <dd className="leading-relaxed">{value}</dd>
    </div>
  );
}

function Frame({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <figure className="reveal">
      <div className="overflow-hidden rounded-[0.4rem] border hairline bg-white">{children}</div>
      <figcaption className="mt-3 font-mono text-[11px] uppercase leading-5 tracking-[0.08em] text-muted">{caption}</figcaption>
    </figure>
  );
}

function StepList({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="mt-8">
      {steps.map((step, i) => (
        <li key={step.title} className="reveal grid grid-cols-[2.5rem_1fr] border-t hairline py-4" style={delay(i * 60)}>
          <span className="font-mono text-xs leading-6 text-signal">{String(i + 1).padStart(2, "0")}</span>
          <span>
            <span className="block font-medium">{step.title}</span>
            <span className="mt-1 block text-[15px] leading-[1.6] text-muted">{step.text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function Notes({ title, items, note }: { title: string; items: string[]; note: string }) {
  return (
    <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-8">
      <p className="label lg:col-span-3">{title}</p>
      <div className="lg:col-span-9">
        <ol className="grid gap-x-8 md:grid-cols-2">
          {items.map((item, i) => (
            <li key={item} className="reveal grid grid-cols-[2.5rem_1fr] border-t hairline py-5 text-[17px] leading-[1.65]" style={delay((i % 2) * 60)}>
              <span className="font-mono text-xs leading-6 text-signal">{String(i + 1).padStart(2, "0")}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-base leading-[1.65] text-muted">{note}</p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Skills */

function Skills({ content, language, onMission }: { content: Content; language: Language; onMission: (index: number) => void }) {
  const { skillsIntro: intro } = content;
  const [query, setQuery] = useState("");
  const { isMatch, usage, listed } = findUsage(query, content, language);
  const searching = query.trim() !== "";
  const chip = "inline-block rounded-full border border-line/25 px-3 py-1.5 text-sm transition-colors hover:border-signal hover:text-signal";
  return (
    <section id="skills" className="scroll-mt-16 border-t hairline py-24 sm:py-36">
      <div className="shell">
        <SectionHeader index={intro.index} eyebrow={intro.eyebrow} title={intro.title} />

        <div className="mt-16 grid gap-px overflow-hidden rounded-[0.4rem] border hairline bg-line/15 md:grid-cols-3">
          {cloudPractice[language].map((item, i) => (
            <article key={item.title} className="reveal flex flex-col bg-paper p-7" style={delay(i * 80)}>
              <span className="font-mono text-xs text-signal">0{i + 1}</span>
              <h3 className="mt-10 text-2xl font-medium tracking-tight">{item.title}</h3>
              <p className="mt-3 text-base leading-[1.65] text-muted">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16">
          <SearchExpand
            label={intro.search.label}
            placeholder={intro.search.placeholder}
            clearLabel={intro.search.clear}
            value={query}
            onChange={setQuery}
          />
          <div className="accordion" data-open={searching}>
            <div role="status">
              {searching && (
                <div className="flex flex-wrap items-center gap-2 pt-5">
                  {usage.length > 0 ? (
                    <>
                      <span className="label mr-2">{intro.search.usedIn}</span>
                      {usage.map((hit) =>
                        hit.mission === undefined ? (
                          <a key={hit.label} href={hit.href} className={chip}>
                            {hit.label}
                          </a>
                        ) : (
                          <button key={hit.label} type="button" onClick={() => onMission(hit.mission!)} className={chip}>
                            {hit.label}
                          </button>
                        ),
                      )}
                    </>
                  ) : (
                    <span className="text-base text-muted">{listed ? intro.search.listed : intro.search.none}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8">
          {skills.map((group, i) => (
            <div key={group.group} className="reveal group grid gap-3 border-t hairline py-6 md:grid-cols-12 md:gap-8" style={delay(i * 40)}>
              <p className="label pt-2 md:col-span-3">
                <span className="text-ink">{String(i + 1).padStart(2, "0")}</span>
                <span className="mx-2">—</span>
                {group.group}
              </p>
              <p className="text-[clamp(1.2rem,2vw,1.7rem)] leading-[1.45] md:col-span-9">
                {group.items.map((item, j) => (
                  <span key={item}>
                    <span
                      className={`transition-[color,opacity] duration-300 hover:text-signal ${
                        searching ? (isMatch(item) ? "text-signal" : "opacity-30") : ""
                      }`}
                    >
                      {item}
                    </span>
                    {j < group.items.length - 1 ? (
                      <>
                        {"\u00a0"}
                        <span className="font-serif italic text-muted">/</span>{" "}
                      </>
                    ) : null}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Education */

function Education({ content, language }: { content: Content; language: Language }) {
  const { educationIntro: intro, ui } = content;
  const aws = awsLearning[language];
  return (
    <section id="education" className="scroll-mt-16 py-24 sm:py-36">
      <div className="shell">
        <SectionHeader index={intro.index} eyebrow={intro.eyebrow} title={intro.title} />

        <ol className="mt-16">
          {education[language].map((item, i) => (
            <li key={item.title} className="reveal grid gap-2 border-t hairline py-7 md:grid-cols-12 md:items-center md:gap-8" style={delay(i * 60)}>
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-muted md:col-span-3">{item.period}</span>
              <span className="text-[clamp(1.5rem,2.8vw,2.5rem)] font-medium leading-tight tracking-tightest md:col-span-6">{item.title}</span>
              <span className="flex items-center gap-3 text-muted md:col-span-3 md:justify-end">
                <span>{item.school}</span>
                <SchoolLogo id={item.logo} />
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-24 grid gap-8 lg:grid-cols-12">
          <p className="label lg:col-span-3">{intro.certTitle}</p>
          <ul className="lg:col-span-9">
            <li className="reveal grid gap-3 border-t hairline py-6 md:grid-cols-9 md:items-baseline md:gap-8">
              <span className="md:col-span-5">
                <span className="text-lg font-medium tracking-tight">{aws.title}</span>
                <span className="mt-2 block text-base leading-[1.65] text-muted">{aws.description}</span>
              </span>
              <span className="text-sm text-muted md:col-span-2">Amazon Web Services</span>
              <span className="md:col-span-2 md:text-right">
                <span className="inline-flex items-center gap-2 rounded-full border border-signal/50 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-signal">
                  <span className="h-1.5 w-1.5 animate-blink rounded-full bg-signal" />
                  {ui.inProgress}
                </span>
              </span>
            </li>
            {certifications.map((cert, i) => (
              <li key={cert.title} className="reveal border-t hairline last:border-b" style={delay(i * 50)}>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid gap-2 py-6 md:grid-cols-9 md:items-baseline md:gap-8"
                >
                  <span className="text-lg font-medium tracking-tight transition-colors group-hover:text-signal md:col-span-5">{cert.title}</span>
                  <span className="text-sm text-muted md:col-span-2">{cert.issuer}</span>
                  <span className="label flex items-center gap-1 text-ink md:col-span-2 md:justify-end">
                    {ui.viewCertificate}
                    <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SchoolLogo({ id }: { id: string }) {
  const logo = schoolLogos[id];
  if (!logo) return null;
  return (
    <span className={`flex h-12 shrink-0 items-center overflow-hidden rounded-md border border-black/5 bg-white shadow-sm sm:h-14 ${logo.tile}`}>
      <img src={logo.src} alt={logo.alt} width={logo.w} height={logo.h} loading="lazy" className={logo.img} />
    </span>
  );
}

/* --------------------------------------------------------------- Contact */

function Contact({ content }: { content: Content }) {
  const { contact, ui } = content;
  const items = [
    { label: contact.labels.email, value: email, href: `mailto:${email}` },
    { label: contact.labels.linkedin, value: "in/mohamed-naja", href: linkedin },
    { label: contact.labels.github, value: "Mednj", href: github },
    { label: contact.labels.phone, value: phone.label, href: phone.href },
    { label: contact.labels.location, value: "Lyon, France", href: null },
  ];

  return (
    <section id="contact" className="scroll-mt-16 band py-24 sm:py-36">
      <div className="shell">
        <p className="label">
          <span className="text-ink">({contact.index})</span>
          <span className="mx-2">—</span>
          {contact.eyebrow}
        </p>
        <h2 className="reveal mt-10 text-[clamp(3.5rem,13vw,13rem)] font-medium leading-[0.85] tracking-tightest">
          <Rich text={contact.title} accent />
        </h2>
        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p className="reveal max-w-xl text-xl leading-[1.6] text-ink/85">{contact.paragraph}</p>
            <ContactForm content={content} />
            <div className="reveal mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
              <span className="label">{contact.form.orDirect}</span>
              <a href={`mailto:${email}`} className="link-underline text-lg">
                {email}
              </a>
              <DownloadButton href={cvHref} label={ui.downloadCv} busyLabel={ui.downloadingCv} doneLabel={ui.downloadedCv} />
            </div>
          </div>
          <dl className="lg:col-span-5 lg:col-start-8">
            {items.map(({ label, value, href }, i) => (
              <div key={label} className="reveal grid grid-cols-[7rem_1fr] items-baseline gap-4 border-t border-line/15 py-4 last:border-b" style={delay(i * 50)}>
                <dt className="label">{label}</dt>
                <dd>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="link-underline break-all text-lg"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="text-lg">{value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function ContactForm({ content }: { content: Content }) {
  const f = content.contact.form;
  const [state, setState] = useState<"idle" | "sending" | "sent" | "cleared" | "error">("idle");
  const [progress, setProgress] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [dirty, setDirty] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const phase = state === "sending" ? "busy" : celebrate ? "done" : "idle";

  useEffect(() => {
    if (!celebrate) return;
    const id = window.setTimeout(() => setCelebrate(false), 1800);
    return () => window.clearTimeout(id);
  }, [celebrate]);

  function clear() {
    const form = formRef.current;
    if (!form) return;
    form.reset();
    setDirty(false);
    setState("cleared");
    form.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;
    const name = String(data.get("name") ?? "");
    const from = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    if (!contactFormKey) {
      const body = `${message}\n\n${name} · ${from}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Portfolio · ${name}`)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setProgress(0);
    setState("sending");
    const send = async () => {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: contactFormKey,
          subject: `Portfolio · ${name}`,
          from_name: "mohamednaja.com",
          name,
          email: from,
          message,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
    };
    try {
      await trackProgress(send(), setProgress);
      setState("sent");
      setCelebrate(true);
      form.reset();
      setDirty(false);
    } catch {
      setState("error");
    }
  }

  const field =
    "mt-2 block w-full border-0 border-b border-line/30 bg-transparent px-0 py-2 text-lg text-ink placeholder:text-muted/70 focus:border-signal focus:outline-none focus:ring-0";

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onInput={(e) => {
        const data = new FormData(e.currentTarget);
        setDirty(["name", "email", "message"].some((key) => data.get(key)));
        if (state !== "sending") setState("idle");
      }}
      className="reveal mt-12 max-w-xl">
      <p className="label">{f.intro}</p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="label">{f.name}</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="label">{f.email}</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="mt-6 block">
        <span className="label">{f.message}</span>
        <textarea name="message" required rows={4} placeholder={f.messagePlaceholder} className={`${field} resize-y`} />
      </label>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Magnetic>
          <button type="submit" aria-disabled={state === "sending"} className="progress-button group" data-phase={phase}>
            <ProgressFace
              phase={phase}
              progress={progress}
              variant="outline"
              doneLabel={f.sentShort}
              label={
                <>
                  {f.send}
                  <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </>
              }
            />
          </button>
        </Magnetic>
        {dirty && state !== "sending" && <HoldButton label={f.clear} confirmLabel={f.clearConfirm} onConfirm={clear} />}
        <p role="status" aria-live="polite" className={`text-base ${state === "error" ? "text-signal" : "text-ink/80"}`}>
          {state === "sending" ? <span className="sr-only">{f.sending}</span> : null}
          {state === "sent" ? f.sent : state === "cleared" ? f.cleared : state === "error" ? f.error : ""}
        </p>
      </div>
    </form>
  );
}

/* ---------------------------------------------------------------- Footer */

function Footer({ content }: { content: Content }) {
  const ui: Ui = content.ui;
  return (
    <footer className="overflow-hidden pt-16">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline pb-6">
          <p className="label">{content.footer}</p>
          <a href="#home" className="label link-underline text-ink">
            ↑ {ui.backToTop}
          </a>
        </div>
        <p
          aria-hidden
          className="select-none whitespace-nowrap pb-[5vw] pt-8 text-center text-[clamp(6rem,30vw,30rem)] font-medium leading-[0.8] tracking-tightest text-ink"
        >
          naja<span className="font-serif font-normal italic text-signal">.</span>
        </p>
        <div className="flex flex-wrap justify-between gap-4 border-t hairline py-6">
          <p className="label">© {new Date().getFullYear()} Mohamed NAJA. {ui.allRights}</p>
          <p className="label">{ui.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}

export default App;
