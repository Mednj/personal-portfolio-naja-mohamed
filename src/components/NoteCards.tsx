import { HandCoins, BookCheck, Bot, BrainCog, Container, DatabaseBackup, FileCheck2, FileWarning, FileSignature, Fingerprint, FlaskConical, History, MoonStar, type LucideIcon, Radar, RefreshCw, Rocket, Route, Send, Stethoscope, TriangleAlert, Undo2, Users, Workflow } from "lucide-react";
import { type CSSProperties, useState } from "react";

const icons = {
  guard: [BrainCog, FileSignature, MoonStar, Undo2, Route, HandCoins, BookCheck, FlaskConical],
  incident: [Workflow, FileCheck2, FileSignature, Fingerprint, FlaskConical, History, MoonStar, Container, Bot],
  deals: [Radar, Users, Bot, Send, Stethoscope, FileWarning, DatabaseBackup, Rocket, TriangleAlert],
} satisfies Record<string, LucideIcon[]>;

type Props = {
  title: string;
  set: keyof typeof icons;
  questions: string[];
  /** One answer per question. */
  answers: string[];
  labels: { hint: string; all: string; none: string };
};

/** Engineering notes as a set of cards: a question on the front, the answer on the back. */
export function NoteCards({ title, set, questions, answers, labels }: Props) {
  const [turned, setTurned] = useState<number[]>([]);
  const all = turned.length === questions.length;
  return (
    <div className="notes mt-10" data-set={set}>
      <header>
        <h4>{title}</h4>
        <p>{labels.hint}</p>
        <button type="button" onClick={() => setTurned(all ? [] : questions.map((_, i) => i))}>
          <RefreshCw size={16} aria-hidden="true" />
          {all ? labels.none : labels.all}
        </button>
      </header>
      <ul>
        {questions.map((question, i) => {
          const Icon = icons[set][i];
          const open = turned.includes(i);
          return (
            <li key={question} className="reveal" style={{ "--delay": `${(i % 4) * 70}ms`, "--n": i } as CSSProperties}>
              <button type="button" className="note" aria-expanded={open} onClick={() => setTurned(open ? turned.filter((n) => n !== i) : [...turned, i])}>
                <span className="note-in">
                  <span className="note-front">
                    <Icon className="note-ghost" strokeWidth={1.1} aria-hidden="true" />
                    <Icon size={30} strokeWidth={1.75} aria-hidden="true" />
                    <span>{question}</span>
                  </span>
                  <span className="note-back" aria-hidden={!open}>
                    <b aria-hidden="true">{question}</b>
                    <span>{answers[i]}</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
