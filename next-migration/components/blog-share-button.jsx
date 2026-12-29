"use client";

import { useState } from "react";
import { useSiteLocale } from "@/components/localized-client";

const labels = {
  en: { share: "Share", copied: "Link copied" },
  fr: { share: "Partager", copied: "Lien copié" },
  de: { share: "Teilen", copied: "Link kopiert" },
  es: { share: "Compartir", copied: "Enlace copiado" }
};

export function BlogShareButton() {
  const { locale } = useSiteLocale();
  const [copied, setCopied] = useState(false);
  const copy = labels[locale] || labels.en;

  async function handleShare() {
    const url = `${window.location.origin}${window.location.pathname}`;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button aria-label={copy.share} className="blog-reading-share" onClick={handleShare} type="button">
      <span aria-live="polite">{copied ? copy.copied : copy.share}</span>
      <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
        <circle cx="18" cy="5" r="2.5" />
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="19" r="2.5" />
        <path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5" />
      </svg>
    </button>
  );
}
