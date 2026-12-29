import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright";
import { load } from "cheerio";
import manifest from "../lib/i18n/routes.json" with { type: "json" };

const baseUrl = process.env.I18N_TEST_URL || "http://localhost:3101";
async function getBlogCards(locale) {
  const prefix = locale === "en" ? "" : "/" + locale;
  const response = await fetch(baseUrl + prefix + "/blog");
  assert.equal(response.status, 200, locale + " blog index");
  const $ = load(await response.text());
  return $(".blog-flow-item").map((_, card) => {
    assert.equal($(".blog-reference-meta, .blog-read-link", card).length, 0, locale + " blog card labels");
    const link = $("h2 a", card);
    return {
      href: link.attr("href"),
      language: link.attr("hreflang"),
      title: $("h2", card).text().trim(),
      titleLink: $("h2 a", card).attr("href"),
      excerpt: $(".blog-flow-copy p", card).text().trim()
    };
  }).get();
}

const englishBlog = await getBlogCards("en");
assert.ok(englishBlog.length > 0);
for (const locale of ["fr", "de", "es"]) {
  const prefix = "/" + locale;
  const localizedBlog = await getBlogCards(locale);
  assert.deepEqual(
    localizedBlog.map(({ href }) => href.startsWith(prefix + "/") ? href.slice(prefix.length) : href),
    englishBlog.map(({ href }) => href),
    locale + " blog catalog"
  );
  assert.ok(localizedBlog.some(({ href }) => href.startsWith(prefix + "/blog/")), locale + " translated links");
  for (const [index, { href, language, title, titleLink, excerpt }] of localizedBlog.entries()) {
    assert.equal(titleLink, href, locale + " title link for " + href);
    if (href.startsWith("/blog/")) {
      assert.equal(language, "en", locale + " fallback language for " + href);
      assert.ok(title && title !== englishBlog[index].title, locale + " localized title for " + href);
      assert.ok(excerpt && excerpt !== englishBlog[index].excerpt, locale + " localized excerpt for " + href);
    }
  }
}
if (process.argv.includes("--blog-index-only")) {
  console.log("All blog catalogs contain the same articles with localized card text and correctly routed links.");
  process.exit(0);
}

const browser = await chromium.launch({ headless: true, channel: "chrome" });
const results = [];
try {
  for (const locale of ["en", "fr", "de", "es"]) {
    for (const mobile of [false, true]) {
      const page = await browser.newPage({ viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 } });
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      const prefix = locale === "en" ? "" : "/" + locale;
      const path = "/products/agv-forklift";
      const response = await page.goto(baseUrl + prefix + path, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(500);
      assert.equal(response.status(), 200);
      assert.equal(await page.locator("html").getAttribute("lang"), locale);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://www.coolyne.com" + prefix + path);
      assert.equal(await page.locator('link[rel="alternate"][hreflang]').count(), 5);
      assert.equal(await page.locator(".language-switcher").count(), 1);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      assert.deepEqual(errors, []);
      results.push({ locale, mobile, heading: await page.locator("h1").innerText() });
      await page.close();
    }
  }
  for (const locale of ["fr", "de", "es"]) {
    for (const path of ["/", "/products", "/solutions", "/about", "/contact", "/blog", manifest.posts[0]]) {
      const response = await fetch(baseUrl + "/" + locale + (path === "/" ? "/" : path));
      assert.equal(response.status, 200, locale + path);
      const html = await response.text();
      assert.match(html, new RegExp('<html lang="' + locale + '"'));
      if (path === "/") {
        const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
        assert.equal(canonical, "https://www.coolyne.com/" + locale);
        const direct = await fetch(baseUrl + "/" + locale, { redirect: "manual" });
        assert.equal(direct.status, 200);
      }
    }
    const absent = await fetch(baseUrl + "/" + locale + "/blog/no-such-article");
    assert.equal(absent.status, 404);
    assert.equal((await fetch(baseUrl + "/" + locale + "/api/contact")).status, 404);
  }
  const navigationPage = await browser.newPage();
  await navigationPage.goto(baseUrl + "/fr/blog", { waitUntil: "domcontentloaded" });
  const consent = navigationPage.locator("[data-hsa-cookie-essential]");
  if (await consent.isVisible()) await consent.click();
  await navigationPage.locator('.blog-flow-list a[href="/fr/blog/lifting-automated-robot"]').first().click();
  await navigationPage.waitForURL("**/fr/blog/lifting-automated-robot");
  const french = JSON.parse(fs.readFileSync(new URL("../lib/i18n/fr.json", import.meta.url), "utf8"));
  await navigationPage.locator(".blog-product-specification-card h3").first().waitFor();
  assert.equal(await navigationPage.locator(".blog-product-specification-card h3").first().innerText(), french["600kg Lifting AGV"]);
  await navigationPage.close();
  const spoofed = await fetch(baseUrl + "/products", { headers: { "x-site-locale": "fr", "x-site-path": "/fr/products" } });
  assert.match(await spoofed.text(), /<html lang="en"/);
  const sitemap = await (await fetch(baseUrl + "/sitemap.xml")).text();
  for (const locale of ["fr", "de", "es"]) assert.ok(sitemap.includes("https://www.coolyne.com/" + locale + "/products"));
  console.log(JSON.stringify({ status: "passed", results }, null, 2));
} finally {
  await browser.close();
}
