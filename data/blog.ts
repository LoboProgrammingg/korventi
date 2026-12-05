export type BlogPost = {
  slug: string;
  number: string;
  title: string;
  seoTitle: string;
  excerpt: string;
  metaDescription: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  dateLabel: string;
  wordCount: number;
  readingTime: string;
  keywords: string[];
  relatedSlugs: string[];
  homeOrder?: number;
};

type BlogPostInput = Omit<BlogPost, "readingTime">;

const rawBlogPosts: BlogPostInput[] = [
  {
    slug: "software-nao-comeca-no-codigo",
    number: "01",
    title: "Software não começa no código: como planejar um sistema sob medida",
    seoTitle: "Como planejar um sistema sob medida: guia passo a passo",
    excerpt:
      "Guia prático para planejar um sistema sob medida: problema, processo atual, custo, métricas, MVP e riscos definidos antes da primeira decisão de arquitetura.",
    metaDescription:
      "Como planejar um sistema sob medida: mapeie o processo atual, calcule o custo do problema, defina métricas e o MVP e só então escolha a arquitetura.",
    category: "Produto & estratégia",
    publishedAt: "2026-07-31",
    updatedAt: "2026-12-05",
    dateLabel: "31 jul. 2026",
    wordCount: 2746,
    keywords: [
      "sistema sob medida",
      "desenvolvimento de software sob medida",
      "planejamento de software",
      "descoberta de produto",
      "mapeamento de processos",
      "escopo de MVP",
    ],
    relatedSlugs: [
      "software-sob-medida-ou-sistema-pronto",
      "automacao-de-processos-como-calcular-roi",
    ],
  },
  {
    slug: "ia-util-vive-dentro-do-processo",
    number: "02",
    title: "IA útil vive dentro do processo: como implementar inteligência artificial na empresa",
    seoTitle: "Como implementar inteligência artificial na empresa",
    excerpt:
      "Guia para escolher um caso de uso real, desenhar dados e controles, avaliar a qualidade e levar a inteligência artificial do piloto à operação com responsabilidade.",
    metaDescription:
      "Como implementar inteligência artificial na empresa: caso de uso, dados, arquitetura, supervisão humana, LGPD, segurança, avaliação e passagem à produção.",
    category: "Inteligência artificial",
    publishedAt: "2026-07-31",
    updatedAt: "2026-12-05",
    dateLabel: "31 jul. 2026",
    wordCount: 2730,
    keywords: [
      "inteligência artificial nas empresas",
      "como implementar inteligência artificial",
      "automação com IA",
      "projeto de IA",
      "IA generativa nas empresas",
      "governança de IA",
    ],
    relatedSlugs: [
      "automacao-de-processos-como-calcular-roi",
      "escala-e-uma-decisao-de-arquitetura",
    ],
    homeOrder: 3,
  },
  {
    slug: "escala-e-uma-decisao-de-arquitetura",
    number: "03",
    title: "Escala é uma decisão de arquitetura: como construir sistemas que crescem",
    seoTitle: "Arquitetura escalável: guia para sistemas que crescem",
    excerpt:
      "Escalar é crescer sem perder clareza, confiabilidade e viabilidade econômica. Veja como escolher entre monólito modular e microsserviços, medir gargalos e evoluir a arquitetura com evidência.",
    metaDescription:
      "Arquitetura escalável: defina o crescimento esperado, modularize o domínio, meça gargalos e use cache, filas e observabilidade com o custo sob controle.",
    category: "Engenharia",
    publishedAt: "2026-07-31",
    updatedAt: "2026-12-05",
    dateLabel: "31 jul. 2026",
    wordCount: 3071,
    keywords: [
      "arquitetura escalável",
      "como escalar um sistema",
      "monólito modular",
      "microsserviços",
      "observabilidade de sistemas",
      "escalabilidade de software",
    ],
    relatedSlugs: [
      "software-nao-comeca-no-codigo",
      "ia-util-vive-dentro-do-processo",
    ],
  },
  {
    slug: "software-sob-medida-ou-sistema-pronto",
    number: "04",
    title: "Software sob medida ou sistema pronto: como escolher sem desperdiçar investimento",
    seoTitle: "Software sob medida ou sistema pronto: guia de decisão",
    excerpt:
      "Comprar ou construir quase nunca é uma escolha binária. Veja como comparar SaaS, sistemas configuráveis, low-code e software sob medida por custo total, integração, dados, segurança e saída.",
    metaDescription:
      "Software sob medida ou sistema pronto? Compare SaaS, low-code e sob medida por TCO, integração, dados, segurança, tempo até o valor e saída.",
    category: "Produto & estratégia",
    publishedAt: "2026-07-31",
    updatedAt: "2026-12-05",
    dateLabel: "31 jul. 2026",
    wordCount: 3284,
    keywords: [
      "software sob medida ou sistema pronto",
      "sistema pronto ou personalizado",
      "desenvolvimento de software sob medida",
      "SaaS ou sistema próprio",
      "custo total de software",
      "como escolher um sistema para empresa",
    ],
    relatedSlugs: [
      "software-nao-comeca-no-codigo",
      "automacao-de-processos-como-calcular-roi",
    ],
    homeOrder: 1,
  },
  {
    slug: "automacao-de-processos-como-calcular-roi",
    number: "05",
    title: "Automação de processos: como mapear gargalos, priorizar e calcular ROI",
    seoTitle: "Automação de processos: como calcular ROI e payback",
    excerpt:
      "Mapeie o processo real, encontre a causa do gargalo, escolha o que automatizar e calcule economia, payback e ROI de 12 meses com premissas que você consegue auditar.",
    metaDescription:
      "Automação de processos na prática: mapeie gargalos, priorize o que automatizar e calcule economia, payback e ROI com premissas transparentes e cenários.",
    category: "Automação & estratégia",
    publishedAt: "2026-07-31",
    updatedAt: "2026-12-05",
    dateLabel: "31 jul. 2026",
    wordCount: 2925,
    keywords: [
      "automação de processos",
      "como automatizar processos",
      "mapeamento de processos",
      "gargalos operacionais",
      "ROI de automação",
      "cálculo de payback",
      "automação empresarial",
    ],
    relatedSlugs: [
      "ia-util-vive-dentro-do-processo",
      "software-sob-medida-ou-sistema-pronto",
    ],
    homeOrder: 2,
  },
  {
    slug: "ddd-domain-driven-design-arquitetura-e-software",
    number: "06",
    title: "Domain-Driven Design (DDD): como estruturar softwares complexos a partir do negócio",
    seoTitle: "Domain-Driven Design (DDD): o que é e como aplicar",
    excerpt:
      "Entenda o Domain-Driven Design de Eric Evans: Linguagem Ubíqua, Bounded Contexts, Agregados, Entidades e Arquitetura em Camadas, e quando vale a pena aplicá-lo.",
    metaDescription:
      "Domain-Driven Design (DDD) de Eric Evans na prática: Linguagem Ubíqua, Contextos Delimitados, Agregados, Entidades e Arquitetura em Camadas, com exemplos.",
    category: "Engenharia",
    publishedAt: "2026-08-03",
    updatedAt: "2026-12-05",
    dateLabel: "3 ago. 2026",
    wordCount: 2698,
    keywords: [
      "Domain-Driven Design",
      "DDD Eric Evans",
      "Linguagem Ubíqua",
      "Bounded Context",
      "Agregados e Entidades",
      "arquitetura de software",
      "modelagem de domínio",
    ],
    relatedSlugs: [
      "escala-e-uma-decisao-de-arquitetura",
      "software-nao-comeca-no-codigo",
    ],
    homeOrder: 1,
  },
  {
    slug: "nfe-nfse-ibs-cbs-o-que-o-sistema-precisa-ter",
    number: "07",
    title: "NF-e e NFS-e com IBS e CBS: o que o seu sistema precisa ter agora",
    seoTitle: "NF-e e NFS-e com IBS e CBS: prazos e o que muda no sistema",
    excerpt:
      "O calendário de IBS e CBS nos documentos fiscais depois do Ato Conjunto nº 7, por que a nota sem os campos ainda passa e o que ajustar no ERP antes da rejeição voltar.",
    metaDescription:
      "Reforma tributária na nota fiscal: prazos de NF-e e NFS-e com IBS e CBS, rejeição adiada, CST, cClassTrib e um roteiro de quatro semanas para o seu sistema.",
    category: "Sistemas & fiscal",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    dateLabel: "5 dez. 2026",
    wordCount: 1463,
    keywords: [
      "reforma tributária nota fiscal",
      "IBS CBS nota fiscal",
      "NFS-e reforma tributária",
      "cClassTrib",
      "NT 2025.002",
      "rejeição 1115",
    ],
    relatedSlugs: [
      "software-sob-medida-ou-sistema-pronto",
      "automacao-de-processos-como-calcular-roi",
    ],
  },
  {
    slug: "governanca-de-agentes-de-ia",
    number: "08",
    title: "Governança de agentes de IA: quem responde pelo que o agente faz",
    seoTitle: "Governança de agentes de IA: identidade, permissão e auditoria",
    excerpt:
      "Agente de IA é um usuário com credencial. Veja como dar identidade, permissão mínima, registro, aprovação humana e um botão de desligar a cada agente da empresa.",
    metaDescription:
      "Governança de agentes de IA na prática: identidade própria, permissão mínima, logs, aprovação humana, revogação rápida e o que a LGPD diz sobre decisão automatizada.",
    category: "Inteligência artificial",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    dateLabel: "5 dez. 2026",
    wordCount: 1285,
    keywords: [
      "governança de agentes de IA",
      "agentes de IA nas empresas",
      "identidade de agentes de IA",
      "segurança de agentes de IA",
      "excessive agency",
      "LGPD decisão automatizada",
    ],
    relatedSlugs: [
      "ia-util-vive-dentro-do-processo",
      "custo-de-ia-por-processo",
    ],
  },
  {
    slug: "pacote-malicioso-pypi-supply-chain",
    number: "09",
    title: "Pacote malicioso no PyPI: o ataque que roda só de abrir o Python",
    seoTitle: "Pacote malicioso no PyPI: o caso agent-framework e como se proteger",
    excerpt:
      "Como duas versões falsas de um pacote da Microsoft roubaram credenciais de nuvem sem precisar de import, como saber se você foi afetado e o que configurar para a próxima.",
    metaDescription:
      "Ataque ao agent-framework no PyPI: como o arquivo .pth executa código, o que foi roubado, como verificar e as defesas de supply chain com hash, atraso e Trusted Publishing.",
    category: "Segurança",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    dateLabel: "5 dez. 2026",
    wordCount: 1240,
    keywords: [
      "segurança da cadeia de suprimentos de software",
      "pacote malicioso PyPI",
      "supply chain attack",
      "agent-framework PyPI",
      "segurança de dependências",
      "Trusted Publishing",
    ],
    relatedSlugs: [
      "passkeys-login-sem-senha-b2b",
      "escala-e-uma-decisao-de-arquitetura",
    ],
  },
  {
    slug: "custo-de-ia-por-processo",
    number: "10",
    title: "Por que a conta de IA sobe mesmo com o token mais barato",
    seoTitle: "Custo de IA nas empresas: por que a conta sobe e como medir",
    excerpt:
      "O preço por token cai, mas agentes gastam muito mais tokens por tarefa. Veja de onde vem a conta, como medir custo por processo concluído e como reduzir sem piorar o resultado.",
    metaDescription:
      "Custo de IA para empresas: por que agentes multiplicam tokens, como calcular custo por processo concluído e como reduzir com lote, cache e o modelo certo por etapa.",
    category: "Inteligência artificial",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    dateLabel: "5 dez. 2026",
    wordCount: 1219,
    keywords: [
      "custo de IA para empresas",
      "custo de LLM",
      "FinOps para IA",
      "ROI de IA",
      "custo de agentes de IA",
      "prompt caching",
    ],
    relatedSlugs: [
      "automacao-de-processos-como-calcular-roi",
      "governanca-de-agentes-de-ia",
    ],
  },
  {
    slug: "passkeys-login-sem-senha-b2b",
    number: "11",
    title: "Passkeys: como implementar login sem senha em sistema B2B",
    seoTitle: "Passkeys: como implementar login sem senha em sistema B2B",
    excerpt:
      "Como funciona a passkey, por que ela derruba o phishing e como desenhar a recuperação de conta para não reabrir pela porta dos fundos o que o login fechou.",
    metaDescription:
      "Passkeys em sistema B2B: como funcionam, o que diz o NIST, recuperação de conta sem SMS e e-mail, conditional UI e bibliotecas para implementar no servidor.",
    category: "Segurança",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    dateLabel: "5 dez. 2026",
    wordCount: 1147,
    keywords: [
      "passkeys",
      "login sem senha",
      "autenticação sem senha empresa",
      "WebAuthn",
      "FIDO2",
      "MFA resistente a phishing",
    ],
    relatedSlugs: [
      "pacote-malicioso-pypi-supply-chain",
      "governanca-de-agentes-de-ia",
    ],
  },
];

export const blogPosts: BlogPost[] = rawBlogPosts.map((post) => ({
  ...post,
  readingTime: `${Math.max(1, Math.ceil(post.wordCount / 220))} min`,
}));

export const featuredBlogPosts = blogPosts
  .filter((post) => post.homeOrder)
  .sort((left, right) => (left.homeOrder ?? 99) - (right.homeOrder ?? 99));

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(post: BlogPost) {
  return post.relatedSlugs
    .map((slug) => getBlogPost(slug))
    .filter((related): related is BlogPost => Boolean(related));
}
