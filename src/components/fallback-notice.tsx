import type { Locale } from "@/lib/i18n";

type FallbackNoticeProps = {
  requestedLocale: Locale;
  resolvedLocale: Locale;
  message: string;
};

export function FallbackNotice({ requestedLocale, resolvedLocale, message }: FallbackNoticeProps) {
  if (requestedLocale === resolvedLocale) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-dashed border-[color:var(--color-border-strong)] bg-[color:var(--color-surface)] px-4 py-3 text-sm text-[color:var(--color-body)]">
      {message}
    </div>
  );
}
