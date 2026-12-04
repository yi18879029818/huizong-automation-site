import fs from "node:fs";
import path from "node:path";
import { createHash, randomUUID } from "node:crypto";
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

const postId = "post-will-forklift-drivers-be-replaced-by-ai";
const slug = "will-forklift-drivers-be-replaced-by-ai";
const imageKey = "forklift-ai-pallet-transport";
const imageFile = path.resolve("content/blog/assets/forklift-ai-pallet-transport.webp");
const outputDir = "D:/BaiduNetdiskDownload/codex-DP-1/ceshistitch/outputs/forklift-ai-blog";
const anchor = "Today, some autonomous forklifts can use AI-powered vision";
const alt = "Autonomous forklift carrying a wrapped pallet beside warehouse racks";
const caption = "An autonomous forklift handles a pallet transport task in a warehouse aisle.";

const textOf = (block) => (block.children || []).map((child) => child.text || "").join("");
const post = await client.getDocument(postId);
if (!post || post.slug?.current !== slug) throw new Error("Target article missing");
if (!fs.existsSync(imageFile)) throw new Error(`Image missing: ${imageFile}`);
if (!Array.isArray(post.body) || post.body.length < 64) throw new Error("Unexpected article body");
const matches = post.body.filter((block) => textOf(block).includes(anchor));
if (matches.length !== 1) throw new Error(`Expected one introduction anchor; found ${matches.length}`);

const probeId = `forklift-ai-image-probe-${randomUUID()}`;
await client.create({ _id: probeId, _type: "tokenCapabilityCheck", state: "created" }, { dryRun: true });
await client.create({
  _id: `image-${randomUUID().replaceAll("-", "")}-100x100-webp`,
  _type: "sanity.imageAsset",
  originalFilename: "capability-check.webp",
  mimeType: "image/webp",
  size: 100
}, { dryRun: true });
await client.patch(postId).ifRevisionId(post._rev).set({ title: post.title }).commit({ dryRun: true });

const existing = post.body.find((block) => block._key === imageKey);
if (!process.argv.includes("--publish")) {
  console.log(JSON.stringify({ status: "preflight-ok", postId, bodyBlocks: post.body.length, existingImage: Boolean(existing) }));
  process.exit(0);
}

const sha1 = createHash("sha1").update(fs.readFileSync(imageFile)).digest("hex");
let asset = await client.fetch(
  '*[_type == "sanity.imageAsset" && sha1hash == $sha1][0]{_id,sha1hash,url}',
  { sha1 }
);
if (!asset) {
  asset = await client.assets.upload("image", fs.createReadStream(imageFile), {
    filename: path.basename(imageFile),
    title: alt,
    description: caption
  });
}
if (asset.sha1hash?.toLowerCase() !== sha1) throw new Error("Uploaded asset checksum mismatch");

if (!existing) {
  const index = post.body.findIndex((block) => textOf(block).includes(anchor));
  const imageBlock = {
    _type: "imageWithAlt",
    _key: imageKey,
    asset: { _type: "reference", _ref: asset._id },
    alt,
    caption
  };
  const body = [...post.body];
  body.splice(index + 1, 0, imageBlock);
  await client.patch(postId).ifRevisionId(post._rev).set({ body }).commit({ dryRun: true });
  await client.patch(postId).ifRevisionId(post._rev).set({ body }).commit();
} else if (existing.asset?._ref !== asset._id) {
  throw new Error("Existing image key points to a different asset");
}

const updated = await client.getDocument(postId);
const inserted = updated.body.find((block) => block._key === imageKey);
if (inserted?.asset?._ref !== asset._id || inserted.alt !== alt || inserted.caption !== caption) {
  throw new Error("Image readback mismatch");
}
if (!isDeepStrictEqual(updated.body.filter((block) => block._key !== imageKey), post.body.filter((block) => block._key !== imageKey))) {
  throw new Error("Original article blocks changed");
}
for (const key of Object.keys(post)) {
  if (!["_rev", "_updatedAt", "body"].includes(key) && !isDeepStrictEqual(updated[key], post[key])) {
    throw new Error(`Unexpected change to ${key}`);
  }
}
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "inline-image-readback.json"), JSON.stringify({
  postId,
  imageKey,
  assetId: asset._id,
  sha1,
  bodyBlocks: updated.body.length,
  heroAsset: updated.heroImage?.asset?._ref,
  publishedAt: updated.publishedAt
}, null, 2));
console.log(JSON.stringify({ status: "published", postId, assetId: asset._id, bodyBlocks: updated.body.length }));
