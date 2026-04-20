import Link from "next/link";

import { getDictionary } from "@/lib/dictionary";
import { defaultLocale } from "@/lib/i18n";

export default function NotFound() {
  const t = getDictionary(defaultLocale);

  return (
    <div className="site-container section-space">
      <div className="surface-card mx-auto max-w-3xl rounded-[2rem] p-10 text-center">
        <p className="eyebrow justify-center">404</p>
        <h1 className="page-display mt-5">{t.common.routeNotFound}</h1>
        <p className="body-copy mx-auto mt-5 max-w-xl text-[color:var(--color-body)]">{t.common.routeNotFoundBody}</p>
        <Link className="button-primary focus-ring mt-8" href={`/${defaultLocale}`}>
          {t.nav.home}
        </Link>
      </div>
    </div>
  );
}
