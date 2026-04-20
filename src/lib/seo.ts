import type { Metadata } from "next";

import { getSiteConfig } from "@/content/loaders";
import type { PublicationEntry } from "@/lib/bibtex";
import type { Locale } from "@/lib/i18n";

export type BreadcrumbItem = {
  name: string;
  href: string;
};

function withLocalePath(locale: Locale, path = "") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${normalized === "/" ? "" : normalized}`;
}

async function getMetadataBase() {
  const config = await getSiteConfig();
  return new URL(config.lab.siteUrl);
}

export async function buildPageMetadata({
  locale,
  path = "",
  title,
  description,
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
}): Promise<Metadata> {
  const [config, metadataBase] = await Promise.all([getSiteConfig(), getMetadataBase()]);
  const localizedPath = withLocalePath(locale, path);

  return {
    metadataBase,
    title,
    description,
    alternates: {
      canonical: localizedPath,
      languages: {
        en: withLocalePath("en", path),
        ko: withLocalePath("ko", path),
      },
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: localizedPath,
      siteName: config.lab.name[locale],
      locale: locale === "ko" ? "ko_KR" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export async function createOrganizationJsonLd(locale: Locale) {
  const config = await getSiteConfig();
  const baseUrl = config.lab.siteUrl;

  return {
    "@context": "https://schema.org",
    "@type": "ResearchOrganization",
    name: config.lab.name[locale],
    alternateName: locale === "ko" ? config.lab.name.en : config.lab.name.ko,
    url: `${baseUrl}/${locale}`,
    description: config.lab.tagline[locale],
    parentOrganization: {
      "@type": "Organization",
      name: config.lab.affiliation[locale],
    },
  };
}

export async function createPersonJsonLd(locale: Locale) {
  const config = await getSiteConfig();
  const baseUrl = config.lab.siteUrl;

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: config.lab.pi[locale],
    jobTitle: "Principal Investigator",
    worksFor: {
      "@type": "ResearchOrganization",
      name: config.lab.name[locale],
      url: `${baseUrl}/${locale}`,
    },
  };
}

export async function createBreadcrumbJsonLd(locale: Locale, items: BreadcrumbItem[]) {
  const config = await getSiteConfig();
  const baseUrl = config.lab.siteUrl.replace(/\/$/, "");

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${withLocalePath(locale, item.href)}`,
    })),
  };
}

export async function createScholarlyArticleJsonLd(entry: PublicationEntry) {
  if (!entry.title || !entry.authors.length || !entry.year || entry.placeholder) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: entry.title,
    author: entry.authors.map((author) => ({
      "@type": "Person",
      name: author,
    })),
    datePublished: `${entry.year}-01-01`,
    isPartOf: entry.journal
      ? {
          "@type": "Periodical",
          name: entry.journal,
        }
      : undefined,
    identifier: entry.doi ? `https://doi.org/${entry.doi}` : undefined,
  };
}

