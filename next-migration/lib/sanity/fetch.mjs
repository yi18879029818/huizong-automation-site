import { previewClient, sanityClient } from "./client.mjs";
import { isSanityConfigured } from "./env.mjs";

const smallReads = new Map();
const maxEntries = 24;

export async function sanityFetch({ query, params = {}, preview = false, cacheTtlMs = 0, allowFallback = false }) {
  if (!isSanityConfigured() || !query) return null;

  const client = preview ? previewClient : sanityClient;
  const key = !preview && cacheTtlMs > 0 ? JSON.stringify([query, params]) : null;
  const previous = key ? smallReads.get(key) : null;
  if (previous && Date.now() < previous.expires) return previous.value;

  try {
    const value = await client.fetch(query, params);
    if (key) {
      smallReads.delete(key);
      smallReads.set(key, { value, expires: Date.now() + cacheTtlMs });
      if (smallReads.size > maxEntries) smallReads.delete(smallReads.keys().next().value);
    }
    return value;
  } catch (error) {
    if (previous && Date.now() < previous.expires + 60000) return previous.value;
    if (allowFallback) return null;
    throw error;
  }
}
