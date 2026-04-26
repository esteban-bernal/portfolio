"use client";

import Image from "next/image";
import { useRef, type CSSProperties, type MouseEvent } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { ProjectMeta } from "@/types";

type ProjectCardProps = {
  project: ProjectMeta;
  className?: string;
};

export function ProjectCard({ project, className }: ProjectCardProps) {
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
        "group relative flex h-full flex-col gap-6 overflow-hidden rounded-3xl border border-border bg-surface p-6",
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
            "radial-gradient(420px circle at var(--mx) var(--my), rgba(255,255,255,0.06), transparent 40%)",
        }}
      />

      <Thumbnail title={project.title} cover={project.cover} />

      <div className="relative flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted">
        <span className="text-signal">{project.year}</span>
        <span>{project.role}</span>
      </div>

      <div className="relative flex flex-col gap-3">
        <h3 className="font-display text-2xl font-light leading-[1.15] tracking-[-0.01em] text-text-soft">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted">
          {project.description}
        </p>
      </div>

      <div className="relative mt-auto flex flex-wrap gap-1.5">
        {project.stack.slice(0, 4).map((item) => (
          <span
            key={item}
            className="rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted"
          >
            {item}
          </span>
        ))}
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
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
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
            "radial-gradient(at 30% 30%, rgba(255,255,255,0.06), transparent 60%), radial-gradient(at 80% 80%, rgba(212,255,0,0.04), transparent 60%)",
        }}
      />
      <span className="absolute inset-0 flex items-center justify-center font-display text-7xl italic font-light text-text/40">
        {initial}
      </span>
    </div>
  );
}
