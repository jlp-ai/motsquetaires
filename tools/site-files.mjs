// Files copied by both builds (web site and store edition). Folders are copied recursively.
export const APP_FILES = ["index.html", "style.css", "app.js", "names.js", "config.js", "progress.js", "pictos.js", "manifest.webmanifest", "sw.js", "offline.html", "privacy.html", "mentions.html"];
export const APP_DIRS = ["content", "icons", "fonts"];

// Manual recursive copy (fs.cpSync misbehaves on some synced folders).
import fs from "node:fs";
import path from "node:path";
export function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, e.name), b = path.join(to, e.name);
    if (e.isDirectory()) copyDir(a, b); else fs.copyFileSync(a, b);
  }
}
