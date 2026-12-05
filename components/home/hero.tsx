"use client";

import { motion } from "motion/react";
import { heroStats, WHATSAPP_URL } from "@/data/site";
import { CoreWordScene } from "./core-word-scene";
import { HeroWord } from "./hero-word";
import { Arrow } from "./poster-marks";

/* Motion owns only the arrow inside each CTA; GSAP (magnetic pull, scroll) owns the link itself. */
const nudge = { rest: { x: 0, y: 0 }, hover: { x: 3, y: -3 }, tap: { x: 6, y: -6 } };
const slide = { rest: { x: 0 }, hover: { x: 5 }, tap: { x: 9 } };
const spring = { type: "spring", stiffness: 420, damping: 26 } as const;

export function Hero({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="inicio" className="hero-stage" data-field="signal" aria-labelledby="hero-title">
      <div className="hero">
        <CoreWordScene reducedMotion={reducedMotion} />

        <div className="hero__top page-shell">
          <p>Cuiabá · MT · Brasil</p>
          <p>Software, Systems &amp; AI</p>
        </div>

        <div className="hero__wordwrap page-shell">
          <HeroWord />
        </div>

        <div className="hero__iris" aria-hidden="true" />

        <div className="hero__content page-shell">
          <h1 id="hero-title" className="hero__title">
            <span><span>Tecnologia construída</span></span>
            <span><span>a partir do núcleo</span></span>
            <span><span>do negócio.</span></span>
          </h1>

          <dl className="hero__stats">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="hero__side">
            <p>
              Desenvolvemos software, sistemas, inteligência artificial e
              automações sob medida para empresas que precisam evoluir.
            </p>
            <div className="hero__actions">
              <motion.a
                className="pill pill--white"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic
                initial="rest"
                whileHover="hover"
                whileTap="tap"
              >
                Iniciar um projeto
                <motion.span className="pill__icon" variants={nudge} transition={spring}>
                  <Arrow diagonal />
                </motion.span>
              </motion.a>
              <motion.a className="pill" href="#korventi" initial="rest" whileHover="hover" whileTap="tap">
                Conheça a Korventi
                <motion.span className="pill__icon" variants={slide} transition={spring}>
                  <Arrow />
                </motion.span>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
