import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleContent, QuickAnswer } from "@/components/article-content";
import { ArticleCover } from "@/components/blog/article-cover";
import { ShareButton, TocTracker } from "@/components/blog/article-tools";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AUTHOR_PATH, authorProfile } from "@/data/author";
import { blogPosts, getBlogPost, getRelatedBlogPosts } from "@/data/blog";
import { loadPreparedArticle } from "@/lib/blog-content";
import {
  absoluteUrl,
  BLOG_ID,
  breadcrumbSchema,
  jsonLd,
  ORGANIZATION_ID,
  organizationSchema,
  PERSON_ID,
  personSchema,
} from "@/lib/schema";
import "../blog.css";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

const longDate = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const formatDate = (iso: string) => longDate.format(new Date(`${iso}T00:00:00Z`));

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const canonical = absoluteUrl(`/blog/${post.slug}`);
  const authorUrl = absoluteUrl(AUTHOR_PATH);

  return {
    // seoTitles are written to ~55 characters; the site suffix would push them past what results show
    title: { absolute: post.seoTitle },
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
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      title: post.seoTitle,
      description: post.metaDescription,
      url: canonical,
      siteName: authorProfile.company,
      locale: "pt_BR",
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [authorUrl],
      section: post.category,
      tags: post.keywords,
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.metaDescription,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const article = loadPreparedArticle(post);
  const relatedPosts = getRelatedBlogPosts(post);
  const canonical = absoluteUrl(`/blog/${post.slug}`);

  const structuredData = jsonLd([
    {
      "@type": "BlogPosting",
      "@id": `${canonical}#article`,
      headline: post.title,
      alternativeHeadline: post.seoTitle,
      description: post.metaDescription,
      abstract: post.excerpt,
      url: canonical,
      mainEntityOfPage: canonical,
      image: `${canonical}/opengraph-image`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      inLanguage: "pt-BR",
      articleSection: post.category,
      keywords: post.keywords,
      wordCount: article.wordCount,
      author: { "@id": PERSON_ID },
      publisher: { "@id": ORGANIZATION_ID },
      isPartOf: { "@id": BLOG_ID },
    },
    personSchema,
    organizationSchema,
    breadcrumbSchema([
      { name: "Início", path: "/" },
      { name: "Caderno Korventi", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
  ]);

  return (
    <div className="reading">
      <a className="skip-link" href="#artigo">
        Ir para o artigo
      </a>
      <SiteHeader />
      <main id="topo">
        <article>
          <header className="rd-head page-shell">
            <nav className="rd-crumbs" aria-label="Navegação estrutural">
              <Link href="/">Início</Link>
              <span aria-hidden="true">/</span>
              <Link href="/blog">Caderno</Link>
              <span aria-hidden="true">/</span>
              <span>{post.category}</span>
            </nav>

            <p className="rd-meta">
              <span>{post.category}</span>
              <span>{post.readingTime} de leitura</span>
            </p>
            <h1>{post.title}</h1>
            <p className="rd-dek">{post.excerpt}</p>

            <div className="rd-byline">
              <Image
                className="rd-byline__photo"
                src={authorProfile.photo}
                alt=""
                width={56}
                height={56}
                sizes="56px"
              />
              <div className="rd-byline__who">
                <span>Por</span>
                <Link href={AUTHOR_PATH} rel="author">
                  {authorProfile.name}
                </Link>
                <small>
                  {authorProfile.role} · {authorProfile.company}
                </small>
              </div>
              <dl className="rd-dates">
                <div>
                  <dt>Publicado</dt>
                  <dd>
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  </dd>
                </div>
                <div>
                  <dt>Atualizado</dt>
                  <dd>
                    <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                  </dd>
                </div>
              </dl>
              <ShareButton title={post.title} />
            </div>
          </header>

          <div className="rd-cover page-shell">
            <ArticleCover post={post} />
          </div>

          <div className="rd-layout page-shell">
            <aside className="rd-aside">
              <nav className="rd-toc" aria-label="Sumário do artigo">
                <p>Neste artigo</p>
                <ol>
                  {article.toc.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} data-toc-link>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div className="rd-main" id="artigo">
              <QuickAnswer post={post} article={article} />
              <details className="rd-toc-mobile">
                <summary>Neste artigo</summary>
                <ol>
                  {article.toc.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>{item.label}</a>
                    </li>
                  ))}
                </ol>
              </details>
              <ArticleContent post={post} article={article} />
            </div>
          </div>
        </article>

        {relatedPosts.length > 0 && (
          <section className="rd-related" aria-labelledby="rd-related-title">
            <div className="page-shell">
              <h2 id="rd-related-title">Leia também</h2>
              <div className="rd-related__grid">
                {relatedPosts.map((related) => (
                  <Link className="post-card" href={`/blog/${related.slug}`} key={related.slug}>
                    <ArticleCover post={related} size="card" />
                    <span className="post-card__meta">
                      {related.category} · {related.readingTime}
                    </span>
                    <h3>{related.title}</h3>
                    <p>{related.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter backToTopHref="#topo" />
      <TocTracker />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
    </div>
  );
}
