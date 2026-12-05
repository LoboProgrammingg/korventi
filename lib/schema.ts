import { AUTHOR_PATH, authorProfile } from "@/data/author";
import { SITE_URL } from "@/data/site";

/* One definition of the people and organisation behind the site, referenced by @id everywhere,
   so search and answer engines resolve "Matheus Lobo Camara" and "Korventi" to the same entities. */

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

export const PERSON_ID = `${absoluteUrl(AUTHOR_PATH)}#person`;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const BLOG_ID = `${SITE_URL}/blog#blog`;

export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: authorProfile.name,
  alternateName: authorProfile.alternateName,
  url: absoluteUrl(AUTHOR_PATH),
  image: absoluteUrl(authorProfile.photo),
  jobTitle: authorProfile.role,
  description: authorProfile.bio,
  worksFor: { "@id": ORGANIZATION_ID },
  homeLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: authorProfile.location.city,
      addressRegion: authorProfile.location.region,
      addressCountry: authorProfile.location.country,
    },
  },
  knowsAbout: authorProfile.knowsAbout,
  sameAs: authorProfile.sameAs,
};

export const organizationSchema = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: authorProfile.company,
  url: SITE_URL,
  logo: absoluteUrl("/icon.png"),
  slogan: "Tecnologia que entende o seu negócio.",
  description: "Empresa de software, sistemas, inteligência artificial e automações sob medida.",
  founder: { "@id": PERSON_ID },
  address: {
    "@type": "PostalAddress",
    addressLocality: authorProfile.location.city,
    addressRegion: authorProfile.location.region,
    addressCountry: authorProfile.location.country,
  },
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Serialises a JSON-LD graph safely for an inline <script>. */
export function jsonLd(graph: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
