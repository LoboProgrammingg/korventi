import { Children, isValidElement, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { Diagram } from "@/components/diagram";
import { RoiCalculator } from "@/components/roi-calculator";
import { authorProfile } from "@/data/author";
import type { BlogPost } from "@/data/blog";
import { articleDiagrams } from "@/data/diagrams";
import { slugifyHeading, type PreparedArticle } from "@/lib/blog-content";

function getPlainText(value: ReactNode): string {
  return Children.toArray(value)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      if (isValidElement<{ children?: ReactNode }>(child)) return getPlainText(child.props.children);
      return "";
    })
    .join("");
}

function Heading({ level, children }: { level: 2 | 3; children: ReactNode }) {
  const label = getPlainText(children).trim();
  const id = slugifyHeading(label);
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <Tag id={id} className={`rd-h${level}`}>
      {children}
      <a className="rd-anchor" href={`#${id}`} aria-label={`Link direto para “${label}”`}>
        #
      </a>
    </Tag>
  );
}

function ArticleFigure({ slug, index }: { slug: string; index: number }) {
  const spec = articleDiagrams[slug]?.[index - 1];
  if (!spec) return null;
  return (
    <figure className="rd-figure" id={`figura-${index}`}>
      <Diagram spec={spec} />
      <figcaption>
        <span>Figura {index}</span>
        <strong>{spec.title}</strong>
        {spec.caption}
      </figcaption>
    </figure>
  );
}

function markdownComponents(post: BlogPost): Components {
  return {
    h2: ({ children }) => <Heading level={2}>{children}</Heading>,
    h3: ({ children }) => <Heading level={3}>{children}</Heading>,
    p: ({ children }) => {
      const token = getPlainText(children).trim();
      const diagram = token.match(/^\{\{diagram:(\d+)\}\}$/);
      if (diagram) return <ArticleFigure slug={post.slug} index={Number(diagram[1])} />;
      if (token === "{{calculator}}") return <RoiCalculator />;
      return <p>{children}</p>;
    },
    a: ({ href = "", children }) => {
      if (/^https?:\/\//i.test(href)) {
        return (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {children}
            <span className="sr-only"> (abre em uma nova aba)</span>
          </a>
        );
      }
      if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
      return <a href={href}>{children}</a>;
    },
    blockquote: ({ children }) => <blockquote className="rd-quote">{children}</blockquote>,
    table: ({ children }) => (
      <div className="rd-table" tabIndex={0} role="region" aria-label="Tabela do artigo">
        <table>{children}</table>
      </div>
    ),
    th: ({ children }) => <th scope="col">{children}</th>,
    hr: () => <hr className="rd-rule" />,
  };
}

export function QuickAnswer({ post, article }: { post: BlogPost; article: PreparedArticle }) {
  if (!article.quickAnswer) return null;
  return (
    <section className="rd-answer" aria-labelledby="resposta-rapida">
      <h2 id="resposta-rapida">Resposta rápida</h2>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents(post)}>
        {article.quickAnswer}
      </ReactMarkdown>
    </section>
  );
}

export function AuthorCard({ heading = "Sobre o autor" }: { heading?: string }) {
  return (
    <section className="rd-author" aria-labelledby="rd-author-name">
      <Image
        className="rd-author__photo"
        src={authorProfile.photo}
        alt={authorProfile.name}
        width={112}
        height={140}
        sizes="112px"
      />
      <div>
        <span className="rd-kicker">{heading}</span>
        <h2 id="rd-author-name">
          <Link href={authorProfile.path}>{authorProfile.name}</Link>
        </h2>
        <p className="rd-author__role">
          {authorProfile.role} · {authorProfile.company}
        </p>
        <p>{authorProfile.shortBio}</p>
        <nav className="rd-author__links" aria-label={`Perfis de ${authorProfile.name}`}>
          <a href={authorProfile.links.linkedin} target="_blank" rel="noopener noreferrer me">LinkedIn</a>
          <a href={authorProfile.links.github} target="_blank" rel="noopener noreferrer me">GitHub</a>
          <a href={authorProfile.links.instagram} target="_blank" rel="noopener noreferrer me">Instagram</a>
        </nav>
      </div>
    </section>
  );
}

export function ArticleContent({ post, article }: { post: BlogPost; article: PreparedArticle }) {
  const components = markdownComponents(post);
  return (
    <>
      <div className="rd-prose">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
          {article.main}
        </ReactMarkdown>
      </div>

      <AuthorCard />

      <aside className="rd-cta" aria-labelledby="rd-cta-title">
        <h2 id="rd-cta-title">Quer aplicar isso no seu negócio?</h2>
        <p>
          A Korventi parte do seu processo para definir o que vale construir, com {authorProfile.name} na
          direção técnica.
        </p>
        <Link className="rd-button" href="/#contato">
          Conversar sobre um projeto
        </Link>
      </aside>

      {article.references && (
        <section className="rd-sources" aria-label="Fontes e referências do artigo">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
            {article.references}
          </ReactMarkdown>
        </section>
      )}
    </>
  );
}
