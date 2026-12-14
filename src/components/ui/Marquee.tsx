"use client";

import { Asterisk } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

/** Infinite discipline marquee dividing the hero from the about section. */
export function Marquee() {
  const { t } = useLanguage();
  const row = [...t.marquee, ...t.marquee];

  return (
    <div
      className="overflow-hidden border-y border-line py-5"
      aria-label={t.marquee.join(", ")}
    >
      <div className="animate-marquee flex w-max items-center gap-8 pr-8">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8" aria-hidden={half === 1}>
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-8">
                <span className="whitespace-nowrap font-display text-lg font-semibold uppercase tracking-wide text-bone/70 md:text-xl">
                  {item}
                </span>
                <Asterisk className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
