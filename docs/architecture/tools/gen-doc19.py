#!/usr/bin/env python3
"""Generate docs/architecture/19-references-and-source-verification-register.md.

Inputs:
  <docs dir>/working-papers/sources.json          consolidated source register (one entry per source)
  <docs dir>/working-papers/r?-*.verify.md        fact-check tables of the eight research streams
  <docs dir>/*.md                                 the study documents (scanned for [R<n>:<ID>] citations)

Every count in the output is computed here; none is typed by hand.
Usage: python3 tools/gen-doc19.py <docs dir> [output file]      (from docs/architecture: python3 tools/gen-doc19.py .)
"""
import collections
import glob
import json
import os
import re
import sys

D = sys.argv[1]
S = os.path.join(D, 'working-papers')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(D, '19-references-and-source-verification-register.md')
WP = 'working-papers'

STREAMS = {
    'R1': ('Chilean electricity market, institutions and law (generation classes, quota, net billing, personal data)', 'r1-chile-market'),
    'R2': ('RENOVA, I-REC(E) in Chile, and certificate mechanisms in Latin America', 'r2-renova-irec-latam'),
    'R3': ('International attribute-tracking schemes (I-TRACK, I-REC(E), EECS and Guarantees of Origin, REGOs, US RECs and tracking systems)', 'r3-certificates-international'),
    'R4': ('GHG Protocol, ISO standards on quantification, verification and claims, EnergyTag, buyer-side criteria', 'r4-ghg-iso-energytag'),
    'R5': ('Metering, accuracy classes, calibration, data protocols and time synchronisation', 'r5-metering-standards'),
    'R6': ('Emission factors for Chile and factor methodology', 'r6-emission-factors'),
    'R7': ('Stellar and Soroban: protocol facts, state archival, events, time-stamping', 'r7-stellar-soroban'),
    'R8': ('Registries, interoperability and prior art in energy-attribute and evidence platforms', 'r8-registries-prior-art'),
}

CITE = re.compile(r'\bR([1-8]):([A-Za-z]{1,3}\d{1,3}[a-z]?)\b')


def status_class(st):
    st = st.strip().upper()
    for k in ('FETCHED', 'SNIPPET', 'MEMORY'):
        if st.startswith(k):
            return k
    raise SystemExit('unclassifiable status: ' + st)


def esc(t):
    # Stellar Core Advancement Proposals are written in the four-digit form of the Stellar documentation (CAP-0062),
    # which also keeps them apart from the capability series CAP-nn of doc 16.
    return re.sub(r'\bCAP-(\d{2})\b', r'CAP-00\1', str(t)).replace('|', '\\|').replace('\n', ' ').strip()


def url_cell(u):
    parts = [p.strip() for p in re.split(r'\s*;\s+', u.strip())]
    out = []
    for p in parts:
        if p.startswith('http'):
            out.append('<' + p.replace(' ', '%20') + '>')
        elif p.startswith(('QWATT:', 'soroban:')):
            out.append('`' + p + '`')
        elif p.startswith('study-workspace/'):
            out.append('working note of this study, not published (its content is carried in doc 02)')
        else:
            out.append(esc(p))
    return ' ; '.join(out)


def sort_key(sid):
    m = re.match(r'([A-Za-z]+)(\d+)([a-z]?)', sid)
    return (m.group(1), int(m.group(2)), m.group(3)) if m else (sid, 0, '')


src = {k: v for k, v in json.load(open(os.path.join(S, 'sources.json'), encoding='utf8')).items() if not k.endswith('_note')}

# ---- citations in the document set ------------------------------------------------
cited = collections.defaultdict(set)
doc_files = sorted(f for f in glob.glob(os.path.join(D, '*.md'))
                   if not os.path.basename(f).startswith('19-'))
for f in doc_files:
    name = os.path.basename(f)
    m = re.match(r'(\d\d[a-z]?)-', name)
    label = m.group(1) if m else name.replace('.md', '')
    for mm in CITE.finditer(open(f, encoding='utf8').read()):
        key = f'R{mm.group(1)}:{mm.group(2)}'
        if key in src:
            cited[key].add(label)

