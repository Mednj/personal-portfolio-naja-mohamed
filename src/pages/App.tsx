import { ArrowRight, ArrowUpRight, Menu, Moon, Plus, Sun, X } from "lucide-react";
import { type FormEvent, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import incidentGuided1200 from "../assets/incident-guided-1200.webp";
import incidentIncidents1200 from "../assets/incident-incidents-1200.webp";
import incidentOverview1200 from "../assets/incident-overview-1200.webp";
import incidentPipeline1200 from "../assets/incident-pipeline-1200.webp";
import jobArchitecture from "../assets/jobwatcher-architecture.webp";
import jobArchitecture1200 from "../assets/jobwatcher-architecture-1200.webp";
import jobCicd from "../assets/jobwatcher-cicd.webp";
import jobDashboard1000 from "../assets/jobwatcher-dashboard-1000.webp";
import jobLight1000 from "../assets/jobwatcher-light-1000.webp";
import jobMobile from "../assets/jobwatcher-mobile.webp";
import jobSources1000 from "../assets/jobwatcher-sources-1000.webp";
import jobTelegram from "../assets/jobwatcher-telegram.webp";
import jobTelegramActions from "../assets/jobwatcher-telegram-actions.webp";
import absaLogo from "../assets/logos/absa.svg";
import ersteLogo from "../assets/logos/erste.svg";
import fnbLogo from "../assets/logos/fnb.svg";
import hpsDark from "../assets/logos/hps-dark.webp";
import hpsLight from "../assets/logos/hps-light.webp";
import hsbcLogo from "../assets/logos/hsbc.svg";
import thalesLogo from "../assets/logos/thales.svg";
import portrait240 from "../assets/portrait-240.webp";
import watcherScreenshot900 from "../assets/ps5-watcher-900.webp";
import cpgeLogo from "../assets/schools/cpge.webp";
import emsiLogo from "../assets/schools/emsi.webp";
import polytechLogo from "../assets/schools/polytech-lyon.webp";
import {
  awsLearning,
  certifications,
  cloudPractice,
  contactFormKey,
  cvHref,
  dealWatcher,
  education,
  email,
  github,
  jobWatcher,
  type Language,
  linkedin,
  phone,
  portfolio,
  skills,
} from "../data/portfolio";

type Content = (typeof portfolio)[Language];
type CaseId = "jobwatcher" | "incident" | "ps5";

/** Copy uses *word* to mark emphasis; this design renders it as plain text. */
const plain = (s: string) => s.replace(/\*/g, "");

const logos: Record<string, string> = { hsbc: hsbcLogo, thales: thalesLogo, absa: absaLogo, erste: ersteLogo, fnb: fnbLogo };
const schoolLogos: Record<string, string> = { polytech: polytechLogo, emsi: emsiLogo, cpge: cpgeLogo };

const t = {
  en: {
    nav: [["#work", "Case studies"], ["#experience", "Experience"], ["#expertise", "Expertise"], ["#education", "Education"], ["#contact", "Contact"]],
    status: "Software Engineer · Lyon, France",
    h1: ["Backend systems where every event ", "arrives", "."],
    cta: "Read the case studies",
    cv: "Download CV",
    mapTitle: "Systems I have worked on. Select a node.",
    banking: "Banking programmes",
    personal: "Personal systems",
    nodes: {
      bank: ["Bank platforms", "4 programmes"], kafka: ["Kafka · Avro", "event streams"], spring: ["Spring Boot", "Java 17 services"],
      cdc: ["Oracle · CDC", "change events"], k8s: ["Kubernetes", "Helm delivery"],
      claude: ["Claude", "OAuth 2.1"], mcp: ["MCP server", "5 read-only tools"], jw: ["Job Watcher", "FastAPI · Docker"],
      logs: ["Production logs", "any service"], inc: ["Incident platform", "Kafka · Spring"], ai: ["AI diagnosis", "grouped incidents"],
    },
    profile: "Profile",
    work: "Case studies",
    workIntro: "Personal systems I designed, built and operate end to end. Open one to read the full write-up.",
    open: "Read the case study",
    featured: "Featured",
    expIntro: "Click a programme to see the scope, the numbers and the stack.",
    clientAssignment: "Client assignment",
    expertise: "Expertise",
    practice: "Where I use it",
    education: "Education",
    certs: "Certifications",
    verify: "Verify",
    contactSub: "Send a message",
    close: "Close",
    caseNav: "Case studies",
    screens: "Interface",
    highlights: "Engineering notes",
    stack: "Stack",
    architecture: "Architecture",
    flow: "How it works",
    theme: "Toggle dark mode",
    menu: "Menu",
    top: "Back to top",
    rights: "All rights reserved.",
  },
  fr: {
    nav: [["#work", "Projets"], ["#experience", "Expérience"], ["#expertise", "Expertise"], ["#education", "Formation"], ["#contact", "Contact"]],
    status: "Ingénieur Logiciel · Lyon, France",
    h1: ["Des systèmes backend où chaque événement ", "arrive", "."],
    cta: "Lire les études de cas",
    cv: "Télécharger le CV",
    mapTitle: "Les systèmes sur lesquels j’ai travaillé. Choisissez un nœud.",
    banking: "Programmes bancaires",
    personal: "Systèmes personnels",
    nodes: {
      bank: ["Plateformes bancaires", "4 programmes"], kafka: ["Kafka · Avro", "flux d’événements"], spring: ["Spring Boot", "services Java 17"],
      cdc: ["Oracle · CDC", "événements"], k8s: ["Kubernetes", "livraison Helm"],
      claude: ["Claude", "OAuth 2.1"], mcp: ["Serveur MCP", "5 outils lecture"], jw: ["Job Watcher", "FastAPI · Docker"],
      logs: ["Logs de production", "tout service"], inc: ["Plateforme incidents", "Kafka · Spring"], ai: ["Diagnostic IA", "incidents groupés"],
    },
    profile: "Profil",
    work: "Études de cas",
    workIntro: "Des systèmes personnels que j’ai conçus, développés et que j’exploite de bout en bout. Ouvrez-en un pour lire le détail.",
    open: "Lire l’étude de cas",
    featured: "À la une",
    expIntro: "Cliquez sur un programme pour voir le périmètre, les chiffres et la stack.",
    clientAssignment: "Mission client",
    expertise: "Expertise",
    practice: "Mise en pratique",
    education: "Formation",
    certs: "Certifications",
    verify: "Vérifier",
    contactSub: "Envoyer un message",
    close: "Fermer",
    caseNav: "Études de cas",
    screens: "Interface",
    highlights: "Notes d’ingénierie",
    stack: "Stack",
    architecture: "Architecture",
    flow: "Fonctionnement",
    theme: "Basculer le mode sombre",
    menu: "Menu",
    top: "Haut de page",
    rights: "Tous droits réservés.",
  },
};
type T = (typeof t)["en"];

function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return saved === "en" || saved === "fr" ? saved : "fr";
  });
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [caseId, setCaseId] = useState<CaseId | null>(() => fromHash());
  const c = portfolio[lang];
  const tx = t[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = c.metaTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", c.metaDescription);
    localStorage.setItem("language", lang);
  }, [c, lang]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0b0d12" : "#ffffff");
  }, [dark]);

  useEffect(() => {
    const onHash = () => setCaseId(fromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const openCase = useCallback((id: CaseId) => {
    history.pushState(null, "", `#case-${id}`);
    setCaseId(id);
  }, []);
  const closeCase = useCallback(() => {
    history.pushState(null, "", "#work");
    setCaseId(null);
    document.getElementById("work")?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header tx={tx} lang={lang} setLang={setLang} dark={dark} setDark={setDark} />
      <main id="main">
        <Hero c={c} tx={tx} openCase={openCase} />
        <Profile c={c} tx={tx} />
        <Work tx={tx} lang={lang} c={c} openCase={openCase} />
        <Experience c={c} tx={tx} />
        <Expertise c={c} tx={tx} lang={lang} />
        <Education c={c} tx={tx} lang={lang} />
        <Contact c={c} tx={tx} />
      </main>
      <footer className="foot">
        <div className="w">
          <span>© {new Date().getFullYear()} Mohamed NAJA. {tx.rights}</span>
          <span>{c.footer}</span>
          <a href="#main">↑ {tx.top}</a>
        </div>
      </footer>
      {caseId ? <CaseView id={caseId} lang={lang} c={c} tx={tx} onClose={closeCase} onSwitch={openCase} /> : null}
    </>
  );
}

function fromHash(): CaseId | null {
  const h = window.location.hash.replace("#case-", "");
  return h === "jobwatcher" || h === "incident" || h === "ps5" ? h : null;
}

/* ------------------------------------------------------------------ Header */

function Header({ tx, lang, setLang, dark, setDark }: { tx: T; lang: Language; setLang: (l: Language) => void; dark: boolean; setDark: (d: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header className="hdr">
      <div className="w">
        <a className="brand" href="#main" aria-label="Mohamed Naja">
          <i aria-hidden="true" />
          Mohamed Naja
        </a>
        <nav className="nav" aria-label="Main">
          {tx.nav.map(([href, label]) => (
            <a key={href} href={href} className={active === href ? "on" : ""}>
              {label}
            </a>
          ))}
        </nav>
        <div className="tools">
          <div className="seg" role="group" aria-label="Language">
            {(["fr", "en"] as const).map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" className="icon-btn" aria-label={tx.theme} onClick={() => setDark(!dark)}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="btn sm cv" href={cvHref} target="_blank" rel="noreferrer">
            {tx.cv}
          </a>
          <button type="button" className="icon-btn menu-btn" aria-label={tx.menu} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <nav className={`mobile-nav ${open ? "open" : ""}`} aria-label="Mobile">
        {tx.nav.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="btn" href={cvHref} target="_blank" rel="noreferrer">
          {tx.cv}
        </a>
      </nav>
    </header>
  );
}

/* -------------------------------------------------------------------- Hero */

function Hero({ c, tx, openCase }: { c: Content; tx: T; openCase: (id: CaseId) => void }) {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="w">
          <div className="hero-t">
            <span className="status mono">
              <b aria-hidden="true" />
              {tx.status}
            </span>
            <h1 id="hero-title">
              {tx.h1[0]}
              <em>{tx.h1[1]}</em>
              {tx.h1[2]}
            </h1>
            <p className="lead">{plain(c.hero.statement)}</p>
            <div className="btns">
              <a className="btn" href="#work">
                {tx.cta} <ArrowRight size={17} />
              </a>
              <a className="btn line" href={cvHref} target="_blank" rel="noreferrer">
                {tx.cv}
              </a>
            </div>
            <div className="who">
              <img src={portrait240} alt="" width={52} height={52} />
              <div>
                <strong>Mohamed Naja</strong>
                <span className="mute">{c.hero.focus}</span>
              </div>
            </div>
          </div>
          <div className="map">
            <span className="mono mute">{tx.mapTitle}</span>
            <div className="map-scroll">
              <SystemMap tx={tx} openCase={openCase} />
            </div>
          </div>
        </div>
      </section>
      <div className="strip">
        <div className="w">
          {c.hero.stats.map(([n, label]) => (
            <div key={label}>
              <b>{Number(n)}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function SystemMap({ tx, openCase }: { tx: T; openCase: (id: CaseId) => void }) {
  const N = tx.nodes;
  const go = (target: CaseId | "experience") => () => {
    if (target === "experience") document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
    else openCase(target);
  };
  const nodes: [keyof T["nodes"], number, number, number, CaseId | "experience"][] = [
    ["bank", 10, 45, 150, "experience"], ["kafka", 240, 45, 150, "experience"], ["spring", 470, 45, 140, "experience"],
    ["cdc", 10, 125, 150, "experience"], ["k8s", 470, 125, 140, "experience"],
    ["claude", 10, 230, 150, "jobwatcher"], ["mcp", 240, 230, 150, "jobwatcher"], ["jw", 470, 230, 140, "jobwatcher"],
    ["logs", 10, 320, 150, "incident"], ["inc", 240, 320, 150, "incident"], ["ai", 470, 320, 140, "incident"],
  ];
  const edges = ["M160 70 H240", "M390 70 H470", "M160 150 H315 V95", "M540 95 V125", "M160 255 H240", "M390 255 H470", "M160 345 H240", "M390 345 H470"];
  return (
    <svg className="sys" viewBox="0 0 620 385" role="group" aria-label={tx.mapTitle}>
      <text className="g" x="10" y="30">{tx.banking}</text>
      <text className="g" x="10" y="215">{tx.personal}</text>
      {edges.map((d, i) => (
        <g key={d} aria-hidden="true">
          <path id={`e${i}`} d={d} />
          <circle r="4">
            <animateMotion dur={`${1.8 + 0.3 * (i % 3)}s`} begin={`-${0.3 * i}s`} repeatCount="indefinite">
              <mpath href={`#e${i}`} />
            </animateMotion>
          </circle>
        </g>
      ))}
      {nodes.map(([k, x, y, w, target]) => (
        <g
          key={k}
          className="n"
          role="button"
          tabIndex={0}
          aria-label={`${N[k][0]}, ${N[k][1]}`}
          onClick={go(target)}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), go(target)())}
        >
          <rect x={x} y={y} width={w} height={50} />
          <text x={x + 12} y={y + 22}>{N[k][0]}</text>
          <text className="s" x={x + 12} y={y + 39}>{N[k][1]}</text>
        </g>
      ))}
    </svg>
  );
}

/* ----------------------------------------------------------------- Profile */

function SecHead({ k, title, intro }: { k: string; title: string; intro?: string }) {
  return (
    <div className="sec-h">
      <span className="k">{k}</span>
      <h2>{plain(title)}</h2>
      {intro ? <p>{intro}</p> : <span />}
    </div>
  );
}

function Profile({ c, tx }: { c: Content; tx: T }) {
  return (
    <section className="sec" id="profile">
      <div className="w">
        <SecHead k={tx.profile} title={c.about.title} />
        <div className="prof">
          <div>
            <p className="lead">{c.about.lead}</p>
            {c.about.paragraphs.map((p) => (
              <p key={p} className="mute">{p}</p>
            ))}
          </div>
          <dl className="facts">
            {c.about.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- Work */

function Work({ tx, lang, c, openCase }: { tx: T; lang: Language; c: Content; openCase: (id: CaseId) => void }) {
  const jw = jobWatcher[lang];
  const ps = dealWatcher[lang];
  const cards: { id: CaseId; img: string; kicker: string; title: string; text: string; tags: string[] }[] = [
    { id: "jobwatcher", img: jobDashboard1000, kicker: jw.eyebrow, title: "Job Watcher + MCP", text: jw.description, tags: ["Python", "FastAPI", "MCP", "OAuth 2.1", "Docker", "GitHub Actions"] },
    { id: "incident", img: incidentOverview1200, kicker: c.projects.kicker, title: c.projects.projectTitle, text: c.projects.description, tags: ["Java 17", "Kafka", "Avro", "PostgreSQL"] },
    { id: "ps5", img: watcherScreenshot900, kicker: ps.eyebrow, title: ps.title, text: ps.description, tags: ["Python", "FastAPI", "SQLite", "Telegram"] },
  ];
  return (
    <section className="sec" id="work">
      <div className="w">
        <SecHead k={tx.work} title={c.projects.title} intro={tx.workIntro} />
        <div className="cases">
          {cards.map((card, i) => (
            <button key={card.id} type="button" className={`case ${i === 0 ? "feat" : ""}`} onClick={() => openCase(card.id)}>
              <span className="img">
                <img src={card.img} alt="" loading="lazy" />
              </span>
              <span className="body">
                <small>{i === 0 ? `${tx.featured} · ${card.kicker}` : card.kicker}</small>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                {i === 0 ? (
                  <span className="tags">
                    {card.tags.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </span>
                ) : null}
                <span className="go">
                  {tx.open} <ArrowRight size={16} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Experience */

function Experience({ c, tx }: { c: Content; tx: T }) {
  const [open, setOpen] = useState(0);
  const e = c.experienceIntro;
  return (
    <section className="sec" id="experience">
      <div className="w">
        <SecHead k={e.eyebrow} title={e.title} intro={`${e.intro} ${tx.expIntro}`} />
        <div className="employer">
          <img className="hps-on-light" src={hpsDark} alt="HPS" width={116} height={30} />
          <img className="hps-on-dark" src={hpsLight} alt="HPS" width={116} height={30} />
          <div className="meta">
            <strong>{e.employer.role}</strong>
            <span className="mute">
              {e.employer.period} · {e.employer.place}
            </span>
          </div>
          <p className="note">{e.employer.note}</p>
        </div>
        {c.experience.map((x, i) => {
          const isOpen = open === i;
          return (
            <div key={x.client} className={`row ${isOpen ? "open" : ""}`}>
              <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span className="logo">
                  {x.logos.map((l) => (
                    <img key={l} src={logos[l]} alt="" />
                  ))}
                </span>
                <span>
                  <h3>{x.title}</h3>
                  <span className="c">
                    {x.client} · {x.period}
                  </span>
                </span>
                <span className="r">{x.region}</span>
                <span className="pm" aria-hidden="true">
                  <Plus size={17} />
                </span>
              </button>
              <div className="fold">
                <div>
                  <div className="in">
                    <span className="sp mono mute">{tx.clientAssignment}</span>
                    <div className="met">
                      {x.metrics.length ? (
                        x.metrics.map(([v, l]) => (
                          <div key={l}>
                            <b>{v}</b>
                            <span>{l}</span>
                          </div>
                        ))
                      ) : (
                        <p className="mute">{x.region}</p>
                      )}
                    </div>
                    <div>
                      <ul className="bul">
                        {x.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      <div className="tags">
                        {x.tags.map((tg) => (
                          <span key={tg}>{tg}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Expertise */

function Expertise({ c, tx, lang }: { c: Content; tx: T; lang: Language }) {
  const aws = awsLearning[lang];
  return (
    <section className="sec" id="expertise">
      <div className="w">
        <SecHead k={tx.expertise} title={c.skillsIntro.title} />
        <div className="sk">
          {skills.map((g) => (
            <div key={g.group}>
              <h3>{g.group}</h3>
              <p>{g.items.join(" · ")}</p>
            </div>
          ))}
        </div>
        <div className="practice">
          {cloudPractice[lang].map((p, i) => (
            <div key={p.title}>
              <h3>
                <span className="mono acc">0{i + 1}</span>
                {p.title}
              </h3>
              <p>{p.description}</p>
            </div>
          ))}
        </div>
        <div className="aws">
          <div>
            <span className="mono acc">{aws.status}</span>
            <h3>{aws.title}</h3>
          </div>
          <div>
            <p className="mute">{aws.description}</p>
            <div className="tags" style={{ marginTop: 14 }}>
              {aws.tags.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Education */

function Education({ c, tx, lang }: { c: Content; tx: T; lang: Language }) {
  return (
    <section className="sec" id="education">
      <div className="w">
        <SecHead k={tx.education} title={c.educationIntro.title} />
        <div className="edu">
          {education[lang].map((d) => (
            <div key={d.title}>
              <span className="lg">
                <img src={schoolLogos[d.logo]} alt={d.school} />
              </span>
              <span className="mono mute">{d.period}</span>
              <h3>{d.title}</h3>
              <span className="mute">{d.school}</span>
            </div>
          ))}
        </div>
        <div className="certs">
          <h3 style={{ fontSize: 22, padding: "20px 0 8px" }}>{tx.certs}</h3>
          {certifications.map((x) => (
            <div key={x.title} className="cert">
              <div>
                <strong>{x.title}</strong>
                <div className="mute" style={{ fontSize: 15 }}>{x.issuer}</div>
              </div>
              <div className="tags">
                {x.tags.map((tg) => (
                  <span key={tg}>{tg}</span>
                ))}
              </div>
              <a href={x.url} target="_blank" rel="noreferrer">
                {tx.verify} <ArrowUpRight size={15} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Contact */

function Contact({ c, tx }: { c: Content; tx: T }) {
  const k = c.contact;
  const items: [string, string, string | null][] = [
    [k.labels.email, email, `mailto:${email}`],
    [k.labels.phone, phone.label, phone.href],
    [k.labels.linkedin, "in/mohamed-naja", linkedin],
    [k.labels.github, "Mednj", github],
    [k.labels.location, "Lyon, France", null],
  ];
  return (
    <section className="contact" id="contact">
      <div className="w">
        <div>
          <h2>{plain(k.title)}</h2>
          <p className="lead">{k.paragraph}</p>
          <dl className="direct">
            {items.map(([label, value, href]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{value}</a> : value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ContactForm c={c} title={tx.contactSub} />
      </div>
    </section>
  );
}

function ContactForm({ c, title }: { c: Content; title: string }) {
  const f = c.contact.form;
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;
    const name = String(data.get("name") ?? "");
    const from = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    if (!contactFormKey) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Portfolio · ${name}`)}&body=${encodeURIComponent(`${message}\n\n${name} · ${from}`)}`;
      return;
    }
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: contactFormKey, subject: `Portfolio · ${name}`, from_name: "mohamednaja.com", name, email: from, message }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h3>{title}</h3>
      <div className="two">
        <label>
          {f.name}
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          {f.email}
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <label>
        {f.message}
        <textarea name="message" required rows={5} placeholder={f.messagePlaceholder} />
      </label>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
      <div className="btns" style={{ alignItems: "center" }}>
        <button className="btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? f.sending : f.send} <ArrowRight size={16} />
        </button>
        <p role="status" aria-live="polite" style={{ color: state === "error" ? "var(--accent)" : "var(--mute)", fontSize: 15 }}>
          {state === "sent" ? f.sent : state === "error" ? f.error : ""}
        </p>
      </div>
    </form>
  );
}

/* -------------------------------------------------------------- Case view */

function CaseView({ id, lang, c, tx, onClose, onSwitch }: { id: CaseId; lang: Language; c: Content; tx: T; onClose: () => void; onSwitch: (id: CaseId) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
  useEffect(() => {
    ref.current?.scrollTo({ top: 0 });
  }, [id]);
  const names: [CaseId, string][] = [["jobwatcher", "Job Watcher"], ["incident", lang === "fr" ? "Plateforme incidents" : "Incident platform"], ["ps5", "PS5 Deals Watcher"]];

  return (
    <div className="full" ref={ref} role="dialog" aria-modal="true" aria-label={names.find((n) => n[0] === id)?.[1]}>
      <div className="bar">
        <div className="w">
          <nav aria-label={tx.caseNav}>
            {names.map(([k, label]) => (
              <button key={k} type="button" aria-current={k === id} onClick={() => onSwitch(k)}>
                {label}
              </button>
            ))}
          </nav>
          <button ref={closeRef} type="button" className="btn sm" onClick={onClose}>
            {tx.close} <X size={16} />
          </button>
        </div>
      </div>
      <article className="art">
        {id === "jobwatcher" ? <JobWatcherCase lang={lang} tx={tx} /> : id === "incident" ? <IncidentCase c={c} lang={lang} tx={tx} /> : <Ps5Case lang={lang} tx={tx} />}
      </article>
    </div>
  );
}

function Fig({ src, alt, caption, href }: { src: string; alt: string; caption?: string; href?: string }) {
  const img = <img src={src} alt={alt} loading="lazy" />;
  return (
    <figure className="fig">
      <div className="frame">{href ? <a href={href} target="_blank" rel="noreferrer">{img}</a> : img}</div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

function Gallery({ shots, label }: { shots: { src: string; label: string }[]; label: string }) {
  const [i, setI] = useState(0);
  return (
    <>
      <Fig src={shots[i].src} alt={`${label}: ${shots[i].label}`} href={shots[i].src} />
      <div className="tabs" role="group" aria-label={label}>
        {shots.map((s, j) => (
          <button key={s.label} type="button" aria-pressed={i === j} onClick={() => setI(j)}>
            {s.label}
          </button>
        ))}
      </div>
    </>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="bul">
      {items.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((x) => (
        <span key={x}>{x}</span>
      ))}
    </div>
  );
}

function Links({ items }: { items: [string, string, boolean?][] }) {
  return (
    <div className="btns" style={{ marginTop: 28 }}>
      {items.map(([label, href, primary]) => (
        <a key={href} className={`btn ${primary ? "" : "line"}`} href={href} target="_blank" rel="noreferrer">
          {label} <ArrowUpRight size={16} />
        </a>
      ))}
    </div>
  );
}

function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="steps">
      {steps.map((s) => (
        <li key={s.title}>
          <div>
            <strong>{s.title}</strong>
            <span>{s.text}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}

function JobWatcherCase({ lang, tx }: { lang: Language; tx: T }): ReactNode {
  const j = jobWatcher[lang];
  const fr = lang === "fr";
  return (
    <>
      <small>{j.eyebrow}</small>
      <h1>Job Watcher + MCP</h1>
      <p className="lead">{j.description}</p>
      <Links
        items={[
          [j.liveLabel, "https://job-watcher.yndevs.com/", true],
          [j.repoLabel, "https://github.com/Mednj/job-watcher"],
          [j.mcpLabel, "https://github.com/Mednj/mcp-integration-for-job-application"],
        ]}
      />
      <Gallery
        label="Job Watcher"
        shots={[
          { src: jobDashboard1000, label: fr ? "Radar des offres" : "Opportunity radar" },
          { src: jobLight1000, label: fr ? "Mode clair" : "Light mode" },
          { src: jobSources1000, label: fr ? "Performance des sources" : "Source performance" },
        ]}
      />
      <p className="mute" style={{ fontSize: 14, marginTop: 8 }}>{j.screensNote}</p>

      <h2>{j.architectureTitle}</h2>
      <Fig src={jobArchitecture1200} alt={j.architectureTitle} caption={j.architectureCaption} href={jobArchitecture} />

      <h2>{j.telegram.title}</h2>
      <div className="two-col">
        <div>
          <p className="sub">{j.telegram.intro}</p>
          <Steps steps={j.telegram.steps} />
        </div>
        <div className="phones">
          {[jobMobile, jobTelegram, jobTelegramActions].map((src, i) => (
            <figure key={src}>
              <a href={src} target="_blank" rel="noreferrer">
                <img src={src} alt={`Job Watcher: ${j.telegram.phones[i]}`} loading="lazy" />
              </a>
              <figcaption>{j.telegram.phones[i]}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <h2>{j.deploy.title}</h2>
      <div className="two-col">
        <div>
          <p className="sub">{j.deploy.intro}</p>
          <Steps steps={j.deploy.steps} />
          <Links items={[[j.deploy.docsLabel, "https://github.com/Mednj/job-watcher/blob/main/docs/CI_CD.md"]]} />
        </div>
        <Fig src={jobCicd} alt={j.deploy.title} caption={j.deploy.caption} href={jobCicd} />
      </div>

      <h2>{tx.highlights}</h2>
      <Bullets items={j.highlights} />
      <Tags items={["Python", "FastAPI", "SQLite", "MCP", "OAuth 2.1", "Claude", "Docker Compose", "Cloudflare", "GitHub Actions", "Telegram"]} />
      <p className="note">{j.note}</p>
    </>
  );
}

function IncidentCase({ c, lang, tx }: { c: Content; lang: Language; tx: T }): ReactNode {
  const p = c.projects;
  const fr = lang === "fr";
  return (
    <>
      <small>{p.kicker}</small>
      <h1>{p.projectTitle}</h1>
      <p className="lead">{p.description}</p>
      <Links items={[[p.liveDemoLabel, p.liveDemoUrl, true], [p.repoLabel, p.repoUrl]]} />
      <div className="kv">
        {p.metrics.map(([v, l]) => (
          <div key={l}>
            <b>{v}</b>
            <span>{l}</span>
          </div>
        ))}
      </div>
      <Gallery
        label={p.projectTitle}
        shots={[
          { src: incidentIncidents1200, label: "Incidents" },
          { src: incidentOverview1200, label: fr ? "Vue d’ensemble" : "Overview" },
          { src: incidentGuided1200, label: fr ? "Démo guidée" : "Guided demo" },
          { src: incidentPipeline1200, label: fr ? "Pipeline Kafka" : "Kafka pipeline" },
        ]}
      />
      <p className="mute" style={{ fontSize: 14, marginTop: 8 }}>{c.ui.incidentCaption}</p>
      <h2>{tx.highlights}</h2>
      <Bullets items={p.highlights} />
      <Tags items={p.stack} />
      <p className="note">
        {p.status}. {p.note}
      </p>
    </>
  );
}

function Ps5Case({ lang, tx }: { lang: Language; tx: T }): ReactNode {
  const w = dealWatcher[lang];
  return (
    <>
      <small>{w.eyebrow}</small>
      <h1>{w.title}</h1>
      <p className="lead">{w.description}</p>
      <Links items={[[w.repoLabel, "https://github.com/Mednj/ps5-deal-watcher", true], ["README", "https://github.com/Mednj/ps5-deal-watcher#readme"]]} />
      <h2>{tx.flow}</h2>
      <div className="flow">
        {w.flow.map((s, i) => (
          <span key={s} style={{ border: 0, padding: 0, display: "flex", gap: 8, alignItems: "center" }}>
            <span>{s}</span>
            {i < w.flow.length - 1 ? <i>→</i> : null}
          </span>
        ))}
      </div>
      <div className="two-col" style={{ marginTop: 32 }}>
        <div>
          <Bullets items={w.highlights} />
          <Tags items={["Python", "FastAPI", "SQLite", "Docker Compose", "GitHub Actions", "Playwright", "Telegram"]} />
          <p className="note">{w.note}</p>
        </div>
        <Fig src={watcherScreenshot900} alt={lang === "fr" ? "Capture du tableau de bord PS5 Deals Watcher" : "PS5 Deals Watcher dashboard screenshot"} href={watcherScreenshot900} />
      </div>
    </>
  );
}

export default App;
