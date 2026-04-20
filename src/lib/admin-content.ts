import matter from "gray-matter";
import { promises as fs } from "node:fs";
import path from "node:path";

import {
  alumniFileSchema,
  galleryItemSchema,
  gallerySchema,
  homeContentSchema,
  newsFrontmatterSchema,
  peopleFileSchema,
  publicationsFeaturedSchema,
  siteConfigSchema,
  type AlumniFile,
  type GalleryItem,
  type HomeContent,
  type NewsFrontmatter,
  type PeopleFile,
  type PublicationsFeatured,
  type SiteConfig,
} from "@/content/schemas";
import type { Locale } from "@/lib/i18n";
import { parseBibTeX } from "@/lib/bibtex";

export type AdminLocalizedText = Record<Locale, string>;

export type AdminPi = {
  name: AdminLocalizedText;
  title: AdminLocalizedText;
  summary: AdminLocalizedText;
  philosophy: AdminLocalizedText;
  portrait: string;
  cvUrl: string;
  links: {
    googleScholar: string;
    orcid: string;
    institutional: string;
  };
};

export type AdminMember = {
  id: string;
  name: AdminLocalizedText;
  role: AdminLocalizedText;
  interests: AdminLocalizedText;
  photo: string;
  email: string;
  links: string[];
  placeholder: boolean;
};

export type AdminAlumniItem = {
  index: number;
  name: AdminLocalizedText;
  outcome: AdminLocalizedText;
  year: string;
  placeholder: boolean;
};

export type AdminAlumniGroup = {
  id: string;
  label: AdminLocalizedText;
  items: AdminAlumniItem[];
};

export type AdminNewsEntry = {
  slug: string;
  title: AdminLocalizedText;
  summary: AdminLocalizedText;
  body: AdminLocalizedText;
  date: string;
  category: NewsFrontmatter["category"];
  pinned: boolean;
  placeholder: boolean;
};

export type AdminDashboardData = {
  siteConfig: SiteConfig;
  homeContent: HomeContent;
  pi: AdminPi;
  members: AdminMember[];
  alumniGroups: AdminAlumniGroup[];
  newsEntries: AdminNewsEntry[];
  galleryItems: GalleryItem[];
  publications: AdminPublications;
};

export type AdminPublicationSummary = {
  key: string;
  title: string;
  year: number;
  featured: boolean;
};

export type AdminPublicationEditorItem = {
  key: string;
  title: string;
  year: number;
  featured: boolean;
  topics: string[];
  figure: string;
};

export type AdminPublications = {
  bibtexSource: string;
  count: number;
  featuredCount: number;
  topicCount: number;
  topicSuggestions: string[];
  earliestYear: number | null;
  latestYear: number | null;
  summaries: AdminPublicationSummary[];
  editorItems: AdminPublicationEditorItem[];
};

export class AdminPublicationValidationError extends Error {
  constructor(
    public readonly code:
      | "empty"
      | "duplicate-key"
      | "featured-json-invalid"
      | "metadata-key-missing",
    message: string,
  ) {
    super(message);
    this.name = "AdminPublicationValidationError";
  }
}

const CONTENT_ROOT = path.join(/* turbopackIgnore: true */ process.cwd(), "content");
const PUBLIC_ROOT = path.join(/* turbopackIgnore: true */ process.cwd(), "public");

const siteConfigFilePath = path.join(CONTENT_ROOT, "site", "config.json");
const homeContentFilePath = path.join(CONTENT_ROOT, "site", "home.json");
const galleryFilePath = path.join(CONTENT_ROOT, "gallery", "items.json");
const publicationsBibFilePath = path.join(CONTENT_ROOT, "publications", "publications.bib");
const publicationsFeaturedFilePath = path.join(CONTENT_ROOT, "publications", "featured.json");

const peopleFilePaths: Record<Locale, string> = {
  ko: path.join(CONTENT_ROOT, "people", "ko", "people.json"),
  en: path.join(CONTENT_ROOT, "people", "en", "people.json"),
};