# ---- counts ------------------------------------------------------------------------
tot = collections.Counter()
per = {s: collections.Counter() for s in STREAMS}
for k, v in src.items():
    c = status_class(v['status'])
    tot[c] += 1
    per[v['stream']][c] += 1
    per[v['stream']]['all'] += 1
    if k in cited:
        per[v['stream']]['cited'] += 1
        tot['cited'] += 1
        tot['cited_' + c] += 1
N = len(src)

def host_set(u):
    return {m.group(1).lower().removeprefix('www.') for m in re.finditer(r'https?://([^/\s;]+)', u)}


# Publishers whose own texts the decisions of the study depend on, by the host of their sites.
NAMED = [
    ('I-TRACK Foundation', ('trackingstandard.org', 'irecstandard.org')),
    ('Evident / Xpansiv (registry operator)', ('xpansiv.com', 'evident.global', 'evident.app')),
    ('SCX, reported I-REC(E) Issuer for Chile', ('scx.cl',)),
    ('Coordinador Eléctrico Nacional', ('coordinador.cl',)),
    ('Comisión Nacional de Energía', ('cne.cl',)),
    ('Superintendencia de Electricidad y Combustibles', ('sec.cl',)),
    ('Ministerio de Energía', ('energia.gob.cl',)),
    ('Diario Oficial', ('diariooficial.interior.gob.cl',)),
    ('GHG Protocol', ('ghgprotocol.org',)),
    ('ISO', ('iso.org',)),
    ('IEC', ('iec.ch',)),
    ('EnergyTag', ('energytag.org',)),
    ('AIB', ('aib-net.org',)),
]


def under(h, roots):
    return any(h == r or h.endswith('.' + r) for r in roots)


named_rows = []
for label, roots in NAMED:
    c = collections.Counter()
    for k, v in src.items():
        if any(under(h, roots) for h in host_set(v['url'])):
            c[status_class(v['status'])] += 1
    named_rows.append((label, ', '.join('`' + r + '`' for r in roots), c))
named_fetched = sum(c['FETCHED'] for _, _, c in named_rows)

comp = collections.Counter()
for k, v in src.items():
    if status_class(v['status']) != 'FETCHED':
        continue
    u, hs = v['url'], host_set(v['url'])
    if not hs and (u.startswith(('QWATT:', 'soroban:', 'study-workspace/', 'local:'))):
        comp['own'] += 1
    elif v['stream'] == 'R7':
        comp['stellar'] += 1
    elif any(under(h, ('bcn.cl', 'cmfchile.cl')) for h in hs):
        comp['official_cl'] += 1
    else:
        comp['other'] += 1
        comp['other_mirror'] += 1 if 'mirror' in v['status'].lower() else 0
assert sum(comp[x] for x in ('own', 'stellar', 'official_cl', 'other')) == tot['FETCHED']

hosts = collections.Counter()
for k, v in src.items():
    if status_class(v['status']) == 'SNIPPET':
        hs = {m.group(1).lower().removeprefix('www.') for m in re.finditer(r'https?://([^/\s;]+)', v['url'])}
        for h in hs:
            hosts[h] += 1


# ---- fact-check tables -------------------------------------------------------------
def split_row(line):
    return [c.strip() for c in re.split(r'(?<!\\)\|', line.rstrip('\n'))[1:-1]]


def abridge(t, n):
    t = re.sub(r'\s+', ' ', t.replace('<br>', ' ').replace('<br/>', ' ')).strip()
    if len(t) <= n:
        return t
    cut = t[:n].rsplit(' ', 1)[0]
    return cut + ' […]'


def verdict_class(v):
    w = re.split(r'[ (]', v.strip())[0].upper()
    return w if w in ('CONFIRMED', 'CORRECTED', 'UNVERIFIABLE') else 'OTHER'


