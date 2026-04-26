import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/ui/reveal";
import { resolveAvatar } from "@/lib/assets";
import { AUTHOR_EMAIL, SITE_NAME, SOCIAL_LINKS } from "@/lib/site";

const socials = [
  { href: SOCIAL_LINKS.github, label: "GitHub" },
  { href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
  { href: SOCIAL_LINKS.twitter, label: "X / Twitter" },
];

export function Contact() {
  const t = useTranslations("contact");
  const avatarSrc = resolveAvatar();

  return (
    <section
      id="contacto"
      className="relative z-10 mx-auto max-w-[1300px] px-6 py-32 md:px-12"
    >
      <Reveal>
        <div className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[32px] border border-border bg-surface px-8 py-16 md:px-12 md:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[260px]"
            style={{
              background:
                "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.08), transparent 65%)",
            }}
          />

          <div className="relative flex flex-col items-center gap-7 text-center">
            {avatarSrc && (
              <div className="relative h-20 w-20 overflow-hidden rounded-full border border-border bg-surface-2 shadow-[0_0_0_4px_var(--color-bg)]">
                <Image
                  src={avatarSrc}
                  alt={`Retrato de ${SITE_NAME}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
            )}

            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/60 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
              <span className="text-signal">✦</span>
              {t("pill")}
            </span>

            <h2 className="max-w-[820px] font-display text-[clamp(2.25rem,5.2vw,4.25rem)] font-light leading-[1.05] tracking-[-0.02em] text-text-soft">
              {t.rich("title", {
                em: (chunks) => (
                  <em className="font-normal italic text-text">{chunks}</em>
                ),
              })}
            </h2>

            <p className="max-w-[560px] text-base leading-relaxed text-muted md:text-lg">
              {t("subtitle")}
            </p>

            <Link
              href={`mailto:${AUTHOR_EMAIL}`}
              className="group mt-4 inline-flex max-w-full items-center gap-3 rounded-full border border-border bg-bg/60 px-6 py-4 transition-all hover:-translate-y-0.5 hover:border-border-strong hover:bg-bg md:px-8 md:py-5"
            >
              <span className="truncate font-display text-[clamp(1.25rem,3vw,2.5rem)] font-light italic text-text">
                {AUTHOR_EMAIL}
              </span>
              <span className="font-display text-2xl text-text-soft transition-transform group-hover:translate-x-1 md:text-3xl">
                →
              </span>
            </Link>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              {socials.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/40 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-text-soft transition-colors hover:border-border-strong hover:text-text"
                >
                  {s.label}
                  <span aria-hidden className="text-muted">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
