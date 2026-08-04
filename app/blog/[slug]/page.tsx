import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleContent } from "@/components/article-content";
import { ArticleExperience } from "@/components/article-experience";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AUTHOR_PATH, authorProfile } from "@/data/author";
import {
  blogPosts,
  getBlogPost,
  getRelatedBlogPosts,
} from "@/data/blog";
import { SITE_URL } from "@/data/site";
import { loadPreparedArticle } from "@/lib/blog-content";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const canonical = absoluteUrl(`/blog/${post.slug}`);
  const authorUrl = absoluteUrl(AUTHOR_PATH);

  return {
    title: post.seoTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    authors: [{ name: authorProfile.name, url: authorUrl }],
    creator: authorProfile.name,
    publisher: authorProfile.company,
    category: post.category,
    alternates: { canonical },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: post.seoTitle,
      description: post.metaDescription,
      url: canonical,
      siteName: "Korventi Technologies",
      locale: "pt_BR",
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [authorUrl],
      section: post.category,
      tags: post.keywords,
      images: [
        {
          url: absoluteUrl(post.images.hero),
          width: 1536,
          height: 864,
          alt: post.images.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.metaDescription,
      images: [{ url: absoluteUrl(post.images.hero), alt: post.images.alt }],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const article = loadPreparedArticle(post);
  const relatedPosts = getRelatedBlogPosts(post);
  const currentIndex = blogPosts.findIndex((item) => item.slug === post.slug);
  const nextPost = blogPosts[(currentIndex + 1) % blogPosts.length];
  const canonical = absoluteUrl(`/blog/${post.slug}`);
  const authorId = `${absoluteUrl(AUTHOR_PATH)}#person`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${canonical}#article`,
        headline: post.title,
        alternativeHeadline: post.seoTitle,
        description: post.metaDescription,
        image: [
          absoluteUrl(post.images.square),
          absoluteUrl(post.images.fourThree),
          absoluteUrl(post.images.hero),
        ],
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        inLanguage: "pt-BR",
        wordCount: article.wordCount,
        keywords: post.keywords.join(", "),
        articleSection: post.category,
        mainEntityOfPage: { "@id": canonical },
        author: {
          "@type": "Person",
          "@id": authorId,
          name: authorProfile.name,
          alternateName: authorProfile.alternateName,
          url: absoluteUrl(AUTHOR_PATH),
          sameAs: authorProfile.sameAs,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: authorProfile.company,
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: absoluteUrl("/brand/korventi-monogram-copper.webp"),
            width: 471,
            height: 459,
          },
        },
        isPartOf: {
          "@type": "Blog",
          "@id": `${SITE_URL}/blog#blog`,
          name: "Caderno Korventi",
          url: `${SITE_URL}/blog`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumbs`,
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
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: canonical,
          },
        ],
      },
      ...(article.faqs.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${canonical}#faq`,
              mainEntity: article.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="editorial-root article-page">
      <a className="skip-link" href="#article-copy">
        Ir para o artigo
      </a>
      <SiteHeader />
      <main id="article-content">
        <article>
          <header id="article-top" className="article-hero">
            <ArticleExperience title={post.title} />
            <div className="article-hero__content page-shell">
              <nav className="article-breadcrumb" aria-label="Navegação estrutural">
                <Link href="/">Início</Link>
                <span aria-hidden="true">/</span>
                <Link href="/blog">Caderno</Link>
                <span aria-hidden="true">/</span>
                <span>{post.number}</span>
              </nav>

              <div className="article-hero__meta">
                <span>{post.number}</span>
                <span>{post.category}</span>
                <span>{post.readingTime} de leitura</span>
              </div>

              <h1>{post.title}</h1>

              <div className="article-hero__summary">
                <Link className="article-hero__byline" href={AUTHOR_PATH}>
                  <span>Por</span>
                  <strong>{authorProfile.name}</strong>
                  <small>{authorProfile.role}</small>
                </Link>
                <p>{post.excerpt}</p>
              </div>
            </div>

            <figure className="article-hero__media">
              <Image
                src={post.images.hero}
                alt={post.images.alt}
                fill
                priority
                sizes="100vw"
              />
              <figcaption>
                <span>Imagem editorial / Korventi</span>
                <span>{post.category}</span>
              </figcaption>
            </figure>
          </header>

          <div className="article-body page-shell" data-article-root>
            <aside className="article-sidebar" aria-label="Informações e sumário">
              <div className="article-sidebar__facts">
                <span>Publicado</span>
                <time dateTime={post.publishedAt}>{post.dateLabel}</time>
                <span>Autoria</span>
                <Link href={AUTHOR_PATH}>{authorProfile.name}</Link>
                <span>Extensão</span>
                <p>{article.wordCount.toLocaleString("pt-BR")} palavras</p>
              </div>

              <nav className="article-toc" aria-label="Sumário do artigo">
                <span>Neste guia</span>
                <ol>
                  {article.toc.map((item, index) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} data-toc-link>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div className="article-reading">
              <details className="article-toc-mobile">
                <summary>Sumário deste guia</summary>
                <ol>
                  {article.toc.map((item, index) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
              <div id="article-copy">
                <ArticleContent post={post} article={article} />
              </div>
            </div>
          </div>
        </article>

        <section className="article-related" aria-labelledby="related-title">
          <div className="page-shell">
            <div className="article-related__heading">
              <span>Continue a investigação</span>
              <h2 id="related-title">Leituras relacionadas</h2>
            </div>
            <div className="article-related__grid">
              {relatedPosts.map((related) => (
                <Link href={`/blog/${related.slug}`} key={related.slug}>
                  <div className="article-related__media">
                    <Image
                      src={related.images.fourThree}
                      alt={related.images.alt}
                      fill
                      sizes="(max-width: 760px) 100vw, 50vw"
                    />
                  </div>
                  <span>{related.category} · {related.readingTime}</span>
                  <h3>{related.title}</h3>
                  <p>Por {authorProfile.name}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="article-next" aria-labelledby="next-article-title">
          <Link href={`/blog/${nextPost.slug}`} className="page-shell">
            <span>Próxima leitura / {nextPost.number}</span>
            <h2 id="next-article-title">{nextPost.title}</h2>
            <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </main>
      <SiteFooter backToTopHref="#article-top" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
