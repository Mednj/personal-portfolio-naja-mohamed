import { BellRing, Bot, CircleCheck } from "lucide-react";

const icons = { page: BellRing, claude: Bot, ok: CircleCheck };

type Message = { kind: string; time: string; title: string; text: string };

/** The notifications of one incident, as they arrive on the administrator's phone. */
export function OnCallPhone({ label, messages }: { label: string; messages: Message[] }) {
  return (
    <div className="oncall field">
      <ol className="oncall-phone" aria-label={label} lang="en">
        {messages.map((message, i) => {
          const Icon = icons[message.kind as keyof typeof icons];
          return (
            <li key={message.kind} className="oncall-message reveal" data-kind={message.kind} style={{ ["--delay" as string]: `${i * 260}ms` }}>
              <Icon size={20} aria-hidden="true" />
              <div>
                <p className="oncall-title">
                  {message.title} <time>{message.time}</time>
                </p>
                <p className="whitespace-pre-line">{message.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
