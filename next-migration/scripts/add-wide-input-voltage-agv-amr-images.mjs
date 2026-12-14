import { readFileSync } from "node:fs";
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
const slug = "wide-input-voltage-agv-amr";
const postId = `post-${slug}`;
const placements = [
  {
    name: "battery-enclosure",
    anchor: "As a battery discharges, its terminal voltage generally decreases",
    alt: "Enclosed battery pack with carrying handles and multiple electrical connectors",
    caption: "An example of a battery enclosure and its electrical connections."
  },
  {
    name: "power-architecture",
    anchor: "Power branches from the DC bus supply the traction motor driver",
    alt: "AGV power architecture diagram showing the charger, battery, power regulation, motor control, and sensing",
    caption: "Example of how battery power is distributed to motion control, sensors, and communications."
  },
  {
    name: "drive-components",
    anchor: "A driver’s speed, torque, and output power are affected",
    alt: "AGV chassis illustration showing integrated drive wheels, controllers, cabling, and safety scanners",
    caption: "Integrated drive wheels, motion control, cabling, and safety components in an example AGV chassis."
  },
  {
    name: "dc-dc-power-rails",
    anchor: "For example, if the battery voltage varies from 18–30 V",
    alt: "Two examples of distributing power from a 48 V battery to motor drivers and auxiliary loads",
    caption: "Two examples of DC/DC converter and regulator layouts for a 48 V battery system."
  }
];

const post = await client.getDocument(postId);
if (post?.slug?.current !== slug || !Array.isArray(post.body) || !post.heroImage?.asset?._ref) {
  throw new Error("Expected article with a cover");
}
const textOf = (block) => (block.children || []).map((child) => child.text || "").join("");
const prepared = placements.map((placement) => {
  const matches = post.body.filter((block) => textOf(block).startsWith(placement.anchor));
  if (matches.length !== 1) throw new Error(`Expected one anchor for ${placement.name}`);
  const filename = `wide-input-voltage-${placement.name}.webp`;
  const bytes = readFileSync(`content/blog/assets/${filename}`);
  return {
    ...placement,
    key: `${slug}-${placement.name}`,
    anchorKey: matches[0]._key,
    filename,
    bytes,
    sha1: createHash("sha1").update(bytes).digest("hex")
  };
});
await client.create({ _id: `wide-voltage-image-probe-${randomUUID()}`, _type: "tokenCapabilityCheck" }, { dryRun: true });
await client.create({
  _id: `image-${randomUUID().replaceAll("-", "")}-100x100-webp`,
  _type: "sanity.imageAsset",
  originalFilename: "preflight.webp",
  mimeType: "image/webp",
  size: 100
}, { dryRun: true });
await client.patch(postId).ifRevisionId(post._rev).set({ title: post.title }).commit({ dryRun: true });
if (!process.argv.includes("--publish")) {
  console.log(JSON.stringify({ status: "preflight-ok", postId, blocks: post.body.length, images: prepared.length }));
  process.exit(0);
}

const figures = await Promise.all(prepared.map(async (image) => {
  const asset = await client.fetch(
    '*[_type == "sanity.imageAsset" && sha1hash == $sha1][0]{_id,sha1hash}',
    { sha1: image.sha1 }
  ) || await client.assets.upload("image", image.bytes, { filename: image.filename, title: image.alt });
  if (asset.sha1hash !== image.sha1) throw new Error(`Asset checksum mismatch for ${image.name}`);
  const block = {
    _type: "imageWithAlt",
    _key: image.key,
    asset: { _type: "reference", _ref: asset._id },
    alt: image.alt,
    caption: image.caption
  };
  const existing = post.body.find((item) => item._key === block._key);
  if (existing && !isDeepStrictEqual(existing, block)) throw new Error(`Existing figure differs: ${image.name}`);
  return { anchorKey: image.anchorKey, block };
}));
const figureKeys = new Set(figures.map(({ block }) => block._key));
const originalBody = post.body.filter((block) => !figureKeys.has(block._key));
const body = originalBody.flatMap((block) => [
  block,
  ...figures.filter((figure) => figure.anchorKey === block._key).map((figure) => figure.block)
]);
if (!isDeepStrictEqual(body, post.body)) {
  await client.patch(postId).ifRevisionId(post._rev).set({ body }).commit({ dryRun: true });
  await client.patch(postId).ifRevisionId(post._rev).set({ body }).commit();
}
const updated = await client.getDocument(postId);
if (!isDeepStrictEqual(updated.body, body)) throw new Error("Published figures differ from the expected placements");
for (const field of ["heroImage", "seo", "publishedAt", "title", "excerpt", "slug"]) {
  if (!isDeepStrictEqual(updated[field], post[field])) throw new Error(`Unexpected change to ${field}`);
}
console.log(JSON.stringify({
  status: "published",
  postId,
  bodyBlocks: updated.body.length,
  assets: figures.map(({ block }) => block.asset._ref)
}));
