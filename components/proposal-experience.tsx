"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ProposalData } from "@/data/proposals";
import { BrandLogo } from "./brand-logo";
import { WHATSAPP_URL } from "@/data/site";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

type ProposalExperienceProps = {
  proposal: ProposalData;
};

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 2,
});

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {diagonal ? <path d="M5 19 19 5M8 5h11v11" /> : <path d="M4 12h16M14 6l6 6-6 6" />}
    </svg>
  );
}

export function ProposalExperience({ proposal }: ProposalExperienceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [installmentsCount, setInstallmentsCount] = useState<number>(1);
  const [activeModule, setActiveModule] = useState<number | null>(0);

  const formatCurrency = (val: number) => currencyFormatter.format(val);
  const installmentValue = proposal.totalValue / installmentsCount;

  // GSAP Parallax and Reveal Animations
  useGSAP(
    () => {
      const match = gsap.matchMedia();

      match.add("(prefers-reduced-motion: no-preference)", () => {
        // Parallax effect on hero background and media images
        gsap.utils.toArray<HTMLElement>(".proposal-parallax-bg").forEach((bg) => {
          gsap.to(bg, {
            yPercent: -22,
            ease: "none",
            scrollTrigger: {
              trigger: bg.parentElement ?? bg,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        });

        // Reveal animation for highlight cards
        gsap.utils.toArray<HTMLElement>(".proposal-highlight-card").forEach((card, index) => {
          gsap.fromTo(
            card,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: index * 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                once: true,
              },
            },
          );
        });

        // Parallax effect on media cards
        gsap.utils.toArray<HTMLElement>(".proposal-media-card__image").forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.1 },
            {
              scale: 1.0,
              ease: "none",
              scrollTrigger: {
                trigger: img,
                start: "top 90%",
                end: "bottom 30%",
                scrub: 1,
              },
            },
          );
        });

        // Roadmap step staggered entrance
        gsap.utils.toArray<HTMLElement>(".proposal-roadmap__step").forEach((step, index) => {
          gsap.fromTo(
            step,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              delay: index * 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: step,
                start: "top 85%",
                once: true,
              },
            },
          );
        });
      });

      return () => match.revert();
    },
    { scope: containerRef },
  );

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const whatsappHref = `${WHATSAPP_URL}&text=${encodeURIComponent(
    proposal.whatsappMessage,
  )}`;

  return (
    <div ref={containerRef} className="proposal-root">
      {/* Top Notification / Confidentiality Bar */}
      <div className="proposal-topbar">
        <div className="page-shell proposal-topbar__inner">
          <div className="proposal-topbar__badge">
            <span className="proposal-pulse" aria-hidden="true" />
            <span>Proposta Comercial Exclusiva</span>
          </div>
          <div className="proposal-topbar__meta">
            <span>CODIGO: <strong>{proposal.code}</strong></span>
            <span>Validade: <strong>{proposal.validUntilLabel}</strong></span>
          </div>
        </div>
      </div>

      {/* Main Proposal Header */}
      <header className="proposal-header page-shell">
        <div className="proposal-header__brand">
          <BrandLogo priority />
        </div>
        <div className="proposal-header__actions">
          <button
            type="button"
            className="proposal-btn proposal-btn--outline"
            onClick={handlePrint}
            title="Salvar como PDF ou Imprimir"
          >
            <span>Gerar PDF / Imprimir</span>
          </button>
          <a
            className="proposal-btn proposal-btn--primary"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Falar no WhatsApp</span> <Arrow diagonal />
          </a>
        </div>
      </header>

      <main className="proposal-main">
        {/* Hero Section */}
        <section className="proposal-hero page-shell">
          <div className="proposal-hero__client-tag">
            <span>Elaborado especialmente para</span>
            <h2>{proposal.clientNames}</h2>
          </div>

          <h1 className="proposal-hero__title">{proposal.projectTitle}</h1>
          <p className="proposal-hero__subtitle">{proposal.subtitle}</p>

          <div className="proposal-hero__stats-grid">
            <div className="proposal-stat-card proposal-stat-card--featured">
              <span>Investimento Total</span>
              <strong>{formatCurrency(proposal.totalValue)}</strong>
              <small>Parcelamento flexivel disponivel</small>
            </div>
            <div className="proposal-stat-card">
              <span>Prazo de Entrega</span>
              <strong>Ate {proposal.timeframeMonths} Meses</strong>
              <small>Lancamento em 4 etapas claras</small>
            </div>
            <div className="proposal-stat-card">
              <span>Arquitetura Mobile</span>
              <strong>100% Responsivo</strong>
              <small>Foco total em Celular e Web</small>
            </div>
            <div className="proposal-stat-card">
              <span>Suporte Garantido</span>
              <strong>60 Dias Pos-Launch</strong>
              <small>Garantia integral de operacao</small>
            </div>
          </div>
        </section>

        {/* Parallax Visual Banner */}
        <section className="proposal-banner-section page-shell">
          <div className="proposal-banner-box">
            <div className="proposal-parallax-bg" />
            <div className="proposal-banner-content">
              <span>Engenharia de Software Corporativa</span>
              <h2>Uma estrutura construida para dominar o mercado de locacao pesada.</h2>
              <p>
                Integramos seguranca juridica, controle de frota por GPS e cobrança automatizada para que voces operem com tranquilidade e previsibilidade de receita.
              </p>
            </div>
          </div>
        </section>

        {/* Executive Business Value Highlights */}
        <section className="proposal-highlights page-shell">
          <div className="proposal-section-heading">
            <span>Visao Comercial e Retorno de Investimento</span>
            <h2>Por que este investimento faz sentido para a empresa?</h2>
            <p>
              Em vez de uma simples ferramenta, entregamos um sistema operacional completo que protege o caixa da empresa e elimina riscos operacionais.
            </p>
          </div>

          <div className="proposal-highlights__grid">
            {proposal.businessHighlights.map((item, index) => (
              <div className="proposal-highlight-card" key={item.title}>
                <span className="proposal-highlight-card__num">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Visual Media Highlights / Showcase */}
        <section className="proposal-media-showcase page-shell">
          <div className="proposal-media-grid">
            <div className="proposal-media-card">
              <div className="proposal-media-card__image">
                <Image
                  src="/visuals/proposal/heavy-machinery-fleet.webp"
                  alt="Conexao de frota de caminhoes e maquinas pesadas"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="proposal-media-card__content">
                <span>01. Conexao de Frota & GPS</span>
                <h3>Gestao de Ativos e Localizacao</h3>
                <p>
                  Cadastramento inteligente de maquinas, monitoramento de posicao por mapa em tempo real e controle de cerca virtual de seguranca.
                </p>
              </div>
            </div>

            <div className="proposal-media-card">
              <div className="proposal-media-card__image">
                <Image
                  src="/visuals/proposal/payment-commission-core.webp"
                  alt="Motor financeiro de cobranca de comissao"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="proposal-media-card__content">
                <span>02. Receita & Split Automatico</span>
                <h3>Cobranca de Comissão e Caução</h3>
                <p>
                  Processamento de pagamentos com retencao automatica da margem dos socios e bloqueio preventivo de garantia no cartão do contratante.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Enterprise Key Capabilities Grid */}
        <section className="proposal-enterprise-grid page-shell">
          <div className="proposal-section-heading">
            <span>Diferenciais Enterprise Incluidos</span>
            <h2>Recursos de Alta Complexidade sem Complicação</h2>
            <p>
              Recursos essenciais projetados para evitar prejuízos, perdas de equipamentos ou inadimplência.
            </p>
          </div>

          <div className="proposal-enterprise-cards">
            {proposal.enterpriseFeatures.map((feat) => (
              <div className="proposal-enterprise-card" key={feat.title}>
                <span>{feat.category}</span>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Modules Breakdown */}
        <section className="proposal-modules page-shell">
          <div className="proposal-section-heading">
            <span>Detalhamento dos Modulos</span>
            <h2>Estrutura Completa da Plataforma</h2>
            <p>
              Todos os modulos necessarios para atender locadores, contratantes e a operacao executiva dos socios.
            </p>
          </div>

          <div className="proposal-modules__list">
            {proposal.modules.map((module, index) => {
              const isOpen = activeModule === index;
              return (
                <div
                  key={module.title}
                  className={`proposal-module-item${isOpen ? " is-active" : ""}`}
                  onClick={() => setActiveModule(isOpen ? null : index)}
                >
                  <div className="proposal-module-item__head">
                    <div className="proposal-module-item__title-group">
                      <span className="proposal-module-tag">{module.tag}</span>
                      <div>
                        <h3>{module.title}</h3>
                        <p>{module.subtitle}</p>
                      </div>
                    </div>
                    <span className="proposal-module-item__toggle">
                      {isOpen ? "−" : "+"}
                    </span>
                  </div>

                  {isOpen && (
                    <div className="proposal-module-item__body">
                      <ul>
                        {module.features.map((feat) => (
                          <li key={feat}>
                            <span className="proposal-bullet" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 4-Month Roadmap */}
        <section className="proposal-roadmap page-shell">
          <div className="proposal-section-heading">
            <span>Cronograma de Execucao</span>
            <h2>Plano de Entrega (4 Meses)</h2>
            <p>
              Etapas estruturadas com entregáveis claros para acompanhamento continuo.
            </p>
          </div>

          <div className="proposal-roadmap__timeline">
            {proposal.roadmap.map((phase) => (
              <div className="proposal-roadmap__step" key={phase.month}>
                <div className="proposal-roadmap__month-pill">
                  <span>{phase.month}</span>
                </div>
                <div className="proposal-roadmap__card">
                  <h3>{phase.title}</h3>
                  <p>{phase.description}</p>
                  <div className="proposal-roadmap__deliverables">
                    <strong>Entregaveis da Fase:</strong>
                    <ul>
                      {phase.deliverables.map((item) => (
                        <li key={item}>— {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Financial & Payment Terms + Interactive Calculator */}
        <section className="proposal-financial page-shell">
          <div className="proposal-financial__box">
            <div className="proposal-financial__info">
              <span>Investimento Transparente</span>
              <h2>Valor do Projeto e Formas de Pagamento</h2>
              <p>
                Um investimento fixo e sem surpresas para colocar no ar um sistema de tecnologia proprietaria completo.
              </p>

              <div className="proposal-financial__price-display">
                <span className="proposal-financial__label">Investimento Total</span>
                <span className="proposal-financial__amount">
                  {formatCurrency(proposal.totalValue)}
                </span>
                <small>Pagamento facilitado em condicoes sob medida</small>
              </div>

              <div className="proposal-financial__guarantees-list">
                <h3>O que esta 100% incluso no valor:</h3>
                <ul>
                  {proposal.guarantees.map((item) => (
                    <li key={item}>
                      <span className="proposal-bullet" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Interactive Installment Simulator */}
            <div className="proposal-calculator">
              <div className="proposal-calculator__head">
                <h3>Simulador de Parcelamento</h3>
                <p>Selecione a opcao desejada para visualizar as parcelas:</p>
              </div>

              <div className="proposal-calculator__options">
                {[1, 3, 6, 10, 12].map((count) => (
                  <button
                    key={count}
                    type="button"
                    className={`proposal-calc-btn${
                      installmentsCount === count ? " is-selected" : ""
                    }`}
                    onClick={() => setInstallmentsCount(count)}
                  >
                    {count === 1 ? "A Vista" : `${count}x`}
                  </button>
                ))}
              </div>

              <div className="proposal-calculator__result">
                <span>Plano Selecionado:</span>
                <strong>
                  {installmentsCount === 1
                    ? `${formatCurrency(proposal.totalValue)} a vista`
                    : `${installmentsCount}x de ${formatCurrency(installmentValue)}`}
                </strong>
                <p>
                  {installmentsCount === 1
                    ? "Condicao a vista para inicio imediato do desenvolvimento."
                    : `Parcelamento mensal em ${installmentsCount} vezes para viabilizar o fluxo de caixa.`}
                </p>
              </div>

              <a
                className="proposal-btn proposal-btn--cta-whatsapp"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Aprovar Orcamento via WhatsApp</span> <Arrow diagonal />
              </a>
            </div>
          </div>
        </section>

        {/* Final CTA / Closing */}
        <section className="proposal-closing page-shell">
          <div className="proposal-closing__content">
            <span>Proxima Etapa</span>
            <h2>Prontos para dar inicio ao projeto?</h2>
            <p>
              Estamos a disposicao para realizar a reuniao de alinhamento e dar inicio imediato a fase de arquitetura e design das telas.
            </p>

            <div className="proposal-closing__author">
              <div>
                <strong>Matheus Lobo</strong>
                <span>CTO e Software Engineer · Korventi Technologies</span>
              </div>
              <a
                className="proposal-btn proposal-btn--primary"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Iniciar com Michael e Kleber</span> <Arrow diagonal />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Proposal Footer */}
      <footer className="proposal-footer page-shell">
        <p>
          Documento Privado e Reservado para <strong>Michael e Kleber</strong> · Korventi Technologies © 2026.
        </p>
      </footer>
    </div>
  );
}
