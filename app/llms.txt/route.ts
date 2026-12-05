import { AUTHOR_PATH, authorProfile } from "@/data/author";
import { blogPosts } from "@/data/blog";
import { capabilityCards, projects, SITE_URL } from "@/data/site";

export const dynamic = "force-static";

/* llms.txt: a plain-markdown map of the site for answer engines, built from the same data as the pages. */
export function GET() {
  const lines = [
    `# ${authorProfile.company}`,
    "",
    `> Empresa de software, sistemas, inteligência artificial e automações sob medida em ${authorProfile.location.city}-${authorProfile.location.region}, Brasil. Direção técnica de ${authorProfile.name}, ${authorProfile.role}.`,
    "",
    "## Pessoa",
    "",
    `- [${authorProfile.name}](${SITE_URL}${AUTHOR_PATH}): ${authorProfile.bio}`,
    ...authorProfile.sameAs.map((url) => `- Perfil: ${url}`),
    "",
    "## O que a Korventi constrói",
    "",
    ...capabilityCards.map((card) => `- ${card.title}: ${card.text}`),
    "",
    "## Projetos",
    "",
    ...projects.map(
      (project) =>
        `- ${project.title}${project.role ? ` (${authorProfile.name} como ${project.role})` : ""}: ${project.description}${project.href ? ` ${project.href}` : ""}`,
    ),
    "",
    `## Artigos de ${authorProfile.name}`,
    "",
    ...blogPosts.map((post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.metaDescription} (atualizado em ${post.updatedAt})`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
