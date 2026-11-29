// Renders the source images for Android adaptive icons (@capacitor/assets) from icons/icon.svg into assets/.
//   icon-only.png        1024 x 1024, the full icon (legacy launchers)
//   icon-foreground.png  1024 x 1024, transparent, motif scaled to 70 % (adaptive safe zone)
//   icon-background.png  1024 x 1024, flat night blue
// Needs Playwright with Chromium (preinstalled in the cloud sessions; otherwise `npm i -D playwright`).
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = createRequire(import.meta.url)("playwright");
const svg = fs.readFileSync(path.join(root, "icons/icon.svg"), "utf8");
const BG = "#1f2f52";
const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
const motif = inner.replace(/<rect width="512" height="512" fill="#1f2f52"\/>/, "");
if (motif === inner) throw new Error("fond de icon.svg introuvable : adapter tools/make-icons.mjs");

const frame = (body, bg) =>
  `<html><body style="margin:0;background:${bg}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1024" height="1024">${body}</svg></body></html>`;
const pages = {
  "icon-only.png": [frame(inner, BG), false],
  "icon-foreground.png": [frame(`<g transform="translate(76.8 76.8) scale(.7)">${motif}</g>`, "transparent"), true],
  "icon-background.png": [frame("", BG), false],
};

fs.mkdirSync(path.join(root, "assets"), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
for (const [name, [html, transparent]] of Object.entries(pages)) {
  await page.setContent(html);
  await page.screenshot({ path: path.join(root, "assets", name), omitBackground: transparent });
  console.log("assets/" + name);
}
await browser.close();
