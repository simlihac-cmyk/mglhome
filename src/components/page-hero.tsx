import type { ReactNode } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { FallbackNotice } from "@/components/fallback-notice";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  locale: Locale;
  resolvedLocale: Locale;
  fallbackMessage: string;
  eyebrow?: string;
  title: string;
  description: string;
  breadcrumbs?: { label: string; href?: string }[];
  aside?: ReactNode;
};

export function PageHero({
  locale,
  resolvedLocale,
  fallbackMessage,
  eyebrow,
  title,
  description,
  breadcrumbs,
  aside,
}: PageHeroProps) {
  const hasFallback = locale !== resolvedLocale;

  return (
    <section className="relative overflow-hidden border-b border-[color:var(--color-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(248,249,250,0.82))]">
      <div className="absolute inset-x-0 top-0 h-36 bg-[radial-gradient(circle_at_top,rgba(164,16,52,0.08),transparent_58%)]" />
      <div className="site-container relative z-10 py-6 md:py-8">
        <div className={cn("grid gap-5 lg:items-center", aside ? "lg:grid-cols-[minmax(0,1fr)_280px]" : "max-w-4xl")}>
          <div className="surface-card-soft rounded-[2.1rem] px-6 py-6 sm:px-7 sm:py-7">
            {breadcrumbs ? <Breadcrumbs className="mb-3" items={breadcrumbs} /> : null}
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            <h1 className="page-display mt-4 max-w-4xl">{title}</h1>
            <p className="body-copy mt-4 max-w-3xl text-[color:var(--color-body)]">{description}</p>
            {hasFallback ? (
              <div className="mt-4">
                <FallbackNotice message={fallbackMessage} requestedLocale={locale} resolvedLocale={resolvedLocale} />
              </div>
            ) : null}
          </div>
          {aside ? <div className="w-full max-w-[280px] lg:justify-self-end">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}
