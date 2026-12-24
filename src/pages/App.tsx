import { ArrowUpRight } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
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
import jobApplications from "../assets/jobwatcher-applications.webp";
import jobArchitectureFlow from "../assets/jobwatcher-architecture-flow.webp";
import jobArchitecture from "../assets/jobwatcher-architecture.webp";
import jobCicdFlow from "../assets/jobwatcher-cicd-flow.webp";
import jobCicd from "../assets/jobwatcher-cicd.webp";
import jobHostingFlow from "../assets/jobwatcher-hosting-flow.webp";
import jobHosting from "../assets/jobwatcher-hosting.webp";
import jobOauthFlow from "../assets/jobwatcher-oauth-flow.webp";
import jobOauth from "../assets/jobwatcher-oauth.webp";
import jobRepliesFlow from "../assets/jobwatcher-replies-flow.webp";
import jobRepliesTelegram from "../assets/jobwatcher-replies-telegram.webp";
import jobReplies from "../assets/jobwatcher-replies.webp";
import watcherScreenshot from "../assets/ps5-watcher.webp";
import watcherScreenshot900 from "../assets/ps5-watcher-900.webp";
import cpgeLogo from "../assets/schools/cpge.webp";
import emsiLogo from "../assets/schools/emsi.webp";
import polytechLogo from "../assets/schools/polytech-lyon.webp";
import { ArrowLink } from "../components/ArrowLink";
import { DownloadButton } from "../components/motion/DownloadButton";
import { Glide } from "../components/motion/Glide";
import { HandoffImage } from "../components/motion/HandoffImage";
import { HoldButton } from "../components/motion/HoldButton";
import { Magnetic } from "../components/motion/Magnetic";
import { ProgressFace } from "../components/motion/ProgressFace";
import { SearchExpand } from "../components/motion/SearchExpand";
import { EngravedPortrait } from "../components/EngravedPortrait";
import { Diagram, type DiagramImage } from "../components/Diagram";
import { Fold } from "../components/Fold";
import { Hero } from "../components/Hero";
import { JobWatcherDemo } from "../components/JobWatcherDemo";
import { JobWatcherParts } from "../components/JobWatcherParts";
import { Missions } from "../components/Missions";
import { Navbar } from "../components/Navbar";
import { OnCallPhone } from "../components/OnCallPhone";
import { Pills } from "../components/Pills";
import { Rich } from "../components/Rich";
import { SectionHeader } from "../components/SectionHeader";
import { WindowStage } from "../components/WindowStage";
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
import { showcase } from "../data/showcase";
import { trackProgress } from "../lib/motion";
import { findUsage } from "../lib/techSearch";
import { useReveal } from "../lib/useReveal";

type Content = (typeof portfolio)[Language];
type Ui = Content["ui"];

const schoolLogos: Record<string, { src: string; alt: string; w: number; h: number; tile: string; img: string }> = {
  polytech: { src: polytechLogo, alt: "Polytech Lyon", w: 341, h: 106, tile: "px-3 sm:px-4", img: "h-7 w-auto sm:h-8" },
  emsi: { src: emsiLogo, alt: "EMSI", w: 208, h: 204, tile: "w-12 justify-center sm:w-14", img: "h-9 w-auto sm:h-10" },
  cpge: { src: cpgeLogo, alt: "CPGE", w: 225, h: 225, tile: "w-12 sm:w-14", img: "h-full w-full object-cover" },
};

// Diagrams from the documentation of the job-watcher repository.
const architectureDiagrams: DiagramImage[] = [
  { still: jobArchitecture, flow: jobArchitectureFlow, width: 2501, height: 1322 },
  { still: jobHosting, flow: jobHostingFlow, width: 2710, height: 1140 },
  { still: jobOauth, flow: jobOauthFlow, width: 1648, height: 1640 },
];
const repliesDiagram: DiagramImage = { still: jobReplies, flow: jobRepliesFlow, width: 2020, height: 825 };
const cicdDiagram: DiagramImage = { still: jobCicd, flow: jobCicdFlow, width: 1420, height: 1070 };
const replyShots = [
  { src: jobRepliesTelegram, width: 760, height: 1541, className: "aspect-[3/4] w-full object-cover object-top" },
  { src: jobApplications, width: 1290, height: 1014, className: "h-auto w-full" },
];