checks = {}
for s, (_, stem) in STREAMS.items():
    rows, hdr, in_tab = [], None, False
    for line in open(os.path.join(S, stem + '.verify.md'), encoding='utf8'):
        if line.startswith('|'):
            c = split_row(line)
            if c and c[0] == '#':
                hdr, in_tab = c, True
                continue
            if set(''.join(c)) <= set('-: '):
                continue
            if in_tab and len(c) == len(hdr) == 6:
                rows.append(c)
        else:
            in_tab = False
    checks[s] = rows
vc = {s: collections.Counter(verdict_class(r[2]) for r in rows) for s, rows in checks.items()}
# For each row: did the check itself open a text ("FETCHED" appears in its retrieval-status cell) or rest on search summaries only?
vread = {s: collections.Counter((verdict_class(r[2]), 'read' if 'FETCHED' in r[4].upper() else 'summary') for r in rows) for s, rows in checks.items()}
vread_tot = collections.Counter()
for s in vread:
    vread_tot.update(vread[s])
vtot = collections.Counter()
for s in vc:
    vtot.update(vc[s])
NCHK = sum(len(r) for r in checks.values())

# ---- write ---------------------------------------------------------------------------
o = []
w = o.append
w('# 19 · References and Source Verification Register')
w('')
w('| | |')
w('|---|---|')
w('| Document type | Register |')
w('| Status | Draft for founder review. Not implemented unless a row says so. |')
w('| Study date | 2026-12-30 |')
w('| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |')
w('| Supersession | Not applicable (register). The tables in sections 2, 4 and 5 are generated from the study\'s source register and fact-check tables; see section 1.4. |')
w('| Authorship | Drafted by an AI system on the founders\' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |')
w('')
w('## 1. How to read this register')
w('')
w('### 1.1 Citation form')
w('')
w('The documents of this study cite external sources as `[R<n>:<ID>]`. `R<n>` is one of eight research streams (section 3). `<ID>` is the identifier the stream gave the source in its own register. Section 5 lists every registered source under that key. Statements about the two repositories are cited as `QWATT:path:line` or `soroban:path:line` at the basis commits and are not listed here; section 6 describes that evidence.')
w('')
w('### 1.2 Retrieval status')
w('')
w('Every source carries the status under which the study saw it. The status is part of the evidence, not a formality.')
w('')
w('| Status | Meaning | How far it can be relied on |')
w('|---|---|---|')
w('| `FETCHED` | The document or page was retrieved and read in the study environment. A qualifier follows where the copy was not the publisher\'s own: a third-party mirror, a third-party repository, a local file, a data service behind the page. | The text was read. A mirror is not an official text and can be out of date or incomplete; the qualifier says so. Section 2.1 shows what the fetched sources actually are. |')
w('| `SNIPPET` | Only the summary that a web-search tool returned for the page was seen. The page itself was not opened. | Low. The summary is text written by the search tool, not an extract of the page: numbers, dates and wording in it, including words it shows in quotation marks, can be wrong, and nothing in it was read at the source. Every decision-relevant fact at this level is marked TO VERIFY in the documents. |')
w('| `MEMORY` | No retrieval. The statement was recalled by the AI system that carried out the research. | Lowest. Used only for background and always marked TO VERIFY. |')
w('')
w('### 1.3 Dates')
w('')
w('"Publication date" is the date the research stream recorded for the source: a publication, signature, release or version date, or a remark such as `TO VERIFY`, `undated` or `branch head` where no date was established. It is reproduced as recorded. "Verified" is the date on which the study last saw the source at the stated retrieval status; `not verified` means it was never retrieved.')
w('')
w('### 1.4 How this file was produced')
w('')
w('This file is generated by `tools/gen-doc19.py` from two inputs: the consolidated source register of the study (`' + WP + '/sources.json`, one entry per source, taken from the registers of the eight research streams) and the fact-check tables of the eight streams. The "Cited in" column is computed by scanning the documents of this folder for citation keys. No count in this file is typed by hand. The research working papers and their fact-check files are kept, unedited, under `' + WP + '/` (section 3).')
w('')
w('### 1.5 Who did the research and the checking')
w('')
w('The research, the fact-check of the research and the documents of this study were produced by an AI system working from the two repositories and from web search, on the founders\' brief. The eight research streams and their fact-checks were separate passes of that same process, under the same access limits. Words such as "researcher", "reviewer" and "fact-check" in this folder describe those passes. No person outside QWATT has reviewed the research or this register. A fact-check by the same kind of process that did the research can share its blind spots; only reading the sources at the publisher, by someone who did not write the research, removes that risk.')
w('')
w('## 2. Limits of the evidence')
w('')
w('### 2.1 Numbers')
w('')
w(f'The study registered {N} sources: {tot["FETCHED"]} fetched, {tot["SNIPPET"]} seen only as search-tool summaries, {tot["MEMORY"]} from memory. {tot["cited"]} of them are cited in documents 01 to 18 ({tot["cited_FETCHED"]} fetched, {tot["cited_SNIPPET"]} snippet-level, {tot["cited_MEMORY"]} from memory).')
w('')
w('| Stream | Registered | Fetched | Snippet | Memory | Cited in docs 01 to 18 |')
w('|---|---|---|---|---|---|')
for s in STREAMS:
    p = per[s]
    w(f'| {s} | {p["all"]} | {p["FETCHED"]} | {p["SNIPPET"]} | {p["MEMORY"]} | {p["cited"]} |')
