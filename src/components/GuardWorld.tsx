import type { CSSProperties, ReactNode } from "react";
import approval from "../assets/guard-approve.webp";
import type { guard, Station } from "../data/guard";
import type { Language } from "../data/portfolio";
import { Box, Can, Face, at } from "./iso";

type Labels = (typeof guard)[Language]["demo"]["stations"];
export type Token = "open" | "refused" | "paid";
type Props = {
  labels: Labels;
  focus: Station;
  token: Token;
  /** Entries written to the log so far. */
  entries: number;
  /** The agent has read a booby-trapped page. */
  tricked?: boolean;
  frozen?: boolean;
  door: "shut" | "scan" | "open" | "alarm";
  muted?: boolean;
};

const gap = 200;
const places: Record<Station | "log", [number, number]> = {
  agent: [0, 0],
  you: [gap, -gap],
  shop: [gap, gap],
  guard: [gap, 0],
  switch: [2 * gap, 0],
  bank: [3 * gap, 0],
  log: [2 * gap, gap],
};
/** The middle of a station, where the payment stops, a little above its objects. */
const heights: Record<Station, number> = { agent: 118, you: 122, shop: 104, guard: 142, switch: 74, bank: 126 };
const stop = (station: Station) => {
  const [x, y] = places[station];
  return at(x + 50, y + 50, heights[station]);
};

function Plot({ id, color, label, lit, children }: { id: Station | "log"; color: string; label: string; lit?: boolean; children: ReactNode }) {
  const [x, y] = at(...places[id]);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="gw-plot" data-lit={lit} data-id={id}>
        <ellipse cx="0" cy="74" rx="96" ry="44" fill="#1c0009" opacity="0.35" />
        <Box x={0} y={0} z={-24} w={100} d={100} h={24} color={color} />
        <Face side="top" x={0} y={0}>
          <rect className="gw-pad" x="6" y="6" width="88" height="88" rx="7" />
        </Face>
        <Face side="left" x={0} y={100} z={0}>
          <text x="50" y="14.5" textAnchor="middle" className="gw-label">
            {label}
          </text>
        </Face>
        {children}
      </g>
    </g>
  );
}

/** A flat road between two neighbouring stations, with a dashed line running towards the second. */
function Road({ from, to }: { from: Station; to: Station }) {
  const [x1, y1] = places[from];
  const [x2, y2] = places[to];
  const alongX = y1 === y2;
  const x = Math.min(x1, x2) + (alongX ? 100 : 40);
  const y = Math.min(y1, y2) + (alongX ? 40 : 100);
  const a = alongX ? at(x, y + 10, -18) : at(x + 10, y, -18);
  const b = alongX ? at(x + 100, y + 10, -18) : at(x + 10, y + 100, -18);
  return (
    <g>
      <Box x={x} y={y} z={-24} w={alongX ? 100 : 20} d={alongX ? 20 : 100} h={6} color="#8c2a4c" />
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="gw-road" />
    </g>
  );
}

