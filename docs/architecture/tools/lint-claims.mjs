#!/usr/bin/env node
// Usage: node lint-claims.mjs <file.md> [...]
// Flags wording that the study's claims discipline forbids or that needs a human look. Heuristic: prints candidates, decides nothing.
import { readFileSync } from 'node:fs';
const RULES = [
  ['immutable', /\bimmutab(le|ility)\b/i, /(not|never|no|isn't|inaccurate|forbid|avoid|instead of|rather than|word|term|"immutable"|“immutable”|`immutable`|claim|says|language|wording)/i],
  ['guarantee', /\bguarantee[sd]?\b(?!\s+of\s+origin)/i, /(Guarantees? of Origin|not|no |never|cannot|does not|nor|without|"guarantee|forbid|word|wording)/i],
  ['own-certificate', /\bQWATT('s)?\s+(certificates?|RECs?|credits?|tokens?)\b/i, /(not|never|no |legacy|testnet|must not|forbid|reject|Model A|would|if QWATT|calling|called|so-called|"|`)/i],
  ['issue-verb', /\bQWATT\s+(will\s+)?(issues?|issued|mints?|minted|retires?|retired|burns?)\b/i, /(not|never|no |nothing|none|does not|cannot|must not|Model A|would|if )/i],
  ['revenue-grade', /\brevenue[- ]grade\b/i, /(not|never|no |isn't|without|unless|claim|word)/i],
  ['prevents-dc', /\bprevent(s|ing|ion of)?\s+double[- ]counting\b/i, /(within QWATT|inside QWATT|internal|cannot|not|no |does not|other regist|cross-regist|brief|Layer 8|§)/i],
  ['proves', /\bprov(es|e|ing)\s+(that\s+)?(the\s+)?(energy|electricity|generation)\b/i, /(not|cannot|does not|never|no )/i],
  ['marketing', /\b(revolutionar\w*|cutting[- ]edge|world[- ]class|seamless(ly)?|game[- ]chang\w*|state[- ]of[- ]the[- ]art|best[- ]in[- ]class|unparalleled|groundbreaking|disrupt(ive|ion)|next[- ]generation|trustless|unlock(s|ing)?|empower(s|ing)?|supercharg\w*)\b/i, /(no marketing|forbid|word|wording|quote|"|site says|page says|headline|repository|hackathon|legacy)/i],
  ['investment', /\b(token sale|ICO|investors?|return on investment|ROI|price appreciation|yield farming|airdrop)\b/, /(no |not|never|forbid|legacy|hackathon|brief|constraint|reading|misread|securit|CMF|without)/i],
  ['recognised-self', /\bQWATT\s+is\s+(an?\s+)?(accredited|recogni[sz]ed|certified|compliant|approved)\b/i, /(not|never|no )/i],
];
let n = 0;
for (const f of process.argv.slice(2)) {
  let fence = false;
  readFileSync(f, 'utf8').split('\n').forEach((l, i) => {
    if (/^\s*```/.test(l)) { fence = !fence; return; }
    if (fence) return;
    for (const [name, re, ok] of RULES) {
      const m = l.match(re);
      if (!m) continue;
      const lo = Math.max(0, m.index - 110), hi = Math.min(l.length, m.index + m[0].length + 110);
      const ctx = l.slice(lo, hi);
      if (ok.test(ctx)) continue;
      n++;
      console.log(`${f.split('/').pop()}:${i + 1} [${name}] …${ctx.trim()}…`);
    }
  });
}
console.log(`${n} candidate line(s)`);
