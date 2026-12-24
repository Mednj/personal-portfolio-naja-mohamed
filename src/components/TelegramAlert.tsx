type Props = { first: string; source: string; title: string; details: string; context: string };

/** One alert, laid out like the bot's real messages (job-watcher: app/telegram.py). */
export function TelegramAlert({ first, source, title, details, context }: Props) {
  return (
    <div className="tg-alert">
      <p>
        <b>{first}</b> · {source}
      </p>
      <p>
        <b>{title}</b>
      </p>
      <p>{details}</p>
      <p>🔎 {context}</p>
      <p className="tg-link">View &amp; apply</p>
    </div>
  );
}
