import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { coarsePointer, reducedMotion } from "@/lib/device";

// One Lenis instance for the whole site (the "Lenis smooth scroll" DESIGN.md
// names). Mouse and trackpad only: touch keeps the platform's own momentum,
// and reduced-motion users keep native scrolling.
let lenis = null;

// Scroll jumps go through Lenis while it runs, otherwise its internal target
// fights the native position on the next wheel tick.
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

// Lenis honours the target's scroll-margin-top, same as scrollIntoView.
export function scrollToEl(el) {
  if (lenis) lenis.scrollTo(el, { immediate: true, force: true });
  else el.scrollIntoView();
}

export function useSmoothScroll() {
  useEffect(() => {
    if (reducedMotion() || coarsePointer()) return;
    lenis = new Lenis({ autoRaf: true });
    return () => {
      lenis.destroy();
      lenis = null;
    };
  }, []);
}
