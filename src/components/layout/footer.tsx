import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { SITE_NAME, SOCIAL_LINKS } from "@/lib/site";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const year = new Date().getFullYear();

  const navLinks = [
    { href: "/", label: tNav("home") },
    { href: "/#trabajo", label: tNav("work") },
    { href: "/#sobre-mi", label: tNav("about") },
    { href: "/#stack", label: tNav("stack") },
    { href: "/#contacto", label: tNav("contact") },
  ];

  const socialLinks = [
    { href: SOCIAL_LINKS.github, label: "GitHub" },
    { href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
    { href: SOCIAL_LINKS.twitter, label: "X / Twitter" },
  ];

  return (
    <footer className="relative z-10 max-w-[1300px] mx-auto px-6 md:px-12 pt-20 pb-12 border-t border-border">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-8 lg:gap-12 mb-20">
        <div>
          <div className="font-display italic font-light text-3xl mb-4">
            esteban bernal
          </div>
          <p className="text-muted text-sm leading-relaxed max-w-[300px]">
            {t("brand")}
          </p>
        </div>

        <FooterColumn title={t("nav")} links={navLinks} />
        <FooterColumn title={t("social")} links={socialLinks} external />
      </div>

      <div className="border-t border-border pt-8 flex flex-wrap justify-between items-center gap-4 font-mono text-xs text-muted">
        <span>{t("copyright", { year })}</span>
        <span>{t("version")}</span>
      </div>

      <div className="font-display font-light text-[clamp(4rem,18vw,18rem)] leading-[0.85] tracking-[-0.04em] mt-20 -mb-[2vw] text-text text-center overflow-hidden">
        Esteban <em className="italic text-muted">Bernal</em>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  external = false,
}: {
  title: string;
  links: { href: string; label: string }[];
  external?: boolean;
}) {
  return (
    <div>
      <div className="font-mono text-[11px] text-muted uppercase tracking-widest mb-5">
        {title}
      </div>
      <ul className="flex flex-col gap-3 list-none">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href as never}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="text-text-soft text-sm hover:text-text transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
