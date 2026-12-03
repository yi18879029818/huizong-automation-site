import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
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

const postId = "post-automatic-replenishment";
const imageKey = "auto-replenishment-agv-picking";
const output = "D:/BaiduNetdiskDownload/codex-DP-1/ceshistitch/outputs/automatic-replenishment-images";
const post = await client.getDocument(postId);
if (!post || post.slug?.current !== "automatic-replenishment") throw new Error("Target article missing");
if (post.body?.length !== 115 || post.body.filter((block) => block._type === "imageWithAlt").length !== 4) throw new Error("Unexpected article body");
const source = post.body.find((block) => block._key === imageKey);
if (!source?.asset?._ref) throw new Error("Selected inline image missing");
const asset = await client.getDocument(source.asset._ref);
if (asset?._type !== "sanity.imageAsset") throw new Error("Selected asset missing");
const cover = { _type: "imageWithAlt", asset: source.asset, alt: source.alt };
const seo = { ...post.seo, ogImage: cover };
const probeId = `automatic-replenishment-cover-probe-${randomUUID()}`;
await client.create({ _id: probeId, _type: "tokenCapabilityCheck", state: "created" }, { dryRun: true });
await client.patch(postId).ifRevisionId(post._rev).set({ heroImage: cover, seo }).commit({ dryRun: true });

const verifyOnly = process.argv.includes("--verify");
if (!process.argv.includes("--publish") && !verifyOnly) {
  console.log(JSON.stringify({ status: "preflight-ok", postId, selectedAsset: asset._id, originalCover: post.heroImage?.asset?._ref }));
  process.exit(0);
}

if (!verifyOnly) {
  fs.writeFileSync(path.join(output, "before-cover.json"), JSON.stringify(post, null, 2));
  await client.patch(postId).ifRevisionId(post._rev).set({ heroImage: cover, seo }).commit();
}
const updated = await client.getDocument(postId);
const previous = verifyOnly ? JSON.parse(fs.readFileSync(path.join(output, "before-cover.json"), "utf8")) : post;
if (!isDeepStrictEqual(updated.heroImage, cover) || !isDeepStrictEqual(updated.seo, seo)) throw new Error("Cover readback mismatch");
for (const key of Object.keys(previous)) {
  if (!["_rev", "_updatedAt", "heroImage", "seo"].includes(key) && !isDeepStrictEqual(updated[key], previous[key])) throw new Error(`Unexpected change to ${key}`);
}
fs.writeFileSync(path.join(output, "after-cover.json"), JSON.stringify(updated, null, 2));
console.log(JSON.stringify({ status: verifyOnly ? "verified" : "published", postId, coverAsset: asset._id, bodyBlocks: updated.body.length }));
