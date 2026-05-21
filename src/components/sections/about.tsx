import { useTranslations } from "next-intl";
import Image from "next/image";

import { EditorialInset } from "@/components/ui/editorial-inset";
import { Reveal } from "@/components/ui/reveal";
import { resolveMemory, resolvePortrait } from "@/lib/assets";
import { SITE_NAME } from "@/lib/site";

export function About() {
  const t = useTranslations("about");
  const portraitSrc = resolvePortrait();
  const memorySrc = resolveMemory();

  const experience = [
    {
      period: `2023 — ${t("experiencePresent")}`,
      role: "Software Developer",
      company: "Litalsa",
    },
  ];

  const emRender = (chunks: React.ReactNode) => (
    <em className="font-normal italic text-text">{chunks}</em>
  );
  const strongRender = (chunks: React.ReactNode) => (
    <strong className="font-normal text-text">{chunks}</strong>
  );

  return (
    <section
      id="sobre-mi"
      className="relative z-10 mx-auto max-w-[1100px] px-6 py-32 md:px-12"
    >
      <div className="grid grid-cols-1 gap-14 md:grid-cols-[1fr_1.5fr] md:gap-16">
        <Reveal className="md:sticky md:top-28 md:self-start">
          <Portrait src={portraitSrc} />
          <div className="mt-6 flex flex-col gap-1 font-mono text-[11px] uppercase tracking-widest text-muted">
            <span className="text-text-soft">{SITE_NAME}</span>
            <span>{t("location")}</span>
          </div>
        </Reveal>

        <div className="flex flex-col gap-14">
          <Reveal delay={0.08}>
            <header className="flex flex-col gap-5">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                <span className="text-text">✦</span>
                {t("pill")}
              </span>

              <h2 className="font-display text-[clamp(2rem,4.2vw,3.25rem)] font-light leading-[1.1] tracking-[-0.02em] text-text-soft">
                {t.rich("title", { em: emRender })}
              </h2>
            </header>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="flex flex-col gap-5 text-[17px] leading-[1.7] text-text-soft">
              <p>{t.rich("p1", { strong: strongRender })}</p>
              <p>{t.rich("p2", { strong: strongRender })}</p>

              {memorySrc && (
                <EditorialInset
                  src={memorySrc}
                  alt={t("memoryAlt")}
                  caption={t("memoryCaption")}
                  meta={t("memoryMeta")}
                  aspect="4/3"
                  align="left"
                />
              )}

              <p>{t("p3")}</p>
              <p>{t.rich("p4", { strong: strongRender })}</p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="flex flex-col gap-6 border-t border-border pt-10">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                {t("experience")}
              </span>

              <ul className="flex flex-col divide-y divide-border">
                {experience.map((item) => (
                  <li
                    key={item.period}
                    className="grid grid-cols-[100px_1fr] items-baseline gap-6 py-5 md:grid-cols-[110px_1fr]"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                      {item.period}
                    </span>
                    <div className="flex flex-col gap-1">
                      <span className="font-display text-xl font-light text-text-soft">
                        {item.role}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                        {item.company}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Portrait({ src }: { src?: string }) {
  if (src) {
    return (
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-surface-2">
        <Image
          src={src}
          alt={`Retrato de ${SITE_NAME}`}
          fill
          sizes="(max-width: 768px) 100vw, 40vw"
          className="object-cover"
          priority
        />
      </div>
    );
  }
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-surface-2">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(at 30% 25%, rgba(255,255,255,0.08), transparent 60%), radial-gradient(at 80% 85%, rgba(212,255,0,0.05), transparent 60%)",
        }}
      />
      <span className="absolute inset-0 flex items-center justify-center font-display text-3xl italic font-light text-text/40">
        Tu foto
      </span>
    </div>
  );
}
