"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "./brand-logo";
import { navigation, WHATSAPP_URL } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const previousActive = document.activeElement as HTMLElement | null;
    const menuTrigger = triggerRef.current;
    document.body.style.overflow = "hidden";

    const focusables = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );

    window.requestAnimationFrame(() => focusables()[0]?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items.at(-1);
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      (previousActive ?? menuTrigger)?.focus();
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <Link className="site-header__brand" href="/#inicio" aria-label="Korventi — início">
          <BrandLogo priority />
        </Link>
        <div className="site-header__actions">
          <a
            className="site-header__contact"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Iniciar um projeto
          </a>
          <button
            ref={triggerRef}
            className={`menu-trigger${open ? " is-open" : ""}`}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              className="menu-backdrop"
              aria-label="Fechar menu"
              onClick={closeMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            />
            <motion.aside
              ref={panelRef}
              id="site-menu"
              className="site-menu"
              aria-label="Menu principal"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="site-menu__top">
                <span>Navegação / 001</span>
                <span>Cuiabá · MT</span>
              </div>
              <nav>
                <ol>
                  {navigation.map((item, index) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: -22 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.24 + index * 0.055, duration: 0.5 }}
                    >
                      <a href={item.href} onClick={closeMenu}>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        {item.label}
                      </a>
                    </motion.li>
                  ))}
                </ol>
              </nav>
              <div className="site-menu__footer">
                <p>Tecnologia que entende o seu negócio.</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                >
                  Falar com a Korventi <span aria-hidden="true">↗</span>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
