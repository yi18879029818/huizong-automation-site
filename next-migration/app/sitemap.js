import { getTranslationIndex } from "@/lib/i18n/server";
import { PAGE_ROUTES, LOCALES, localizedHref } from "@/lib/i18n/routing.mjs";
import { mergeBlogPosts } from "@/lib/local-blog-posts.mjs";
import { getSitemapContent } from "@/lib/sanity/content.mjs";
import { SITE_URL } from "@/lib/site-config";
import { BLOG_REDIRECTS } from "@/lib/blog-redirects.mjs";

export const dynamic = "force-dynamic";

const excluded = new Set(["/thanks", ...Object.keys(BLOG_REDIRECTS)]);

function dateOf(item) {
  return item?._updatedAt || item?.publishedAt;
}

function resolvePriority(route) {
  if (route === "/") return 1;
  if (route === "/contact") return 0.9;
  if (["/about", "/products", "/solutions"].includes(route)) return 0.8;
  return route.split("/").length > 2 ? 0.7 : 0.75;
}

function resolveChangeFrequency(route) {
  if (route === "/") return "weekly";
  if (["/products", "/solutions", "/case-studies", "/blog"].includes(route)) return "weekly";
  return "monthly";
}

export default async function sitemap() {
  const [content, translations] = await Promise.all([getSitemapContent(), getTranslationIndex()]);
  const posts = mergeBlogPosts(content.posts);
  const routes = [...new Set([
    ...PAGE_ROUTES,
    ...posts.map(post => "/blog/" + post.slug),
    ...content.caseStudies.map(study => "/case-studies/projects/" + study.slug)
  ])].filter(route => !excluded.has(route));
  const sourceDates = new Map([
    ...posts.map(post => ["/blog/" + post.slug, dateOf(post)]),
    ...content.caseStudies.map(study => ["/case-studies/projects/" + study.slug, dateOf(study)])
  ]);
  const translationDates = new Map(translations.map(item => [item.locale + item.path, dateOf(item)]));
  const languageRoutes = Object.fromEntries(LOCALES.map(locale => [
    locale,
    locale === "en" ? routes : [...new Set([
      ...PAGE_ROUTES,
      ...translations.filter(item => item.locale === locale).map(item => item.path)
    ])].filter(route => !excluded.has(route))
  ]));

  function alternates(route) {
    return { languages: Object.fromEntries(LOCALES
      .filter(locale => languageRoutes[locale].includes(route))
      .map(locale => [locale, SITE_URL + localizedHref(route, locale, languageRoutes[locale])])) };
  }

  return LOCALES.flatMap(locale => languageRoutes[locale].map(route => {
    const date = locale === "en" ? sourceDates.get(route) : translationDates.get(locale + route);
    return {
      url: SITE_URL + localizedHref(route, locale, languageRoutes[locale]),
      alternates: alternates(route),
      ...(date && !Number.isNaN(Date.parse(date)) ? { lastModified: new Date(date) } : {}),
      changeFrequency: resolveChangeFrequency(route),
      priority: resolvePriority(route)
    };
  }));
}
