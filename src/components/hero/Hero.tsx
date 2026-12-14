"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { profile } from "@/data/profile";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="h-full w-full rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(200,255,0,0.25),transparent_60%)]"
    />
  ),
});

function KineticLine({
  text,
  className = "",
  outline = false,
}: {
  text: string;
  className?: string;
  outline?: boolean;
}) {
  return (
    <span className="line-mask">
      <span className={`hero-line ${outline ? "text-outline" : ""} ${className}`}>
        {text.split("").map((ch, i) => (
          <span key={i} className="hero-char inline-block will-change-transform" aria-hidden="true">
            {ch}
          </span>
        ))}
        <span className="sr-only">{text}</span>
      </span>
    </span>
  );
}

export function Hero() {
  const { t, L } = useLanguage();
  const scope = useRef<HTMLElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.15 });
      tl.fromTo(
        ".hero-char",
        { yPercent: 120, rotate: 5 },
        { yPercent: 0, rotate: 0, duration: 1.15, stagger: 0.035 }
      )
        .fromTo(
          ".hero-scene",
          { autoAlpha: 0, scale: 0.92 },
          { autoAlpha: 1, scale: 1, duration: 1.4, ease: "power3.out" },
          0.1
        )
        .fromTo(
          ".hero-fade",
          { y: 28, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.12 },
          0.55
        );

      // Subtle parallax as the hero scrolls away.
      gsap.to(".hero-scene", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-name", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope }
  );

  return (
    <section
      id="hero"
      ref={scope}
      aria-label={`${profile.fullName} — ${L(profile.roles[0])}`}
      className="relative flex min-h-svh scroll-mt-0 flex-col justify-end overflow-hidden px-5 pb-24 pt-32 md:px-10"
    >
      {/* Ambient glow behind the type */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_75%_38%,rgba(200,255,0,0.09),transparent_65%)]"
      />

      {/* 3D sculpture */}
      <div className="hero-scene pointer-events-none absolute right-[-18%] top-[6%] aspect-square w-[78vmin] max-w-[44rem] opacity-70 md:right-[2%] md:top-[10%] md:opacity-100">
        <HeroScene reducedMotion={reducedMotion} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[90rem]">
        <p className="hero-fade mb-8 flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.35em] text-muted">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" aria-hidden="true" />
          {t.hero.available}
        </p>

        <h1 className="hero-name display-hero" aria-label={profile.fullName}>
          <KineticLine text={profile.firstName} />
          <KineticLine text={profile.middleName} outline />
          <KineticLine text={profile.lastName} className="text-accent" />
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="hero-fade text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-accent">
              {profile.roles.map((r) => L(r)).join("  ·  ")}
            </p>
            <p className="hero-fade mt-5 font-display text-2xl font-medium leading-snug text-bone md:text-[2rem]">
              {L(profile.statement)}
            </p>
          </div>

          <div className="hero-fade flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03]"
              >
                {t.hero.explore}
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-bone/30 px-7 py-3.5 text-sm font-semibold text-bone transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                {t.hero.contactMe}
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        className="hero-fade absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="text-[0.62rem] uppercase tracking-[0.3em] text-muted">{t.hero.scroll}</span>
        <span className="flex h-9 w-[1.4rem] justify-center rounded-full border border-bone/30 pt-1.5">
          <span className="animate-scroll-dot h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
      </div>
    </section>
  );
}
