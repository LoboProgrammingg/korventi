import { Archivo } from "next/font/google";
import { HomeExperience } from "@/components/home/home-experience";
import { BLOG_ID, jsonLd, ORGANIZATION_ID, organizationSchema, PERSON_ID, personSchema, WEBSITE_ID } from "@/lib/schema";
import { SITE_URL } from "@/data/site";
import "./home.css";

/* Poster face, home only: its width axis drives the wordmark the hero scene copies. */
const poster = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-poster",
  display: "swap",
});

const structuredData = jsonLd([
  organizationSchema,
  personSchema,
  {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Korventi Technologies",
    url: SITE_URL,
    inLanguage: "pt-BR",
    publisher: { "@id": ORGANIZATION_ID },
    author: { "@id": PERSON_ID },
    hasPart: { "@id": BLOG_ID },
  },
]);

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: structuredData,
        }}
      />
      <HomeExperience className={poster.variable} />
    </>
  );
}
