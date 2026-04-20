"use client";

import { useState } from "react";

type CopyButtonProps = {
  label: string;
  copiedLabel: string;
  text: string;
};

export function CopyButton({ label, copiedLabel, text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      className="focus-ring inline-flex items-center rounded-full border border-[color:var(--color-border)] bg-white px-3 py-1.5 text-sm font-medium text-[var(--color-body)] transition-colors hover:border-[color:var(--color-crimson)] hover:text-[var(--color-crimson)]"
      type="button"
      onClick={handleCopy}
    >
      {copied ? copiedLabel : label}
    </button>
  );
}

