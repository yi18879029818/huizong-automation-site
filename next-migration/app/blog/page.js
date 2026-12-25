import PageLocaleBoundary from "@/components/page-locale-boundary";
import { getLocale, localizeMetadata, translateText } from "@/lib/i18n/server";

import { Localized } from "@/components/localized";
import Link from "next/link";
import { CmsPageShell } from "@/components/cms-page-shell";
import { getBlogImageOverride } from "@/lib/blog-image-overrides.mjs";
import { mergeBlogPosts } from "@/lib/local-blog-posts.mjs";
import { BLOG_REDIRECTS } from "@/lib/blog-redirects.mjs";
import { getPostList } from "@/lib/sanity/content.mjs";
import { urlFor } from "@/lib/sanity/image.mjs";
import { buildTitleMetadata, resolveSeoTitle } from "@/lib/seo";

export const dynamic = "force-dynamic";

const BLOG_INDEX_DESCRIPTION =
  "Warehouse automation insights, project notes, and engineering guidance from coolyne.";
const BLOG_INDEX_OG_TITLE = resolveSeoTitle("Warehouse Automation Blog");

const pageMetadata = {
  title: buildTitleMetadata("Warehouse Automation Blog"),
  description: BLOG_INDEX_DESCRIPTION,
  alternates: {
    canonical: "/blog"
  },
  openGraph: {
    title: BLOG_INDEX_OG_TITLE,
    description: BLOG_INDEX_DESCRIPTION,
    url: "/blog",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: BLOG_INDEX_OG_TITLE,
    description: BLOG_INDEX_DESCRIPTION
  }
};

function formatPublishedDate(value) {
  if (!value) {
    return "Publishing schedule pending";
  }

  return new Intl.DateTimeFormat(getLocale(), {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date(value));
}

function getPostImage(post, width, height) {
  return urlFor(post?.heroImage)?.width(width).height(height).url() || null;
}

const DEFAULT_BLOG_REFERENCE_POSTS = [
  {
    _id: "fallback-agv-guide",
    title: "AGV: What Is Automated Guided Vehicle",
    excerpt:
      "Learn what AGVs are, how they work, key AGV types, AGV vs AMR differences, and how to choose the right system for factory automation.",
    publishedAt: "2026-03-28",
    category: "Uncategorized",
    image: "/assets/images/agv-forklift-original.png"
  },
  {
    _id: "fallback-warehouse-automation",
    title: "What Is Warehouse Automation and How Does It Work in Factories",
    excerpt:
      "A practical guide to warehouse automation, including key systems, factory workflows, and automatable warehouse processes.",
    publishedAt: "2026-03-12",
    category: "Uncategorized",
    image: "/assets/images/storage-agv-hero.webp"
  },
  {
    _id: "fallback-assembly-line",
    title: "What Is an Automated Assembly Line",
    excerpt:
      "What Is an Automated Assembly Line Semi Fully Dedicated and Flexible Lines Plus Benefits and ROI",
    publishedAt: "2025-01-16",
    category: "Uncategorized",
    image: "/assets/images/case-detail-solution-maxresdefault.jpg"
  }
];

export default async function BlogIndexPage() {
  const locale = getLocale();
  const [sourcePosts, translatedPosts] = await Promise.all([
    getPostList("en"),
    locale === "en" ? [] : getPostList(locale)
  ]);
  const posts = mergeBlogPosts([...sourcePosts, ...translatedPosts])
    .filter((post) => !Object.hasOwn(BLOG_REDIRECTS, "/blog/" + post.slug));
  const readInEnglish = translateText("Read in English", locale);
  const items = posts.length
    ? posts.map((post) => ({
        ...post,
        category: post.category || "Insights",
        href: `${locale !== "en" && post.locale === locale ? "/" + locale : ""}/blog/${post.slug}`,
        englishFallback: locale !== "en" && post.locale !== locale,
        image: getBlogImageOverride(post) || getPostImage(post, 1400, 920)
      }))
    : locale === "en" ? DEFAULT_BLOG_REFERENCE_POSTS : [];

  return (
    <PageLocaleBoundary><Localized><CmsPageShell currentSection="blog">
      <main className="shell-main">
        <section className="section-panel blog-index-hero">
          <div className="blog-index-simple-head">
            <h1>All Blog Posts</h1>
            <p>
              Automation notes, warehouse system explainers, and practical engineering articles
              presented in a cleaner editorial flow.
            </p>
          </div>
        </section>

        <section className="section-panel blog-stream-panel" id="blog-post-stream">
          {!items.length ? <p>Articles in this language are being prepared.</p> : null}
          <div className="blog-flow-list">
            {items.map((post, index) => {
              const isReversed = index % 2 === 1;
              const hasLink = Boolean(post.href);
              const title = post.englishFallback ? translateText(post.title, locale) : post.title;
              const excerpt = post.englishFallback ? translateText(post.excerpt, locale) : post.excerpt;
              const articleLang = post.englishFallback ? "en" : undefined;
              const titleLang = articleLang && title === post.title ? "en" : undefined;
              const excerptLang = articleLang && excerpt && excerpt === post.excerpt ? "en" : undefined;
              const translateFallback = post.englishFallback ? "no" : undefined;

              return (
                <article
                  className={`blog-flow-item${isReversed ? " is-reversed" : ""}`}
                  key={post._id}
                >
                  <div className="blog-flow-media-shell">
                    {hasLink ? (
                      <Link prefetch={false} className="blog-flow-media" href={post.href} hrefLang={articleLang} lang={titleLang} translate={translateFallback}>
                        {post.image ? (
                          <img alt={title} src={post.image} loading={index === 0 ? undefined : "lazy"} />
                        ) : (
                          <div className="blog-image-fallback">
                            <span className="card-label">{translateText("Blog", locale)}</span>
                            <strong>{title}</strong>
                          </div>
                        )}
                      </Link>
                    ) : (
                      <div className="blog-flow-media">
                        {post.image ? (
                          <img alt={post.title} src={post.image} loading={index === 0 ? undefined : "lazy"} />
                        ) : (
                          <div className="blog-image-fallback">
                            <span className="card-label">Blog</span>
                            <strong>{post.title}</strong>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="blog-flow-copy">
                    <div className="blog-reference-meta">
                      <span className="blog-category-chip">{post.category}</span>
                      <span>{formatPublishedDate(post.publishedAt)}</span>
                    </div>
                    <h2 lang={titleLang} translate={translateFallback}>
                      {hasLink ? <Link prefetch={false} href={post.href} hrefLang={articleLang}>{title}</Link> : title}
                    </h2>
                    {excerpt ? <p lang={excerptLang} translate={translateFallback}>{excerpt}</p> : null}
                    {hasLink ? (
                      <Link prefetch={false} className="blog-read-link" href={post.href} hrefLang={articleLang} translate={translateFallback}>
                        {post.englishFallback ? readInEnglish : "Read article"}
                      </Link>
                    ) : (
                      <span className="blog-read-link is-static">Read article</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </CmsPageShell></Localized></PageLocaleBoundary>
  );
}

export async function generateMetadata() {
  return localizeMetadata(pageMetadata);
}
