"use client";

import { useEffect, useRef, useState } from "react";

export function ArticleExperience({ title }: { title: string }) {
  const progressRef = useRef<HTMLSpanElement>(null);
  const [shareLabel, setShareLabel] = useState("Compartilhar");

  useEffect(() => {
    document.documentElement.classList.add("article-enhanced");
    const article = document.querySelector<HTMLElement>("[data-article-root]");
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>("[data-article-heading]"),
    );
    const figures = Array.from(
      document.querySelectorAll<HTMLElement>("[data-article-figure]"),
    );

    const updateProgress = () => {
      if (!article || !progressRef.current) return;
      const start = article.offsetTop;
      const distance = Math.max(1, article.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / distance));
      progressRef.current.style.transform = `scaleX(${progress})`;
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    const headingObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)[0];
        if (!visible?.target.id) return;
        document.querySelectorAll<HTMLElement>("[data-toc-link]").forEach((link) => {
          const active = link.getAttribute("href") === `#${visible.target.id}`;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-18% 0px -72% 0px", threshold: [0, 1] },
    );
    headings.forEach((heading) => headingObserver.observe(heading));

    const figureObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          figureObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    figures.forEach((figure) => figureObserver.observe(figure));

    return () => {
      document.documentElement.classList.remove("article-enhanced");
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      headingObserver.disconnect();
      figureObserver.disconnect();
    };
  }, []);

  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title, url: window.location.href });
        setShareLabel("Compartilhado");
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShareLabel("Link copiado");
      }
    } catch {
      setShareLabel("Compartilhar");
    }
    window.setTimeout(() => setShareLabel("Compartilhar"), 2400);
  };

  return (
    <>
      <div className="reading-progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>
      <button className="article-share" type="button" onClick={share}>
        <span>{shareLabel}</span>
        <span aria-hidden="true">↗</span>
      </button>
    </>
  );
}
