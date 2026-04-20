import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import type { Locale } from "@/lib/i18n";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(value: string, locale: Locale) {
  const formatter = new Intl.DateTimeFormat(locale === "ko" ? "ko-KR" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return formatter.format(new Date(value));
}

export function isPlaceholderText(value?: string | null) {
  if (!value) return false;

  return value.includes("[TODO") || value.toLowerCase().includes("placeholder");
}

export function hasLiveLink(value?: string | null) {
  if (!value) return false;
  if (isPlaceholderText(value)) return false;

  return /^https?:\/\//.test(value) || value.startsWith("mailto:");
}

export function hasLiveEmail(value?: string | null) {
  if (!value) return false;
  if (isPlaceholderText(value)) return false;

  return value.includes("@");
}

