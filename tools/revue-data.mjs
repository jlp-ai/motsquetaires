// Exports every error sentence to revue/data.json for the review page (revue/index.html).
// Stable id per sentence = short hash of its text, so comments survive edits to other sentences.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { loadContent, root } from "./content.mjs";

const { themes, metas } = loadContent("perso");
const reviewed = new Set(fs.existsSync(path.join(root, "revue/deja-revues.json")) ? JSON.parse(fs.readFileSync(path.join(root, "revue/deja-revues.json"), "utf8")) : []);
const metaOf = {};
for (const m of metas) for (const t of m.themes) metaOf[t] = m;
const out = { generated: new Date().toISOString().slice(0, 10), themes: [] };
for (const [id, t] of Object.entries(themes)) {
  const items = (t.erreurs || []).map((e) => {
    const faults = e.faults || [{ wrong: e.wrong, right: e.right, rule: e.rule, type: e.type }];
    return {
      id: crypto.createHash("sha1").update(e.text).digest("hex").slice(0, 8),
      level: e.level, type: e.type || (e.faults ? "multi" : ""), text: e.text,
      faults: faults.map((f) => ({ wrong: f.wrong, right: f.right, rule: f.rule }))
    };
  });
  const m = metaOf[id];
  items.splice(0, items.length, ...items.filter((i) => !reviewed.has(i.id)));
  if (!items.length) continue;
  out.themes.push({ id, name: t.name, emoji: t.emoji, meta: m ? m.name : "Autres", items });
}
fs.writeFileSync(path.join(root, "revue/data.json"), JSON.stringify(out));
console.log(out.themes.length + " thèmes, " + out.themes.reduce((n, t) => n + t.items.length, 0) + " phrases");
