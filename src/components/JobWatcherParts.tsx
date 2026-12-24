import { Layers, Shrink } from "lucide-react";
import { type CSSProperties, type PointerEvent, useLayoutEffect, useRef, useState } from "react";
import dashboard1000 from "../assets/jobwatcher-dashboard-1000.webp";
import dashboard from "../assets/jobwatcher-dashboard.webp";
import mobile from "../assets/jobwatcher-mobile.webp";
import telegram from "../assets/jobwatcher-telegram.webp";
import { jobWatcher, type Language } from "../data/portfolio";
import { Box, Can, Face, Island, at } from "./iso";

/** The live dashboard lands on this one, so it only holds the stand. */
const DashboardArt = (
  <Island color="#8a6df0">
    <Box x={8} y={46} w={84} d={9} h={5} color="#c9bcff" />
    {[14, 36, 58].map((x, i) => (
      <Box key={x} x={x} y={70} w={16} d={16} h={5 + i * 4} color="#e3dcff" />
    ))}
  </Island>
);

const TelegramArt = (
  <Island color="#2c93dd">
    <Box x={18} y={44} w={42} d={7} h={84} color="#14202c" />
    <Face side="left" x={18} y={51} z={84}>
      <clipPath id="tg-screen">
        <rect x="2.5" y="2.5" width="37" height="79" rx="4" />
      </clipPath>
      <image href={telegram} x="2.5" y="2.5" width="37" height="80.2" clipPath="url(#tg-screen)" preserveAspectRatio="xMidYMin slice" />
    </Face>
    <g transform="translate(-6 24)">
      <g className="iso-float">
        <path d="M22 -34C40 -46 52 -44 60 -52" fill="none" stroke="#fff" strokeWidth="1.6" strokeDasharray="3 4" strokeLinecap="round" opacity="0.8" />
        <path d="M92 -66 54 -47l12 6z" fill="#fff" />
        <path d="M92 -66 66 -41l3 14 6-9z" fill="#b9e0fb" />
        <path d="M92 -66 75 -36l11 6z" fill="#fff" />
      </g>
    </g>
    <Box x={70} y={66} w={22} d={14} h={4} color="#bfe3fb" />
    <Box x={70} y={82} w={22} d={12} h={4} color="#7fc4f3" />
  </Island>
);

const tools = [
  [18, 18],
  [50, 10],
  [84, 18],
  [84, 82],
  [50, 90],
  [16, 82],
];
const McpArt = (
  <Island color="#f0794f">
    {tools.map(([x, y], i) => {
      const [x1, y1] = at(50, 50, 1);
      const [x2, y2] = at(x, y, 1);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" strokeWidth="2" className="iso-wire" style={{ animationDelay: `${i * 0.4}s` }} />;
    })}
    {tools.slice(0, 3).map(([x, y]) => (
      <Box key={x} x={x - 8} y={y - 8} w={16} d={16} h={15} color="#ffd9c2" />
    ))}
    <Can x={50} y={50} r={21} h={9} color="#ffb58a" />
    <Can x={50} y={50} z={9} r={16} h={26} color="#fff1e8" />
    <g transform="translate(0 -5)" stroke="#d9572b" strokeWidth="3.4" strokeLinecap="round" className="iso-spark">
      {[0, 30, 60, 90, 120, 150].map((a) => (
        <line key={a} x1={-Math.cos((a * Math.PI) / 180) * 12} y1={-Math.sin((a * Math.PI) / 180) * 7} x2={Math.cos((a * Math.PI) / 180) * 12} y2={Math.sin((a * Math.PI) / 180) * 7} />
      ))}
    </g>
    {tools.slice(3).map(([x, y]) => (
      <Box key={x} x={x - 8} y={y - 8} w={16} d={16} h={15} color="#ffd9c2" />
    ))}
  </Island>
);

