"use client";

import { useEffect, useState } from "react";

/** Marks the table-of-contents entry for the section being read. A state change only: no motion. */
export function TocTracker() {
  useEffect(() => {
    const headings = Array.from(document.querySelectorAll<HTMLElement>(".rd-prose h2[id]"));
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-toc-link]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (!current) return;
        for (const link of links) {
          if (link.getAttribute("href") === `#${current.target.id}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        }
      },
      { rootMargin: "-15% 0px -75% 0px" },
    );
    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, []);
  return null;
}

/** Native share sheet where available, otherwise copies the link. */
export function ShareButton({ title }: { title: string }) {
  const [label, setLabel] = useState("Compartilhar");

  const share = async () => {
    const url = window.location.href.split("#")[0];
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setLabel("Link copiado");
    } catch {
      // the user closed the share sheet; nothing to undo
    }
  };

  return (
    <button type="button" className="rd-share" onClick={share}>
      {label}
    </button>
  );
}
