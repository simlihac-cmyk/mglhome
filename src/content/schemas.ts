import { z } from "zod";

const localizedStringSchema = z.object({
  en: z.string(),
  ko: z.string(),
});

const dateStringSchema = z
  .union([z.string(), z.date()])
  .transform((value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value));

export const siteConfigSchema = z.object({
  lab: z.object({
    shortName: z.string(),
    name: localizedStringSchema,
    tagline: localizedStringSchema,
    affiliation: localizedStringSchema,
    pi: localizedStringSchema,
    siteUrl: z.string(),
    contact: z.object({
      email: z.string(),
      phone: z.string(),
      fax: z.string(),
      address: localizedStringSchema,
      building: localizedStringSchema,
      mapUrl: z.string(),
    }),
    links: z.object({
      googleScholar: z.string(),
      orcid: z.string(),
      institutional: z.string(),
      github: z.string(),
      youtube: z.string(),
    }),
  }),
});

export const homeContentSchema = z.object({
  hero: z.object({
    en: z.object({
      eyebrow: z.string(),
      mission: z.string(),
      supportingText: z.string(),
    }),
    ko: z.object({
      eyebrow: z.string(),
      mission: z.string(),
      supportingText: z.string(),
    }),
  }),
  home: z.object({
    en: z.object({
      researchHighlightsTitle: z.string(),
      featuredWorkTitle: z.string(),
      updatesTitle: z.string(),
      galleryTitle: z.string(),
      featuredNote: z.string(),
    }),
    ko: z.object({
      researchHighlightsTitle: z.string(),
      featuredWorkTitle: z.string(),
      updatesTitle: z.string(),
      galleryTitle: z.string(),
      featuredNote: z.string(),
    }),
  }),
});

export const researchOverviewSchema = z.object({
  title: z.string(),
  summary: z.string(),
  vision: z.string(),
  whyItMatters: z.string(),
  systems: z.array(z.string()),
  approaches: z.array(z.string()),
  figureCaption: z.string(),
});

export const researchTopicSchema = z.object({
  title: z.string(),
  slug: z.string(),
  summary: z.string(),
  biologicalSignificance: z.string(),
  keyQuestions: z.array(z.string()),
  methods: z.array(z.string()),
  relatedPublicationTags: z.array(z.string()).default([]),
  figureCaption: z.string(),
});

export const newsFrontmatterSchema = z.object({
  title: z.string(),
  slug: z.string(),
  summary: z.string(),
  date: dateStringSchema,
  category: z.enum(["paper", "award", "seminar", "conference", "lab life", "notice"]),
  pinned: z.boolean().default(false),
  placeholder: z.boolean().default(false),
});

export const peopleFileSchema = z.object({
  pi: z.object({
    name: z.string(),
    title: z.string(),
    summary: z.string(),
    philosophy: z.string(),
    portrait: z.string(),
    cvUrl: z.string(),
    links: z.object({
      googleScholar: z.string(),
      orcid: z.string(),
      institutional: z.string(),
    }),
  }),
  members: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      role: z.string(),
      interests: z.string(),
      photo: z.string(),
      email: z.string(),
      links: z.array(z.string()),
      placeholder: z.boolean().default(false),
    }),
  ),
});

export const alumniFileSchema = z.object({
  groups: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      items: z.array(
        z.object({
          name: z.string(),
          outcome: z.string(),
          year: z.string(),
          placeholder: z.boolean().default(false),
        }),
      ),
    }),
  ),
});

export const galleryItemSchema = z.object({
  slug: z.string(),
  image: z.string(),
  title: localizedStringSchema,
  caption: localizedStringSchema,
  alt: localizedStringSchema,
  event: localizedStringSchema,
  dateLabel: localizedStringSchema,
});

export const gallerySchema = z.array(galleryItemSchema);

export const contactFrontmatterSchema = z.object({
  title: z.string(),
  summary: z.string(),
  address: z.string(),
  building: z.string(),
  email: z.string(),
  phone: z.string(),
  fax: z.string(),
  mapUrl: z.string(),
  mapLabel: z.string(),
});

export const publicationsFeaturedSchema = z.object({
  featuredKeys: z.array(z.string()),
  overrides: z.record(
    z.string(),
    z.object({
      topics: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      figure: z.string().optional(),
    }),
  ),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;
export type HomeContent = z.infer<typeof homeContentSchema>;
export type ResearchOverview = z.infer<typeof researchOverviewSchema>;
export type ResearchTopic = z.infer<typeof researchTopicSchema>;
export type NewsFrontmatter = z.infer<typeof newsFrontmatterSchema>;
export type PeopleFile = z.infer<typeof peopleFileSchema>;
export type AlumniFile = z.infer<typeof alumniFileSchema>;
export type GalleryItem = z.infer<typeof galleryItemSchema>;
export type ContactFrontmatter = z.infer<typeof contactFrontmatterSchema>;
export type PublicationsFeatured = z.infer<typeof publicationsFeaturedSchema>;
