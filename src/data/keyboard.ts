import { cloudPractice, type Language, type portfolio } from "./portfolio";
import { showcase } from "./showcase";

type Content = (typeof portfolio)[Language];
type Project = "agent-pay-guard" | "jobwatcher" | "incident-platform" | "deals-watcher";

/** A mission or a project where a technology was used, with the line of the site that says so. */
export type Place = { id: string; label: string; text: string; mission?: number; href?: string };

/**
 * `missions`: [index of the mission, index of its bullet], or the index alone when no bullet names the
 * technology; the title of the mission is shown then. A technology without an entry shows no place.
 */
const evidence: Record<string, { missions?: (number | [number, number])[]; projects?: Project[]; delivery?: boolean }> = {
  "Java 17": { missions: [[1, 1], [3, 1]], projects: ["agent-pay-guard", "incident-platform"] },
  "Spring Boot": { missions: [[1, 1]], projects: ["incident-platform"] },
  "Spring Cloud Stream": { missions: [[0, 1]] },
  REST: { missions: [[1, 1]], projects: ["jobwatcher"] },
  gRPC: { missions: [[1, 1]] },
  Protobuf: { missions: [[1, 1]] },
  Kafka: { missions: [[0, 1], [1, 1], [2, 1]], projects: ["incident-platform"] },
  Avro: { missions: [[2, 1]], projects: ["incident-platform"] },
  PostgreSQL: { projects: ["incident-platform"] },
  Oracle: { missions: [[1, 0], [2, 0]] },
  SQL: { missions: [[1, 0]], projects: ["jobwatcher", "incident-platform", "deals-watcher"] },
  Angular: { projects: ["incident-platform"] },
  TypeScript: { projects: ["incident-platform"] },
  Docker: { projects: ["jobwatcher", "incident-platform", "deals-watcher"], delivery: true },
  Kubernetes: { missions: [[1, 1]], projects: ["incident-platform"] },
  Helm: { missions: [[1, 1]] },
  OpenShift: { missions: [1] },
  Jenkins: { missions: [0, 1, 2, 3] },
  Jira: { missions: [0, 1, 2, 3] },
  "CI/CD": { projects: ["agent-pay-guard", "deals-watcher", "jobwatcher"], delivery: true },
  Git: { projects: ["agent-pay-guard", "incident-platform", "deals-watcher", "jobwatcher"] },
  "Non-regression testing": { missions: [[1, 2], [2, 2]] },
  Observability: { projects: ["incident-platform"] },
  Python: { missions: [[0, 1]], projects: ["agent-pay-guard", "deals-watcher", "jobwatcher"] },
  FastAPI: { projects: ["jobwatcher", "deals-watcher"] },
  "Scheduled workers": { projects: ["jobwatcher", "deals-watcher"] },
  "REST integrations": { missions: [[1, 1]], projects: ["jobwatcher"] },
  "Health checks": { projects: ["jobwatcher", "deals-watcher"], delivery: true },
  "Telegram alerts": { projects: ["jobwatcher", "deals-watcher"] },
};

export const placesOf = (skill: string, content: Content, language: Language): Place[] => {
  const { missions = [], projects = [], delivery } = evidence[skill] ?? {};
  const { projects: all } = showcase[language];
  return [
    ...missions.map((entry) => {
      const [mission, bullet] = typeof entry === "number" ? [entry] : entry;
      const { client, title, bullets } = content.experience[mission];
      return { id: `m${mission}`, label: client, text: bullet === undefined ? `${title}.` : bullets[bullet], mission };
    }),
    ...projects.map((id) => {
      const { name, line } = all.find((project) => project.id === id)!;
      // The self-hosted runner only serves the two projects running at home.
      const text = delivery && (id === "jobwatcher" || id === "deals-watcher") ? cloudPractice[language][1].description : `${line}.`;
      return { id, label: name, text, href: `#${id}` };
    }),
  ];
};

/** Every mission and project, to light up the keys each one used. */
export const allPlaces = (content: Content, language: Language) => [
  ...content.experience.map(({ client }, mission) => ({ id: `m${mission}`, label: client })),
  ...showcase[language].projects.map(({ id, name }) => ({ id, label: name })),
];
