/** UI copy dictionary (EN default, PT alternate). Content data lives in src/data. */
export const dictionary = {
  en: {
    nav: { about: "About", work: "Work", expertise: "Expertise", lab: "Creative Lab", journey: "Journey", contact: "Contact", menu: "Menu", close: "Close" },
    hero: {
      explore: "Explore My Work",
      contactMe: "Contact Me",
      scroll: "Scroll to explore",
      available: "Creative Developer — Portfolio 2026",
    },
    marquee: ["Creative Development", "Software Engineering", "Web Design", "Motion & 3D", "UI/UX"],
    about: {
      label: "About",
      heading: "The developer behind the code",
      narrative:
        "I believe great digital products are built where engineering meets creativity. My work explores the relationship between visual communication, software development and meaningful user experiences.",
      philosophyTitle: "Philosophy",
      philosophy:
        "Precision in engineering, sensitivity in design. Every pixel earns its place; every interaction has a reason to exist.",
      approachTitle: "Approach",
      approach:
        "I treat each project as a product problem first — audience, goals, constraints — and only then as an interface to be designed and built.",
      focusTitle: "Focus areas",
      focus: ["Frontend engineering", "Interactive 3D & WebGL", "Motion design", "UI/UX & Web Design", "AI & automation"],
    },
    work: {
      label: "Selected Work",
      heading: "Selected projects, honestly presented.",
      note: "Real projects will appear here as they are verified. Conceptual work is labelled as such — nothing is dressed up as shipped client work.",
      liveDemo: "Live demo",
      repository: "Repository",
      unavailable: "Available soon",
      role: "Role",
      conceptualBadge: "Conceptual — not client work",
      placeholderBadge: "Placeholder slot",
      viewCase: "View in page",
    },
    expertise: {
      label: "Expertise",
      heading: "What I can build",
      note: "Capabilities over percentages — this is work, not a scoreboard.",
    },
    lab: {
      label: "Creative Lab",
      heading: "Experiments, isolated and live",
      note: "Small prototypes exploring interaction, motion and WebGL techniques. Each experiment is modular and independent.",
      exp1Title: "Particle Field",
      exp1Desc: "A 2D canvas particle system that reacts to pointer proximity. Move your pointer inside.",
      exp2Title: "Magnetic Type",
      exp2Desc: "Letters are attracted to magnetic fields — a type experiment. Hover or touch the word.",
      exp3Title: "Timeline Playground",
      exp3Desc: "A GSAP timeline choreography. Replay the sequence any time.",
      replay: "Replay timeline",
    },
    experience: {
      label: "Journey",
      heading: "Experience & milestones",
      placeholderTag: "Placeholder",
    },
    contact: {
      label: "Contact",
      heading: "Have an idea worth building?",
      sub: "Tell me about the project — the form validates your message locally. Direct email works right now.",
      name: "Your name",
      email: "Email",
      message: "Project details",
      messagePlaceholder: "What are we building? Timeline, goals, references…",
      send: "Send message",
      sending: "Sending…",
      orEmail: "or write directly to",
      errors: {
        name: "Please enter your name (min. 2 characters).",
        email: "Please enter a valid email address.",
        message: "Please add a few details about the project (min. 10 characters).",
      },
      statusNotConfigured:
        "Message validated — but no backend/email service is configured yet, so nothing was sent. See README.md ('Contact form integration') to connect it, or email me directly.",
    },
    footer: {
      backToTop: "Back to top",
      rights: "© 2026 Jeremias Cafunda Baptista. Built with intent.",
    },
  },
  pt: {
    nav: { about: "Sobre", work: "Trabalho", expertise: "Expertise", lab: "Lab Criativo", journey: "Percurso", contact: "Contacto", menu: "Menu", close: "Fechar" },
    hero: {
      explore: "Explorar o Trabalho",
      contactMe: "Fale Comigo",
      scroll: "Deslize para explorar",
      available: "Developer Criativo — Portfólio 2026",
    },
    marquee: ["Desenvolvimento Criativo", "Engenharia de Software", "Web Design", "Movimento & 3D", "UI/UX"],
    about: {
      label: "Sobre",
      heading: "O developer por trás do código",
      narrative:
        "Acredito que os melhores produtos digitais surgem quando engenharia e criatividade se encontram. O meu trabalho explora a relação entre comunicação visual, desenvolvimento de software e experiências relevantes para as pessoas.",
      philosophyTitle: "Filosofia",
      philosophy:
        "Precisão na engenharia, sensibilidade no design. Cada pixel ganha o seu lugar; cada interação tem uma razão de existir.",
      approachTitle: "Abordagem",
      approach:
        "Trato cada projeto primeiro como um problema de produto — público, objetivos, restrições — e só depois como uma interface a desenhar e construir.",
      focusTitle: "Áreas de foco",
      focus: ["Engenharia frontend", "3D interativo & WebGL", "Motion design", "UI/UX & Web Design", "IA & automação"],
    },
    work: {
      label: "Trabalho Selecionado",
      heading: "Projetos selecionados, apresentados com honestidade.",
      note: "Projetos reais aparecem aqui à medida que forem verificados. Trabalho conceptual é identificado como tal — nada é disfarçado de trabalho de cliente entregue.",
      liveDemo: "Demo ao vivo",
      repository: "Repositório",
      unavailable: "Disponível em breve",
      role: "Função",
      conceptualBadge: "Conceptual — não é trabalho de cliente",
      placeholderBadge: "Espaço placeholder",
      viewCase: "Ver na página",
    },
    expertise: {
      label: "Expertise",
      heading: "O que sei construir",
      note: "Capacidades em vez de percentagens — isto é trabalho, não um marcador.",
    },
    lab: {
      label: "Lab Criativo",
      heading: "Experiências isoladas e ao vivo",
      note: "Protótipos pequenos que exploram interação, movimento e técnicas WebGL. Cada experiência é modular e independente.",
      exp1Title: "Campo de Partículas",
      exp1Desc: "Um sistema de partículas em canvas 2D que reage à proximidade do ponteiro. Mova o ponteiro lá dentro.",
      exp2Title: "Tipo Magnético",
      exp2Desc: "As letras são atraídas por campos magnéticos — uma experiência tipográfica. Passe o cursor ou toque na palavra.",
      exp3Title: "Playground de Timeline",
      exp3Desc: "Uma coreografia de timeline GSAP. Reexecute a sequência quando quiser.",
      replay: "Reexecutar timeline",
    },
    experience: {
      label: "Percurso",
      heading: "Experiência e marcos",
      placeholderTag: "Placeholder",
    },
    contact: {
      label: "Contacto",
      heading: "Tem uma ideia que vale a pena construir?",
      sub: "Conte-me sobre o projeto — o formulário valida a mensagem localmente. O email direto funciona já.",
      name: "O seu nome",
      email: "Email",
      message: "Detalhes do projeto",
      messagePlaceholder: "O que vamos construir? Prazo, objetivos, referências…",
      send: "Enviar mensagem",
      sending: "A enviar…",
      orEmail: "ou escreva diretamente para",
      errors: {
        name: "Introduza o seu nome (mín. 2 caracteres).",
        email: "Introduza um endereço de email válido.",
        message: "Adicione alguns detalhes sobre o projeto (mín. 10 caracteres).",
      },
      statusNotConfigured:
        "Mensagem validada — mas ainda não há backend/serviço de email configurado, por isso nada foi enviado. Veja o README.md ('Integração do formulário de contacto') para ligar, ou escreva-me diretamente.",
    },
    footer: {
      backToTop: "Voltar ao topo",
      rights: "© 2026 Jeremias Cafunda Baptista. Construído com intenção.",
    },
  },
} as const;

type Widen<T> = {
  [K in keyof T]: T[K] extends readonly string[]
    ? readonly string[]
    : T[K] extends object
      ? Widen<T[K]>
      : string;
};

/** Structural type both locales satisfy (literal types widened to string). */
export type Dictionary = Widen<(typeof dictionary)["en"]>;
