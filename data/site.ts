import type { DiagramSpec } from "./diagrams";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://korventi.vercel.app";

export const WHATSAPP_NUMBER = "5565992540370";
export const WHATSAPP_MESSAGE =
  "Olá, vim pelo site da Korventi e gostaria de iniciar um projeto.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;

export const navigation = [
  { label: "Início", href: "/#inicio" },
  { label: "Projetos", href: "/#projetos" },
  { label: "Processo", href: "/#nucleo" },
  { label: "Blog", href: "/blog" },
  { label: "Matheus", href: "/autor/matheus-lobo" },
  { label: "Contato", href: "/#contato" },
] as const;

export const socialLinks = [
  {
    label: "Instagram",
    handle: "@matheus_l0b0",
    href: "https://www.instagram.com/matheus_l0b0/",
    kind: "instagram",
    external: true,
  },
  {
    label: "LinkedIn",
    handle: "matheuslobocamara",
    href: "https://www.linkedin.com/in/matheuslobocamara",
    kind: "linkedin",
    external: true,
  },
  {
    label: "GitHub",
    handle: "LoboProgrammingg",
    href: "https://github.com/LoboProgrammingg",
    kind: "github",
    external: true,
  },
  {
    label: "Blog",
    handle: "Caderno Korventi",
    href: "/blog",
    kind: "blog",
    external: false,
  },
] as const;

export const pillars: { number: string; title: string; text: string; diagram: DiagramSpec }[] = [
  {
    number: "01",
    diagram: {
      kind: "flow",
      title: "Ciclo de validação",
      caption: "A solução é uma hipótese até o indicador confirmar a mudança.",
      label: "Fluxo de problema para hipótese, intervenção e métrica, com retorno da métrica para o problema",
      steps: ["Problema", "Hipótese", "Intervenção", "Métrica"],
      loop: "Aprender",
    },
    title: "Entendimento antes da tecnologia",
    text: "Investigamos contexto, operação e objetivo antes de definir qualquer arquitetura.",
  },
  {
    number: "02",
    diagram: {
      kind: "stack",
      title: "Arquitetura a partir do domínio",
      caption: "O domínio do negócio define as camadas, não o contrário.",
      label: "Quatro camadas empilhadas: interface, aplicação, domínio em destaque e infraestrutura",
      layers: ["Interface", "Aplicação", "Domínio", "Infraestrutura"],
      highlight: 2,
    },
    title: "Soluções sob medida",
    text: "Cada produto nasce das restrições e oportunidades reais de cada negócio.",
  },
  {
    number: "03",
    diagram: {
      kind: "timeline",
      title: "Ciclos curtos",
      caption: "Cada marco entrega algo que pode ser validado.",
      label: "Linha do tempo com descoberta, protótipo, MVP em destaque e validação",
      points: ["Descoberta", "Protótipo", "MVP", "Validação"],
      current: 2,
    },
    title: "Rapidez com qualidade",
    text: "Ciclos curtos, decisões técnicas conscientes e uma base preparada para continuar evoluindo.",
  },
  {
    number: "04",
    diagram: {
      kind: "cycle",
      title: "Evolução contínua",
      caption: "Depois do lançamento, o sistema continua aprendendo com a operação.",
      label: "Ciclo contínuo entre observar, medir, aprender e refinar",
      steps: ["Observar", "Medir", "Aprender", "Refinar"],
      highlight: 0,
    },
    title: "Evolução contínua",
    text: "Software não termina no lançamento: observamos, aprendemos e refinamos.",
  },
  {
    number: "05",
    diagram: {
      kind: "hub",
      title: "Núcleo e módulos",
      caption: "O núcleo do negócio fica estável enquanto os módulos crescem ao redor.",
      label: "Núcleo central conectado a dados, API, filas e painel",
      core: "Núcleo",
      nodes: ["Dados", "API", "Filas", "Painel"],
    },
    title: "Parceria de longo prazo",
    text: "Trabalhamos próximos ao negócio para que tecnologia e estratégia avancem juntas.",
  },
];

export type Project = {
  number: string;
  title: string;
  role?: string;
  category: string;
  description: string;
  href?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "WebFrete",
    role: "CTO",
    category: "Logística · Marketplace",
    description: "Marketplace e ecossistema tecnológico para logística e transporte.",
    href: "https://webfrete.com",
  },
  {
    number: "02",
    title: "KR Mecânica",
    role: "CTO",
    category: "Peças · Presença digital",
    description: "Tecnologia e presença digital para uma fornecedora de peças para máquinas pesadas.",
    href: "https://krmecanicakr.com.br",
  },
  {
    number: "03",
    title: "Ativo Tributário",
    category: "Governo · Sistemas",
    description: "Solução ligada ao setor governamental, sem URL pública.",
  },
  {
    number: "04",
    title: "Cactus",
    category: "Educação · Mobile",
    description: "Software mobile para faculdades, de acesso interno.",
  },
  {
    number: "05",
    title: "4Forex",
    category: "Fintech · Gestão",
    description: "Fintech e sistema interno para gestão de investimentos.",
  },
  {
    number: "06",
    title: "Tacto System",
    category: "IA · Atendimento",
    description: "Inteligência artificial para atendimento, utilizada por mais de 40 restaurantes de Cuiabá.",
  },
  {
    number: "07",
    title: "GovTech IA — MTI",
    category: "IA · Gestão pública",
    description: "Inteligência artificial criada durante a atuação na MTI, utilizando dados de gestão e distribuída internamente entre diferentes setores.",
  },
  {
    number: "08",
    title: "AMMT — Associação Médica de Mato Grosso",
    role: "CTO",
    category: "Saúde · Eventos · App",
    description: "Site de eventos e venda de ingressos da Associação Médica de Mato Grosso, com o app AMMT Digital, painel administrativo e API.",
    href: "https://eventosammt.com.br",
  },
  {
    number: "09",
    title: "Outros projetos",
    category: "Produto · Crescimento",
    description: "Software, automação, sites, SEO, Google e crescimento digital de marcas.",
  },
];

export const capabilityCards = [
  {
    index: "01",
    title: "Software sob medida",
    text: "Sistemas desenhados para o processo da sua operação, não o contrário.",
  },
  {
    index: "02",
    title: "Sistemas escaláveis",
    text: "Arquitetura preparada para crescer sem reescrever o que já funciona.",
  },
  {
    index: "03",
    title: "Inteligência artificial",
    text: "IA aplicada dentro do processo: atendimento, análise e decisão.",
  },
  {
    index: "04",
    title: "Automação",
    text: "Tarefas repetitivas viram fluxo automático, medido e auditável.",
  },
  {
    index: "05",
    title: "Produtos digitais",
    text: "Do conceito ao lançamento: web, mobile e plataforma.",
  },
  {
    index: "06",
    title: "Tecnologia aplicada",
    text: "Direção técnica para decidir o que construir e o que não construir.",
  },
] as const;

export const heroStats = [
  { value: String(projects.length).padStart(2, "0"), label: "Projetos no portfólio" },
  { value: "40+", label: "Restaurantes atendidos por IA" },
] as const;

/* Palette for places CSS variables cannot reach (metadata, OG image). Mirrors :root in app/globals.css. */
export const BRAND_COLORS = {
  ink: "#151515",
  signal: "#ff5b00",
  white: "#ffffff",
  bone: "#f1eee8",
} as const;

export const capabilities = [
  "Software",
  "Systems",
  "Artificial Intelligence",
  "Automation",
] as const;
