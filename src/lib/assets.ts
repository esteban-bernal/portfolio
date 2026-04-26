import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.join(process.cwd(), "public");

export function publicFileExists(publicPath: string): boolean {
  if (!publicPath) return false;
  const clean = publicPath.startsWith("/") ? publicPath.slice(1) : publicPath;
  return fs.existsSync(path.join(PUBLIC_DIR, clean));
}

export function resolveCover(
  coverFromFrontmatter: string | undefined,
  slug: string,
): string | undefined {
  if (coverFromFrontmatter && publicFileExists(coverFromFrontmatter)) {
    return coverFromFrontmatter;
  }
  const candidates = [
    `/projects/${slug}/cover.jpg`,
    `/projects/${slug}/cover.png`,
    `/projects/${slug}/cover.webp`,
    `/projects/${slug}/cover.jpeg`,
  ];
  for (const c of candidates) {
    if (publicFileExists(c)) return c;
  }
  return undefined;
}

export function resolvePortrait(): string | undefined {
  const candidates = ["/me.jpg", "/me.png", "/me.webp", "/me.jpeg"];
  for (const c of candidates) {
    if (publicFileExists(c)) return c;
  }
  return undefined;
}

export function resolveAvatar(): string | undefined {
  const candidates = [
    "/me-avatar.jpg",
    "/me-avatar.png",
    "/me-avatar.webp",
    "/me-avatar.jpeg",
  ];
  for (const c of candidates) {
    if (publicFileExists(c)) return c;
  }
  return resolvePortrait();
}

/**
 * Foto editorial "recuerdo" que se usa como inset dentro del cuerpo de
 * "Sobre mí" — pequeña, con caption. Acepta `/me-recuerdo.{ext}`.
 * Devuelve undefined si no existe.
 */
export function resolveMemory(): string | undefined {
  const candidates = [
    "/me-recuerdo.jpg",
    "/me-recuerdo.png",
    "/me-recuerdo.webp",
    "/me-recuerdo.jpeg",
  ];
  for (const c of candidates) {
    if (publicFileExists(c)) return c;
  }
  return undefined;
}
