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
      <rect x="28" y="34" width="86" height="56" rx="8" className="tile-solid" />
      <path d="M28 52H114" className="tile-dark" strokeWidth="9" />
      <path d="M40 76H66" className="tile-dark" />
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
  // From Casablanca to Lyon
  <>
    <path d="M42 86Q70 14 158 30" strokeDasharray="2 7" />
    <path className="tile-flow" d="M42 86Q70 14 158 30" pathLength={100} />
    <circle cx="42" cy="86" r="6" className="tile-solid" />
    <circle cx="158" cy="30" r="16" className="tile-ping" />
    <circle cx="158" cy="30" r="8" className="tile-solid" />
    <text x="54" y="98" className="tile-place">
      Casablanca
    </text>
    <text x="158" y="60" className="tile-place" textAnchor="middle">
      Lyon
    </text>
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
