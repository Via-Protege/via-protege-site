// Inspects the exported site in out/ (run after `next build`).
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const OUT = join(root, "out");
const PAGES = ["index.html", "services/index.html", "dorothy/index.html", "about/index.html",
  "contact/index.html", "privacy/index.html"];
const BANNED = ["military-grade", "hackers are coming", "government-approved", "guaranteed secure", "100% secure"];

const html = (p) => readFileSync(join(OUT, p), "utf8");
const text = (h) => h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
const config = readFileSync(join(root, "site.config.ts"), "utf8");
const emailUnset = /email:\s*""/.test(config);

function allHtml(dir = OUT) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? allHtml(p) : p.endsWith(".html") ? [relative(OUT, p)] : [];
  });
}

test("every page has unique title and description", () => {
  const titles = new Set();
  for (const p of PAGES) {
    const h = html(p);
    const title = h.match(/<title>([^<]+)<\/title>/)?.[1];
    const desc = h.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title, `${p}: missing <title>`);
    assert.ok(desc && desc.length >= 50, `${p}: missing or short meta description`);
    assert.ok(!titles.has(title), `${p}: duplicate title "${title}"`);
    titles.add(title);
  }
});

test("no broken internal links", () => {
  for (const p of allHtml()) {
    for (const [, href] of html(p).matchAll(/href="(\/[^"#?]*)/g)) {
      if (href.startsWith("/_next/")) continue;
      const target = href.endsWith("/") ? join(OUT, href, "index.html") : join(OUT, href);
      assert.ok(existsSync(target), `${p}: broken link ${href}`);
    }
  }
});

test("all images have alt", () => {
  for (const p of PAGES) {
    for (const [tag] of html(p).matchAll(/<img\b[^>]*>/g)) assert.match(tag, /\balt="[^"]*"/, `${p}: ${tag}`);
  }
});

test("no banned phrases", () => {
  for (const p of PAGES) {
    const t = text(html(p)).toLowerCase();
    for (const b of BANNED) assert.ok(!t.includes(b), `${p}: contains "${b}"`);
  }
});

test("skip link present", () => {
  for (const p of PAGES) assert.match(html(p), /<a class="skip-link" href="#main">/, p);
  assert.match(html("index.html"), /<main id="main">/);
});

test("nav is plain anchor links", () => {
  const nav = html("index.html").match(/<nav aria-label="Main">([\s\S]*?)<\/nav>/)?.[1] ?? "";
  for (const href of ["/services/", "/dorothy/", "/about/", "/contact/"]) {
    assert.ok(nav.includes(`href="${href}"`), `nav missing ${href}`);
  }
  assert.ok(!/<button/.test(nav), "nav must not depend on a JS button");
});

test("no empty mailto anywhere", () => {
  for (const p of allHtml()) assert.ok(!/href="mailto:(\?|")/.test(html(p)), `${p}: empty mailto`);
});

test("contact page shows coming-soon when email unset", { skip: !emailUnset && "email is set" }, () => {
  assert.match(html("contact/index.html"), /Contact details coming soon/);
});

test("no prices or invented claims", () => {
  for (const p of PAGES) {
    const t = text(html(p));
    assert.ok(!/\$\s?\d/.test(t), `${p}: contains a price`);
    assert.ok(!/testimonial|trusted by \d|certified/i.test(t), `${p}: unverified claim`);
  }
});

test("qr script skips when domain unset", () => {
  if (!/domain:\s*""/.test(config)) return;
  const r = spawnSync(process.execPath, [join(root, "scripts/make-qr.mjs")], { encoding: "utf8" });
  assert.equal(r.status, 0);
  assert.match(r.stderr, /no domain yet; skipping/);
});
