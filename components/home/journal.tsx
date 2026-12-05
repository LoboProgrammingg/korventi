import Link from "next/link";
import { ArticleCover } from "../blog/article-cover";
import { authorProfile } from "@/data/author";
import { featuredBlogPosts } from "@/data/blog";
import { Arrow, SectionLabel } from "./poster-marks";

const HOME_POSTS = 3;

export function Journal() {
  return (
    <section id="blog" className="journal" data-field="ink" aria-labelledby="journal-title">
      <div className="journal__head page-shell">
        <SectionLabel index="05">Caderno Korventi</SectionLabel>
        <h2 id="journal-title" className="display" data-split>
          Ideias que viram <em>estrutura.</em>
        </h2>
        <div>
          <p>
            Artigos de {authorProfile.name} sobre engenharia, produto,
            inteligência artificial e decisões antes do código.
          </p>
          <Link className="link" href="/blog">Explorar o blog <Arrow diagonal /></Link>
        </div>
      </div>

      <div className="journal__grid page-shell">
        {featuredBlogPosts.slice(0, HOME_POSTS).map((post) => (
          <Link className="journal__card" href={`/blog/${post.slug}`} key={post.slug}>
            <ArticleCover post={post} size="card" />
            <p className="journal__meta">{post.category} · {post.readingTime}</p>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <p className="journal__foot">
              <time dateTime={post.publishedAt}>{post.dateLabel}</time>
              <Arrow diagonal />
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
