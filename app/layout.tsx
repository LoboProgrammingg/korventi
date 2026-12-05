import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import { BRAND_COLORS, SITE_URL } from "@/data/site";
import "./globals.css";
import "./refinement.css";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Korventi Technologies | Software, Systems & AI",
    template: "%s | Korventi Technologies",
  },
  description:
    "Software, sistemas, inteligência artificial e automações sob medida em Cuiabá-MT, com direção técnica de Matheus Lobo Camara.",
  applicationName: "Korventi Technologies",
  authors: [
    {
      name: "Matheus Lobo Camara",
      url: "/autor/matheus-lobo",
    },
    {
      name: "Korventi Technologies",
      url: "/",
    },
  ],
  creator: "Matheus Lobo Camara",
  publisher: "Korventi Technologies",
  category: "technology",
  alternates: { canonical: "/" },
  verification: {
    google: [
      "Xj1BKNORxOBdqPngn0czOHhUhgqwlnaFsDIbaB1P7do",
      "RTDqgzkwXQvz4NmwmfXJHdOq0yhGjt3aCxmyKgTsGAk",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  keywords: [
    "desenvolvimento de software",
    "sistemas sob medida",
    "inteligência artificial",
    "automação",
    "produtos digitais",
    "Matheus Lobo Camara",
    "Matheus Lobo",
    "CTO e Software Engineer",
    "Korventi Technologies",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Korventi Technologies",
    title: "Korventi Technologies | Software, Systems & AI",
    description: "Tecnologia construída a partir do núcleo do negócio.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Korventi Technologies — Software, Systems & AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Korventi Technologies | Software, Systems & AI",
    description: "Tecnologia construída a partir do núcleo do negócio.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: BRAND_COLORS.ink,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
