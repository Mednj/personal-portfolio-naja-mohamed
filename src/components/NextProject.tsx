import { nextProject } from "../data/guard";
import type { Language } from "../data/portfolio";
import { ArrowLink } from "./ArrowLink";
import { Box, Can, Island } from "./iso";

/** The project still being built, with its three layers of data: raw, clean, ready. */
export function NextProject({ language }: { language: Language }) {
  const t = nextProject[language];
  return (
    <article id="techpulse" className="next scroll-mt-20 mt-16 sm:mt-24">
      <div className="next-art">
        <Island color="#c8662f">
          <Can x={50} y={50} r={40} h={16} color="#c98a5b" />
          <g className="next-layer">
            <Can x={50} y={50} z={26} r={34} h={14} color="#e4dfe6" />
          </g>
          <g className="next-layer next-layer-2">
            <Can x={50} y={50} z={50} r={28} h={13} color="#ffcf6b" />
            {[0, 1, 2].map((i) => (
              <Box key={i} x={30 + i * 14} y={45} z={64} w={10} d={10} h={10 + i * 9} color="#fff6f0" />
            ))}
          </g>
        </Island>
      </div>
      <div className="next-copy">
        <p className="next-status">{t.status}</p>
        <h3>{t.name}</h3>
        <p>{t.text}</p>
        <p className="text-muted">{t.stack}</p>
        <div className="mt-5">
          <ArrowLink href={t.href} external>
            {t.code}
          </ArrowLink>
        </div>
      </div>
    </article>
  );
}
