"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { LanguageSwitcher } from "@/components/language-switcher";
import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  locale: Locale;
  shortName: string;
  name: string;
  affiliation: string;
};

export function SiteHeader({ locale, shortName, name, affiliation }: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const t = getDictionary(locale);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 14);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: `/${locale}`, label: t.nav.home },
    { href: `/${locale}/research`, label: t.nav.research },
    { href: `/${locale}/publications`, label: t.nav.publications },
    { href: `/${locale}/people`, label: t.nav.people },
    { href: `/${locale}/resources`, label: t.nav.resources },
    { href: `/${locale}/contact`, label: t.nav.contact },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all",
        isScrolled
          ? "border-[color:var(--color-border)] bg-[rgba(252,251,250,0.94)] backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="site-container">
        <div className="flex min-h-18 items-center justify-between gap-4 py-2">
          <Link href={`/${locale}`} className="focus-ring min-w-0">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[color:var(--color-border)] bg-white/90 text-base font-semibold text-[var(--color-crimson)] shadow-[0_10px_24px_rgba(33,49,64,0.05)]">
                {shortName}
              </div>
              <div className="min-w-0">
                <p className="truncate text-[0.98rem] font-semibold tracking-[-0.01em] text-[var(--color-ink)]">{name}</p>
                <p className="truncate text-[0.8rem] text-[color:var(--color-muted-ink)]">{affiliation}</p>
              </div>
            </div>
          </Link>

          <div className="hidden items-center gap-6 xl:flex">
            <nav aria-label="Primary">
              <ul className="flex items-center gap-5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      className="focus-ring text-[0.92rem] font-medium text-[color:var(--color-body)] transition-colors hover:text-[var(--color-crimson)]"
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <LanguageSwitcher locale={locale} />
          </div>

          <div className="flex items-center gap-3 xl:hidden">
            <LanguageSwitcher locale={locale} />
            <button
              aria-expanded={isOpen}
              aria-label="Toggle navigation"
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--color-border)] bg-white/90 text-[var(--color-charcoal)]"
              type="button"
              onClick={() => setIsOpen((open) => !open)}
            >
              <span className="text-lg leading-none">{isOpen ? "X" : "="}</span>
            </button>
          </div>
        </div>

        {isOpen ? (
          <nav aria-label="Mobile" className="border-t border-[color:var(--color-border)] py-4 xl:hidden">
            <ul className="grid gap-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    className="focus-ring block rounded-2xl px-4 py-3 text-[0.95rem] font-medium text-[color:var(--color-body)] transition-colors hover:bg-white hover:text-[var(--color-crimson)]"
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
