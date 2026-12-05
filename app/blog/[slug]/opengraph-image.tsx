import { ImageResponse } from "next/og";
import { authorProfile } from "@/data/author";
import { getBlogPost } from "@/data/blog";
import { BRAND_COLORS } from "@/data/site";

export const alt = "Artigo do Caderno Korventi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Share card per article: category, title, and the author by full name. */
export default async function ArticleOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  const title = post?.title ?? "Caderno Korventi";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: BRAND_COLORS.ink,
          color: BRAND_COLORS.bone,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 24, letterSpacing: 4, textTransform: "uppercase" }}>
          <div style={{ width: 56, height: 8, background: BRAND_COLORS.signal }} />
          <span style={{ color: BRAND_COLORS.signal }}>{post?.category ?? "Caderno Korventi"}</span>
        </div>
        <div style={{ display: "flex", fontSize: title.length > 70 ? 54 : 64, lineHeight: 1.08, letterSpacing: -1, maxWidth: 1040 }}>
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 26 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ color: BRAND_COLORS.white }}>{authorProfile.name}</span>
            <span style={{ fontSize: 20, opacity: 0.7 }}>
              {authorProfile.role} · {authorProfile.company}
            </span>
          </div>
          <span style={{ fontSize: 20, letterSpacing: 4, textTransform: "uppercase", opacity: 0.7 }}>korventi</span>
        </div>
      </div>
    ),
    size,
  );
}
