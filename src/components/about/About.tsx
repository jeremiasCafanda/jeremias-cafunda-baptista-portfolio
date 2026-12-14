"use client";

import { useRef } from "react";
import { gsap, useGSAP, initReveals, prefersReducedMotion } from "@/lib/gsap";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export function About() {
  const { t, L } = useLanguage();
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      initReveals(scope.current!);
      if (prefersReducedMotion()) return;
      // Word-by-word illumination tied to scroll progress.
      gsap.fromTo(
        ".about-word",
        { opacity: 0.45 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.06,
          scrollTrigger: {
            trigger: ".about-narrative",
            start: "top 78%",
            end: "bottom 45%",
            scrub: true,
          },
        }
      );
    },
    { scope }
  );

  return (
    <section id="about" ref={scope} className="scroll-mt-24 px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[90rem]">
        <SectionHeading index="02" label={t.about.label} heading={t.about.heading} />

        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="about-narrative font-display text-[1.7rem] font-medium leading-snug text-bone md:text-5xl md:leading-[1.15]">
              {t.about.narrative.split(" ").map((word, i) => (
                <span key={i} className="about-word">
                  {word}{" "}
                </span>
              ))}
            </p>
            <blockquote
              data-reveal
              className="mt-12 border-l-2 border-accent pl-6 text-lg italic leading-relaxed text-bone/85"
            >
              “{L(profile.signature)}”
            </blockquote>
          </div>

          <div className="flex flex-col gap-10 lg:col-span-5 lg:pl-10">
            <div data-reveal>
              <h3 className="mb-3 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-accent">
                {t.about.philosophyTitle}
              </h3>
              <p className="leading-relaxed text-muted">{t.about.philosophy}</p>
            </div>
            <div data-reveal>
              <h3 className="mb-3 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-accent">
                {t.about.approachTitle}
              </h3>
              <p className="leading-relaxed text-muted">{t.about.approach}</p>
            </div>
            <div data-reveal>
              <h3 className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-accent">
                {t.about.focusTitle}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {t.about.focus.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line px-4 py-1.5 text-sm text-bone/85 transition-colors hover:border-accent hover:text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
