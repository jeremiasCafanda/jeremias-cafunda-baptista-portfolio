"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useGSAP, initReveals } from "@/lib/gsap";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/skills";

export function Expertise() {
  const { t, L } = useLanguage();
  const scope = useRef<HTMLElement>(null);

  useGSAP(() => initReveals(scope.current!), { scope });

  return (
    <section id="expertise" ref={scope} className="scroll-mt-24 bg-charcoal/60 px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[90rem]">
        <SectionHeading index="04" label={t.expertise.label} heading={t.expertise.heading} note={t.expertise.note} />

        <div>
          {skillCategories.map((category, i) => (
            <article
              key={category.id}
              data-reveal
              className={`group grid gap-6 border-t border-line py-10 transition-colors duration-500 hover:bg-surface/60 md:grid-cols-12 md:items-baseline md:px-4 ${
                i === skillCategories.length - 1 ? "border-b" : ""
              }`}
            >
              <h3 className="flex items-baseline gap-4 font-display text-2xl font-semibold transition-transform duration-500 group-hover:translate-x-2 md:col-span-4 md:text-3xl">
                <span className="text-sm text-accent">0{i + 1}</span>
                {L(category.title)}
                <ArrowUpRight
                  className="h-5 w-5 self-center text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </h3>
              <p className="max-w-md leading-relaxed text-muted md:col-span-4">{L(category.summary)}</p>
              <ul className="flex flex-wrap gap-2 md:col-span-4 md:justify-end" aria-label={L(category.title)}>
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line px-4 py-1.5 text-sm text-bone/85 transition-colors hover:border-accent hover:text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
