import type { ReactNode } from "react";
import { Box, Can, Face, Island, at } from "./iso";

const wire = (from: [number, number], to: [number, number]) => {
  const [x1, y1] = at(...from, 1);
  const [x2, y2] = at(...to, 1);
  return `M${x1} ${y1}L${x2} ${y2}`;
};

/** Transactions ride past a monitoring screen that draws them live. */
const Stream = (
  <Island color="#dc3f74">
    <Box x={12} y={20} w={76} d={6} h={62} color="#2b0a18" />
    <Face side="left" x={12} y={26} z={62}>
      <rect x="3" y="3" width="70" height="56" rx="3" fill="#45081d" />
      <clipPath id="mission-screen">
        <rect x="5" y="5" width="66" height="34" />
      </clipPath>
      <g clipPath="url(#mission-screen)">
        <path
          className="mission-wave"
          d="M0 28L8 24 14 29 22 12 28 26 36 20 44 30 52 9 60 24 66 28L74 24 80 29 88 12 94 26 102 20 110 30 118 9 126 24 132 28"
          fill="none"
          stroke="#ffb58a"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>
      {[9, 16, 6, 13, 10, 15, 8].map((h, i) => (
        <rect key={i} x={7 + i * 9.4} y={57 - h} width="6" height={h} rx="1" fill={i % 3 === 1 ? "#ffb58a" : "#dc3f74"} className="iso-led" style={{ animationDelay: `${i * 0.23}s` }} />
      ))}
    </Face>
    <Box x={2} y={52} w={96} d={30} h={9} color="#5a1530" />
    <Face side="top" x={2} y={52} z={9}>
      <rect x="2" y="3" width="92" height="24" rx="2" fill="#7d2447" />
    </Face>
    <g className="iso-belt">
      {[-24, 4, 32, 60].map((x) => (
        <g key={x} className="iso-offer">
          <Box x={x} y={57} z={10} w={22} d={19} h={3} color="#fff6f2" />
          <Face side="top" x={x} y={57} z={13}>
            <rect x="2.5" y="3" width="5" height="4" rx="1" fill="#f5b83d" />
            <rect x="2.5" y="13" width="14" height="2" rx="1" fill="#dc3f74" />
          </Face>
        </g>
      ))}
    </g>
  </Island>
);

/** The old block empties while nine services, the number migrated, settle on the new platform. */
const Migration = (
  <Island color="#5f74b8">
    <Box x={8} y={8} w={30} d={30} h={26} color="#8b7f86" />
    <Box x={8} y={8} z={27} w={30} d={30} h={26} color="#a1959b" />
    <Face side="left" x={8} y={38} z={53}>
      <text x="15" y="17" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#2b0a18">
        PL/SQL
      </text>
      <text x="15" y="45" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2b0a18">
        C
      </text>
    </Face>
    <Box x={42} y={42} w={54} d={54} h={5} color="#dfe6ff" />
    {[0, 1, 2, 3, 4]
      .flatMap((sum) => [0, 1, 2].map((i) => [i, sum - i]).filter(([, j]) => j >= 0 && j < 3))
      .map(([i, j], n) => (
        <g key={n} className="mission-drop" style={{ animationDelay: `${n * 0.16}s` }}>
          <Box x={45 + i * 17} y={45 + j * 17} z={5} w={13} d={13} h={14} color={["#ffb58a", "#9ec1ff", "#ff7fa6"][(i + j) % 3]} />
        </g>
      ))}
  </Island>
);

const consumers: [number, number][] = [
  [80, 18],
  [80, 80],
  [18, 80],
];
/** Every change in the database becomes an event for the systems that listen. */
const Events = (
  <Island color="#2c93dd">
    {consumers.map((to, i) => (
      <g key={i} fill="none" strokeLinecap="round">
        <path d={wire([36, 36], to)} stroke="#fff" strokeOpacity="0.5" strokeWidth="4" />
        <path d={wire([36, 36], to)} pathLength={100} className="mission-event" strokeWidth="6" style={{ animationDelay: `${i * -0.6}s` }} />
      </g>
    ))}
    {[0, 21, 42].map((z, i) => (
      <Can key={z} x={34} y={34} z={z} r={24} h={18} color={["#ffe9b5", "#fff1cf", "#fffaf0"][i]} />
    ))}
    {consumers.map(([x, y], i) => (
      <g key={i}>
        <Box x={x - 12} y={y - 12} w={24} d={24} h={20} color={["#ffb58a", "#ff7fa6", "#c9bcff"][i]} />
        <Face side="top" x={x - 12} y={y - 12} z={20}>
          <rect x="4" y="4" width="16" height="16" rx="3" fill="#fff" className="iso-led" style={{ animationDelay: `${i * 0.5}s` }} />
        </Face>
      </g>
    ))}
  </Island>
);

/** A fuel card is presented and the pump answers. */
const Fuel = (
  <Island color="#e8a92f">
    <Box x={12} y={14} w={40} d={26} h={74} color="#f3e9e4" />
    <Box x={9} y={11} z={74} w={46} d={32} h={8} color="#dc3f74" />
    <Face side="left" x={12} y={40} z={74}>
      <rect x="5" y="7" width="30" height="21" rx="2.5" fill="#2b0a18" />
      <path d="M13 18l5 5 9-10" fill="none" stroke="#ffb58a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" className="mission-ok" />
      <rect x="5" y="34" width="30" height="4" rx="1" fill="#dc3f74" />
      <rect x="5" y="42" width="20" height="3" rx="1" fill="#cdb9b4" />
    </Face>
    <path d="M44.5 0C66 -8 64 34 46 34S38 8 40 4" fill="none" stroke="#2b0a18" strokeWidth="3.6" strokeLinecap="round" />
    <Box x={54} y={58} w={30} d={34} h={13} color="#45326b" />
    <Face side="top" x={54} y={58} z={13}>
      <rect x="4" y="4" width="22" height="10" rx="2" fill="#c9bcff" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={4 + (i % 3) * 8} y={18 + Math.floor(i / 3) * 7} width="6" height="4.5" rx="1" fill="#fff" fillOpacity="0.75" />
      ))}
    </Face>
    <g className="mission-card">
      <Box x={18} y={64} z={8} w={34} d={22} h={2.5} color="#ffb58a" />
      <Face side="top" x={18} y={64} z={10.5}>
        <rect x="22" y="4" width="7" height="5.5" rx="1" fill="#fff1cf" />
        <rect x="4" y="15" width="18" height="2.4" rx="1" fill="#9e1642" />
      </Face>
    </g>
  </Island>
);

/** One illustration per mission, keyed by the client's first logo. */
export const missionArt: Record<string, ReactNode> = { hsbc: Stream, thales: Migration, erste: Events, fnb: Fuel };
