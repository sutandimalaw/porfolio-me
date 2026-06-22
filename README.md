# Sutandi Azhari — Personal Portfolio

A static, recruiter-focused portfolio for Sutandi Azhari, Senior Frontend Engineer / Lead Frontend Engineer. Built with Astro, strict TypeScript, Tailwind CSS v4, and Astro Content Collections.

## Requirements

- Node.js 22.12+
- npm 10+

## Local development

```bash
npm install
npm run dev
```

Astro prints the local URL in the terminal, normally `http://localhost:4321`.

## Validation and production build

```bash
npm run check
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Project structure

```text
src/
  components/           Reusable Astro UI components
  content/projects/     Markdown project case studies
  data/                 Site, experience, and skills data
  layouts/              Global and project layouts
  pages/                File-based routes
  styles/global.css     Tailwind import, tokens, global and print CSS
  content.config.ts     Typed projects collection schema
```

## Editing profile content

- Name, role, email, location, availability, canonical URL, navigation, and social placeholders: `src/data/site.ts`
- Work experience: `src/data/experience.ts`
- Technical skills: `src/data/skills.ts`
- Long-form project copy: `src/content/projects/*.md`

## Adding a project

Create a Markdown file in `src/content/projects/` with the following frontmatter:

```yaml
---
title: Project title
slug: project-slug
category: Project category
role: Your role
description: Concise project description
techStack:
  - Astro
highlights:
  - A key contribution
featured: false
order: 5
---
```

Then add case-study sections such as `Problem`, `Solution`, `My role`, `Technical highlights`, and `Result and value`. The collection schema validates required fields during development and build.

## Replacing placeholders

The site intentionally does not invent unavailable URLs.

1. Update `canonicalUrl` in `src/data/site.ts` and `site` in `astro.config.mjs` when the production domain is known.
2. Add the actual LinkedIn and GitHub URLs to `social` in `src/data/site.ts`; the footer and contact page automatically render them as links.
3. Add a CV file under `public/` and set `cvUrl` in `src/data/site.ts`; the resume action automatically becomes a download link.
4. Replace project screenshot placeholders in `ProjectLayout.astro` when publishable assets are available.

## Routes

- `/` — homepage
- `/resume` — online CV with print styling
- `/projects` — project index
- `/projects/<slug>` — four generated project case studies
- `/about` — story, philosophy, and leadership style
- `/contact` — contact and availability
- `/404` — custom not-found page
- `/robots.txt` — generated crawler rules
- `/sitemap-index.xml` — generated sitemap index

## Deployment

This project uses Astro static output and requires no backend.

### Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22.12+

### Vercel

Import the repository. Vercel detects Astro automatically; use `npm run build` if a manual build command is requested.

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`

Before deployment, replace the placeholder domain in both `astro.config.mjs` and `src/data/site.ts` so canonical and sitemap URLs point to the real site.

## Design notes

The visual direction is **Editorial Authority**: asymmetric composition, serif display typography, restrained sage and cream colors, thin rules, compact metadata, and minimal motion. The site remains fully readable without JavaScript and respects reduced-motion preferences.
