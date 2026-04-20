# MGL Website

Production-ready bilingual website scaffold for the Laboratory of Microbial Genetics and Pathogenesis (MGL).

The implementation is intentionally file-based so non-developers can update research content, people, publications, updates, and gallery items without touching page components. Unknown real-world facts are left as explicit placeholders or TODO markers.

## Stack

- Next.js App Router
- TypeScript with strict mode
- Tailwind CSS
- MDX and JSON file-based content
- Zod content validation
- BibTeX-based publications workflow
- Vitest for utility tests

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The root path redirects to the configured default locale.

## Admin Setup

The site now includes a file-based admin page at `/<locale>/admin`, for example:

- `http://localhost:3000/ko/admin`
- `http://localhost:3000/en/admin`

To enable it:

1. Copy `.env.example` to `.env.local`
2. Set `ADMIN_PASSWORD=your-password`
3. Restart `npm run dev`

When `ADMIN_PASSWORD` is configured, a very subtle `Admin` shortcut also appears in the footer.

What the admin page can manage:

- site-wide header/footer/contact settings
- homepage copy
- publications BibTeX source
- featured publication metadata
- PI profile and portrait
- current members
- move current members to alumni
- alumni records
- updates posts
- gallery items and image uploads

Important limitation:

- The admin page writes directly to `content/*` and `public/uploads/*`.
- This works well in local development or on self-hosted deployments with a writable filesystem.
- On Vercel or other read-only / ephemeral serverless environments, runtime file edits are not a durable CMS workflow. In those environments, use the admin page only if the deployment target provides persistent writable storage, or switch to a Git-backed/editorial workflow later.

## Quality Checks

```bash
npm run lint
npm run test
npm run build
```

## Locale Routing

- Locales live under `/<locale>`
- Current setup supports `/ko` and `/en`
- Default locale is configured in [src/lib/i18n.ts](/c:/Users/simli/Desktop/MGLhome/src/lib/i18n.ts:1)
- Root redirects through [src/proxy.ts](/c:/Users/simli/Desktop/MGLhome/src/proxy.ts:1)
- The language switcher attempts to preserve the current page path while swapping locale

## Content Structure

```text
content/
  site/
    config.json
    home.json
  research/
    en/*.mdx
    ko/*.mdx
  people/
    en/people.json
    ko/people.json
  alumni/
    en/alumni.json
    ko/alumni.json
  news/
    en/*.mdx
    ko/*.mdx
  gallery/
    items.json
  publications/
    publications.bib
    featured.json
  contact/
    en.mdx
    ko.mdx
```

## Content Schema

Typed schemas live in [src/content/schemas.ts](/c:/Users/simli/Desktop/MGLhome/src/content/schemas.ts:1).

Key points:

- Site-wide identity and public contact fields: `content/site/config.json`
- Homepage copy blocks: `content/site/home.json`
- Research overview and topic pages: locale-specific MDX with validated frontmatter
- People and alumni: locale-specific JSON files
- Updates: locale-specific MDX files in `content/news/*`
- Gallery: JSON items plus images in `public/`
- Publications: BibTeX source plus metadata overrides

## Editing Workflows

If you prefer editing in the browser instead of files, use the admin route above. The file-based workflows below are still the source of truth and remain useful for bulk edits or version-controlled changes.

### Add a New Publication

1. Open [content/publications/publications.bib](/c:/Users/simli/Desktop/MGLhome/content/publications/publications.bib:1).
2. Add a real BibTeX entry.
3. If you want topic tags, featured placement, or a figure, update [content/publications/featured.json](/c:/Users/simli/Desktop/MGLhome/content/publications/featured.json:1).
4. Re-run `npm run build`.

Or:

1. Open `/<locale>/admin`
2. Use the `Publications` section
3. Paste a full BibTeX source or upload a new `.bib` file
4. Use the structured featured/topic/figure controls for each publication

Notes:

- The current archive is seeded from the official Korea University faculty page publication list and then normalized into BibTeX.
- Keep BibTeX keys stable when possible so `featured.json` topic tags and featured selections do not break.
- Publications are parsed at build time.
- The UI automatically sorts by year descending.
- Copy BibTeX and copy citation buttons are generated from the parsed entry.
- The admin page validates BibTeX parsing before saving.
- Featured selections, topic tags, and figure paths are edited through structured per-publication controls and written back to `featured.json`.

### Add or Update a Member

1. Edit [content/people/ko/people.json](/c:/Users/simli/Desktop/MGLhome/content/people/ko/people.json:1) and [content/people/en/people.json](/c:/Users/simli/Desktop/MGLhome/content/people/en/people.json:1).
2. Add or update the `pi` or `members` data.
3. Put the portrait image in `public/` and reference it with a site-relative path.

Or:

1. Open `/<locale>/admin`
2. Use the `Current Members` section
3. Save changes or move a member to alumni directly from the form

### Add an Update

1. Create a new `.mdx` file in `content/news/ko/` and `content/news/en/`.
2. Include frontmatter fields matching the existing files:
   `title`, `slug`, `summary`, `date`, `category`, `pinned`, `placeholder`
3. Write the body content in markdown.

Notes:

- The `/resources` page is the public-facing updates page.
- The legacy `/news` route redirects to `/resources`, but article detail pages still live under `/news/[slug]`.
- The admin page edits both Korean and English `.mdx` files together under the same slug.

### Add a Gallery Item

1. Put the image file in `public/`.
2. Add a new object to [content/gallery/items.json](/c:/Users/simli/Desktop/MGLhome/content/gallery/items.json:1).
3. Fill in `slug`, `image`, `title`, `caption`, `alt`, `event`, and `dateLabel` for both locales.

Or add it in `/<locale>/admin`, where you can either upload a new image or point to an existing path.

## Design and UX Notes

- Light mode only
- Serif headings plus sans-serif body
- Crimson is used as an accent, not as a heavy background
- Motion is restrained and reduced-motion aware
- The site intentionally avoids recruitment-heavy messaging
- Public updates and gallery content are merged into one concise section
- Publications are BibTeX-driven, not card-hardcoded

## SEO and Metadata

- Per-page metadata is generated in route files
- `robots.txt` and `sitemap.xml` are generated from the app
- JSON-LD is included for organization, PI, breadcrumbs, and scholarly articles when enough metadata exists

## Deployment

The project is Vercel-ready.

Recommended deployment flow:

1. Set the real public site URL in [content/site/config.json](/c:/Users/simli/Desktop/MGLhome/content/site/config.json:1).
2. Replace placeholder content in both locales.
3. Run `npm run lint`, `npm run test`, and `npm run build`.
4. Deploy to Vercel or another Next.js-compatible host.

If you need the browser admin route in production, prefer a deployment target with persistent writable storage. Static/serverless hosting alone is not enough for durable runtime file edits.

## Before Launch

Review [LAUNCH_TODO.md](/c:/Users/simli/Desktop/MGLhome/LAUNCH_TODO.md:1) and replace every placeholder item there before publishing the site publicly.
