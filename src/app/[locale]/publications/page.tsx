import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { PublicationsExplorer } from "@/components/publications-explorer";
import { getPublications, toPublicationCitation } from "@/content/loaders";
import { getDictionary } from "@/lib/dictionary";
import { isLocale } from "@/lib/i18n";
import { buildPageMetadata, createBreadcrumbJsonLd } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  return buildPageMetadata({
    locale,
    path: "/publications",
    title: "Publications",
    description:
      locale === "ko"
        ? "BibTeX 기반으로 관리되는 논문 목록과 선정 논문, 검색, 연도 및 주제 필터를 제공합니다."
        : "BibTeX-driven publications with featured work, archive browsing, topic filters, and citation copy tools.",
  });
}

export default async function PublicationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const publications = await getPublications();
  const t = getDictionary(locale);
  const breadcrumbJsonLd = await createBreadcrumbJsonLd(locale, [
    { name: t.common.breadcrumbHome, href: "/" },
    { name: t.nav.publications, href: "/publications" },
  ]);

  const citationByKey = Object.fromEntries(publications.map((entry) => [entry.key, toPublicationCitation(entry)]));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageHero
        aside={
          <div className="surface-card-soft rounded-[2rem] p-6">
            <p className="eyebrow">BibTeX</p>
            <h2 className="subsection-title mt-4">
              {locale === "ko" ? "출판물은 파일 기반으로 관리됩니다" : "Publications are managed from files"}
            </h2>
            <ul className="body-copy mt-4 space-y-3 text-[color:var(--color-body)]">
              <li>{locale === "ko" ? "소스: content/publications/publications.bib" : "Source: content/publications/publications.bib"}</li>
              <li>{locale === "ko" ? "선정 논문: featured.json" : "Featured works: featured.json"}</li>
              <li>{locale === "ko" ? "UI 컴포넌트 수정 없이 교체 가능" : "Replaceable without touching UI components"}</li>
            </ul>
          </div>
        }
        breadcrumbs={[
          { href: `/${locale}`, label: t.common.breadcrumbHome },
          { label: t.nav.publications },
        ]}
        description={
          locale === "ko"
            ? "논문 목록은 BibTeX를 소스로 사용하며, 선택 논문 표시와 주제 태그, 연도별 정렬, 키워드 검색을 지원합니다."
            : "The publication archive is generated from BibTeX and supports featured work, topic tags, year grouping, and keyword search."
        }
        fallbackMessage={t.common.fallbackNotice}
        locale={locale}
        resolvedLocale={locale}
        title={t.nav.publications}
      />

      <section className="site-container section-space">
        <PublicationsExplorer
          citationByKey={citationByKey}
          entries={publications}
          labels={{
            search: t.common.search,
            filterByYear: t.common.filterByYear,
            filterByTopic: t.common.filterByTopic,
            allYears: t.common.allYears,
            allTopics: t.common.allTopics,
            archive: t.common.archive,
            featuredPublications: t.common.featuredPublications,
            noResults: t.common.noResults,
            copyBibtex: t.common.copyBibtex,
            copyCitation: t.common.copyCitation,
            copied: t.common.copied,
            doi: t.common.doi,
            pubmed: t.common.pubmed,
            journal: t.common.journal,
            placeholder: t.common.placeholder,
          }}
        />
      </section>
    </>
  );
}
