import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { getNewsArticle, getNewsSlugs } from "@/content/loaders";
import { getDictionary } from "@/lib/dictionary";
import { isLocale } from "@/lib/i18n";
import { buildPageMetadata, createBreadcrumbJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  const slugs = await getNewsSlugs();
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

  const article = await getNewsArticle(locale, slug);
  if (!article) {
    return {};
  }

  return buildPageMetadata({
    locale,
    path: `/news/${slug}`,
    title: article.data.title,
    description: article.data.summary,
  });
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const article = await getNewsArticle(locale, slug);
  if (!article) {
    notFound();
  }

  const t = getDictionary(locale);
  const breadcrumbJsonLd = await createBreadcrumbJsonLd(locale, [
    { name: t.common.breadcrumbHome, href: "/" },
    { name: t.nav.resources, href: "/resources" },
    { name: article.data.title, href: `/news/${slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageHero
        breadcrumbs={[
          { href: `/${locale}`, label: t.common.breadcrumbHome },
          { href: `/${locale}/resources`, label: t.nav.resources },
          { label: article.data.title },
        ]}
        description={article.data.summary}
        fallbackMessage={t.common.fallbackNotice}
        locale={locale}
        resolvedLocale={article.resolvedLocale}
        title={article.data.title}
      />

      <section className="site-container section-space">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            {article.data.pinned ? <span className="badge">{t.common.pinned}</span> : null}
            {article.data.placeholder ? <span className="badge">{t.common.placeholder}</span> : null}
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-crimson)]">
              {t.categories[article.data.category]}
            </span>
            <span className="text-sm text-[color:var(--color-muted-ink)]">{formatDate(article.data.date, locale)}</span>
          </div>

          <article className="surface-card rounded-[2rem] p-8">
            <div className="prose">{article.content}</div>
          </article>

          <div className="mt-8">
            <Link className="button-secondary focus-ring" href={`/${locale}/resources`}>
              {t.common.backToResources}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
