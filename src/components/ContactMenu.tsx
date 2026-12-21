import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { email, github, type Language, linkedin, portfolio } from "../data/portfolio";
import { OriginMenu } from "./motion/OriginMenu";

type Props = { language: Language; index: number; label: string };

const row = "flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-ink/10 focus-visible:bg-ink/10";

export function ContactMenu({ language, index, label }: Props) {
  const { ui, contact } = portfolio[language];
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(id);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <OriginMenu
      label={
        <>
          <span className="font-mono text-[10px] text-muted">0{index}</span>
          <span className="link-underline">{label}</span>
        </>
      }
    >
      {(close) => (
        <ul>
          <li>
            <a href="#contact" onClick={close} className={row}>
              {ui.sendMessage} <Mail size={15} className="text-muted" />
            </a>
          </li>
          <li>
            <button type="button" onClick={copy} className={row}>
              <span aria-live="polite">{copied ? ui.copied : ui.copyEmail}</span>
              {copied ? <Check size={15} className="text-signal" /> : <Copy size={15} className="text-muted" />}
            </button>
          </li>
          {[
            [contact.labels.linkedin, linkedin],
            [contact.labels.github, github],
          ].map(([name, href]) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer" onClick={close} className={row}>
                {name} <ArrowUpRight size={15} className="text-muted" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </OriginMenu>
  );
}
