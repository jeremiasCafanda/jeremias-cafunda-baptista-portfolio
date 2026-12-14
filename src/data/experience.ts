import type { ExperienceItem } from "@/types";

/**
 * Journey timeline. No verified history was provided yet —
 * entries are explicit placeholders. Replace with real education,
 * experience, independent projects and certifications.
 */
export const experience: ExperienceItem[] = [
  {
    id: "placeholder-education",
    period: "—",
    title: { en: "Education — To Be Added", pt: "Educação — A Adicionar" },
    organization: { en: "Institution placeholder", pt: "Instituição (placeholder)" },
    description: {
      en: "Replace this entry with verified education: degree, institution and years.",
      pt: "Substitua esta entrada por educação verificada: curso, instituição e anos.",
    },
    placeholder: true,
  },
  {
    id: "placeholder-experience",
    period: "—",
    title: { en: "Professional Experience — To Be Added", pt: "Experiência Profissional — A Adicionar" },
    organization: { en: "Company placeholder", pt: "Empresa (placeholder)" },
    description: {
      en: "Replace this entry with verified professional experience and responsibilities.",
      pt: "Substitua esta entrada por experiência profissional verificada e responsabilidades.",
    },
    placeholder: true,
  },
  {
    id: "placeholder-milestones",
    period: "—",
    title: { en: "Certifications & Milestones — To Be Added", pt: "Certificações e Marcos — A Adicionar" },
    organization: { en: "Certification placeholder", pt: "Certificação (placeholder)" },
    description: {
      en: "Add real certifications, awards or milestones here — only verified information.",
      pt: "Adicione certificações, prémios ou marcos reais — apenas informação verificada.",
    },
    placeholder: true,
  },
];
