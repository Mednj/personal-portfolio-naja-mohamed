import { guard, guardStack } from "../data/guard";
import { dealWatcher, dealWatcherStack, jobWatcherStack, type Language, type portfolio } from "../data/portfolio";

type Content = (typeof portfolio)[Language];
type Hit = { label: string; mission?: number; href?: string };

const normalize = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Finds which skills match a query, and which missions and projects used them. */
export function findUsage(query: string, content: Content, language: Language) {
  const q = escape(normalize(query.trim()));
  if (!q) return { isMatch: () => false, usage: [] as Hit[] };

  // Names match from the start of any word ("sp" finds Spring); prose only on whole words.
  const name = new RegExp(`(^|[^\\p{L}\\p{N}])${q}`, "u");
  const word = new RegExp(`(^|[^\\p{L}\\p{N}])${q}(?![\\p{L}\\p{N}])`, "u");
  const isMatch = (item: string) => name.test(normalize(item));
  const inProse = (text: string) => q.length > 1 && word.test(normalize(text));

  const usage: Hit[] = [];
  content.experience.forEach((item, mission) => {
    if (item.tags.some(isMatch) || [item.title, ...item.bullets].some(inProse)) usage.push({ label: item.client, mission });
  });
  const projects = [
    { label: guard[language].name, href: "#agent-pay-guard", stack: guardStack },
    { label: content.projects.projectTitle, href: "#incident-platform", stack: content.projects.stack },
    { label: dealWatcher[language].title, href: "#deals-watcher", stack: dealWatcherStack },
    { label: "JobWatcher", href: "#jobwatcher", stack: jobWatcherStack },
  ];
  for (const { label, href, stack } of projects) if (stack.some(isMatch)) usage.push({ label, href });

  return { isMatch, usage };
}
