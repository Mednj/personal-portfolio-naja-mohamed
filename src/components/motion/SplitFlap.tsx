import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/motion";

const charset = " ABCDEFGHIJKLMNOPQRSTUVWXYZ+";
const halfFlipMs = 55;
const holdMs = 2300;

type Props = { words: string[]; nextLabel: string };

const at = (word: string, i: number) => word[i] ?? " ";

function paint(cell: Element, part: string, char: string) {
  cell.querySelector(`[data-part="${part}"]`)!.firstElementChild!.textContent = char;
}

/** One physical flip: the top leaf falls showing the old character, the bottom leaf lands with the new one. */
async function flip(cell: Element, from: string, to: string, signal: AbortSignal) {
  const upper = cell.querySelector<HTMLElement>('[data-part="leaf-top"]')!;
  const lower = cell.querySelector<HTMLElement>('[data-part="leaf-bottom"]')!;
  paint(cell, "leaf-top", from);
  paint(cell, "leaf-bottom", to);
  paint(cell, "top", to);
  const fall = async (leaf: HTMLElement, start: number, end: number, easing: string) => {
    leaf.style.visibility = "visible";
    const animation = leaf.animate([{ transform: `rotateX(${start}deg)` }, { transform: `rotateX(${end}deg)` }], {
      duration: halfFlipMs,
      easing,
    });
    // `finished` rejects when the element goes away; the caller checks the signal.
    await animation.finished.catch(() => undefined);
    leaf.style.visibility = "hidden";
  };
  await fall(upper, 0, -90, "ease-in");
  if (!signal.aborted) await fall(lower, 90, 0, "ease-out");
  paint(cell, "bottom", to);
}

/**
 * Split-flap board, like an airport departures sign. It runs through `words` once each time it
 * scrolls into view, then rests on the first one. Pressing it flips to the next word.
 */
export function SplitFlap({ words, nextLabel }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const advance = useRef<() => void>(() => undefined);
  const size = Math.max(...words.map((word) => word.length));
  const key = words.join("|");

  useEffect(() => {
    const board = ref.current;
    if (!board) return;
    const cells = Array.from(board.querySelectorAll(".flap-cell"));
    const controller = new AbortController();
    const { signal } = controller;
    let shown = words[0];
    let index = 0;
    let timer = 0;
    let busy = false;

    const showWord = async (next: number) => {
      busy = true;
      index = next;
      const word = words[next];
      const previous = shown;
      shown = word;
      await Promise.all(
        cells.map(async (cell, i) => {
          const target = at(word, i);
          let current = at(previous, i);
          if (current === target) return;
          const end = charset.indexOf(target);
          const steps = prefersReducedMotion() ? 0 : 3 + i;
          for (let k = steps - 1; k >= 0 && !signal.aborted; k--) {
            const char = charset[(end - k + charset.length) % charset.length];
            await flip(cell, current, char, signal);
            current = char;
          }
          for (const part of ["top", "bottom"]) paint(cell, part, target);
        }),
      );
      busy = false;
    };

    const play = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(async () => {
        const next = (index + 1) % words.length;
        await showWord(next);
        if (!signal.aborted && next !== 0) play();
      }, holdMs);
    };

    advance.current = () => {
      window.clearTimeout(timer);
      if (!busy) void showWord((index + 1) % words.length);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !prefersReducedMotion()) play();
      else window.clearTimeout(timer);
    });
    observer.observe(board);
    return () => {
      controller.abort();
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [key]);

  return (
    <button ref={ref} type="button" className="flap-board" onClick={() => advance.current()} aria-label={`${words.join(", ")}. ${nextLabel}`}>
      {Array.from({ length: size }, (_, i) => (
        <span key={`${key}-${i}`} className="flap-cell" aria-hidden="true">
          {(["top", "bottom", "leaf-top", "leaf-bottom"] as const).map((part) => (
            <span key={part} data-part={part}>
              <span>{at(words[0], i)}</span>
            </span>
          ))}
        </span>
      ))}
    </button>
  );
}
