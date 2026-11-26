import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let instance: Lenis | null = null;
let rafCb: ((time: number) => void) | null = null;

export function initLenis() {
  if (instance) return instance;

  instance = new Lenis();

  // Drive Lenis via GSAP ticker so timings stay consistent
  rafCb = (time: number) => {
    // GSAP ticker time is in seconds, Lenis expects milliseconds
    instance?.raf(time * 1000);
  };

  gsap.ticker.add(rafCb);

  // ensure ScrollTrigger updates when Lenis scrolls
  instance.on("scroll", () => ScrollTrigger.update());

  return instance;
}

export function destroyLenis() {
  if (!instance) return;
  if (rafCb) gsap.ticker.remove(rafCb);
  try {
    instance.destroy();
  } catch {}
  instance = null;
  rafCb = null;
}

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * Smooth scroll to a pixel position or to the element with the given id.
 * Every programmatic scroll must go through here: native smooth scrolling
 * competes with Lenis and ScrollTrigger and can be cancelled half way.
 */
export function scrollToTarget(target: number | string) {
  let top = 0;
  if (typeof target === "number") {
    top = target;
  } else {
    // offsetTop ignores CSS transforms (e.g. the entrance animation of a section)
    let node = document.getElementById(target);
    if (!node) return;
    while (node) {
      top += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }
  }

  const lenis = initLenis();
  lenis.start(); // the mobile menu stops Lenis while it is open

  const distance = Math.abs(top - window.scrollY);
  const duration = Math.min(1.4, Math.max(0.8, distance / 6000));
  lenis.scrollTo(top, { duration, easing: easeInOutCubic });
}
