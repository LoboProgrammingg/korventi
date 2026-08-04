import { Children, isValidElement, type ReactNode } from "react";
import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArticleDiagram } from "@/components/article-diagrams";
import { RoiCalculator } from "@/components/roi-calculator";
import { authorProfile } from "@/data/author";
import type { BlogPost } from "@/data/blog";
import {
  slugifyHeading,
  type PreparedArticle,
} from "@/lib/blog-content";

type ArticleContentProps = {
  post: BlogPost;
  article: PreparedArticle;
};

function getPlainText(value: ReactNode): string {
  return Children.toArray(value)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") {
        return String(child);
      }

      if (isValidElement<{ children?: ReactNode }>(child)) {
        return getPlainText(child.props.children);
      }

      return "";
    })
    .join("");
}

function HeadingLink({
  id,
  label,
}: {
  id: string;
  label: string;
}) {
  return (
    <a
      className="article-heading__anchor"
      href={`#${id}`}
      aria-label={`Link direto para “${label}”`}
    >
      <span aria-hidden="true">#</span>
    </a>
  );
}

function createMarkdownComponents(post: BlogPost): Components {
  return {
    h2: ({ children }) => {
      const label = getPlainText(children).trim();
      const id = slugifyHeading(label);

      return (
        <h2
          id={id}
          className="article-heading article-heading--level-2"
          data-article-heading
        >
          <span>{children}</span>
          <HeadingLink id={id} label={label} />
        </h2>
      );
    },
    h3: ({ children }) => {
      const label = getPlainText(children).trim();
      const id = slugifyHeading(label);

      return (
        <h3
          id={id}
          className="article-heading article-heading--level-3"
          data-article-heading
        >
          <span>{children}</span>
          <HeadingLink id={id} label={label} />
        </h3>
      );
    },
    p: ({ children }) => {
      const token = getPlainText(children).trim();
      const diagram = token.match(/^\{\{diagram:(\d+)\}\}$/);

      if (diagram) {
        return <ArticleDiagram slug={post.slug} index={Number(diagram[1])} />;
      }

      if (token === "{{calculator}}") {
        return <RoiCalculator />;
      }

      return <p>{children}</p>;
    },
    a: ({ href = "", children }) => {
      const isExternal = /^https?:\/\//i.test(href);

      if (isExternal) {
        return (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {children}
            <span className="article-link__external" aria-hidden="true">
              ↗
            </span>
            <span className="sr-only"> (abre em uma nova aba)</span>
          </a>
        );
      }

      if (href.startsWith("/")) {
        return <Link href={href}>{children}</Link>;
      }

      return <a href={href}>{children}</a>;
    },
    blockquote: ({ children }) => (
      <blockquote className="article-callout">{children}</blockquote>
    ),
    ul: ({ children }) => <ul className="article-list">{children}</ul>,
    ol: ({ children }) => (
      <ol className="article-list article-list--ordered">{children}</ol>
    ),
    li: ({ children }) => <li>{children}</li>,
    table: ({ children }) => (
      <div className="article-table" tabIndex={0} role="region" aria-label="Tabela do artigo">
        <table>{children}</table>
      </div>
    ),
    thead: ({ children }) => <thead>{children}</thead>,
    tbody: ({ children }) => <tbody>{children}</tbody>,
    tr: ({ children }) => <tr>{children}</tr>,
    th: ({ children }) => <th scope="col">{children}</th>,
    td: ({ children }) => <td>{children}</td>,
    pre: ({ children }) => <pre className="article-code-block">{children}</pre>,
    code: ({ className, children }) => (
      <code className={className}>{children}</code>
    ),
    hr: () => <hr className="article-divider" />,
  };
}

function ArticleCta({ post }: { post: BlogPost }) {
  return (
    <section className="article-cta" aria-labelledby="article-cta-title">
      <span>Do conteúdo ao contexto real</span>
      <h2 id="article-cta-title">Sua decisão precisa de evidência, não de promessa.</h2>
      <p>
        Quer aplicar os princípios de {post.category.toLocaleLowerCase("pt-BR")} ao
        seu negócio? A Korventi ajuda a transformar processo, restrição e objetivo
        em uma direção técnica mensurável.
      </p>
      <Link href="/#contato">
        Conversar sobre um projeto
        <span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
}

function AuthorBox() {
  return (
    <section className="article-author" aria-labelledby="article-author-name">
      <div className="article-author__identity">
        <span>Sobre o autor</span>
        <h2 id="article-author-name">
          <Link href={authorProfile.path}>{authorProfile.name}</Link>
        </h2>
        <p>{authorProfile.shortBio}</p>
      </div>
      <nav className="article-author__links" aria-label={`Redes de ${authorProfile.name}`}>
        <a href={authorProfile.links.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
        <a href={authorProfile.links.github} target="_blank" rel="noopener noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
        <a href={authorProfile.links.instagram} target="_blank" rel="noopener noreferrer">
          Instagram <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </section>
  );
}

export function ArticleContent({ post, article }: ArticleContentProps) {
  const components = createMarkdownComponents(post);

  return (
    <>
      <div className="article-markdown article-prose">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
          {article.main}
        </ReactMarkdown>
      </div>

      <ArticleCta post={post} />
      <AuthorBox />

      {article.references && (
        <section className="article-references" aria-label="Fontes e referências do artigo">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
            {article.references}
          </ReactMarkdown>
        </section>
      )}
    </>
  );
}
