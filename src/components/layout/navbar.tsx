import { useTranslations } from "next-intl";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Link } from "@/i18n/navigation";

export function Navbar() {
  const t = useTranslations("nav");

  const navLinks = [
    { href: "/", label: t("home") },
    { href: "/#trabajo", label: t("work") },
    { href: "/#sobre-mi", label: t("about") },
    { href: "/#stack", label: t("stack") },
    { href: "/#contacto", label: t("contact") },
  ] as const;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex justify-between items-center backdrop-blur-xl bg-bg/70 flex-wrap gap-3">
      <Link
        href="/"
        className="font-display italic font-light text-[22px] tracking-tight"
      >
        esteban bernal
      </Link>

      <ul className="flex gap-1 bg-surface p-1.5 rounded-full border border-border list-none order-3 w-full justify-center md:order-2 md:w-auto">
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-[13px] text-muted hover:text-text px-4 py-2 rounded-full transition-colors hover:bg-surface-2 inline-block"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 font-mono text-xs text-muted bg-surface border border-border px-3.5 py-2 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-signal shadow-[0_0_10px_var(--color-signal)] animate-pulse-slow" />
          <span>{t("available")}</span>
        </div>
        <LanguageSwitcher />
      </div>
    </nav>
  );
}
