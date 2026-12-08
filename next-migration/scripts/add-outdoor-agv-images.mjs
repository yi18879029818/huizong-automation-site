import fs from "node:fs";
import path from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import { createClient } from "@sanity/client";

const token = process.env.SANITY_WRITE_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN is required");
const client = createClient({ projectId: "axzpb83z", dataset: "production", apiVersion: "2025-05-23", token, useCdn: false });
const postId = "post-outdoor-agv";
const images = [
  {
    key: "outdoor-agv-forklift-photo",
    file: "content/blog/assets/outdoor-agv-forklift.webp",
    anchor: "Some models can transport pallets along outdoor roads",
    alt: "Autonomous forklift handling a pallet of containers outside an industrial building",
    caption: "An outdoor forklift AGV transports a pallet beside an industrial building."
  },
  {
    key: "outdoor-agv-industrial-transport-photo",
    file: "content/blog/assets/outdoor-agv-industrial-transport.webp",
    anchor: "At an automotive manufacturing plant, for example, tugger AGVs",
    alt: "Tugger AGV pulling industrial trailers along a factory road",
    caption: "A tugger AGV moves trailers between buildings on an industrial site."
  }
];
const textOf = (block) => (block.children || []).map((child) => child.text || "").join("");
const post = await client.getDocument(postId);
if (!post || post.slug?.current !== "outdoor-agv" || post.body?.length < 100) throw new Error("Unexpected target article");
for (const image of images) {
  image.file = path.resolve(image.file);
  if (!fs.existsSync(image.file)) throw new Error(`Missing image: ${image.file}`);
  if (post.body.filter((block) => textOf(block).startsWith(image.anchor)).length !== 1) throw new Error(`Anchor mismatch: ${image.key}`);
}

await client.create({ _id: `outdoor-agv-image-probe-${randomUUID()}`, _type: "tokenCapabilityCheck", state: "created" }, { dryRun: true });
await client.create({ _id: `image-${randomUUID().replaceAll("-", "")}-100x100-webp`, _type: "sanity.imageAsset", originalFilename: "preflight.webp", mimeType: "image/webp", size: 100 }, { dryRun: true });
await client.patch(postId).ifRevisionId(post._rev).set({ title: post.title }).commit({ dryRun: true });
if (!process.argv.includes("--publish")) {
  console.log(JSON.stringify({ status: "preflight-ok", postId, bodyBlocks: post.body.length, imageCount: images.length }));
  process.exit(0);
}

for (const image of images) {
  const sha1 = createHash("sha1").update(fs.readFileSync(image.file)).digest("hex");
  let asset = await client.fetch('*[_type == "sanity.imageAsset" && sha1hash == $sha1][0]{_id,sha1hash,url}', { sha1 });
  if (!asset) asset = await client.assets.upload("image", fs.createReadStream(image.file), { filename: path.basename(image.file), title: image.alt, description: image.caption });
  if (asset.sha1hash?.toLowerCase() !== sha1) throw new Error(`Asset checksum mismatch: ${image.key}`);
  image.assetId = asset._id;
}
const body = [...post.body];
for (const image of images) {
  const existing = body.find((block) => block._key === image.key);
  if (existing) {
    if (existing.asset?._ref !== image.assetId) throw new Error(`Existing image mismatch: ${image.key}`);
    continue;
  }
  const index = body.findIndex((block) => textOf(block).startsWith(image.anchor));
  body.splice(index + 1, 0, { _type: "imageWithAlt", _key: image.key, asset: { _type: "reference", _ref: image.assetId }, alt: image.alt, caption: image.caption });
}
await client.patch(postId).ifRevisionId(post._rev).set({ body }).commit({ dryRun: true });
await client.patch(postId).ifRevisionId(post._rev).set({ body }).commit();
const updated = await client.getDocument(postId);
if (!isDeepStrictEqual(updated.body.filter((block) => !images.some((image) => image.key === block._key)), post.body.filter((block) => !images.some((image) => image.key === block._key)))) throw new Error("Original body changed");
for (const key of Object.keys(post)) {
  if (!["_rev", "_updatedAt", "body"].includes(key) && !isDeepStrictEqual(updated[key], post[key])) throw new Error(`Unexpected change to ${key}`);
}
for (const image of images) if (updated.body.find((block) => block._key === image.key)?.asset?._ref !== image.assetId) throw new Error(`Readback mismatch: ${image.key}`);
console.log(JSON.stringify({ status: "published", postId, bodyBlocks: updated.body.length, assets: images.map(({ key, assetId }) => ({ key, assetId })) }));
