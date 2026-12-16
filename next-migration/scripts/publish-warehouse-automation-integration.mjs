import { execFileSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { createClient } from "@sanity/client";

const token = process.env.SANITY_WRITE_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN is required");
const client = createClient({
  projectId: "axzpb83z",
  dataset: "production",
  apiVersion: "2025-05-23",
  token,
  useCdn: false
});

const slug = "warehouse-automation-integration";
const postId = "post-warehouse-automation-integration";
const existing = await client.fetch(
  '*[_type == "post" && (slug.current == $slug || _id == $postId)][0]{_id}',
  { slug, postId }
);
if (existing) throw new Error(`Article already exists: ${existing._id}`);

const article = JSON.parse(execFileSync(process.execPath, [
  "scripts/import-blog-markdown-to-sanity.mjs",
  `content/blog/${slug}.md`,
  "--dry-run",
  "--english-only"
], { encoding: "utf8" }));
const tables = article.body.filter((block) => block._type === "comparisonTable");
const links = article.body.flatMap((block) => block.markDefs || []).filter((mark) => mark._type === "link");
if (article._id !== postId || article.body.length !== 68 || tables.length !== 3 || links.length !== 6) {
  throw new Error(`Unexpected import: ${article.body.length} blocks, ${tables.length} tables, ${links.length} links`);
}
const source = readFileSync(`content/blog/${slug}.md`, "utf8");
const excerpt = source.match(/^\*\*Excerpt:\*\*\s*(.+)$/m)?.[1]?.trim();
const keyword = source.match(/^\*\*Primary Keyword:\*\*\s*(.+)$/m)?.[1]?.trim();
if (!excerpt || !keyword) throw new Error("The source excerpt and primary keyword are required");
article.excerpt = excerpt;
article.seo.keywords = [keyword];
await client.create(article, { dryRun: true });

const updateProbe = await client.getDocument("post-wide-input-voltage-agv-amr");
if (!updateProbe) throw new Error("Article for update dry run is unavailable");
await client.patch(updateProbe._id).ifRevisionId(updateProbe._rev).set({ title: updateProbe.title }).commit({ dryRun: true });
await client.create({
  _id: `image-${randomUUID().replaceAll("-", "")}-100x100-webp`,
  _type: "sanity.imageAsset",
  originalFilename: "preflight.webp",
  mimeType: "image/webp",
  size: 100
}, { dryRun: true });

if (!process.argv.includes("--publish")) {
  console.log(JSON.stringify({ status: "preflight-ok", postId, blocks: article.body.length, tables: tables.length, links: links.length }));
  process.exit(0);
}

const filename = `${slug}-cover.webp`;
const bytes = readFileSync(`content/blog/assets/${filename}`);
const sha1 = createHash("sha1").update(bytes).digest("hex");
const alt = "Illustration of a roller AGV docked at a pallet conveyor in front of an automated storage aisle";
const asset = await client.fetch('*[_type == "sanity.imageAsset" && sha1hash == $sha1][0]{_id,sha1hash}', { sha1 })
  || await client.assets.upload("image", bytes, { filename, title: alt });
if (asset.sha1hash !== sha1) throw new Error("Cover checksum mismatch");
article.heroImage = { _type: "imageWithAlt", asset: { _type: "reference", _ref: asset._id }, alt };
article.seo.ogImage = article.heroImage;
await client.create(article, { dryRun: true });
await client.create(article);
const published = await client.getDocument(postId);
if (!["body", "heroImage", "seo", "title", "excerpt", "publishedAt"].every((key) => isDeepStrictEqual(published[key], article[key]))) {
  throw new Error("Published article differs from the prepared content");
}
console.log(JSON.stringify({ status: "published", postId, coverAsset: asset._id, blocks: published.body.length }));
