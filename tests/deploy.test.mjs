// Checks the files that hosting depends on (run after `next build`).
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { normalizeDomain, parseConfigValue } from "../lib/format.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (p) => readFileSync(join(root, p), "utf8");
const domain = normalizeDomain(parseConfigValue(read("site.config.ts"), "domain"));
const PATHS = ["/", "/services/", "/dorothy/", "/about/", "/contact/", "/privacy/"];

test("security headers ship with the site", () => {
  const h = read("out/_headers");
  for (const name of ["Strict-Transport-Security", "Content-Security-Policy", "X-Content-Type-Options", "Referrer-Policy"])
    assert.match(h, new RegExp(`^  ${name}: \\S`, "m"));
});

test("404 page exists for the host to serve", () => assert.ok(existsSync(join(root, "out/404.html"))));

test("deploy config serves the configured domain", { skip: !domain && "domain unset" }, () => {
  assert.ok(read("cloudflare.config.ts").includes(`domains: ["${domain}", "www.${domain}"]`));
});

test("canonical links, robots and sitemap use the https domain", { skip: !domain && "domain unset" }, () => {
  const sitemap = read("out/sitemap.xml");
  assert.equal(sitemap.match(/<loc>/g).length, PATHS.length);
  assert.ok(read("out/robots.txt").includes(`Sitemap: https://${domain}/sitemap.xml`));
  for (const p of PATHS) {
    const url = `https://${domain}${p}`;
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `sitemap: ${url}`);
    const canonical = read(`out${p}index.html`).match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(canonical?.replace(/\/$/, ""), url.replace(/\/$/, ""), `canonical: ${p}`);
  }
});
