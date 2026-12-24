import type { ReactNode } from "react";

/* Small isometric drawing kit. x runs down-right, y down-left, z up; one unit is one SVG pixel. */

const C = 0.866;
export const at = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) / 2 - z];
const points = (...corners: [number, number][]) => corners.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

const shade = (hex: string, k: number) =>
  `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k)).join(" ")})`;

type Solid = { x: number; y: number; z?: number; h: number; color: string };

export function Box({ x, y, z = 0, w, d, h, color }: Solid & { w: number; d: number }) {
  const t = z + h;
  return (
    <g>
      <polygon points={points(at(x, y + d, t), at(x + w, y + d, t), at(x + w, y + d, z), at(x, y + d, z))} fill={shade(color, 0.76)} />
      <polygon points={points(at(x + w, y + d, t), at(x + w, y, t), at(x + w, y, z), at(x + w, y + d, z))} fill={shade(color, 0.56)} />
      <polygon points={points(at(x, y, t), at(x + w, y, t), at(x + w, y + d, t), at(x, y + d, t))} fill={color} />
      <polyline points={points(at(x, y + d, t), at(x + w, y + d, t), at(x + w, y, t))} fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="0.7" />
    </g>
  );
}

/** Upright cylinder centred on x, y. */
export function Can({ x, y, z = 0, r, h, color }: Solid & { r: number }) {
  const [cx, cy] = at(x, y, z);
  const rx = r * 1.2247;
  const ry = r * 0.7071;
  return (
    <g>
      <path d={`M${cx - rx} ${cy - h}V${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${cy - h}Z`} fill={shade(color, 0.62)} />
      <path d={`M${cx - rx} ${cy - h}V${cy}A${rx} ${ry} 0 0 0 ${cx} ${cy + ry}V${cy - h}Z`} fill={shade(color, 0.78)} />
      <ellipse cx={cx} cy={cy - h} rx={rx} ry={ry} fill={color} stroke="#fff" strokeOpacity="0.45" strokeWidth="0.7" />
    </g>
  );
}

/** Draws flat content on an upright face: "left" faces down-left, "right" faces down-right, "top" lies flat. */
export function Face({ side, x, y, z = 0, children }: { side: "left" | "right" | "top"; x: number; y: number; z?: number; children: ReactNode }) {
  const [tx, ty] = at(x, y, z);
  const m = { left: `${C} 0.5 0 1`, right: `${C} -0.5 0 1`, top: `${C} 0.5 ${-C} 0.5` }[side];
  return <g transform={`matrix(${m} ${tx} ${ty})`}>{children}</g>;
}

/** The square base every illustration stands on. */
export function Island({ color, className = "", children }: { color: string; className?: string; children?: ReactNode }) {
  return (
    <svg viewBox="-104 -70 208 186" className={`iso-art ${className}`} aria-hidden="true">
      <ellipse cx="0" cy="68" rx="98" ry="44" fill="#1c0009" opacity="0.4" />
      <Box x={0} y={0} z={-12} w={100} d={100} h={12} color={color} />
      <Face side="top" x={0} y={0}>
        <rect x="6" y="6" width="88" height="88" rx="7" fill="#fff" fillOpacity="0.13" stroke="#fff" strokeOpacity="0.4" strokeWidth="0.8" />
      </Face>
      {children}
    </svg>
  );
}
