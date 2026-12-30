import { getLocale } from "@/lib/i18n/server";
import { imageProjection, portableTextProjection, seoProjection } from "./queries.mjs";
import {
  caseStudyListQuery,
  caseStudyQuery,
  faqListQuery,
  relatedPostListQuery,
  postListQuery,
  postQuery
} from "./queries.mjs";
import { sanityFetch } from "./fetch.mjs";

const translatedListQuery = `*[_type=="postTranslation" && locale==$locale && status=="published" && !(_id in path("drafts.**"))] | order(source->publishedAt desc) {
  _id, title, excerpt, "slug":source->slug.current, "publishedAt":source->publishedAt,
  _updatedAt, "heroImage":coalesce(heroImage, source->heroImage){_type, asset, alt, crop, hotspot}, locale
}`;

export async function getPostList(locale = getLocale(), slugs = null) {
  if (locale !== "en") {
    const query = slugs ? translatedListQuery.replace('locale==$locale', 'locale==$locale && source->slug.current in $slugs') : translatedListQuery;
    return (await sanityFetch({ query, params: slugs ? { locale, slugs } : { locale }, cacheTtlMs: 20000 })) || [];
  }
  return (await sanityFetch({ query: postListQuery, cacheTtlMs: 20000 })) || [];
}

export async function getSitemapContent() {
  return (await sanityFetch({
    query: '{ "posts": *[_type == "post" && defined(slug.current)]{"slug":slug.current, publishedAt, _updatedAt}, "caseStudies": *[_type == "caseStudy" && defined(slug.current)]{"slug":slug.current, publishedAt, _updatedAt} }',
    cacheTtlMs: 15000
  })) || { posts: [], caseStudies: [] };
}

export async function getPostBySlug(slug, { includeSourceAnchors = false } = {}) {
  if (!slug) {
    return null;
  }

  const locale = getLocale();
  if (locale !== "en") {
    return sanityFetch({
      query: `*[_type=="postTranslation" && source->slug.current==$slug && locale==$locale && status=="published" && !(_id in path("drafts.**"))][0] {
        _id, title, excerpt, "slug":source->slug.current, "publishedAt":source->publishedAt,
        "heroImage":coalesce(heroImage, source->heroImage)${imageProjection}, body${portableTextProjection},
        $includeSourceAnchors => { "sourceBody":source->body[_type == "block"]{_key, _type, children[]{text}} },
        seo${seoProjection}, locale
      }`,
      params: { slug, locale, includeSourceAnchors }
    });
  }
  return sanityFetch({
    query: postQuery,
    params: { slug }
  });
}

export async function getRelatedPosts(slug) {
  const locale = getLocale();
  if (locale !== "en") {
    return (await sanityFetch({
      query: `*[_type=="postTranslation" && locale==$locale && status=="published" && !(_id in path("drafts.**")) && defined(source->slug.current) && source->slug.current!=$slug] | order(source->publishedAt desc)[0...3] {
        _id, title, "slug":source->slug.current, "publishedAt":source->publishedAt,
        "heroImage":coalesce(heroImage, source->heroImage)${imageProjection}
      }`,
      params: { slug, locale }
    })) || [];
  }
  return (await sanityFetch({
    query: relatedPostListQuery,
    params: { slug }
  })) || [];
}

export async function getFaqList() {
  return (await sanityFetch({ query: faqListQuery })) || [];
}

export async function getCaseStudyList() {
  return (await sanityFetch({ query: caseStudyListQuery, cacheTtlMs: 30000 })) || [];
}

export async function getCaseStudyBySlug(slug) {
  if (!slug) {
    return null;
  }

  return sanityFetch({
    query: caseStudyQuery,
    params: { slug }
  });
}
