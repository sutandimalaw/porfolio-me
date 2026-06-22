# Sutandi Azhari Personal Portfolio — Implementation Plan

Date: 2026-06-22
Design spec: `docs/superpowers/specs/2026-06-22-personal-portfolio-design.md`

## Objective

Implement the approved Editorial Authority portfolio as a static Astro site with strict TypeScript, Tailwind CSS v4, build-time project content, recruiter-focused English copy, responsive layouts, accessible interactions, print-friendly resume output, and deployment documentation.

## Current-framework decisions

- Use Tailwind CSS v4 through the official `@tailwindcss/vite` plugin and import it with `@import "tailwindcss"` in `src/styles/global.css`.
- Define the project collection in `src/content.config.ts` with Astro's build-time `glob()` loader pointed at `src/content/projects`.
- Generate project detail routes with `getStaticPaths()`.
- Configure `@astrojs/sitemap` with a single placeholder production `site` URL.

These choices follow the current official Astro and Tailwind guidance and avoid the deprecated `@astrojs/tailwind` integration.

## Delivery sequence

### Task 1 — Bootstrap the Astro foundation

Files:

- Create `package.json`
- Create `package-lock.json` through npm install
- Create `astro.config.mjs`
- Create `tsconfig.json`
- Create `.gitignore`
- Create `src/env.d.ts`

Actions:

1. Define npm scripts for `dev`, `build`, `preview`, and `check`.
2. Install the latest stable compatible releases of `astro`, `@astrojs/check`, `@astrojs/sitemap`, `typescript`, `tailwindcss`, and `@tailwindcss/vite`.
3. Enable Astro's strict TypeScript preset.
4. Configure static output, the canonical placeholder site URL, the Tailwind Vite plugin, and sitemap integration.
5. Ignore generated folders including `node_modules`, `dist`, `.astro`, and `.superpowers`.

Verification:

- `npm install` succeeds.
- `npm run check` recognizes the Astro project.
- `npm run build` produces a static `dist` directory.

Checkpoint commit: `chore: initialize astro portfolio`

### Task 2 — Establish design tokens and site data

Files:

- Create `src/styles/global.css`
- Create `src/data/site.ts`
- Create `src/data/experience.ts`
- Create `src/data/skills.ts`

Actions:

1. Import Tailwind CSS v4 and define the required palette as CSS custom properties.
2. Add typography, spacing, focus, selection, reduced-motion, and print foundations.
3. Add the editorial display/body type system without remote font requests.
4. Centralize identity, navigation, contact details, availability, canonical placeholder, and inactive social/CV values in `site.ts`.
5. Model the three supplied work experiences with typed responsibilities, achievements, and technology lists.
6. Model skills in the four required groups.

Verification:

- Data modules pass TypeScript checking.
- Palette values exactly match the brief.
- No real URL is invented for CV, LinkedIn, or GitHub.

Checkpoint commit: `feat: add portfolio data and design tokens`

### Task 3 — Implement global layout and reusable primitives

Files:

- Create `src/components/SEO.astro`
- Create `src/components/Container.astro`
- Create `src/components/Badge.astro`
- Create `src/components/Button.astro`
- Create `src/components/Card.astro`
- Create `src/components/SectionHeading.astro`
- Create `src/components/ThemeColorBackground.astro`
- Create `src/components/Header.astro`
- Create `src/components/Footer.astro`
- Create `src/layouts/BaseLayout.astro`

Actions:

1. Implement semantic document structure and per-page metadata composition.
2. Add canonical, Open Graph, theme color, sitemap discovery, and sensible default metadata.
3. Build responsive navigation with a CSS-first mobile menu and a small inline script only if required for accessible disclosure behavior.
4. Build editorial primitives: thin rules, numbered labels, restrained badges, two button variants, and bordered card surfaces.
5. Keep decorative background elements `aria-hidden` and non-interactive.

Verification:

- Header is keyboard operable at mobile and desktop widths.
- Active navigation state is exposed visually and with `aria-current="page"`.
- Focus indicators remain visible.
- Base layout produces one `main` landmark and valid heading structure per page.

Checkpoint commit: `feat: build global portfolio layout`

### Task 4 — Add typed project content

Files:

- Create `src/content.config.ts`
- Create `src/content/projects/astra-motor-star-platform.md`
- Create `src/content/projects/sim-warga-rukunin.md`
- Create `src/content/projects/umkm-lokal-marketplace.md`
- Create `src/content/projects/frontend-performance-optimization.md`

Actions:

1. Define the required schema with `astro/zod` and Astro's `glob()` loader.
2. Add exact slugs, categories, roles, descriptions, stack arrays, highlights, featured state, and ordering.
3. Write concise case-study bodies covering problem, solution, role, technical highlights, and honest result/business value.
4. Avoid confidential details, fake metrics, and claims not present in the supplied profile.

Verification:

- `npm run check` validates all frontmatter.
- `getCollection('projects')` returns four entries.
- Exactly three entries are marked featured.

