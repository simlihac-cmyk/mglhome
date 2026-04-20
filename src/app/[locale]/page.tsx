import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { ResearchMotif } from "@/components/research-motif";
import { SectionHeading } from "@/components/section-heading";
import {
  getFeaturedPublications,
  getGalleryItems,
  getHomeContent,
  getHomeStats,
  getNews,
  getResearchTopics,
  getSiteConfig,
  toPublicationCitation,
} from "@/content/loaders";
import { getDictionary } from "@/lib/dictionary";
import { isLocale } from "@/lib/i18n";
import { buildPageMetadata, createScholarlyArticleJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const homeContent = await getHomeContent();

  return buildPageMetadata({
    locale,
    title: "Home",
    description: homeContent.hero[locale].mission,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const [siteConfig, homeContent, researchTopics, featuredPublications, news, galleryItems, stats] = await Promise.all([
    getSiteConfig(),
    getHomeContent(),
    getResearchTopics(locale),
    getFeaturedPublications(),
    getNews(locale),
    getGalleryItems(),
    getHomeStats(),
  ]);

  const t = getDictionary(locale);
  const featured = featuredPublications[0] ?? null;
  const latestUpdates = news.data.slice(0, 3);
  const galleryPreview = galleryItems[0] ?? null;
  const articleJsonLd = featured ? await createScholarlyArticleJsonLd(featured) : null;

  return (
    <>
      {articleJsonLd ? <JsonLd data={articleJsonLd} /> : null}

      <section className="relative overflow-hidden border-b border-[color:var(--color-border)]">
        <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top_left,rgba(164,16,52,0.08),transparent_34%)]" />
        <div className="site-container relative z-10 py-10 md:py-12">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_320px] lg:items-start">
            <div>
              <span className="eyebrow">{homeContent.hero[locale].eyebrow}</span>
              <h1 className="hero-display mt-4 max-w-3xl">{siteConfig.lab.tagline[locale]}</h1>
              <p className="body-copy mt-4 max-w-3xl text-[color:var(--color-body)]">{homeContent.hero[locale].mission}</p>
              <p className="body-copy-sm mt-3 max-w-2xl text-[color:var(--color-muted-ink)]">
                {homeContent.hero[locale].supportingText}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link className="button-primary focus-ring" href={`/${locale}/research`}>
                  {t.cta.exploreResearch}
                </Link>
                <Link className="button-secondary focus-ring" href={`/${locale}/publications`}>
                  {t.cta.viewPublications}
                </Link>
                <Link className="button-secondary focus-ring" href={`/${locale}/resources`}>
                  {t.cta.viewUpdates}
                </Link>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.key} className="rounded-[1.35rem] border border-[color:var(--color-border)] bg-white/82 px-4 py-4">
                    <p className="stat-value font-serif text-[var(--color-ink)]">{stat.value}</p>
                    <p className="mt-1.5 text-[0.7rem] uppercase tracking-[0.1em] text-[color:var(--color-muted-ink)]">
                      {t.common[stat.kind]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <ResearchMotif
              caption={homeContent.home[locale].featuredNote}
              title="RNA, Pathogenesis, and Compact Genetic Circuits"
            />
          </div>
        </div>
      </section>

      <section className="site-container py-8 md:py-10">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.16fr)_380px]">
          <div className="surface-card-soft rounded-[2rem] p-6">
            <SectionHeading
              className="max-w-none"
              description={
                locale === "ko"
                  ? "핵심 연구 주제를 한 화면에서 빠르게 훑고 각 연구 페이지로 바로 이동할 수 있도록 정리했습니다."
                  : "A compact overview of the lab's three core directions with direct links into each topic page."
              }
              eyebrow={homeContent.home[locale].researchHighlightsTitle}
              title={locale === "ko" ? "핵심 연구 주제" : "Core Research Themes"}
            />

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {researchTopics.data.map((topic) => (
                <Link
                  key={topic.slug}
                  className="surface-card group flex h-full flex-col rounded-[1.6rem] p-5 transition duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
                  href={`/${locale}/research/${topic.slug}`}
                >
                  <p className="eyebrow">{topic.title}</p>
                  <h2 className="card-title mt-3">{topic.title}</h2>
                  <p className="body-copy-sm mt-3 text-[color:var(--color-body)]">{topic.summary}</p>
                  <p className="mt-auto pt-4 text-[0.84rem] font-semibold text-[var(--color-crimson)]">{t.cta.readMore}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="surface-card-soft rounded-[2rem] p-6">
            {featured ? (
              <div>
                <p className="eyebrow">{homeContent.home[locale].featuredWorkTitle}</p>
                <h2 className="subsection-title mt-3 line-clamp-2">{featured.title}</h2>
                <p className="body-copy-sm mt-3 line-clamp-4 text-[color:var(--color-body)]">{toPublicationCitation(featured)}</p>
                <div className="mt-4">
                  <Link className="button-secondary focus-ring" href={`/${locale}/publications`}>
                    {t.cta.viewPublications}
                  </Link>
                </div>
              </div>
            ) : null}

            <div className="my-5 h-px bg-[color:var(--color-border)]" />

            <div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">{homeContent.home[locale].updatesTitle}</p>
                  <h2 className="subsection-title mt-3">{t.common.latestUpdates}</h2>
                </div>
                <Link className="text-[0.84rem] font-semibold text-[var(--color-crimson)]" href={`/${locale}/resources`}>
                  {t.common.viewAllUpdates}
                </Link>
              </div>

              <div className="mt-4 space-y-3">
                {latestUpdates.map((item) => (
                  <Link
                    key={item.slug}
                    className="block rounded-[1.3rem] border border-[color:var(--color-border)] bg-white/84 px-4 py-3 transition hover:border-[color:var(--color-border-strong)] hover:bg-white"
                    href={`/${locale}/news/${item.slug}`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[0.68rem] font-medium uppercase tracking-[0.1em] text-[var(--color-crimson)]">
                        {t.categories[item.category]}
                      </span>
                      <span className="text-[0.75rem] text-[color:var(--color-muted-ink)]">{formatDate(item.date, locale)}</span>
                    </div>
                    <h3 className="card-title mt-2 line-clamp-2">{item.title}</h3>
                  </Link>
                ))}
              </div>
            </div>

            {galleryPreview ? (
              <>
                <div className="my-5 h-px bg-[color:var(--color-border)]" />

                <div>
                  <p className="eyebrow">{homeContent.home[locale].galleryTitle}</p>
                  <Link className="group mt-3 block overflow-hidden rounded-[1.5rem] border border-[color:var(--color-border)] bg-white" href={`/${locale}/resources/gallery/${galleryPreview.slug}`}>
                    <div className="relative aspect-[16/10] bg-[color:var(--color-surface-soft)]">
                      <Image alt={galleryPreview.alt[locale]} fill className="object-cover transition duration-300 group-hover:scale-[1.02]" src={galleryPreview.image} />
                    </div>
                    <div className="p-4">
                      <h2 className="card-title">{galleryPreview.title[locale]}</h2>
                      <p className="body-copy-sm mt-2 text-[color:var(--color-body)]">{galleryPreview.event[locale]}</p>
                      <p className="mt-3 text-[0.84rem] font-semibold text-[var(--color-crimson)]">{t.common.viewGallery}</p>
                    </div>
                  </Link>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
