"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { capabilityCards } from "@/data/site";
import { HOVER_QUERY } from "./frame";
import { Arrow, SectionLabel } from "./poster-marks";

if (typeof window !== "undefined") gsap.registerPlugin(ScrambleTextPlugin);

/**
 * Index of what Korventi builds. The hovered row (or, on touch, the row crossing
 * mid-screen) lights up and its title re-types. Rows never change height.
 */
export function Capabilities({ reducedMotion }: { reducedMotion: boolean }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(-1);

  // Touch has no hover: the row crossing mid-screen lights up instead.
  useEffect(() => {
    const list = listRef.current;
    if (!list || window.matchMedia(HOVER_QUERY).matches) return;

    const rows = Array.from(list.children);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(rows.indexOf(entry.target));
        }
      },
      { rootMargin: "-46% 0px -46% 0px" },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || active < 0) return;
    const title = listRef.current?.children[active]?.querySelector<HTMLElement>(".caps__scramble");
    if (!title) return;
    const tween = gsap.to(title, {
      duration: 0.7,
      scrambleText: { text: capabilityCards[active].title, chars: "upperCase", speed: 0.5 },
    });
    return () => {
      tween.kill();
      title.textContent = capabilityCards[active].title;
    };
  }, [active, reducedMotion]);

  return (
    <section className="caps" data-field="bone" aria-labelledby="caps-title">
      <div className="caps__head page-shell">
        <SectionLabel index="02">O que construímos</SectionLabel>
        <h2 id="caps-title" className="display" data-split>
          Tecnologia com função. <em>Não decoração.</em>
        </h2>
        <p>
          Cada solução nasce de uma pergunta de negócio e ganha a forma
          técnica necessária para avançar.
        </p>
      </div>

      <ol ref={listRef} className="caps__list" onPointerLeave={() => setActive(-1)}>
        {capabilityCards.map((item, index) => (
          <li
            className={`caps__row${active === index ? " is-active" : ""}`}
            key={item.index}
            onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
          >
            <div className="caps__inner page-shell">
              <span className="caps__index">{item.index}</span>
              <h3 className="caps__title">
                <span className="sr-only">{item.title}</span>
                <span className="caps__scramble" aria-hidden="true">{item.title}</span>
              </h3>
              <p className="caps__text">{item.text}</p>
              <span className="caps__arrow"><Arrow diagonal /></span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
