"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { TextDecoder } from "node:util";

import { homeContentSchema, newsFrontmatterSchema, siteConfigSchema, type GalleryItem } from "@/content/schemas";
import { clearAdminSession, createAdminSession, isAdminAuthenticated, isAdminPasswordConfigured, matchesAdminPassword } from "@/lib/admin-auth";
import {
  AdminPublicationValidationError,
  deleteNewsEntry,
  inspectPublicationSources,
  parseMultilineList,
  readAlumniFiles,
  readGalleryFile,
  readHomeContentFile,
  readNewsEntries,
  readPeopleFiles,
  readSiteConfigFile,
  sanitizeSlug,
  saveUploadedFile,
  toAssetPath,
  writeAlumniFiles,
  writeGalleryFile,
  writeHomeContentFile,
  writeNewsEntry,
  writePeopleFiles,
  writePublicationsBibSource,
  writePublicationsFeaturedSource,
  writeSiteConfigFile,
} from "@/lib/admin-content";
import { parseBibTeX } from "@/lib/bibtex";
import { locales, type Locale } from "@/lib/i18n";

type AdminSection = "auth" | "site" | "home" | "pi" | "members" | "alumni" | "updates" | "gallery" | "publications";

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function getBoolean(formData: FormData, key: string) {
  const value = formData.get(key);
  return value === "on" || value === "true";
}

function getLocaleValue(formData: FormData, locale: Locale, key: string) {
  return getString(formData, `${key}${locale === "ko" ? "Ko" : "En"}`);
}

function adminUrl(locale: Locale, section: AdminSection, status: string) {
  return `/${locale}/admin?status=${encodeURIComponent(status)}#${section}`;
}

function redirectToAdmin(locale: Locale, section: AdminSection, status: string): never {
  redirect(adminUrl(locale, section, status));
}

async function requireAdmin(locale: Locale, section: AdminSection) {
  if (!isAdminPasswordConfigured()) {
    redirectToAdmin(locale, "auth", "password-not-configured");
  }

  if (!(await isAdminAuthenticated())) {
    redirectToAdmin(locale, section, "auth-required");
  }
}

function parseLocale(formData: FormData): Locale {
  const locale = getString(formData, "locale");
  return locale === "en" ? "en" : "ko";
}

function parseCommaSeparatedList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

async function getUploadedText(file: File | null) {
  if (!file || file.size === 0) {
    return null;
  }

  return new TextDecoder("utf-8").decode(await file.arrayBuffer());
}

function revalidateSite() {
  for (const locale of locales) {
    revalidatePath(`/${locale}`, "layout");
    revalidatePath(`/${locale}/admin`);
  }

  revalidatePath("/sitemap.xml");
}

export async function loginAdminAction(formData: FormData) {
  const locale = parseLocale(formData);

  if (!isAdminPasswordConfigured()) {
    redirectToAdmin(locale, "auth", "password-not-configured");
  }

  if (!matchesAdminPassword(getString(formData, "password"))) {
    redirectToAdmin(locale, "auth", "login-failed");
  }

  await createAdminSession();
  redirectToAdmin(locale, "auth", "login-success");
}

export async function logoutAdminAction(formData: FormData) {
  const locale = parseLocale(formData);
  await clearAdminSession();
  redirectToAdmin(locale, "auth", "logout-success");
}

export async function saveSiteSettingsAction(formData: FormData) {
  const locale = parseLocale(formData);
  await requireAdmin(locale, "site");

  const current = await readSiteConfigFile();
  const nextValue = siteConfigSchema.parse({
    lab: {
      shortName: getString(formData, "shortName") || current.lab.shortName,
      name: {
        ko: getString(formData, "labNameKo"),
        en: getString(formData, "labNameEn"),
      },
      tagline: {
        ko: getString(formData, "taglineKo"),
        en: getString(formData, "taglineEn"),
      },
      affiliation: {
        ko: getString(formData, "affiliationKo"),
        en: getString(formData, "affiliationEn"),
      },
      pi: {
        ko: getString(formData, "piNameKo"),
        en: getString(formData, "piNameEn"),
      },
      siteUrl: getString(formData, "siteUrl"),
      contact: {
        email: getString(formData, "contactEmail"),
        phone: getString(formData, "contactPhone"),
        fax: getString(formData, "contactFax"),
        address: {
          ko: getString(formData, "addressKo"),
          en: getString(formData, "addressEn"),
        },
        building: {
          ko: getString(formData, "buildingKo"),
          en: getString(formData, "buildingEn"),
        },
        mapUrl: getString(formData, "mapUrl"),
      },
      links: {
        googleScholar: getString(formData, "googleScholar"),
        orcid: getString(formData, "orcid"),
        institutional: getString(formData, "institutional"),
        github: getString(formData, "github"),
        youtube: getString(formData, "youtube"),
      },
    },
  });

  await writeSiteConfigFile(nextValue);
  revalidateSite();
  redirectToAdmin(locale, "site", "site-saved");
}

