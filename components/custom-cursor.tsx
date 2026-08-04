"use client";

import { useEffect, useRef } from "react";

type CustomCursorProps = { disabled: boolean };

export function CustomCursor({ disabled }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (disabled || !window.matchMedia("(pointer: fine)").matches) return;

    const dot = dotRef.current;
    const label = labelRef.current;
    if (!dot || !label) return;

    let frame = 0;
    let x = -100;
    let y = -100;

    const render = () => {
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      label.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = 0;
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      const interactive = target.closest("a, button, [data-cursor]");
      document.documentElement.classList.toggle("cursor-active", Boolean(interactive));
      const cursorText = interactive?.getAttribute("data-cursor");
      label.textContent = cursorText ?? "";
      label.classList.toggle("is-visible", Boolean(cursorText));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      if (frame) window.cancelAnimationFrame(frame);
      document.documentElement.classList.remove("cursor-active");
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={labelRef} className="cursor-label" aria-hidden="true" />
    </>
  );
}
