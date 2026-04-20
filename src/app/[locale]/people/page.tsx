import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { getAlumni, getPeople } from "@/content/loaders";
import { getDictionary } from "@/lib/dictionary";
import { hasLiveEmail, hasLiveLink } from "@/lib/utils";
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
    path: "/people",
    title: "People",
    description:
      locale === "ko"
        ? "PI, 현재 구성원, 동문 정보를 파일 기반으로 정리하고 실제 데이터가 없는 항목은 플레이스홀더로 유지합니다."
        : "PI, current members, and alumni are organized from file-based content, with explicit placeholders where real data is still pending.",
  });
}

export default async function PeoplePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const [people, alumni] = await Promise.all([getPeople(locale), getAlumni(locale)]);
  const t = getDictionary(locale);
  const breadcrumbJsonLd = await createBreadcrumbJsonLd(locale, [
    { name: t.common.breadcrumbHome, href: "/" },
    { name: t.nav.people, href: "/people" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageHero
        breadcrumbs={[
          { href: `/${locale}`, label: t.common.breadcrumbHome },
          { label: t.nav.people },
        ]}
        description={
          locale === "ko"
            ? "실제 구성원과 동문 정보는 콘텐츠 파일로 관리되며, 아직 확인되지 않은 항목은 명시적으로 TODO 또는 placeholder로 남겨 두었습니다."
            : "Real member and alumni data lives in content files, while any unverified fields remain explicit TODOs or placeholders."
        }
        fallbackMessage={t.common.fallbackNotice}
        locale={locale}
        resolvedLocale={people.resolvedLocale}
        title={t.nav.people}
      />

      <section className="section-space">
        <div className="site-container space-y-16">
          <section className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
            <div className="surface-card-soft overflow-hidden rounded-[2rem] p-4">
              <Image
                alt={people.data.pi.name}
                className="rounded-[1.5rem]"
                height={420}
                src={people.data.pi.portrait}
                width={320}
              />
            </div>

            <div className="surface-card rounded-[2rem] p-8">
              <p className="eyebrow">PI</p>
              <h1 className="page-display mt-4">{people.data.pi.name}</h1>
              <p className="mt-3 text-[1.02rem] text-[var(--color-muted-ink)]">{people.data.pi.title}</p>
              <p className="body-copy mt-6 text-[color:var(--color-body)]">{people.data.pi.summary}</p>

              <div className="mt-8 rounded-[1.6rem] border border-[color:var(--color-border)] bg-[color:var(--color-surface-soft)] p-5">
                <h2 className="card-title">
                  {locale === "ko" ? "Research Philosophy & Mentorship" : "Research Philosophy & Mentorship"}
                </h2>
                <p className="body-copy mt-4 text-[color:var(--color-body)]">{people.data.pi.philosophy}</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {hasLiveLink(people.data.pi.cvUrl) ? (
                  <a className="button-secondary focus-ring" href={people.data.pi.cvUrl} rel="noreferrer" target="_blank">
                    CV
                  </a>
                ) : (
                  <span className="button-secondary">CV [TODO]</span>
                )}
                {hasLiveLink(people.data.pi.links.googleScholar) ? (
                  <a className="button-secondary focus-ring" href={people.data.pi.links.googleScholar} rel="noreferrer" target="_blank">
                    Google Scholar
                  </a>
                ) : (
                  <span className="button-secondary">Google Scholar [TODO]</span>
                )}
                {hasLiveLink(people.data.pi.links.orcid) ? (
                  <a className="button-secondary focus-ring" href={people.data.pi.links.orcid} rel="noreferrer" target="_blank">
                    ORCID
                  </a>
                ) : (
                  <span className="button-secondary">ORCID [TODO]</span>
                )}
                {hasLiveLink(people.data.pi.links.institutional) ? (
                  <a className="button-secondary focus-ring" href={people.data.pi.links.institutional} rel="noreferrer" target="_blank">
                    Institutional Profile
                  </a>
                ) : (
                  <span className="button-secondary">Institutional Profile [TODO]</span>
                )}
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">{t.common.people}</p>
                <h2 className="subsection-title mt-4">{t.common.currentMembers}</h2>
              </div>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {people.data.members.map((member) => (
                <article key={member.id} className="surface-card rounded-[2rem] p-5">
                  <div className="surface-card-soft overflow-hidden rounded-[1.5rem] p-3">
                    <Image alt={member.name} className="rounded-[1.2rem]" height={220} src={member.photo} width={320} />
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {member.placeholder ? <span className="badge">{t.common.placeholder}</span> : null}
                  </div>
                  <h3 className="card-title mt-4">{member.name}</h3>
                  <p className="mt-2 text-sm uppercase tracking-[0.12em] text-[var(--color-muted-ink)]">{member.role}</p>
                  <p className="body-copy mt-4 text-[color:var(--color-body)]">{member.interests}</p>
                  <div className="mt-5 text-sm text-[color:var(--color-body)]">
                    {hasLiveEmail(member.email) ? <a href={`mailto:${member.email}`}>{member.email}</a> : member.email || "[TODO: add public email if desired]"}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section>
            <p className="eyebrow">{t.common.alumni}</p>
            <h2 className="subsection-title mt-4">{t.common.alumni}</h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {alumni.data.groups.map((group) => (
                <article key={group.id} className="surface-card rounded-[2rem] p-6">
                  <h3 className="card-title">{group.label}</h3>
                  <div className="mt-5 space-y-4">
                    {group.items.map((item, index) => (
                      <div key={`${item.name}-${index}`} className="rounded-[1.4rem] border border-[color:var(--color-border)] bg-[color:var(--color-surface-soft)] p-4">
                        {item.placeholder ? <span className="badge">{t.common.placeholder}</span> : null}
                        <p className="mt-3 font-semibold text-[var(--color-ink)]">{item.name}</p>
                        <p className="body-copy-sm mt-2 text-[color:var(--color-body)]">{item.outcome}</p>
                        <p className="mt-2 text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted-ink)]">{item.year}</p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
