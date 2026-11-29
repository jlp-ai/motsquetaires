// Variety check: a proper noun (or place) repeated in too many sentences of one theme makes the theme monotonous.
// Reports, per theme, the capitalised words (not at sentence start) present in more than MAX of its sentences.
import { loadContent } from "./content.mjs";
const MAX = Number(process.env.VARIETE_MAX || 0.3);
const { themes } = loadContent("perso");
let bad = 0;
for (const [id, t] of Object.entries(themes)) {
  const items = t.erreurs || [];
  const count = {};
  for (const it of items) {
    const seen = new Set();
    const words = it.text.split(/\s+/);
    words.forEach((w, i) => {
      const clean = w.replace(/^[«"'(]+|[»"').,;:!?]+$/g, "").replace(/^[dl]['’]/i, "");
      if (i > 0 && /^[A-ZÉÈÀÂÎÔÛ][\p{L}-]+$/u.test(clean) && !/[.!?]$/.test(words[i - 1])) seen.add(clean);
    });
    seen.forEach((w) => (count[w] = (count[w] || 0) + 1));
  }
  const over = Object.entries(count).filter(([, n]) => n / items.length > MAX).sort((a, b) => b[1] - a[1]);
  if (over.length) { bad++; console.log(id.padEnd(18), over.map(([w, n]) => w + " " + Math.round((100 * n) / items.length) + "%").join(", ")); }
}
console.log(bad + " thème(s) avec un nom propre répété dans plus de " + Math.round(MAX * 100) + " % des phrases");
