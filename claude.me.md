# Portfolio Personal — Contexto del Proyecto

Hola. Estoy desarrollando mi portfolio personal contigo (Claude). Vengo de una conversación previa en Claude.ai donde diseñamos toda la dirección visual y arrancamos el setup técnico. Te paso aquí todo el contexto para que sigamos desde donde lo dejamos.

---

## 🎯 Objetivo del proyecto

Portfolio personal de desarrollador frontend. Mezcla de objetivos:
- Conseguir trabajo como desarrollador
- Atraer clientes freelance
- Escaparate personal / marca

Soy desarrollador frontend afincado en **Madrid**, con experiencia en **Next.js, React y TypeScript**. Vengo de hacer una plataforma de coches de segunda mano en Next.js que será el proyecto destacado del portfolio.

---

## 🎨 Dirección visual definitiva

**Estilo**: Minimalismo editorial dark — refinado, contenido, mucho aire, tipografía protagonista.

**Paleta (oscura neutra, sin matices cálidos)**:
- `--bg: #080809` (casi negro absoluto)
- `--surface: #111113` (cards)
- `--surface-2: #18181b`
- `--surface-3: #1f1f23`
- `--text: #f0f0f1`
- `--text-soft: #b0b0b3` (cuerpo de títulos, párrafos)
- `--muted: #65656b` (metadatos)
- `--border: #1c1c20`
- `--border-strong: #2a2a2e`
- `--accent: #ffffff` (blanco como acento principal — el contraste es el color)
- `--signal: #d4ff00` (lima eléctrico, SOLO para detalles muy puntuales como el dot de "Disponible")

**Tipografía**:
- **Display**: Fraunces (serif con cursiva preciosa, para títulos)
- **Body**: Geist (sans moderno con carácter)
- **Mono**: Geist Mono (para tags, metadatos, sección numbers)

**Truco clave de los títulos**: el cuerpo del título va en gris claro (`--text-soft`) y SOLO la palabra/cursiva clave va en blanco puro. Ejemplo: "Construyo interfaces con foco en el *detalle*." → todo gris excepto "*detalle*" en blanco. El contraste hace el trabajo del color.

**Atmósfera**:
- Gradientes radiales muy sutiles en blanco con baja opacidad (5% y menos)
- Grano sutil con SVG noise (3.5% opacity, mix-blend-mode: overlay)
- Scrollbar personalizada
- Selección de texto invertida (fondo blanco, texto negro)

**Animaciones**:
- Sutiles y contenidas
- Pulse del dot lima cada 2s
- Hover en cards: `translateY(-4px)` + spotlight que sigue al cursor
- Cursivas Fraunces sin animación, solo el contraste hace el trabajo
- Cero parallax, cero partículas, cero typewriter effects

---

## 🏗️ Arquitectura técnica

**Stack final**:
- Next.js 16.2.4 (App Router, React Compiler estable, Turbopack por defecto)
- React 19.1
- TypeScript 5.7
- Tailwind CSS v4 (con `@theme` directive en CSS, sin tailwind.config.js)
- Motion (Framer Motion) para animaciones cuando toque
- gray-matter para parsear frontmatter MDX
- next-mdx-remote (lo añadiremos para renderizar el cuerpo de los .mdx)

**Estructura de carpetas**:

```
portfolio/
├── content/
│   └── projects/              # Proyectos como archivos .mdx individuales
├── public/                    # Assets estáticos
└── src/
    ├── app/
    │   ├── layout.tsx         # Layout raíz: fuentes + Navbar + Footer
    │   ├── page.tsx           # Home (Hero + Projects + ...)
    │   ├── globals.css        # Sistema de diseño + estilos base
    │   └── proyectos/         # (pendiente) /proyectos/[slug]
    ├── components/
    │   ├── layout/            # Navbar, Footer
    │   ├── sections/          # Hero, Projects, About, Stack, Contact
    │   └── ui/                # ProjectCard, FeaturedProject, etc.
    ├── lib/
    │   ├── utils.ts           # cn() helper
    │   └── projects.ts        # Lectura de archivos MDX
    └── types/
        └── index.ts           # ProjectMeta, Project, etc.
```

**Decisiones técnicas importantes**:
- **Server Components por defecto**, Client Components solo cuando hay interactividad real
- **MDX desde el principio** para los proyectos (cada proyecto = un archivo .mdx con frontmatter)
- **Tailwind v4 con `@theme`**: todos los tokens en `globals.css`, sin archivo de config separado
- **`next/font` con CSS variables** para las 3 fuentes
- Las páginas individuales de proyecto serán SSG (`generateStaticParams`)
- Sin librerías de UI pesadas (no shadcn por ahora) — todo custom, mantenemos el bundle pequeño
- `cn()` utility con `clsx` + `tailwind-merge` para combinar clases sin conflictos

