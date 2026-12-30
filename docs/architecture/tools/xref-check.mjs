#!/usr/bin/env node
// Usage: node xref-check.mjs <docs dir>
// Checks references of the form "doc 06 §4.2" (also "doc 06a §5", "doc 08 §B.4", "docs 06 §5.2 and 08 §C.3" is NOT parsed).
// A reference passes when the target file exists and has a heading whose number starts with the cited number.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const dir = process.argv[2];
const files = readdirSync(dir).filter(f => /^\d\d[a-z]?-.*\.md$/.test(f));
const byNo = {};
for (const f of files) byNo[f.match(/^(\d\d[a-z]?)-/)[1]] = f;
const heads = {};
for (const [no, f] of Object.entries(byNo)) {
  const set = new Set();
  let fence = false;
  for (const l of readFileSync(join(dir, f), 'utf8').split('\n')) {
    if (/^\s*```/.test(l)) { fence = !fence; continue; }
    if (fence) continue;
    const m = l.match(/^#{1,6}\s+(.*)$/);
    if (!m) continue;
    const t = m[1].trim();
    // "4.2 Title", "4. Title", "A.3 Title", "Part A · ...", "§4.2", "Annex B"
    let k = t.match(/^§?\s*((?:[A-Z]\.)?\d+(?:\.\d+)*)\.?(?:\s|$)/);
    if (k) set.add(k[1]);
    k = t.match(/^(?:Part|Annex|Appendix)\s+([A-Z])\b/);
    if (k) set.add(k[1]);
    k = t.match(/^([A-Z])\.\s/);
    if (k) set.add(k[1]);
  }
  heads[no] = set;
}
let bad = 0, total = 0;
const re = /\bdocs?\s+(\d\d[a-z]?)\s*,?\s*(?:§|section\s+|sections\s+|§§\s*)\s*((?:[A-Z]\.?)?\d+(?:\.\d+)*|[A-Z])\b/g;
for (const f of readdirSync(dir).filter(f => f.endsWith('.md'))) {
  const lines = readFileSync(join(dir, f), 'utf8').split('\n');
  lines.forEach((l, i) => {
    for (const m of l.matchAll(re)) {
      total++;
      const no = m[1]; let sec = m[2].replace(/^([A-Z])(\d)/, '$1.$2');
      if (!byNo[no]) { console.log(`${f}:${i + 1}: doc ${no} does not exist  ← "${m[0]}"`); bad++; continue; }
      const H = heads[no];
      const ok = H.has(sec) || [...H].some(h => h.startsWith(sec + '.')) || (sec.includes('.') === false && H.has(sec));
      if (!ok) { console.log(`${f}:${i + 1}: doc ${no} has no section ${sec}  ← "${m[0]}"`); bad++; }
    }
  });
}
console.log(`${total} cross-reference(s) checked, ${bad} unresolved`);
process.exit(0);
