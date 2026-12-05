"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { featuredBlogPosts } from "@/data/blog";
import { authorProfile } from "@/data/author";
import {
  capabilities,
  pillars,
  projects,
  type Project,
  WHATSAPP_URL,
} from "@/data/site";
import { BrandLogo } from "./brand-logo";
import { CustomCursor } from "./custom-cursor";
import { LoadingScreen } from "./loading-screen";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const question =
  "Nosso trabalho não começa pelo código. Começa pelas perguntas certas.";

const capabilityCards = [
  { index: "01", title: "Software sob medida", image: "/visuals/v2/product-layers.webp" },
  { index: "02", title: "Sistemas escaláveis", image: "/visuals/v2/system-core.webp" },
  { index: "03", title: "Inteligência artificial", image: "/visuals/v2/intelligence-filaments.webp" },
  { index: "04", title: "Automação", image: "/visuals/v2/government-data.webp" },
  { index: "05", title: "Produtos digitais", image: "/visuals/v2/logistics-network.webp" },
  { index: "06", title: "Tecnologia aplicada", image: "/visuals/v2/industrial-parts.webp" },
] as const;

const storyImages = [
  "/visuals/v2/system-core.webp",
  "/visuals/v2/product-layers.webp",
  "/visuals/v2/intelligence-filaments.webp",
  "/visuals/v2/government-data.webp",
  "/visuals/v2/logistics-network.webp",
] as const;

const visualSources: Record<Project["visual"], string> = {
  logistics: "/visuals/v2/logistics-network.webp",
  industrial: "/visuals/v2/industrial-parts.webp",
  government: "/visuals/v2/government-data.webp",
  product: "/visuals/v2/product-layers.webp",
  intelligence: "/visuals/v2/intelligence-filaments.webp",
  core: "/visuals/v2/system-core.webp",
};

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

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {diagonal ? <path d="M5 19 19 5M8 5h11v11" /> : <path d="M4 12h16M14 6l6 6-6 6" />}
    </svg>
  );
}

function SectionLabel({
  index,
  children,
  light = false,
}: {
  index: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className={`section-label${light ? " section-label--light" : ""}`}>
      <span>{index}</span>
      <span>{children}</span>
      <i aria-hidden="true" />
    </div>
  );
}

