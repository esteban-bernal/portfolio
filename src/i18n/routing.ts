import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  // "always" = la URL siempre lleva prefijo (/es, /en).
  // Visitar / redirige a /es. Cero ambigüedad y middleware más fiable.
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];
