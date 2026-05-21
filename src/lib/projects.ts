import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

import { resolveCover } from "@/lib/assets";
import type { Project, ProjectMeta } from "@/types";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

/**
 * Lee un .mdx y devuelve Project tipado.
 * El `slug` es el nombre del archivo base (sin sufijo de locale ni .mdx).
 */
function readProjectFile(filename: string, slug: string): Project {
  const filePath = path.join(PROJECTS_DIR, filename);
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  const coverFromFrontmatter = data.cover ? String(data.cover) : undefined;

  const meta: ProjectMeta = {
    slug,
    title: String(data.title ?? ""),
    description: String(data.description ?? ""),
    year: Number(data.year ?? new Date().getFullYear()),
    role: String(data.role ?? ""),
    duration: data.duration ? String(data.duration) : undefined,
    client: data.client ? String(data.client) : undefined,
    sector: data.sector ? String(data.sector) : undefined,
    cover: resolveCover(coverFromFrontmatter, slug),
    demo: data.demo ? String(data.demo) : undefined,
    repo: data.repo ? String(data.repo) : undefined,
    stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
    featured: Boolean(data.featured ?? false),
    sideProject: Boolean(data.sideProject ?? false),
  };

  return { ...meta, content };
}

/**
 * Resuelve el archivo .mdx para un slug y locale dados:
 *   1. Si locale != defaultLocale y existe `<slug>.<locale>.mdx`, usa ese.
 *   2. Si no, cae al `<slug>.mdx` (idioma por defecto).
 *   3. Si tampoco existe, devuelve null.
 */
function resolveProjectFile(slug: string, locale: string): string | null {
  if (locale !== "es") {
    const localized = `${slug}.${locale}.mdx`;
    if (fs.existsSync(path.join(PROJECTS_DIR, localized))) return localized;
  }
  const base = `${slug}.mdx`;
  if (fs.existsSync(path.join(PROJECTS_DIR, base))) return base;
  return null;
}

export function getAllProjects(locale: string = "es"): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];

  // Slugs únicos a partir de los archivos base (.mdx que no son `.<locale>.mdx`)
  const slugs = fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".mdx") && !/\.\w{2}\.mdx$/.test(f))
    .map((f) => f.replace(/\.mdx$/, ""));

  return slugs
    .map((slug) => {
      const filename = resolveProjectFile(slug, locale);
      return filename ? readProjectFile(filename, slug) : null;
    })
    .filter((p): p is Project => p !== null)
    .sort((a, b) => b.year - a.year);
}

export function getFeaturedProject(locale: string = "es"): Project | null {
  return (
    getAllProjects(locale).filter((p) => p.featured && !p.sideProject)[0] ??
    null
  );
}

export function getNonFeaturedProjects(locale: string = "es"): Project[] {
  return getAllProjects(locale).filter(
    (p) => !p.featured && !p.sideProject,
  );
}

export function getSideProjects(locale: string = "es"): Project[] {
  return getAllProjects(locale).filter((p) => p.sideProject);
}

export function getProjectBySlug(
  slug: string,
  locale: string = "es",
): Project | null {
  const filename = resolveProjectFile(slug, locale);
  return filename ? readProjectFile(filename, slug) : null;
}
