export type BlogImages = {
  hero: string;
  card: string;
  square: string;
  fourThree: string;
  alt: string;
};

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
  images: BlogImages;
  relatedSlugs: string[];
  homeOrder?: number;
};

type BlogPostInput = Omit<BlogPost, "readingTime">;

const rawBlogPosts: BlogPostInput[] = [
  {
    slug: "software-nao-comeca-no-codigo",
    number: "01",
    title: "Software não começa no código: como planejar um sistema sob medida",
    seoTitle: "Como planejar um sistema sob medida antes do código",
    excerpt:
      "Um guia prático para transformar um problema operacional em um sistema sob medida com objetivo, escopo, métricas e riscos claros.",
    metaDescription:
      "Aprenda a diagnosticar processos, medir o custo do problema, definir o MVP e planejar um sistema sob medida sem começar pela tecnologia.",
    category: "Produto & estratégia",
    publishedAt: "2026-07-31",
    updatedAt: "2026-07-31",
    dateLabel: "31 jul. 2026",
    wordCount: 2497,
    keywords: [
      "sistema sob medida",
      "desenvolvimento de software sob medida",
      "planejamento de software",
      "descoberta de produto",
      "mapeamento de processos",
      "escopo de MVP",
    ],
    images: {
      hero: "/blog/software-nao-comeca-no-codigo/cover-16x9.webp",
      card: "/blog/software-nao-comeca-no-codigo/cover-4x5.webp",
      square: "/blog/software-nao-comeca-no-codigo/cover-1x1.webp",
      fourThree: "/blog/software-nao-comeca-no-codigo/cover-4x3.webp",
      alt: "Camadas arquitetônicas convergem para um núcleo cobre, representando o diagnóstico anterior ao desenvolvimento de software",
    },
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
      "Como escolher um caso de uso, desenhar dados e controles, avaliar qualidade e levar inteligência artificial do piloto à operação.",
    metaDescription:
      "Veja como implementar IA na empresa: caso de uso, dados, arquitetura, human-in-the-loop, LGPD, segurança, avaliação e produção.",
    category: "Inteligência artificial",
    publishedAt: "2026-07-31",
    updatedAt: "2026-07-31",
    dateLabel: "31 jul. 2026",
    wordCount: 2430,
    keywords: [
      "inteligência artificial nas empresas",
      "como implementar inteligência artificial",
      "automação com IA",
      "projeto de IA",
      "IA generativa nas empresas",
      "governança de IA",
    ],
    images: {
      hero: "/blog/ia-util-vive-dentro-do-processo/cover-16x9.webp",
      card: "/blog/ia-util-vive-dentro-do-processo/cover-4x5.webp",
      square: "/blog/ia-util-vive-dentro-do-processo/cover-1x1.webp",
      fourThree: "/blog/ia-util-vive-dentro-do-processo/cover-4x3.webp",
      alt: "Filamentos de inteligência passam por camadas de validação e supervisão antes de acionar um processo operacional",
    },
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
    seoTitle: "Arquitetura escalável: como construir sistemas que crescem",
    excerpt:
      "Uma arquitetura cresce de forma saudável quando preserva clareza, confiabilidade, capacidade de mudança e viabilidade econômica.",
    metaDescription:
      "Entenda arquitetura escalável com modularidade, métricas, cache, filas, observabilidade, confiabilidade e controle de custos.",
    category: "Engenharia",
    publishedAt: "2026-07-31",
    updatedAt: "2026-07-31",
    dateLabel: "31 jul. 2026",
    wordCount: 2760,
    keywords: [
      "arquitetura escalável",
      "como escalar um sistema",
      "monólito modular",
      "microsserviços",
      "observabilidade de sistemas",
      "escalabilidade de software",
    ],
    images: {
      hero: "/blog/escala-e-uma-decisao-de-arquitetura/cover-16x9.webp",
      card: "/blog/escala-e-uma-decisao-de-arquitetura/cover-4x5.webp",
      square: "/blog/escala-e-uma-decisao-de-arquitetura/cover-1x1.webp",
      fourThree: "/blog/escala-e-uma-decisao-de-arquitetura/cover-4x3.webp",
      alt: "Núcleo modular em grafite expande conexões cobre para novos componentes sem perder sua estrutura central",
    },
    relatedSlugs: [
      "software-nao-comeca-no-codigo",
      "ia-util-vive-dentro-do-processo",
    ],
  },
  {
    slug: "software-sob-medida-ou-sistema-pronto",
    number: "04",
    title: "Software sob medida ou sistema pronto: como escolher sem desperdiçar investimento",
    seoTitle: "Software sob medida ou sistema pronto: como escolher",
    excerpt:
      "Compare SaaS, sistemas configuráveis, low-code e software próprio por estratégia, custo total, integração, dados e risco.",
    metaDescription:
      "Compare SaaS, sistemas configuráveis, low-code e software sob medida usando estratégia, TCO, integração, dados e segurança.",
    category: "Produto & estratégia",
    publishedAt: "2026-07-31",
    updatedAt: "2026-07-31",
    dateLabel: "31 jul. 2026",
    wordCount: 2894,
    keywords: [
      "software sob medida ou sistema pronto",
      "sistema pronto ou personalizado",
      "desenvolvimento de software sob medida",
      "SaaS ou sistema próprio",
      "custo total de software",
      "como escolher um sistema para empresa",
    ],
    images: {
      hero: "/blog/software-sob-medida-ou-sistema-pronto/cover-16x9.webp",
      card: "/blog/software-sob-medida-ou-sistema-pronto/cover-4x5.webp",
      square: "/blog/software-sob-medida-ou-sistema-pronto/cover-1x1.webp",
      fourThree: "/blog/software-sob-medida-ou-sistema-pronto/cover-4x3.webp",
      alt: "Dois caminhos tecnológicos, um padronizado e outro modular, encontram um núcleo de decisão em cobre",
    },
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
    seoTitle: "Automação de processos: como calcular o ROI",
    excerpt:
      "Mapeie o processo real, encontre gargalos, escolha o que automatizar e calcule economia, payback e ROI com transparência.",
    metaDescription:
      "Aprenda a mapear processos, encontrar gargalos, escolher o que automatizar e calcular economia, payback e ROI com premissas claras.",
    category: "Automação & estratégia",
    publishedAt: "2026-07-31",
    updatedAt: "2026-07-31",
    dateLabel: "31 jul. 2026",
    wordCount: 2565,
    keywords: [
      "automação de processos",
      "como automatizar processos",
      "mapeamento de processos",
      "gargalos operacionais",
      "ROI de automação",
      "cálculo de payback",
      "automação empresarial",
    ],
    images: {
      hero: "/blog/automacao-de-processos-como-calcular-roi/cover-16x9.webp",
      card: "/blog/automacao-de-processos-como-calcular-roi/cover-4x5.webp",
      square: "/blog/automacao-de-processos-como-calcular-roi/cover-1x1.webp",
      fourThree: "/blog/automacao-de-processos-como-calcular-roi/cover-4x3.webp",
      alt: "Etapas fragmentadas convergem por um núcleo cobre e seguem como fluxo operacional contínuo e mensurável",
    },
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
    seoTitle: "Domain-Driven Design (DDD): guia de arquitetura com Eric Evans",
    excerpt:
      "Um guia prático e rigoroso baseado na obra de Eric Evans para modelar softwares complexos usando Linguagem Ubíqua, Bounded Contexts, Agregados, Entidades e Arquitetura em Camadas.",
    metaDescription:
      "Entenda Domain-Driven Design (DDD) de Eric Evans: Linguagem Ubíqua, Contextos Delimitados, Agregados, Entidades, Objetos de Valor e Arquitetura em Camadas sem dogmas.",
    category: "Engenharia",
    publishedAt: "2026-08-03",
    updatedAt: "2026-08-03",
    dateLabel: "3 ago. 2026",
    wordCount: 2950,
    keywords: [
      "Domain-Driven Design",
      "DDD Eric Evans",
      "Linguagem Ubíqua",
      "Bounded Context",
      "Agregados e Entidades",
      "arquitetura de software",
      "modelagem de domínio",
    ],
    images: {
      hero: "/blog/ddd-domain-driven-design-arquitetura-e-software/cover-16x9.webp",
      card: "/blog/ddd-domain-driven-design-arquitetura-e-software/cover-4x5.webp",
      square: "/blog/ddd-domain-driven-design-arquitetura-e-software/cover-1x1.webp",
      fourThree: "/blog/ddd-domain-driven-design-arquitetura-e-software/cover-4x3.webp",
      alt: "Esquema geométrico em fundo escuro com anéis concêntricos e nós em cobre representando a modelagem de domínio com Domain-Driven Design",
    },
    relatedSlugs: [
      "escala-e-uma-decisao-de-arquitetura",
      "software-nao-comeca-no-codigo",
    ],
    homeOrder: 1,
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
