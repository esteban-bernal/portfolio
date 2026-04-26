# Portfolio Personal — Esteban Bernal

Portfolio personal construido con **Next.js 16**, **React 19**, **TypeScript** y **Tailwind CSS v4**.

## Sistema de diseño

- **Paleta**: oscura neutra con acento blanco y signal lima (`#d4ff00`) para detalles puntuales.
- **Tipografía**: Fraunces (display), Geist (body), Geist Mono (mono).
- **Estética**: minimalismo editorial dark — la jerarquía la marca el contraste, no el color.

Todos los tokens viven en `src/app/globals.css` dentro del bloque `@theme`.

## Cómo arrancar en local

```bash
npm install
npm run dev
# http://localhost:3000
```

## Estructura

```
src/
├── app/
│   ├── layout.tsx                       # Layout raíz: fuentes, Navbar, Footer, JSON-LD
│   ├── page.tsx                         # Home (Hero, Projects, About, Stack, Contact)
│   ├── globals.css                      # Tokens y atmósfera
│   ├── opengraph-image.tsx              # OG dinámico de la home
│   ├── sitemap.ts                       # Sitemap dinámico
│   ├── robots.ts                        # Robots.txt dinámico
│   └── proyectos/[slug]/
│       ├── page.tsx                     # Caso de estudio individual
│       └── opengraph-image.tsx          # OG dinámico por proyecto
├── components/
│   ├── layout/                          # Navbar, Footer
│   ├── sections/                        # Hero, Projects, About, Stack, Contact
│   └── ui/                              # FeaturedProject, ProjectCard, MarkdownBody, Reveal
├── lib/
│   ├── projects.ts                      # Lectura de .mdx con gray-matter
│   ├── site.ts                          # Constantes globales (URL, nombre, redes)
│   └── utils.ts                         # cn()
└── types/
    └── index.ts                         # Tipos: ProjectMeta, Project, etc.

content/
└── projects/                            # Proyectos como .mdx individuales
```

## Stack técnico

| Área         | Tecnología                            |
| ------------ | ------------------------------------- |
| Framework    | Next.js 16 (App Router, Server Comps) |
| UI           | React 19                              |
| Tipos        | TypeScript 5                          |
| Estilos      | Tailwind CSS v4 (`@theme`)            |
| Animaciones  | Motion 11                             |
| Contenido    | MDX + gray-matter                     |
| Fuentes      | next/font (Fraunces, Geist, Geist Mono) |
| OG dinámico  | next/og                               |

## Añadir un proyecto nuevo

1. Crear `content/projects/<slug>.mdx` con el frontmatter:

   ```yaml
   ---
   title: "Título del proyecto"
   description: "Descripción breve para la card."
   year: 2025
   role: "Rol"
   client: "Cliente o 'Proyecto personal'"
   sector: "Categoría"
   stack:
     - "Tech 1"
     - "Tech 2"
   demo: "https://..."        # opcional
   repo: "https://..."        # opcional
   featured: false             # true = aparece como destacado
   ---

   ## El contexto
   ...
   ```

2. Guardar el cover en `public/projects/<slug>/cover.jpg` (próximamente — actualmente se pinta un placeholder editorial).

3. El proyecto aparece automáticamente en la home y en `/proyectos/<slug>`.

## Deploy en Vercel

El sitio está pensado para desplegarse en Vercel — autodetecta Next.js, no hace falta configuración extra. Pasos:

1. **Subir el repo a GitHub** (privado o público, ambos sirven).
2. **Importar en Vercel**: [vercel.com/new](https://vercel.com/new) → seleccionar el repo → "Deploy".
3. **Dominio personalizado**: en *Settings → Domains*, añadir el dominio (`estebanbernal.dev` u otro). Apuntar el DNS según indique Vercel (CNAME a `cname.vercel-dns.com`).
4. **Variables de entorno**: ninguna por ahora. Si más adelante se añade un formulario con Resend, hay que crear `RESEND_API_KEY` en *Settings → Environment Variables*.

`vercel.json` fija la región a **Frankfurt (fra1)** — más cerca de España y con menor latencia para los OG dinámicos y los Server Components.

## Antes de hacer público

- [ ] Foto en `public/me.jpg` (sustituye el placeholder de "Sobre mí")
- [ ] Capturas en `public/projects/<slug>/cover.jpg` (4 covers)
- [ ] CV en `public/cv.pdf` (cuando esté listo, añadir enlace en navbar/footer)
- [ ] Confirmar dominio en `src/lib/site.ts`
- [ ] Verificar Lighthouse 95+ (DevTools → Lighthouse → mobile)
- [ ] Probar OG en [opengraph.xyz](https://www.opengraph.xyz) tras el deploy

## Personalización

| Qué cambiar             | Dónde                                  |
| ----------------------- | -------------------------------------- |
| Nombre, dominio, redes  | `src/lib/site.ts`                      |
| Paleta y tipografías    | `src/app/globals.css` (`@theme`)       |
| Copy del hero           | `src/components/sections/hero.tsx`     |
| Bio "Sobre mí"          | `src/components/sections/about.tsx`    |
| Stack                   | `src/components/sections/stack.tsx`    |
