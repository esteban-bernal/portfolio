import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";

import { MarkdownBody } from "@/components/ui/markdown-body";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import type { ProjectMeta } from "@/types";

type RouteParams = { locale: string; slug: string };
type PageProps = { params: Promise<RouteParams> };

export function generateStaticParams() {
  // Cross product de locales × slugs
  const slugs = getAllProjects("es").map((p) => p.slug);
  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug, locale);
  if (!project) return {};

  const url =
    locale === routing.defaultLocale
      ? `${SITE_URL}/proyectos/${slug}`
      : `${SITE_URL}/${locale}/proyectos/${slug}`;

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical:
        locale === routing.defaultLocale
          ? `/proyectos/${slug}`
          : `/${locale}/proyectos/${slug}`,
      languages: {
        es: `/proyectos/${slug}`,
        en: `/en/proyectos/${slug}`,
      },
    },
    openGraph: {
      title: project.title,
      description: project.description,
      url,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProjectBySlug(slug, locale);
  if (!project) notFound();

  const t = await getTranslations("project");

  const all = getAllProjects(locale);
  const idx = all.findIndex((p) => p.slug === slug);
  const prev = idx > 0 ? all[idx - 1] : null;
  const next = idx < all.length - 1 ? all[idx + 1] : null;

  const url =
    locale === routing.defaultLocale
      ? `${SITE_URL}/proyectos/${slug}`
      : `${SITE_URL}/${locale}/proyectos/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    headline: project.title,
    description: project.description,
    url,
    datePublished: `${project.year}-01-01`,
    inLanguage: locale,
    author: { "@id": `${SITE_URL}#person`, "@type": "Person", name: SITE_NAME },
    creator: { "@id": `${SITE_URL}#person`, "@type": "Person", name: SITE_NAME },
    keywords: project.stack.join(", "),
  };

  return (
    <article className="relative z-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-[1100px] px-6 pt-32 md:px-12">
        <Link
          href="/#trabajo"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted transition-colors hover:text-text"
        >
          <span className="transition-transform group-hover:-translate-x-1">
            ←
          </span>
          {t("back")}
        </Link>
      </div>

      <header className="mx-auto max-w-[1100px] px-6 pb-12 pt-10 md:px-12">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-widest text-muted">
          <span className="text-signal">{project.year}</span>
          <span aria-hidden>·</span>
          <span>{project.role}</span>
          {project.duration && (
            <>
              <span aria-hidden>·</span>
              <span>{project.duration}</span>
            </>
          )}
          {project.client && (
            <>
              <span aria-hidden>·</span>
              <span>{project.client}</span>
            </>
          )}
        </div>

        <h1 className="mt-6 max-w-[20ch] font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-light leading-[1.02] tracking-[-0.025em] text-text-soft">
          {emphasizeLastWord(project.title)}
        </h1>

        <p className="mt-8 max-w-[60ch] text-[clamp(1.125rem,1.6vw,1.375rem)] leading-[1.55] text-text-soft">
          {project.description}
        </p>
      </header>

      <InfoGrid project={project} t={t} />

      <div className="mx-auto mt-16 max-w-[1300px] px-6 md:px-12">
        <Cover project={project} />
      </div>

      <div className="mx-auto mt-20 max-w-[1100px] px-6 md:px-12">
        <MarkdownBody content={project.content} />
      </div>

      <CTAs demo={project.demo} repo={project.repo} t={t} />
      <PrevNext prev={prev} next={next} t={t} />
    </article>
  );
}

function InfoGrid({
  project,
  t,
}: {
  project: ProjectMeta;
  t: Awaited<ReturnType<typeof getTranslations<"project">>>;
}) {
  const rows: { label: string; value: string }[] = [
    { label: t("client"), value: project.client ?? "—" },
    { label: t("sector"), value: project.sector ?? "—" },
    { label: t("role"), value: project.role },
    { label: t("stack"), value: project.stack.join(" · ") },
  ];

  return (
    <div className="mx-auto mt-12 max-w-[1100px] border-y border-border px-6 py-8 md:px-12">
      <dl className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {rows.map((r) => (
          <div key={r.label} className="flex flex-col gap-2">
            <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
              {r.label}
            </dt>
            <dd className="text-sm leading-snug text-text-soft">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Cover({ project }: { project: ProjectMeta }) {
  if (project.cover) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-border bg-surface-2">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          sizes="(max-width: 1300px) 100vw, 1300px"
          className="object-cover"
          priority
        />
      </div>
    );
  }
  const initial = project.title.trim().charAt(0).toUpperCase();
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-border bg-surface-2">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(at 25% 20%, rgba(255,255,255,0.08), transparent 60%), radial-gradient(at 80% 80%, rgba(212,255,0,0.05), transparent 60%)",
        }}
      />
      <span className="absolute inset-0 flex items-center justify-center font-display text-[14rem] italic font-light text-text/40">
        {initial}
      </span>
    </div>
  );
}

function CTAs({
  demo,
  repo,
  t,
}: {
  demo?: string;
  repo?: string;
  t: Awaited<ReturnType<typeof getTranslations<"project">>>;
}) {
  if (!demo && !repo) return null;
  return (
    <div className="mx-auto mt-16 flex max-w-[1100px] flex-wrap gap-3 px-6 md:px-12">
      {demo && (
        <Link
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full bg-text px-6 py-3.5 text-sm font-medium text-bg transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(255,255,255,0.15)]"
        >
          {t("demo")}
          <span className="transition-transform group-hover:translate-x-1">↗</span>
        </Link>
      )}
      {repo && (
        <Link
          href={repo}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full border border-border bg-surface px-6 py-3.5 text-sm text-text-soft transition-all hover:-translate-y-0.5 hover:border-border-strong hover:text-text"
        >
          {t("repo")}
          <span className="transition-transform group-hover:translate-x-1">↗</span>
        </Link>
      )}
    </div>
  );
}

function PrevNext({
  prev,
  next,
  t,
}: {
  prev: ProjectMeta | null;
  next: ProjectMeta | null;
  t: Awaited<ReturnType<typeof getTranslations<"project">>>;
}) {
  if (!prev && !next) return null;
  return (
    <nav className="mx-auto mt-24 grid max-w-[1100px] grid-cols-1 gap-4 border-t border-border px-6 py-12 md:grid-cols-2 md:px-12">
      {prev ? (
        <Link
          href={`/proyectos/${prev.slug}`}
          className="group flex flex-col gap-2 rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-border-strong"
        >
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
            ← {t("previous")}
          </span>
          <span className="font-display text-xl font-light text-text-soft transition-colors group-hover:text-text">
            {prev.title}
          </span>
        </Link>
      ) : (
        <span aria-hidden />
      )}
      {next ? (
        <Link
          href={`/proyectos/${next.slug}`}
          className="group flex flex-col items-end gap-2 rounded-2xl border border-border bg-surface p-6 text-right transition-all hover:-translate-y-1 hover:border-border-strong"
        >
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
            {t("next")} →
          </span>
          <span className="font-display text-xl font-light text-text-soft transition-colors group-hover:text-text">
            {next.title}
          </span>
        </Link>
      ) : (
        <span aria-hidden />
      )}
    </nav>
  );
}

function emphasizeLastWord(title: string): React.ReactNode {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) {
    return <em className="font-normal italic text-text">{title}</em>;
  }
  const last = words.pop();
  return (
    <>
      {words.join(" ")}{" "}
      <em className="font-normal italic text-text">{last}</em>
    </>
  );
}
