export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Drives a progress bar until `task` settles. `measured` returns the real fraction when it is
 * known, or null, in which case the bar eases towards 90% and only completes with the task.
 * `minMs` keeps very fast tasks readable. Uses a timer, not rAF, so it also finishes in a background tab.
 */
export async function trackProgress<T>(
  task: Promise<T>,
  onProgress: (value: number) => void,
  { measured = () => null, minMs = 900 }: { measured?: () => number | null; minMs?: number } = {},
): Promise<T> {
  const start = performance.now();
  const id = window.setInterval(() => {
    const elapsed = performance.now() - start;
    const estimate = 0.9 * (1 - Math.exp(-elapsed / 900));
    onProgress(Math.min(measured() ?? estimate, elapsed / minMs));
  }, 40);
  try {
    const result = await task;
    const left = minMs - (performance.now() - start);
    if (left > 0) await new Promise((resolve) => window.setTimeout(resolve, left));
    onProgress(1);
    await new Promise((resolve) => window.setTimeout(resolve, 160));
    return result;
  } finally {
    window.clearInterval(id);
  }
}
