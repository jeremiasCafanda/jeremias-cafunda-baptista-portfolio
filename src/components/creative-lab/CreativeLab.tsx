"use client";

import { useEffect, useRef, type MouseEvent, type TouchEvent } from "react";
import { Play } from "lucide-react";
import { gsap, useGSAP, initReveals, prefersReducedMotion } from "@/lib/gsap";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

/* ------------------------------------------------------------------ */
/* Experiment 01 — pointer-reactive particle field (2D canvas)         */
/* ------------------------------------------------------------------ */
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let raf = 0;
    let pointer = { x: -9999, y: -9999 };
    let particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = rect.width * dpr;
      canvas!.height = rect.height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.floor((rect.width * rect.height) / 6500);
      particles = Array.from({ length: Math.max(36, Math.min(count, 120)) }, () => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
      }));
    }

    function draw() {
      const rect = canvas!.getBoundingClientRect();
      ctx!.clearRect(0, 0, rect.width, rect.height);
      for (const p of particles) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (!reduced && dist < 110 && dist > 0.01) {
          p.x += (dx / dist) * 0.7;
          p.y += (dy / dist) * 0.7;
        }
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > rect.width) p.vx *= -1;
          if (p.y < 0 || p.y > rect.height) p.vy *= -1;
        }
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = dist < 110 ? "#c8ff00" : "rgba(244,241,234,0.55)";
        ctx!.fill();
      }
    }

    function loop() {
      draw();
      raf = requestAnimationFrame(loop);
    }

    function onMove(clientX: number, clientY: number) {
      const rect = canvas!.getBoundingClientRect();
      pointer = { x: clientX - rect.left, y: clientY - rect.top };
    }
    const onMouse = (e: Event) => {
      const me = e as unknown as globalThis.MouseEvent;
      onMove(me.clientX, me.clientY);
    };
    const onTouch = (e: Event) => {
      const te = e as unknown as globalThis.TouchEvent;
      const touch = te.touches[0];
      if (touch) onMove(touch.clientX, touch.clientY);
    };

    resize();
    if (reduced) {
      draw();
    } else {
      loop();
    }

    const stage = canvas.parentElement;
    stage?.addEventListener("mousemove", onMouse);
    stage?.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      stage?.removeEventListener("mousemove", onMouse);
      stage?.removeEventListener("touchmove", onTouch);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/* Experiment 02 — magnetic typography                                 */
/* ------------------------------------------------------------------ */
function MagneticType() {
  const ref = useRef<HTMLDivElement>(null);
  const word = "CREATE";

  function apply(clientX: number, clientY: number) {
    const root = ref.current;
    if (!root) return;
    const letters = root.querySelectorAll<HTMLElement>(".mag-letter");
    letters.forEach((letter) => {
      const rect = letter.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const dist = Math.hypot(dx, dy) || 0.0001;
      const pull = Math.max(0, 1 - dist / 260) * 26;
      letter.style.transition = "transform 0.18s ease-out";
      letter.style.transform = `translate(${(dx / dist) * pull}px, ${(dy / dist) * pull}px) rotate(${(dx / dist) * pull * 0.25}deg)`;
      letter.style.color = dist < 130 ? "#c8ff00" : "";
    });
  }

  function reset() {
    ref.current?.querySelectorAll<HTMLElement>(".mag-letter").forEach((letter) => {
      letter.style.transition = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s";
      letter.style.transform = "translate(0px, 0px) rotate(0deg)";
      letter.style.color = "";
    });
  }

  return (
    <div
      ref={ref}
      className="flex h-full items-center justify-center touch-none select-none"
      onMouseMove={(e) => apply(e.clientX, e.clientY)}
      onMouseLeave={reset}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) apply(touch.clientX, touch.clientY);
      }}
      onTouchEnd={reset}
      data-cursor
    >
      <span role="img" className="font-display text-5xl font-bold tracking-tight md:text-6xl" aria-label={word}>
        {word.split("").map((ch, i) => (
          <span key={i} className="mag-letter inline-block will-change-transform" aria-hidden="true">
            {ch}
          </span>
        ))}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Experiment 03 — GSAP timeline playground                            */
/* ------------------------------------------------------------------ */
function TimelinePlayground() {
  const { t } = useLanguage();
  const scope = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.inOut" } });
      tl.to(".lab-shape-a", { x: 90, rotation: 180, duration: 0.7 })
        .to(".lab-shape-b", { y: -46, scale: 1.35, duration: 0.55 }, "-=0.25")
        .to(".lab-shape-c", { x: -90, rotation: -180, duration: 0.7 }, "-=0.2")
        .to(".lab-shape-a", { backgroundColor: "#f4f1ea", duration: 0.3 }, "-=0.3")
        .to(".lab-shape-b", { backgroundColor: "#c8ff00", color: "#0a0a0b", duration: 0.3 }, "<")
        .to(".lab-shape-c", { scale: 0.7, duration: 0.35 }, "<")
        .to([".lab-shape-a", ".lab-shape-b", ".lab-shape-c"], {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          backgroundColor: (_i, target: HTMLElement) =>
            target.classList.contains("lab-shape-a")
              ? "#c8ff00"
              : target.classList.contains("lab-shape-b")
                ? "#f4f1ea"
                : "#2a2a2e",
          duration: 0.7,
          stagger: 0.08,
        });
      tlRef.current = tl;
      tl.play();
    },
    { scope }
  );

  return (
    <div ref={scope} className="flex h-full flex-col">
      <div className="flex flex-1 items-center justify-center gap-10">
        <div className="lab-shape-a h-12 w-12 rounded-full bg-accent" aria-hidden="true" />
        <div className="lab-shape-b flex h-12 w-12 items-center justify-center bg-bone font-display text-xs font-bold text-ink" aria-hidden="true">
          GSAP
        </div>
        <div
          className="lab-shape-c h-12 w-12 bg-[#2a2a2e]"
          style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }}
          aria-hidden="true"
        />
      </div>
      <div className="pb-1 text-center">
        <button
          type="button"
          onClick={() => tlRef.current?.restart()}
          className="inline-flex items-center gap-2 rounded-full border border-bone/25 px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          {t.lab.replay}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function CreativeLab() {
  const { t } = useLanguage();
  const scope = useRef<HTMLElement>(null);

  useGSAP(() => initReveals(scope.current!), { scope });

  const experiments = [
    { title: t.lab.exp1Title, desc: t.lab.exp1Desc, stage: <ParticleField /> },
    { title: t.lab.exp2Title, desc: t.lab.exp2Desc, stage: <MagneticType /> },
    { title: t.lab.exp3Title, desc: t.lab.exp3Desc, stage: <TimelinePlayground /> },
  ];

  return (
    <section id="lab" ref={scope} className="scroll-mt-24 px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[90rem]">
        <SectionHeading index="05" label={t.lab.label} heading={t.lab.heading} note={t.lab.note} />

        <div className="grid gap-6 md:grid-cols-3">
          {experiments.map((exp, i) => (
            <article
              key={exp.title}
              data-reveal
              data-delay={String(i * 0.12)}
              className="group flex flex-col border border-line bg-charcoal/40 transition-colors duration-500 hover:border-bone/30"
            >
              <div className="h-64 overflow-hidden border-b border-line bg-ink/60">{exp.stage}</div>
              <div className="p-6">
                <h3 className="flex items-baseline gap-3 font-display text-xl font-semibold">
                  <span className="text-sm text-accent">E0{i + 1}</span>
                  {exp.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{exp.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