/** Offers ride a belt through the scanner; the duplicate drops into the bin. */
const ApiArt = (
  <Island color="#dc3f74">
    <Box x={2} y={34} w={96} d={32} h={12} color="#5a1530" />
    <Face side="top" x={2} y={34} z={12}>
      <rect x="2" y="3" width="92" height="26" rx="2" fill="#7d2447" />
      {Array.from({ length: 11 }, (_, i) => (
        <line key={i} x1={6 + i * 8} x2={6 + i * 8} y1="3" y2="29" stroke="#fff" strokeOpacity="0.2" />
      ))}
    </Face>
    <Box x={44} y={26} z={0} w={12} d={7} h={52} color="#ffd0de" />
    <g className="iso-belt">
      {[-24, 4, 32, 60].map((x, i) => (
        <g key={x} className="iso-offer" style={{ "--n": i } as CSSProperties}>
          <Box x={x} y={41} z={13} w={17} d={18} h={5} color="#fff6f2" />
          <Face side="top" x={x} y={41} z={18}>
            <rect x="3" y="3" width="11" height="3" rx="1" fill="#dc3f74" />
            <rect x="3" y="8" width="8" height="2" rx="1" fill="#c9a3b1" />
            <rect x="3" y="12" width="10" height="2" rx="1" fill="#c9a3b1" />
          </Face>
        </g>
      ))}
    </g>
    <polygon points={[at(50, 33, 46), at(50, 67, 46), at(50, 67, 12), at(50, 33, 12)].map((p) => p.join(",")).join(" ")} fill="#ffe27a" opacity="0.5" className="iso-beam" />
    <Box x={44} y={67} w={12} d={7} h={52} color="#ffd0de" />
    <Box x={42} y={25} z={46} w={16} d={50} h={13} color="#fff" />
    <Box x={74} y={76} w={18} d={18} h={14} color="#8f2850" />
    <Face side="top" x={74} y={76} z={14}>
      <rect x="2.5" y="2.5" width="13" height="13" fill="#3d0b20" />
    </Face>
  </Island>
);

const SqliteArt = (
  <Island color="#e8a92f">
    {[0, 25, 50].map((z, i) => (
      <g key={z}>
        <Can x={42} y={46} z={z} r={34} h={21} color={["#ffe9b5", "#fff1cf", "#fffaf0"][i]} />
        {[0, 1, 2].map((n) => {
          const [cx, cy] = at(42, 46, z + 10);
          return <circle key={n} cx={cx - 20 + n * 8} cy={cy + 20.5 + n * 2} r="2" fill={["#dc3f74", "#2c93dd", "#8a6df0"][(n + i) % 3]} className="iso-led" style={{ animationDelay: `${(n + i) * 0.3}s` }} />;
        })}
      </g>
    ))}
    <Box x={72} y={72} w={20} d={20} h={9} color="#ffd98a" />
    <Box x={74} y={74} z={9} w={16} d={16} h={8} color="#fff1cf" />
  </Island>
);

const ServerArt = (
  <Island color="#5f74b8">
    <Box x={10} y={10} w={42} d={42} h={76} color="#28335c" />
    <Face side="left" x={10} y={52} z={76}>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="4" y={5 + i * 17} width="34" height="13" rx="2" fill="#4a5a96" />
          <circle cx="9.5" cy={11.5 + i * 17} r="2" fill="#ffb58a" className="iso-led" style={{ animationDelay: `${i * 0.35}s` }} />
          <circle cx="15.5" cy={11.5 + i * 17} r="2" fill="#8fd0ff" className="iso-led" style={{ animationDelay: `${i * 0.35 + 0.5}s` }} />
          <rect x="21" y={9.5 + i * 17} width="14" height="4" rx="1" fill="#28335c" />
        </g>
      ))}
    </Face>
    {[0, 1].map((i) => (
      <g key={i}>
        <Box x={60} y={14 + i * 40} w={32} d={34} h={24} color={["#9ec1ff", "#ffb58a"][i]} />
        <Face side="right" x={92} y={48 + i * 40} z={24}>
          {[5, 11, 17, 23, 29].map((x) => (
            <line key={x} x1={x} x2={x} y1="4" y2="20" stroke="#1c0009" strokeOpacity="0.28" strokeWidth="1.8" />
          ))}
        </Face>
      </g>
    ))}
    <g transform="translate(-8 14)">
      <g className="iso-float" fill="#fff">
        <path d="M34 -34h38a11 11 0 0 0 0-22 9 9 0 0 0-4 1 16 16 0 0 0-30-1 11 11 0 0 0-4 22z" />
        <path d="M44 -39l5 5 5-5M60 -34l5-5 5 5" stroke="#f0794f" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(-4 -5)" />
      </g>
    </g>
  </Island>
);

