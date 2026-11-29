// Assembles the deployable site in _site/ (app files, content, icons). Used by vercel.json (Vercel build).
// The store edition (without branded themes) is built by tools/build-store.mjs.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { APP_FILES, APP_DIRS, copyDir } from "./site-files.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "_site");

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const f of APP_FILES) fs.copyFileSync(path.join(root, f), path.join(out, f));
for (const d of APP_DIRS) copyDir(path.join(root, d), path.join(out, d));

console.log("Site assemblé dans _site/.");
