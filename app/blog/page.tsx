import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AuthorCard } from "@/components/article-content";
import { ArticleCover } from "@/components/blog/article-cover";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AUTHOR_PATH, authorProfile } from "@/data/author";
import { blogPosts } from "@/data/blog";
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
import "./blog.css";

const TITLE = `Caderno Korventi — artigos de ${authorProfile.name}`;
const DESCRIPTION = `Guias de ${authorProfile.name}, CTO da Korventi, sobre software sob medida, arquitetura, inteligência artificial e automação de processos.`;

export const metadata: Metadata = {
  title: { absolute: `Artigos de ${authorProfile.name} sobre software e IA` },
  description: DESCRIPTION,
  keywords: [
    authorProfile.name,
    ...authorProfile.alternateName,
    "engenharia de software",
    "software sob medida",
    "arquitetura de sistemas",
    "inteligência artificial nas empresas",
    "automação de processos",
  ],
  authors: [{ name: authorProfile.name, url: absoluteUrl(AUTHOR_PATH) }],
  creator: authorProfile.name,
  alternates: { canonical: absoluteUrl("/blog") },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl("/blog"),
    siteName: authorProfile.company,
    locale: "pt_BR",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/opengraph-image"] },
};

const dateLabel = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const formatDate = (iso: string) => dateLabel.format(new Date(`${iso}T00:00:00Z`));

const structuredData = jsonLd([
  {
    "@type": "Blog",
    "@id": BLOG_ID,
    name: "Caderno Korventi",
    url: absoluteUrl("/blog"),
    inLanguage: "pt-BR",
    description: DESCRIPTION,
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORGANIZATION_ID },
    blogPost: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      "@id": absoluteUrl(`/blog/${post.slug}#article`),
      headline: post.title,
      description: post.metaDescription,
      url: absoluteUrl(`/blog/${post.slug}`),
      image: absoluteUrl(`/blog/${post.slug}/opengraph-image`),
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: { "@id": PERSON_ID },
    })),
  },
  personSchema,
  organizationSchema,
  breadcrumbSchema([
    { name: "Início", path: "/" },
    { name: "Caderno Korventi", path: "/blog" },
  ]),
]);

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="reading">
      <a className="skip-link" href="#artigos">
        Ir para os artigos
      </a>
      <SiteHeader />
      <main id="topo">
        <header className="bl-head page-shell">
          <p className="rd-kicker">Caderno Korventi</p>
          <h1>Ideias antes do código.</h1>
          <div className="bl-head__intro">
            <p>
              Guias sobre software sob medida, arquitetura, inteligência artificial e automação, escritos a
              partir de sistemas reais em operação.
            </p>
            <Link className="bl-author" href={AUTHOR_PATH} rel="author">
              <Image src={authorProfile.photo} alt="" width={64} height={64} sizes="64px" />
              <span>
                <strong>{authorProfile.name}</strong>
                <small>
                  {authorProfile.role} · {authorProfile.company}
                </small>
              </span>
            </Link>
          </div>
        </header>

        <section id="artigos" className="page-shell" aria-label="Artigos">
          <Link className="bl-featured" href={`/blog/${featured.slug}`}>
            <ArticleCover post={featured} size="card" />
            <div className="bl-featured__copy">
              <span className="post-card__meta">
                Destaque · {featured.category} · {featured.readingTime}
              </span>
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <time dateTime={featured.updatedAt}>Atualizado em {formatDate(featured.updatedAt)}</time>
            </div>
          </Link>

          <div className="bl-grid">
            {rest.map((post) => (
              <Link className="post-card" href={`/blog/${post.slug}`} key={post.slug}>
                <ArticleCover post={post} size="card" />
                <span className="post-card__meta">
                  {post.category} · {post.readingTime}
                </span>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <time dateTime={post.updatedAt}>Atualizado em {formatDate(post.updatedAt)}</time>
              </Link>
            ))}
          </div>
        </section>

        <div className="page-shell bl-about">
          <AuthorCard heading="Quem escreve" />
        </div>
      </main>
      <SiteFooter backToTopHref="#topo" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
    </div>
  );
}