export async function saveHomeCopyAction(formData: FormData) {
  const locale = parseLocale(formData);
  await requireAdmin(locale, "home");

  const current = await readHomeContentFile();
  const nextValue = homeContentSchema.parse({
    hero: {
      ko: {
        eyebrow: getString(formData, "heroEyebrowKo"),
        mission: getString(formData, "heroMissionKo"),
        supportingText: getString(formData, "heroSupportingTextKo"),
      },
      en: {
        eyebrow: getString(formData, "heroEyebrowEn"),
        mission: getString(formData, "heroMissionEn"),
        supportingText: getString(formData, "heroSupportingTextEn"),
      },
    },
    home: {
      ko: {
        researchHighlightsTitle: getString(formData, "researchHighlightsTitleKo"),
        featuredWorkTitle: getString(formData, "featuredWorkTitleKo"),
        updatesTitle: getString(formData, "updatesTitleKo"),
        galleryTitle: getString(formData, "galleryTitleKo"),
        featuredNote: getString(formData, "featuredNoteKo"),
      },
      en: {
        researchHighlightsTitle: getString(formData, "researchHighlightsTitleEn"),
        featuredWorkTitle: getString(formData, "featuredWorkTitleEn"),
        updatesTitle: getString(formData, "updatesTitleEn"),
        galleryTitle: getString(formData, "galleryTitleEn"),
        featuredNote: getString(formData, "featuredNoteEn"),
      },
    },
  });

  await writeHomeContentFile({
    ...current,
    ...nextValue,
  });

  revalidateSite();
  redirectToAdmin(locale, "home", "home-saved");
}

export async function savePiAction(formData: FormData) {
  const locale = parseLocale(formData);
  await requireAdmin(locale, "pi");

  const peopleFiles = await readPeopleFiles();
  const existingPortrait = peopleFiles.ko.pi.portrait || peopleFiles.en.pi.portrait || "/placeholders/portrait-placeholder.svg";
  const uploadedPortrait = await saveUploadedFile(formData.get("portraitUpload") as File | null, "pi", "principal-investigator");
  const portrait = uploadedPortrait ?? toAssetPath(getString(formData, "portrait"), existingPortrait);
  const cvUrl = getString(formData, "cvUrl");
  const links = {
    googleScholar: getString(formData, "googleScholar"),
    orcid: getString(formData, "orcid"),
    institutional: getString(formData, "institutional"),
  };

  peopleFiles.ko.pi = {
    name: getString(formData, "nameKo"),
    title: getString(formData, "titleKo"),
    summary: getString(formData, "summaryKo"),
    philosophy: getString(formData, "philosophyKo"),
    portrait,
    cvUrl,
    links,
  };

  peopleFiles.en.pi = {
    name: getString(formData, "nameEn"),
    title: getString(formData, "titleEn"),
    summary: getString(formData, "summaryEn"),
    philosophy: getString(formData, "philosophyEn"),
    portrait,
    cvUrl,
    links,
  };

  await writePeopleFiles(peopleFiles);
  revalidateSite();
  redirectToAdmin(locale, "pi", "pi-saved");
}

