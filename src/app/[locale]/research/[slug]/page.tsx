import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { ResearchMotif } from "@/components/research-motif";
import { getPublicationsByTopic, getResearchSlugs, getResearchTopic, toPublicationCitation } from "@/content/loaders";
import { getDictionary } from "@/lib/dictionary";
import { isLocale } from "@/lib/i18n";
import { buildPageMetadata, createBreadcrumbJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  const slugs = await getResearchSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const topic = await getResearchTopic(locale, slug);
  if (!topic) {
    return {};
  }

  return buildPageMetadata({
    locale,
    path: `/research/${slug}`,
    title: topic.data.title,
    description: topic.data.summary,
  });
}

export default async function ResearchTopicPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const topic = await getResearchTopic(locale, slug);
  if (!topic) {
    notFound();
  }

  const relatedPublications = await Promise.all(topic.data.relatedPublicationTags.map((tag) => getPublicationsByTopic(tag)));
  const publications = Array.from(new Map(relatedPublications.flat().map((item) => [item.key, item])).values());
  const t = getDictionary(locale);
  const breadcrumbJsonLd = await createBreadcrumbJsonLd(locale, [
    { name: t.common.breadcrumbHome, href: "/" },
    { name: t.nav.research, href: "/research" },
    { name: topic.data.title, href: `/research/${slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageHero
        aside={<ResearchMotif caption={topic.data.figureCaption} compact title={t.common.figurePlaceholder} />}
        breadcrumbs={[
          { href: `/${locale}`, label: t.common.breadcrumbHome },
          { href: `/${locale}/research`, label: t.nav.research },
          { label: topic.data.title },
        ]}
        description={topic.data.summary}
        fallbackMessage={t.common.fallbackNotice}
        locale={locale}
        resolvedLocale={topic.resolvedLocale}
        title={topic.data.title}
      />

      <section className="section-space">
        <div className="site-container grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
          <div>
            <div className="prose">{topic.content}</div>
          </div>

          <div className="space-y-6">
            <article className="surface-card-soft rounded-[2rem] p-6">
              <h2 className="card-title">{t.common.significance}</h2>
              <p className="body-copy mt-4 text-[color:var(--color-body)]">{topic.data.biologicalSignificance}</p>
            </article>

            <article className="surface-card-soft rounded-[2rem] p-6">
              <h2 className="card-title">{t.common.keyQuestions}</h2>
              <ul className="body-copy mt-4 space-y-3 text-[color:var(--color-body)]">
                {topic.data.keyQuestions.map((item) => (
                  <li key={item} className="border-b border-[color:var(--color-border)] pb-3 last:border-none last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="surface-card-soft rounded-[2rem] p-6">
              <h2 className="card-title">{t.common.methods}</h2>
              <ul className="body-copy mt-4 space-y-3 text-[color:var(--color-body)]">
                {topic.data.methods.map((item) => (
                  <li key={item} className="border-b border-[color:var(--color-border)] pb-3 last:border-none last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="border-t border-[color:var(--color-border)] bg-[rgba(255,255,255,0.76)] py-16">
        <div className="site-container">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{t.common.relatedPublications}</p>
              <h2 className="subsection-title mt-4">{t.common.relatedPublications}</h2>
            </div>
            <Link className="button-secondary focus-ring" href={`/${locale}/publications`}>
              {t.cta.viewPublications}
            </Link>
          </div>

          <div className="mt-8 grid gap-5">
            {publications.length ? (
              publications.map((item) => (
                <article key={item.key} className="surface-card rounded-[2rem] p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.placeholder ? <span className="badge">{t.common.placeholder}</span> : null}
                    {item.topics.map((topicTag) => (
                      <span
                        key={topicTag}
                        className="inline-flex rounded-full border border-[color:var(--color-border)] px-3 py-1 text-xs font-medium uppercase tracking-[0.08em] text-[color:var(--color-muted-ink)]"
                      >
                        {topicTag}
                      </span>
                    ))}
                  </div>
                  <h3 className="card-title mt-4">{item.title}</h3>
                  <p className="body-copy mt-3 text-[color:var(--color-body)]">{toPublicationCitation(item)}</p>
                </article>
              ))
            ) : (
              <article className="surface-card body-copy rounded-[2rem] p-6 text-[color:var(--color-body)]">
                {locale === "ko"
                  ? "관련 논문은 BibTeX 메타데이터의 토픽 태그를 추가하면 자동으로 연결됩니다."
                  : "Related publications will appear automatically when matching topic tags are added in the BibTeX metadata overrides."}
              </article>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
