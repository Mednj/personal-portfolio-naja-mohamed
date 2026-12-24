import bank from "../data/jobwatcher-synonyms.json";

/*
 * Browser port of JobWatcher's title matching (job-watcher: app/matching.py, app/models.py
 * and app/synonyms.json), so the demo judges offers by the same rules as the app.
 */

export type Tier = "strong" | "possible" | "near" | null;
export type TermHit = { term: string; via: string | null; equivalent: boolean };
export type Match = { tier: Tier; terms: TermHit[]; marked: Set<number>; words: Word[] };
type Word = { raw: string; start: number; token: string };

const stopwords = new Set(
  "a and au aux d de des du en et for in l la le les of on or ou pour the to un une with h f m x hf fh".split(" "),
);
// No lookbehind here: Safari before 16.4 cannot parse it.
const genderMarker = /(^|[^\p{L}\p{N}_])([hfmx](?:\s*\/\s*[hfmx]){1,2})(?![\p{L}\p{N}_])/giu;
const feminine = [
  ["trice", "teur"],
  ["euse", "eur"],
  ["ienne", "ien"],
  ["enne", "en"],
  ["iere", "ier"],
  ["eure", "eur"],
  ["ante", "ant"],
  ["ente", "ent"],
];
const pluralSafe = new Set(["devops", "aws", "ops", "secops", "k8s", "ios", "sas", "saas", "paas", "iaas"]);
// A search for just "it" stands for the whole field.
const itTerms = [
  "informatique", "it", "cloud", "devops", "dev ops", "data", "developpeur", "developpement informatique",
  "developpement logiciel", "developpement web", "developer", "software", "logiciel", "systeme", "systemes",
  "reseau", "reseaux", "network", "cybersecurite", "cybersecurity", "sre", "support technique",
  "technicien support", "qa", "testeur", "web", "full stack", "fullstack", "backend", "frontend", "database",
  "business intelligence",
];

const fold = (text: string) => text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();

function canon(token: string) {
  if (pluralSafe.has(token) || token.length <= 3) return token;
  if (/[sx]$/.test(token) && !/(ss|us|is)$/.test(token)) token = token.slice(0, -1);
  for (const [ending, replacement] of feminine) {
    if (token.endsWith(ending) && token.length > ending.length + 2) return token.slice(0, -ending.length) + replacement;
  }
  return token;
}

const tokens = (text: string) =>
  (fold(text).replace(genderMarker, "$1 ").match(/[a-z0-9+#]+/g) ?? []).filter((t) => !stopwords.has(t)).map(canon);

/** Same tokens as `tokens`, but each one remembers where it sits in the original title. */
function locate(title: string): Word[] {
  // Blank out gender markers without moving anything else.
  const text = title.replace(genderMarker, (_, before: string, marker: string) => before + " ".repeat(marker.length));
  return [...text.matchAll(/[\p{L}\p{M}\p{N}+#]+/gu)].flatMap((m) =>
    tokens(m[0]).map((token) => ({ raw: m[0], start: m.index, token })),
  );
}

const groups = new Map<string, Set<string>>();
const roles = new Set<string>();
for (const kind of ["roles", "terms"] as const) {
  for (const group of bank[kind]) {
    const members = new Set(group.map((item) => tokens(item).join(" ")).filter(Boolean));
    for (const member of members) {
      const known = groups.get(member) ?? new Set<string>();
      members.forEach((m) => known.add(m));
      groups.set(member, known);
      if (kind === "roles" && !member.includes(" ")) roles.add(member);
    }
  }
}

function queryTerms(words: string[]) {
  const terms: { key: string; from: number; size: number }[] = [];
  for (let i = 0; i < words.length; ) {
    const size = [3, 2].find((n) => i + n <= words.length && groups.has(words.slice(i, i + n).join(" "))) ?? 1;
    terms.push({ key: words.slice(i, i + size).join(" "), from: i, size });
    i += size;
  }
  return terms;
}

function find(title: string[], phrase: string) {
  const words = phrase.split(" ");
  for (let i = 0; i + words.length <= title.length; i++) {
    if (words.every((w, j) => title[i + j] === w)) return { from: i, size: words.length };
  }
  return null;
}

export function matchTitle(title: string, keywords: string): Match {
  const words = locate(title);
  const titleTokens = words.map((w) => w.token);
  const query = locate(keywords);
  const terms = queryTerms(query.map((w) => w.token));
  const marked = new Set<number>();

  const hits = terms.map(({ key, from, size }) => {
    const term = query.slice(from, from + size).map((w) => w.raw).join(" ");
    const forms = [key, ...[...(groups.get(key) ?? [])].filter((form) => form !== key)];
    for (const form of forms) {
      const at = find(titleTokens, form);
      if (!at) continue;
      for (let i = at.from; i < at.from + at.size; i++) marked.add(i);
      const via = words.slice(at.from, at.from + at.size).map((w) => w.raw).join(" ");
      return { term, via, equivalent: form !== key };
    }
    return { term, via: null, equivalent: false };
  });

  const result = (tier: Tier): Match => ({ tier, terms: hits, marked, words });

  if (fold(keywords).split(/\s+/).filter(Boolean).join(" ") === "it") {
    const text = fold(title).split(/\s+/).filter(Boolean).join(" ");
    const via = itTerms.find((term) => new RegExp(`(^|[^\\p{L}\\p{N}_])${term}(?![\\p{L}\\p{N}_])`, "u").test(text));
    return { ...result(via ? "strong" : null), terms: [{ term: keywords.trim(), via: via ?? null, equivalent: via !== "it" }] };
  }
  if (!terms.length || !words.length) return result(null);
  if (hits.every((h) => h.via)) return result("strong");
  const subject = hits.filter((_, i) => !roles.has(terms[i].key));
  const found = subject.filter((h) => h.via).length;
  if (subject.length && found === subject.length) return result("possible");
  if (subject.length >= 3 && found / subject.length >= 2 / 3) return result("possible");
  if (found) return result("near");
  const stems = terms.filter((t) => t.size === 1 && t.key.length >= 4).map((t) => t.key);
  if (stems.some((stem) => titleTokens.some((w) => w.includes(stem) && w !== stem))) return result("near");
  return result(null);
}

/** True when a word of the search appears in `text`; used to explain that the location never counts. */
export const mentions = (text: string, keywords: string) => tokens(keywords).some((t) => tokens(text).includes(t));
