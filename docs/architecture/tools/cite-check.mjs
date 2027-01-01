#!/usr/bin/env node
// Usage: node cite-check.mjs <file.md> [...more]
// Finds citations of the form [R2:S46] and checks each against working-papers/sources.json.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const src = JSON.parse(readFileSync(join(here, '..', 'working-papers', 'sources.json'), 'utf8'));
let bad = 0;
for (const file of process.argv.slice(2)) {
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');
  const seen = new Map(); const unknown = [];
  lines.forEach((l, i) => {
    for (const m of l.matchAll(/\bR([1-8]):([A-Za-z]{1,3}\d{1,3}[a-z]?)\b/g)) {
      const key = `R${m[1]}:${m[2]}`;
      if (src[key]) seen.set(key, (seen.get(key) || 0) + 1); else unknown.push(`${file}:${i + 1}: unknown source ${key}`);
    }
  });
  const st = { FETCHED: 0, SNIPPET: 0, MEMORY: 0 };
  for (const k of seen.keys()) { const s = src[k].status.toUpperCase(); st[s.startsWith('FETCH') ? 'FETCHED' : s.startsWith('MEM') ? 'MEMORY' : 'SNIPPET']++; }
  console.log(`${file}: ${seen.size} distinct sources cited (fetched ${st.FETCHED}, snippet ${st.SNIPPET}, memory ${st.MEMORY}); ${unknown.length} unknown`);
  unknown.forEach(u => console.log('  ' + u)); bad += unknown.length;
}
process.exit(bad ? 1 : 0);
