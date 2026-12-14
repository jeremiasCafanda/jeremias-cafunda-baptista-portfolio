"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Locale } from "@/types";

const SECTION_IDS = ["about", "work", "expertise", "lab", "journey", "contact"] as const;

export function Navigation() {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = SECTION_IDS.map((id) => ({ id, label: t.nav[id] }));

  function toggleLocale(next: Locale) {
    setLocale(next);
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled ? "border-b border-line bg-ink/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center justify-between px-5 md:px-10"
        >
          <a
            href="#hero"
            className="font-display text-lg font-bold tracking-tight"
            aria-label="JCB® — home"
          >
            JCB<span className="text-accent">®</span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="group relative text-[0.72rem] font-medium uppercase tracking-[0.22em] text-bone/80 transition-colors hover:text-bone"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5">
            <div
              className="hidden items-center gap-1 text-[0.72rem] font-semibold tracking-widest sm:flex"
              role="group"
              aria-label="Language / Idioma"
            >
              {(["en", "pt"] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => toggleLocale(code)}
                  aria-pressed={locale === code}
                  className={`px-1.5 py-1 uppercase transition-colors ${
                    locale === code ? "text-accent" : "text-muted hover:text-bone"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.nav.menu}
              aria-expanded={open}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[85] flex flex-col bg-charcoal px-5 pb-10 pt-5 md:px-10"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
          >
            <div className="flex h-14 items-center justify-between">
              <span className="font-display text-lg font-bold">
                JCB<span className="text-accent">®</span>
              </span>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-[0.72rem] font-semibold tracking-widest">
                  {(["en", "pt"] as Locale[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => toggleLocale(code)}
                      aria-pressed={locale === code}
                      className={`px-1.5 py-1 uppercase ${
                        locale === code ? "text-accent" : "text-muted"
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t.nav.close}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <ul className="mt-10 flex flex-1 flex-col justify-center gap-2">
              {links.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 py-2 font-display text-5xl font-bold uppercase tracking-tight"
                  >
                    <span className="text-sm text-accent">0{i + 1}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      {link.label}
                    </span>
                    <ArrowUpRight
                      className="h-6 w-6 self-center text-muted transition-colors group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