w(f'| **Total** | **{N}** | **{tot["FETCHED"]}** | **{tot["SNIPPET"]}** | **{tot["MEMORY"]}** | **{tot["cited"]}** |')
w('')
w(f'The figure of {tot["FETCHED"]} fetched sources must not be read as the size of the regulatory evidence that was read. Its composition is:')
w('')
w('| What the fetched sources are | Count |')
w('|---|---|')
w(f'| Files of QWATT\'s own two repositories, and one working note of this study | {comp["own"]} |')
w(f'| Stellar and Soroban documentation, protocol documents and source code, and the READMEs of time-stamping and transparency-log projects (stream R7) | {comp["stellar"]} |')
w(f'| Pages of official Chilean publishers that could be opened (`bcn.cl`, `cmfchile.cl`) | {comp["official_cl"]} |')
w(f'| Other fetched material, almost all of it third-party repositories and third-party copies of legal texts on GitHub ({comp["other_mirror"]} of them marked as mirrors) | {comp["other"]} |')
w(f'| **Total fetched** | **{tot["FETCHED"]}** |')
w('')
w('The next table counts the registered sources that sit on the sites of the bodies whose own texts the decisions of this study depend on.')
w('')
w('| Publisher | Hosts counted | Fetched | Snippet | Memory |')
w('|---|---|---|---|---|')
for label, roots, c in named_rows:
    w(f'| {label} | {roots} | {c["FETCHED"]} | {c["SNIPPET"]} | {c["MEMORY"]} |')
w(f'| **Total** | | **{named_fetched}** | **{sum(c["SNIPPET"] for _, _, c in named_rows)}** | **{sum(c["MEMORY"] for _, _, c in named_rows)}** |')
w('')
if named_fetched == 0:
    w('None of the registered sources on those sites was fetched. Every statement in this study about what the schemes, registries, regulations or standards of those bodies require therefore rests on search-tool summaries, on third-party copies or on memory, and not on the publisher\'s own text.')
else:
    w(f'{named_fetched} of the registered sources on those sites were fetched; section 5 shows which. Every other statement in this study about what the schemes, registries, regulations or standards of those bodies require rests on search-tool summaries, on third-party copies or on memory.')
w('')
w('### 2.2 What could not be opened')
w('')
w('The study environment could run web searches but could not open most publisher sites. The table lists the hosts that carry the most snippet-level sources, with sub-domains counted separately. These are the sites a re-verification pass has to open first (doc 17 lists the specific questions).')
w('')
w('| Host | Snippet-level sources |')
w('|---|---|')
for h, n in hosts.most_common(25):
    w(f'| `{h}` | {n} |')