const alumniFilePaths: Record<Locale, string> = {
  ko: path.join(CONTENT_ROOT, "alumni", "ko", "alumni.json"),
  en: path.join(CONTENT_ROOT, "alumni", "en", "alumni.json"),
};

const newsDirectoryPaths: Record<Locale, string> = {
  ko: path.join(CONTENT_ROOT, "news", "ko"),
  en: path.join(CONTENT_ROOT, "news", "en"),
};

type NewsFileRecord = {
  frontmatter: NewsFrontmatter;
  body: string;
};

async function readJsonFile<T>(filePath: string, schema: { parse: (input: unknown) => T }) {
  const source = await fs.readFile(filePath, "utf8");
  return schema.parse(JSON.parse(source));
}

async function writeJsonFile<T>(filePath: string, schema: { parse: (input: unknown) => T }, value: T) {
  const validated = schema.parse(value);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, `${JSON.stringify(validated, null, 2)}\n`, "utf8");
}

async function fileExists(filePath: string) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

function orderedUnion(values: string[]) {
  return values.filter((value, index) => values.indexOf(value) === index);
}

function normalizeBody(value: string) {
  return value.trim();
}

function normalizeAssetPath(value: string, fallback: string) {
  const trimmed = value.trim();
  if (!trimmed) {
    return fallback;
  }

  if (/^https?:\/\//.test(trimmed) || trimmed.startsWith("/")) {
    return trimmed;
  }

  return `/${trimmed.replace(/^\/+/, "")}`;
}

function getFileExtension(fileName: string, mimeType: string) {
  const extension = path.extname(fileName).toLowerCase();
  if (extension) {
    return extension;
  }

  if (mimeType === "image/png") return ".png";
  if (mimeType === "image/webp") return ".webp";
  if (mimeType === "image/gif") return ".gif";
  if (mimeType === "image/svg+xml") return ".svg";
  return ".jpg";
}

function newsFilePath(locale: Locale, slug: string) {
  return path.join(newsDirectoryPaths[locale], `${slug}.mdx`);
}

async function readNewsDirectory(locale: Locale) {
  const entries = new Map<string, NewsFileRecord>();
  const dirPath = newsDirectoryPaths[locale];
  const fileNames = (await fs.readdir(dirPath)).filter((fileName) => fileName.endsWith(".mdx"));

  await Promise.all(
    fileNames.map(async (fileName) => {
      const source = await fs.readFile(path.join(dirPath, fileName), "utf8");
      const parsed = matter(source);
      const frontmatter = newsFrontmatterSchema.parse(parsed.data);
      entries.set(frontmatter.slug, {
        frontmatter,
        body: normalizeBody(parsed.content),
      });
    }),
  );

  return entries;
}

async function writeNewsFile(locale: Locale, entry: AdminNewsEntry) {
  const filePath = newsFilePath(locale, entry.slug);
  const frontmatter = {
    title: entry.title[locale],
    slug: entry.slug,
    summary: entry.summary[locale],
    date: entry.date,
    category: entry.category,
    pinned: entry.pinned,
    placeholder: entry.placeholder,
  } satisfies NewsFrontmatter;

  const source = matter.stringify(entry.body[locale].trim(), frontmatter);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, source.endsWith("\n") ? source : `${source}\n`, "utf8");
}

async function deleteFileIfExists(filePath: string) {
  if (await fileExists(filePath)) {
    await fs.unlink(filePath);
  }
}

export async function readSiteConfigFile() {
  return readJsonFile(siteConfigFilePath, siteConfigSchema);
}

export async function writeSiteConfigFile(value: SiteConfig) {
  await writeJsonFile(siteConfigFilePath, siteConfigSchema, value);
}

export async function readHomeContentFile() {
  return readJsonFile(homeContentFilePath, homeContentSchema);
}

export async function writeHomeContentFile(value: HomeContent) {
  await writeJsonFile(homeContentFilePath, homeContentSchema, value);
}

export async function readPeopleFiles(): Promise<Record<Locale, PeopleFile>> {
  const [ko, en] = await Promise.all([
    readJsonFile(peopleFilePaths.ko, peopleFileSchema),
    readJsonFile(peopleFilePaths.en, peopleFileSchema),
  ]);

  return { ko, en };
}

