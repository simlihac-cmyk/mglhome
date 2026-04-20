import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Sans_KR, Noto_Serif_KR, Source_Sans_3 } from "next/font/google";
import { notFound } from "next/navigation";

import "@/app/globals.css";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteConfig } from "@/content/loaders";
import { isAdminPasswordConfigured } from "@/lib/admin-auth";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { createOrganizationJsonLd, createPersonJsonLd } from "@/lib/seo";

const headingLatin = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading-latin",
  weight: ["500", "600", "700"],
});

const headingKorean = Noto_Serif_KR({
  subsets: ["latin"],
  variable: "--font-heading-korean",
  weight: ["500", "600", "700"],
});

const bodyLatin = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body-latin",
  weight: ["400", "500", "600", "700"],
});

const bodyKorean = Noto_Sans_KR({
  subsets: ["latin"],
  variable: "--font-body-korean",
  weight: ["400", "500", "700"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const config = await getSiteConfig();

  return {
    metadataBase: new URL(config.lab.siteUrl),
    title: {
      default: config.lab.name[locale],
      template: `%s | ${config.lab.shortName}`,
    },
    description: config.lab.tagline[locale],
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const config = await getSiteConfig();
  const organizationJsonLd = await createOrganizationJsonLd(locale);
  const personJsonLd = await createPersonJsonLd(locale);
  const adminHref = isAdminPasswordConfigured() ? `/${locale}/admin` : undefined;

  return (
    <html
      className={`${headingLatin.variable} ${headingKorean.variable} ${bodyLatin.variable} ${bodyKorean.variable}`}
      lang={locale}
      suppressHydrationWarning
    >
      <body>
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={personJsonLd} />
        <div className="flex min-h-screen flex-col">
          <SiteHeader
            affiliation={config.lab.affiliation[locale]}
            locale={locale as Locale}
            name={config.lab.name[locale]}
            shortName={config.lab.shortName}
          />
          <main className="flex-1">{children}</main>
          <SiteFooter
            adminHref={adminHref}
            affiliation={config.lab.affiliation[locale]}
            contact={{
              address: config.lab.contact.address[locale],
              email: config.lab.contact.email,
              phone: config.lab.contact.phone,
            }}
            links={config.lab.links}
            locale={locale as Locale}
            name={config.lab.name[locale]}
          />
        </div>
      </body>
    </html>
  );
}
