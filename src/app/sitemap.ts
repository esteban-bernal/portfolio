import type { MetadataRoute } from "next";

import { routing } from "@/i18n/routing";
import { getAllProjects } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

/**
 * Sitemap dinámico con alternates por locale.
 * Genera una entrada por idioma (es, en) para la home y para cada proyecto.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const slugs = getAllProjects("es").map((p) => p.slug);

  const urlForLocale = (locale: string, path: string) =>
    locale === routing.defaultLocale
      ? `${SITE_URL}${path}`
      : `${SITE_URL}/${locale}${path}`;

  const homeAlternates = Object.fromEntries(
    routing.locales.map((l) => [l, urlForLocale(l, "/")]),
  );

  const home: MetadataRoute.Sitemap = routing.locales.map((locale) => ({
    url: urlForLocale(locale, "/"),
    lastModified: now,
    changeFrequency: "monthly",
    priority: locale === routing.defaultLocale ? 1 : 0.9,
    alternates: { languages: homeAlternates },
  }));

  const projects: MetadataRoute.Sitemap = slugs.flatMap((slug) => {
    const projectAlternates = Object.fromEntries(
      routing.locales.map((l) => [l, urlForLocale(l, `/proyectos/${slug}`)]),
    );
    return routing.locales.map((locale) => ({
      url: urlForLocale(locale, `/proyectos/${slug}`),
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: locale === routing.defaultLocale ? 0.8 : 0.7,
      alternates: { languages: projectAlternates },
    }));
  });

  return [...home, ...projects];
}
