#!/usr/bin/env node
// Usage: node id-check.mjs <docs dir>
// Every identifier of a registered series that is used anywhere must be defined in the document that owns the series.
// "Defined" = the identifier appears in the owning document in a heading or as the first cell of a table row (bold or code allowed).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const dir = process.argv[2];
const SERIES = [
  ['AF', /\bAF-(\d{2,3})\b/g, '14'],
  ['ADR', /\bADR-(\d{3})\b/g, '18'],
  ['BL', /\bBL-(\d{3})\b/g, '16'],
  ['CAP', /\bCAP-(\d{2,3})\b/g, '16'],
  ['OQ', /\bOQ-(\d{2,3})\b/g, '17'],
  ['FD', /\bstudy FD-(\d{2})\b/g, '17'],
  ['DEP', /\bDEP-(\d{2})\b/g, '17'],
  ['T', /(?<![A-Za-z0-9-])T-(\d{2})\b/g, '10'],
  ['DQ', /\bDQ-(\d{3})\b/g, '06a'],
  ['SA', /\bSA-(\d{3})\b/g, '06a'],
  ['CH', /\bCH-(\d{2})\b/g, '15'],
  ['EG', /\bEG-(\d{1,2})\b/g, '15'],
];
const files = readdirSync(dir).filter(f => f.endsWith('.md'));
const fileOf = no => files.find(f => f.startsWith(no + '-'));
let bad = 0;
for (const [name, re, owner] of SERIES) {
  const of = fileOf(owner);
  if (!of) { console.log(`${name}: owning doc ${owner} not present; skipped`); continue; }
  const defined = new Set();
  const defRe = new RegExp(re.source.replace(/^\(\?<!\[A-Za-z0-9-\]\)/, '').replace(/^\\b/, ''), '');
  let fence = false;
  for (const l of readFileSync(join(dir, of), 'utf8').split('\n')) {
    if (/^\s*```/.test(l)) { fence = !fence; continue; }
    if (fence) continue;
    let head = null;
    if (/^#{1,6}\s/.test(l)) head = l.replace(/^#{1,6}\s+/, '');
    else if (/^\|/.test(l)) head = l.split('|')[1] || '';
    else if (/^\s*(\*\*|-\s+\*\*|\d+\.\s+\*\*)/.test(l)) head = l.slice(0, 60);
    if (head == null) continue;
    const src = name === 'FD' ? /FD-(\d{2})\b/g : new RegExp(re.source, 'g');
    for (const m of head.slice(0, 80).matchAll(src)) defined.add(m[1]);
  }
  const used = new Map();
  for (const f of files) {
    const text = readFileSync(join(dir, f), 'utf8').split('\n');
    text.forEach((l, i) => { for (const m of l.matchAll(new RegExp(re.source, 'g'))) { if (!defined.has(m[1])) { const k = m[0]; if (!used.has(k)) used.set(k, []); used.get(k).push(`${f.split('-')[0]}:${i + 1}`); } } });
  }
  const miss = [...used.entries()];
  console.log(`${name}: ${defined.size} defined in doc ${owner}; ${miss.length} identifier(s) used but not defined there`);
  for (const [k, where] of miss.slice(0, 40)) console.log(`   ${k}  used at ${where.slice(0, 6).join(', ')}${where.length > 6 ? ` (+${where.length - 6})` : ''}`);
  bad += miss.length;
}
console.log(`${bad} undefined identifier use(s)`);
