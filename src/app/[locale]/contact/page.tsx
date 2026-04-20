import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { getContactPage } from "@/content/loaders";
import { getDictionary } from "@/lib/dictionary";
import { isLocale } from "@/lib/i18n";
import { buildPageMetadata, createBreadcrumbJsonLd } from "@/lib/seo";
import { hasLiveEmail, hasLiveLink } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const contactPage = await getContactPage(locale);

  return buildPageMetadata({
    locale,
    path: "/contact",
    title: contactPage.data.title,
    description: contactPage.data.summary,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const contactPage = await getContactPage(locale);
  const t = getDictionary(locale);
  const breadcrumbJsonLd = await createBreadcrumbJsonLd(locale, [
    { name: t.common.breadcrumbHome, href: "/" },
    { name: t.nav.contact, href: "/contact" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageHero
        breadcrumbs={[
          { href: `/${locale}`, label: t.common.breadcrumbHome },
          { label: t.nav.contact },
        ]}
        description={contactPage.data.summary}
        fallbackMessage={t.common.fallbackNotice}
        locale={locale}
        resolvedLocale={contactPage.resolvedLocale}
        title={contactPage.data.title}
      />

      <section className="site-container section-space">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
          <article className="surface-card rounded-[2rem] p-8">
            <h2 className="subsection-title">{t.common.contactDetails}</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-[color:var(--color-border)] bg-[color:var(--color-surface-soft)] p-5">
                <p className="text-sm uppercase tracking-[0.12em] text-[var(--color-crimson)]">Address</p>
                <p className="body-copy-sm mt-3 text-[color:var(--color-body)]">{contactPage.data.address}</p>
              </div>
              <div className="rounded-[1.5rem] border border-[color:var(--color-border)] bg-[color:var(--color-surface-soft)] p-5">
                <p className="text-sm uppercase tracking-[0.12em] text-[var(--color-crimson)]">Building / Room</p>
                <p className="body-copy-sm mt-3 text-[color:var(--color-body)]">{contactPage.data.building}</p>
              </div>
              <div className="rounded-[1.5rem] border border-[color:var(--color-border)] bg-[color:var(--color-surface-soft)] p-5">
                <p className="text-sm uppercase tracking-[0.12em] text-[var(--color-crimson)]">Email</p>
                <p className="body-copy-sm mt-3 text-[color:var(--color-body)]">
                  {hasLiveEmail(contactPage.data.email) ? <a href={`mailto:${contactPage.data.email}`}>{contactPage.data.email}</a> : contactPage.data.email}
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-[color:var(--color-border)] bg-[color:var(--color-surface-soft)] p-5">
                <p className="text-sm uppercase tracking-[0.12em] text-[var(--color-crimson)]">Phone / Fax</p>
                <p className="body-copy-sm mt-3 text-[color:var(--color-body)]">
                  {contactPage.data.phone}
                  <br />
                  {contactPage.data.fax}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <div className="prose">{contactPage.content}</div>
            </div>
          </article>

          <aside className="surface-card-soft rounded-[2rem] p-6">
            <p className="eyebrow">{t.common.map}</p>
            <h2 className="subsection-title mt-4">{t.common.map}</h2>
            <div className="body-copy mt-6 rounded-[1.5rem] border border-dashed border-[color:var(--color-border-strong)] bg-white p-8 text-center text-[color:var(--color-body)]">
              {locale === "ko"
                ? "실제 지도 임베드 또는 길찾기 링크를 배포 전에 추가해 주세요."
                : "Add a verified map embed or campus wayfinding link before launch."}
            </div>
            <div className="mt-6">
              {hasLiveLink(contactPage.data.mapUrl) ? (
                <a className="button-secondary focus-ring" href={contactPage.data.mapUrl} rel="noreferrer" target="_blank">
                  {contactPage.data.mapLabel}
                </a>
              ) : (
                <span className="button-secondary">{contactPage.data.mapLabel}</span>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
