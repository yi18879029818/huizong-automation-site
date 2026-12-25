import { parseLocalePath, PAGE_ROUTES, LOCALES } from "@/lib/i18n/routing.mjs";
import { NextResponse } from "next/server";
import { BLOG_REDIRECTS } from "@/lib/blog-redirects.mjs";
import { getAgentResponsePolicy } from "@/lib/agent-view";
import { SITE_HOST, SITE_URL } from "@/lib/site-config";
import { notFoundHtml } from "@/lib/not-found-copy.mjs";

const SECURITY_HEADERS = {
  "Cross-Origin-Opener-Policy": "same-origin",
  "Permissions-Policy": "camera=(), geolocation=(), microphone=(), browsing-topics=()",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN"
};

function isLocalHost(hostname = "") {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

function requestProtocol(request) {
  const cfVisitor = request.headers.get("cf-visitor");
  const cfVisitorScheme = cfVisitor?.match(/"scheme":"(https|http)"/)?.[1];

  return (
    request.headers.get("x-forwarded-proto") ||
    cfVisitorScheme ||
    request.nextUrl.protocol.replace(":", "")
  );
}

function secureRedirect(request) {
  const protocol = requestProtocol(request);
  const hostname = request.nextUrl.hostname;

  if (protocol === "https" || isLocalHost(hostname)) {
    return null;
  }

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.protocol = "https:";
  redirectUrl.host = hostname === SITE_HOST ? SITE_HOST : hostname;

  return NextResponse.redirect(redirectUrl, 308);
}

function canonicalHostRedirect(request) {
  const hostname = request.nextUrl.hostname;

  if (isLocalHost(hostname) || hostname === SITE_HOST) {
    return null;
  }

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.protocol = "https:";
  redirectUrl.host = SITE_HOST;

  return NextResponse.redirect(redirectUrl, 308);
}

function permanentPathRedirect(request) {
  const pathname = request.nextUrl.pathname;
  let decodedPathname = pathname;

  try {
    decodedPathname = decodeURIComponent(pathname);
  } catch {
    decodedPathname = pathname;
  }

  const targetPath = Object.entries(BLOG_REDIRECTS).find(([sourcePath]) => {
    if (decodedPathname === sourcePath || decodedPathname === `${sourcePath}/`) {
      return true;
    }

    const suffix = decodedPathname.slice(sourcePath.length);

    // Some chat/editor surfaces can accidentally append prose to a URL. Redirect
    // only when the suffix is not shaped like a valid slug continuation.
    return Boolean(suffix && !suffix.startsWith("/") && !/^[A-Za-z0-9-]/.test(suffix));
  })?.[1];

  if (!targetPath) {
    return null;
  }

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = targetPath;

  return NextResponse.redirect(redirectUrl, 301);
}

function markdownRewriteUrl(request) {
  const url = request.nextUrl.clone();
  url.pathname = "/api/markdown";
  url.searchParams.set("path", request.nextUrl.pathname);
  url.searchParams.delete("view");

  return url;
}

function markdownRewriteResponse(request) {
  const response = NextResponse.rewrite(markdownRewriteUrl(request));
  response.headers.set("x-ai-view", "markdown");
  response.headers.set("Cache-Control", "public, max-age=0, s-maxage=600");
  return response;
}

function applySecurityHeaders(response, pathname = "/") {
  Object.entries(SECURITY_HEADERS).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  if (
    pathname === "/api" ||
    pathname.startsWith("/api/") ||
    pathname.startsWith("/assets/fonts/")
  ) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

function attachAgentHeaders(response, profile) {
  const alternates = [
    `<${SITE_URL}/llms.json>; rel="alternate"; type="application/json"`,
    `<${SITE_URL}/llms.txt>; rel="alternate"; type="text/plain"`,
    `<${SITE_URL}/llms-full.txt>; rel="alternate"; type="text/markdown"`
  ];
  const existing = response.headers.get("Link");
  const merged = Array.from(
    new Set([...(existing ? existing.split(",").map((entry) => entry.trim()) : []), ...alternates])
  ).join(", ");

  response.headers.set("x-ai-agent-family", profile.family);
  response.headers.set("x-ai-agent-profile", profile.id);
  response.headers.set("x-ai-view-strategy", profile.strategy);
  response.headers.set("Link", merged);

  return response;
}

function unknownEnglishDocument(path, request) {
  if (request.method !== "GET" || request.headers.has("rsc") || request.headers.has("next-router-state-tree")) return false;
  if (!/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*\/?$/i.test(path)) return false;
  const normalized = path.replace(/\/$/, "").replace(/\/index$/, "") || "/";
  if (PAGE_ROUTES.includes(normalized)) return false;
  if (/^\/(?:blog|case-studies)(?:\/projects)?\/[^/]+$/.test(normalized)) return false;
  return !/^\/(?:api|assets|studio|images|videos|downloads)(?:\/|$)/.test(normalized);
}

function localizedNotFound(locale, pathname) {
  return applySecurityHeaders(new NextResponse(notFoundHtml(locale), {
    status: 404,
    headers: {
      "Content-Type": "text/html; charset=UTF-8",
      "Content-Language": locale,
      "X-Robots-Tag": "noindex, follow"
    }
  }), pathname);
}

export async function middleware(request) {
  const pathname = request.nextUrl.pathname;
  const redirectResponse = secureRedirect(request);
  if (redirectResponse) {
    return applySecurityHeaders(redirectResponse, pathname);
  }

  const canonicalRedirect = canonicalHostRedirect(request);
  if (canonicalRedirect) {
    return applySecurityHeaders(canonicalRedirect, pathname);
  }

  const permanentRedirect = permanentPathRedirect(request);
  if (permanentRedirect) {
    return applySecurityHeaders(permanentRedirect, pathname);
  }

  const { locale, path } = parseLocalePath(pathname);
  if (locale === "en" && unknownEnglishDocument(path, request)) {
    return localizedNotFound(locale, pathname);
  }
  const policy = getAgentResponsePolicy({
    pathname: request.nextUrl.pathname,
    searchParams: request.nextUrl.searchParams,
    userAgent: request.headers.get("user-agent") || "",
    method: request.method
  });

  if (policy.response === "markdown" && locale === "en") {
    const markdownResponse = markdownRewriteResponse(request);
    return attachAgentHeaders(applySecurityHeaders(markdownResponse, pathname), policy.profile);
  }

  const requestHeaders = new Headers(request.headers);
  const localRewrite = process.env.NODE_ENV === "development" && isLocalHost(request.nextUrl.hostname)
    && locale === "en" && requestHeaders.get("x-site-path") === path;
  const language = localRewrite && LOCALES.includes(requestHeaders.get("x-site-locale"))
    ? requestHeaders.get("x-site-locale") : locale;
  requestHeaders.set("x-site-locale", language);
  requestHeaders.set("x-site-path", path);
  let response;
  if (locale !== "en") {
    if (!PAGE_ROUTES.includes(path) && !/^\/blog\/[^/]+$/.test(path)) {
      return localizedNotFound(locale, pathname);
    }
    const destination = request.nextUrl.clone();
    destination.pathname = path;
    response = NextResponse.rewrite(destination, { request: { headers: requestHeaders } });
    response.headers.set("Content-Language", locale);
  } else {
    response = NextResponse.next({ request: { headers: requestHeaders } });
    response.headers.set("Content-Language", language);
  }
  return attachAgentHeaders(applySecurityHeaders(response, pathname), policy.profile);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
