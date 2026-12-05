"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { MotionConfig } from "motion/react";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import { Capabilities } from "./capabilities";
import { Closing } from "./closing";
import { coreState } from "./core-word-scene";
import { Magnetic } from "./magnetic";
import { Hero } from "./hero";
import { Journal } from "./journal";
import { Manifest } from "./manifest";
import { Process } from "./process";
import { Work } from "./work";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, useGSAP);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

const DESKTOP_QUERY = "(min-width: 900px)";
/* Hero scrub progress at which the expanding core has reached the header. */
const CORE_REACHES_HEADER = 0.4;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function HomeExperience({ className = "" }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [motionActivated, setMotionActivated] = useState(false);
  const reducedMotion = useReducedMotion();

  // The header takes the colours of whichever field sits under it.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            root.dataset.header = (entry.target as HTMLElement).dataset.field ?? "ink";
          }
        }
      },
      { rootMargin: "-5% 0px -94% 0px" },
    );

    root.querySelectorAll("main > *, footer").forEach((field) => observer.observe(field));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || motionActivated) return;

    const activate = () => setMotionActivated(true);
    const passiveOnce: AddEventListenerOptions = { passive: true, once: true };
    const once: AddEventListenerOptions = { once: true };

    window.addEventListener("wheel", activate, passiveOnce);
    window.addEventListener("touchstart", activate, passiveOnce);
    window.addEventListener("pointerdown", activate, passiveOnce);
    window.addEventListener("keydown", activate, once);

    return () => {
      window.removeEventListener("wheel", activate);
      window.removeEventListener("touchstart", activate);
      window.removeEventListener("pointerdown", activate);
      window.removeEventListener("keydown", activate);
    };
  }, [reducedMotion, motionActivated]);

  useEffect(() => {
    if (reducedMotion || !motionActivated) return;

    const lenis = new Lenis({
      duration: 1.08,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1,
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reducedMotion, motionActivated]);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (reducedMotion || !motionActivated || !root) return;

      const select = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector);
      const viewportHeight = window.innerHeight;
      const startsBelow = (element: Element, line = 1) =>
        element.getBoundingClientRect().top > viewportHeight * line;

      /** Fade-and-rise for blocks still below the fold; anything already seen is left alone. */
      const reveal = (selector: string) => {
        const targets = gsap.utils.toArray<HTMLElement>(selector).filter((target) => startsBelow(target));
        if (!targets.length) return;
        gsap.set(targets, { autoAlpha: 0, y: 44 });
        ScrollTrigger.batch(targets, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.08, ease: "power3.out", overwrite: true }),
        });
      };

      // Hero — the word is gathered back into the core, then the core opens into the next field.
      // The scene reads coreState; the iris follows it.
      const stage = select(".hero-stage");
      const hero = select(".hero");

      // Short viewports unpin the hero in CSS; the scrub only makes sense while it is pinned.
      const heroPinned = hero ? getComputedStyle(hero).position === "sticky" : false;

      if (stage && hero && heroPinned) {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6,
              onUpdate: (self) => {
                root.dataset.header = self.progress > CORE_REACHES_HEADER ? "ink" : "signal";
              },
            },
          })
          .to(".hero__content", { autoAlpha: 0, y: -48, duration: 0.3 }, 0)
          .to(".hero__top", { autoAlpha: 0, duration: 0.3 }, 0)
          .to(coreState, { gather: 1, duration: 0.4 }, 0)
          .to(coreState, { progress: 1, duration: 0.75 }, 0.25)
          .to(hero, { "--iris": 1, duration: 0.8 }, 0.2);
      }

      // Manifest — the statement develops word by word.
      gsap.fromTo(
        ".manifest__word",
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.03,
          ease: "none",
          scrollTrigger: { trigger: ".manifest__text", start: "top 78%", end: "bottom 46%", scrub: 0.8 },
        },
      );

      gsap.fromTo(
        ".manifest__qword",
        { opacity: 0.12, yPercent: 40 },
        {
          opacity: 1,
          yPercent: 0,
          stagger: 0.035,
          ease: "none",
          scrollTrigger: { trigger: ".manifest__question", start: "top 82%", end: "bottom 50%", scrub: 0.8 },
        },
      );

      // Section headings rise line by line.
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((heading) => {
        if (!startsBelow(heading, 0.88)) return;
        SplitText.create(heading, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.lines, {
              yPercent: 105,
              duration: 0.95,
              stagger: 0.09,
              ease: "power4.out",
              scrollTrigger: { trigger: heading, start: "top 88%", once: true },
            }),
        });
      });

      reveal(".caps__row");

      // Process — each diagram draws itself as its card arrives: outlines first, then labels and emphasis.
      gsap.utils.toArray<HTMLElement>(".process__visual .dg").forEach((diagram) => {
        if (!startsBelow(diagram, 0.85)) return;
        const svg = Array.from(diagram.querySelectorAll("svg")).find((item) => getComputedStyle(item).display !== "none");
        if (!svg) return;
        const draw = gsap
          .timeline({ scrollTrigger: { trigger: diagram, start: "top 82%", once: true } })
          .from(svg.querySelectorAll(".dg-line"), { drawSVG: 0, duration: 0.9, stagger: 0.05, ease: "power2.inOut" });
        const fills = svg.querySelectorAll(".dg-box--accent .dg-line, .dg-node--accent .dg-line, .dg-core .dg-line");
        if (fills.length) draw.from(fills, { fillOpacity: 0, duration: 0.5 }, "-=0.4");
        draw.from(svg.querySelectorAll("text, .dg-head, .dg-marker"), { autoAlpha: 0, duration: 0.45, stagger: 0.025 }, "-=0.5");
      });

      const match = gsap.matchMedia();

      // Process — on desktop each card settles back as the next one lands on it (mobile cards are not sticky).
      match.add(DESKTOP_QUERY, () => {
        const cards = gsap.utils.toArray<HTMLElement>(".process__card");
        cards.slice(0, -1).forEach((card, index) => {
          gsap.to(card, {
            scale: 0.93,
            ease: "none",
            scrollTrigger: { trigger: cards[index + 1], start: "top bottom", end: "top 22%", scrub: true },
          });
        });
      });

      // Work — the track travels sideways while the section holds (desktop only; touch scrolls natively).
      match.add(DESKTOP_QUERY, () => {
        const section = select(".work");
        const track = select(".work__track");
        if (!section || !track) return;

        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      reveal(".journal__card");

      // Closing — the portrait opens, the title lands.
      gsap.fromTo(
        ".closing__photo",
        { clipPath: "inset(16% 12% 16% 12% round 1.6rem)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 1.6rem)",
          ease: "none",
          scrollTrigger: { trigger: ".closing", start: "top 85%", end: "top 20%", scrub: 1 },
        },
      );

      const closingTitle = select(".closing__title");
      if (closingTitle && startsBelow(closingTitle, 0.85)) {
        gsap.from(".closing__title > span > span", {
          yPercent: 110,
          duration: 0.95,
          stagger: 0.09,
          ease: "power4.out",
          scrollTrigger: { trigger: closingTitle, start: "top 85%", once: true },
        });
      }

      // Fonts and images settle after first paint; measure again once they have.
      const refresh = () => ScrollTrigger.refresh();
      const refreshTimer = window.setTimeout(refresh, 500);
      document.fonts.ready.then(refresh);

      return () => {
        window.clearTimeout(refreshTimer);
        match.revert();
      };
    },
    {
      scope: rootRef,
      dependencies: [reducedMotion, motionActivated],
      revertOnUpdate: true,
    },
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={rootRef} className={`home ${className}`} data-header="signal">
        <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
        <div className="loader" aria-hidden="true">
          <span>Korventi Technologies</span>
          <span className="loader__count" />
          <span className="loader__bar" />
        </div>
        <div className="progress" aria-hidden="true" />
        <SiteHeader />
        <Magnetic disabled={reducedMotion} />

        <main id="conteudo">
          <Hero reducedMotion={reducedMotion} />
          <Manifest />
          <Capabilities reducedMotion={reducedMotion} />
          <Process />
          <Work />
          <Journal />
          <Closing />
        </main>

        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
