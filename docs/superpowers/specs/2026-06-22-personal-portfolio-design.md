# Sutandi Azhari Personal Portfolio — Design Specification

Date: 2026-06-22  
Status: Approved for implementation planning

## 1. Purpose

Build a fast, polished, recruiter-friendly personal portfolio for Sutandi Azhari, a Senior Frontend Engineer / Lead Frontend Engineer based in Bekasi, Indonesia. The site will support international job applications, recruiter screening, and freelance credibility without overstating experience or inventing impact metrics.

## 2. Audience and goals

Primary audiences are technical recruiters, engineering managers, prospective clients, and collaborators. A visitor should be able to understand Sutandi's positioning, seniority, strongest technologies, selected experience, and representative work within the first minute.

The site should communicate:

- 8+ years of software engineering experience.
- Senior frontend and frontend leadership capability.
- Deep React, TypeScript, GraphQL, architecture, and performance experience.
- Experience delivering complex enterprise applications.
- Practical full-stack capability with Node.js, NestJS, Laravel, and relational databases.
- Clear availability for senior frontend, lead frontend, full-stack, remote, relocation, and freelance opportunities.

## 3. Selected approach

Use a content-driven Astro static site:

- Astro with strict TypeScript.
- Tailwind CSS v4 and global CSS custom properties.
- Astro Content Collections for project case studies.
- TypeScript data files for experience, skills, and site-wide identity/contact data.
- Static output with minimal client-side JavaScript.
- Deployment compatibility with Cloudflare Pages, Vercel, and Netlify.

This approach is preferred over storing all content in TypeScript because Markdown is better suited to project narratives. A CMS abstraction is deliberately excluded until an actual editing workflow requires one.

## 4. Visual direction

The selected direction is **Editorial Authority**: a calm, premium engineering portfolio with magazine-like composition and restrained visual detail.

Key characteristics:

- Asymmetric editorial grids on larger screens and a clear single-column flow on mobile.
- Strong display typography paired with a highly readable system sans-serif body stack.
- Thin rules, numbered section labels, compact metadata, and generous whitespace.
- Sage and cream as the dominant visual language, with dark green reserved for emphasis and primary actions.
- White cards, subtle borders, controlled shadows, and moderate corner radii.
- No excessive gradients, glass effects, or decorative motion.
- Subtle CSS entrance and hover transitions that respect `prefers-reduced-motion`.

The required palette is represented through global variables:

- Primary sage: `#B5BF9F`
- Soft cream: `#D8D9C1`
- Background: `#F7F7F2`
- Dark text: `#1F2933`
- Muted text: `#5B6470`
- Card: `#FFFFFF`
- Border: `#E4E6D8`
- Accent dark green: `#56624A`

## 5. Information architecture

### Home `/`

The homepage presents a concise overview in this order:

1. Editorial two-column hero with role badge, primary headline, short profile statement, resume and projects actions, and a compact career summary panel.
2. Career summary focused on complex business applications.
3. Six key strengths: architecture, performance, enterprise UI, leadership, GraphQL integration, and full-stack capability.
4. Three featured projects selected by content metadata.
5. Selected experience timeline using the three supplied roles.
6. Grouped technology stack.
7. Contact CTA for recruiters and clients.

### Resume `/resume`

An online CV containing professional summary, work history, technical skills, selected achievements, education, and contact actions. It includes a dedicated print stylesheet that removes navigation, footer, and interactive controls while preserving readable hierarchy on paper.

The CV file is not yet available. The download action will therefore be visibly marked as **Available on request** and will not behave as a broken link.

### Projects `/projects`

An index generated from the project collection. Each card shows title, category, role, concise description, technology badges, and a link to the case study. A category label is included, but interactive filtering is excluded because four projects do not justify added JavaScript.

### Project detail `/projects/[slug]`

Each project uses a consistent case-study structure:

- Context and problem.
- Solution.
- Sutandi's role.
- Technology stack.
- Key features and technical highlights.
- Honest result or business value without fabricated metrics.
- Screenshot placeholder clearly identified as such.
- Back link to the project index.

### About `/about`

Presents Sutandi's personal story, engineering philosophy, leadership style, and current career direction using the supplied copy and principles.

### Contact `/contact`

Shows email, location, availability, and CTA copy for recruiters and clients. LinkedIn and GitHub remain labeled placeholders in centralized site data and render as non-clickable “Link coming soon” items until real URLs are supplied.

### 404 `/404`

A concise, on-brand not-found page with navigation back to the homepage and projects.

## 6. Architecture and component boundaries

