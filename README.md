# Jeremias Cafunda Baptista — Portfolio

**BEYOND THE INTERFACE** — an immersive personal portfolio for a Creative
Developer, Software Engineer & Web Designer.

Dark, premium, experimental, futuristic and editorial. Monumental
typography meets an interactive metallic 3D sculpture, scroll-driven
GSAP storytelling and a live creative-coding lab. Bilingual (EN ⇄ PT)
with a switcher in the navigation.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

If port 3000 is already in use on your machine:

```bash
npm run dev -- -p 3100
```

Production:

```bash
npm run build
npm run start -- -p 3100
```

Other scripts: `npm run typecheck` (strict TypeScript, no emit).

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) · React 19 · TypeScript (strict) |
| Styling | Tailwind CSS v4 (CSS-first) + design tokens in `src/styles/tokens.css` |
| Motion | GSAP + ScrollTrigger (+ `@gsap/react` `useGSAP`) for timelines/scroll storytelling |
| Micro-interactions | Motion (`motion/react`) — mobile menu transitions only |
| 3D | Three.js + React Three Fiber 9 (hero sculpture, hero scene is code-split) |
| Smooth scroll | Lenis, synced to GSAP ticker + `ScrollTrigger.update` |
| Icons / fonts | Lucide React · Space Grotesk + Inter via `next/font` |

Deliberately **not** installed: `@react-three/drei` and postprocessing —
the hero scene needs neither. Add them only when a section requires them.

Animation ownership rule: GSAP owns timelines and scroll effects;
Motion owns component/menu transitions. Never both on the same element.

## Structure

```
src/
  app/            layout.tsx · page.tsx · globals.css
  components/
    layout/       Navigation (Motion menu) · SmoothScroll (Lenis) · Footer
    hero/         Hero (kinetic type) · HeroScene (R3F sculpture)
    about/        About (scroll word-reveal)
    projects/     Projects (clip reveals, generated covers)
    expertise/    Expertise (no percentage bars, by design)
    creative-lab/ ParticleField · MagneticType · TimelinePlayground
    experience/   Experience timeline
    contact/      Contact (validated form)
    animations/   (shared reveal helpers live in lib/gsap.ts)
    ui/           SectionHeading · Magnetic · CustomCursor · Marquee
    i18n/         LanguageProvider (EN/PT context)
  data/           profile.ts · projects.ts · skills.ts · experience.ts
  lib/            dictionary.ts (UI copy) · gsap.ts (plugins + reveals)
  hooks/          (component-level hooks live beside their components)
  styles/         tokens.css — colors, type, spacing, motion tokens
  types/          index.ts — Profile, Project, SkillCategory, ExperienceItem
```

## Editing content (no component code needed)

Everything personal lives in `src/data/`:

- **`profile.ts`** — name, roles, statement, signature, email, location,
  socials. Replace `email` (`hello@example.com` placeholder) and the
  GitHub/LinkedIn URLs (empty string renders a disabled “soon” chip —
  never a fake link).
- **`projects.ts`** — selected work. Two slots are explicitly marked
  `placeholder-real` (reserved for real projects) and one is
  `conceptual` (labelled in the UI as not client work). Replace with
  verified titles, descriptions, technologies and links
  (`demoUrl`/`repoUrl` = `null` renders an unavailable state).
- **`skills.ts`** — expertise categories and technology items.
- **`experience.ts`** — journey timeline. Current rows are explicit
  placeholders; replace with verified education/experience/milestones.

All strings are bilingual: `{ en: "…", pt: "…" }`. UI chrome copy lives
in `src/lib/dictionary.ts`.

## Design system

Tokens in `src/styles/tokens.css`, surfaced as Tailwind v4 theme colors
(`bg-ink`, `text-bone`, `text-accent`, `border-line`, …):

- Ink `#0a0a0b` · Charcoal `#111113` · Surface `#161618`
- Bone (warm white) `#f4f1ea` · Muted `#9a9aa0` · **Accent electric lime `#c8ff00`**
- Space Grotesk (display) + Inter (body), fluid `clamp()` type scale
- Motion easings/durations as tokens; every animation respects
  `prefers-reduced-motion` (content remains fully usable, statically)

## Contact form integration

The form validates on the client (name, email format, message length)
and then shows an honest **“validated — no backend configured”** status.
Nothing is sent and no fake success is claimed.

To make it deliver mail, pick one:

1. **Form service (fastest):** create a form at Formspree/Web3Forms,
   then in `src/components/contact/Contact.tsx` replace the
   `setStatus("not-configured")` branch of `onSubmit` with a
   `fetch("https://formspree.io/f/<id>", { method: "POST", body: formData })`
   and show success/error from the response.
2. **Own backend:** add an `src/app/api/contact/route.ts` that validates
   server-side and sends via Resend/SMTP (secrets in `.env.local`,
   never committed), then `fetch("/api/contact", …)` from the same handler.

Until then, the direct `mailto:` link in the contact section works.

## QA

See [`QA_REPORT.md`](./QA_REPORT.md) — build, typecheck, browser
rendering, interaction tests and Lighthouse results (Accessibility,
Best Practices and SEO all at 100 in the final run).
