import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Magnetic } from "./motion/Magnetic";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost" | "sun";
  download?: boolean;
  external?: boolean;
};

export function ArrowLink({ href, children, variant = "ghost", download, external }: Props) {
  const base =
    "group inline-flex items-center rounded-full px-5 py-3 text-base font-semibold leading-5 max-sm:px-4 max-sm:text-[0.9375rem] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";
  const styles = {
    solid: "bg-ink text-paper hover:bg-signal",
    ghost: "border border-line/25 text-ink hover:border-signal hover:bg-signal hover:text-paper",
    sun: "bg-[rgb(var(--accent))] text-[rgb(var(--on-accent))] hover:bg-white",
  }[variant];
  const link = (
    <a
      href={href}
      className={`${base} ${styles}`}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      <span className="magnetic-label inline-flex items-center gap-2 sm:gap-3">
        {children}
        <span className="relative inline-flex h-4 w-4 overflow-hidden">
          <ArrowUpRight size={16} className="absolute transition-transform duration-500 group-hover:-translate-y-4 group-hover:translate-x-4" />
          <ArrowUpRight size={16} className="absolute -translate-x-4 translate-y-4 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      </span>
    </a>
  );
  return variant === "ghost" ? link : <Magnetic>{link}</Magnetic>;
}
