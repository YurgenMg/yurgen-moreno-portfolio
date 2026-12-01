# Portafolio Profesional — Yurgen Moreno (`YurgenMg`)

Portafolio técnico de **Yurgen Moreno**, **Data & BI Specialist**, construido con **Astro v5**, **Tailwind CSS v4** y **TypeScript**, diseñado bajo un sistema **60/30/10** con tokens CSS semánticos (`@theme inline`), soporte claro/oscuro sin parpadeo (anti-FOUC) y casos de estudio tipados con **Content Collections** y diagramas de arquitectura SVG.

---

## Estructura del Proyecto

```text
├── .github/
│   └── workflows/
│       └── deploy.yml             # Despliegue automatizado en GitHub Pages
├── public/
│   ├── certificados/              # Copias verificables de certificados (PDF sin PII)
│   ├── cv-yurgen-moreno.pdf       # Hoja de vida pública (Data & BI Specialist)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.astro           # Navegación sticky, estado activo por scroll y tema
│   │   ├── Hero.astro             # Posicionamiento Data & BI Specialist y métricas globales
│   │   ├── ProjectsSection.astro  # Bento Grid y modales <dialog> de casos de estudio
│   │   ├── ArchitectureDiagram.astro # Diagramas SVG inline de arquitectura de datos
│   │   ├── ExperienceSection.astro   # Trayectoria en La Pezcaderia SAS y CDA La Virgen
│   │   ├── StackAndCerts.astro    # 9 competencias núcleo en 3 pilares y 6 credenciales
│   │   └── ContactFooter.astro    # Canales directos, chips de asunto, antispam y footer
│   ├── content/
│   │   └── projects/
│   │       ├── torre-de-control.md
│   │       ├── mi-busqueda-laboral.md
│   │       └── onproduction-app.md
│   ├── layouts/
│   │   └── Layout.astro           # Anti-FOUC, SEO OpenGraph, Twitter Cards y JSON-LD
│   ├── pages/
│   │   └── index.astro            # Composición de secciones en <main>
│   ├── styles/
│   │   └── global.css             # Design Tokens 60/30/10 (@theme inline) y tipografía
│   └── content.config.ts          # Esquema Zod para proyectos
├── astro.config.mjs               # site y base: '/yurgen-moreno-portfolio'
└── package.json
```

---

## Casos de Estudio Vigentes

1. **Torre de Control Logística** (`src/content/projects/torre-de-control.md`, `order: 1`, `diagram_id: "torre-de-control"`): automatización de reportería ERP/CSV, exportación columnar Parquet, SQL con CTEs en Star Schema (`+100k` registros) y tableros ejecutivos en Power BI (`-96%` tiempo de consolidación, `85%` precisión de demanda).
2. **mi-busqueda-laboral** (`src/content/projects/mi-busqueda-laboral.md`, `order: 2`, `diagram_id: "mi-busqueda-laboral"`): pipeline de ingesta LATAM multi-portal (`4 fuentes`), deduplicación, Single Source of Truth (`YAML` → `JSON Resume v1.0.0` validado con `jsonschema`), scoring con Google Gemini API y ejecución automatizada cada 6 h en GitHub Actions.
3. **OnProduction App** (`src/content/projects/onproduction-app.md`, `order: 3`, `diagram_id: "onproduction-app"`): captura operativa tipada con Dataclasses, persistencia en PostgreSQL vía SQLAlchemy, exportación Parquet (`10x–50x` frente a CSV) y empaquetado en Docker.

---

## Cómo Agregar Nuevos Proyectos

Crea un archivo `.md` en `src/content/projects/` respetando el esquema Zod definido en `src/content.config.ts`:

```markdown
---
title: "Nombre del Proyecto"
summary: "Resumen ejecutivo enfocado en el problema operativo y su impacto."
category: "Business Intelligence & Data"
stack: ["Power BI", "SQL", "Python"]
repo_url: "https://github.com/YurgenMg/repositorio"
demo_url: ""
featured: true
diagram_id: "torre-de-control" # 'torre-de-control' | 'mi-busqueda-laboral' | 'onproduction-app'
methodology_note: "Alcance y metodología de medición de las métricas."
key_metrics:
  - label: "Métrica 1"
    value: "+40%"
  - label: "Métrica 2"
    value: "-50%"
  - label: "Métrica 3"
    value: "100%"
order: 4
---
```

---

## Desarrollo Local y Verificación

1. Instala dependencias:
   ```bash
   npm install
   ```
2. (Opcional) Si deseas conectar un backend HTTPS externo para el formulario (Formspree o Web3Forms), copia `.env.example` a `.env` y define `PUBLIC_FORM_ENDPOINT`. Si no se configura un endpoint HTTPS válido, el formulario opera automáticamente con envío directo vía `mailto:yurgenmg@hotmail.com`.
3. Inicia el servidor local:
   ```bash
   npm run dev
   ```
4. Verifica tipos y esquemas de Astro:
   ```bash
   npm run check
   ```
5. Compila el sitio estático y previsualiza con la ruta base de GitHub Pages:
   ```bash
   npm run build
   npm run preview
   ```

---

## Despliegue en GitHub Pages

El repositorio está configurado para publicarse en `https://yurgenmg.github.io/yurgen-moreno-portfolio` mediante `astro.config.mjs` (`base: '/yurgen-moreno-portfolio'`) y el workflow `.github/workflows/deploy.yml`:

1. Cada `push` a la rama `main` (o ejecución manual vía `workflow_dispatch`) dispara el job `build` con `withastro/action@v3`.
2. El job `deploy` publica el artefacto generado en `dist/` mediante `actions/deploy-pages@v4`.
3. En **Settings → Pages** del repositorio en GitHub debe estar seleccionada la fuente **GitHub Actions**. Si usas un endpoint externo de formulario, agrega `PUBLIC_FORM_ENDPOINT` en **Settings → Secrets and variables → Actions**.
