import type { ReactNode } from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import matter from "gray-matter";
import { promises as fs } from "node:fs";
import path from "node:path";

import { mdxComponents } from "@/components/mdx/mdx-components";
import {
  alumniFileSchema,
  contactFrontmatterSchema,
  gallerySchema,
  homeContentSchema,
  newsFrontmatterSchema,
  peopleFileSchema,
  publicationsFeaturedSchema,
  researchOverviewSchema,
  researchTopicSchema,
  siteConfigSchema,
  type AlumniFile,
  type ContactFrontmatter,
  type GalleryItem,
  type HomeContent,
  type NewsFrontmatter,
  type PeopleFile,
  type PublicationsFeatured,
  type ResearchOverview,
  type ResearchTopic,
  type SiteConfig,
} from "@/content/schemas";
import { formatCitation, parseAuthors, parseBibTeX, type PublicationEntry } from "@/lib/bibtex";
import { defaultLocale, type Locale } from "@/lib/i18n";

type Parser<T> = { parse: (input: unknown) => T };

type LocalizedResult<T> = {
  data: T;
  resolvedLocale: Locale;
};

type LocalizedMdxResult<T> = LocalizedResult<T> & {
  content: ReactNode;
};

const CONTENT_ROOT = path.join(process.cwd(), "content");

async function fileExists(filePath: string) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function readText(filePath: string) {
  return fs.readFile(filePath, "utf8");
}

async function readJsonFile<T>(filePath: string, schema: Parser<T>) {
  const raw = JSON.parse(await readText(filePath));
  return schema.parse(raw);
}

async function resolveLocalizedFile(baseDir: string, locale: Locale, filename: string) {
  const requested = path.join(CONTENT_ROOT, baseDir, locale, filename);
  if (await fileExists(requested)) {
    return { filePath: requested, resolvedLocale: locale };
  }

  const fallback = path.join(CONTENT_ROOT, baseDir, defaultLocale, filename);
  if (await fileExists(fallback)) {
    return { filePath: fallback, resolvedLocale: defaultLocale };
  }

  throw new Error(`Unable to resolve content file: ${baseDir}/${locale}/${filename}`);
}

async function resolveLocalizedDirectory(baseDir: string, locale: Locale) {
  const requested = path.join(CONTENT_ROOT, baseDir, locale);
  if (await fileExists(requested)) {
    return { dirPath: requested, resolvedLocale: locale };
  }

  const fallback = path.join(CONTENT_ROOT, baseDir, defaultLocale);
  if (await fileExists(fallback)) {
    return { dirPath: fallback, resolvedLocale: defaultLocale };
  }

  throw new Error(`Unable to resolve content directory: ${baseDir}/${locale}`);
}

async function resolveRootLocalizedFile(baseDir: string, locale: Locale) {
  const requested = path.join(CONTENT_ROOT, baseDir, `${locale}.mdx`);
  if (await fileExists(requested)) {
    return { filePath: requested, resolvedLocale: locale };
  }

  const fallback = path.join(CONTENT_ROOT, baseDir, `${defaultLocale}.mdx`);
  if (await fileExists(fallback)) {
    return { filePath: fallback, resolvedLocale: defaultLocale };
  }

  throw new Error(`Unable to resolve localized root file: ${baseDir}/${locale}.mdx`);
}

async function parseMdxFile<T>(filePath: string, schema: Parser<T>) {
  const source = await readText(filePath);
  const parsed = matter(source);
  const data = schema.parse(parsed.data);
  const compiled = await compileMDX({
    source: parsed.content,
    components: mdxComponents,
  });

  return {
    data,
    content: compiled.content,
  };
}

async function listMdxFrontmatter<T>(
  dirPath: string,
  schema: Parser<T>,
  predicate?: (fileName: string) => boolean,
) {
  const fileNames = (await fs.readdir(dirPath)).filter((fileName) => {
    if (!fileName.endsWith(".mdx")) return false;
    return predicate ? predicate(fileName) : true;
  });

  const items = await Promise.all(
    fileNames.map(async (fileName) => {
      const source = await readText(path.join(dirPath, fileName));
      const parsed = matter(source);
      return schema.parse(parsed.data);
    }),
  );

  return items;
}

export async function getSiteConfig(): Promise<SiteConfig> {
  return readJsonFile(path.join(CONTENT_ROOT, "site", "config.json"), siteConfigSchema);
}

export async function getHomeContent(): Promise<HomeContent> {
  return readJsonFile(path.join(CONTENT_ROOT, "site", "home.json"), homeContentSchema);
}

export async function getResearchOverview(locale: Locale): Promise<LocalizedMdxResult<ResearchOverview>> {
  const resolved = await resolveLocalizedFile("research", locale, "overview.mdx");
  const compiled = await parseMdxFile(resolved.filePath, researchOverviewSchema);

  return {
    ...compiled,
    resolvedLocale: resolved.resolvedLocale,
  };
}

export async function getResearchTopics(locale: Locale): Promise<LocalizedResult<ResearchTopic[]>> {
  const resolved = await resolveLocalizedDirectory("research", locale);
  const items = await listMdxFrontmatter(resolved.dirPath, researchTopicSchema, (fileName) => fileName !== "overview.mdx");

  return {
    data: items,
    resolvedLocale: resolved.resolvedLocale,
  };
}

