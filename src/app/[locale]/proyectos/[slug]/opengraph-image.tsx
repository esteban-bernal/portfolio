import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";

import { routing } from "@/i18n/routing";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

export const alt = "Caso de estudio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  const slugs = getAllProjects("es").map((p) => p.slug);
  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug, locale);
  if (!project) notFound();

  const words = project.title.trim().split(/\s+/);
  const lastWord = words.length > 1 ? words.pop() : null;
  const titleLead = words.join(" ");

  const localePath =
    locale === routing.defaultLocale ? "" : `/${locale}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background:
            "radial-gradient(ellipse at 20% 0%, rgba(255,255,255,0.06), transparent 60%)," +
            "radial-gradient(ellipse at 90% 100%, rgba(212,255,0,0.04), transparent 55%)," +
            "#080809",
          color: "#f0f0f1",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            fontFamily: "monospace",
            fontSize: 18,
            color: "#65656b",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: "#d4ff00" }}>{project.year}</span>
          <span>·</span>
          <span>{project.role}</span>
          {project.duration && (
            <>
              <span>·</span>
              <span>{project.duration}</span>
            </>
          )}
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: 88,
            lineHeight: 1.04,
            letterSpacing: "-0.025em",
            color: "#b0b0b3",
            maxWidth: 1050,
          }}
        >
          {lastWord ? (
            <>
              <span>{titleLead}&nbsp;</span>
              <span style={{ color: "#f0f0f1", fontStyle: "italic" }}>
                {lastWord}
              </span>
            </>
          ) : (
            <span style={{ color: "#f0f0f1", fontStyle: "italic" }}>
              {project.title}
            </span>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "monospace",
            fontSize: 16,
            color: "#65656b",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", maxWidth: 800 }}>
            {project.stack.slice(0, 5).map((tag) => (
              <span
                key={tag}
                style={{
                  border: "1px solid #1c1c20",
                  borderRadius: 999,
                  padding: "6px 14px",
                  color: "#b0b0b3",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <span>
            {SITE_URL.replace(/^https?:\/\//, "")}
            {localePath}/proyectos/{project.slug}
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
