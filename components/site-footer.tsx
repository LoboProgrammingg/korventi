import Link from "next/link";
import { AUTHOR_PATH, authorProfile } from "@/data/author";
import { socialLinks } from "@/data/site";
import { BrandLogo } from "./brand-logo";

type SocialKind = (typeof socialLinks)[number]["kind"];

function SocialIcon({ kind }: { kind: SocialKind }) {
  if (kind === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" />
        <circle cx="12" cy="12" r="4.1" />
        <circle cx="17.55" cy="6.65" r=".8" className="social-icon__fill" />
      </svg>
    );
  }

  if (kind === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="1.5" />
        <path d="M7.2 10v7M7.2 7.25v.1M10.7 17v-7M10.7 13.2c.45-2 4.7-2.45 4.7 1.3V17" />
      </svg>
    );
  }

  if (kind === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.75a9.25 9.25 0 0 0-2.93 18.03c.46.08.63-.2.63-.44v-1.8c-2.56.56-3.1-1.08-3.1-1.08-.42-1.07-1.03-1.35-1.03-1.35-.84-.58.06-.57.06-.57.93.07 1.42.96 1.42.96.83 1.42 2.17 1.01 2.7.77.08-.6.32-1.01.59-1.25-2.05-.23-4.2-1.02-4.2-4.57 0-1.01.36-1.83.95-2.48-.1-.23-.41-1.17.09-2.44 0 0 .78-.25 2.54.95A8.8 8.8 0 0 1 12 7.19a8.8 8.8 0 0 1 2.31.31c1.77-1.2 2.54-.95 2.54-.95.51 1.27.19 2.21.1 2.44.59.65.95 1.47.95 2.48 0 3.56-2.16 4.34-4.21 4.57.33.29.62.85.62 1.72v2.58c0 .25.17.53.63.44A9.25 9.25 0 0 0 12 2.75Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 4.25h6.1c1.05 0 1.9.85 1.9 1.9v13.6a2.75 2.75 0 0 0-2.75-2.75H4V4.25ZM20 4.25h-6.1c-1.05 0-1.9.85-1.9 1.9v13.6A2.75 2.75 0 0 1 14.75 17H20V4.25Z" />
    </svg>
  );
}

export function SiteFooter({ backToTopHref = "/#inicio" }: { backToTopHref?: string }) {
  return (
    <footer className="site-footer">
      <nav className="social-dock" aria-label="Redes sociais e blog">
        {socialLinks.map((item) => (
          <a
            className="social-dock__item"
            href={item.href}
            key={item.label}
            {...(item.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            <span className="social-dock__icon"><SocialIcon kind={item.kind} /></span>
            <span className="social-dock__copy">
              <strong>{item.label}</strong>
              <small>{item.handle}</small>
            </span>
            <span className="social-dock__arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>

      <div className="site-footer__top page-shell">
        <BrandLogo />
        <p>Software, Systems & AI</p>
        <a href={backToTopHref}>Voltar ao topo ↑</a>
      </div>
      <div className="site-footer__bottom page-shell">
        <p>© {new Date().getFullYear()} Korventi Technologies</p>
        <Link href={AUTHOR_PATH}>
          Conteúdo por <strong>{authorProfile.name}</strong>
        </Link>
        <p>Cuiabá · Mato Grosso · Brasil</p>
      </div>
    </footer>
  );
}
