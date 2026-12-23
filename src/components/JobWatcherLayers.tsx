import dashboard from "../assets/jobwatcher-dashboard.webp";
import dashboard1000 from "../assets/jobwatcher-dashboard-1000.webp";
import telegram from "../assets/jobwatcher-telegram.webp";
import { jobWatcher, type Language } from "../data/portfolio";
import { ExplodedView } from "./motion/ExplodedView";

function Rows({ head, rows }: { head: string; rows: string[] }) {
  return (
    <div className="face">
      <p className="face-head">{head}</p>
      <ul className="face-grid">
        {rows.map((row) => (
          <li key={row}>{row}</li>
        ))}
      </ul>
    </div>
  );
}

// Names on the plates come from the job-watcher and mcp-integration-for-job-application repositories.
const faces = [
  <img src={dashboard1000} srcSet={`${dashboard1000} 1000w, ${dashboard} 1800w`} sizes="(min-width: 1024px) 780px, 80vw" alt="" loading="lazy" />,
  <img src={telegram} alt="" loading="lazy" className="face-telegram" />,
  <Rows head="/mcp" rows={["search_jobs", "get_job", "list_applications", "job_stats", "list_searches", "app_health"]} />,
  <Rows head="FastAPI" rows={["scanner", "matching", "dedupe", "alert queue", "REST API", "health monitor"]} />,
  <Rows head="jobs.sqlite3" rows={["jobs", "searches", "users", "applications", "source_checks", "sessions"]} />,
  <Rows head="docker compose" rows={["watcher", "jobteaser-browser"]} />,
];

export function JobWatcherLayers({ language }: { language: Language }) {
  const { title, intro, outro, layers } = jobWatcher[language].exploded;
  return <ExplodedView title={title} intro={intro} outro={outro} layers={layers.map((layer, i) => ({ ...layer, face: faces[i] }))} />;
}
