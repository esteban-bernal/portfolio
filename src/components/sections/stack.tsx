import { useTranslations } from "next-intl";

import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";

type Category = {
  icon: string;
  titleKey: "backend" | "frontend" | "data" | "tooling";
  items: string[];
};

const categories: Category[] = [
  {
    icon: "B",
    titleKey: "backend",
    items: [
      "C# / .NET",
      "ABAP",
      "SAP",
      "ASP.NET",
      "Visual Basic",
      "Java",
      "Node.js",
    ],
  },
  {
    icon: "F",
    titleKey: "frontend",
    items: [
      "Blazor",
      "HTML / CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    icon: "D",
    titleKey: "data",
    items: ["SQL Server", "T-SQL", "SAP HANA", "PostgreSQL"],
  },
  {
    icon: "T",
    titleKey: "tooling",
    items: ["Azure", "Azure DevOps", "Docker", "Power BI", "Git / GitHub", "Vercel"],
  },
];

export function Stack() {
  const t = useTranslations("stack");

  return (
    <section
      id="stack"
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

      <Stagger
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        childDelay={0.06}
      >
        {categories.map((cat) => (
          <StaggerItem key={cat.titleKey}>
            <CategoryCard
              icon={cat.icon}
              title={t(`categories.${cat.titleKey}`)}
              items={cat.items}
            />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function CategoryCard({
  icon,
  title,
  items,
}: {
  icon: string;
  title: string;
  items: string[];
}) {
  return (
    <article className="flex h-full flex-col gap-6 rounded-3xl border border-border bg-surface p-7 transition-colors hover:border-border-strong">
      <div
        aria-hidden
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white/[0.04] font-display text-xl italic font-light text-text"
      >
        {icon}
      </div>
      <h3 className="font-display text-2xl font-light leading-tight text-text-soft">
        {title}
      </h3>
      <ul className="flex flex-col gap-0 font-mono text-[12px] uppercase tracking-wider text-text-soft">
        {items.map((item, index) => (
          <li
            key={item}
            className={
              "py-3 " +
              (index === 0 ? "" : "border-t border-dashed border-border")
            }
          >
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
