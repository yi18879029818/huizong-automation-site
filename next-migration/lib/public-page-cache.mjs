import manifest from "./i18n/routes.json" with { type: "json" };
import { getAgentProfile } from "./agent-view.js";

const publicRoutes = new Set(manifest.pages.filter(route => route !== "/thanks"));
const cacheVersion = "20261225-health-3";
const bypassHeaders = ["authorization", "range", "rsc", "next-router-state-tree", "next-router-prefetch", "next-router-segment-prefetch", "next-action", "next-url", "x-middleware-prefetch", "purpose", "sec-purpose"];

export function publicCacheKey(request) {
  if (request.method !== "GET" || bypassHeaders.some(name => request.headers.has(name))) return null;
  if (/(?:^|;\s*)(?:__prerender_bypass|__next_preview_data)=/.test(request.headers.get("cookie") || "")) return null;
  const url = new URL(request.url);
  if (url.hostname !== "www.coolyne.com" || url.protocol !== "https:" || url.search) return null;
  const path = url.pathname.replace(/^\/(fr|de|es)(?=\/|$)/, "") || "/";
  if (!publicRoutes.has(path) && !/^\/blog\/[a-z0-9-]+$/.test(path) && path !== "/sitemap.xml") return null;
  if (getAgentProfile(request.headers.get("user-agent") || "").id !== "human") return null;
  const accept = request.headers.get("accept") || "*/*";
  if (path !== "/sitemap.xml" && !/text\/html|\*\/\*/i.test(accept)) return null;
  url.searchParams.set("__coolyne_cache", cacheVersion);
  return new Request(url.toString());
}

function taggedResponse(response, tag) {
  const headers = new Headers(response.headers);
  headers.set("X-Coolyne-Cache", tag);
  headers.set("Cache-Control", "private, no-cache, no-store, max-age=0, must-revalidate");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export async function servePublicPage(request, env, context, application, edgeCache = globalThis.caches?.default) {
  const key = publicCacheKey(request);
  if (!key || !edgeCache) return application.fetch(request, env, context);

  try {
    const cached = await edgeCache.match(key);
    if (cached) return taggedResponse(cached, "HIT");
  } catch {}

  const response = await application.fetch(request, env, context);
  if (response.headers.get("X-Coolyne-Cache") === "HIT") return taggedResponse(response, "HIT");
  const type = response.headers.get("content-type") || "";
  if (response.status === 200 && /^(text\/html|application\/xml|text\/xml)/i.test(type) && !response.headers.has("set-cookie")) {
    const copy = response.clone();
    const headers = new Headers(copy.headers);
    const path = new URL(request.url).pathname.replace(/^\/(fr|de|es)(?=\/|$)/, "") || "/";
    const maxAge = path === "/sitemap.xml" || path === "/blog" || path.startsWith("/blog/") ? 60 : 300;
    headers.set("Cache-Control", "public, max-age=" + maxAge);
    const stored = new Response(copy.body, { status: copy.status, statusText: copy.statusText, headers });
    context.waitUntil(edgeCache.put(key, stored).catch(() => {}));
    return taggedResponse(response, "MISS");
  }
  return response;
}
