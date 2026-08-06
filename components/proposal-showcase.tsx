"use client";

import { useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

type ShowcaseScreen = {
  id: string;
  tab: string;
  tag: string;
  title: string;
  description: string;
  url: string;
  desktop: ReactNode;
  mobile: ReactNode;
};

/* ---------------------------------------------------------------------- */
/* Primitivos reutilizaveis das telas simuladas                            */
/* ---------------------------------------------------------------------- */

function Lines({ count = 3, widths }: { count?: number; widths?: number[] }) {
  return (
    <div className="mk-lines">
      {Array.from({ length: count }).map((_, index) => (
        <span
          key={index}
          className="mk-line"
          style={{ width: `${widths?.[index] ?? 92 - index * 14}%` }}
        />
      ))}
    </div>
  );
}

function AppShell({
  active,
  children,
  title,
}: {
  active: string;
  children: ReactNode;
  title: string;
}) {
  const nav = ["Visao Geral", "Frota", "Locacoes", "Vistorias", "Contratos", "Financeiro"];

  return (
    <div className="mk-app">
      <aside className="mk-side">
        <div className="mk-side__brand">
          <span className="mk-side__mark" />
          <span className="mk-side__name">FrotaPesada</span>
        </div>
        <nav className="mk-side__nav">
          {nav.map((item) => (
            <span key={item} className={`mk-side__item${item === active ? " is-active" : ""}`}>
              <span className="mk-side__dot" />
              {item}
            </span>
          ))}
        </nav>
        <div className="mk-side__foot">
          <span className="mk-side__avatar" />
          <span className="mk-side__user">
            <strong>Michael S.</strong>
            <small>Socio administrador</small>
          </span>
        </div>
      </aside>

      <div className="mk-main">
        <header className="mk-top">
          <div className="mk-top__title">
            <strong>{title}</strong>
            <small>Atualizado agora</small>
          </div>
          <div className="mk-top__actions">
            <span className="mk-search">Buscar maquina, contrato ou locatario</span>
            <span className="mk-bell" />
            <span className="mk-avatar" />
          </div>
        </header>
        <div className="mk-content">{children}</div>
      </div>
    </div>
  );
}

function PhoneShell({
  children,
  title,
  tabBar = true,
}: {
  children: ReactNode;
  title: string;
  tabBar?: boolean;
}) {
  return (
    <div className="mkp-app">
      <header className="mkp-top">
        <span className="mkp-back" />
        <strong>{title}</strong>
        <span className="mkp-avatar" />
      </header>
      <div className="mkp-content">{children}</div>
      {tabBar ? (
        <nav className="mkp-tabbar">
          {["Inicio", "Frota", "Vistoria", "Perfil"].map((item, index) => (
            <span key={item} className={`mkp-tab${index === 0 ? " is-active" : ""}`}>
              <span className="mkp-tab__icon" />
              {item}
            </span>
          ))}
        </nav>
      ) : null}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* Tela 01 — Locacoes de maquinas pesadas e valores                        */
/* ---------------------------------------------------------------------- */

const RENTALS = [
  {
    code: "LOC-2481",
    asset: "Escavadeira Hidraulica CAT 320",
    client: "Construtora Vertax",
    period: "12 a 26 Ago · 14 dias",
    daily: "R$ 1.850 / dia",
    total: "R$ 25.900",
    status: "Em operacao",
    tone: "live",
  },
  {
    code: "LOC-2479",
    asset: "Retroescavadeira JCB 3CX",
    client: "Terraplan Engenharia",
    period: "08 a 18 Ago · 10 dias",
    daily: "R$ 980 / dia",
    total: "R$ 9.800",
    status: "Vistoria pendente",
    tone: "warn",
  },
  {
    code: "LOC-2476",
    asset: "Caminhao Munck Volvo FH 540",
    client: "Metalica Sul",
    period: "01 a 21 Ago · 20 dias",
    daily: "R$ 1.420 / dia",
    total: "R$ 28.400",
    status: "Contrato assinado",
    tone: "ok",
  },
  {
    code: "LOC-2470",
    asset: "Rolo Compactador Dynapac CA250",
    client: "Prefeitura de Sinop",
    period: "20 Jul a 19 Ago · 30 dias",
    daily: "R$ 760 / dia",
    total: "R$ 22.800",
    status: "Caucao liberada",
    tone: "ok",
  },
  {
    code: "LOC-2468",
    asset: "Pa Carregadeira CAT 924K",
    client: "Agro Norte Terraplenagem",
    period: "14 a 21 Ago · 7 dias",
    daily: "R$ 1.240 / dia",
    total: "R$ 8.680",
    status: "Aguardando pagamento",
    tone: "warn",
  },
];

function RentalsDesktop() {
  return (
    <AppShell active="Locacoes" title="Locacoes ativas e valores">
      <div className="mk-kpis">
        <div className="mk-kpi is-accent">
          <span className="mk-kpi__label">Valor em contrato</span>
          <strong className="mk-kpi__value">R$ 95.580</strong>
          <span className="mk-kpi__trend is-up">5 locacoes ativas</span>
        </div>
        <div className="mk-kpi">
          <span className="mk-kpi__label">Diaria media</span>
          <strong className="mk-kpi__value">R$ 1.250</strong>
          <span className="mk-kpi__trend is-flat">Maquinas pesadas</span>
        </div>
        <div className="mk-kpi">
          <span className="mk-kpi__label">Caucao retida</span>
          <strong className="mk-kpi__value">R$ 38.400</strong>
          <span className="mk-kpi__trend is-flat">Liberada apos vistoria</span>
        </div>
        <div className="mk-kpi">
          <span className="mk-kpi__label">Comissao prevista</span>
          <strong className="mk-kpi__value">R$ 11.469</strong>
          <span className="mk-kpi__trend is-up">12% por transacao</span>
        </div>
      </div>

      <section className="mk-panel">
        <header className="mk-panel__head">
          <strong>Contratos de locacao em andamento</strong>
          <span className="mk-chip">Atualizado em tempo real</span>
        </header>

        <div className="mk-table mk-table--loc">
          <div className="mk-row mk-row--head">
            <span>Equipamento</span>
            <span>Contratante</span>
            <span>Periodo</span>
            <span>Diaria</span>
            <span>Total</span>
            <span>Status</span>
          </div>

          {RENTALS.map((rental) => (
            <div className="mk-row" key={rental.code}>
              <span className="mk-asset">
                <span className="mk-asset__thumb" />
                <span className="mk-asset__body">
                  <strong>{rental.asset}</strong>
                  <small className="mk-mono">{rental.code}</small>
                </span>
              </span>
              <span className="mk-muted">{rental.client}</span>
              <span className="mk-muted">{rental.period}</span>
              <span className="mk-mono">{rental.daily}</span>
              <span className="mk-value">{rental.total}</span>
              <span>
                <em className={`mk-pill is-${rental.tone}`}>{rental.status}</em>
              </span>
            </div>
          ))}
        </div>

        <footer className="mk-panel__foot mk-panel__foot--split">
          <span>Valores com frete de prancha e caucao ja calculados no contrato</span>
          <span className="mk-value mk-value--sum">Total do periodo · R$ 95.580</span>
        </footer>
      </section>
    </AppShell>
  );
}

function RentalsMobile() {
  return (
    <PhoneShell title="Locacoes">
      <div className="mkp-hero">
        <span>Valor em contrato</span>
        <strong>R$ 95.580</strong>
        <em>5 maquinas em operacao</em>
      </div>

      {RENTALS.slice(0, 3).map((rental) => (
        <div className="mkp-loc" key={rental.code}>
          <span className="mkp-loc__thumb" />
          <div className="mkp-loc__body">
            <strong>{rental.asset}</strong>
            <small>{rental.client}</small>
            <small className="mkp-loc__period">{rental.period}</small>
          </div>
          <div className="mkp-loc__money">
            <span className="mkp-loc__daily">{rental.daily}</span>
            <strong>{rental.total}</strong>
            <em className={`mk-pill is-${rental.tone}`}>{rental.status}</em>
          </div>
        </div>
      ))}
    </PhoneShell>
  );
}

/* ---------------------------------------------------------------------- */
/* Tela 02 — Painel executivo dos socios                                   */
/* ---------------------------------------------------------------------- */

const KPIS = [
  { label: "Faturamento bruto", value: "R$ 412.800", trend: "+18,4%", tone: "up" },
  { label: "Comissao retida", value: "R$ 49.536", trend: "+12,0%", tone: "up" },
  { label: "Maquinas em operacao", value: "38 / 52", trend: "73% ocupacao", tone: "flat" },
  { label: "Caucao bloqueada", value: "R$ 96.000", trend: "8 contratos", tone: "flat" },
];

const CHART = [42, 58, 51, 74, 66, 88, 79, 96, 84, 71, 92, 100];

const LOCACOES = [
  { code: "LOC-2481", asset: "Escavadeira CAT 320", client: "Construtora Vertax", status: "Em operacao", tone: "live" },
  { code: "LOC-2479", asset: "Retroescavadeira JCB 3CX", client: "Terraplan Engenharia", status: "Vistoria pendente", tone: "warn" },
  { code: "LOC-2476", asset: "Munck Volvo FH 540", client: "Metalica Sul", status: "Contrato assinado", tone: "ok" },
  { code: "LOC-2470", asset: "Rolo Compactador Dynapac", client: "Prefeitura de Sinop", status: "Caucao liberada", tone: "ok" },
];

function DashboardDesktop() {
  return (
    <AppShell active="Visao Geral" title="Painel executivo">
      <div className="mk-kpis">
        {KPIS.map((kpi) => (
          <div className="mk-kpi" key={kpi.label}>
            <span className="mk-kpi__label">{kpi.label}</span>
            <strong className="mk-kpi__value">{kpi.value}</strong>
            <span className={`mk-kpi__trend is-${kpi.tone}`}>{kpi.trend}</span>
          </div>
        ))}
      </div>

      <div className="mk-split-grid">
        <section className="mk-panel">
          <header className="mk-panel__head">
            <strong>Receita transacionada</strong>
            <span className="mk-chip">Ultimos 12 meses</span>
          </header>
          <div className="mk-chart">
            {CHART.map((height, index) => (
              <span
                key={index}
                className={`mk-bar${index === CHART.length - 1 ? " is-peak" : ""}`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <footer className="mk-panel__foot">
            <span>Jan</span>
            <span>Abr</span>
            <span>Jul</span>
            <span>Out</span>
            <span>Dez</span>
          </footer>
        </section>

        <section className="mk-panel">
          <header className="mk-panel__head">
            <strong>Split da plataforma</strong>
            <span className="mk-chip">Automatico</span>
          </header>
          <div className="mk-donut" aria-hidden="true">
            <span className="mk-donut__hole">
              <strong>12%</strong>
              <small>comissao</small>
            </span>
          </div>
          <ul className="mk-legend">
            <li>
              <span className="mk-legend__dot is-a" />Repasse locador<strong>88%</strong>
            </li>
            <li>
              <span className="mk-legend__dot is-b" />Comissao Korventi<strong>12%</strong>
            </li>
          </ul>
        </section>
      </div>

      <section className="mk-panel">
        <header className="mk-panel__head">
          <strong>Locacoes recentes</strong>
          <span className="mk-chip">Tempo real</span>
        </header>
        <div className="mk-table">
          <div className="mk-row mk-row--head">
            <span>Codigo</span>
            <span>Equipamento</span>
            <span>Contratante</span>
            <span>Status</span>
          </div>
          {LOCACOES.map((row) => (
            <div className="mk-row" key={row.code}>
              <span className="mk-mono">{row.code}</span>
              <span>{row.asset}</span>
              <span className="mk-muted">{row.client}</span>
              <span>
                <em className={`mk-pill is-${row.tone}`}>{row.status}</em>
              </span>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

function DashboardMobile() {
  return (
    <PhoneShell title="Painel">
      <div className="mkp-hero">
        <span>Faturamento do mes</span>
        <strong>R$ 412.800</strong>
        <em>+18,4% vs. mes anterior</em>
      </div>
      <div className="mkp-mini-grid">
        <div className="mkp-mini">
          <span>Comissao</span>
          <strong>R$ 49.5k</strong>
        </div>
        <div className="mkp-mini">
          <span>Ocupacao</span>
          <strong>73%</strong>
        </div>
      </div>
      <div className="mkp-section">
        <strong>Locacoes ativas</strong>
        <span className="mk-chip">38</span>
      </div>
      {LOCACOES.slice(0, 3).map((row) => (
        <div className="mkp-item" key={row.code}>
          <span className="mkp-thumb" />
          <span className="mkp-item__body">
            <strong>{row.asset}</strong>
            <small>{row.client}</small>
          </span>
          <em className={`mk-pill is-${row.tone}`}>{row.status}</em>
        </div>
      ))}
    </PhoneShell>
  );
}

/* ---------------------------------------------------------------------- */
/* Tela 02 — Busca geografica de frota                                     */
/* ---------------------------------------------------------------------- */

const MACHINES = [
  { name: "Escavadeira Hidraulica CAT 320", meta: "8,2 km · 4.180 h · com operador", price: "R$ 1.850 / dia" },
  { name: "Caminhao Munck Volvo FH 540", meta: "12,7 km · 2.940 h · sem operador", price: "R$ 1.420 / dia" },
  { name: "Retroescavadeira JCB 3CX", meta: "15,1 km · 6.310 h · com operador", price: "R$ 980 / dia" },
];

const PINS = [
  { top: 22, left: 28, active: false },
  { top: 44, left: 55, active: true },
  { top: 63, left: 33, active: false },
  { top: 34, left: 72, active: false },
  { top: 72, left: 66, active: false },
];

function MapCanvas({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`mk-map${compact ? " mk-map--compact" : ""}`} aria-hidden="true">
      <span className="mk-map__grid" />
      <span className="mk-map__road mk-map__road--a" />
      <span className="mk-map__road mk-map__road--b" />
      <span className="mk-map__road mk-map__road--c" />
      <span className="mk-map__radius" />
      {PINS.map((pin, index) => (
        <span
          key={index}
          className={`mk-pin${pin.active ? " is-active" : ""}`}
          style={{ top: `${pin.top}%`, left: `${pin.left}%` }}
        />
      ))}
      <span className="mk-map__badge">Raio de 25 km da obra</span>
    </div>
  );
}

function FleetDesktop() {
  return (
    <AppShell active="Frota" title="Buscar equipamento disponivel">
      <div className="mk-filters">
        <span className="mk-field">
          <small>Local da obra</small>
          <strong>Sinop · MT</strong>
        </span>
        <span className="mk-field">
          <small>Periodo</small>
          <strong>12 a 26 de Agosto</strong>
        </span>
        <span className="mk-field">
          <small>Categoria</small>
          <strong>Escavadeiras</strong>
        </span>
        <span className="mk-field mk-field--range">
          <small>Raio de distancia · 25 km</small>
          <span className="mk-range">
            <span className="mk-range__fill" />
            <span className="mk-range__knob" />
          </span>
        </span>
        <span className="mk-cta">Aplicar filtros</span>
      </div>

      <div className="mk-map-grid">
        <MapCanvas />
        <div className="mk-results">
          <header className="mk-results__head">
            <strong>18 equipamentos</strong>
            <span className="mk-chip">Mais proximos</span>
          </header>
          {MACHINES.map((machine, index) => (
            <article className={`mk-card${index === 1 ? " is-active" : ""}`} key={machine.name}>
              <span className="mk-card__thumb" />
              <div className="mk-card__body">
                <strong>{machine.name}</strong>
                <small>{machine.meta}</small>
                <span className="mk-card__price">{machine.price}</span>
              </div>
              <span className="mk-card__action">Simular</span>
            </article>
          ))}
          <div className="mk-quote">
            <span>Simulacao com frete de prancha e caucao</span>
            <Lines count={2} widths={[86, 62]} />
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function FleetMobile() {
  return (
    <PhoneShell title="Frota proxima" tabBar={false}>
      <MapCanvas compact />
      <div className="mkp-sheet">
        <span className="mkp-sheet__grab" />
        <div className="mkp-sheet__head">
          <strong>Escavadeira CAT 320</strong>
          <em className="mk-pill is-ok">Disponivel</em>
        </div>
        <small className="mkp-sheet__meta">8,2 km da obra · 4.180 h · operador incluso</small>
        <div className="mkp-price-row">
          <span>
            <small>Diaria</small>
            <strong>R$ 1.850</strong>
          </span>
          <span>
            <small>Caucao</small>
            <strong>R$ 12.000</strong>
          </span>
        </div>
        <span className="mkp-cta">Solicitar locacao</span>
      </div>
    </PhoneShell>
  );
}

/* ---------------------------------------------------------------------- */
/* Tela 03 — Vistoria digital fotografica                                  */
/* ---------------------------------------------------------------------- */

const CHECKLIST = [
  { label: "Lateral esquerda e direita", done: true },
  { label: "Esteiras e rodagem", done: true },
  { label: "Cacamba e dentes", done: true },
  { label: "Painel e horimetro", done: false },
  { label: "Nivel de fluidos", done: false },
];

function InspectionDesktop() {
  return (
    <AppShell active="Vistorias" title="Vistoria de entrega · LOC-2481">
      <div className="mk-inspect">
        <section className="mk-panel">
          <header className="mk-panel__head">
            <strong>Registro fotografico</strong>
            <span className="mk-chip">12 de 16 capturas</span>
          </header>
          <div className="mk-photos">
            {Array.from({ length: 9 }).map((_, index) => (
              <span className={`mk-photo mk-photo--${index % 3}`} key={index}>
                <span className="mk-photo__wm">
                  12/08 · 09:41
                  <br />
                  -11.8642 / -55.5023
                </span>
                {index < 7 ? <span className="mk-photo__ok" /> : null}
              </span>
            ))}
          </div>
        </section>

        <aside className="mk-panel">
          <header className="mk-panel__head">
            <strong>Checklist obrigatorio</strong>
            <span className="mk-chip">3 de 5</span>
          </header>
          <ul className="mk-check">
            {CHECKLIST.map((item) => (
              <li key={item.label} className={item.done ? "is-done" : ""}>
                <span className="mk-check__box" />
                {item.label}
              </li>
            ))}
          </ul>
          <div className="mk-readings">
            <span className="mk-field">
              <small>Horimetro de entrada</small>
              <strong>4.182,6 h</strong>
            </span>
            <span className="mk-field">
              <small>Combustivel</small>
              <strong>7/8 do tanque</strong>
            </span>
          </div>
          <div className="mk-sign">
            <svg className="mk-sign__stroke" viewBox="0 0 220 60" aria-hidden="true">
              <path d="M8 44c16-26 27 5 39-7s16-23 27-11 14 27 27 12 20-23 34-16 21 16 30 11" />
            </svg>
            <small>Assinatura de conformidade · operador e contratante</small>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

function InspectionMobile() {
  return (
    <PhoneShell title="Vistoria" tabBar={false}>
      <div className="mkp-camera">
        <span className="mkp-camera__frame" />
        <span className="mkp-camera__wm">
          12/08/2026 · 09:41
          <br />
          -11.8642 / -55.5023
        </span>
        <span className="mkp-camera__hint">Enquadre a lateral esquerda</span>
        <span className="mkp-camera__shutter" />
      </div>
      <div className="mkp-progress">
        <span className="mkp-progress__bar">
          <span className="mkp-progress__fill" />
        </span>
        <small>12 de 16 fotos capturadas</small>
      </div>
      <ul className="mk-check mk-check--phone">
        {CHECKLIST.slice(0, 3).map((item) => (
          <li key={item.label} className={item.done ? "is-done" : ""}>
            <span className="mk-check__box" />
            {item.label}
          </li>
        ))}
      </ul>
    </PhoneShell>
  );
}

/* ---------------------------------------------------------------------- */
/* Tela 04 — Contrato juridico e assinatura                                */
/* ---------------------------------------------------------------------- */

function ContractDesktop() {
  return (
    <AppShell active="Contratos" title="Contrato de locacao · LOC-2481">
      <div className="mk-contract">
        <section className="mk-doc">
          <header className="mk-doc__head">
            <strong>Contrato de locacao de bem movel</strong>
            <span className="mk-chip">PDF gerado automaticamente</span>
          </header>
          <div className="mk-doc__page">
            <h4>Clausula 1 — Objeto</h4>
            <Lines count={3} widths={[96, 88, 54]} />
            <h4>Clausula 4 — Limite de horimetro e multa</h4>
            <Lines count={3} widths={[94, 82, 66]} />
            <div className="mk-doc__terms">
              <span>
                <small>Periodo</small>
                <strong>12 a 26 Ago</strong>
              </span>
              <span>
                <small>Limite diario</small>
                <strong>10 h</strong>
              </span>
              <span>
                <small>Caucao</small>
                <strong>R$ 12.000</strong>
              </span>
            </div>
            <h4>Clausula 9 — Devolucao e vistoria final</h4>
            <Lines count={2} widths={[92, 48]} />
          </div>
        </section>

        <aside className="mk-panel mk-signbox">
          <header className="mk-panel__head">
            <strong>Assinatura eletronica</strong>
            <span className="mk-chip">Validade juridica</span>
          </header>
          <div className="mk-party is-done">
            <span className="mk-party__avatar" />
            <span>
              <strong>Michael S. · Locador</strong>
              <small>Assinado em 11/08 · 17:22</small>
            </span>
            <span className="mk-party__check" />
          </div>
          <div className="mk-party">
            <span className="mk-party__avatar" />
            <span>
              <strong>Construtora Vertax · Locataria</strong>
              <small>Aguardando token por WhatsApp</small>
            </span>
          </div>
          <div className="mk-token">
            {["7", "4", "1", "9", "0", "2"].map((digit, index) => (
              <span key={index} className={index < 4 ? "is-filled" : ""}>
                {index < 4 ? digit : ""}
              </span>
            ))}
          </div>
          <span className="mk-cta mk-cta--block">Confirmar assinatura</span>
          <small className="mk-hint">
            O equipamento so e liberado apos as duas assinaturas registradas.
          </small>
        </aside>
      </div>
    </AppShell>
  );
}

function ContractMobile() {
  return (
    <PhoneShell title="Assinatura" tabBar={false}>
      <div className="mkp-doc">
        <strong>Contrato LOC-2481</strong>
        <Lines count={3} widths={[94, 80, 58]} />
      </div>
      <div className="mkp-signpad">
        <svg viewBox="0 0 220 70" aria-hidden="true">
          <path d="M8 52c18-30 30 6 44-8s18-26 30-12 16 30 30 14 22-26 38-18 24 18 34 12" />
        </svg>
        <small>Assine com o dedo</small>
      </div>
      <div className="mkp-confirm">
        <span className="mkp-confirm__check" />
        <span>
          <strong>Token validado</strong>
          <small>Codigo enviado via WhatsApp</small>
        </span>
      </div>
      <span className="mkp-cta">Assinar e liberar maquina</span>
    </PhoneShell>
  );
}

/* ---------------------------------------------------------------------- */
/* Tela 05 — Motor financeiro, split e caucao                              */
/* ---------------------------------------------------------------------- */

const LEDGER = [
  { label: "PIX · Construtora Vertax", value: "R$ 25.900", status: "Liquidado", tone: "ok" },
  { label: "Cartao 6x · Metalica Sul", value: "R$ 18.400", status: "Em processamento", tone: "warn" },
  { label: "Caucao · Terraplan", value: "R$ 12.000", status: "Bloqueada", tone: "live" },
];

function FinanceDesktop() {
  return (
    <AppShell active="Financeiro" title="Motor financeiro e split">
      <div className="mk-kpis mk-kpis--three">
        <div className="mk-kpi">
          <span className="mk-kpi__label">Transacionado no mes</span>
          <strong className="mk-kpi__value">R$ 412.800</strong>
          <span className="mk-kpi__trend is-up">184 transacoes</span>
        </div>
        <div className="mk-kpi">
          <span className="mk-kpi__label">Repasse aos locadores</span>
          <strong className="mk-kpi__value">R$ 363.264</strong>
          <span className="mk-kpi__trend is-flat">D+1 automatico</span>
        </div>
        <div className="mk-kpi is-accent">
          <span className="mk-kpi__label">Comissao dos socios</span>
          <strong className="mk-kpi__value">R$ 49.536</strong>
          <span className="mk-kpi__trend is-up">Retida na origem</span>
        </div>
      </div>

      <section className="mk-panel">
        <header className="mk-panel__head">
          <strong>Divisao automatica da transacao</strong>
          <span className="mk-chip">LOC-2481 · R$ 25.900</span>
        </header>
        <div className="mk-splitbar">
          <span className="mk-splitbar__seg is-a" style={{ width: "62%" }}>
            Locador · R$ 16.058
          </span>
          <span className="mk-splitbar__seg is-b" style={{ width: "12%" }}>
            Comissao
          </span>
          <span className="mk-splitbar__seg is-c" style={{ width: "26%" }}>
            Caucao retida
          </span>
        </div>
        <footer className="mk-panel__foot mk-panel__foot--split">
          <span>Split executado no gateway em 0,8 s</span>
          <span className="mk-status">
            <span className="mk-status__dot" />
            Gateway conectado
          </span>
        </footer>
      </section>

      <section className="mk-panel">
        <header className="mk-panel__head">
          <strong>Extrato consolidado</strong>
          <span className="mk-chip">Exportar CSV</span>
        </header>
        <div className="mk-table mk-table--ledger">
          {LEDGER.map((row) => (
            <div className="mk-row" key={row.label}>
              <span>{row.label}</span>
              <span className="mk-mono">{row.value}</span>
              <span>
                <em className={`mk-pill is-${row.tone}`}>{row.status}</em>
              </span>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

function FinanceMobile() {
  return (
    <PhoneShell title="Pagamento" tabBar={false}>
      <div className="mkp-pay">
        <span>Total da locacao</span>
        <strong>R$ 25.900</strong>
        <small>14 dias · frete de prancha incluso</small>
      </div>
      <div className="mkp-methods">
        <span className="mkp-method is-active">
          <span className="mkp-method__icon" />
          PIX
        </span>
        <span className="mkp-method">
          <span className="mkp-method__icon" />
          Cartao
        </span>
        <span className="mkp-method">
          <span className="mkp-method__icon" />
          Boleto
        </span>
      </div>
      <div className="mkp-splitlist">
        <span>
          <small>Repasse locador</small>
          <strong>R$ 16.058</strong>
        </span>
        <span>
          <small>Comissao plataforma</small>
          <strong>R$ 3.108</strong>
        </span>
        <span>
          <small>Caucao bloqueada</small>
          <strong>R$ 6.734</strong>
        </span>
      </div>
      <span className="mkp-cta">Pagar e gerar contrato</span>
    </PhoneShell>
  );
}

/* ---------------------------------------------------------------------- */

const SCREENS: ShowcaseScreen[] = [
  {
    id: "locacoes",
    tab: "Locacoes & Valores",
    tag: "Modulo 01",
    title: "Locacoes de maquinas pesadas com valor por contrato",
    description:
      "Cada equipamento locado com diaria, periodo, valor total do contrato, caucao retida e status da operacao em uma unica tela.",
    url: "app.plataforma.com.br/locacoes",
    desktop: <RentalsDesktop />,
    mobile: <RentalsMobile />,
  },
  {
    id: "painel",
    tab: "Painel Executivo",
    tag: "Modulo 07",
    title: "Painel de controle dos socios",
    description:
      "Faturamento bruto, comissao retida, ocupacao da frota e locacoes em tempo real na primeira tela de acesso.",
    url: "app.plataforma.com.br/painel",
    desktop: <DashboardDesktop />,
    mobile: <DashboardMobile />,
  },
  {
    id: "frota",
    tab: "Busca & GPS",
    tag: "Modulo 02",
    title: "Busca geografica de equipamentos",
    description:
      "Mapa interativo com raio de proximidade do canteiro, filtros tecnicos e simulacao imediata de valor com frete e caucao.",
    url: "app.plataforma.com.br/frota/buscar",
    desktop: <FleetDesktop />,
    mobile: <FleetMobile />,
  },
  {
    id: "vistoria",
    tab: "Vistoria Digital",
    tag: "Modulo 03",
    title: "Checklist fotografico guiado",
    description:
      "Captura obrigatoria com marca d'agua de data, hora e coordenadas, leitura de horimetro e assinatura de conformidade no local.",
    url: "app.plataforma.com.br/vistorias/loc-2481",
    desktop: <InspectionDesktop />,
    mobile: <InspectionMobile />,
  },
  {
    id: "contrato",
    tab: "Contrato Digital",
    tag: "Modulo 04",
    title: "Contrato gerado e assinado no celular",
    description:
      "Documento juridico montado automaticamente com clausulas dinamicas e assinatura eletronica confirmada por token.",
    url: "app.plataforma.com.br/contratos/loc-2481",
    desktop: <ContractDesktop />,
    mobile: <ContractMobile />,
  },
  {
    id: "financeiro",
    tab: "Split & Caucao",
    tag: "Modulo 06",
    title: "Motor financeiro com split automatico",
    description:
      "Divisao da transacao entre locador, comissao da plataforma e caucao retida, com extrato consolidado para contabilidade.",
    url: "app.plataforma.com.br/financeiro",
    desktop: <FinanceDesktop />,
    mobile: <FinanceMobile />,
  },
];

export function ProposalShowcase() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState(SCREENS[0].id);
  const active = SCREENS.find((screen) => screen.id === activeId) ?? SCREENS[0];

  useGSAP(
    () => {
      const match = gsap.matchMedia();

      match.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".sysview__stage",
          { y: 60, opacity: 0, rotateX: 6 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: { trigger: ".sysview", start: "top 82%", once: true },
          },
        );

        gsap.fromTo(
          ".sysview__tab",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: "power2.out",
            scrollTrigger: { trigger: ".sysview__tabs", start: "top 90%", once: true },
          },
        );
      });

      return () => match.revert();
    },
    { scope: rootRef },
  );

  useGSAP(
    () => {
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.fromTo(
        ".sysview__viewport",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
      );
    },
    { scope: rootRef, dependencies: [activeId] },
  );

  return (
    <section className="proposal-showcase page-shell" ref={rootRef}>
      <div className="proposal-section-heading">
        <span>Previa Visual do Produto</span>
        <h2>Como o sistema vai funcionar na pratica</h2>
        <p>
          Interfaces representativas dos modulos contratados, ja no padrao de layout que sera
          desenvolvido para Desktop e para o aplicativo movel de campo.
        </p>
      </div>

      <div className="sysview">
        <div className="sysview__tabs" role="tablist" aria-label="Telas do sistema">
          {SCREENS.map((screen) => (
            <button
              key={screen.id}
              type="button"
              role="tab"
              id={`sysview-tab-${screen.id}`}
              aria-selected={screen.id === activeId}
              aria-controls={`sysview-panel-${screen.id}`}
              className={`sysview__tab${screen.id === activeId ? " is-active" : ""}`}
              onClick={() => setActiveId(screen.id)}
            >
              <small>{screen.tag}</small>
              <span>{screen.tab}</span>
            </button>
          ))}
        </div>

        <div
          className="sysview__stage"
          role="tabpanel"
          id={`sysview-panel-${active.id}`}
          aria-labelledby={`sysview-tab-${active.id}`}
        >
          <div className="sysview__viewport">
            <div className="sysview__laptop">
              <div className="laptop">
                <div className="laptop__lid">
                  <div className="laptop__bezel">
                    <span className="laptop__camera" aria-hidden="true" />
                    <div className="laptop__screen">
                      <div className="laptop__chrome">
                        <span className="laptop__dots" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="laptop__url">{active.url}</span>
                      </div>
                      <div className="laptop__ui">{active.desktop}</div>
                    </div>
                  </div>
                </div>
                <div className="laptop__base" aria-hidden="true">
                  <span className="laptop__notch" />
                </div>
              </div>
            </div>

            <div className="sysview__phone">
              <div className="phone">
                <div className="phone__bezel">
                  <span className="phone__island" aria-hidden="true" />
                  <div className="phone__screen">
                    <div className="phone__status" aria-hidden="true">
                      <span>09:41</span>
                      <span className="phone__status-icons">
                        <i />
                        <i />
                        <i />
                      </span>
                    </div>
                    <div className="phone__ui">{active.mobile}</div>
                  </div>
                  <span className="phone__bar" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="sysview__caption">
          <span className="proposal-module-tag">{active.tag}</span>
          <div>
            <h3>{active.title}</h3>
            <p>{active.description}</p>
          </div>
        </div>

        <p className="sysview__disclaimer">
          Representacao ilustrativa de interface. O layout final e o design de alta fidelidade sao
          definidos e aprovados na Fase 01 do cronograma.
        </p>
      </div>
    </section>
  );
}
