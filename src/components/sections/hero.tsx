import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 pt-40 pb-20 max-w-[1300px] mx-auto relative z-10">
      <div className="inline-flex items-center gap-2 bg-surface border border-border px-4 py-2 rounded-full font-mono text-xs text-muted mb-8 self-start">
        <span className="text-text">✦</span>
        {t("pill")}
      </div>

      <h1 className="font-display text-[clamp(3rem,8vw,7.5rem)] leading-[1] tracking-[-0.03em] font-light max-w-[1100px] text-text-soft">
        {t.rich("title", {
          em: (chunks) => (
            <em className="italic text-text font-normal">{chunks}</em>
          ),
          br: () => <br />,
        })}
      </h1>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-12 items-end">
        <p className="text-base text-muted leading-relaxed max-w-[520px]">
          {t.rich("subtitle", {
            strong: (chunks) => (
              <strong className="text-text font-normal">{chunks}</strong>
            ),
          })}
        </p>

        <Link
          href="/#trabajo"
          className="group inline-flex items-center gap-3 bg-text text-bg px-6 py-3.5 rounded-full text-sm font-medium transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(255,255,255,0.15)] self-start w-fit"
        >
          {t("cta")}
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </section>
  );
}
