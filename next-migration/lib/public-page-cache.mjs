import manifest from "./i18n/routes.json" with { type: "json" };
import { getAgentProfile } from "./agent-view.js";

const publicRoutes = new Set(manifest.pages.filter(route => route !== "/thanks"));
const cacheVersion = "20261225-health-4";
const retentionSeconds = 1800;
const cachedAtHeader = "X-Coolyne-Cached-At";
const refreshing = new Set();
const bypassHeaders = ["authorization", "range", "rsc", "next-router-state-tree", "next-router-prefetch", "next-router-segment-prefetch", "next-action", "next-url", "x-middleware-prefetch", "purpose", "sec-purpose", "x-coolyne-refresh"];
const functionalParams = new Set(["view", "_rsc", "intent", "preview", "draft", "refresh", "q", "search", "page", "filter", "code", "token"]);

export function publicCacheKey(request) {
  if (request.method !== "GET" || bypassHeaders.some(name => request.headers.has(name))) return null;
  if (/(?:^|;\s*)(?:__prerender_bypass|__next_preview_data)=/.test(request.headers.get("cookie") || "")) return null;
  const url = new URL(request.url);
  if (url.hostname !== "www.coolyne.com" || url.protocol !== "https:") return null;
  if ([...url.searchParams.keys()].some(name => functionalParams.has(name.toLowerCase()) || name.startsWith("__next"))) return null;
  const path = url.pathname.replace(/^\/(fr|de|es)(?=\/|$)/, "") || "/";
  if (!publicRoutes.has(path) && !/^\/blog\/[a-z0-9-]+$/.test(path) && path !== "/sitemap.xml") return null;
  if (getAgentProfile(request.headers.get("user-agent") || "").id !== "human") return null;
  const accept = request.headers.get("accept") || "*/*";
  if (path !== "/sitemap.xml" && !/text\/html|\*\/\*/i.test(accept)) return null;
  url.search = "";
  const version = path === "/solutions/material-handling" || path === "/solutions/picking" || path === "/solutions/software"
    ? "20261230-solutions-hero"
    : cacheVersion;
  url.searchParams.set("__coolyne_cache", version);
  return new Request(url.toString());
}

function freshSeconds(request) {
  const path = new URL(request.url).pathname.replace(/^\/(fr|de|es)(?=\/|$)/, "") || "/";
  return path === "/sitemap.xml" || path === "/blog" || path.startsWith("/blog/") ? 60 : 300;
}

function taggedResponse(response, tag) {
  const headers = new Headers(response.headers);
  headers.delete(cachedAtHeader);
  headers.set("X-Coolyne-Cache", tag);
  headers.set("Cache-Control", "private, no-cache, no-store, max-age=0, must-revalidate");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function cacheable(response) {
  return response.status === 200 && /^(text\/html|application\/xml|text\/xml)/i.test(response.headers.get("content-type") || "") &&
    !response.headers.has("set-cookie");
}

function storedResponse(response) {
  const headers = new Headers(response.headers);
  headers.set(cachedAtHeader, String(Date.now()));
  headers.set("Cache-Control", "public, max-age=" + retentionSeconds);
  headers.delete("X-Coolyne-Cache");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function cleanRequest(request, refresh = false) {
  const url = new URL(request.url);
  if (!url.search && !refresh) return request;
  url.search = "";
  const headers = new Headers(request.headers);
  if (refresh) headers.set("X-Coolyne-Refresh", "1");
  return new Request(url.toString(), {
    method: request.method,
    headers,
    redirect: request.redirect,
    ...(refresh ? {} : { signal: request.signal })
  });
}

async function refreshEntry(key, request, env, context, application, edgeCache) {
  try {
    const response = await application.fetch(cleanRequest(request, true), env, context);
    if (cacheable(response)) await edgeCache.put(key, storedResponse(response));
    else if (response.body) await response.body.cancel().catch(() => {});
  } catch {} finally {
    refreshing.delete(key.url);
  }
}

export async function servePublicPage(request, env, context, application, edgeCache = globalThis.caches?.default) {
  const key = publicCacheKey(request);
  if (!key || !edgeCache) return application.fetch(request, env, context);

  try {
    const cached = await edgeCache.match(key);
    if (cached) {
      const age = Date.now() - Number(cached.headers.get(cachedAtHeader) || 0);
      if (age <= freshSeconds(request) * 1000) return taggedResponse(cached, "HIT");
      if (!refreshing.has(key.url)) {
        refreshing.add(key.url);
        context.waitUntil(refreshEntry(key, request, env, context, application, edgeCache));
      }
      return taggedResponse(cached, "STALE");
    }
  } catch {}

  const response = await application.fetch(cleanRequest(request), env, context);
  if (response.headers.get("X-Coolyne-Cache") === "HIT") return taggedResponse(response, "HIT");
  if (cacheable(response)) {
    context.waitUntil(edgeCache.put(key, storedResponse(response.clone())).catch(() => {}));
    return taggedResponse(response, "MISS");
  }
  return response;
}
