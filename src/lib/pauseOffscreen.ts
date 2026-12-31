import { useEffect } from "react";

const blocks = "main > section, main article, .demo, .badges, .tiles, .wall, .fan-block, .missions";

/**
 * Stops the looping animations of every block that is off screen, and marks it with `data-paused`.
 * Each animation is paused by itself: a CSS rule on the whole block would restyle hundreds of
 * elements in the middle of a scroll. Re-runs when `key` changes.
 */
export function usePauseOffscreen(key: unknown) {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !("getAnimations" in Element.prototype)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        target.toggleAttribute("data-paused", !isIntersecting);
        for (const animation of target.getAnimations({ subtree: true })) {
          const effect = animation.effect as KeyframeEffect | null;
          // A block inside this one looks after its own animations.
          if (effect?.getTiming().iterations !== Infinity || effect.target?.closest(blocks) !== target) continue;
          if (isIntersecting) animation.play();
          else animation.pause();
        }
      }
    });
    document.querySelectorAll(blocks).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);
}
