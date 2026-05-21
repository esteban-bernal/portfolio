import { setRequestLocale } from "next-intl/server";

import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { SideProjects } from "@/components/sections/side-projects";
import { Stack } from "@/components/sections/stack";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Projects locale={locale} />
      <About />
      <Stack />
      <SideProjects locale={locale} />
      <Contact />
    </>
  );
}
