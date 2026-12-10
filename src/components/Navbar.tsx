import { useEffect, useState } from "react";
import { type Language, navItems, portfolio } from "../data/portfolio";
import { Clock } from "./Clock";

type NavbarProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
};

export function Navbar({ language, onLanguageChange }: NavbarProps) {
  const ui = portfolio[language].ui;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("theme") !== "light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0c0c0b" : "#edebe5");
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        scrolled || open ? "border-b hairline bg-paper/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="shell flex h-16 items-center justify-between gap-6">
        <a href="#home" className="group flex items-center gap-3" aria-label="Mohamed NAJA, home">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-ink pb-0.5 font-serif text-xl italic leading-none text-paper transition-colors group-hover:bg-signal">
            n
          </span>
          <span className="hidden text-sm font-medium tracking-tight sm:inline">Mohamed Naja</span>
        </a>

        <ol className="hidden items-center gap-7 lg:flex">
          {navItems[language].map((item, i) => (
            <li key={item.href}>
              <a href={item.href} className="flex items-baseline gap-1.5 text-sm">
                <span className="font-mono text-[10px] text-muted">0{i + 1}</span>
                <span className="link-underline">{item.label}</span>
              </a>
            </li>
          ))}
        </ol>

        <div className="flex items-center gap-4">
          <span className="label hidden xl:inline-flex xl:items-center xl:gap-2">
            {ui.localTime} <Clock />
          </span>
          <div className="flex items-center font-mono text-[11px] uppercase tracking-[0.14em]">
            {(["fr", "en"] as const).map((item, i) => (
              <span key={item} className="flex items-center">
                {i > 0 ? <span className="px-1 text-muted">/</span> : null}
                <button
                  type="button"
                  onClick={() => onLanguageChange(item)}
                  className={`transition-colors ${language === item ? "text-ink" : "text-muted hover:text-ink"}`}
                  aria-pressed={language === item}
                >
                  {item}
                </button>
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setDark((value) => !value)}
            className="group relative h-5 w-9 rounded-full border border-line/30 transition-colors hover:border-signal"
            aria-label={ui.theme}
          >
            <span
              className={`absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-ink transition-all duration-500 group-hover:bg-signal ${
                dark ? "left-[1.15rem]" : "left-1"
              }`}
            />
          </button>
          <button type="button" onClick={() => setOpen((value) => !value)} className="label text-ink lg:hidden" aria-expanded={open}>
            {open ? ui.close : ui.menu}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden transition-[max-height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          open ? "max-h-[100svh]" : "max-h-0"
        }`}
      >
        <ol className="shell flex h-[calc(100svh-4rem)] flex-col justify-center gap-2 pb-16">
          {navItems[language].map((item, i) => (
            <li key={item.href} className="border-b hairline">
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-3 text-[clamp(2.2rem,10vw,4rem)] font-medium leading-none tracking-tightest"
              >
                {item.label}
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </header>
  );
}
