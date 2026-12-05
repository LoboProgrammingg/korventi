import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArticleCover } from "@/components/blog/article-cover";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AUTHOR_PATH, authorProfile } from "@/data/author";
import { blogPosts } from "@/data/blog";
import { projects, WHATSAPP_URL } from "@/data/site";
import { absoluteUrl, breadcrumbSchema, jsonLd, organizationSchema, PERSON_ID, personSchema, WEBSITE_ID } from "@/lib/schema";
import "../../blog/blog.css";

const AUTHOR_URL = absoluteUrl(AUTHOR_PATH);
const TITLE = `${authorProfile.name} — ${authorProfile.role}`;
const DESCRIPTION = `${authorProfile.name}, ${authorProfile.role}, conduz a direção técnica da ${authorProfile.company} em ${authorProfile.location.city}-${authorProfile.location.region}: software, arquitetura, IA e automação.`;
const [firstName, ...lastNames] = authorProfile.name.split(" ");

/* Where he leads as CTO comes from the same portfolio data the home shows. */
const ctoProjects = projects.filter((project) => project.role === "CTO");

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  authors: [{ name: authorProfile.name, url: AUTHOR_URL }],
  creator: authorProfile.name,
  alternates: { canonical: AUTHOR_URL },
  keywords: [authorProfile.name, ...authorProfile.alternateName, "CTO", "Software Engineer", authorProfile.company, authorProfile.location.city],
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: AUTHOR_URL,
    title: TITLE,
    description: DESCRIPTION,
    firstName,
    lastName: lastNames.join(" "),
    images: [{ url: absoluteUrl(authorProfile.photo), alt: authorProfile.name }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [absoluteUrl(authorProfile.photo)] },
};

const structuredData = jsonLd([
  {
    "@type": "ProfilePage",
    "@id": `${AUTHOR_URL}#webpage`,
    url: AUTHOR_URL,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: "pt-BR",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
    hasPart: blogPosts.map((post) => ({ "@id": absoluteUrl(`/blog/${post.slug}#article`) })),
  },
  personSchema,
  organizationSchema,
  breadcrumbSchema([
    { name: "Início", path: "/" },
    { name: authorProfile.name, path: AUTHOR_PATH },
  ]),
]);

export default function AuthorPage() {
  return (
    <div className="reading">
      <a className="skip-link" href="#perfil">
        Ir para o perfil
      </a>
      <SiteHeader />
      <main id="topo">
        <header className="au-head page-shell" id="perfil">
          <div className="au-head__copy">
            <p className="rd-kicker">Autor · {authorProfile.company}</p>
            <h1>
              <span>{firstName}</span> <span>{lastNames.join(" ")}</span>
            </h1>
            <p className="au-head__role">
              {authorProfile.role} · {authorProfile.location.city}, {authorProfile.location.region}
            </p>
            <p className="au-head__bio">{authorProfile.bio}</p>
            <nav className="au-links" aria-label={`Perfis de ${authorProfile.name}`}>
              <a href={authorProfile.links.linkedin} target="_blank" rel="noopener noreferrer me">LinkedIn</a>
              <a href={authorProfile.links.github} target="_blank" rel="noopener noreferrer me">GitHub</a>
              <a href={authorProfile.links.instagram} target="_blank" rel="noopener noreferrer me">Instagram</a>
              <a className="rd-button" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Falar com {firstName}</a>
            </nav>
          </div>
          <div className="au-head__photo">
            <Image src={authorProfile.photo} alt={`${authorProfile.name}, ${authorProfile.role}`} fill priority sizes="(max-width: 899px) 100vw, 40vw" />
          </div>
        </header>

        <section className="au-section page-shell" aria-labelledby="au-about">
          <h2 id="au-about" className="rd-kicker">Sobre</h2>
          <div className="au-about">
            {authorProfile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="au-section page-shell" aria-labelledby="au-cto">
          <h2 id="au-cto" className="rd-kicker">Onde é CTO</h2>
          <ul className="au-projects">
            {ctoProjects.map((project) => (
              <li key={project.title}>
                <span className="post-card__meta">{project.category}</span>
                <h3>
                  {project.href ? (
                    <a href={project.href} target="_blank" rel="noopener noreferrer">
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>
                <p>{project.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="au-section page-shell" aria-labelledby="au-topics">
          <h2 id="au-topics" className="rd-kicker">Áreas de atuação</h2>
          <ul className="au-topics">
            {authorProfile.knowsAbout.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </section>

        <section className="au-section page-shell" aria-labelledby="au-posts">
          <h2 id="au-posts" className="rd-kicker">
            Artigos de {authorProfile.name}
          </h2>
          <div className="bl-grid">
            {blogPosts.map((post) => (
              <Link className="post-card" href={`/blog/${post.slug}`} key={post.slug}>
                <ArticleCover post={post} size="card" />
                <span className="post-card__meta">
                  {post.category} · {post.readingTime}
                </span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter backToTopHref="#topo" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
    </div>
  );
}
