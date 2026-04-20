# AGENTS.md

## Repo Structure
- `src/app`: Next.js App Router routes, layouts, sitemap, robots, and page-level metadata.
- `src/app/[locale]/admin`: Locale-scoped admin route for file-based content management.
- `src/components`: Reusable UI and page-section components.
- `src/content`: File-based content loaders, schemas, and content utilities.
- `src/lib`: Shared utilities such as i18n, BibTeX parsing, SEO helpers, and formatting.
- `src/styles`: Additional style utilities when global CSS is not sufficient.
- `content`: Non-developer-editable source content such as MDX, JSON, and BibTeX files.
- `public`: Static assets and placeholder images.
- `tests`: Unit tests for parsing and formatting utilities.

## Run / Build / Lint / Test
- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`
- Test: `npm run test`
- Admin password: set `ADMIN_PASSWORD` in `.env.local` to enable `/<locale>/admin`

## Coding Conventions
- Use TypeScript with strict mode enabled.
- Prefer server components; use client components only for explicit interactivity.
- Keep content file-based and validated with Zod.
- When adding admin mutations, write through the shared file helpers in `src/lib/admin-content.ts`.
- Avoid hardcoded factual lab data in components. Put content in `content/*`.
- Use reusable section components instead of large monolithic page files.
- Keep styling within the design system: light mode only, serif headings, sans-serif body, restrained academic tone.
- Prefer semantic HTML and accessible primitives over custom complex widgets.

## Accessibility Expectations
- Use semantic landmarks and heading order.
- Maintain visible keyboard focus states.
- Ensure sufficient color contrast against light backgrounds.
- Respect `prefers-reduced-motion`.
- Provide alt text support for images and polished empty states for missing media.
- Make interactive controls accessible to keyboard and screen readers.

## Done Means
- Route structure for bilingual `/ko` and `/en` site is complete.
- File-based admin editing works for homepage copy, PI/member data, alumni moves, updates, and gallery items.
- File-based admin editing also covers the publications BibTeX archive and featured metadata.
- Home, Research, Publications, People, Updates, and Contact are implemented.
- Publications are BibTeX-driven or parser-ready from a file source of truth.
- Content is editable through files with documented schemas and examples.
- Admin limitations are documented clearly when running on read-only or serverless deployments.
- README explains setup, editing workflows, and deployment.
- SEO basics, sitemap, robots, and structured data are present.
- Lint, build, and tests pass.
- Unknown real-world facts remain explicit placeholders or TODOs.