`BaseLayout.astro` owns the global document structure and composes SEO, header, main content, and footer. `ProjectLayout.astro` owns the shared project case-study shell.

Reusable components have one clear responsibility:

- `Header`: responsive primary navigation and active-page state.
- `Footer`: identity, location, copyright year, and social placeholders.
- `Container`: consistent horizontal bounds and padding.
- `SectionHeading`: numbered eyebrow, title, and optional introduction.
- `Button`: link/button presentation with primary and secondary variants.
- `Badge`: compact category, role, and technology labels.
- `Card`: shared bordered surface primitive.
- `ProjectCard`: project summary linked to a generated detail route.
- `ExperienceTimeline`: semantic ordered work-history presentation.
- `SkillGroup`: titled list of related capabilities.
- `CTASection`: reusable closing conversion block.
- `ThemeColorBackground`: decorative editorial background that is hidden from assistive technology.
- `SEO`: title, description, canonical URL, and basic Open Graph metadata.

Pages compose these components and do not duplicate project, experience, skill, or site identity data.

## 7. Content model and data flow

Projects live under `src/content/projects` and are validated at build time with this schema:

- `title: string`
- `slug: string`
- `category: string`
- `role: string`
- `description: string`
- `techStack: string[]`
- `highlights: string[]`
- `featured: boolean`
- `order: number`

Markdown body content contains the problem, solution, technical details, results, and screenshot placeholder. The project index sorts entries by `order`; the homepage filters `featured: true` and displays the first three; `getStaticPaths` generates one detail page per collection entry.

Work history is stored in `src/data/experience.ts`, grouped capabilities in `src/data/skills.ts`, and shared identity, navigation, contact details, canonical placeholder, and social placeholders in `src/data/site.ts`.

## 8. Responsive and accessible behavior

- Mobile-first layout with breakpoints for tablet and desktop compositions.
- Navigation remains keyboard accessible with visible focus states and comfortable touch targets.
- Semantic landmarks and heading hierarchy are used throughout.
- Decorative elements use `aria-hidden="true"` and never carry essential information.
- Text and controls meet WCAG AA contrast against their backgrounds.
- Motion is optional and disabled when reduced motion is requested.
- Cards remain readable without hover, and links have more than color as a distinguishing state.
- Resume print output uses black text, white background, stable spacing, and no clipped content.

## 9. SEO and static-site support

- Default title: `Sutandi Azhari — Senior Frontend Engineer`.
- Default description uses the supplied recruiter-focused summary.
- Per-page title and description overrides.
- Basic Open Graph tags.
- Canonical URL sourced from one placeholder value in `site.ts` so it can be replaced once the production domain is known.
- Astro sitemap integration and a static `robots.txt`.
- Meaningful document titles, descriptions, link labels, and project headings.

## 10. Error and placeholder handling

- Content schema failures stop the build and identify invalid project metadata.
- Missing optional social URLs render explanatory text rather than dead anchors.
- The unavailable CV does not render a `#` download link.
- All internal navigation targets are real routes.
- Screenshot placeholders are visually deliberate and do not reference missing image files.
- No external service or form submission is required.

## 11. Verification strategy

Before delivery:

1. Install dependencies and run Astro type checking.
2. Run a production build and confirm every static route is generated.
3. Inspect generated links and verify that no internal route is broken.
4. Check homepage, resume, project index, all four project pages, about, contact, and 404 at mobile and desktop widths.
5. Test navigation and key actions using keyboard input.
6. Check visible focus states, heading order, landmarks, alt/decorative treatment, and color contrast.
7. Check resume print preview for hidden chrome and unclipped content.
8. Confirm reduced-motion behavior.
9. Run Lighthouse where the local environment permits, targeting 95+ for performance, accessibility, best practices, and SEO.

## 12. Documentation and deployment

The README will explain:

- Prerequisites and local commands.
- Production build and preview.
- Where profile, contact, experience, and skills data live.
- How to add or edit project case studies.
- How to replace canonical, LinkedIn, GitHub, and CV placeholders.
- Deployment settings for common static hosts.

No backend, authentication, CMS, blog, contact-form service, analytics service, or interactive project filtering is included in this version.

## 13. Acceptance criteria

- The website runs with `npm install` and `npm run dev`.
- `npm run build` and Astro type checking succeed without TypeScript errors.
- All requested pages and four generated project detail pages exist.
- Navigation and internal links work.
- The supplied profile content is represented accurately.
- The selected Editorial Authority design is polished, responsive, and uses the required palette.
- Content is centralized according to the agreed content model.
- Resume printing is usable.
- Placeholder links do not create broken interactions.
- The repository includes complete setup and deployment documentation.
