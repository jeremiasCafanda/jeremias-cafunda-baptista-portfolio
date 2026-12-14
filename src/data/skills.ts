import type { SkillCategory } from "@/types";

/** Expertise areas — no percentage bars, by design. Edit items freely. */
export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: { en: "Frontend Development", pt: "Desenvolvimento Frontend" },
    summary: {
      en: "Modern React architectures, accessible interfaces and production-grade rendering performance.",
      pt: "Arquiteturas React modernas, interfaces acessíveis e performance de renderização em produção.",
    },
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native"],
  },
  {
    id: "creative",
    title: { en: "Creative Development & Motion", pt: "Desenvolvimento Criativo e Movimento" },
    summary: {
      en: "Scroll storytelling, interactive 3D and motion systems with purpose — never decoration without reason.",
      pt: "Narrativa por scroll, 3D interativo e sistemas de movimento com propósito — nunca decoração sem razão.",
    },
    items: ["GSAP", "ScrollTrigger", "Three.js", "React Three Fiber", "WebGL / Shaders"],
  },
  {
    id: "design",
    title: { en: "UI/UX & Web Design", pt: "UI/UX e Web Design" },
    summary: {
      en: "Editorial art direction, design systems and interfaces built from typography and rhythm.",
      pt: "Direção de arte editorial, design systems e interfaces construídas a partir de tipografia e ritmo.",
    },
    items: ["UI/UX Design", "Design Systems", "Prototyping", "Accessibility"],
  },
  {
    id: "backend-ai",
    title: { en: "Backend, AI & Automation", pt: "Backend, IA e Automação" },
    summary: {
      en: "APIs, data and intelligent automation that connect interfaces to real products.",
      pt: "APIs, dados e automação inteligente que ligam interfaces a produtos reais.",
    },
    items: ["Node.js", "APIs REST", "PostgreSQL", "AI Integration", "Automation"],
  },
];