const Agent = (
  <g className="gw-robot">
    <Box x={26} y={30} w={48} d={40} h={34} color="#ff9d6b" />
    <Face side="left" x={26} y={70} z={34}>
      <rect x="11" y="9" width="26" height="15" rx="3" fill="#7c2716" />
      {[16, 24, 32].map((x, i) => (
        <circle key={x} cx={x} cy="16.5" r="2" fill="#ffd9c2" className="gw-think" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
    </Face>
    <g className="gw-head">
      <Box x={22} y={26} z={40} w={56} d={48} h={40} color="#fff1e8" />
      <Face side="left" x={22} y={74} z={80}>
        <rect x="6" y="7" width="44" height="25" rx="7" fill="#3a0a1b" />
        <circle cx="19" cy="19" r="4.6" className="gw-eye" />
        <circle cx="37" cy="19" r="4.6" className="gw-eye" />
      </Face>
      <Face side="right" x={78} y={74} z={80}>
        <rect x="16" y="13" width="16" height="15" rx="4" fill="#e8b49a" />
      </Face>
      <Box x={48} y={48} z={80} w={4} d={4} h={13} color="#ffd9c2" />
      <circle cx={at(50, 50, 98)[0]} cy={at(50, 50, 98)[1]} r="5.5" className="gw-antenna" />
    </g>
  </g>
);

const You = (
  <g>
    <Box x={22} y={46} w={50} d={9} h={100} color="#14060c" />
    <Face side="left" x={22} y={55} z={100}>
      <clipPath id="gw-screen">
        <rect x="3" y="3" width="44" height="94" rx="4" />
      </clipPath>
      <image href={approval} x="3" y="3" width="44" height="95" clipPath="url(#gw-screen)" preserveAspectRatio="xMidYMin slice" />
    </Face>
    <Box x={78} y={62} w={14} d={14} h={10} color="#fff1e8" />
    <Can x={16} y={80} r={9} h={8} color="#fff1e8" />
  </g>
);

const Shop = (
  <g>
    <Box x={16} y={16} w={68} d={62} h={56} color="#fff6f0" />
    <Face side="left" x={16} y={78} z={56}>
      <rect x="8" y="22" width="26" height="22" rx="2" fill="#28348c" />
      <rect x="11" y="27" width="6" height="13" rx="1" fill="#ffb58a" />
      <rect x="19" y="25" width="5" height="15" rx="1" fill="#ff7d6b" />
      <rect x="26" y="29" width="5" height="11" rx="1" fill="#ffe27a" />
      <rect x="42" y="20" width="18" height="36" rx="2" fill="#4b62d8" />
      <circle cx="56" cy="38" r="1.6" fill="#fff" />
    </Face>
    <Face side="right" x={84} y={78} z={56}>
      <rect x="12" y="22" width="38" height="20" rx="2" fill="#1f2a78" />
    </Face>
    <Box x={12} y={12} z={56} w={76} d={72} h={7} color="#4b62d8" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <Box key={i} x={12 + i * 12.66} y={84} z={48} w={12.66} d={10} h={7} color={i % 2 ? "#ffffff" : "#ff7d6b"} />
    ))}
  </g>
);

const Vault = (
  <g>
    <Box x={14} y={14} w={72} d={72} h={96} color="#f3a77c" />
    <Box x={9} y={9} z={96} w={82} d={82} h={9} color="#ffd0ac" />
    <Face side="left" x={14} y={86} z={96}>
      <rect x="6" y="6" width="60" height="84" rx="5" fill="#5a0d29" />
      <g transform="translate(36 47)">
        <circle r="25" fill="#ffd9bf" />
        <circle r="20" fill="#8b1c44" stroke="#5a0d29" strokeWidth="1.5" />
        <g className="gw-wheel">
          {[0, 60, 120].map((a) => (
            <rect key={a} x="-17" y="-2" width="34" height="4" rx="2" fill="#ffd9bf" transform={`rotate(${a})`} />
          ))}
          <circle r="6" fill="#fff4ec" />
        </g>
      </g>
    </Face>
    <Face side="right" x={86} y={86} z={96}>
      <path d="M36 18 54 25V45C54 58 46 66 36 71 26 66 18 58 18 45V25Z" className="gw-shield" />
      <path d="M28 44 34 51 45 36" className="gw-shield-yes" />
      <path d="M29 37 43 51M43 37 29 51" className="gw-shield-no" />
    </Face>
    <polygon points={[at(6, 94, 4), at(94, 94, 4), at(94, 6, 4), at(6, 6, 4)].map((p) => p.join(",")).join(" ")} className="gw-scan" />
  </g>
);

const Points = (
  <g>
    <Can x={50} y={50} r={36} h={10} color="#c9bcff" />
    <Can x={50} y={50} z={10} r={29} h={6} color="#8a6df0" />
    <g className="gw-switch">
      <Box x={18} y={43} z={16} w={64} d={14} h={6} color="#ffffff" />
    </g>
    <Can x={50} y={50} z={22} r={9} h={9} color="#ffd0ac" />
    <Box x={8} y={78} w={14} d={14} h={26} color="#e3dcff" />
    <Box x={80} y={8} w={12} d={12} h={34} color="#e3dcff" />
  </g>
);

