import fs from "node:fs";
import path from "node:path";
import { createHash, randomUUID } from "node:crypto";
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
const postId = "post-agv-wireless-charging";
const imageFile = path.resolve("content/blog/assets/agv-wireless-charging-cover.webp");
const alt = "Illustration of an AGV positioned over a wireless charging pad inside a warehouse";
if (!fs.existsSync(imageFile)) throw new Error(`Missing cover: ${imageFile}`);

const existing = await client.getDocument(postId);
const probeId = `agv-wireless-charging-preflight-${randomUUID()}`;
await client.create({ _id: probeId, _type: "tokenCapabilityCheck", state: "created" }, { dryRun: true });
await client.create({
  _id: `image-${randomUUID().replaceAll("-", "")}-100x100-webp`,
  _type: "sanity.imageAsset",
  originalFilename: "preflight.webp",
  mimeType: "image/webp",
  size: 100
}, { dryRun: true });
const updateProbe = existing || await client.getDocument("post-will-forklift-drivers-be-replaced-by-ai");
if (!updateProbe) throw new Error("No document available for update dry-run");
await client.patch(updateProbe._id).ifRevisionId(updateProbe._rev).set({ title: updateProbe.title }).commit({ dryRun: true });

if (!process.argv.includes("--publish")) {
  console.log(JSON.stringify({ status: "preflight-ok", postId, existing: Boolean(existing) }));
  process.exit(0);
}

const post = await client.getDocument(postId);
if (!post || post.slug?.current !== "agv-wireless-charging") throw new Error("Imported article missing");
if (post.heroImage?.asset?._ref) throw new Error("Article already has a cover");
const sha1 = createHash("sha1").update(fs.readFileSync(imageFile)).digest("hex");
let asset = await client.fetch(
  '*[_type == "sanity.imageAsset" && sha1hash == $sha1][0]{_id,sha1hash,url}',
  { sha1 }
);
if (!asset) asset = await client.assets.upload("image", fs.createReadStream(imageFile), { filename: path.basename(imageFile), title: alt });
if (asset.sha1hash?.toLowerCase() !== sha1) throw new Error("Cover checksum mismatch");
const cover = { _type: "imageWithAlt", asset: { _type: "reference", _ref: asset._id }, alt };
await client.patch(postId).ifRevisionId(post._rev).set({ heroImage: cover, seo: { ...post.seo, ogImage: cover } }).commit({ dryRun: true });
await client.patch(postId).ifRevisionId(post._rev).set({ heroImage: cover, seo: { ...post.seo, ogImage: cover } }).commit();
const updated = await client.getDocument(postId);
if (updated.heroImage?.asset?._ref !== asset._id || updated.seo?.ogImage?.asset?._ref !== asset._id) throw new Error("Cover readback mismatch");
if (JSON.stringify(updated.body) !== JSON.stringify(post.body) || updated.publishedAt !== post.publishedAt) throw new Error("Article body or date changed");
console.log(JSON.stringify({ status: "published", postId, assetId: asset._id, bodyBlocks: updated.body?.length }));
