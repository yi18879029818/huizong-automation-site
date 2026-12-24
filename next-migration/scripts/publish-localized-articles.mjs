import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { createClient } from "@sanity/client";

const languages = ["de", "es", "fr"];
const textFields = new Set(["text", "title", "alt", "caption", "headers", "rows"]);
const bundlePath = process.argv.slice(2).find((arg) => !arg.startsWith("--"));
const publish = process.argv.includes("--publish");
if (!bundlePath || !process.env.SANITY_WRITE_TOKEN) {
  throw new Error("Set SANITY_WRITE_TOKEN and run publish-localized-articles.mjs <bundle.json> [--publish]");
}
const bundles = JSON.parse(readFileSync(bundlePath, "utf8"));
if (!Array.isArray(bundles) || !bundles.length) throw new Error("The bundle must contain at least one article");

const client = createClient({
  projectId: "axzpb83z",
  dataset: "production",
  apiVersion: "2025-05-23",
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
  perspective: "raw",
  timeout: 35000,
});

function shape(value, field) {
  if (typeof value === "string" && textFields.has(field)) return Boolean(value.trim());
  if (Array.isArray(value)) return value.map((item) => shape(item, field));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item, key)]));
  }
  return value;
}

function storedContent(value) {
  const { _rev, _createdAt, _updatedAt, ...fields } = value;
  return fields;
}

const validated = new Set();
for (const bundle of bundles) {
  const { source, translations, createSource = false } = bundle;
  const slug = source?.slug?.current;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug || "") || source._type !== "post" ||
      !source._id || !source.title || !source.body?.length || validated.has(slug)) {
    throw new Error("Invalid or duplicate English article " + (slug || ""));
  }
  validated.add(slug);
  if (!isDeepStrictEqual(translations.map((item) => item.locale).sort(), languages)) {
    throw new Error(slug + " requires exactly one French, German and Spanish translation");
  }
  const sourceBodyShape = shape(source.body);
  for (const item of translations) {
    const canonical = "https://www.coolyne.com/" + item.locale + "/blog/" + slug;
    if (!item.title?.trim() || !item.excerpt?.trim() || !item.seo?.title?.trim() ||
        !item.seo?.description?.trim() || item.seo.canonicalUrl !== canonical ||
        !isDeepStrictEqual(shape(item.body), sourceBodyShape)) {
      throw new Error(slug + " has incomplete content, different body structure, or an invalid canonical in " + item.locale);
    }
  }

  const current = await client.fetch(
    '{"source":*[_type=="post" && !(_id in path("drafts.**")) && slug.current==$slug][0], "translations":*[_type=="postTranslation" && source._ref in [$sourceId, "drafts."+$sourceId]]}',
    { slug, sourceId: source._id }
  );
  if (current.source && (current.source._id !== source._id ||
      (createSource ? !isDeepStrictEqual(storedContent(current.source), storedContent(source)) : current.source._rev !== source._rev))) {
    throw new Error(slug + " English source changed or is associated with a different document");
  }
  if (!current.source && !createSource) throw new Error(slug + " English source is missing");

  let mutationCount = 0;
  const transaction = client.transaction();
  if (!current.source) {
    transaction.create(storedContent(source));
    mutationCount++;
  }
  const expected = translations.map((item) => {
    const doc = {
      ...item,
      _id: "translation-" + source._id + "-" + item.locale,
      _type: "postTranslation",
      source: { _type: "reference", _ref: source._id },
      status: "published",
      ...(current.source?._rev ? { sourceRevision: current.source._rev } : {}),
    };
    const matches = current.translations.filter((old) => old.locale === item.locale);
    if (!matches.length) {
      transaction.create(doc);
      mutationCount++;
    } else {
      const previous = storedContent(matches[0]);
      if (matches.length === 1 && createSource && !previous.sourceRevision &&
          isDeepStrictEqual({ ...previous, sourceRevision: doc.sourceRevision }, doc)) {
        transaction.patch(doc._id, { ifRevisionID: matches[0]._rev, set: { sourceRevision: doc.sourceRevision } });
        mutationCount++;
      } else if (matches.length !== 1 || !isDeepStrictEqual(previous, doc)) {
        throw new Error(slug + " already has a different " + item.locale + " translation");
      }
    }
    return doc;
  });
  if (mutationCount > 0) {
    await transaction.commit({ dryRun: true, visibility: "sync" });
    if (publish) await transaction.commit({ visibility: "sync" });
  }
  if (publish) {
    const publishedSource = await client.getDocument(source._id);
    if (!publishedSource?._rev) throw new Error(slug + " was not readable after publishing");
    if (!current.source) {
      const revisionUpdate = client.transaction();
      for (const doc of expected) {
        revisionUpdate.patch(doc._id, { set: { sourceRevision: publishedSource._rev } });
      }
      await revisionUpdate.commit({ visibility: "sync" });
      for (const doc of expected) doc.sourceRevision = publishedSource._rev;
    } else if (publishedSource._rev !== current.source._rev) {
      throw new Error(slug + " English source changed during publication");
    }
    const published = await client.getDocuments(expected.map((doc) => doc._id));
    for (const [index, doc] of published.entries()) {
      if (!doc || !isDeepStrictEqual(storedContent(doc), expected[index])) {
        throw new Error(slug + " readback failed for " + expected[index].locale);
      }
    }
  }
  console.log(JSON.stringify({ slug, status: publish ? "published" : "preflight-ok", languages: 3, createdSource: !current.source }));
}
