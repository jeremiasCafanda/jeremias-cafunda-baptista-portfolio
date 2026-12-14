"use client";

import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-between gap-4 px-5 py-8 md:px-10">
        <p className="text-sm text-muted">{t.footer.rights}</p>
        <a
          href="#hero"
          className="group inline-flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-bone/80 transition-colors hover:text-accent"
        >
          {t.footer.backToTop}
          <ArrowUp
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </footer>
  );
}
