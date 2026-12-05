import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AUTHOR_PATH, authorProfile } from "@/data/author";
import { blogPosts } from "@/data/blog";
import { SITE_URL } from "@/data/site";

const AUTHOR_URL = `${SITE_URL}${AUTHOR_PATH}`;
const PERSON_ID = `${AUTHOR_URL}#person`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const metadata: Metadata = {
  title: "Matheus Lobo Camara — CTO e Software Engineer",
  description:
    "Conheça Matheus Lobo Camara, CTO e Software Engineer à frente da direção técnica da Korventi Technologies, com atuação em software, produto e inteligência artificial.",
  authors: [{ name: authorProfile.name, url: AUTHOR_URL }],
  creator: authorProfile.name,
  alternates: { canonical: AUTHOR_URL },
  keywords: [
    "Matheus Lobo Camara",
    "Matheus Lobo",
    "CTO",
    "Software Engineer",
    "engenharia de software",
    "inteligência artificial",
    "Korventi Technologies",
  ],
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: AUTHOR_URL,
    title: "Matheus Lobo Camara — CTO e Software Engineer",
    description:
      "Direção técnica, engenharia, produto e inteligência artificial na Korventi Technologies.",
    firstName: "Matheus",
    lastName: "Lobo Camara",
    username: "matheuslobo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Matheus Lobo Camara — CTO e Software Engineer",
    description:
      "Direção técnica, engenharia, produto e inteligência artificial na Korventi Technologies.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${AUTHOR_URL}#webpage`,
      url: AUTHOR_URL,
      name: "Matheus Lobo Camara — CTO e Software Engineer",
      description:
        "Perfil profissional de Matheus Lobo Camara, CTO e Software Engineer à frente da direção técnica da Korventi Technologies.",
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: authorProfile.name,
      alternateName: authorProfile.alternateName,
      url: AUTHOR_URL,
      jobTitle: "CTO e Software Engineer",
      description:
        "Responsável pela direção técnica da Korventi Technologies, com atuação em engenharia, produto e inteligência artificial.",
      worksFor: { "@id": ORGANIZATION_ID },
      sameAs: authorProfile.sameAs,
      knowsAbout: authorProfile.knowsAbout,
    },
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Korventi Technologies",
      url: SITE_URL,
      founder: { "@id": PERSON_ID },
    },
  ],
};

export default function MatheusLoboPage() {
  return (
    <div className="editorial-root article-page">
      <a className="skip-link" href="#author-content">
        Ir para o perfil
      </a>
      <SiteHeader />
      <main id="author-content">
        <section
          id="author-top"
          className="blog-landing-hero"
          aria-labelledby="author-title"
        >
          <div className="blog-landing-hero__grid" aria-hidden="true" />
          <p className="blog-landing-hero__word" aria-hidden="true">
            Matheus
          </p>
          <div className="blog-landing-hero__content page-shell">
            <div>
              <span>Autor · CTO · Software Engineer</span>
              <h1 id="author-title">
                Matheus
                <br />
                Lobo.
              </h1>
            </div>
            <p>
              À frente da direção técnica da Korventi Technologies, Matheus
              conecta engenharia, produto e inteligência artificial para
              construir sistemas orientados ao contexto do negócio.
            </p>
          </div>
        </section>

        <article className="author-profile" aria-labelledby="profile-heading">
          <div className="article-body page-shell">
            <aside aria-label="Informações profissionais">
              <span>Nome</span>
              <p>{authorProfile.name}</p>
              <span>Atuação</span>
              <p>{authorProfile.role}</p>
              <Link href="/#matheus">Perfil na Korventi ↗</Link>
              <a
                href={authorProfile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                href={authorProfile.links.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href={authorProfile.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram ↗
              </a>
            </aside>

            <div className="article-prose">
              <section>
                <h2 id="profile-heading">Direção técnica com contexto</h2>
                <p>
                  Matheus Lobo Camara é apresentado no portfólio público da
                  Korventi Technologies como CTO e Software Engineer,
                  responsável por sua direção técnica.
                </p>
                <p>
                  Seu trabalho parte do entendimento do processo e do objetivo
                  de negócio para orientar decisões de produto, arquitetura,
                  desenvolvimento de software, inteligência artificial e
                  automação.
                </p>
              </section>

              <section>
                <h2>Experiência em sistemas reais</h2>
                <p>
                  O portfólio publicado pela Korventi reúne iniciativas em
                  logística, fornecimento de peças para máquinas pesadas,
                  governo, educação mobile, fintech, atendimento com IA e
                  gestão pública. Matheus aparece como CTO da WebFrete e da KR
                  Mecânica, além de conduzir a direção técnica da Korventi.
                </p>
                <p>
                  Essa diversidade sustenta uma visão prática: tecnologia não
                  existe isolada. Ela precisa conviver com pessoas, regras,
                  dados, integrações, restrições operacionais e evolução
                  contínua.
                </p>
              </section>

              <section>
                <h2>Autor do Caderno Korventi</h2>
                <p>
                  Matheus Lobo Camara assina os artigos do Caderno Korventi,
                  com análises sobre planejamento de software, arquitetura,
                  inteligência artificial, automação e decisões de produto que
                  antecedem o código.
                </p>
                <p>
                  Cada publicação transforma experiência técnica em critérios
                  claros para diagnosticar problemas, avaliar alternativas e
                  construir soluções que possam continuar evoluindo.
                </p>
              </section>
            </div>
          </div>
        </article>

        <section className="author-publications" aria-labelledby="author-publications-title">
          <div className="author-publications__heading page-shell">
            <span>Autoria / {String(blogPosts.length).padStart(2, "0")}</span>
            <h2 id="author-publications-title">Artigos por Matheus Lobo Camara</h2>
            <p>
              Guias aprofundados para diagnosticar, decidir e construir
              tecnologia a partir do contexto real.
            </p>
          </div>
          <div className="author-publications__list page-shell">
            {blogPosts.map((post) => (
              <Link href={`/blog/${post.slug}`} key={post.slug}>
                <span>{post.number}</span>
                <div>
                  <small>{post.category} · {post.readingTime}</small>
                  <h3>{post.title}</h3>
                </div>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="article-next" aria-labelledby="author-articles-title">
          <Link href="/blog" className="page-shell">
            <span>
              Artigos por Matheus / {String(blogPosts.length).padStart(2, "0")}
            </span>
            <h2 id="author-articles-title">Ler o Caderno Korventi</h2>
            <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </main>
      <SiteFooter backToTopHref="#author-top" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
