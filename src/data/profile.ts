import type { Profile } from "@/types";

/** All personal content lives here. Edit freely — components only render. */
export const profile: Profile = {
  firstName: "Jeremias",
  middleName: "Cafunda",
  lastName: "Baptista",
  fullName: "Jeremias Cafunda Baptista",
  roles: [
    { en: "Creative Developer", pt: "Developer Criativo" },
    { en: "Software Engineer", pt: "Engenheiro de Software" },
    { en: "Web Designer", pt: "Web Designer" },
  ],
  statement: {
    en: "Engineering ideas. Designing experiences. Building the future.",
    pt: "Transformo ideias em experiências digitais. Uno design, engenharia e tecnologia para construir o futuro.",
  },
  signature: {
    en: "I transform ideas into meaningful digital experiences through design, engineering and technology.",
    pt: "Transformo ideias em experiências digitais significativas através de design, engenharia e tecnologia.",
  },
  // TODO: replace with the real contact email when ready to receive mail.
  email: "hello@example.com",
  location: { en: "Available worldwide · Remote", pt: "Disponível globalmente · Remoto" },
  socials: [
    // TODO: fill href with real profile URLs. "" shows a disabled state.
    { label: "GitHub", href: "" },
    { label: "LinkedIn", href: "" },
  ],
};
