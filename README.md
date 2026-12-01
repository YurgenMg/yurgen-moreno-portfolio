# Portafolio Ejecutivo — Yurgen Moreno (`YurgenMg`)

Portafolio profesional construido con **Astro v5**, **Tailwind CSS v4** y **TypeScript**, diseñado bajo una estética **Executive Minimalist** (Swiss Grid + Tipografía Editorial) con soporte nativo para modo claro/oscuro sin parpadeo (anti-FOUC) y casos de estudio tipados mediante **Content Collections**.

---

## Estructura del Proyecto

```text
├── public/
│   ├── cv-placeholder.pdf     # Reemplazar o actualizar con el CV final
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── Hero.astro
│   │   ├── ProjectsSection.astro
│   │   ├── StackAndCerts.astro
│   │   └── ContactFooter.astro
│   ├── content/
│   │   └── projects/          # Casos de estudio en Markdown (.md)
│   ├── layouts/
│   │   └── Layout.astro       # Anti-FOUC, SEO OpenGraph, Twitter Cards & JSON-LD
│   ├── pages/
│   │   └── index.astro
│   ├── styles/
│   │   └── global.css
│   └── content.config.ts      # Esquema Zod para proyectos
├── astro.config.mjs
└── package.json
```

---

## Cómo Agregar Nuevos Proyectos (Casos de Estudio)

Puedes añadir fácilmente 2 o más proyectos adicionales sin tocar código de componentes. Solo crea un nuevo archivo `.md` dentro de `src/content/projects/` (por ejemplo `src/content/projects/proyecto-4.md`) siguiendo esta plantilla validada por Zod en `src/content.config.ts`:

```markdown
---
title: "Nombre del Proyecto"
summary: "Resumen ejecutivo en 1 o 2 líneas enfocado en el problema y resultado."
category: "Business Intelligence & Data"
stack: ["Power BI", "SQL", "Python"]
repo_url: "https://github.com/YurgenMg/tu-repositorio"
demo_url: "" # Opcional: URL de demo en vivo o dejar vacío
featured: true
key_metrics:
  - label: "Métrica 1"
    value: "+40%"
  - label: "Métrica 2"
    value: "-50%"
  - label: "Métrica 3"
    value: "100%"
order: 4 # Cambia a 4, 5, etc. para controlar el orden en el grid
---

### Contexto del Problema

Describe brevemente el reto operativo o de negocio que motivó el proyecto.

### Arquitectura & Solución Técnica

Detalla el flujo de datos, modelado o automatización implementada. Puedes incluir bloques de código con resaltado automático de Shiki:

```sql
SELECT region, COUNT(*) AS total
FROM tabla_ejemplo
GROUP BY region;
```

### Impacto & Resultados

- Resultado cuantificable #1.
- Resultado cuantificable #2.
```

> **Nota:** Si cambias `order` a `4` y `5` en tus nuevos archivos, se renderizarán automáticamente en el grid de proyectos y en su modal interactivo al ejecutar `npm run build`.

---

## Configuración Local y Variables de Entorno

1. Instala dependencias:
   ```bash
   npm install
   ```
2. Copia `.env.example` a `.env` y configura tu endpoint de **Formspree** o **Web3Forms** en `PUBLIC_FORM_ENDPOINT`.
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Genera y verifica el build de producción:
   ```bash
   npm run build
   ```

---

## Despliegue Zero-Config en Vercel

Astro v5 en modo estático funciona en **Vercel** sin configuración adicional:

1. Sube este repositorio a GitHub.
2. Importa el proyecto en [Vercel](https://vercel.com/new).
3. Vercel detectará automáticamente el framework **Astro** (`Build Command: npm run build`, `Output Directory: dist`).
4. Agrega la variable de entorno `PUBLIC_FORM_ENDPOINT` en **Project Settings → Environment Variables** y haz clic en **Deploy**.
