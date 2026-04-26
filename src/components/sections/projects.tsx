import { useTranslations } from "next-intl";

import { FeaturedProject } from "@/components/ui/featured-project";
import { ProjectCard } from "@/components/ui/project-card";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import {
  getFeaturedProject,
  getNonFeaturedProjects,
} from "@/lib/projects";

export function Projects({ locale }: { locale: string }) {
  const t = useTranslations("projects");
  const featured = getFeaturedProject(locale);
  const rest = getNonFeaturedProjects(locale);

  return (
    <section
      id="trabajo"
      className="relative z-10 mx-auto max-w-[1300px] px-6 py-32 md:px-12"
    >
      <Reveal>
        <header className="mb-16 flex flex-col items-center gap-5 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
            <span className="text-text">✦</span>
            {t("pill")}
          </span>
          <h2 className="max-w-[900px] font-display text-[clamp(2.5rem,6vw,5rem)] font-light leading-[1.05] tracking-[-0.02em] text-text-soft">
            {t.rich("title", {
              em: (chunks) => (
                <em className="font-normal italic text-text">{chunks}</em>
              ),
            })}
          </h2>
          <p className="max-w-[540px] text-sm leading-relaxed text-muted md:text-base">
            {t("subtitle")}
          </p>
        </header>
      </Reveal>

      {featured && (
        <Reveal delay={0.05}>
          <FeaturedProject project={featured} className="mb-10" />
        </Reveal>
      )}

      {rest.length > 0 && (
        <Stagger
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          childDelay={0.08}
        >
          {rest.map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </section>
  );
}