export async function writePeopleFiles(files: Record<Locale, PeopleFile>) {
  await Promise.all([
    writeJsonFile(peopleFilePaths.ko, peopleFileSchema, files.ko),
    writeJsonFile(peopleFilePaths.en, peopleFileSchema, files.en),
  ]);
}

export async function readAlumniFiles(): Promise<Record<Locale, AlumniFile>> {
  const [ko, en] = await Promise.all([
    readJsonFile(alumniFilePaths.ko, alumniFileSchema),
    readJsonFile(alumniFilePaths.en, alumniFileSchema),
  ]);

  return { ko, en };
}

export async function writeAlumniFiles(files: Record<Locale, AlumniFile>) {
  await Promise.all([
    writeJsonFile(alumniFilePaths.ko, alumniFileSchema, files.ko),
    writeJsonFile(alumniFilePaths.en, alumniFileSchema, files.en),
  ]);
}

export async function readGalleryFile() {
  return readJsonFile(galleryFilePath, gallerySchema);
}

export async function writeGalleryFile(items: GalleryItem[]) {
  await writeJsonFile(galleryFilePath, gallerySchema, items);
}

export async function readPublicationsBibSource() {
  return fs.readFile(publicationsBibFilePath, "utf8");
}

export async function writePublicationsBibSource(source: string) {
  await fs.writeFile(publicationsBibFilePath, source.trim().concat("\n"), "utf8");
}

export async function readPublicationsFeaturedSource() {
  return fs.readFile(publicationsFeaturedFilePath, "utf8");
}

export async function writePublicationsFeaturedSource(metadata: PublicationsFeatured) {
  await writeJsonFile(publicationsFeaturedFilePath, publicationsFeaturedSchema, metadata);
}

export async function readNewsEntries(): Promise<AdminNewsEntry[]> {
  const [koEntries, enEntries] = await Promise.all([readNewsDirectory("ko"), readNewsDirectory("en")]);
  const slugs = orderedUnion([...koEntries.keys(), ...enEntries.keys()]);

  return slugs
    .map((slug) => {
      const koEntry = koEntries.get(slug);
      const enEntry = enEntries.get(slug);
      const shared = koEntry?.frontmatter ?? enEntry?.frontmatter;
      if (!shared) {
        return null;
      }

      return {
        slug,
        title: {
          ko: koEntry?.frontmatter.title ?? "",
          en: enEntry?.frontmatter.title ?? "",
        },
        summary: {
          ko: koEntry?.frontmatter.summary ?? "",
          en: enEntry?.frontmatter.summary ?? "",
        },
        body: {
          ko: koEntry?.body ?? "",
          en: enEntry?.body ?? "",
        },
        date: shared.date,
        category: shared.category,
        pinned: shared.pinned,
        placeholder: shared.placeholder,
      } satisfies AdminNewsEntry;
    })
    .filter((entry): entry is AdminNewsEntry => Boolean(entry))
    .sort((left, right) => {
      if (left.pinned !== right.pinned) {
        return left.pinned ? -1 : 1;
      }

      return new Date(right.date).getTime() - new Date(left.date).getTime();
    });
}

export async function writeNewsEntry(entry: AdminNewsEntry, previousSlug?: string) {
  if (previousSlug && previousSlug !== entry.slug) {
    await Promise.all([
      deleteFileIfExists(newsFilePath("ko", previousSlug)),
      deleteFileIfExists(newsFilePath("en", previousSlug)),
    ]);
  }

  await Promise.all([writeNewsFile("ko", entry), writeNewsFile("en", entry)]);
}

export async function deleteNewsEntry(slug: string) {
  await Promise.all([deleteFileIfExists(newsFilePath("ko", slug)), deleteFileIfExists(newsFilePath("en", slug))]);
}

