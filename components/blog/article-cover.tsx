import { Diagram } from "@/components/diagram";
import type { BlogPost } from "@/data/blog";
import { articleDiagrams } from "@/data/diagrams";

/**
 * The article's image: its key diagram on an ink panel, with number and category.
 * As a card thumbnail it is decorative (the card's text says the same), so it hides from assistive tech.
 */
export function ArticleCover({ post, size = "hero" }: { post: BlogPost; size?: "hero" | "card" }) {
  const spec = articleDiagrams[post.slug]?.[0];
  return (
    <figure className={`cover cover--${size}`} aria-hidden={size === "card" || undefined}>
      <div className="cover__meta">
        <span>{post.number}</span>
        <span>{post.category}</span>
      </div>
      {spec && <Diagram spec={spec} className="dg--dark cover__diagram" />}
      {size === "hero" && spec && <figcaption className="cover__caption">{spec.title}</figcaption>}
    </figure>
  );
}
