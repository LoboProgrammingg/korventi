import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { AUTHOR_PATH, authorProfile } from "@/data/author";
import { SITE_URL } from "@/data/site";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Artigos de Matheus Lobo Camara sobre software e IA",
  description:
    "Guias aprofundados de Matheus Lobo Camara sobre software sob medida, arquitetura, inteligência artificial e automação de processos.",
  keywords: [
    "Matheus Lobo Camara",
    "Matheus Lobo",
    "engenharia de software",
    "software sob medida",
    "arquitetura de sistemas",
    "inteligência artificial nas empresas",
    "automação de processos",
  ],
  authors: [{ name: authorProfile.name, url: `${SITE_URL}${AUTHOR_PATH}` }],
  creator: authorProfile.name,
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "Caderno Korventi — artigos de Matheus Lobo Camara",
    description:
      "Guias aprofundados sobre engenharia, produto, inteligência artificial e sistemas reais.",
    url: `${SITE_URL}/blog`,
    siteName: "Korventi Technologies",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: `${SITE_URL}${blogPosts[0].images.hero}`,
        width: 1536,
        height: 864,
        alt: blogPosts[0].images.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Caderno Korventi — artigos de Matheus Lobo Camara",
    description:
      "Guias aprofundados sobre software, arquitetura, IA e automação.",
    images: [`${SITE_URL}${blogPosts[0].images.hero}`],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": `${SITE_URL}/blog#blog`,
      name: "Caderno Korventi",
      url: `${SITE_URL}/blog`,
      inLanguage: "pt-BR",
      description:
        "Guias aprofundados sobre engenharia de software, produto, inteligência artificial e sistemas.",
      author: { "@id": `${SITE_URL}${AUTHOR_PATH}#person` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      blogPost: blogPosts.map((post) => ({
        "@type": "BlogPosting",
        "@id": `${SITE_URL}/blog/${post.slug}#article`,
        headline: post.title,
        description: post.metaDescription,
        url: `${SITE_URL}/blog/${post.slug}`,
        image: `${SITE_URL}${post.images.hero}`,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        wordCount: post.wordCount,
        author: { "@id": `${SITE_URL}${AUTHOR_PATH}#person` },
      })),
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}${AUTHOR_PATH}#person`,
      name: authorProfile.name,
      alternateName: authorProfile.alternateName,
      url: `${SITE_URL}${AUTHOR_PATH}`,
      sameAs: authorProfile.sameAs,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Início",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Caderno Korventi",
          item: `${SITE_URL}/blog`,
        },
      ],
    },
  ],
};

export default function BlogPage() {
  return (
    <div className="editorial-root">
      <a className="skip-link" href="#blog-content">Ir para o conteúdo</a>
      <SiteHeader />
      <main id="blog-content">
        <section id="blog-top" className="blog-landing-hero" aria-labelledby="blog-title">
          <div className="blog-landing-hero__grid" aria-hidden="true" />
          <p className="blog-landing-hero__word" aria-hidden="true">Caderno</p>
          <div className="blog-landing-hero__content page-shell">
            <div>
              <span>Caderno Korventi · 001</span>
              <h1 id="blog-title">Ideias antes<br />do código.</h1>
            </div>
            <p>
              Artigos de{" "}
              <Link className="blog-landing-hero__author" href={AUTHOR_PATH}>
                Matheus Lobo Camara
              </Link>{" "}
              sobre engenharia, produto e inteligência artificial a partir de
              sistemas reais.
            </p>
          </div>
        </section>

        <section className="blog-index" aria-labelledby="latest-title">
          <div className="blog-index__heading page-shell">
            <p>Publicações / {String(blogPosts.length).padStart(2, "0")}</p>
            <h2 id="latest-title">Leituras recentes</h2>
            <p>Clareza para decidir. Estrutura para construir.</p>
          </div>

          <div className="blog-index__list page-shell">
            {blogPosts.map((post) => (
              <article className="blog-index-card" key={post.slug}>
                <Link href={`/blog/${post.slug}`} aria-label={`Ler ${post.title}`}>
                  <span className="blog-index-card__number">{post.number}</span>
                  <div className="blog-index-card__media">
                    <Image src={post.images.card} alt={post.images.alt} fill sizes="(max-width: 899px) 92vw, 31vw" />
                  </div>
                  <div className="blog-index-card__copy">
                    <div className="blog-index-card__meta">
                      <span>{post.category} · {post.readingTime}</span>
                      <span>Por {authorProfile.name}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <div className="blog-index-card__foot">
                      <time dateTime={post.publishedAt}>{post.dateLabel}</time>
                      <span>Ler artigo ↗</span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter backToTopHref="#blog-top" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
