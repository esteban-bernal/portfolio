/**
 * Frontmatter de cada archivo .mdx de proyecto + slug derivado del nombre de fichero.
 * Todo lo que se pinta en las tarjetas y metadatos de la home vive aquí.
 */
export type ProjectMeta = {
  slug: string;
  title: string;
  description: string;
  year: number;
  role: string;
  duration?: string;
  client?: string;
  sector?: string;
  cover?: string;
  demo?: string;
  repo?: string;
  stack: string[];
  featured: boolean;
  sideProject?: boolean;
};

/**
 * Proyecto completo: meta + cuerpo MDX sin parsear (para el caso de estudio).
 */
export type Project = ProjectMeta & {
  content: string;
};

export type ExperienceItem = {
  period: string;
  role: string;
  company: string;
};

export type StackCategory = {
  icon: string;
  title: string;
  items: string[];
};
