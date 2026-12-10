// Builds data/index.json (authors, works, contents) and data/search/<group>.json (word index) from
// data/site.json, data/works.json and the text files data/texts/c<N>.json. Needs Node 18+, no packages.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const nz = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/v/g, "u").replace(/j/g, "i");
const site = read("data/site.json"), works = read("data/works.json");
mkdirSync(join(root, "data/search"), { recursive: true });
const cache = {};
const file = (n) => (cache[n] ??= read(`data/texts/c${n}.json`).u);
for (const g of site.groups) {
  const docs = [], words = new Map();
  for (const ak of g.authors) for (const wid of site.authors[ak].works) {
    const w = works[wid]; if (!w) throw new Error(`unknown work ${wid}`);
    for (const u of w.units) {
      const divs = file(u.f)[u.id]; if (!divs) throw new Error(`unit ${u.id} missing in c${u.f}`);
      const txt = divs.map((d) => [d.t, d.tl, ...(d.en || []).map((b) => b[1]), ...(d.la || []).map((b) => b[1])].filter(Boolean).join(" ")).join(" ");
      const k = docs.length; docs.push([wid, u.id]);
      for (const x of new Set(nz(txt).match(/[a-z0-9]{3,}/g) || [])) { if (!words.has(x)) words.set(x, []); words.get(x).push(k); }
    }
  }
  writeFileSync(join(root, `data/search/${g.id}.json`), JSON.stringify({ d: docs, w: Object.fromEntries(words) }));
}
writeFileSync(join(root, "data/index.json"), JSON.stringify({ groups: site.groups, authors: site.authors, works }));
console.log(`index.json: ${Object.keys(works).length} works, ${Object.keys(site.authors).length} authors`);
