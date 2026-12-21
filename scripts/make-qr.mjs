// Build-time: write public/qr.svg and public/qr.png for the site's domain (used on business cards).
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";

const root = fileURLToPath(new URL("..", import.meta.url));
const config = readFileSync(`${root}site.config.ts`, "utf8");
const domain = (config.match(/domain:\s*"([^"]*)"/) || [])[1]?.trim() ?? "";

if (!domain) {
  console.warn("make-qr: site.config.ts has no domain yet; skipping QR code.");
  process.exit(0);
}
const url = `https://${domain}/`;
const opts = { errorCorrectionLevel: "M", margin: 2, color: { dark: "#1C1C1Eff", light: "#FFFFFFff" } };
writeFileSync(`${root}public/qr.svg`, await QRCode.toString(url, { ...opts, type: "svg" }));
await QRCode.toFile(`${root}public/qr.png`, url, { ...opts, width: 1200 });
console.log(`make-qr: wrote public/qr.svg and public/qr.png for ${url}`);
