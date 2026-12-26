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
const BANNED = ["enterprise-grade", "military-grade", "hackers are coming", "government-approved", "guaranteed secure", "100% secure"];
// Retired brand names and wording (lowercase). The business is not an LLC.
const RETIRED = ["via protego", "d.o.r.o.t.h.y", "no master but the client", "storm cellar"];

const html = (p) => readFileSync(join(OUT, p), "utf8");
const ENTITIES = { "&#x27;": "'", "&#39;": "'", "&quot;": '"', "&amp;": "&", "&lt;": "<", "&gt;": ">", "&nbsp;": " " };
const text = (h) => h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ")
  .replace(/&#x27;|&#39;|&quot;|&amp;|&lt;|&gt;|&nbsp;/g, (e) => ENTITIES[e]);
const config = readFileSync(join(root, "site.config.ts"), "utf8");
const { parseConfigValue } = await import("../lib/format.mjs");
const emailUnset = parseConfigValue(config, "email") === "";
const domainUnset = parseConfigValue(config, "domain") === "";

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

test("images have alt and decorative svgs are hidden", () => {
  for (const p of PAGES) {
    const h = html(p);
    for (const [tag] of h.matchAll(/<img\b[^>]*>/g)) assert.match(tag, /\balt="[^"]*"/, `${p}: ${tag}`);
    for (const [tag] of h.matchAll(/<svg\b[^>]*>/g)) assert.match(tag, /aria-hidden="true"|role="img"/, `${p}: ${tag}`);
  }
});

test("no banned phrases", () => {
  for (const p of PAGES) {
    const t = text(html(p)).toLowerCase();
    for (const b of BANNED) assert.ok(!t.includes(b), `${p}: contains "${b}"`);
  }
});

test("no retired brand names or LLC", () => {
  for (const p of allHtml()) {
    const t = text(html(p));
    for (const r of RETIRED) assert.ok(!t.toLowerCase().includes(r), `${p}: contains retired name "${r}"`);
    assert.ok(!/\bLLC\b/i.test(t), `${p}: contains "LLC"`);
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

test("contact page shows coming-soon once and no urgent advice when email unset", { skip: !emailUnset && "email is set" }, () => {
  const h = html("contact/index.html");
  assert.equal(text(h).match(/Contact details coming soon/g)?.length, 1);
  assert.ok(!/URGENT/.test(h), "urgent advice needs a way to reach us");
});

test("urgent advice points to bank and 911 first and promises no response time", { skip: emailUnset && "email unset" }, () => {
  const t = text(html("contact/index.html"));
  assert.match(t, /call your bank/i);
  assert.match(t, /911/);
  assert.match(t, /can.t guarantee response times/i);
});

test("dorothy is labelled as in development wherever she appears", () => {
  assert.match(text(html("index.html")), /Meet Dorothy[\s\S]{0,40}(Coming soon|in development)/i);
  const d = text(html("dorothy/index.html"));
  assert.ok(!/she answers/i.test(d), "Dorothy page must not claim she answers today");
});

test("privacy promises respect legal record-keeping", () => {
  const t = text(html("privacy/index.html"));
  assert.match(t, /unless the law requires us to keep it/);
  assert.match(t, /legally required to keep/);
});

test("gold eyebrow is not used on light bands", () => {
  const css = readFileSync(join(root, "app/globals.css"), "utf8");
  assert.match(css, /\.band-white \.eyebrow[^{]*\{[^}]*color:\s*var\(--muted\)/);
  assert.match(css, /:focus-visible\s*\{[^}]*box-shadow:[^}]*var\(--night\)/);
});

test("no prices or invented claims", () => {
  for (const p of PAGES) {
    const t = text(html(p));
    assert.ok(!/\$\s?\d/.test(t), `${p}: contains a price`);
    assert.ok(!/testimonial|trusted by \d|certified/i.test(t), `${p}: unverified claim`);
  }
});

test("qr files match domain state", () => {
  if (!domainUnset) {
    assert.ok(existsSync(join(OUT, "qr.svg")) && existsSync(join(OUT, "qr.png")), "qr files missing");
    return;
  }
  assert.ok(!existsSync(join(OUT, "qr.svg")), "stale qr.svg shipped without a domain");
  const r = spawnSync(process.execPath, [join(root, "scripts/make-qr.mjs")], { encoding: "utf8" });
  assert.equal(r.status, 0);
  assert.match(r.stderr, /no domain yet; skipping/);
});
