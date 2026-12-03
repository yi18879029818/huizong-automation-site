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

const output = "D:/BaiduNetdiskDownload/codex-DP-1/ceshistitch/outputs/automatic-replenishment-images";
const specs = [
  {
    file: "warehouse-systems-overview.jpg",
    key: "auto-replenishment-systems-overview",
    anchor: "An automatic replenishment system typically combines inventory management",
    alt: "Illustrated warehouse layout identifying racks, conveyors, ASRS, shuttles, AGVs and mobile robots",
    caption: "A warehouse automation layout showing the equipment that can support replenishment tasks."
  },
  {
    file: "warehouse-forklift-agv.png",
    key: "auto-replenishment-forklift-agv",
    anchor: "The equipment used depends on product dimensions",
    alt: "Illustration of an automated forklift beside pallet racks in a warehouse",
    caption: "Pallet-handling equipment can move replenishment loads between storage and work areas."
  },
  {
    file: "asrs-blue-bins.jpg",
    key: "auto-replenishment-asrs-bins",
    anchor: "In an e-commerce warehouse, fast-moving products are often stored",
    alt: "Automated storage system with rows of blue bins and a central retrieval machine",
    caption: "An AS/RS can hold reserve inventory and retrieve goods for replenishment."
  },
  {
    file: "agv-picking-replenishment.png",
    key: "auto-replenishment-agv-picking",
    anchor: "For example, an AGV transports a pallet of products from reserve storage",
    alt: "Illustration of a pallet-carrying AGV beside warehouse picking shelves",
    caption: "An AGV can bring a pallet from reserve storage to a picking area for restocking."
  }
];

function blockText(block) {
  return (block.children || []).map((child) => child.text || "").join("");
}

const post = await client.fetch('*[_id == "post-automatic-replenishment"][0]');
if (!post || post.slug?.current !== "automatic-replenishment") throw new Error("Target post missing");
if (post.body?.length !== 111) throw new Error("Unexpected source body length");
if (!post.heroImage?.asset?._ref) throw new Error("Existing cover missing");
for (const spec of specs) {
  spec.path = path.join(output, spec.file);
  if (!fs.existsSync(spec.path)) throw new Error(`Missing image: ${spec.path}`);
  const matches = post.body.filter((block) => blockText(block).startsWith(spec.anchor));
  if (matches.length !== 1) throw new Error(`Expected one anchor for ${spec.key}, found ${matches.length}`);
  if (post.body.some((block) => block._key === spec.key)) throw new Error(`Image already inserted: ${spec.key}`);
}

const probeId = `automatic-replenishment-probe-${randomUUID()}`;
await client.create({ _id: probeId, _type: "tokenCapabilityCheck", state: "created" }, { dryRun: true });
await client.patch(post._id).ifRevisionId(post._rev).set({ title: post.title }).commit({ dryRun: true });
await client.create({
  _id: `image-${randomUUID().replaceAll("-", "")}-100x100-jpg`,
  _type: "sanity.imageAsset",
  originalFilename: "capability-check.jpg",
  mimeType: "image/jpeg",
  size: 100
}, { dryRun: true });

if (!process.argv.includes("--publish")) {
  console.log(JSON.stringify({ status: "preflight-ok", postId: post._id, bodyBlocks: post.body.length, imageCount: specs.length }));
  process.exit(0);
}

const assets = [];
for (const spec of specs) {
  const sha1 = createHash("sha1").update(fs.readFileSync(spec.path)).digest("hex");
  let asset = await client.fetch('*[_type == "sanity.imageAsset" && sha1hash == $sha1][0]{_id,sha1hash,url}', { sha1 });
  if (!asset) asset = await client.assets.upload("image", fs.createReadStream(spec.path), { filename: spec.file, title: spec.alt });
  if (asset.sha1hash?.toLowerCase() !== sha1) throw new Error(`Asset checksum mismatch: ${spec.key}`);
  spec.assetId = asset._id;
  assets.push({ key: spec.key, file: spec.file, assetId: asset._id, sha1 });
  fs.writeFileSync(path.join(output, "uploaded-assets.json"), JSON.stringify(assets, null, 2));
}

const body = [];
for (const block of post.body) {
  body.push(block);
  for (const spec of specs) {
    if (blockText(block).startsWith(spec.anchor)) {
      body.push({
        _type: "imageWithAlt",
        _key: spec.key,
        asset: { _type: "reference", _ref: spec.assetId },
        alt: spec.alt,
        caption: spec.caption
      });
    }
  }
}

await client.patch(post._id).ifRevisionId(post._rev).set({ body }).commit({ dryRun: true });
await client.patch(post._id).ifRevisionId(post._rev).set({ body }).commit();
const updated = await client.getDocument(post._id);
if (updated.body?.length !== 115) throw new Error("Unexpected final body length");
if (JSON.stringify(updated.body.filter((block) => !specs.some((spec) => spec.key === block._key))) !== JSON.stringify(post.body)) throw new Error("Original body changed");
if (JSON.stringify(updated.heroImage) !== JSON.stringify(post.heroImage)) throw new Error("Cover changed");
if (updated.publishedAt !== post.publishedAt || JSON.stringify(updated.seo) !== JSON.stringify(post.seo)) throw new Error("Post metadata changed");
const result = { status: "published", postId: post._id, bodyBlocks: updated.body.length, heroAssetId: updated.heroImage.asset._ref, assets };
fs.writeFileSync(path.join(output, "sanity-readback.json"), JSON.stringify(result, null, 2));
console.log(JSON.stringify(result));
