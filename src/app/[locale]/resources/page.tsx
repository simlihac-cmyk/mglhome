import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { getGalleryItems, getNews } from "@/content/loaders";
import { getDictionary } from "@/lib/dictionary";
import { isLocale } from "@/lib/i18n";
import { buildPageMetadata, createBreadcrumbJsonLd } from "@/lib/seo";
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

  return buildPageMetadata({
    locale,
    path: "/resources",
    title: locale === "ko" ? "소식" : "Updates",
    description:
      locale === "ko"
        ? "연구실 공지, 논문 소식, 세미나 기록, 연구실 갤러리를 한곳에서 볼 수 있는 공개 아카이브입니다."
        : "A public-facing archive for announcements, paper updates, seminars, lab notes, and selected gallery images.",
  });
}

export default async function ResourcesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const [news, galleryItems] = await Promise.all([getNews(locale), getGalleryItems()]);

  const t = getDictionary(locale);
  const featuredUpdate = news.data[0] ?? null;
  const recentUpdates = news.data.slice(1, 5);
  const archiveUpdates = news.data.slice(5);
  const breadcrumbJsonLd = await createBreadcrumbJsonLd(locale, [
    { name: t.common.breadcrumbHome, href: "/" },
    { name: t.nav.resources, href: "/resources" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageHero
        breadcrumbs={[
          { href: `/${locale}`, label: t.common.breadcrumbHome },
          { label: t.nav.resources },
        ]}
        description={
          locale === "ko"
            ? "연구실의 공지, 논문 소식, 세미나 기록, 연구실 사진을 한 페이지에서 확인할 수 있도록 정리했습니다."
            : "Announcements, paper updates, seminar notes, and selected images are collected here in one clear, public-facing page."
        }
        fallbackMessage={t.common.fallbackNotice}
        locale={locale}
        resolvedLocale={news.resolvedLocale}
        title={t.nav.resources}
      />

      <section className="site-container section-space space-y-12">
        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.06fr)_360px]">
          <div className="surface-card-soft rounded-[2rem] p-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">{t.common.latestUpdates}</p>
                <h2 className="subsection-title mt-3">{locale === "ko" ? "최근 공지와 연구실 기록" : "Recent announcements and lab notes"}</h2>
              </div>
            </div>

            {featuredUpdate ? (
              <Link
                className="surface-card mt-6 block rounded-[1.7rem] p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
                href={`/${locale}/news/${featuredUpdate.slug}`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  {featuredUpdate.pinned ? <span className="badge">{t.common.pinned}</span> : null}
                  {featuredUpdate.placeholder ? <span className="badge">{t.common.placeholder}</span> : null}
                  <span className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-crimson)]">
                    {t.categories[featuredUpdate.category]}
                  </span>
                  <span className="text-xs text-[color:var(--color-muted-ink)]">{formatDate(featuredUpdate.date, locale)}</span>
                </div>
                <h3 className="subsection-title mt-4">{featuredUpdate.title}</h3>
                <p className="body-copy mt-3 max-w-3xl text-[color:var(--color-body)]">{featuredUpdate.summary}</p>
              </Link>
            ) : null}

            {recentUpdates.length > 0 ? (
              <div className="mt-4 grid gap-3">
                {recentUpdates.map((item) => (
                  <Link
                    key={item.slug}
                    className="rounded-[1.3rem] border border-[color:var(--color-border)] bg-white/84 px-4 py-4 transition hover:border-[color:var(--color-border-strong)] hover:bg-white"
                    href={`/${locale}/news/${item.slug}`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      {item.pinned ? <span className="badge">{t.common.pinned}</span> : null}
                      <span className="text-[0.68rem] font-medium uppercase tracking-[0.1em] text-[var(--color-crimson)]">
                        {t.categories[item.category]}
                      </span>
                      <span className="text-[0.75rem] text-[color:var(--color-muted-ink)]">{formatDate(item.date, locale)}</span>
                    </div>
                    <h3 className="card-title mt-2">{item.title}</h3>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <aside className="surface-card-soft rounded-[2rem] p-6">
            <p className="eyebrow">{locale === "ko" ? "페이지 요약" : "Page Summary"}</p>
            <h2 className="subsection-title mt-3">{locale === "ko" ? "한눈에 보는 소식 아카이브" : "A compact public archive"}</h2>
            <p className="body-copy mt-4 text-[color:var(--color-body)]">
              {locale === "ko"
                ? "이 페이지는 모집 안내나 내부 문서 대신, 외부 방문자가 바로 확인할 정보만 남기도록 정리했습니다."
                : "This page is intentionally focused on public-facing updates rather than recruitment copy or internal resource placeholders."}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
              <div className="rounded-[1.4rem] border border-[color:var(--color-border)] bg-white/88 px-4 py-4">
                <p className="stat-value font-serif text-[var(--color-ink)]">{news.data.length}</p>
                <p className="mt-1 text-[0.74rem] uppercase tracking-[0.1em] text-[color:var(--color-muted-ink)]">{t.common.updatesArchive}</p>
              </div>
              <div className="rounded-[1.4rem] border border-[color:var(--color-border)] bg-white/88 px-4 py-4">
                <p className="stat-value font-serif text-[var(--color-ink)]">{galleryItems.length}</p>
                <p className="mt-1 text-[0.74rem] uppercase tracking-[0.1em] text-[color:var(--color-muted-ink)]">{t.common.gallery}</p>
              </div>
            </div>
          </aside>
        </section>

        {archiveUpdates.length > 0 ? (
          <section>
            <p className="eyebrow">{t.common.archive}</p>
            <h2 className="subsection-title mt-3">{locale === "ko" ? "이전 업데이트" : "Earlier updates"}</h2>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {archiveUpdates.map((item) => (
                <Link
                  key={item.slug}
                  className="surface-card rounded-[1.5rem] p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
                  href={`/${locale}/news/${item.slug}`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    {item.pinned ? <span className="badge">{t.common.pinned}</span> : null}
                    {item.placeholder ? <span className="badge">{t.common.placeholder}</span> : null}
                    <span className="text-[0.68rem] font-medium uppercase tracking-[0.1em] text-[var(--color-crimson)]">
                      {t.categories[item.category]}
                    </span>
                    <span className="text-[0.75rem] text-[color:var(--color-muted-ink)]">{formatDate(item.date, locale)}</span>
                  </div>
                  <h3 className="card-title mt-3">{item.title}</h3>
                  <p className="body-copy-sm mt-3 text-[color:var(--color-body)]">{item.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <section id="gallery">
          <p className="eyebrow">{t.common.gallery}</p>
          <h2 className="subsection-title mt-3">{locale === "ko" ? "연구실 장면과 기록" : "Selected images from the lab"}</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {galleryItems.map((item) => (
              <article key={item.slug} className="surface-card overflow-hidden rounded-[1.7rem]">
                <Link className="group block" href={`/${locale}/resources/gallery/${item.slug}`}>
                  <div className="relative aspect-[4/3] bg-[color:var(--color-surface-soft)]">
                    <Image alt={item.alt[locale]} fill className="object-cover transition duration-300 group-hover:scale-[1.02]" src={item.image} />
                  </div>
                  <div className="p-5">
                    <h3 className="card-title">{item.title[locale]}</h3>
                    <p className="body-copy-sm mt-3 text-[color:var(--color-body)]">{item.caption[locale]}</p>
                    <div className="mt-4 text-sm text-[color:var(--color-muted-ink)]">
                      <p>{item.event[locale]}</p>
                      <p>{item.dateLabel[locale]}</p>
                    </div>
                    <p className="mt-4 text-[0.84rem] font-semibold text-[var(--color-crimson)]">{t.common.viewDetails}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </section>
    </>
  );
}
