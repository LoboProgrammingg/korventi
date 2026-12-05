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
