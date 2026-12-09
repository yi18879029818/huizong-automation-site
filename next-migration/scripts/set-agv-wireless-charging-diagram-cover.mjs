import fs from "node:fs";
import path from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import { createClient } from "@sanity/client";

const token = process.env.SANITY_WRITE_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN is required");
const client = createClient({ projectId: "axzpb83z", dataset: "production", apiVersion: "2025-05-23", token, useCdn: false });
const postId = "post-agv-wireless-charging";
const inlineKey = "agv-wireless-charging-diagram";
const imageFile = path.resolve("content/blog/assets/agv-wireless-charging-diagram-cover.webp");
const alt = "Diagram of AGV inductive charging from transmitter through receiver and converter to battery";
const post = await client.getDocument(postId);
if (!post || post.slug?.current !== "agv-wireless-charging" || post.body?.length !== 55) throw new Error("Unexpected article");
const source = post.body.find((block) => block._key === inlineKey);
if (!source?.asset?._ref || !fs.existsSync(imageFile)) throw new Error("Source diagram or padded cover missing");

await client.create({ _id: `charging-cover-probe-${randomUUID()}`, _type: "tokenCapabilityCheck", state: "created" }, { dryRun: true });
await client.create({ _id: `image-${randomUUID().replaceAll("-", "")}-100x100-webp`, _type: "sanity.imageAsset", originalFilename: "preflight.webp", mimeType: "image/webp", size: 100 }, { dryRun: true });
await client.patch(postId).ifRevisionId(post._rev).set({ title: post.title }).commit({ dryRun: true });
if (!process.argv.includes("--publish")) {
  console.log(JSON.stringify({ status: "preflight-ok", postId, originalCover: post.heroImage?.asset?._ref, inlineAsset: source.asset._ref }));
  process.exit(0);
}

const sha1 = createHash("sha1").update(fs.readFileSync(imageFile)).digest("hex");
let asset = await client.fetch('*[_type == "sanity.imageAsset" && sha1hash == $sha1][0]{_id,sha1hash,url}', { sha1 });
if (!asset) asset = await client.assets.upload("image", fs.createReadStream(imageFile), { filename: path.basename(imageFile), title: alt });
if (asset.sha1hash?.toLowerCase() !== sha1) throw new Error("Cover checksum mismatch");
const cover = { _type: "imageWithAlt", asset: { _type: "reference", _ref: asset._id }, alt };
const seo = { ...post.seo, ogImage: cover };
await client.patch(postId).ifRevisionId(post._rev).set({ heroImage: cover, seo }).commit({ dryRun: true });
await client.patch(postId).ifRevisionId(post._rev).set({ heroImage: cover, seo }).commit();
const updated = await client.getDocument(postId);
if (!isDeepStrictEqual(updated.heroImage, cover) || !isDeepStrictEqual(updated.seo, seo)) throw new Error("Cover readback mismatch");
for (const key of Object.keys(post)) {
  if (!["_rev", "_updatedAt", "heroImage", "seo"].includes(key) && !isDeepStrictEqual(updated[key], post[key])) throw new Error(`Unexpected change to ${key}`);
}
console.log(JSON.stringify({ status: "published", postId, coverAsset: asset._id, bodyBlocks: updated.body.length }));
