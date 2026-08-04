import { SiteExperience } from "@/components/site-experience";
import { AUTHOR_PATH, authorProfile } from "@/data/author";
import { SITE_URL, socialLinks } from "@/data/site";

const publicProfiles = socialLinks
  .filter((link) => link.external)
  .map((link) => link.href);
const authorUrl = `${SITE_URL}${AUTHOR_PATH}`;
const personId = `${authorUrl}#person`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Korventi Technologies",
      url: SITE_URL,
      slogan: "Tecnologia que entende o seu negócio.",
      description:
        "Empresa de software, sistemas, inteligência artificial e automações sob medida.",
      founder: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: authorProfile.name,
      alternateName: authorProfile.alternateName,
      url: authorUrl,
      jobTitle: authorProfile.role,
      description:
        "Responsável pela direção técnica da Korventi Technologies, com atuação em engenharia, produto e inteligência artificial.",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      sameAs: publicProfiles,
      knowsAbout: authorProfile.knowsAbout,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Korventi Technologies",
      url: SITE_URL,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organization` },
      author: { "@id": personId },
      hasPart: { "@id": `${SITE_URL}/blog#blog` },
    },
    {
      "@type": "Blog",
      "@id": `${SITE_URL}/blog#blog`,
      name: "Caderno Korventi",
      url: `${SITE_URL}/blog`,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organization` },
      author: { "@id": personId },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <SiteExperience />
    </>
  );
}
