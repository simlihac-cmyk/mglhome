import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { getGalleryItemBySlug, getGalleryItems } from "@/content/loaders";
import { getDictionary } from "@/lib/dictionary";
import { isLocale } from "@/lib/i18n";
import { buildPageMetadata, createBreadcrumbJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  const items = await getGalleryItems();
  return items.map((item) => ({ slug: item.slug }));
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

  const item = await getGalleryItemBySlug(slug);
  if (!item) {
    return {};
  }

  return buildPageMetadata({
    locale,
    path: `/resources/gallery/${slug}`,
    title: item.title[locale],
    description: item.caption[locale],
  });
}

export default async function GalleryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const item = await getGalleryItemBySlug(slug);
  if (!item) {
    notFound();
  }

  const t = getDictionary(locale);
  const breadcrumbJsonLd = await createBreadcrumbJsonLd(locale, [
    { name: t.common.breadcrumbHome, href: "/" },
    { name: t.nav.resources, href: "/resources" },
    { name: item.title[locale], href: `/resources/gallery/${slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageHero
        breadcrumbs={[
          { href: `/${locale}`, label: t.common.breadcrumbHome },
          { href: `/${locale}/resources`, label: t.nav.resources },
          { label: item.title[locale] },
        ]}
        description={item.caption[locale]}
        fallbackMessage={t.common.fallbackNotice}
        locale={locale}
        resolvedLocale={locale}
        title={item.title[locale]}
      />

      <section className="site-container section-space">
        <div className="mx-auto max-w-5xl">
          <article className="surface-card overflow-hidden rounded-[2rem]">
            <div className="relative aspect-[16/9] bg-[color:var(--color-surface-soft)]">
              <Image alt={item.alt[locale]} fill className="object-cover" src={item.image} />
            </div>
            <div className="grid gap-8 p-8 md:grid-cols-[minmax(0,1fr)_260px]">
              <div>
                <p className="body-copy text-[color:var(--color-body)]">{item.caption[locale]}</p>
              </div>
              <div className="rounded-[1.6rem] border border-[color:var(--color-border)] bg-[color:var(--color-surface-soft)] p-5">
                <p className="text-sm uppercase tracking-[0.12em] text-[var(--color-crimson)]">{item.event[locale]}</p>
                <p className="mt-3 text-base text-[color:var(--color-body)]">{item.dateLabel[locale]}</p>
              </div>
            </div>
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
