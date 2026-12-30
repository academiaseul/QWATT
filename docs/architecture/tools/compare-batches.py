#!/usr/bin/env python3
"""Compare every published batch of a run with its replayed twin, field by field.

The check recorded in doc 02 section 6 (seven-day run, 168 batches). It reads two
directories that each hold a `batches/` folder of batch JSON files and changes nothing.

Usage:
    python3 tools/compare-batches.py <published run dir> <replayed feed dir>

To repeat the check of doc 02:
    git clone --depth 1 https://github.com/academiaseul/qwatt-evidence evidence
    git clone https://github.com/academiaseul/QWATT qwatt && cd qwatt && git checkout 78e8e3c
    node live/run.js --feed ../replay --days 7 --start 2026-11-10T03:00:00Z --seed 20261103 --speed fast \
        --proposer <G...> --verifier <G...> --third <G...> --code-commit <commit>
    python3 docs/architecture/tools/compare-batches.py ../evidence/run ../replay
The three signer keys and the code commit are the values in evidence/run/faults.json.
"""
import collections
import json
import os
import re
import sys

if len(sys.argv) != 3:
    sys.exit(__doc__)
pub, rep = sys.argv[1], sys.argv[2]


def leaves(x, path=''):
    if isinstance(x, dict):
        for k, v in x.items():
            yield from leaves(v, f'{path}.{k}' if path else k)
    elif isinstance(x, list):
        for i, v in enumerate(x):
            yield from leaves(v, f'{path}[{i}]')
    else:
        yield path, x


def generalise(p):
    return re.sub(r'\[\d+\]', '[]', p)


names_pub = sorted(os.listdir(os.path.join(pub, 'batches')))
names_rep = sorted(os.listdir(os.path.join(rep, 'batches')))
print(f'published batches: {len(names_pub)} · replayed batches: {len(names_rep)} · same file names: {names_pub == names_rep}')
if names_pub != names_rep:
    sys.exit('the two directories do not hold the same batch files')

diff_values = collections.Counter()
diff_batches = collections.Counter()
missing = collections.Counter()
skew_pub = collections.Counter()
skew_rep = collections.Counter()
n_values = n_intervals = identical = 0
for name in names_pub:
    a = json.load(open(os.path.join(pub, 'batches', name)))
    b = json.load(open(os.path.join(rep, 'batches', name)))
    la, lb = dict(leaves(a)), dict(leaves(b))
    n_values += len(la)
    n_intervals += len(a.get('intervals', []))
    for ia in a.get('intervals', []):
        skew_pub[ia.get('clock_skew_s')] += 1
    for ib in b.get('intervals', []):
        skew_rep[ib.get('clock_skew_s')] += 1
    seen = set()
    for p in sorted(set(la) | set(lb)):
        if p not in la or p not in lb:
            missing[('only in replay: ' if p not in la else 'only in published: ') + generalise(p)] += 1
            seen.add('missing')
        elif la[p] != lb[p]:
            diff_values[generalise(p)] += 1
            seen.add(generalise(p))
    for g in seen:
        diff_batches[g] += 1
    identical += 0 if seen else 1

print(f'values compared: {n_values} in {len(names_pub)} batches holding {n_intervals} intervals')
print(f'batches identical in every field: {identical}')
print('fields that differ (path: differing values, batches affected):')
for g, c in sorted(diff_values.items(), key=lambda kv: -kv[1]):
    print(f'  {g}: {c} value(s) in {diff_batches[g]} batch(es)')
for g, c in sorted(missing.items()):
    print(f'  {g}: {c}')
print('clock_skew_s, published:', sorted(skew_pub.items()))
print('clock_skew_s, replayed: ', sorted(skew_rep.items()))
