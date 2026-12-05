import gsap from "gsap";

const IDLE_MS = 2200;

type Point = { x: number; y: number };

/**
 * Viewport pointer position. Once the pointer has been idle (touch screens,
 * first paint) `read` returns a slow orbit over `rect`, so pointer-driven
 * pieces stay alive without input.
 */
export function watchPointer() {
  const last = { x: 0, y: 0, at: -Infinity };
  const onMove = (event: PointerEvent) => {
    last.x = event.clientX;
    last.y = event.clientY;
    last.at = performance.now();
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onMove, { passive: true });

  const idle = (now: number) => now - last.at >= IDLE_MS;

  return {
    idle,
    read(now: number, rect: DOMRect): Point {
      if (!idle(now)) return last;
      const seconds = now / 1000;
      return {
        x: rect.left + rect.width * (0.5 + 0.44 * Math.sin(seconds * 0.55)),
        y: rect.top + rect.height * (0.5 + 0.32 * Math.sin(seconds * 0.83)),
      };
    },
    stop() {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
    },
  };
}

/**
 * Runs `frame` (with performance.now()) on the GSAP ticker — the one frame loop that
 * also drives Lenis and ScrollTrigger — only while `element` is on screen and the tab is visible.
 */
export function runWhileVisible(element: Element, frame: (now: number) => void) {
  let running = false;
  let onScreen = false;

  const loop = () => frame(performance.now());

  const sync = () => {
    const shouldRun = onScreen && !document.hidden;
    if (shouldRun && !running) gsap.ticker.add(loop);
    if (!shouldRun && running) gsap.ticker.remove(loop);
    running = shouldRun;
  };

  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  });

  observer.observe(element);
  document.addEventListener("visibilitychange", sync);

  return () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", sync);
    gsap.ticker.remove(loop);
  };
}

export const HOVER_QUERY = "(hover: hover) and (pointer: fine)";