w(f'| other hosts ({len(hosts) - min(25, len(hosts))}) | {sum(hosts.values()) - sum(n for _, n in hosts.most_common(25))} |')
w('')
w('On the study date the live website `https://www.qwatt.org` could not be opened either. The site was reviewed from its source in the repository at the basis commit. On 2026-12-31 the files served by the live site were compared with that commit (doc 02 §9).')
w('')
w('### 2.3 Consequences')
w('')
w('1. A statement resting on a snippet-level or memory-level source is a lead, not a finding. The documents mark such statements TO VERIFY where a decision depends on them, and doc 17 collects the checks.')
w('2. No quotation in the documents is offered as the wording of a law or standard unless the text was fetched.')
w('3. Version numbers, dates and fees of schemes and standards are the values seen on 2026-12-30 at the stated status. They must be read again at the publisher before they are used.')
w('4. The fact-check of section 4 worked under the same access limits and was a second pass of the same process (section 1.5). Where a `CONFIRMED` verdict rests on search summaries only, it means that a second search returned a summary that agrees with the first. It does not mean that the primary text was read, and two summaries of one page are not independent of each other. Section 4.1 separates the two cases.')
w('5. The fact-check corrected a substantial share of the claims it tested (section 4.1), and it tested only a selection. A snippet-level statement that was not tested should be assumed to carry a comparable chance of being wrong, incomplete or out of date until it is read at the source.')
w('')
w('## 3. Research streams and working papers')
w('')
w('| Stream | Scope | Working paper | Fact-check |')
w('|---|---|---|---|')
for s, (scope, stem) in STREAMS.items():
    w(f'| {s} | {scope} | `{WP}/{stem}.md` | `{WP}/{stem}.verify.md` |')
w('')
w('The working papers are research notes. They are not part of the nineteen deliverables and they are not edited. Where a fact-check file corrects a working paper, the correction prevails; docs 03 and 03a carry the corrected wording. The notes of the repository audit are not published: doc 02 carries their content with `path:line` citations that can be checked against the repositories.')
w('')
w('## 4. Fact-check results')
w('')
w('### 4.1 Summary')
w('')
w(f'After each research stream finished, a second pass of the same AI-assisted process (section 1.5) selected the claims with the highest decision impact or the highest risk of being wrong or stale and tried to reproduce each from a new retrieval. {NCHK} claims were checked. The selection was not random, so the proportions below are not an error rate for the research as a whole.')
w('')
w('| Stream | Claims checked | Confirmed, the check opened a text | Confirmed, search summaries only | Corrected | Unverifiable |')
w('|---|---|---|---|---|---|')
for s in STREAMS:
    c, r = vc[s], vread[s]
    w(f'| {s} | {len(checks[s])} | {r[("CONFIRMED", "read")]} | {r[("CONFIRMED", "summary")]} | {c["CORRECTED"]} | {c["UNVERIFIABLE"]} |')
w(f'| **Total** | **{NCHK}** | **{vread_tot[("CONFIRMED", "read")]}** | **{vread_tot[("CONFIRMED", "summary")]}** | **{vtot["CORRECTED"]}** | **{vtot["UNVERIFIABLE"]}** |')
w('')
w(f'Of the {vtot["CONFIRMED"]} confirmations, {vread_tot[("CONFIRMED", "read")]} name a fetched text in the retrieval status of the check and {vread_tot[("CONFIRMED", "summary")]} rest on search summaries only. The text opened by a check was not always the publisher\'s own; the fact-check file of the stream says which it was.')
if vtot['OTHER']:
    w('')
    w(f'{vtot["OTHER"]} row(s) carry a verdict outside the three classes; they are shown as written in section 4.2.')