---

## ✅ Qué está hecho ya

Cuando empieces, encontrarás el proyecto con esto montado y funcionando:

1. **Setup completo**: `package.json`, `tsconfig.json`, `next.config.mjs`, `postcss.config.mjs`, `.gitignore`
2. **Sistema de diseño en `globals.css`**: todos los tokens, atmósfera con gradientes, grano SVG, scrollbar custom, animaciones `pulse-slow` y `fade-up`
3. **Layout raíz** (`src/app/layout.tsx`): carga las 3 fuentes (Fraunces, Geist, Geist Mono) vía `next/font`, monta Navbar y Footer, metadata SEO básica
4. **Navbar fija** (`src/components/layout/navbar.tsx`): logo en cursiva izquierda, pill de navegación centrada, status "Disponible" con dot lima pulsante derecha. Server Component
5. **Footer completo** (`src/components/layout/footer.tsx`): grid 4 columnas (brand+tagline / Navegación / Redes / Recursos), línea inferior con copyright/versión, nombre gigante de cierre con cursiva
6. **Hero** (`src/components/sections/hero.tsx`): pill de presentación, título grande Fraunces con cursiva en "detalle", descripción + CTA "Ver proyectos"
7. **Sistema de proyectos MDX**:
   - `src/lib/projects.ts`: funciones `getAllProjects()`, `getFeaturedProject()`, `getNonFeaturedProjects()`, `getProjectBySlug()`
   - `src/types/index.ts`: tipos `ProjectMeta` (frontmatter) y `Project` (frontmatter + content)
   - 4 archivos `.mdx` en `content/projects/`: `plataforma-coches.mdx` (featured), `dashboard-metricas.mdx`, `tienda-online.mdx`, `landing-saas.mdx`
8. **Sección Projects** (`src/components/sections/projects.tsx`): Server Component que lee MDX y renderiza FeaturedProject + grid de ProjectCards
9. **`FeaturedProject`** (`src/components/ui/featured-project.tsx`): card grande del destacado, layout 2 columnas (contenido | thumbnail), efecto spotlight con cursor. Client Component
10. **`ProjectCard`** (`src/components/ui/project-card.tsx`): card del grid con thumbnail, año, rol, título, descripción, tags. Spotlight al hover. Client Component

**El sitio ya arranca con `npm run dev` en localhost:3000** y muestra: Hero + sección de Proyectos completa + un placeholder de "próximamente" + Footer. Las cards apuntan a `/proyectos/[slug]` que aún no existe (404 esperado).

---

## 📋 Qué falta por hacer (en orden de prioridad)

### Paso 1 — Sección "Sobre mí"
- Componente `src/components/sections/about.tsx` (Server Component)
- Layout: imagen sticky a la izquierda (1fr) + texto editorial a la derecha (1.5fr), gap-16, max-w-1100px
- Imagen aspect-ratio 4/5, placeholder con gradient + "Tu foto" centrado
- Texto: header con cursiva ("Llevo más de *5 años* construyendo cosas para internet."), 3 párrafos en text-soft con strong en text para palabras clave
- Lista de experiencia debajo: timeline simple con periodo (mono, izquierda 100px) | rol Fraunces + empresa en mono uppercase con color text-soft
- Datos de ejemplo: 2023-Hoy Senior Frontend / 2021-2023 Frontend / 2019-2021 Junior Web Dev

### Paso 2 — Sección "Stack"
- Componente `src/components/sections/stack.tsx` (Server Component)
- Header centrado igual que Projects
- Grid de 4 categorías: Frontend, Backend, Diseño, Tooling
- Cada categoría = card con: icon (cuadrado 40px con letra Fraunces cursiva en blanco/5 background), título Fraunces, lista de items en mono separados por línea dashed
- Datos sugeridos: Frontend (Next.js 15, React 19, TypeScript, Tailwind, Framer Motion), Backend (Node.js, tRPC, Prisma, Postgres, Redis), Diseño (Figma, shadcn/ui, Radix, Lucide), Tooling (Vercel, Git/GitHub, Cursor/VSCode, Linear)

### Paso 3 — Sección "Contacto"
- Componente `src/components/sections/contact.tsx` (Server Component)
- Card grande centrada (max-w-1100px), padding 64x48, border-radius 32, gradient radial sutil arriba
- Contenido: pill "Hablemos", título Fraunces "¿Tienes un *proyecto* en mente?", descripción text-soft, email gigante en Fraunces dentro de pill clickable (mailto:), 4 social pills debajo (GitHub, LinkedIn, X/Twitter, Read.cv)

