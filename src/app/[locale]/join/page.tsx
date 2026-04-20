import { permanentRedirect } from "next/navigation";

import { isLocale } from "@/lib/i18n";

export default async function JoinRedirectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    permanentRedirect("/ko");
  }

  permanentRedirect(`/${locale}`);
}
