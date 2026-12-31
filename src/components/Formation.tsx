import { ArrowUpRight } from "lucide-react";
import { type CSSProperties, Fragment, type PointerEvent, type ReactNode, useEffect, useRef } from "react";
import cpgeLogo from "../assets/schools/cpge.webp";
import emsiLogo from "../assets/schools/emsi.webp";
import polytechLogo from "../assets/schools/polytech-lyon.webp";
import { awsLearning, certifications, education, type Language, type portfolio } from "../data/portfolio";
import { prefersReducedMotion } from "../lib/motion";
import { usePointerLight } from "../lib/pointerLight";

type Content = (typeof portfolio)[Language];

const logos: Record<string, { src: string; alt: string; width: number; height: number }> = {
  polytech: { src: polytechLogo, alt: "Polytech Lyon", width: 341, height: 106 },
  emsi: { src: emsiLogo, alt: "EMSI", width: 208, height: 204 },
  cpge: { src: cpgeLogo, alt: "CPGE", width: 225, height: 225 },
};

const line = (points: number, at: (t: number) => [number, number]) =>
  Array.from({ length: points + 1 }, (_, i) => `${i ? "L" : "M"}${at(i / points).map((v) => v.toFixed(1)).join(" ")}`).join("");

// One drawing per school: curves and vectors, a network, and an information system.
const art: Record<string, ReactNode> = {
  cpge: (
    <>
      <path d="M20 96H280M54 14V112" opacity="0.45" />
      <path d={line(90, (t) => [54 + t * 214, 60 - 38 * Math.sin(t * 12.6) * Math.exp(-t * 1.5)])} strokeWidth="3.5" />
      <path d={line(60, (t) => [54 + t * 214, 60 - 38 * Math.exp(-t * 1.5)])} strokeDasharray="3 6" />
      <circle cx="222" cy="40" r="20" />
      <path d="M222 40L236.500 26M222 40H242" />
      <text x="30" y="34">y</text>
      <text x="270" y="90">x</text>
    </>
  ),
  emsi: (
    <>
      <path d="M50 86L104 34L150 78L206 30L256 82M104 34L206 30M50 86L150 78L256 82" />
      <path className="badge-flow" d="M50 86L104 34L206 30L256 82" pathLength={100} />
      {[[50, 86], [104, 34], [150, 78], [206, 30], [256, 82]].map(([cx, cy], i) => (
        <circle key={cx} cx={cx} cy={cy} r={i === 2 ? 15 : 10} className="badge-node" />
      ))}
    </>
  ),
  polytech: (
    <>
      <path d="M92 62H120M180 62H208M150 40V28H232V40M150 84V96H68V84" />
      <path className="badge-flow" d="M68 62H232" pathLength={100} />
      {[36, 120, 208].map((x) => (
        <rect key={x} x={x} y="40" width={x === 120 ? 60 : 56} height="44" rx="8" className="badge-node" />
      ))}
      <path d="M48 54H78M48 66H70M220 54H250M220 66H240M134 62L146 72L166 52" />
    </>
  ),
};

