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

export const pillars = [
  {
    number: "01",
    title: "Entendimento antes da tecnologia",
    text: "Investigamos contexto, operação e objetivo antes de definir qualquer arquitetura.",
  },
  {
    number: "02",
    title: "Soluções sob medida",
    text: "Cada produto nasce das restrições e oportunidades reais de cada negócio.",
  },
  {
    number: "03",
    title: "Rapidez com qualidade",
    text: "Ciclos curtos, decisões técnicas conscientes e uma base preparada para continuar evoluindo.",
  },
  {
    number: "04",
    title: "Evolução contínua",
    text: "Software não termina no lançamento: observamos, aprendemos e refinamos.",
  },
  {
    number: "05",
    title: "Parceria de longo prazo",
    text: "Trabalhamos próximos ao negócio para que tecnologia e estratégia avancem juntas.",
  },
] as const;

export type Project = {
  number: string;
  title: string;
  role?: string;
  category: string;
  description: string;
  href?: string;
  visual: "logistics" | "industrial" | "government" | "product" | "intelligence" | "core";
};

export const projects: Project[] = [
  {
    number: "01",
    title: "WebFrete",
    role: "CTO",
    category: "Logística · Marketplace",
    description: "Marketplace e ecossistema tecnológico para logística e transporte.",
    href: "https://webfrete.com",
    visual: "logistics",
  },
  {
    number: "02",
    title: "KR Mecânica",
    role: "CTO",
    category: "Peças · Presença digital",
    description: "Tecnologia e presença digital para uma fornecedora de peças para máquinas pesadas.",
    href: "https://krmecanicakr.com.br",
    visual: "industrial",
  },
  {
    number: "03",
    title: "Ativo Tributário",
    category: "Governo · Sistemas",
    description: "Solução ligada ao setor governamental, sem URL pública.",
    visual: "government",
  },
  {
    number: "04",
    title: "Cactus",
    category: "Educação · Mobile",
    description: "Software mobile para faculdades, de acesso interno.",
    visual: "product",
  },
  {
    number: "05",
    title: "4Forex",
    category: "Fintech · Gestão",
    description: "Fintech e sistema interno para gestão de investimentos.",
    visual: "product",
  },
  {
    number: "06",
    title: "Tacto System",
    category: "IA · Atendimento",
    description: "Inteligência artificial para atendimento, utilizada por mais de 40 restaurantes de Cuiabá.",
    visual: "intelligence",
  },
  {
    number: "07",
    title: "GovTech IA — MTI",
    category: "IA · Gestão pública",
    description: "Inteligência artificial criada durante a atuação na MTI, utilizando dados de gestão e distribuída internamente entre diferentes setores.",
    visual: "government",
  },
  {
    number: "08",
    title: "Outros projetos",
    category: "Produto · Crescimento",
    description: "Software, automação, sites, SEO, Google e crescimento digital de marcas.",
    visual: "core",
  },
];

export const capabilities = [
  "Software",
  "Systems",
  "Artificial Intelligence",
  "Automation",
] as const;
