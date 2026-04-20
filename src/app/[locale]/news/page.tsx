import { permanentRedirect } from "next/navigation";

import { isLocale } from "@/lib/i18n";

export default async function NewsRedirectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    permanentRedirect("/ko/resources");
  }

  permanentRedirect(`/${locale}/resources`);
}