const delay = (ms: number) => ({ ["--delay" as string]: `${ms}ms` });

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return saved === "en" || saved === "fr" ? saved : "fr";
  });
  const [mission, setMission] = useState(0);
  const content = portfolio[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.metaTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", content.metaDescription);
    localStorage.setItem("language", language);
  }, [content.metaDescription, content.metaTitle, language]);

  useReveal(language);

  function goToMission(index: number) {
    setMission(index);
    document.getElementById("missions")?.scrollIntoView();
  }

  return (
    <div className="min-h-screen">
      <Navbar language={language} onLanguageChange={setLanguage} />
      <main id="home">
        <Hero language={language} />
        <Experience content={content} mission={mission} setMission={setMission} />
        <Projects content={content} language={language} />
        <About content={content} />
        <Skills content={content} language={language} onMission={goToMission} />
        <Education content={content} language={language} />
        <Contact content={content} />
      </main>
      <Footer content={content} />
    </div>
  );
}

/* ----------------------------------------------------------------- About */

function About({ content }: { content: Content }) {
  const { about, hero, ui } = content;
  return (
    <section id="about" className="scroll-mt-16 border-t hairline py-14 sm:py-20">
      <div className="shell">
        <SectionHeader eyebrow={about.eyebrow} title={about.title} />
        <dl className="mt-8 grid grid-cols-3 gap-4 lg:gap-8">
          {hero.stats.map(([value, label], i) => (
            <div key={label} className="reveal border-t hairline pt-3" style={delay(i * 80)}>
              <dt className="sr-only">{label}</dt>
              <dd className="text-[clamp(2rem,3.6vw,3.4rem)] font-bold leading-none tracking-tightest tabular-nums">{value}</dd>
              <dd className="mt-2 text-[0.9375rem] leading-snug text-muted">{label}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="mx-auto w-[min(86%,25rem)] lg:col-span-5 lg:w-full">
            <EngravedPortrait alt="Mohamed Naja" toggle={ui.portraitToggle} />
          </div>
          <div className="lg:col-span-7">
            <p className="reveal max-w-[40ch] text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.4]">{about.lead}</p>
            <div className="mt-6 grid gap-6 leading-[1.7] text-muted md:grid-cols-2">
              {about.paragraphs.map((paragraph, i) => (
                <p key={paragraph} className="reveal" style={delay(100 + i * 80)}>
                  {paragraph}
                </p>
              ))}
            </div>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
            {about.facts.map(([label, value], i) => (
              <div key={label} className="reveal" style={delay(i * 60)}>
                <dt className="label">{label}</dt>
                <dd className="mt-2 text-base leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Experience */

function Experience({ content, mission, setMission }: { content: Content; mission: number; setMission: (index: number) => void }) {
  const { experienceIntro: intro, experience } = content;
  return (
    <section id="experience" className="scroll-mt-16 band py-14 sm:py-20">
      <div className="shell">
        <SectionHeader eyebrow={intro.eyebrow} title={intro.title} intro={intro.intro} />
        <Missions employer={intro.employer} missions={experience} active={mission} onSelect={setMission} />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Projects */

function Projects({ content, language }: { content: Content; language: Language }) {
  const { projects: p, ui } = content;
  const jobs = jobWatcher[language];
  const watcher = dealWatcher[language];
  const folds = showcase[language].details;
  const [jobView, setJobView] = useState(0);
  const [diagramView, setDiagramView] = useState(0);
  const jobScreens = [
    { src: jobDashboard1000, full: jobDashboard, w: 1800, label: language === "fr" ? "Radar des offres" : "Opportunity radar" },
    { src: jobLight1000, full: jobLight, w: 1400, label: language === "fr" ? "Mode clair" : "Light mode" },
    { src: jobSources1000, full: jobSources, w: 1400, label: language === "fr" ? "Performance des sources" : "Source performance" },
  ];
  const jobPhones = [jobMobile, jobTelegram, jobTelegramActions];
  const [incidentView, setIncidentView] = useState(0);
  const incidentScreens = [
    { full: incidentIncidents, w: 2000, detail: { zoom: 1.85, x: 45.6, y: 58.5, ratio: 2.1 }, m: incidentIncidents1200, s: incidentIncidents800, label: "Incidents" },
    { full: incidentOverview, w: 1600, detail: { zoom: 1.25, x: 20, y: 28.5, ratio: 2.9 }, m: incidentOverview1200, s: incidentOverview800, label: language === "fr" ? "Vue d’ensemble" : "Overview" },
    { full: incidentGuided, w: 1600, detail: { zoom: 1.75, x: 40.9, y: 53.7, ratio: 3.4 }, m: incidentGuided1200, s: incidentGuided800, label: language === "fr" ? "Démo guidée" : "Guided demo" },
    { full: incidentPipeline, w: 1600, detail: { zoom: 2.05, x: 51.2, y: 15.5, ratio: 2.45 }, m: incidentPipeline1200, s: incidentPipeline800, label: language === "fr" ? "Pipeline Kafka" : "Kafka pipeline" },
  ];
  const incidentScreen = incidentScreens[incidentView];

  return (
    <section id="projects" className="scroll-mt-16 py-14 sm:py-20">
      <div className="shell">
        <SectionHeader eyebrow={p.eyebrow} title={p.title} intro={p.intro} />

        <article id="jobwatcher" className="scroll-mt-20 mt-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <CaseHeader kicker={jobs.eyebrow} title="JobWatcher" />
            </div>
            <div className="lg:col-span-7">
              <p className="reveal text-lg leading-[1.6] sm:text-xl sm:leading-[1.55]">{jobs.description}</p>
              <div className="reveal mt-5 flex flex-wrap gap-3" style={delay(80)}>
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
            </div>
          </div>
          <div className="full-bleed mb-12 mt-8 sm:mb-16 sm:mt-10">
            <JobWatcherDemo language={language} />
          </div>
          <JobWatcherParts language={language} />
          <div className="mt-8">
            <Fold title={folds.screens}>
              <figure className="reveal overflow-hidden rounded-[0.4rem] border hairline bg-[#10171c]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[0.9375rem] text-white/60">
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
              <Pills className="mt-3" label="JobWatcher screenshots" items={jobScreens.map((screen) => screen.label)} active={jobView} onSelect={setJobView} />
              <p className="mt-3 text-[0.9375rem] text-muted">
                {jobs.screensNote}
              </p>
            </Fold>
            <Fold title={folds.telegram}>
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <FoldIntro {...jobs.telegram} />
            </div>
            <div className="lg:col-span-7">
              <div className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
                {jobPhones.map((src, i) => (
                  <figure key={src} className="reveal w-[62%] shrink-0 snap-start sm:w-auto" style={delay(i * 80)}>
                    <a href={src} target="_blank" rel="noreferrer" className="block rounded-[1.7rem] border border-white/10 bg-[#0b0f13] p-1.5 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.6)]">
                      <HandoffImage wrapperClassName="rounded-[1.3rem]" src={src} alt={`JobWatcher: ${jobs.telegram.phones[i]}`} className="aspect-[6/13] w-full rounded-[1.3rem] object-cover object-top" width={600} height={1300} loading="lazy" />
                    </a>
                    <figcaption className="mt-3 text-[0.9375rem] leading-snug text-muted">
                      {jobs.telegram.phones[i]}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <p className="mt-4 text-[0.9375rem] text-muted">{jobs.telegram.phoneNote}</p>
            </div>
              </div>
            </Fold>
            <Fold title={folds.replies}>
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-5">
                  <FoldIntro {...jobs.replies} />
                  <div className="mt-8">
                    <ArrowLink href="https://github.com/Mednj/n8n-gmail-job-watcher" external>
                      {jobs.replies.repoLabel}
                    </ArrowLink>
                  </div>
                </div>
                <div className="min-w-0 lg:col-span-7">
                  <Diagram image={repliesDiagram} {...jobs.replies.diagram} />
                  <div className="mt-8 grid items-start gap-6 sm:grid-cols-[1fr_1.7fr]">
                    {replyShots.map((shot, i) => (
                      <figure key={shot.src} className="reveal" style={delay(i * 80)}>
                        <a href={shot.src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-[0.9rem] border border-white/10 bg-[#0b0f13]">
                          <HandoffImage {...shot} alt={jobs.replies.shots[i]} loading="lazy" />
                        </a>
                        <figcaption className="mt-3 text-[0.9375rem] leading-snug text-muted">{jobs.replies.shots[i]}</figcaption>
                      </figure>
                    ))}
                  </div>
                  <p className="mt-4 text-[0.9375rem] text-muted">{jobs.replies.shotsNote}</p>
                </div>
              </div>
            </Fold>
            <Fold title={folds.oncall}>
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-6">
                  <FoldIntro {...jobs.oncall} />
                  <div className="mt-8">
                    <ArrowLink href="https://github.com/Mednj/job-watcher/blob/main/docs/ONCALL.md" external>
                      {jobs.oncall.docsLabel}
                    </ArrowLink>
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <OnCallPhone label={jobs.oncall.phoneLabel} messages={jobs.oncall.messages} />
                  <p className="mt-4 text-[0.9375rem] leading-snug text-muted">{jobs.oncall.note}</p>
                </div>
              </div>
            </Fold>
            <Fold title={folds.architecture}>
              <Pills className="mb-4" label={jobs.diagramsLabel} items={jobs.diagrams.map((diagram) => diagram.label)} active={diagramView} onSelect={setDiagramView} />
              <div className={architectureDiagrams[diagramView].height > 1500 ? "mx-auto max-w-3xl" : ""}>
                <Diagram image={architectureDiagrams[diagramView]} alt={jobs.diagrams[diagramView].alt} caption={jobs.diagrams[diagramView].caption} />
              </div>
            </Fold>
            <Fold title={folds.deploy}>
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <FoldIntro {...jobs.deploy} />
              <div className="mt-8">
                <ArrowLink href="https://github.com/Mednj/job-watcher/blob/main/docs/CI_CD.md" external>
                  {jobs.deploy.docsLabel}
                </ArrowLink>
              </div>
            </div>
            <div className="min-w-0 lg:col-span-7">
              <Diagram image={cicdDiagram} alt={jobs.deploy.title} caption={jobs.deploy.caption} />
            </div>
              </div>
            </Fold>
            <Fold title={folds.notes}>
              <MetaRow label={ui.stack} value={jobWatcherStack.join(" · ")} />
              <Notes items={jobs.highlights} note={jobs.note} />
            </Fold>
          </div>
        </article>

        <article id="incident-platform" className="scroll-mt-20 mt-16 sm:mt-24">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-5">
              <CaseHeader kicker={p.kicker} title={p.projectTitle} />
              <p className="reveal mt-6 text-lg leading-[1.6] sm:text-xl">{p.description}</p>
              <div className="reveal mt-8 flex flex-wrap gap-3" style={delay(80)}>
                <ArrowLink href={p.liveDemoUrl} variant="solid" external>
                  {p.liveDemoLabel}
                </ArrowLink>
                <ArrowLink href={p.repoUrl} external>
                  {p.repoLabel}
                </ArrowLink>
              </div>
              <dl className="mt-8 grid grid-cols-3 gap-4">
                {p.metrics.map(([value, label], i) => (
                  <div key={label} className="reveal border-t hairline pt-3" style={delay(i * 70)}>
                    <dt className="sr-only">{label}</dt>
                    <dd className="text-5xl font-bold leading-none tracking-tightest">{value}</dd>
                    <dd className="mt-2 text-[0.9375rem] leading-snug text-muted">{label}</dd>
                  </div>
                ))}
              </dl>
              <dl className="mt-6 space-y-3 border-t hairline pt-5">
                <MetaRow label={ui.status} value={p.status} />
                <MetaRow label={ui.stack} value={p.stack.join(" · ")} />
              </dl>
            </div>
            <div className="lg:col-span-7">
              <WindowStage
                tone="blue"
                side={-12}
                back={{ src: incidentScreen.m, srcSet: `${incidentScreen.s} 800w, ${incidentScreen.m} 1200w, ${incidentScreen.full} ${incidentScreen.w}w`, sizes: "(min-width: 1024px) 56vw, 95vw", width: 1600, height: 1000, ratio: 1.6 }}
                backAt={{ left: "6%", top: "9%", width: "102%" }}
                front={{ src: incidentScreen.full, width: 1600, height: 1000, ...incidentScreen.detail }}
                frontAt={{ left: "4%", top: "53%", width: "68%" }}
                href={incidentScreen.full}
                alt={`${p.projectTitle}: ${incidentScreen.label}`}
                openLabel={ui.fullCapture}
              />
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
                    <span className="block border-t hairline px-1 py-2 text-[clamp(0.65rem,3.3vw,0.75rem)] leading-tight tracking-tight text-muted sm:px-2.5 sm:leading-snug sm:tracking-normal sm:text-[0.9375rem]">
                      {screen.label}
                    </span>
                  </button>
                ))}
                <Glide active={incidentView} className="rounded-[0.35rem] border-2 border-ink" />
              </div>
              <p className="mt-3 text-[0.9375rem] leading-snug text-muted">{ui.incidentCaption}</p>
            </div>
          </div>
          <Notes title={ui.engineering} items={p.highlights} note={p.note} />
        </article>

        <article id="ps5-watcher" className="scroll-mt-20 mt-16 sm:mt-24">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-5">
              <CaseHeader kicker={watcher.eyebrow} title={watcher.title} />
              <p className="reveal mt-6 text-lg leading-[1.6] sm:text-xl">{watcher.description}</p>
              <div className="reveal mt-8 flex flex-wrap gap-3" style={delay(80)}>
                <ArrowLink href="https://github.com/Mednj/ps5-deal-watcher" external>
                  {watcher.repoLabel}
                </ArrowLink>
                <ArrowLink href="https://github.com/Mednj/ps5-deal-watcher#readme" external>
                  README
                </ArrowLink>
              </div>
              <div className="mt-8 border-t hairline pt-5">
                <p className="label">{ui.architecture}</p>
                <ol className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 text-[0.875rem] sm:gap-x-3 sm:text-[0.9375rem]">
                  {watcher.flow.map((step, i) => (
                    <li key={step} className="flex items-center gap-2 sm:gap-3">
                      <span className="rounded-full border hairline px-2.5 py-1.5 sm:px-3">{step}</span>
                      {i < watcher.flow.length - 1 ? <span className="text-signal">→</span> : null}
                    </li>
                  ))}
                </ol>
              </div>
              <dl className="mt-6 space-y-3 border-t hairline pt-5">
                <MetaRow label={ui.stack} value={dealWatcherStack.join(" · ")} />
              </dl>
            </div>
            <div className="lg:col-span-7">
              <WindowStage
                tone="coral"
                side={12}
                back={{ src: watcherScreenshot900, srcSet: `${watcherScreenshot900} 900w, ${watcherScreenshot} 1265w`, sizes: "(min-width: 1024px) 50vw, 90vw", width: 1265, height: 1584, ratio: 1.28 }}
                backAt={{ left: "-3%", top: "10%", width: "92%" }}
                front={{ src: watcherScreenshot, width: 1265, height: 1584, zoom: 1.32, x: 21.5, y: 29.2, ratio: 2.75 }}
                frontAt={{ left: "30%", top: "55%", width: "67%" }}
                href={watcherScreenshot}
                alt={language === "fr" ? "Capture réelle du tableau de bord PS5 Deals Watcher" : "Actual PS5 Deals Watcher dashboard screenshot"}
                openLabel={ui.fullCapture}
              />
              <p className="mt-3 text-[0.9375rem] leading-snug text-muted">{ui.watcherCaption}</p>
            </div>
          </div>
          <Notes title={ui.engineering} items={watcher.highlights} note={watcher.note} />
        </article>
      </div>
    </section>
  );
}

function CaseHeader({ kicker, title }: { kicker: string; title: string }) {
  return (
    <header>
      <h3 className="reveal text-balance text-[clamp(2.2rem,3.6vw,3.25rem)] font-bold leading-[0.98] tracking-tightest">{title}</h3>
      <p className="mt-3 text-lg text-muted">{kicker}</p>
    </header>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] gap-4 text-[0.9375rem]">
      <dt className="label pt-0.5">{label}</dt>
      <dd className="leading-relaxed">{value}</dd>
    </div>
  );
}

function FoldIntro({ kicker, title, intro, steps }: { kicker: string; title: string; intro: string; steps: { title: string; text: string }[] }) {
  return (
    <>
      <p className="label">{kicker}</p>
      <p className="reveal mt-4 text-[clamp(1.6rem,2.6vw,2.4rem)] font-bold leading-[1.05] tracking-tightest">{title}</p>
      <p className="mt-5 leading-[1.65] text-muted">{intro}</p>
      <StepList steps={steps} />
    </>
  );
}

function StepList({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="mt-8">
      {steps.map((step, i) => (
        <li key={step.title} className="reveal grid grid-cols-[2.5rem_1fr] border-t hairline py-4" style={delay(i * 60)}>
          <span className="text-[0.9375rem] leading-snug text-signal">{String(i + 1).padStart(2, "0")}</span>
          <span>
            <span className="block font-medium">{step.title}</span>
            <span className="mt-1 block text-[15px] leading-[1.6] text-muted">{step.text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function Notes({ title, items, note }: { title?: string; items: string[]; note: string }) {
  const body = (
    <>
      <ol className="grid gap-x-8 md:grid-cols-2">
        {items.map((item, i) => (
          <li key={item} className="reveal border-t hairline py-4 leading-[1.6]" style={delay((i % 2) * 60)}>
            {item}
          </li>
        ))}
      </ol>
      <p className="mt-6 max-w-3xl text-base leading-[1.65] text-muted">{note}</p>
    </>
  );
  if (!title) return <div className="mt-8">{body}</div>;
  // Too long to leave open on a phone.
  return (
    <div className="mt-8">
      <div className="md:hidden">
        <Fold title={title}>{body}</Fold>
      </div>
      <div className="max-md:hidden">
        <h4 className="mb-4 text-xl font-bold">{title}</h4>
        {body}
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
  const chip = "inline-block rounded-full border border-line/25 px-3 py-1.5 text-[0.9375rem] transition-colors hover:border-signal hover:text-signal";
  return (
    <section id="skills" className="scroll-mt-16 border-t hairline py-14 sm:py-20">
      <div className="shell">
        <SectionHeader eyebrow={intro.eyebrow} title={intro.title} />

        <div className="mt-8 grid gap-px overflow-hidden rounded-[0.4rem] border hairline bg-line/15 md:grid-cols-3">
          {cloudPractice[language].map((item, i) => (
            <article key={item.title} className="reveal flex flex-col bg-paper p-7" style={delay(i * 80)}>
              <h3 className="text-2xl font-medium tracking-tight">{item.title}</h3>
              <p className="mt-3 text-base leading-[1.65] text-muted">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-8">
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
            <div key={group.group} className="reveal group grid gap-3 border-t hairline py-4 md:grid-cols-12 md:gap-8" style={delay(i * 40)}>
              <p className="label pt-2 md:col-span-3">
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
                        <span className="italic text-muted">/</span>{" "}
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
    <section id="education" className="scroll-mt-16 py-14 sm:py-20">
      <div className="shell">
        <SectionHeader eyebrow={intro.eyebrow} title={intro.title} />

        <ol className="mt-8">
          {education[language].map((item, i) => (
            <li key={item.title} className="reveal grid gap-2 border-t hairline py-4 md:grid-cols-12 md:items-center md:gap-8" style={delay(i * 60)}>
              <span className="text-[0.9375rem] text-muted md:col-span-3">{item.period}</span>
              <span className="text-[clamp(1.5rem,2.8vw,2.5rem)] font-bold leading-tight tracking-tightest md:col-span-6">{item.title}</span>
              <span className="flex items-center gap-3 text-muted md:col-span-3 md:justify-end">
                <span>{item.school}</span>
                <SchoolLogo id={item.logo} />
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <p className="label lg:col-span-3">{intro.certTitle}</p>
          <ul className="lg:col-span-9">
            <li className="reveal grid gap-3 border-t hairline py-4 md:grid-cols-9 md:items-baseline md:gap-8">
              <span className="md:col-span-5">
                <span className="text-lg font-medium tracking-tight">{aws.title}</span>
                <span className="mt-2 block text-base leading-[1.65] text-muted">{aws.description}</span>
              </span>
              <span className="text-[0.9375rem] text-muted md:col-span-2">Amazon Web Services</span>
              <span className="md:col-span-2 md:text-right">
                <span className="inline-flex items-center gap-2 rounded-full border border-signal/50 px-3 py-1 text-[0.9375rem] text-signal">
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
                  className="group grid gap-2 py-4 md:grid-cols-9 md:items-baseline md:gap-8"
                >
                  <span className="text-lg font-medium tracking-tight transition-colors group-hover:text-signal md:col-span-5">{cert.title}</span>
                  <span className="text-[0.9375rem] text-muted md:col-span-2">{cert.issuer}</span>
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
    <section id="contact" className="scroll-mt-16 band py-14 sm:py-20">
      <div className="shell">
        <p className="label">
          {contact.eyebrow}
        </p>
        <h2 className="reveal mt-3 text-[clamp(2.75rem,6vw,5.5rem)] font-bold leading-[0.95] tracking-tightest">
          <Rich text={contact.title} accent />
        </h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p className="reveal max-w-xl text-lg leading-[1.6] text-ink/85 sm:text-xl">{contact.paragraph}</p>
            <ContactForm content={content} />
            <div className="reveal mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <span className="label max-sm:hidden">{contact.form.orDirect}</span>
              <a href={`mailto:${email}`} className="link-underline text-lg max-sm:hidden">
                {email}
              </a>
              <DownloadButton href={cvHref} label={ui.downloadCv} busyLabel={ui.downloadingCv} doneLabel={ui.downloadedCv} />
            </div>
          </div>
          <dl className="lg:col-span-5 lg:col-start-8">
            {items.map(({ label, value, href }, i) => (
              <div key={label} className="reveal grid grid-cols-[5.75rem_1fr] items-baseline gap-3 border-t border-line/15 sm:grid-cols-[7rem_1fr] sm:gap-4 py-4 last:border-b" style={delay(i * 50)}>
                <dt className="label">{label}</dt>
                <dd>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="link-underline text-[clamp(0.8rem,4.35vw,1rem)] [overflow-wrap:anywhere] sm:text-lg"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="sm:text-lg">{value}</span>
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
      className="reveal mt-8 max-w-xl">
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
    <footer className="overflow-hidden pt-10">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline pb-6">
          <p className="label">{content.footer}</p>
          <a href="#home" className="label link-underline text-ink">
            ↑ {ui.backToTop}
          </a>
        </div>
        <p
          aria-hidden
          className="select-none whitespace-nowrap pb-[0.32em] pt-6 sm:pb-[3.5vw] text-center text-[clamp(5rem,20vw,19rem)] font-bold leading-[0.8] tracking-tightest text-ink"
        >
          naja<span className="font-normal text-signal">.</span>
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