Checkpoint commit: `content: add portfolio project case studies`

### Task 5 — Build project and experience components

Files:

- Create `src/components/ProjectCard.astro`
- Create `src/components/ExperienceTimeline.astro`
- Create `src/components/SkillGroup.astro`
- Create `src/components/CTASection.astro`
- Create `src/layouts/ProjectLayout.astro`

Actions:

1. Render project cards from typed collection entries with category, role, description, stack, and detail link.
2. Render work history as a semantic ordered timeline with readable dates and responsibilities.
3. Render grouped skills as compact editorial lists rather than an undifferentiated badge wall.
4. Create a consistent closing CTA and project case-study shell.
5. Add deliberate screenshot placeholder panels that do not request missing assets.

Verification:

- Components accept typed props and do not duplicate source data.
- Cards and timeline remain readable without hover.
- Technology lists wrap safely at narrow widths.

Checkpoint commit: `feat: add portfolio content components`

### Task 6 — Build the homepage

Files:

- Create `src/pages/index.astro`

Actions:

1. Build the approved two-column Editorial Authority hero with the supplied role and profile copy.
2. Add career summary, six strengths, three featured projects, selected experience, grouped stack, and recruiter CTA.
3. Use asymmetric desktop composition, clear section numbering, and a natural single-column mobile sequence.
4. Add restrained CSS reveal timing that becomes static under reduced-motion preferences.

Verification:

- Hero communicates name, level, specialty, and primary actions above the fold.
- Featured projects are selected from collection metadata rather than hard-coded cards.
- Page remains complete and readable with JavaScript disabled.

Checkpoint commit: `feat: build editorial portfolio homepage`

### Task 7 — Build resume, projects, about, contact, and 404 routes

Files:

- Create `src/pages/resume.astro`
- Create `src/pages/projects/index.astro`
- Create `src/pages/projects/[slug].astro`
- Create `src/pages/about.astro`
- Create `src/pages/contact.astro`
- Create `src/pages/404.astro`

Actions:

1. Compose the resume from centralized experience and skill data with an unavailable-CV state and working contact action.
2. Build the sorted project index from `getCollection('projects')`.
3. Generate four project detail routes using `getStaticPaths()` and `ProjectLayout`.
4. Build About with the supplied story, philosophy, leadership style, and career direction.
5. Build Contact with the supplied email and location plus explicit non-link states for LinkedIn and GitHub.
6. Add an on-brand 404 with valid recovery links.

Verification:

- Routes exist for `/`, `/resume`, `/projects`, all four project slugs, `/about`, `/contact`, and `/404`.
- No placeholder uses `href="#"`.
- Project order and route slugs match the brief.

Checkpoint commit: `feat: add portfolio content pages`

### Task 8 — Add SEO support, robots, and print behavior

Files:

- Create `src/pages/robots.txt.ts`
- Update `src/styles/global.css`
- Update page metadata where needed

Actions:

1. Generate `robots.txt` from Astro's configured site URL and point it to the sitemap index.
2. Confirm sitemap generation includes all static project routes.
3. Add resume-specific print rules that hide global navigation, footer, CTAs, and decoration.
4. Normalize print colors, links, page breaks, and spacing.

Verification:

- Production build contains sitemap files and `robots.txt`.
- Resume print preview has no clipped sections or navigation chrome.
- Each route has a unique title and useful description.

Checkpoint commit: `feat: add portfolio seo and print support`

### Task 9 — Document, test, and visually polish

Files:

- Create `README.md`
- Update implementation files only where verification finds issues

Actions:

1. Document setup, scripts, content editing, placeholder replacement, project authoring, and static-host deployment.
2. Run type checking and production build.
3. Run a link scan against generated HTML for internal route failures.
4. Start the local preview and inspect every route at representative mobile and desktop widths.
5. Test keyboard navigation, visible focus, reduced motion, 404 recovery, and resume print mode.
6. Run Lighthouse if browser tooling supports it and fix material issues that prevent the 95+ targets.
7. Check `git diff --check` and keep generated output out of version control.

Verification commands:

```bash
npm run check
npm run build
git diff --check
```

Visual route matrix:

- `/` — mobile and desktop
- `/resume` — mobile, desktop, and print
- `/projects` — mobile and desktop
- Four `/projects/<slug>` routes — at least one mobile and all desktop
- `/about` — mobile and desktop
- `/contact` — mobile and desktop
- `/404` — desktop

Checkpoint commit: `docs: add portfolio setup and deployment guide`

## Final acceptance pass

The implementation is ready to hand off only when:

- Dependencies install from a clean checkout.
- Astro checking and production build pass.
- All requested routes are generated and internal links resolve.
- Project pages are collection-driven.
- Profile content matches the brief and contains no fabricated metrics.
- The Editorial Authority direction is visibly consistent across all pages.
- Mobile, desktop, keyboard, reduced-motion, and resume-print checks pass.
- README instructions are complete.
- The working tree contains no generated build artifacts or visual-companion files in commits.
