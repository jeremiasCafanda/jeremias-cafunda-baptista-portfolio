import type { Project } from "@/types";

/**
 * Selected work.
 * No real project data was provided yet, so slots are explicitly marked:
 * - "placeholder-real": reserved for a real project (title/description/links pending)
 * - "conceptual": a clearly-labelled concept/experiment (not presented as shipped work)
 * Replace entries with verified projects and set demoUrl/repoUrl.
 */
export const projects: Project[] = [
  {
    id: "real-slot-01",
    kind: "placeholder-real",
    index: "01",
    title: {
      en: "Real Project — To Be Added",
      pt: "Projeto Real — A Adicionar",
    },
    category: { en: "Product / Web Platform", pt: "Produto / Plataforma Web" },
    description: {
      en: "Placeholder slot for a real shipped project. Replace the title, summary, technologies and links with verified information.",
      pt: "Espaço reservado para um projeto real já entregue. Substitua o título, o resumo, as tecnologias e os links por informação verificada.",
    },
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    role: { en: "Design & Front-End Engineering", pt: "Design e Engenharia Front-End" },
    year: "2026",
    demoUrl: null,
    repoUrl: null,
    coverHue: 74,
  },
  {
    id: "concept-hero-3d",
    kind: "conceptual",
    index: "02",
    title: {
      en: "Beyond the Interface — Concept 3D Hero",
      pt: "Beyond the Interface — Conceito Hero 3D",
    },
    category: { en: "Creative Development / WebGL Concept", pt: "Desenvolvimento Criativo / Conceito WebGL" },
    description: {
      en: "Conceptual study: an interactive metallic sculpture composed with monumental kinetic typography (the hero itself, re-presented as a case study). Concept only — not client work.",
      pt: "Estudo conceptual: uma escultura metálica interativa composta com tipografia cinética monumental (o próprio hero, reapresentado como estudo). Conceito apenas — não é trabalho de cliente.",
    },
    technologies: ["Three.js", "React Three Fiber", "GSAP"],
    role: { en: "Concept, Motion & 3D Direction", pt: "Conceito, Movimento e Direção 3D" },
    year: "2026",
    demoUrl: "#hero",
    repoUrl: null,
    coverHue: 190,
  },
  {
    id: "real-slot-02",
    kind: "placeholder-real",
    index: "03",
    title: {
      en: "Real Project — To Be Added",
      pt: "Projeto Real — A Adicionar",
    },
    category: { en: "Web Experience", pt: "Experiência Web" },
    description: {
      en: "Second placeholder slot for a real project. Add verified name, context, results and links when available.",
      pt: "Segundo espaço reservado para um projeto real. Adicione nome, contexto, resultados e links verificados quando disponíveis.",
    },
    technologies: ["React", "GSAP", "Three.js"],
    role: { en: "Creative Development", pt: "Desenvolvimento Criativo" },
    year: "2026",
    demoUrl: null,
    repoUrl: null,
    coverHue: 280,
  },
];
