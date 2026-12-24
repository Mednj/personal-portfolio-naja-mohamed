import { ArrowUpRight } from "lucide-react";
import { type CSSProperties, useMemo, useState } from "react";
import { allPlaces, type Place, placesOf } from "../data/keyboard";
import { type Language, type portfolio, skills } from "../data/portfolio";
import { usePointerLight } from "../lib/pointerLight";
import { findUsage } from "../lib/techSearch";
import { SearchExpand } from "./motion/SearchExpand";

type Content = (typeof portfolio)[Language];
type Props = { content: Content; language: Language; onMission: (index: number) => void };

const groupOf = (skill: string) => skills.find((group) => group.items.includes(skill))!.group;

/** The toolkit as a keyboard: pressing a key shows on the screen where that technology was used. */
export function TechKeyboard({ content, language, onMission }: Props) {
  const { search, keyboard: t } = content.skillsIntro;
  const ref = usePointerLight<HTMLDivElement>();
  const [skill, setSkill] = useState("Kafka");
  const [place, setPlace] = useState<string>();
  const [query, setQuery] = useState("");

  const places = useMemo(() => new Map(skills.flatMap((group) => group.items).map((item) => [item, placesOf(item, content, language)])), [content, language]);
  const { isMatch, usage } = findUsage(query, content, language);
  const searching = query.trim() !== "";
  const isLit = (item: string) => (searching ? isMatch(item) : place ? places.get(item)!.some(({ id }) => id === place) : undefined);

  // While searching, the first key found takes the screen. A name without a key can still have been used somewhere.
  const found = searching ? [...places.keys()].find(isMatch) : undefined;
  const shown = searching ? found : skill;
  const list: Place[] = shown ? places.get(shown)! : usage.map((hit) => ({ ...hit, id: hit.label, text: "" }));

  function press(item: string) {
    setSkill(item);
    setQuery("");
    if (place && !places.get(item)!.some(({ id }) => id === place)) setPlace(undefined);
  }

  let n = 0;
  return (
    <div ref={ref} className="kb-stage field">
      <div className="kb" data-filter={searching || place !== undefined}>
        <div className="kb-screen" role="status" data-places={list.length} data-name={shown ?? query}>
          <p className="kb-group">{shown ? groupOf(shown) : search.label}</p>
          <p key={shown ?? "query"} className="kb-name">
            {shown ?? query}
          </p>
          {list.length > 0 ? (
            <ul key={`${shown}-places`} className="kb-places">
              {list.map(({ id, label, text, mission, href }, i) => {
                const body = (
                  <>
                    <b>
                      {label} <ArrowUpRight size={15} aria-hidden="true" />
                    </b>
                    {text && <span>{text}</span>}
                  </>
                );
                return (
                  <li key={id} style={{ "--i": i } as CSSProperties}>
                    {mission === undefined ? (
                      <a href={href}>{body}</a>
                    ) : (
                      <button type="button" onClick={() => onMission(mission)}>
                        {body}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="kb-none">{shown ? t.everyday : search.none}</p>
          )}
        </div>

        <div className="kb-foot">
          <SearchExpand label={search.label} placeholder={search.placeholder} clearLabel={search.clear} value={query} onChange={setQuery} />
          <div className="kb-filter" role="group" aria-label={t.light}>
            <span aria-hidden="true">{t.light}</span>
            <div>
            {allPlaces(content, language).map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={place === id && !searching}
                onClick={() => {
                  setQuery("");
                  if (place === id) return setPlace(undefined);
                  setPlace(id);
                  // Keep the screen on a technology that this place used.
                  if (!places.get(skill)!.some((p) => p.id === id)) setSkill([...places].find(([, at]) => at.some((p) => p.id === id))![0]);
                }}
              >
                {label}
              </button>
            ))}
            </div>
          </div>
        </div>

        <div className="kb-keys">
          {skills.map(({ group, items }, g) => (
            <div key={group} className="kb-row" data-group={g} role="group" aria-label={group}>
              <p aria-hidden="true">{group}</p>
              <div>
                {items.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="key"
                    aria-pressed={shown === item}
                    data-lit={isLit(item)}
                    style={{ "--n": n++, "--grow": Math.max(5, Math.min(11, item.length)) } as CSSProperties}
                    onClick={() => press(item)}
                  >
                    <span>{item}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