const Bank = (
  <g>
    <Box x={8} y={8} w={84} d={84} h={7} color="#ffe9dc" />
    <Box x={14} y={14} z={7} w={72} d={72} h={6} color="#fff6f0" />
    <Box x={24} y={24} z={13} w={52} d={52} h={52} color="#d98a6a" />
    {[22, 41, 60, 79].map((x) => (
      <Can key={x} x={x} y={80} z={13} r={5} h={52} color="#fff6f0" />
    ))}
    {[61, 42, 23].map((y) => (
      <Can key={y} x={80} y={y} z={13} r={5} h={52} color="#fff6f0" />
    ))}
    <Box x={12} y={12} z={65} w={76} d={76} h={9} color="#fff6f0" />
    <Box x={24} y={24} z={74} w={52} d={52} h={9} color="#ffd0ac" />
    <Box x={36} y={36} z={83} w={28} d={28} h={8} color="#fff6f0" />
  </g>
);

const spots: [number, number][] = [
  [14, 14],
  [54, 14],
  [14, 54],
  [54, 54],
];

/** The payment path as a small world: stations, roads, a log that grows, and the payment travelling between them. */
export function GuardWorld({ labels, focus, token, entries, tricked, frozen, door, muted }: Props) {
  const [fx, fy] = at(places[focus][0] + 50, places[focus][1] + 50, 40);
  const [tx, ty] = stop(focus);
  const vars = { "--fx": `${fx}px`, "--fy": `${fy}px`, "--px": `${tx}px`, "--py": `${ty}px` } as CSSProperties;
  const lit = (id: Station) => focus === id;
  return (
    <svg viewBox="-105 -142 730 585" preserveAspectRatio="xMidYMid meet" className="gw" style={vars} data-door={door} data-tricked={tricked} data-frozen={frozen} data-muted={muted} aria-hidden="true">
      <defs>
        <linearGradient id="gw-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a90ff" />
          <stop offset="1" stopColor="#143ea8" />
        </linearGradient>
      </defs>
      <g className="gw-camera">
        <Plot id="you" color="#ffb58a" label={labels.you} lit={lit("you")}>
          {You}
        </Plot>
        <Road from="you" to="guard" />
        <Plot id="agent" color="#e85d3f" label={labels.agent} lit={lit("agent")}>
          {Agent}
        </Plot>
        <Road from="agent" to="guard" />
        <Plot id="guard" color="#d23a68" label={labels.guard} lit={lit("guard")}>
          {Vault}
        </Plot>
        <Road from="guard" to="shop" />
        <Road from="guard" to="switch" />
        <Plot id="shop" color="#6f8cf5" label={labels.shop} lit={lit("shop")}>
          {Shop}
        </Plot>
        <Plot id="switch" color="#7a5be0" label={labels.switch} lit={lit("switch")}>
          {Points}
        </Plot>
        <line x1={at(300, 100, -24)[0]} y1={at(300, 100, -24)[1]} x2={at(400, 200, 0)[0]} y2={at(400, 200, 0)[1]} className="gw-road" />
        <Plot id="log" color="#a33a5e" label={labels.log}>
          {spots.map(([x, y], s) => (
            <g key={s}>
              {Array.from({ length: Math.ceil(Math.max(0, Math.min(entries, 16) - s) / 4) }, (_, i) => (
                <g key={i} className="gw-entry">
                  <Box x={x} y={y} z={i * 13} w={32} d={32} h={11} color={["#ffe9dc", "#ffd0ac", "#ffb58a", "#fff6f0"][(i + s) % 4]} />
                </g>
              ))}
            </g>
          ))}
        </Plot>
        <Road from="switch" to="bank" />
        <Plot id="bank" color="#f0a35e" label={labels.bank} lit={lit("bank")}>
          {Bank}
        </Plot>
        <g className="gw-token" data-token={token}>
          <g className="gw-token-in" key={token}>
            <ellipse cx="0" cy="26" rx="22" ry="7" fill="#1c0009" opacity="0.35" />
            <g transform="rotate(-9)">
              <rect x="-31" y="-19" width="62" height="39" rx="6" className="gw-card" />
              <rect x="-24" y="-11" width="12" height="9" rx="2" fill="#f3c469" />
              <rect x="-24" y="7" width="26" height="4" rx="2" fill="#fff" opacity="0.85" />
              <circle cx="15" cy="10" r="5.5" fill="#fff" />
              <circle cx="22" cy="10" r="5.5" fill="#9cc4ff" opacity="0.85" />
              <g className="gw-mark">
                <circle cx="25" cy="-15" r="13" />
                {token === "paid" ? <path d="M19 -15 24 -10 32 -20" /> : token === "refused" ? <path d="M20 -20 30 -10M30 -20 20 -10" /> : null}
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
