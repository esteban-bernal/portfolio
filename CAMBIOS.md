# Cambios para pivotar el portfolio a "Aplicaciones a medida para industria con SAP"

## Cómo aplicar

1. **Crea una rama** en tu proyecto antes de tocar nada:
   ```bash
   git checkout -b pivot-industrial
   ```

2. **Copia los archivos** de este zip sobre la raíz de tu proyecto, **manteniendo las rutas**. Todos los archivos sobreescriben o crean nuevo en su carpeta correspondiente. Si usas Windows con un descompresor que respete rutas (7-Zip, WinRAR), basta con extraer "aquí" en la raíz del repo.

3. **Verifica en local**:
   ```bash
   npm run dev
   ```

4. **Revisa visualmente** las secciones (orden de aparición):
   - Hero (debería decir "Construyo software para *industria*").
   - Trabajo: el destacado tiene que ser ahora **SAP** (no la plataforma de coches), y debe haber 4 tarjetas debajo (operaciones, cargas, rrhh, y NO debería aparecer coches aquí).
   - Sobre mí: 4 párrafos (antes eran 3), incluye sectores metal/barnizado/litografía.
   - Stack: C# / .NET arriba en Backend, Blazor arriba en Frontend, T-SQL en Datos, Docker y Power BI en Tooling, sin Python.
   - **Side projects** (sección nueva entre Stack y Contacto): ahí aparece la plataforma de coches sola.
   - Contacto: nuevo título "¿Tienes algo *industrial* en mente?".
   - Navbar: pill "Abierto a proyectos" en lugar de "Disponible".

5. **Cambia el idioma a EN** con el switcher y revisa que todo sigue funcionando.

6. Si todo va bien:
   ```bash
   git add -A
   git commit -m "feat: pivot portfolio to industrial SAP positioning"
   git push origin pivot-industrial
   ```
   Y luego abres PR / mergeas a main.

## Resumen de archivos

### Modificados (17)

**Textos:**
- `messages/es.json` — todos los textos en español (hero, about, contact, stack subtitle, nav available, nuevo bloque sideProjects)
- `messages/en.json` — todos los textos en inglés

**Metadatos globales:**
- `src/lib/site.ts` — SITE_DESCRIPTION actualizada para SEO y Open Graph

**Componentes:**
- `src/components/sections/about.tsx` — añade párrafo p4 (proyectos paralelos en Next/React)
- `src/components/sections/stack.tsx` — reorganización del stack
- `src/app/[locale]/page.tsx` — añade <SideProjects /> al layout

**Lógica de proyectos:**
- `src/lib/projects.ts` — añade getSideProjects() y filtra side projects en getFeatured/getNonFeatured
- `src/types/index.ts` — añade flag opcional sideProject

**Proyectos (MDX):**
- `content/projects/sap-litalsa.mdx` — ahora featured:true, contenido enriquecido
- `content/projects/sap-litalsa.en.mdx` — versión inglesa
- `content/projects/blazor-operaciones.mdx` — contenido enriquecido (SAP, API)
- `content/projects/blazor-operaciones.en.mdx`
- `content/projects/blazor-rrhh.mdx` — contenido enriquecido (API REST, integración ERP)
- `content/projects/blazor-rrhh.en.mdx`
- `content/projects/plataforma-coches.mdx` — featured:false, sideProject:true
- `content/projects/plataforma-coches.en.mdx`

### Nuevos (3)

- `src/components/sections/side-projects.tsx` — sección nueva
- `content/projects/blazor-cargas.mdx` — nuevo caso (gestión de cargas)
- `content/projects/blazor-cargas.en.mdx` — versión inglesa

## Notas

- **Permiso de Litalsa**: avisa al dueño antes de publicar. Texto sugerido en el chat.
- **Avatar de Litalsa**: en `public/litalsa.svg` o similar. No lo he tocado, sigue funcionando igual.
- **Si añades cover image al proyecto SAP**: la carpeta `public/` ya tiene la lógica de `resolveCover` por slug. Solo tendrías que añadir una imagen `sap-litalsa.{png,jpg,webp}` en la ruta que use tu `assets.ts`.
- **El opengraph dinámico**: ya usa `ogTitleLead` / `ogTitleEm` desde el JSON, así que la imagen de previsualización al compartir el enlace en LinkedIn/X reflejará el nuevo posicionamiento automáticamente.
