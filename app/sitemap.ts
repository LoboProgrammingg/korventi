import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const contentUpdatedAt = new Date(
    blogPosts.reduce(
      (latest, post) => post.updatedAt > latest ? post.updatedAt : latest,
      "2026-07-31",
    ),
  );

  return [
    {
      url: SITE_URL,
      lastModified: contentUpdatedAt,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: contentUpdatedAt,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/autor/matheus-lobo`,
      lastModified: contentUpdatedAt,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
