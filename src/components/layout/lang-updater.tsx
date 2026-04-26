"use client";

import { useLocale } from "next-intl";
import { useEffect } from "react";

/**
 * Mantiene el atributo `lang` del <html> sincronizado con el locale.
 * El root layout pone "es" estático; este efecto lo ajusta a "en"
 * cuando el visitante está en /en.
 */
export function LangUpdater() {
  const locale = useLocale();
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);
  return null;
}