/** A reply comes out of its envelope; the status stamps wait in front. */
const RepliesArt = (
  <Island color="#a85fd0">
    <g className="iso-float">
      <Box x={20} y={34} z={16} w={48} d={3} h={66} color="#fffaf5" />
      <Face side="left" x={20} y={37} z={82}>
        <rect x="6" y="8" width="20" height="4" rx="2" fill="#a85fd0" />
        {[18, 25, 32].map((y, i) => (
          <rect key={y} x="6" y={y} width={[36, 32, 24][i]} height="3" rx="1.5" fill="#cbb3d8" />
        ))}
      </Face>
    </g>
    <Box x={12} y={42} w={64} d={8} h={44} color="#f3ddff" />
    <Face side="left" x={12} y={50} z={44}>
      <path d="M1 1 32 25 63 1M1 43 24 20M63 43 40 20" fill="none" stroke="#a85fd0" strokeWidth="2.4" strokeLinejoin="round" />
    </Face>
    {["#ff7b6b", "#ffd166", "#8fd0ff"].map((color, i) => (
      <g key={color}>
        <Box x={14 + i * 27} y={70} w={20} d={20} h={7} color="#5b2b78" />
        <Can x={24 + i * 27} y={80} z={7} r={6} h={9} color={color} />
      </g>
    ))}
  </Island>
);

/** The siren turns, and the phone shows the scanner's pulse going flat. */
const OnCallArt = (
  <Island color="#d9473f">
    <polygon points="0,-6 -78,-46 -86,-8" fill="#ffe27a" opacity="0.5" className="iso-beam" />
    <polygon points="0,-6 56,-62 82,-36" fill="#ffe27a" opacity="0.5" className="iso-beam" />
    <Can x={36} y={36} r={27} h={12} color="#5a1518" />
    <Can x={36} y={36} z={12} r={19} h={32} color="#ff8d7a" />
    <Can x={36} y={36} z={44} r={12} h={7} color="#ffd0c4" />
    <Box x={42} y={74} w={48} d={7} h={58} color="#1d1420" />
    <Face side="left" x={42} y={81} z={58}>
      <rect x="3" y="3" width="42" height="52" rx="3" fill="#3a2030" />
      <rect x="6" y="7" width="36" height="13" rx="2.5" fill="#fff" />
      <circle cx="12" cy="13.5" r="3" fill="#d9473f" className="iso-led" />
      <path d="M18 11.5h20M18 15.5h13" stroke="#b79aa6" strokeWidth="2" strokeLinecap="round" />
      <path d="M6 38h7l4-11 5 20 4-9h16" fill="none" stroke="#ffb58a" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" className="iso-wire" />
    </Face>
  </Island>
);

const arts = [DashboardArt, TelegramArt, McpArt, ApiArt, SqliteArt, ServerArt, RepliesArt, OnCallArt];
const hub = 3;

type Plan = { width: number; height: number; lines: string[]; style: CSSProperties };