/** Hangs from its strap: it swings when the pointer passes, and can be pulled aside. */
function Badge({ item, now }: { item: (typeof education)[Language][number]; now?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const swing = useRef({ angle: 0, speed: 0, frame: 0, last: 0, held: false });

  function run() {
    const s = swing.current;
    if (s.frame) return;
    s.last = performance.now();
    const step = (time: number) => {
      const dt = Math.min(0.032, (time - s.last) / 1000);
      s.last = time;
      if (!s.held) {
        s.speed += (-38 * s.angle - 1.5 * s.speed) * dt;
        s.angle += s.speed * dt;
      }
      if (ref.current) ref.current.style.transform = `rotate(${s.angle.toFixed(2)}deg)`;
      const moving = s.held || Math.abs(s.angle) > 0.04 || Math.abs(s.speed) > 0.4;
      s.frame = moving ? requestAnimationFrame(step) : 0;
    };
    s.frame = requestAnimationFrame(step);
  }

  // A first swing when the badge comes into view.
  useEffect(() => {
    const el = ref.current;
    const s = swing.current;
    if (!el || prefersReducedMotion()) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        s.speed = 42;
        run();
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(s.frame);
      s.frame = 0;
    };
  }, []);

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const s = swing.current;
    if (prefersReducedMotion()) return;
    if (s.held) {
      const r = ref.current!.parentElement!.getBoundingClientRect();
      const angle = -Math.atan2(e.clientX - (r.left + r.width / 2), Math.max(80, e.clientY - r.top)) * (180 / Math.PI);
      s.angle = Math.max(-28, Math.min(28, angle));
      s.speed = 0;
    } else if (e.pointerType === "mouse") {
      s.speed = Math.max(-70, Math.min(70, s.speed - e.movementX * 0.9));
      run();
    }
  }
  const release = () => (swing.current.held = false);

  return (
    <div
      ref={ref}
      className="badge"
      data-school={item.logo}
      onPointerDown={(e) => {
        if (prefersReducedMotion()) return;
        if (e.pointerType !== "mouse") {
          // A finger scrolls the page, so a touch only gives the badge a push.
          swing.current.speed += 55;
          run();
          return;
        }
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        swing.current.held = true;
        run();
      }}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <span className="badge-strap" aria-hidden="true" />
      <div className="badge-card">
        <svg viewBox="0 0 300 120" className="badge-art" aria-hidden="true">
          {art[item.logo]}
        </svg>
        <div className="badge-body">
          <p className="badge-period">
            {item.period}
            {now && <span>{now}</span>}
          </p>
          <h3>{item.title}</h3>
          <div className="badge-school">
            <span className="badge-logo">
              <img {...logos[item.logo]} loading="lazy" />
            </span>
            <span>{item.school}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const first = 2017;
const at = (year: number) => ({ "--from": `${((year - first) / 10) * 100}%` });

/** The school years on one rail, a badge hanging from each. */
export function SchoolBadges({ content, language }: { content: Content; language: Language }) {
  const items = education[language];
  const { employer } = content.experienceIntro;
  return (
    <div id="education" className="badges scroll-mt-24">
      <div className="badges-rail" aria-hidden="true">
        {Array.from({ length: 11 }, (_, i) => (
          <span key={i} className="badges-year" style={at(first + i) as CSSProperties}>
            {first + i}
          </span>
        ))}
        {items.map(({ logo, period }) => {
          const [from, to] = period.split("–").map(Number);
          return <i key={logo} data-school={logo} style={{ ...at(from), "--to": `${((to - from) / 10) * 100}%` } as CSSProperties} />;
        })}
        <i style={{ ...at(2024), "--to": "20%" } as CSSProperties} />
      </div>
      <ol>
        {items.map((item) => (
          <Fragment key={item.logo}>
            <li data-school={item.logo}>
              <Badge item={item} now={item.logo === "polytech" ? content.ui.inProgress : undefined} />
            </li>
            {/* The years at HPS sit between the two degrees. */}
            {item.logo === "polytech" && (
              <li className="badges-work">
                <a href="#experience">
                  <b>HPS</b> {employer.role}
                  <span>{employer.period}</span>
                </a>
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </div>
  );
}

// A rosette for each issuer, as on a banknote: [petals, depth, turns, angle between turns].
const seals: Record<string, [number, number, number, number]> = {
  ibm: [8, 10, 9, 5],
  google: [5, 13, 12, 6],
  meta: [3, 15, 15, 8],
  honoris: [12, 7, 10, 3],
  aws: [6, 9, 8, 7.5],
};

function Seal({ id }: { id: string }) {
  const [petals, depth, turns, angle] = seals[id];
  const d = line(150, (t) => {
    const a = t * Math.PI * 2;
    const r = 34 + depth * Math.cos(a * petals);
    return [r * Math.cos(a), r * Math.sin(a)];
  });
  return (
    <svg viewBox="-50 -50 100 100" className="cert-seal" aria-hidden="true">
      {Array.from({ length: turns }, (_, i) => (
        <path key={i} d={d} transform={`rotate(${i * angle}) scale(${1 - i * 0.045})`} />
      ))}
    </svg>
  );
}

function Certificate({ seal, issuer, title, children, href }: { seal: string; issuer: string; title: string; children: ReactNode; href?: string }) {
  const ref = usePointerLight<HTMLAnchorElement & HTMLDivElement>();
  const Tag = href ? "a" : "div";
  return (
    <Tag ref={ref} className="cert" data-seal={seal} data-open={!href || undefined} {...(href && { href, target: "_blank", rel: "noreferrer" })}>
      <span className="cert-foil" aria-hidden="true" />
      <Seal id={seal} />
      <span className="cert-issuer">{issuer}</span>
      <span className="cert-title">{title}</span>
      {children}
    </Tag>
  );
}

/** Certificates engraved like banknotes; the one in preparation is still an outline. */
export function Certificates({ content, language }: { content: Content; language: Language }) {
  const { ui } = content;
  const aws = awsLearning[language];
  return (
    <ul className="certs">
      <li>
        <Certificate seal="aws" issuer="Amazon Web Services" title={aws.title}>
          <span className="cert-text">{aws.description}</span>
          <span className="cert-state">{ui.inProgress}</span>
        </Certificate>
      </li>
      {certifications.map((cert) => (
        <li key={cert.title}>
          <Certificate seal={cert.issuer.split(" ")[0].toLowerCase()} issuer={cert.issuer} title={cert.title} href={cert.url}>
            <span className="cert-link">
              {ui.viewCertificate} <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </Certificate>
        </li>
      ))}
    </ul>
  );
}
