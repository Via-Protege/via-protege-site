import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizeDomain, parseConfigValue, telHref } from "../lib/format.mjs";

test("normalizeDomain strips scheme, slashes and spaces", () => {
  assert.equal(normalizeDomain(" https://StormCellarSecurity.com/ "), "stormcellarsecurity.com");
  assert.equal(normalizeDomain("http://www.stormcellarsecurity.com"), "www.stormcellarsecurity.com");
  assert.equal(normalizeDomain(""), "");
});

test("parseConfigValue accepts double, single and backtick quotes", () => {
  for (const q of ['"', "'", "`"]) {
    assert.equal(parseConfigValue(`  domain: ${q}stormcellarsecurity.com${q}, // note`, "domain"), "stormcellarsecurity.com");
  }
  assert.equal(parseConfigValue('domain: "",', "domain"), "");
});

test("parseConfigValue throws when the line exists but cannot be read", () => {
  assert.throws(() => parseConfigValue("domain: stormcellarsecurity.com,", "domain"), /domain/);
});

test("telHref adds +1 to 10-digit US numbers", () => {
  assert.equal(telHref("(509) 555-0123"), "tel:+15095550123");
  assert.equal(telHref("+44 20 7946 0958"), "tel:+442079460958");
  assert.equal(telHref("1-509-555-0123"), "tel:+15095550123");
});