### Paso 4 — Página individual de proyecto (caso de estudio)
- Ruta dinámica `src/app/proyectos/[slug]/page.tsx`
- `generateStaticParams()` que devuelve los slugs de todos los proyectos
- `generateMetadata()` para SEO dinámico por proyecto
- Si el slug no existe → `notFound()`
- Estructura editorial completa:
  - Navbar con botón "← Volver"
  - Hero del proyecto: meta-top (año en signal lime, rol, duración, cliente con separadores ·), título Fraunces grande con cursiva en palabra clave, lede de 22px en text-soft
  - Grid de info (cliente, sector, rol, stack) con border arriba/abajo
  - Imagen cover ancha (max-w-1300px, aspect 16/10)
  - Body del caso de estudio: secciones con label pill + título Fraunces + párrafos
  - Componentes especiales para usar dentro del MDX: `<Quote>` (cita editorial con border-left), `<Metrics>` (grid de 3 metric cards con valor grande Fraunces)
  - Galería de screenshots
  - CTA buttons: "Ver demo en vivo" (primary blanco) + "Código en GitHub" (secondary surface)
  - Navegación previo/siguiente entre proyectos
- Necesitarás instalar `next-mdx-remote` y crear un mapping de componentes MDX

### Paso 5 — Animaciones con Motion
- Instalar y configurar Motion (ya está en package.json)
- Fade-up al scroll con IntersectionObserver para secciones
- Stagger en las project cards al cargar la home
- Page transitions suaves entre rutas (View Transitions API)
- Mantener TODO contenido — esta es la parte más fácil de pasarse

### Paso 6 — SEO y metadata
- Sitemap dinámico (`src/app/sitemap.ts`)
- Robots.txt (`src/app/robots.ts`)
- Open Graph dinámico por proyecto (con imagen generada)
- JSON-LD structured data para mejorar resultados en Google
- Verificar Lighthouse score 95+

### Paso 7 — Deploy en Vercel
- Conectar repo a Vercel
- Configurar dominio personalizado
- Variables de entorno si las necesitamos
- Verificar build de producción

### Paso 8 (opcional) — Formulario de contacto funcional
- Si quiero formulario en lugar/además del email, integrar Resend + React Email
- Server Action para envío
- Validación con Zod
- Estados de loading/success/error

---

## 🚦 Cómo empezar

1. Asegúrate de estar en `C:\repos\portfolio` (o donde tengas el proyecto)
2. Verifica que el proyecto arranca: `npm run dev` → localhost:3000 debería mostrar lo descrito en "Qué está hecho ya"
3. Pregúntame por dónde quiero empezar (probablemente el **Paso 1: Sección Sobre mí**)
4. Antes de cada paso grande, propón el enfoque y espera confirmación
5. Trabajo iterativo: hacemos una sección, la veo en local, ajustamos, siguiente

---

## 🎨 Reglas de estilo y consistencia

Cuando escribas código nuevo:

**Componentes**:
- Server Component por defecto, `"use client"` solo si hay interactividad real (hover effects con state, formularios, etc.)
- Props tipadas con TypeScript explícitamente
- Nombres de archivos en kebab-case (`featured-project.tsx`)
- Nombres de componentes en PascalCase (`FeaturedProject`)

**Tailwind**:
- Usa los tokens del sistema (`bg-bg`, `text-text-soft`, `border-border`, `font-display`, etc.) — están definidos en `globals.css` con `@theme`
- Para clases complejas o repetidas usa `cn()` desde `@/lib/utils`
- Mobile-first: clases sin prefijo son móvil, `md:` y `lg:` para escalar
- Espaciados consistentes: padding de secciones `py-32 px-6 md:px-12`, max-w-1300 para secciones anchas, max-w-1100 para texto

**Tipografía**:
- Títulos grandes: `font-display` (Fraunces) con `font-light` o `font-normal`
- Cuerpo: `font-body` (Geist) con `font-light` por defecto
- Metadatos, tags, labels: `font-mono` (Geist Mono) en texto pequeño con `uppercase tracking-widest`
- Cursivas en títulos: `<em className="italic text-text font-normal">palabra</em>` (cuerpo en text-soft, cursiva en text)

**Patrones recurrentes**:
- Pills (badges): `rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted` con `<span className="text-text">✦</span>` opcional al inicio
- Cards: `rounded-3xl border border-border bg-surface p-8 transition-all hover:-translate-y-1 hover:border-border-strong`
- Headers de sección: pill centrado + `<h2>` Fraunces gigante con cursiva + subtítulo opcional en muted

---

## 💬 Cómo me gusta trabajar

- Explicaciones concisas, sin sobreproducir
- Antes de un cambio grande, propón el plan y espera ok
- Si una decisión técnica tiene trade-offs, menciónalos brevemente
- Tono natural en español, tuteo
- Cuando termines una sección, dime qué debería ver al recargar para validarlo

---

¿Empezamos? Mi siguiente paso es la **Sección Sobre mí**. Cuando te confirme, propones la estructura concreta del componente y luego lo implementamos.