export async function saveMemberAction(formData: FormData) {
  const locale = parseLocale(formData);
  await requireAdmin(locale, "members");

  const originalId = sanitizeSlug(getString(formData, "originalId"));
  const nextId = sanitizeSlug(getString(formData, "id"));

  if (!nextId) {
    redirectToAdmin(locale, "members", "member-id-required");
  }

  const peopleFiles = await readPeopleFiles();
  const duplicateExists =
    nextId !== originalId &&
    orderedMemberIds(peopleFiles).some((memberId) => memberId === nextId);

  if (duplicateExists) {
    redirectToAdmin(locale, "members", "member-id-duplicate");
  }

  const existingMember =
    peopleFiles.ko.members.find((member) => member.id === originalId) ??
    peopleFiles.en.members.find((member) => member.id === originalId);
  const existingPhoto = existingMember?.photo ?? "/placeholders/member-placeholder.svg";
  const uploadedPhoto = await saveUploadedFile(formData.get("photoUpload") as File | null, "members", nextId);
  const photo = uploadedPhoto ?? toAssetPath(getString(formData, "photo"), existingPhoto);
  const email = getString(formData, "email");
  const links = parseMultilineList(getString(formData, "links"));
  const placeholder = getBoolean(formData, "placeholder");

  const koMember = {
    id: nextId,
    name: getString(formData, "nameKo"),
    role: getString(formData, "roleKo"),
    interests: getString(formData, "interestsKo"),
    photo,
    email,
    links,
    placeholder,
  };

  const enMember = {
    id: nextId,
    name: getString(formData, "nameEn"),
    role: getString(formData, "roleEn"),
    interests: getString(formData, "interestsEn"),
    photo,
    email,
    links,
    placeholder,
  };

  for (const activeLocale of locales) {
    const items = peopleFiles[activeLocale].members;
    const matchIndex = items.findIndex((member) => member.id === originalId || member.id === nextId);
    const nextMember = activeLocale === "ko" ? koMember : enMember;

    if (matchIndex >= 0) {
      items[matchIndex] = nextMember;
    } else {
      items.push(nextMember);
    }
  }

  await writePeopleFiles(peopleFiles);
  revalidateSite();
  redirectToAdmin(locale, "members", originalId ? "member-saved" : "member-added");
}

export async function deleteMemberAction(formData: FormData) {
  const locale = parseLocale(formData);
  await requireAdmin(locale, "members");

  const memberId = sanitizeSlug(getString(formData, "id") || getString(formData, "originalId"));
  if (!memberId) {
    redirectToAdmin(locale, "members", "member-id-required");
  }

  const peopleFiles = await readPeopleFiles();
  for (const activeLocale of locales) {
    peopleFiles[activeLocale].members = peopleFiles[activeLocale].members.filter((member) => member.id !== memberId);
  }

  await writePeopleFiles(peopleFiles);
  revalidateSite();
  redirectToAdmin(locale, "members", "member-deleted");
}

export async function graduateMemberAction(formData: FormData) {
  const locale = parseLocale(formData);
  await requireAdmin(locale, "members");

  const memberId = sanitizeSlug(getString(formData, "id") || getString(formData, "originalId"));
  const groupId = getString(formData, "alumniGroupId");
  const year = getString(formData, "alumniYear") || "[TODO: add graduation year]";

  if (!memberId) {
    redirectToAdmin(locale, "members", "member-id-required");
  }

  const [peopleFiles, alumniFiles] = await Promise.all([readPeopleFiles(), readAlumniFiles()]);

  const koMember = peopleFiles.ko.members.find((member) => member.id === memberId);
  const enMember = peopleFiles.en.members.find((member) => member.id === memberId);
  if (!koMember && !enMember) {
    redirectToAdmin(locale, "members", "member-not-found");
  }

  for (const activeLocale of locales) {
    const targetGroup = alumniFiles[activeLocale].groups.find((group) => group.id === groupId);
    if (!targetGroup) {
      redirectToAdmin(locale, "members", "alumni-group-required");
    }

    const member = activeLocale === "ko" ? (koMember ?? enMember) : (enMember ?? koMember);
    targetGroup.items.unshift({
      name: member?.name ?? "",
      outcome: targetGroup.label,
      year,
      placeholder: false,
    });

    peopleFiles[activeLocale].members = peopleFiles[activeLocale].members.filter((item) => item.id !== memberId);
  }

  await Promise.all([writePeopleFiles(peopleFiles), writeAlumniFiles(alumniFiles)]);
  revalidateSite();
  redirectToAdmin(locale, "members", "member-graduated");
}

