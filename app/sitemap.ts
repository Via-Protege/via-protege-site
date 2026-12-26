import type { MetadataRoute } from "next";
import { siteUrl } from "@/site.config";

export const dynamic = "force-static";

const PATHS = ["/", "/services/", "/dorothy/", "/about/", "/contact/", "/privacy/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return siteUrl() ? PATHS.map((p) => ({ url: `${siteUrl()}${p}` })) : [];
}
