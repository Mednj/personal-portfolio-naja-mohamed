import type { ReactNode } from "react";

// One small moving drawing per fact, in the order of `about.facts`.
const art: ReactNode[] = [
  // Services exchanging messages
  <>
    <path d="M36 82L70 32L116 62L164 26M36 82L116 62L170 88" />
    <path className="tile-flow" d="M36 82L70 32L116 62L170 88" pathLength={100} />
    {[[36, 82, 9], [70, 32, 9], [116, 62, 14], [164, 26, 9], [170, 88, 9]].map(([cx, cy, r]) => (
      <circle key={cx} cx={cx} cy={cy} r={r} className="tile-solid" />
    ))}
  </>,
  // A contactless payment
  <>
    <g className="tile-tap">
      <rect x="28" y="34" width="86" height="56" rx="8" fill="#2a62dc" stroke="#fff" strokeWidth="2" />
      <rect x="38" y="46" width="15" height="12" rx="3" fill="#f3c469" stroke="none" />
      <path d="M39 76H66" stroke="#fff" />
      <circle cx="91" cy="76" r="7" fill="#fff" stroke="none" />
      <circle cx="100" cy="76" r="7" fill="#9cc4ff" stroke="none" opacity="0.85" />
    </g>
    {[0, 1, 2].map((i) => (
      <path key={i} className="tile-wave" style={{ animationDelay: `${i * 0.18}s` }} d={`M${130 + i * 14} ${46 - i * 9}Q${142 + i * 17} 62 ${130 + i * 14} ${78 + i * 9}`} />
    ))}
  </>,
  // Three ways to say hello
  <>
    {[["Bonjour", 14, 12, 88], ["Hello", 116, 34, 66], ["مرحبا", 44, 68, 78]].map(([word, x, y, w], i) => (
      <g key={word} className="tile-word" style={{ animationDelay: `${i * 1.1}s` }}>
        <rect x={x} y={y} width={w} height="32" rx="12" className="tile-solid" />
        <text x={Number(x) + Number(w) / 2} y={Number(y) + 22}>
          {word}
        </text>
      </g>
    ))}
  </>,
  // Code written with an AI, then checked line by line
  <>
    <rect x="30" y="12" width="140" height="92" rx="12" className="tile-solid" />
    <path d="M30 32H170" className="tile-dark" opacity="0.3" />
    {[42, 52, 62].map((cx) => (
      <circle key={cx} cx={cx} cy="22" r="3.2" fill="var(--glow)" stroke="none" />
    ))}
    {[62, 44, 70].map((w, i) => (
      <g key={w} className="tile-line" style={{ animationDelay: `${i * 0.9}s` }}>
        <path d={`M44 ${48 + i * 19}h${w}`} stroke="var(--base)" strokeWidth="6" />
        <path className="tile-tick" d={`M142 ${48 + i * 19}l5 5 10 -11`} stroke="var(--glow)" strokeWidth="5" />
      </g>
    ))}
  </>,
];

/** The four facts of the profile, each with its own drawing. */
export function ProfileTiles({ facts }: { facts: string[][] }) {
  return (
    <dl className="tiles">
      {facts.map(([label, value], i) => (
        <div key={label} className="tile" data-tile={i}>
          <svg viewBox="0 0 200 112" aria-hidden="true">
            {art[i]}
          </svg>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
