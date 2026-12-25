import test from "node:test";
import assert from "node:assert/strict";
import { publicCacheKey, servePublicPage } from "../lib/public-page-cache.mjs";
import { compactSeoText } from "../lib/seo-length.mjs";

const url = "https://www.coolyne.com/fr/blog/agv-payload";

test("public cache separates language URLs and bypasses private, interactive and agent-specific responses", () => {
  assert(publicCacheKey(new Request(url)));
  assert.notEqual(publicCacheKey(new Request(url)).url, publicCacheKey(new Request("https://www.coolyne.com/blog/agv-payload")).url);
  for (const input of [
    new Request(url + "?_rsc=123"),
    new Request(url, { headers: { RSC: "1" } }),
    new Request(url, { headers: { Authorization: "Bearer test" } }),
    new Request(url, { headers: { Cookie: "__prerender_bypass=test" } }),
    new Request(url, { headers: { "User-Agent": "GPTBot" } }),
    new Request("https://www.coolyne.com/fr/thanks"),
    new Request("https://www.coolyne.com/api/contact"),
    new Request(url, { method: "POST" })
  ]) assert.equal(publicCacheKey(input), null);
});

test("only successful public HTML is cached and subsequent requests bypass rendering", async () => {
  let renders = 0;
  const entries = new Map();
  const tasks = [];
  const cache = {
    async match(key) { return entries.get(key.url)?.clone(); },
    async put(key, value) { entries.set(key.url, value.clone()); await value.text(); }
  };
  const ctx = { waitUntil(promise) { tasks.push(promise); } };
  const app = { async fetch() {
    renders++;
    return new Response("public page", { headers: { "Content-Type": "text/html", "Cache-Control": "private, no-store", Vary: "RSC" } });
  } };
  const first = await servePublicPage(new Request(url), {}, ctx, app, cache);
  assert.equal(first.headers.get("X-Coolyne-Cache"), "MISS");
  assert.equal(await first.text(), "public page");
  await Promise.all(tasks);
  const hit = await servePublicPage(new Request(url), {}, ctx, app, cache);
  assert.equal(hit.headers.get("X-Coolyne-Cache"), "HIT");
  assert.equal(hit.headers.get("Vary"), "RSC");
  assert.equal(await hit.text(), "public page");
  assert.equal(renders, 1);

  const errorApp = { async fetch() { return new Response("error", { status: 503, headers: { "Content-Type": "text/html" } }); } };
  const error = await servePublicPage(new Request("https://www.coolyne.com/products"), {}, ctx, errorApp, cache);
  assert.equal(error.status, 503);
  assert.equal(entries.size, 1);
});

test("long search metadata is shortened without modifying metadata already within the limit", () => {
  const short = "Autonomous Forklift AGV";
  assert.equal(compactSeoText(short, 65, { title: true }), short);
  const text = "Warehouse automation systems that integrate mobile robotics, software and storage equipment. Detailed information about the configurations and engineering services used at industrial sites.";
  const result = compactSeoText(text, 175);
  assert(result.length <= 175);
  assert(result.startsWith("Warehouse automation"));
});

test("render gate holds a slot until the streaming response finishes and allows static resources to bypass", async () => {
  const { renderWithGate } = await import("../lib/render-gate.mjs");
  const req = new Request("https://www.coolyne.com/fr/blog/agv-payload");
  let controller;
  const first = await renderWithGate(req, async () => new Response(new ReadableStream({ start(value) { controller = value; } })));
  let secondStarted = false;
  const second = renderWithGate(req, async () => {
    secondStarted = true;
    return new Response("second");
  });
  assert.equal(secondStarted, false);
  const bypass = await renderWithGate(new Request("https://www.coolyne.com/assets/test.webp"), async () => new Response("asset"));
  assert.equal(await bypass.text(), "asset");
  controller.enqueue(new TextEncoder().encode("first"));
  controller.close();
  assert.equal(await first.text(), "first");
  assert.equal(await (await second).text(), "second");
  assert.equal(secondStarted, true);
  await assert.rejects(renderWithGate(req, async () => { throw new Error("render failed"); }));
  assert.equal(await (await renderWithGate(req, async () => new Response("released"))).text(), "released");
});

test("render gate fails open after its wait budget instead of returning an error", async () => {
  const { renderWithGate } = await import("../lib/render-gate.mjs");
  const req = new Request("https://www.coolyne.com/de/blog/agv-payload");
  let controller;
  const first = await renderWithGate(req, async () => new Response(new ReadableStream({ start(value) { controller = value; } })));
  const second = await renderWithGate(req, async () => new Response("available"), 0);
  assert.equal(second.status, 200);
  assert.equal(await second.text(), "available");
  controller.close();
  await first.text();
});

test("tracking query strings share the canonical cache key while functional parameters bypass it", () => {
  const base = publicCacheKey(new Request(url)).url;
  assert.equal(publicCacheKey(new Request(url + "?utm_source=search&campaign=agv")).url, base);
  assert.equal(publicCacheKey(new Request(url + "?view=markdown")), null);
  assert.equal(publicCacheKey(new Request(url + "?_rsc=abc")), null);
});

test("stale public HTML is served immediately and refreshed once in the background", async () => {
  const entries = new Map();
  const key = publicCacheKey(new Request(url));
  entries.set(key.url, new Response("old", { headers: { "Content-Type": "text/html", "X-Coolyne-Cached-At": String(Date.now() - 61000) } }));
  const cache = {
    async match(request) { return entries.get(request.url)?.clone(); },
    async put(request, value) { entries.set(request.url, value.clone()); await value.text(); }
  };
  const tasks = [];
  const ctx = { waitUntil(task) { tasks.push(task); } };
  let refreshed = 0;
  const app = { async fetch(request) {
    assert.equal(request.headers.get("X-Coolyne-Refresh"), "1");
    assert.equal(new URL(request.url).search, "");
    refreshed++;
    return new Response("updated", { headers: { "Content-Type": "text/html" } });
  } };
  const stale = await servePublicPage(new Request(url), {}, ctx, app, cache);
  assert.equal(stale.headers.get("X-Coolyne-Cache"), "STALE");
  assert.equal(await stale.text(), "old");
  await Promise.all(tasks);
  const hit = await servePublicPage(new Request(url), {}, ctx, app, cache);
  assert.equal(hit.headers.get("X-Coolyne-Cache"), "HIT");
  assert.equal(await hit.text(), "updated");
  assert.equal(refreshed, 1);
});
