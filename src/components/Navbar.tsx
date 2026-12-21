import { useEffect, useRef, useState } from "react";
import { type Language, navItems, portfolio } from "../data/portfolio";
import { Clock } from "./Clock";
import { ContactMenu } from "./ContactMenu";
import { Glide } from "./motion/Glide";
import { ThemeToggle } from "./motion/ThemeToggle";

const languages = ["fr", "en"] as const;

type NavbarProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
};

export function Navbar({ language, onLanguageChange }: NavbarProps) {
  const ui = portfolio[language].ui;
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("theme") !== "light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#1a1917" : "#f0eee9");
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function toggleMenu() {
    if (!open && menuButton.current && sheet.current) {
      const b = menuButton.current.getBoundingClientRect();
      const s = sheet.current.getBoundingClientRect();
      const x = b.left + b.width / 2 - s.left;
      const y = b.top + b.height / 2 - s.top;
      sheet.current.style.setProperty("--ox", `${x}px`);
      sheet.current.style.setProperty("--oy", `${y}px`);
      sheet.current.style.setProperty("--or", `${Math.hypot(Math.max(x, s.width - x), s.height - y)}px`);
    }
    setOpen(!open);
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        scrolled || open ? `border-b hairline ${open ? "bg-paper" : "bg-paper/85 backdrop-blur-md"}` : "border-b border-transparent"
      }`}
    >
      <nav className="shell flex h-16 items-center justify-between gap-6">
        <a href="#home" className="group flex items-center gap-3">
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-ink pb-0.5 font-serif text-xl italic leading-none text-paper transition-colors group-hover:bg-signal">
            n
          </span>
          <span className="text-sm font-medium tracking-tight max-sm:sr-only">Mohamed Naja</span>
        </a>

        <ol className="hidden items-center gap-7 lg:flex">
          {navItems[language].map((item, i) => (
            <li key={item.href}>
              {item.href === "#contact" ? (
                <ContactMenu language={language} index={i + 1} label={item.label} />
              ) : (
                <a href={item.href} className="flex items-baseline gap-1.5 text-sm">
                  <span className="font-mono text-[10px] text-muted">0{i + 1}</span>
                  <span className="link-underline">{item.label}</span>
                </a>
              )}
            </li>
          ))}
        </ol>

        <div className="flex items-center gap-4">
          <span className="label hidden xl:inline-flex xl:items-center xl:gap-2">
            {ui.localTime} <Clock />
          </span>
          <div className="relative flex items-center rounded-full border border-line/20 p-0.5 font-mono text-[11px] uppercase tracking-[0.1em]">
            <Glide active={languages.indexOf(language)} className="rounded-full bg-ink" />
            {languages.map((item) => (
              <button
                key={item}
                type="button"
                data-glide
                onClick={() => onLanguageChange(item)}
                className={`relative rounded-full px-2.5 py-1 leading-4 transition-colors duration-300 ${language === item ? "text-paper" : "text-muted hover:text-ink"}`}
                aria-pressed={language === item}
              >
                {item}
              </button>
            ))}
          </div>
          <ThemeToggle on={dark} onToggle={() => setDark((value) => !value)} label={ui.theme} />
          <button type="button" ref={menuButton} onClick={toggleMenu} className="label text-ink lg:hidden" aria-expanded={open}>
            {open ? ui.close : ui.menu}
          </button>
        </div>
      </nav>

      <div ref={sheet} className="origin-sheet absolute inset-x-0 top-full bg-paper lg:hidden" data-open={open}>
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