export async function saveUploadedFile(file: File | null, scope: string, fallbackBaseName: string) {
  if (!file || file.size === 0) {
    return null;
  }

  const extension = getFileExtension(file.name, file.type);
  const baseName = sanitizeSlug(path.basename(file.name, extension)) || sanitizeSlug(fallbackBaseName) || "upload";
  const fileName = `${Date.now()}-${baseName}${extension}`;
  const dirPath = path.join(PUBLIC_ROOT, "uploads", scope);
  const filePath = path.join(dirPath, fileName);

  await fs.mkdir(dirPath, { recursive: true });
  await fs.writeFile(filePath, Buffer.from(await file.arrayBuffer()));

  return `/uploads/${scope}/${fileName}`;
}

export function parseMultilineList(value: string) {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function stringifyMultilineList(values: string[]) {
  return values.join("\n");
}

export function sanitizeSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function toAssetPath(value: string, fallback: string) {
  return normalizeAssetPath(value, fallback);
}

export function inspectPublicationSources(bibtexSource: string, featuredSource: string): {
  data: AdminPublications;
  metadata: PublicationsFeatured;
} {
  const entries = parseBibTeX(bibtexSource);
  if (entries.length === 0) {
    throw new AdminPublicationValidationError("empty", "No BibTeX entries were found.");
  }

  const duplicateKeys = entries
    .map((entry) => entry.key)
    .filter((key, index, keys) => keys.indexOf(key) !== index);
  if (duplicateKeys.length > 0) {
    throw new AdminPublicationValidationError("duplicate-key", `Duplicate BibTeX key: ${duplicateKeys[0]}`);
  }

  let metadata: PublicationsFeatured;
  try {
    metadata = publicationsFeaturedSchema.parse(JSON.parse(featuredSource));
  } catch (error) {
    throw new AdminPublicationValidationError(
      "featured-json-invalid",
      error instanceof Error ? error.message : "Invalid featured metadata JSON.",
    );
  }

  const entryKeySet = new Set(entries.map((entry) => entry.key));
  const unknownKeys = [
    ...metadata.featuredKeys.filter((key) => !entryKeySet.has(key)),
    ...Object.keys(metadata.overrides).filter((key) => !entryKeySet.has(key)),
  ];

  if (unknownKeys.length > 0) {
    throw new AdminPublicationValidationError(
      "metadata-key-missing",
      `Publication metadata references a missing BibTeX key: ${unknownKeys[0]}`,
    );
  }

  const summaries = entries
    .map((entry) => {
      const year = Number.parseInt(entry.fields.year ?? "0", 10) || 0;
      const override = metadata.overrides[entry.key];
      return {
        key: entry.key,
        title: entry.fields.title ?? entry.key,
        year,
        featured: metadata.featuredKeys.includes(entry.key) || Boolean(override?.featured),
      } satisfies AdminPublicationSummary;
    })
    .sort((left, right) => right.year - left.year || left.title.localeCompare(right.title));

  const editorItems = entries
    .map((entry) => {
      const year = Number.parseInt(entry.fields.year ?? "0", 10) || 0;
      const override = metadata.overrides[entry.key];

      return {
        key: entry.key,
        title: entry.fields.title ?? entry.key,
        year,
        featured: metadata.featuredKeys.includes(entry.key) || Boolean(override?.featured),
        topics: override?.topics ?? [],
        figure: override?.figure ?? "",
      } satisfies AdminPublicationEditorItem;
    })
    .sort((left, right) => right.year - left.year || left.title.localeCompare(right.title));

  const years = summaries.map((entry) => entry.year).filter((year) => year > 0);
  const topicCount = new Set(
    Object.values(metadata.overrides).flatMap((override) => override.topics),
  ).size;
  const topicSuggestions = [...new Set(editorItems.flatMap((entry) => entry.topics))].sort((left, right) =>
    left.localeCompare(right),
  );

  return {
    metadata,
    data: {
      bibtexSource,
      count: summaries.length,
      featuredCount: summaries.filter((entry) => entry.featured).length,
      topicCount,
      topicSuggestions,
      earliestYear: years.length ? Math.min(...years) : null,
      latestYear: years.length ? Math.max(...years) : null,
      summaries: summaries.slice(0, 8),
      editorItems,
    },
  };
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const [siteConfig, homeContent, peopleFiles, alumniFiles, newsEntries, galleryItems, bibtexSource, featuredSource] =
    await Promise.all([
    readSiteConfigFile(),
    readHomeContentFile(),
    readPeopleFiles(),
    readAlumniFiles(),
    readNewsEntries(),
    readGalleryFile(),
    readPublicationsBibSource(),
    readPublicationsFeaturedSource(),
  ]);

  const pi: AdminPi = {
    name: {
      ko: peopleFiles.ko.pi.name,
      en: peopleFiles.en.pi.name,
    },
    title: {
      ko: peopleFiles.ko.pi.title,
      en: peopleFiles.en.pi.title,
    },
    summary: {
      ko: peopleFiles.ko.pi.summary,
      en: peopleFiles.en.pi.summary,
    },
    philosophy: {
      ko: peopleFiles.ko.pi.philosophy,
      en: peopleFiles.en.pi.philosophy,
    },
    portrait: peopleFiles.ko.pi.portrait || peopleFiles.en.pi.portrait || "/placeholders/portrait-placeholder.svg",
    cvUrl: peopleFiles.ko.pi.cvUrl || peopleFiles.en.pi.cvUrl,
    links: {
      googleScholar: peopleFiles.ko.pi.links.googleScholar || peopleFiles.en.pi.links.googleScholar,
      orcid: peopleFiles.ko.pi.links.orcid || peopleFiles.en.pi.links.orcid,
      institutional: peopleFiles.ko.pi.links.institutional || peopleFiles.en.pi.links.institutional,
    },
  };

  const memberIds = orderedUnion([
    ...peopleFiles.ko.members.map((member) => member.id),
    ...peopleFiles.en.members.map((member) => member.id),
  ]);

  const members = memberIds.map((id) => {
    const koMember = peopleFiles.ko.members.find((member) => member.id === id);
    const enMember = peopleFiles.en.members.find((member) => member.id === id);

    return {
      id,
      name: {
        ko: koMember?.name ?? "",
        en: enMember?.name ?? "",
      },
      role: {
        ko: koMember?.role ?? "",
        en: enMember?.role ?? "",
      },
      interests: {
        ko: koMember?.interests ?? "",
        en: enMember?.interests ?? "",
      },
      photo: koMember?.photo ?? enMember?.photo ?? "/placeholders/member-placeholder.svg",
      email: koMember?.email ?? enMember?.email ?? "",
      links: koMember?.links.length ? koMember.links : (enMember?.links ?? []),
      placeholder: koMember?.placeholder ?? enMember?.placeholder ?? false,
    } satisfies AdminMember;
  });

  const alumniGroupIds = orderedUnion([
    ...alumniFiles.ko.groups.map((group) => group.id),
    ...alumniFiles.en.groups.map((group) => group.id),
  ]);

  const alumniGroups = alumniGroupIds.map((groupId) => {
    const koGroup = alumniFiles.ko.groups.find((group) => group.id === groupId);
    const enGroup = alumniFiles.en.groups.find((group) => group.id === groupId);
    const itemCount = Math.max(koGroup?.items.length ?? 0, enGroup?.items.length ?? 0);

    return {
      id: groupId,
      label: {
        ko: koGroup?.label ?? "",
        en: enGroup?.label ?? "",
      },
      items: Array.from({ length: itemCount }, (_, index) => {
        const koItem = koGroup?.items[index];
        const enItem = enGroup?.items[index];

        return {
          index,
          name: {
            ko: koItem?.name ?? "",
            en: enItem?.name ?? "",
          },
          outcome: {
            ko: koItem?.outcome ?? "",
            en: enItem?.outcome ?? "",
          },
          year: koItem?.year ?? enItem?.year ?? "",
          placeholder: koItem?.placeholder ?? enItem?.placeholder ?? false,
        } satisfies AdminAlumniItem;
      }),
    } satisfies AdminAlumniGroup;
  });

  return {
    siteConfig,
    homeContent,
    pi,
    members,
    alumniGroups,
    newsEntries,
    galleryItems: galleryItems.map((item) => galleryItemSchema.parse(item)),
    publications: inspectPublicationSources(bibtexSource, featuredSource).data,
  };
}
