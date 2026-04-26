"use client";

import { useLocale } from "next-intl";
import { useTransition } from "react";

import { usePathname, useRouter } from "@/i18n/navigation";

/**
 * Toggle ES ↔ EN. Mantiene el pathname actual al cambiar de idioma.
 * Pequeño y discreto — pill mono igual que el resto del sistema.
 */
export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const target = locale === "es" ? "en" : "es";
  const label = target.toUpperCase();

  return (
    <button
      type="button"
      aria-label={`Cambiar idioma a ${label}`}
      disabled={pending}
      onClick={() => {
        startTransition(() => {
          // @ts-expect-error pathname tipado via next-intl
          router.replace(pathname, { locale: target });
        });
      }}
      className="font-mono text-[11px] uppercase tracking-widest text-muted transition-colors hover:text-text disabled:opacity-50"
    >
      {label}
    </button>
  );
}
