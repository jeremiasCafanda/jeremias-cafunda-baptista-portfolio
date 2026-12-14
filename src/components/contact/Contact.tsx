"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, Send, Github, Linkedin } from "lucide-react";
import { gsap, useGSAP, initReveals, prefersReducedMotion } from "@/lib/gsap";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function socialIcon(label: string) {
  if (label.toLowerCase() === "github") return Github;
  if (label.toLowerCase() === "linkedin") return Linkedin;
  return ArrowUpRight;
}

export function Contact() {
  const { t, L } = useLanguage();
  const scope = useRef<HTMLElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<null | "not-configured">(null);

  useGSAP(
    () => {
      initReveals(scope.current!);
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".contact-outro",
        { xPercent: 4 },
        {
          xPercent: -4,
          ease: "none",
          scrollTrigger: { trigger: scope.current, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    },
    { scope }
  );

  function validateField(field: keyof Errors, value: string): string | undefined {
    if (field === "name") return value.trim().length >= 2 ? undefined : t.contact.errors.name;
    if (field === "email") return EMAIL_RE.test(value.trim()) ? undefined : t.contact.errors.email;
    return value.trim().length >= 10 ? undefined : t.contact.errors.message;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Errors = {
      name: validateField("name", name),
      email: validateField("email", email),
      message: validateField("message", message),
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    // Honest state: validated locally, but no backend/email service is wired up.
    setStatus("not-configured");
  }

  const inputCls =
    "w-full border-b border-line bg-transparent py-3 text-bone placeholder:text-muted/60 outline-none transition-colors focus:border-accent";
  const labelCls = "mb-1 block text-[0.72rem] font-semibold uppercase tracking-[0.25em] text-muted";

  return (
    <section id="contact" ref={scope} className="relative scroll-mt-24 overflow-hidden px-5 pb-0 pt-28 md:px-10 md:pt-40">
      <div className="mx-auto max-w-[90rem]">
        <SectionHeading index="07" label={t.contact.label} heading={t.contact.heading} />

        <div className="grid gap-16 lg:grid-cols-12">
          {/* Direct contact channels */}
          <div className="lg:col-span-5">
            <p data-reveal className="max-w-md text-lg leading-relaxed text-muted">
              {t.contact.sub}
            </p>

            <div data-reveal className="mt-10">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-muted">
                {t.contact.orEmail}
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="group mt-3 inline-flex items-center gap-3 font-display text-2xl font-semibold underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent md:text-3xl"
              >
                <Mail className="h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
                {profile.email}
              </a>
              <p className="mt-3 text-sm text-muted">{L(profile.location)}</p>
            </div>

            <ul data-reveal className="mt-10 flex flex-wrap gap-3">
              {profile.socials.map((social) => {
                const Icon = socialIcon(social.label);
                return social.href ? (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-bone/25 px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {social.label}
                    </a>
                  </li>
                ) : (
                  <li key={social.label}>
                    <span
                      className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-bone/20 px-5 py-2.5 text-sm text-muted"
                      aria-label={`${social.label}: ${t.work.unavailable}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {social.label} · {t.work.unavailable}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Form — client-side validation only until a backend is configured */}
          <form data-reveal onSubmit={onSubmit} noValidate className="lg:col-span-7" aria-label={t.contact.heading}>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={labelCls}>
                  {t.contact.name}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => setErrors((p) => ({ ...p, name: validateField("name", name) }))}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "error-name" : undefined}
                  className={inputCls}
                  placeholder="Jane Smith"
                />
                {errors.name ? (
                  <p id="error-name" role="alert" className="mt-2 text-sm text-red-300">
                    {errors.name}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor="contact-email" className={labelCls}>
                  {t.contact.email}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setErrors((p) => ({ ...p, email: validateField("email", email) }))}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "error-email" : undefined}
                  className={inputCls}
                  placeholder="jane@company.com"
                />
                {errors.email ? (
                  <p id="error-email" role="alert" className="mt-2 text-sm text-red-300">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-8">
              <label htmlFor="contact-message" className={labelCls}>
                {t.contact.message}
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onBlur={() => setErrors((p) => ({ ...p, message: validateField("message", message) }))}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "error-message" : undefined}
                className={`${inputCls} resize-y`}
                placeholder={t.contact.messagePlaceholder}
              />
              {errors.message ? (
                <p id="error-message" role="alert" className="mt-2 text-sm text-red-300">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03]"
            >
              {t.contact.send}
              <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </button>

            {status === "not-configured" ? (
              <p
                role="status"
                className="mt-6 max-w-xl border border-accent/40 bg-surface px-5 py-4 text-sm leading-relaxed text-bone/90"
              >
                {t.contact.statusNotConfigured}
              </p>
            ) : null}
          </form>
        </div>
      </div>

      {/* Monumental outro type */}
      <div aria-hidden="true" className="pointer-events-none mt-20 select-none overflow-hidden">
        <p className="contact-outro text-outline whitespace-nowrap text-center font-display text-[19vw] font-bold uppercase leading-[0.85] opacity-25">
          Let&apos;s Build
        </p>
      </div>
    </section>
  );
}
