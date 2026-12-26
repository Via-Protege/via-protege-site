import { defineConfig } from "cf/config";

// Static site only: `cf deploy ./out` uploads the exported files, no server code.
// Cloudflare creates the DNS records and HTTPS certificates for `domains`.
export default defineConfig({
  worker: {
    name: "via-protege-site",
    compatibilityDate: "2026-12-17",
    assets: { notFoundHandling: "404-page" },
    domains: ["via-protege.com", "www.via-protege.com"],
    workersDev: false,
  },
});
