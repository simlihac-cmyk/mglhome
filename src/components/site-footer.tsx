import Link from "next/link";

import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { hasLiveEmail, hasLiveLink } from "@/lib/utils";

type SiteFooterProps = {
  locale: Locale;
  name: string;
  affiliation: string;
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  links: {
    googleScholar: string;
    orcid: string;
    institutional: string;
  };
  adminHref?: string;
};

export function SiteFooter({ locale, name, affiliation, contact, links, adminHref }: SiteFooterProps) {
  const t = getDictionary(locale);

  return (
    <footer className="border-t border-[color:var(--color-border)] bg-[rgba(255,255,255,0.82)]">
      <div className="site-container grid gap-10 py-12 md:grid-cols-[1.2fr_repeat(2,minmax(0,1fr))]">
        <div>
          <p className="subsection-title">{name}</p>
          <p className="body-copy-sm mt-3 max-w-md text-[color:var(--color-body)]">{affiliation}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[color:var(--color-muted-ink)]">
            <p>{t.footer.rights}</p>
            {adminHref ? (
              <>
                <span aria-hidden="true">·</span>
                <Link
                  className="focus-ring text-[0.78rem] opacity-60 transition-opacity hover:opacity-100 hover:text-[var(--color-crimson)]"
                  href={adminHref}
                >
                  Admin
                </Link>
              </>
            ) : null}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-crimson)]">{t.footer.contactShortcut}</p>
          <ul className="body-copy-sm mt-4 space-y-3 text-[color:var(--color-body)]">
            <li>{contact.address}</li>
            <li>
              {hasLiveEmail(contact.email) ? (
                <a className="focus-ring link-accent" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              ) : (
                contact.email
              )}
            </li>
            <li>{contact.phone}</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-crimson)]">{t.footer.scholarLinks}</p>
          <ul className="body-copy-sm mt-4 space-y-3 text-[color:var(--color-body)]">
            <li>
              {hasLiveLink(links.googleScholar) ? (
                <a className="focus-ring link-accent" href={links.googleScholar} rel="noreferrer" target="_blank">
                  Google Scholar
                </a>
              ) : (
                "Google Scholar [TODO]"
              )}
            </li>
            <li>
              {hasLiveLink(links.orcid) ? (
                <a className="focus-ring link-accent" href={links.orcid} rel="noreferrer" target="_blank">
                  ORCID
                </a>
              ) : (
                "ORCID [TODO]"
              )}
            </li>
            <li>
              {hasLiveLink(links.institutional) ? (
                <a className="focus-ring link-accent" href={links.institutional} rel="noreferrer" target="_blank">
                  Institutional Profile
                </a>
              ) : (
                "Institutional Profile [TODO]"
              )}
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
