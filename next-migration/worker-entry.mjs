import application from "./.open-next/worker.js";
import { serveVideoAsset } from "./lib/video-asset-range.mjs";
import { workflowVideo } from "./lib/dual-roller-workflow-media.mjs";
import { servePublicPage } from "./lib/public-page-cache.mjs";
import { notFoundHtml } from "./lib/not-found-copy.mjs";
import { parseLocalePath } from "./lib/i18n/routing.mjs";

export * from "./.open-next/worker.js";

export default {
  async fetch(request, env, context) {
    if (new URL(request.url).pathname === workflowVideo.path && ["GET", "HEAD"].includes(request.method)) {
      return serveVideoAsset(request, env.ASSETS, workflowVideo.bytes);
    }
    const response = await servePublicPage(request, env, context, application);
    if (response.headers.get("content-type")?.startsWith("text/markdown")) {
      const headers = new Headers(response.headers);
      headers.set("X-AI-View", "markdown");
      return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
    }
    const { locale, path } = parseLocalePath(new URL(request.url).pathname);
    const accept = request.headers.get("accept") || "*/*";
    const navigation404 = response.status === 404 && request.method === "GET" &&
      !request.headers.has("rsc") && !request.headers.has("next-router-state-tree") &&
      /text\/html|\*\/\*/i.test(accept) && !/\.[a-z0-9]+$/i.test(path) &&
      !/^\/(?:api|_next|assets|studio|images|videos|downloads)(?:\/|$)/.test(path);
    if (!navigation404) return response;
    const headers = new Headers(response.headers);
    headers.delete("content-length");
    headers.delete("content-encoding");
    headers.set("Content-Type", "text/html; charset=UTF-8");
    headers.set("Content-Language", locale);
    headers.set("X-Robots-Tag", "noindex, follow");
    return new Response(notFoundHtml(locale), { status: 404, headers });
  }
};