export async function saveAlumniAction(formData: FormData) {
  const locale = parseLocale(formData);
  await requireAdmin(locale, "alumni");

  const groupId = getString(formData, "groupId");
  const rawIndex = getString(formData, "itemIndex");
  const itemIndex = rawIndex ? Number.parseInt(rawIndex, 10) : null;
  const year = getString(formData, "year");
  const placeholder = getBoolean(formData, "placeholder");
  const alumniFiles = await readAlumniFiles();

  for (const activeLocale of locales) {
    const targetGroup = alumniFiles[activeLocale].groups.find((group) => group.id === groupId);
    if (!targetGroup) {
      redirectToAdmin(locale, "alumni", "alumni-group-required");
    }

    const nextItem = {
      name: getLocaleValue(formData, activeLocale, "name"),
      outcome: getLocaleValue(formData, activeLocale, "outcome"),
      year,
      placeholder,
    };

    if (itemIndex === null || Number.isNaN(itemIndex) || itemIndex < 0 || itemIndex >= targetGroup.items.length) {
      targetGroup.items.push(nextItem);
    } else {
      targetGroup.items[itemIndex] = nextItem;
    }
  }

  await writeAlumniFiles(alumniFiles);
  revalidateSite();
  redirectToAdmin(locale, "alumni", itemIndex === null ? "alumni-added" : "alumni-saved");
}

export async function deleteAlumniAction(formData: FormData) {
  const locale = parseLocale(formData);
  await requireAdmin(locale, "alumni");

  const groupId = getString(formData, "groupId");
  const itemIndex = Number.parseInt(getString(formData, "itemIndex"), 10);
  const alumniFiles = await readAlumniFiles();

  for (const activeLocale of locales) {
    const targetGroup = alumniFiles[activeLocale].groups.find((group) => group.id === groupId);
    if (!targetGroup) {
      redirectToAdmin(locale, "alumni", "alumni-group-required");
    }

    targetGroup.items = targetGroup.items.filter((_, index) => index !== itemIndex);
  }

  await writeAlumniFiles(alumniFiles);
  revalidateSite();
  redirectToAdmin(locale, "alumni", "alumni-deleted");
}

export async function saveNewsAction(formData: FormData) {
  const locale = parseLocale(formData);
  await requireAdmin(locale, "updates");

  const originalSlug = sanitizeSlug(getString(formData, "originalSlug"));
  const slug = sanitizeSlug(getString(formData, "slug"));
  if (!slug) {
    redirectToAdmin(locale, "updates", "news-slug-required");
  }

  const existingEntries = await readNewsEntries();
  const duplicateExists = existingEntries.some((entry) => entry.slug === slug && entry.slug !== originalSlug);
  if (duplicateExists) {
    redirectToAdmin(locale, "updates", "news-slug-duplicate");
  }

  const category = newsFrontmatterSchema.shape.category.parse(getString(formData, "category"));
  const date = getString(formData, "date");

  await writeNewsEntry(
    {
      slug,
      title: {
        ko: getString(formData, "titleKo"),
        en: getString(formData, "titleEn"),
      },
      summary: {
        ko: getString(formData, "summaryKo"),
        en: getString(formData, "summaryEn"),
      },
      body: {
        ko: getString(formData, "bodyKo"),
        en: getString(formData, "bodyEn"),
      },
      date,
      category,
      pinned: getBoolean(formData, "pinned"),
      placeholder: getBoolean(formData, "placeholder"),
    },
    originalSlug || undefined,
  );

  revalidateSite();
  redirectToAdmin(locale, "updates", originalSlug ? "news-saved" : "news-added");
}

export async function deleteNewsAction(formData: FormData) {
  const locale = parseLocale(formData);
  await requireAdmin(locale, "updates");

  const slug = sanitizeSlug(getString(formData, "slug") || getString(formData, "originalSlug"));
  if (!slug) {
    redirectToAdmin(locale, "updates", "news-slug-required");
  }

  await deleteNewsEntry(slug);
  revalidateSite();
  redirectToAdmin(locale, "updates", "news-deleted");
}