w('')
w('`CONFIRMED`: the check reproduced the claim, either in a text it opened or, where the table says so, only in a second search summary. `CORRECTED`: the check found the claim wrong, incomplete or wrongly scoped and gives replacement wording. `UNVERIFIABLE`: the check could neither reproduce nor refute the claim at the access available; the qualifier in the verdict says how far it got. A claim in the last class stays TO VERIFY, and so does a claim confirmed by search summaries only.')
w('')
w('### 4.2 Checked claims')
w('')
w('Claims and corrections are abridged here to keep the table readable; `[…]` marks a cut. The full rows, with the evidence URLs, are in the fact-check file of each stream (section 3). Source identifiers inside a claim are local to the stream: `[S46]` in an R2 row is `R2:S46` in section 5.')
for s, (scope, stem) in STREAMS.items():
    w('')
    w(f'#### {s} · {stem}')
    w('')
    w('| # | Claim checked (abridged) | Verdict | Retrieval status of the check | Correction or note (abridged) |')
    w('|---|---|---|---|---|')
    for r in checks[s]:
        w(f'| {esc(r[0])} | {esc(abridge(r[1], 260))} | {esc(abridge(r[2], 120))} | {esc(abridge(r[4], 60))} | {esc(abridge(r[5], 420))} |')
w('')
w('## 5. Source register')
w('')
w('One table per stream, in the order of the stream\'s own identifiers. "Cited in" gives the documents of this folder that cite the source; a dash means the source was registered by the research but is not cited in documents 01 to 18.')
for s, (scope, stem) in STREAMS.items():
    w('')
    w(f'### 5.{s[1]} {s} · {scope}')
    w('')
    w('| ID | Source | Publisher | URL | Publication date (as recorded) | Verified | Retrieval status | Cited in |')
    w('|---|---|---|---|---|---|---|---|')
    keys = sorted((k for k, v in src.items() if v['stream'] == s), key=lambda k: sort_key(src[k]['id']))
    for k in keys:
        v = src[k]
        docs = ', '.join(sorted(cited.get(k, []), key=lambda x: (int(re.match(r'\d+', x).group()) if re.match(r'\d+', x) else 99, x))) or '—'
        w(f'| `{k}` | {esc(v["title"])} | {esc(v["publisher"])} | {url_cell(v["url"])} | {esc(v["date"])} | {esc(v["verified"])} | {esc(v["status"])} | {docs} |')
w('')
w('## 6. Repository and test evidence')
w('')
w('| Item | Value |')
w('|---|---|')
w('| Repositories | `academiaseul/QWATT` at `78e8e3c` (public) and `academiaseul/qwatt-soroban` at `bfedf5f` (private) |')
w('| Citation form | `QWATT:path:line` and `soroban:path:line`, at those commits |')
w('| What was run | The test suites of both repositories, in the study environment, without network transactions. Doc 02 §5 gives the commands, the counts and the inputs of each suite. The suites were written by the project itself, largely by the same kind of AI-assisted process that wrote the code (doc 02 §7). |')
w('| Ledger evidence | Read-only queries to the public Stellar testnet (Horizon). No transaction was submitted by the study. Doc 02 §8. |')
w('| Website | Reviewed from repository source at the basis commit; the production site was not opened on the study date. On 2026-12-31 the files it served were compared with that commit and had its content; the hosting record was not read and no page was rendered in a browser. Doc 02 §9. |')
w('| What was not done | No site visit, no interview, no physical meter, no contact with any registry, issuer, regulator, laboratory or auditor. |')
w('')
open(OUT, 'w', encoding='utf8').write('\n'.join(o))
print(f'wrote {OUT}: {N} sources ({tot["FETCHED"]} fetched, {tot["SNIPPET"]} snippet, {tot["MEMORY"]} memory), {tot["cited"]} cited, {NCHK} checked claims '
      f'({vtot["CONFIRMED"]} confirmed, {vtot["CORRECTED"]} corrected, {vtot["UNVERIFIABLE"]} unverifiable, {vtot["OTHER"]} other)')
