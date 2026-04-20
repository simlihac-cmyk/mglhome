"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { localeLabels, type Locale, locales, swapLocaleInPathname } from "@/lib/i18n";

type LanguageSwitcherProps = {
  locale: Locale;
};

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname();

  return (
    <div className="inline-flex items-center rounded-full border border-[color:var(--color-border)] bg-white/90 p-1 shadow-[0_10px_24px_rgba(33,49,64,0.05)]">
      {locales.map((targetLocale) => {
        const href = swapLocaleInPathname(pathname, targetLocale);
        const active = targetLocale === locale;

        return (
          <Link
            key={targetLocale}
            href={href}
            className={`focus-ring rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
              active ? "bg-[var(--color-charcoal)] text-white" : "text-[var(--color-body)] hover:text-[var(--color-crimson)]"
            }`}
            locale={false}
          >
            {localeLabels[targetLocale]}
          </Link>
        );
      })}
    </div>
  );
}