export async function saveGalleryItemAction(formData: FormData) {
  const locale = parseLocale(formData);
  await requireAdmin(locale, "gallery");

  const originalSlug = sanitizeSlug(getString(formData, "originalSlug"));
  const slug = sanitizeSlug(getString(formData, "slug"));
  if (!slug) {
    redirectToAdmin(locale, "gallery", "gallery-slug-required");
  }

  const galleryItems = await readGalleryFile();
  const originalIndex = galleryItems.findIndex((item) => item.slug === originalSlug);
  const duplicateIndex = galleryItems.findIndex((item) => item.slug === slug);

  if (duplicateIndex >= 0 && originalSlug !== slug) {
    redirectToAdmin(locale, "gallery", "gallery-slug-duplicate");
  }

  const existingItem = galleryItems[originalIndex] ?? galleryItems.find((item) => item.slug === slug);
  const uploadedImage = await saveUploadedFile(formData.get("imageUpload") as File | null, "gallery", slug);
  const image = uploadedImage ?? toAssetPath(getString(formData, "image"), existingItem?.image ?? "/placeholders/gallery-bench.svg");

  const nextItem = {
    slug,
    image,
    title: {
      ko: getString(formData, "titleKo"),
      en: getString(formData, "titleEn"),
    },
    caption: {
      ko: getString(formData, "captionKo"),
      en: getString(formData, "captionEn"),
    },
    alt: {
      ko: getString(formData, "altKo"),
      en: getString(formData, "altEn"),
    },
    event: {
      ko: getString(formData, "eventKo"),
      en: getString(formData, "eventEn"),
    },
    dateLabel: {
      ko: getString(formData, "dateLabelKo"),
      en: getString(formData, "dateLabelEn"),
    },
  } satisfies GalleryItem;

  let nextItems = galleryItems.filter((item) => item.slug !== originalSlug && item.slug !== slug);
  if (originalIndex >= 0) {
    nextItems.splice(Math.min(originalIndex, nextItems.length), 0, nextItem);
  } else {
    nextItems = [nextItem, ...nextItems];
  }

  await writeGalleryFile(nextItems);
  revalidateSite();
  redirectToAdmin(locale, "gallery", originalSlug ? "gallery-saved" : "gallery-added");
}

export async function savePublicationsAction(formData: FormData) {
  const locale = parseLocale(formData);
  await requireAdmin(locale, "publications");

  const uploadedBibtexSource = await getUploadedText(formData.get("bibtexUpload") as File | null);

  const bibtexSource = (uploadedBibtexSource ?? getString(formData, "bibtexSource")).trim();
  const entries = parseBibTeX(bibtexSource);
  const featuredKeys: string[] = [];
  const overrides: Record<string, { topics: string[]; figure?: string }> = {};

  for (const entry of entries) {
    const featured = getBoolean(formData, `featured-${entry.key}`);
    const topics = parseCommaSeparatedList(getString(formData, `topics-${entry.key}`));
    const figure = getString(formData, `figure-${entry.key}`);

    if (featured) {
      featuredKeys.push(entry.key);
    }

    if (topics.length > 0 || figure) {
      overrides[entry.key] = figure ? { topics, figure } : { topics };
    }
  }

  const featuredSource = JSON.stringify(
    {
      featuredKeys,
      overrides,
    },
    null,
    2,
  );

  try {
    const { metadata } = inspectPublicationSources(bibtexSource, featuredSource);
    await Promise.all([writePublicationsBibSource(bibtexSource), writePublicationsFeaturedSource(metadata)]);
  } catch (error) {
    if (error instanceof AdminPublicationValidationError) {
      const statusByCode = {
        empty: "publications-empty",
        "duplicate-key": "publications-duplicate-key",
        "featured-json-invalid": "publications-featured-invalid",
        "metadata-key-missing": "publications-metadata-key-missing",
      } as const;

      redirectToAdmin(locale, "publications", statusByCode[error.code]);
    }

    redirectToAdmin(locale, "publications", "publications-invalid");
  }

  revalidateSite();
  redirectToAdmin(locale, "publications", "publications-saved");
}

export async function deleteGalleryItemAction(formData: FormData) {
  const locale = parseLocale(formData);
  await requireAdmin(locale, "gallery");

  const slug = sanitizeSlug(getString(formData, "slug") || getString(formData, "originalSlug"));
  if (!slug) {
    redirectToAdmin(locale, "gallery", "gallery-slug-required");
  }

  const galleryItems = await readGalleryFile();
  await writeGalleryFile(galleryItems.filter((item) => item.slug !== slug));
  revalidateSite();
  redirectToAdmin(locale, "gallery", "gallery-deleted");
}

function orderedMemberIds(peopleFiles: Awaited<ReturnType<typeof readPeopleFiles>>) {
  return [
    ...peopleFiles.ko.members.map((member) => member.id),
    ...peopleFiles.en.members.map((member) => member.id),
  ];
}
