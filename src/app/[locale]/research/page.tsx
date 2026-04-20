import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { ResearchMotif } from "@/components/research-motif";
import { SectionHeading } from "@/components/section-heading";
import { getResearchOverview, getResearchTopics } from "@/content/loaders";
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

  const overview = await getResearchOverview(locale);

  return buildPageMetadata({
    locale,
    path: "/research",
    title: "Research",
    description: overview.data.summary,
  });
}

export default async function ResearchPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const [overview, topics] = await Promise.all([getResearchOverview(locale), getResearchTopics(locale)]);
  const t = getDictionary(locale);
  const breadcrumbJsonLd = await createBreadcrumbJsonLd(locale, [
    { name: t.common.breadcrumbHome, href: "/" },
    { name: t.nav.research, href: "/research" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageHero
        aside={<ResearchMotif caption={overview.data.figureCaption} compact title={t.common.figurePlaceholder} />}
        breadcrumbs={[
          { href: `/${locale}`, label: t.common.breadcrumbHome },
          { label: t.nav.research },
        ]}
        description={overview.data.summary}
        fallbackMessage={t.common.fallbackNotice}
        locale={locale}
        resolvedLocale={overview.resolvedLocale}
        title={overview.data.title}
      />

      <section className="site-container py-8 md:py-10">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.08fr)_340px]">
          <div className="surface-card-soft rounded-[2rem] p-6">
            <SectionHeading
              className="max-w-none"
              description={overview.data.whyItMatters}
              eyebrow={t.common.overview}
              title={overview.data.vision}
            />
            <div className="prose mt-6">{overview.content}</div>
          </div>

          <div className="space-y-4">
            <div className="surface-card-soft rounded-[1.8rem] p-5">
              <h2 className="card-title">{locale === "ko" ? "Systems / Organisms" : "Systems / Organisms"}</h2>
              <ul className="body-copy-sm mt-3 space-y-2.5 text-[color:var(--color-body)]">
                {overview.data.systems.map((item) => (
                  <li key={item} className="border-b border-[color:var(--color-border)] pb-2.5 last:border-none last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="surface-card-soft rounded-[1.8rem] p-5">
              <h2 className="card-title">{t.common.methods}</h2>
              <ul className="body-copy-sm mt-3 space-y-2.5 text-[color:var(--color-body)]">
                {overview.data.approaches.map((item) => (
                  <li key={item} className="border-b border-[color:var(--color-border)] pb-2.5 last:border-none last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <SectionHeading
            className="max-w-none"
            description={
              locale === "ko"
                ? "각 주제 페이지에서 개요, 생물학적 의의, 핵심 질문, 방법, 관련 논문을 확인할 수 있습니다."
                : "Each topic page combines overview, significance, key questions, approaches, and related publications."
            }
            eyebrow={t.common.researchThemes}
            title={locale === "ko" ? "연구 주제" : "Research Topics"}
          />

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {topics.data.map((topic) => (
              <Link
                key={topic.slug}
                className="surface-card group flex h-full flex-col rounded-[1.6rem] p-5 transition duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
                href={`/${locale}/research/${topic.slug}`}
              >
                <p className="eyebrow">{t.common.researchThemes}</p>
                <h2 className="card-title mt-3">{topic.title}</h2>
                <p className="body-copy-sm mt-3 text-[color:var(--color-body)]">{topic.summary}</p>
                <p className="mt-auto pt-4 text-[0.84rem] font-semibold text-[var(--color-crimson)]">{t.cta.readMore}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