export function SiteExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [motionActivated, setMotionActivated] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? "reduced" : "full";
    return () => {
      delete document.documentElement.dataset.motion;
    };
  }, [reducedMotion]);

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
      if (reducedMotion || !motionActivated) return;

      const heroExit = gsap.timeline({
        scrollTrigger: {
          trigger: ".kinetic-hero",
          start: "top top",
          end: "+=125%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      heroExit
        .to(".kinetic-slice--top", { xPercent: -46, ease: "none" }, 0)
        .to(".kinetic-slice--mid", { xPercent: 42, ease: "none" }, 0)
        .to(".kinetic-slice--bottom", { xPercent: -32, ease: "none" }, 0)
        .to(".hero-core__rings", { scale: 7.5, rotate: 160, opacity: 0.55, ease: "none" }, 0)
        .to(".hero-core__mark", { scale: 0.72, rotate: -34, ease: "none" }, 0)
        .to(".hero-copy-grid", { yPercent: -42, opacity: 0, ease: "none" }, 0)
        .to(".hero-surface", { backgroundColor: "#ff5a24", ease: "none" }, 0.58)
        .to(".kinetic-word", { color: "#050505", ease: "none" }, 0.58);

      gsap.fromTo(
        ".manifest-token",
        { color: "#6f6d69" },
        {
          color: (index) =>
            [1, 4, 8, 12, 17].includes(index) ? "#ff5a24" : "#f1eee8",
          stagger: 0.025,
          ease: "none",
          scrollTrigger: {
            trigger: ".manifest-copy",
            start: "top 76%",
            end: "bottom 44%",
            scrub: 0.9,
          },
        },
      );

      gsap.fromTo(
        ".question-token",
        { opacity: 0.12, yPercent: 42 },
        {
          opacity: 1,
          yPercent: 0,
          stagger: 0.035,
          ease: "none",
          scrollTrigger: {
            trigger: ".manifest-question",
            start: "top 78%",
            end: "bottom 44%",
            scrub: 0.8,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".capability-card").forEach((card, index) => {
        gsap.fromTo(
          card,
          { clipPath: index % 2 ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 90%", once: true },
          },
        );
      });

      gsap.fromTo(
        ".story-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".story-list",
            start: "top 58%",
            end: "bottom 52%",
            scrub: 0.6,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".story-item").forEach((item) => {
        const visual = item.querySelector<HTMLElement>(".story-visual");
        const copy = item.querySelector<HTMLElement>(".story-copy");

        gsap.fromTo(
          copy,
          { y: 58 },
          {
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 76%",
              end: "center 56%",
              scrub: 0.8,
            },
          },
        );

        if (visual) {
          gsap.fromTo(
            visual,
            { filter: "grayscale(1) blur(7px)", opacity: 0.22, scale: 0.94 },
            {
              filter: "grayscale(0.72) blur(0px)",
              opacity: 0.9,
              scale: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: item,
                start: "top 82%",
                end: "center 50%",
                scrub: 0.9,
              },
            },
          );
        }
      });

      const match = gsap.matchMedia();
      match.add("(min-width: 900px)", () => {
        const shell = document.querySelector<HTMLElement>(".work-shell");
        const track = document.querySelector<HTMLElement>(".work-track");
        if (!shell || !track) return;

        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 72);
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: shell,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        return () => tween.kill();
      });

      gsap.utils.toArray<HTMLElement>(".journal-card").forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 46, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            delay: index * 0.06,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 88%", once: true },
          },
        );
      });

      gsap.fromTo(
        ".closing-media",
        { clipPath: "inset(12% 8% 12% 8%)", scale: 0.96 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".closing",
            start: "top 82%",
            end: "center 45%",
            scrub: 1,
          },
        },
      );

      gsap.fromTo(
        ".closing-line > span",
        { yPercent: 118 },
        {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power4.out",
          scrollTrigger: { trigger: ".closing", start: "top 62%", once: true },
        },
      );

      const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 500);
      return () => {
        window.clearTimeout(refresh);
        match.revert();
      };
    },
    {
      scope: rootRef,
      dependencies: [reducedMotion, motionActivated],
      revertOnUpdate: true,
    },
  );

  const manifestText =
    "A Korventi parte do núcleo do negócio para construir software, sistemas, inteligência artificial e automações que resolvem problemas reais e continuam evoluindo.";

  return (
    <div ref={rootRef} className="site-root">
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <LoadingScreen />
      <SiteHeader />
      <CustomCursor disabled={reducedMotion} />

      <main id="conteudo">
        <section id="inicio" className="kinetic-hero" aria-labelledby="hero-title">
          <h1 id="hero-title" className="sr-only">
            Tecnologia construída a partir do núcleo do negócio.
          </h1>
          <div className="hero-surface" aria-hidden="true" />
          <div className="hero-coordinate hero-coordinate--left" aria-hidden="true">KOR / CORE</div>
          <div className="hero-coordinate hero-coordinate--right" aria-hidden="true">VENTI / MOTION</div>

          <div className="kinetic-word" aria-hidden="true">
            <span className="kinetic-slice kinetic-slice--top">Korventi</span>
            <span className="kinetic-slice kinetic-slice--mid">Korventi</span>
            <span className="kinetic-slice kinetic-slice--bottom">Korventi</span>
          </div>

          <div className="hero-core" data-cursor="CORE" aria-hidden="true">
            <div className="hero-core__rings"><i /><i /><i /></div>
            <Image
              className="hero-core__mark"
              src="/brand/korventi-monogram-copper.webp"
              alt=""
              width={138}
              height={138}
              priority
            />
            <span>Core / 01</span>
          </div>

          <div className="hero-copy-grid page-shell">
            <p className="hero-phrase">
              <span className="hero-phrase__line"><span>Tecnologia construída</span></span>
              <span className="hero-phrase__line"><span>a partir do núcleo</span></span>
              <span className="hero-phrase__line hero-phrase__line--signal"><span>do negócio.</span></span>
            </p>

            <div className="hero-meta">
              <span>Software, Systems & AI</span>
              <p>
                Desenvolvemos software, sistemas, inteligência artificial e
                automações sob medida para empresas que precisam evoluir.
              </p>
            </div>

            <div className="hero-actions">
              <a className="signal-button" href="#korventi">Conheça a Korventi <Arrow /></a>
              <a
                className="signal-button signal-button--filled"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Iniciar um projeto <Arrow diagonal />
              </a>
            </div>
          </div>

          <a className="hero-scroll" href="#korventi" aria-label="Explorar o site">
            <span>Scroll</span><i />
          </a>
        </section>

        <section id="korventi" className="manifest">
          <div className="signal-tape" aria-label="Áreas de atuação">
            <div>
              {[...capabilities, ...capabilities, ...capabilities].map((capability, index) => (
                <span key={capability + index}>{capability}<i aria-hidden="true" /></span>
              ))}
            </div>
          </div>

          <div className="manifest-stage page-shell">
            <SectionLabel index="01">Princípio Korventi</SectionLabel>
            <aside className="manifest-aside">
              <p className="eyebrow">Core antes do código</p>
              <p>
                A tecnologia certa nasce do contexto: operação, objetivo,
                restrições e oportunidade.
              </p>
              <dl>
                <div><dt>Kor</dt><dd>Núcleo</dd></div>
                <div><dt>Venti</dt><dd>Movimento</dd></div>
              </dl>
            </aside>
            <div className="manifest-copy">
              <h2>
                {manifestText.split(" ").map((token, index) => (
                  <span className="manifest-token" key={token + index}>{token}{" "}</span>
                ))}
              </h2>
              <a className="text-link" href="#nucleo">Entender a abordagem <Arrow /></a>
            </div>
          </div>

          <div className="manifest-origin page-shell">
            <div>
              <p className="eyebrow">Como tudo começou</p>
              <p>
                A Korventi nasceu para transformar problemas, processos e ideias
                em sistemas reais, próximos da operação e preparados para evoluir.
              </p>
            </div>
            <p className="manifest-question" aria-label={question}>
              {question.split(" ").map((word, index) => (
                <span className="question-token" key={word + index}>{word}{" "}</span>
              ))}
            </p>
          </div>
        </section>

        <section className="capability-gallery" aria-labelledby="capability-title">
          <div className="capability-gallery__heading page-shell">
            <SectionLabel index="02">O que construímos</SectionLabel>
            <h2 id="capability-title">Tecnologia com função.<br /><span>Não decoração.</span></h2>
            <p>
              Cada solução nasce de uma pergunta de negócio e ganha a forma
              técnica necessária para avançar.
            </p>
          </div>

          <div className="capability-grid">
            {capabilityCards.map((item) => (
              <article className="capability-card" key={item.index} data-cursor="VER">
                <Image src={item.image} alt="" fill sizes="(max-width: 767px) 82vw, 33vw" />
                <div className="capability-card__shade" />
                <span className="capability-card__index">{item.index}</span>
                <div className="capability-card__title"><Arrow diagonal /><h3>{item.title}</h3></div>
              </article>
            ))}
          </div>
        </section>

        <section id="nucleo" className="story" aria-labelledby="story-title">
          <div className="story-heading page-shell">
            <SectionLabel index="03">A forma de trabalhar</SectionLabel>
            <div>
              <h2 id="story-title">Do núcleo<br /><span>ao movimento.</span></h2>
              <p>
                <strong>Kor</strong> representa core: o núcleo e a essência do
                negócio. <strong>Venti</strong> é movimento, avanço e evolução.
                Entendemos primeiro. Construímos depois.
              </p>
            </div>
          </div>

          <div className="story-list page-shell">
            <div className="story-rail" aria-hidden="true"><span className="story-progress" /></div>
            {pillars.map((pillar, index) => (
              <article className={`story-item${index % 2 ? " story-item--reverse" : ""}`} key={pillar.number}>
                <div className="story-visual">
                  <Image src={storyImages[index]} alt="" fill sizes="(max-width: 899px) 88vw, 42vw" />
                </div>
                <span className="story-node" aria-hidden="true">{pillar.number}</span>
                <div className="story-copy">
                  <span>{pillar.number} / 05</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projetos" className="work-shell" aria-labelledby="work-title">
          <div className="work-header page-shell">
            <SectionLabel index="04" light>Experiência + projetos</SectionLabel>
            <div>
              <h2 id="work-title">Sistemas reais.</h2>
              <p>
                Tecnologia aplicada a logística, indústria, governo, educação,
                finanças, atendimento e crescimento digital.
              </p>
            </div>
          </div>

          <div className="work-track">
            {projects.map((project) => (
              <article className="work-card" key={project.number}>
                <Image src={visualSources[project.visual]} alt="" fill sizes="(max-width: 899px) 84vw, 38vw" />
                <div className="work-card__overlay" />
                <span className="work-card__number">{project.number}</span>
                <div className="work-card__content">
                  <p>{project.category}{project.role ? ` · ${project.role}` : ""}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.href ? (
                    <a href={project.href} target="_blank" rel="noopener noreferrer">
                      Visitar projeto <Arrow diagonal />
                    </a>
                  ) : (
                    <span className="work-card__private">Projeto interno</span>
                  )}
                </div>
              </article>
            ))}
            <div className="work-end">
              <BrandLogo />
              <p>O próximo sistema começa com a pergunta certa.</p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Iniciar um projeto <Arrow diagonal />
              </a>
            </div>
          </div>
        </section>

        <section id="blog" className="journal" aria-labelledby="journal-title">
          <div className="journal-heading page-shell">
            <SectionLabel index="05" light>Caderno Korventi</SectionLabel>
            <div className="journal-heading__copy">
              <h2 id="journal-title">Ideias que viram<br /><span>estrutura.</span></h2>
              <div>
                <p>
                  Artigos de Matheus Lobo Camara sobre engenharia, produto,
                  inteligência artificial e decisões antes do código.
                </p>
                <Link className="journal-all" href="/blog">Explorar o blog <Arrow diagonal /></Link>
              </div>
            </div>
          </div>

          <div className="journal-grid page-shell">
            {featuredBlogPosts.slice(0, 3).map((post) => (
              <Link className="journal-card" href={`/blog/${post.slug}`} key={post.slug} data-cursor="LER">
                <div className="journal-card__media">
                  <Image src={post.images.card} alt={post.images.alt} fill sizes="(max-width: 899px) 92vw, 33vw" />
                  <span>{post.number}</span>
                </div>
                <div className="journal-card__meta">
                  <span>{post.category} · {post.readingTime}</span>
                  <span>Por {authorProfile.name}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="journal-card__foot">
                  <time dateTime={post.publishedAt}>{post.dateLabel}</time>
                  <span aria-hidden="true">↗</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section id="contato" className="closing closing--profile" aria-labelledby="closing-title">
          <div className="closing-media">
            <Image
              src="/brand/matheus-editorial.webp"
              alt="Matheus Lobo Camara, CTO e Software Engineer"
              fill
              sizes="(max-width: 899px) 100vw, 62vw"
              loading="eager"
            />
          </div>
          <div className="closing-shade" />
          <div id="matheus" className="closing-content page-shell">
            <SectionLabel index="06">Matheus Lobo Camara</SectionLabel>
            <div className="closing-profile__heading">
              <p>CTO · Software Engineer</p>
              <h2 id="closing-title">
                <span className="closing-line"><span>Ideias em</span></span>
                <span className="closing-line"><span>sistemas reais.</span></span>
              </h2>
            </div>
            <div className="closing-profile__bottom">
              <p>
                À frente da direção técnica da Korventi, Matheus une engenharia,
                produto e inteligência artificial para transformar contexto em
                tecnologia que continua evoluindo.
              </p>
              <a className="closing-cta" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Iniciar um projeto <Arrow diagonal />
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
