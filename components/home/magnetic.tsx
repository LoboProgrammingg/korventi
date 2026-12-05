"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { HOVER_QUERY } from "./frame";

/* Share of the pointer offset a [data-magnetic] element travels toward the pointer. */
const MAGNET_PULL = 0.32;

/** Pulls [data-magnetic] elements toward a fine pointer. The cursor itself stays native. */
export function Magnetic({ disabled }: { disabled: boolean }) {
  useEffect(() => {
    if (disabled || !window.matchMedia(HOVER_QUERY).matches) return;

    let magnet: HTMLElement | null = null;

    const release = () => {
      if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
      magnet = null;
    };

    const onMove = (event: PointerEvent) => {
      if (!magnet) return;
      const box = magnet.getBoundingClientRect();
      gsap.to(magnet, {
        x: (event.clientX - box.left - box.width / 2) * MAGNET_PULL,
        y: (event.clientY - box.top - box.height / 2) * MAGNET_PULL,
        duration: 0.4,
        ease: "power3",
        overwrite: "auto",
      });
    };

    const onOver = (event: PointerEvent) => {
      const nextMagnet = (event.target as HTMLElement).closest<HTMLElement>("[data-magnetic]");
      if (nextMagnet !== magnet) {
        release();
        magnet = nextMagnet;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      release();
    };
  }, [disabled]);

  return null;
}
