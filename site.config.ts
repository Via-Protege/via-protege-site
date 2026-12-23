import { normalizeDomain } from "./lib/format.mjs";

/**
 * Owner details — the only file you need to edit before going live.
 * Leave a value as "" and the site shows "coming soon" instead of a broken link.
 */
export const site = {
  name: "Via-Protege",
  legalName: "Via-Protege",
  tagline: "We Are The Path.",
  domain: "", // e.g. "your-domain.com" (no https://)
  email: "", // e.g. "hello@your-domain.com"
  phone: "", // optional, e.g. "(509) 555-0123"
  serviceArea: "", // e.g. "Tri-Cities, WA and remote"
};

/** "https://your-domain.com" once a domain is set, otherwise "". */
export function siteUrl(): string {
  const d = normalizeDomain(site.domain);
  return d ? `https://${d}` : "";
}

export function hasContact(): boolean {
  return site.email.trim() !== "";
}
