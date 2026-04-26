/**
 * Constantes globales del sitio. Una sola fuente de verdad para SEO,
 * sitemap, robots, JSON-LD y metadata.
 */
export const SITE_URL = "https://estebanbernal.dev";

export const SITE_NAME = "Esteban Bernal";

export const SITE_TITLE = "Esteban Bernal — Software Developer";

export const SITE_DESCRIPTION =
  "Software developer afincado en España. Especializado en backend con SAP, ABAP y .NET, y cómodo en frontend con Next.js y React. Cubro el ciclo completo de un producto.";

export const SITE_LOCALE = "es_ES";

export const SITE_LANG = "es";

export const AUTHOR_EMAIL = "esteban.bernal@pm.me";

export const AUTHOR_LOCATION = {
  city: "España",
  country: "ES",
  timezone: "Europe/Madrid",
};

/** Handles públicos. Se usan también en JSON-LD `sameAs`. */
export const SOCIAL_LINKS = {
  github: "https://github.com/esteban-bernal",
  linkedin:
    "https://www.linkedin.com/in/esteban-bernal-mart%C3%ADnez-320995352/",
  twitter: "https://x.com/esteban_bernall",
} as const;
