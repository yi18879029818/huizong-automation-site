import { getLocale } from "@/lib/i18n/server";
import { notFoundCopy, notFoundLinks } from "@/lib/not-found-copy.mjs";

export default function NotFound() {
  const locale = getLocale();
  const copy = notFoundCopy[locale] || notFoundCopy.en;
  const [home, products, contact] = notFoundLinks(locale);

  return (
    <main className="min-h-screen bg-white px-6 py-24 text-primary" lang={locale}>
      <div className="mx-auto max-w-3xl">
        <p className="text-lg font-bold">Coolyne</p>
        <h1 className="mb-5 mt-8 text-4xl font-extrabold tracking-tight">404 — {copy.title}</h1>
        <p className="max-w-xl text-lg leading-relaxed text-on-surface-variant">{copy.message}</p>
        <nav className="mt-8 flex flex-wrap gap-4">
          <a className="hero-button" href={home}>{copy.home}</a>
          <a className="link-chip" href={products}>{copy.products}</a>
          <a className="link-chip" href={contact}>{copy.contact}</a>
        </nav>
      </div>
    </main>
  );
}
