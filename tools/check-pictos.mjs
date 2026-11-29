// Checks that every theme and meta has a well-formed pictogram under 3 KB.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["pictos.js", "content/metas.js"]) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx);
const themes = fs.readdirSync(path.join(root, "content")).filter((f) => f.endsWith(".js") && !["metas.js", "types.js"].includes(f)).map((f) => f.slice(0, -3));
const metas = ctx.window.METAS.map((m) => m.id);
let bad = 0;
const fail = (m) => { console.error("KO " + m); bad++; };
function check(kind, id, svg) {
  if (!svg) return fail(kind + " " + id + ": missing");
  const n = Buffer.byteLength(svg);
  if (n >= 3072) fail(kind + " " + id + ": " + n + " bytes");
  if (!/^<svg [^>]*viewBox="0 0 64 64"[^>]*aria-hidden="true"[^>]*>[\s\S]*<\/svg>$/.test(svg)) fail(kind + " " + id + ": bad wrapper");
  if (/[–—·]/.test(svg) || /<text|<image|<script/.test(svg)) fail(kind + " " + id + ": forbidden content");
  // Tag balance: every open tag closes, self-closing tags excepted.
  const stack = [];
  for (const m of svg.matchAll(/<(\/?)([a-z]+)\b[^>]*?(\/?)>/g)) {
    if (m[3]) continue;
    if (m[1]) { if (stack.pop() !== m[2]) fail(kind + " " + id + ": unbalanced </" + m[2] + ">"); } else stack.push(m[2]);
  }
  if (stack.length) fail(kind + " " + id + ": unclosed " + stack.join(","));
  if ((svg.match(/"/g) || []).length % 2) fail(kind + " " + id + ": odd quotes");
  if (/\d\.\d+\.\d/.test(svg.replace(/d="[^"]*"/g, ""))) fail(kind + " " + id + ": odd number");
}
for (const t of themes) check("theme", t, ctx.window.PICTOS[t]);
for (const m of metas) check("meta", m, ctx.window.PICTOS_META[m]);
for (const k of Object.keys(ctx.window.PICTOS)) if (!themes.includes(k)) fail("extra theme picto " + k);
console.log(themes.length + " themes, " + metas.length + " metas, " + bad + " problem(s)");
process.exit(bad ? 1 : 0);
