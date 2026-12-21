/**
 * Owner details — the only file you need to edit before going live.
 * Leave a value as "" and the site shows "coming soon" instead of a broken link.
 */
export const site = {
  name: "Via Protego",
  legalName: "Via Protego LLC",
  tagline: "The Way of Protection.",
  domain: "", // e.g. "viaprotego.com" (no https://)
  email: "", // e.g. "hello@viaprotego.com"
  phone: "", // optional, e.g. "(509) 555-0123"
  serviceArea: "", // e.g. "Tri-Cities, WA and remote"
};

export function hasContact(): boolean {
  return site.email.trim() !== "";
}
