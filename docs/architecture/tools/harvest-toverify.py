#!/usr/bin/env python3
"""Collect, per document, every TO VERIFY section, every "points for other documents" section, and the list of
local TO VERIFY identifiers, so that doc 17 can be checked for completeness.
Usage: harvest-toverify.py <docs dir> <out file>"""
import glob, os, re, sys
D, OUT = sys.argv[1], sys.argv[2]
ID = re.compile(r'\b(?:VA|VB|TV\d{2}[a-z]?|TV)-\d{1,3}[a-z]?\b')
SEC = re.compile(r'^(#{2,4})\s+.*(TO VERIFY|to verify|Points for other documents|could not answer|Open questions|open questions|Unresolved)', re.I)
out = ['# Harvest of TO VERIFY material from the document set', '',
       'Generated mechanically. For each document: the local identifiers found anywhere in it, then the text of its TO VERIFY and related sections.', '']
allids = {}
for f in sorted(glob.glob(os.path.join(D, '*.md'))):
    name = os.path.basename(f)
    if not re.match(r'\d\d[a-z]?-', name) or name[:2] in ('16', '17', '18', '19', '01'):
        continue
    lines = open(f, encoding='utf8').read().split('\n')
    ids = sorted(set(m.group(0) for l in lines for m in ID.finditer(l)), key=lambda s: (re.sub(r'\d+[a-z]?$', '', s), int(re.search(r'(\d+)[a-z]?$', s).group(1))))
    allids[name] = ids
    out += [f'## {name}', '', f'Local identifiers ({len(ids)}): ' + (', '.join(ids) if ids else 'none'), '']
    i, n, found = 0, len(lines), False
    while i < n:
        m = SEC.match(lines[i])
        if m:
            found = True
            level = len(m.group(1))
            j = i + 1
            while j < n and not (re.match(r'^(#{1,6})\s', lines[j]) and len(re.match(r'^(#{1,6})\s', lines[j]).group(1)) <= level):
                j += 1
            out += [f'### from line {i + 1}: {lines[i].lstrip("# ").strip()}', ''] + lines[i + 1:j] + ['']
            i = j
        else:
            i += 1
    if not found:
        hits = [f'- line {k + 1}: {l.strip()[:600]}' for k, l in enumerate(lines) if 'TO VERIFY' in l]
        out += [f'### no TO VERIFY section; {len(hits)} line(s) carry the label', ''] + hits + ['']
out += ['## All local identifiers by document', '']
for name, ids in allids.items():
    out.append(f'- {name}: {len(ids)}')
open(OUT, 'w', encoding='utf8').write('\n'.join(out))
print(OUT, sum(len(v) for v in allids.values()), 'local identifiers;', len('\n'.join(out).split()), 'words')