/** Measured from layout offsets, which ignore the transforms in progress. */
function measure(stage: HTMLElement): Plan {
  const centres = [...stage.querySelectorAll<SVGElement>(".iso-art")].map((art) => {
    const box = art.parentElement as HTMLElement;
    const part = box.offsetParent as HTMLElement;
    return { x: part.offsetLeft + box.offsetLeft + box.offsetWidth / 2, y: part.offsetTop + box.offsetTop + box.offsetHeight / 2, w: box.offsetWidth };
  });
  const app = stage.querySelector<HTMLElement>(".parts-app")!;
  const [home] = centres;
  const unit = home.w / 208;
  const phone = app.offsetHeight > app.offsetWidth;
  // The screen stands on the island: 108 units wide on a desktop, 44 on a phone.
  const scale = ((phone ? 44 : 108) * unit) / app.offsetWidth;
  const drop = phone ? 25 : 12;
  return {
    width: stage.offsetWidth,
    height: stage.offsetHeight,
    lines: centres.filter((_, i) => i !== hub).map(({ x, y }) => {
      const { x: hx, y: hy } = centres[hub];
      return `M${hx} ${hy}Q${x} ${(y + hy) / 2} ${x} ${y}`;
    }),
    style: {
      "--k": scale.toFixed(4),
      "--dx": `${home.x - app.offsetLeft - app.offsetWidth / 2}px`,
      "--dy": `${home.y - drop * unit - app.offsetTop - app.offsetHeight / 2}px`,
    } as CSSProperties,
  };
}

/**
 * JobWatcher taken apart. The app fills the stage; pointing at it, tapping it or using the button
 * shrinks it onto its own island while the seven parts behind it move out to theirs.
 */
export function JobWatcherParts({ language }: { language: Language }) {
  const t = jobWatcher[language].exploded;
  const stage = useRef<HTMLDivElement>(null);
  const closing = useRef(0);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [plan, setPlan] = useState<Plan>();

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setPlan(measure(el)));
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(closing.current);
    };
  }, []);

  function hover(e: PointerEvent, inside: boolean) {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closing.current);
    closing.current = window.setTimeout(() => setOpen(inside), inside ? 120 : 450);
  }

  return (
    <section className="parts" aria-label={t.title}>
      <header className="parts-head">
        <h4>{t.title}</h4>
        <p>{t.intro}</p>
      </header>
      <div
        ref={stage}
        className="parts-stage"
        data-open={open}
        style={plan?.style}
        onPointerEnter={(e) => hover(e, true)}
        onPointerLeave={(e) => hover(e, false)}
        onClick={() => !open && setOpen(true)}
      >
        {plan && (
          <svg className="parts-lines" viewBox={`0 0 ${plan.width} ${plan.height}`} aria-hidden="true">
            {plan.lines.map((d, i) => (
              <g key={i}>
                <path d={d} />
                <path d={d} pathLength={100} className="parts-pulse" style={{ animationDelay: `${i * -0.7}s` }} />
              </g>
            ))}
          </svg>
        )}
        <ol className="parts-list">
          {t.parts.map((part, i) => (
            <li key={part.short} className="part" style={{ "--i": i } as CSSProperties} data-active={active === i} onClick={() => open && setActive(i)}>
              <div className="part-box">{arts[i]}</div>
              <div className="part-copy">
                <p className="part-name">{part.name}</p>
                <p className="part-short" aria-hidden="true">
                  {part.short}
                </p>
                <p className="part-text">{part.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="parts-app">
          <span className="win">
            <picture>
              <source media="(max-width: 1023px)" srcSet={mobile} width={600} height={1298} />
              <img src={dashboard1000} srcSet={`${dashboard1000} 1000w, ${dashboard} 1800w`} sizes="1100px" width={1800} height={1125} alt={t.parts[0].name} loading="lazy" />
            </picture>
          </span>
        </div>
        <p className="parts-detail" aria-hidden="true">
          <b>{t.parts[active].name}</b> {t.parts[active].text}
        </p>
        <button
          type="button"
          className="parts-toggle"
          aria-expanded={open}
          onClick={(e) => {
            e.stopPropagation();
            setOpen(!open);
          }}
        >
          {open ? <Shrink size={17} /> : <Layers size={17} />}
          {open ? t.close : t.open}
        </button>
      </div>
    </section>
  );
}