export async function getResearchTopic(locale: Locale, slug: string): Promise<LocalizedMdxResult<ResearchTopic> | null> {
  const resolved = await resolveLocalizedFile("research", locale, `${slug}.mdx`).catch(() => null);
  if (!resolved) return null;

  const compiled = await parseMdxFile(resolved.filePath, researchTopicSchema);
  return {
    ...compiled,
    resolvedLocale: resolved.resolvedLocale,
  };
}

export async function getPeople(locale: Locale): Promise<LocalizedResult<PeopleFile>> {
  const resolved = await resolveLocalizedFile("people", locale, "people.json");
  const data = await readJsonFile(resolved.filePath, peopleFileSchema);

  return { data, resolvedLocale: resolved.resolvedLocale };
}

export async function getAlumni(locale: Locale): Promise<LocalizedResult<AlumniFile>> {
  const resolved = await resolveLocalizedFile("alumni", locale, "alumni.json");
  const data = await readJsonFile(resolved.filePath, alumniFileSchema);

  return { data, resolvedLocale: resolved.resolvedLocale };
}

export async function getNews(locale: Locale): Promise<LocalizedResult<NewsFrontmatter[]>> {
  const resolved = await resolveLocalizedDirectory("news", locale);
  const items = await listMdxFrontmatter(resolved.dirPath, newsFrontmatterSchema);
  const sorted = items.sort((left, right) => {
    if (left.pinned !== right.pinned) return left.pinned ? -1 : 1;
    return new Date(right.date).getTime() - new Date(left.date).getTime();
  });

  return { data: sorted, resolvedLocale: resolved.resolvedLocale };
}

export async function getNewsArticle(locale: Locale, slug: string): Promise<LocalizedMdxResult<NewsFrontmatter> | null> {
  const resolved = await resolveLocalizedFile("news", locale, `${slug}.mdx`).catch(() => null);
  if (!resolved) return null;

  const compiled = await parseMdxFile(resolved.filePath, newsFrontmatterSchema);
  return {
    ...compiled,
    resolvedLocale: resolved.resolvedLocale,
  };
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  return readJsonFile(path.join(CONTENT_ROOT, "gallery", "items.json"), gallerySchema);
}

export async function getGalleryItemBySlug(slug: string) {
  const items = await getGalleryItems();
  return items.find((item) => item.slug === slug) ?? null;
}

export async function getContactPage(locale: Locale): Promise<LocalizedMdxResult<ContactFrontmatter>> {
  const resolved = await resolveRootLocalizedFile("contact", locale);
  const compiled = await parseMdxFile(resolved.filePath, contactFrontmatterSchema);

  return {
    ...compiled,
    resolvedLocale: resolved.resolvedLocale,
  };
}

export async function getPublicationMetadata(): Promise<PublicationsFeatured> {
  return readJsonFile(path.join(CONTENT_ROOT, "publications", "featured.json"), publicationsFeaturedSchema);
}

export async function getPublications(): Promise<PublicationEntry[]> {
  const [source, metadata] = await Promise.all([
    readText(path.join(CONTENT_ROOT, "publications", "publications.bib")),
    getPublicationMetadata(),
  ]);

  const parsed = parseBibTeX(source);

  return parsed
    .map((entry) => {
      const overrides = metadata.overrides[entry.key];
      const title = entry.fields.title ?? entry.key;
      const authors = parseAuthors(entry.fields.author);
      const year = Number.parseInt(entry.fields.year ?? "0", 10) || 0;

      return {
        key: entry.key,
        type: entry.type,
        rawBibtex: entry.raw,
        title,
        authors,
        journal: entry.fields.journal ?? entry.fields.booktitle ?? "",
        year,
        volume: entry.fields.volume,
        issue: entry.fields.number ?? entry.fields.issue,
        pages: entry.fields.pages,
        doi: entry.fields.doi,
        url: entry.fields.url,
        pmid: entry.fields.pmid ?? entry.fields.pubmed,
        note: entry.fields.note,
        topics: overrides?.topics ?? [],
        featured: overrides?.featured ?? metadata.featuredKeys.includes(entry.key),
        figure: overrides?.figure,
        placeholder:
          title.toLowerCase().includes("sample placeholder") ||
          (entry.fields.note ?? "").toLowerCase().includes("placeholder"),
      } satisfies PublicationEntry;
    })
    .sort((left, right) => right.year - left.year || left.title.localeCompare(right.title));
}

export async function getFeaturedPublications() {
  const items = await getPublications();
  return items.filter((item) => item.featured);
}

export async function getPublicationsByTopic(topic: string) {
  const items = await getPublications();
  return items.filter((item) => item.topics.includes(topic));
}

export async function getResearchSlugs() {
  const items = await getResearchTopics(defaultLocale);
  return items.data.map((item) => item.slug);
}

export async function getNewsSlugs() {
  const items = await getNews(defaultLocale);
  return items.data.map((item) => item.slug);
}

export async function getHomeStats() {
  const [researchTopics, people, publications, news] = await Promise.all([
    getResearchTopics(defaultLocale),
    getPeople(defaultLocale),
    getPublications(),
    getNews(defaultLocale),
  ]);

  return [
    { key: "research", value: String(researchTopics.data.length), kind: "researchThemes" },
    { key: "members", value: String(people.data.members.length + 1), kind: "labMembers" },
    { key: "publications", value: String(publications.length), kind: "publicationArchive" },
    { key: "updates", value: String(news.data.length), kind: "updatesArchive" },
  ] as const;
}

export function toPublicationCitation(entry: PublicationEntry) {
  return formatCitation(entry);
}
