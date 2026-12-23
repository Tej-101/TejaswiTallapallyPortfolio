import Lenis from "lenis";

/* One smooth-scroll engine for the whole page (Lenis). Framer's useScroll reads the
   native scroll position, which Lenis drives, so the two never compete.
   Panels with their own scroll area carry data-lenis-prevent, and the page scroll
   pauses while a panel or the welcome card is open. */

let lenis: Lenis | null = null;
let raf = 0;
let holds = 0;

export function startSmoothScroll() {
  if (lenis || typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  lenis = new Lenis({
    lerp: 0.11,
    anchors: { offset: 0 },
    allowNestedScroll: true,
    prevent: (node) => !!(node as HTMLElement).closest?.("[data-lenis-prevent]"),
  });
  const loop = (t: number) => {
    lenis?.raf(t);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  if (holds > 0) lenis.stop();
}

export function stopSmoothScroll() {
  cancelAnimationFrame(raf);
  lenis?.destroy();
  lenis = null;
}

/** Pause page scrolling (e.g. while an overlay is open). Calls must be paired with release. */
export function holdScroll() {
  holds += 1;
  lenis?.stop();
}
export function releaseScroll() {
  holds = Math.max(0, holds - 1);
  if (holds === 0) lenis?.start();
}

/** Smoothly scroll to a y position or element, falling back to native scrolling. */
export function scrollToTarget(target: number | HTMLElement, opts: { immediate?: boolean } = {}) {
  if (lenis) lenis.scrollTo(target, { immediate: opts.immediate, duration: 1.2 });
  else if (typeof target === "number") window.scrollTo({ top: target, behavior: opts.immediate ? "auto" : "smooth" });
  else target.scrollIntoView({ behavior: opts.immediate ? "auto" : "smooth" });
}

/** Live scroll velocity (px per frame, signed); 0 without Lenis. */
export function scrollVelocity() {
  return lenis?.velocity ?? 0;
}
