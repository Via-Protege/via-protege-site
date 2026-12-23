// Build-time: write public/qr.svg and public/qr.png for the site's domain (used on business cards).
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";
import { normalizeDomain, parseConfigValue } from "../lib/format.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const config = readFileSync(`${root}site.config.ts`, "utf8");
const domain = normalizeDomain(parseConfigValue(config, "domain")); // throws (fails the build) on an unreadable line

if (!domain) {
  for (const f of ["qr.svg", "qr.png"]) {
    if (existsSync(`${root}public/${f}`)) rmSync(`${root}public/${f}`); // never ship a QR for an old domain
  }
  console.warn("make-qr: site.config.ts has no domain yet; skipping QR code.");
  process.exit(0);
}
const url = `https://${domain}/`;
const opts = { errorCorrectionLevel: "M", margin: 2, color: { dark: "#0D0814ff", light: "#FFFFFFff" } };
writeFileSync(`${root}public/qr.svg`, await QRCode.toString(url, { ...opts, type: "svg" }));
await QRCode.toFile(`${root}public/qr.png`, url, { ...opts, width: 1200 });
console.log(`make-qr: wrote public/qr.svg and public/qr.png for ${url}`);
