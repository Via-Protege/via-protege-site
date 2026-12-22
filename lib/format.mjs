// Shared by the site (TypeScript), the QR build script and the tests.

/** "https://StormCellarSecurity.com/" -> "stormcellarsecurity.com" */
export function normalizeDomain(value) {
  return String(value ?? "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/+$/, "");
}

/** Read `key: "value"` from site.config.ts text; quotes may be ", ' or `. Throws if the line can't be read. */
export function parseConfigValue(configText, key) {
  const line = configText.split("\n").find((l) => new RegExp(`^\\s*${key}\\s*:`).test(l));
  if (line === undefined) return "";
  const m = line.match(new RegExp(`^\\s*${key}\\s*:\\s*(["'\`])(.*?)\\1`));
  if (!m) throw new Error(`site.config.ts: can't read the ${key} line. Put the value in quotes, e.g. ${key}: "..."`);
  return m[2].trim();
}

/** "(509) 555-0123" -> "tel:+15095550123" */
export function telHref(phone) {
  const raw = String(phone ?? "").trim();
  const digits = raw.replace(/\D/g, "");
  if (raw.startsWith("+")) return `tel:+${digits}`;
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`;
  return `tel:${digits}`;
}
