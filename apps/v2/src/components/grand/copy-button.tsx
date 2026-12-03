"use client";

import { useState } from "react";

export const pill =
  "inline-flex min-h-10 items-center rounded-full border border-ink px-4.5 text-xs uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-sand";

/** Copie un texte (l'adresse e-mail) et affiche « Copié ✓ » pendant 2 secondes. */
export function CopyButton({
  value,
  label,
  copyText = "Copier",
  copiedText = "Copié ✓",
}: {
  value: string;
  label: string;
  copyText?: string;
  copiedText?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${value}`;
    }
  };

  return (
    <button type="button" onClick={copy} className={pill} aria-label={`${label} : ${value}`}>
      <span aria-live="polite">{copied ? copiedText : copyText}</span>
    </button>
  );
}
