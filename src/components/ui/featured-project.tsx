"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRef, type CSSProperties, type MouseEvent } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { ProjectMeta } from "@/types";

type FeaturedProjectProps = {
  project: ProjectMeta;
  className?: string;
};

export function FeaturedProject({ project, className }: FeaturedProjectProps) {
  const t = useTranslations("projects");
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <Link
      ref={ref}
      href={`/proyectos/${project.slug}`}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative block overflow-hidden rounded-[32px] border border-border bg-surface p-8 md:p-12",
        "transition-all duration-300 hover:-translate-y-1 hover:border-border-strong",
        className,
      )}
      style={{ "--mx": "50%", "--my": "50%" } as CSSProperties}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(600px circle at var(--mx) var(--my), rgba(255,255,255,0.07), transparent 45%)",
        }}
      />

      <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-[1.1fr_1fr] md:gap-14">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-widest text-muted">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-3 py-1 text-text">
              <span className="text-signal">✦</span>
              {t("featured")}
            </span>
            <span className="text-signal">{project.year}</span>
            <span>{project.role}</span>
            {project.duration && <span>· {project.duration}</span>}
          </div>

          <h3 className="font-display text-[clamp(2rem,4.2vw,3.5rem)] font-light leading-[1.05] tracking-[-0.02em] text-text-soft">
            {project.title}
          </h3>

          <p className="max-w-[52ch] text-base leading-relaxed text-muted">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 6).map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-2 inline-flex items-center gap-2 text-sm text-text-soft transition-colors group-hover:text-text">
            {t("viewCase")}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </div>
        </div>

        <Thumbnail title={project.title} cover={project.cover} />
      </div>
    </Link>
  );
}

function Thumbnail({ title, cover }: { title: string; cover?: string }) {
  if (cover) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-surface-2">
        <Image
          src={cover}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          priority
        />
      </div>
    );
  }
  const initial = title.trim().charAt(0).toUpperCase();
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-surface-2">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(at 20% 20%, rgba(255,255,255,0.08), transparent 55%), radial-gradient(at 90% 90%, rgba(212,255,0,0.05), transparent 60%)",
        }}
      />
      <span className="absolute inset-0 flex items-center justify-center font-display text-[10rem] italic font-light text-text/40">
        {initial}
      </span>
    </div>
  );
}
