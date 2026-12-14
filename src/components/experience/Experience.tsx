"use client";

import { useRef } from "react";
import { useGSAP, initReveals } from "@/lib/gsap";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";

export function Experience() {
  const { t, L } = useLanguage();
  const scope = useRef<HTMLElement>(null);

  useGSAP(() => initReveals(scope.current!), { scope });

  return (
    <section id="journey" ref={scope} className="scroll-mt-24 bg-charcoal/60 px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[90rem]">
        <SectionHeading index="06" label={t.experience.label} heading={t.experience.heading} />

        <ol className="relative ml-2 border-l border-line md:ml-6">
          {experience.map((item) => (
            <li key={item.id} data-reveal className="relative py-10 pl-10 md:pl-14">
              <span
                aria-hidden="true"
                className={`absolute -left-[7px] top-12 h-3.5 w-3.5 rounded-full ${
                  item.placeholder ? "border border-bone/40 bg-ink" : "bg-accent"
                }`}
              />
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-muted">
                {item.period}
              </p>
              <h3 className="mt-3 flex flex-wrap items-center gap-3 font-display text-2xl font-semibold md:text-3xl">
                {L(item.title)}
                {item.placeholder ? (
                  <span className="border border-dashed border-bone/35 px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted">
                    {t.experience.placeholderTag}
                  </span>
                ) : null}
              </h3>
              <p className="mt-1.5 text-sm font-medium uppercase tracking-[0.18em] text-accent">
                {L(item.organization)}
              </p>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{L(item.description)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
