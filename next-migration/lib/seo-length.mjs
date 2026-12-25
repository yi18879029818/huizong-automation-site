export function compactSeoText(value, limit, { title = false } = {}) {
  if (typeof value !== "string" || value.length <= limit) return value;
  const text = value.replace(/\s+/g, " ").trim();
  if (text.length <= limit) return text;
  const within = text.slice(0, limit);
  const minimum = Math.floor(limit * 0.64);
  const punctuation = title ? /[:：|–—]\s*/g : /[.!?。！？](?=\s|$)/g;
  const matches = [...within.matchAll(punctuation)];
  const split = matches.reverse().find(match => match.index >= minimum);
  if (split) return within.slice(0, split.index + (title ? 0 : split[0].length)).trim();
  const boundary = within.lastIndexOf(" ");
  const cut = (boundary >= minimum ? within.slice(0, boundary) : within.slice(0, limit - 1)).trim();
  return cut.replace(/[,:;\-–—\s]+$/, "") + "…";
}
