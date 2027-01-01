#!/usr/bin/env python3
"""Rewrite the generated tables of the Version 2 specification from its definition files.

Usage:
    python3 gen-spec-tables.py [--check] [--all] [--sizes] [--defs DIR] FILE.md

Every block of FILE.md between a line `<!-- gen:NAME -->` and the next line `<!-- /gen:NAME -->`
is replaced by the table for NAME, built from the JSON files in DIR. NAME is one of:
entities, states, rules, deferred-rules, log-entry-types, exceptions, verdicts, commands, constants.
Nothing outside the markers is touched, and markers inside a fenced code block are left alone.
A marker must stand alone on its line, without indentation. The script stops with an error, and
writes nothing, on an unknown NAME, on a line that starts like a marker and is not one (indented,
misspelt), on a marker that is not closed or closed by another name, and on a NAME used twice.

DIR defaults to the folder `spec` beside FILE.md, then to the folder `spec` beside this script,
then to docs/architecture/spec of the QWATT repository.

The script prints the word count of the file (whitespace-separated words, generated tables
included) and fails above the limit of doc 15 CH-20.

--check   write nothing; exit 1 if the file is not up to date, a marker is wrong or the limit is passed
--all     also fail unless each of the nine NAMEs occurs exactly once (use it on the specification)
--sizes   also print the word count of each generated table

Python 3.8 or later, standard library only. Reads the definition files; writes FILE.md only.
"""
import json
import os
import re
import sys

WORD_LIMIT = 30000
NAMES = ('entities', 'states', 'rules', 'deferred-rules', 'log-entry-types',
         'exceptions', 'verdicts', 'commands', 'constants')
OPEN = re.compile(r'^<!--\s*gen:(\S+?)\s*-->\s*$')
CLOSE = re.compile(r'^<!--\s*/gen:(\S+?)\s*-->\s*$')
LIKE = re.compile(r'^\s*<!--\s*/?\s*gen\b', re.IGNORECASE)   # a line that starts like a marker
FENCE = re.compile(r'^\s*(```|~~~)')


def cell(value):
    """One table cell: no line break, no bare pipe."""
    if value is None:
        return ''
    if isinstance(value, bool):
        return 'yes' if value else 'no'
    if isinstance(value, (list, tuple)):
        value = ', '.join(str(v) for v in value)
    return str(value).replace('\n', ' ').replace('|', '\\|').strip()


def code(value):
    text = cell(value)
    return '`%s`' % text if text else ''


def table(header, rows):
    out = ['| ' + ' | '.join(header) + ' |', '|' + '---|' * len(header)]
    for row in rows:
        out.append('| ' + ' | '.join(cell(c) for c in row) + ' |')
    return out


def basis(item):
    return 'P' if item.get('proposal') else 'D'


def gen_entities(d):
    out = ['Basis: D = fixed by doc 15, section 5.4; P = proposal of the specification. '
           'A type ending in "?" may be null.', '']
    for n, e in enumerate(d['entities'], 1):
        out.append('**%d. `%s`.** %s.' % (n, e['name'], e['purpose'].rstrip('.')))
        out.append('')
        rows = []
        for c in e['columns']:
            typ = c['type'] + ('?' if c.get('null') else '')
            rows.append((code(c['name']), typ, basis(c), c.get('note', '')))
        out += table(('Column', 'Type', 'Basis', 'Note'), rows)
        out.append('')
        out.append('Constraints: ' + '; '.join(e['constraints']) + '.')
        out.append('')
    return out[:-1]


def gen_states(d):
    out = []
    for s in d['sets']:
        out.append('**%s (%s).**' % (s['object'].capitalize(), s['kind']))
        out.append('')
        rows = [(code(x['name']), x['meaning'], 'yes' if x.get('final') else '') for x in s['states']]
        out += table(('State', 'Meaning', 'Final'), rows)
        out.append('')
        rows = []
        for t in s['transitions']:
            frm = 'created' if t['from'] == 'none' else code(t['from'])
            rows.append((frm, code(t['to']), t['act'], t.get('guard', ''), t.get('source', '')))
        out += table(('From', 'To', 'Act that causes it', 'Guard', 'Version 1 source'), rows)
        out.append('')
    return out[:-1]


def gen_rules(d):
    out = []
    rows = [(r['id'], r['subject'], r['stage'], r['subject_kind'], r['inputs'], r['outcome'], r['decides_from'])
            for r in d['rules']]
    out += table(('Rule', 'Subject', 'Stage', 'Judges', 'Inputs', 'Outcome', 'Decides from'), rows)
    out += ['', 'Classes. The reason code is `dq.<rule number>.<class in lower case>`.', '']
    rows = []
    for r in d['rules']:
        # Names, severities and notes only: predicate, source and the other class members are not printed.
        two = ',' in r['subject_kind']
        on = '; '.join('%s%s: %s%s' % (code(c['class']), ' (%s)' % c['subject_kind'] if two else '',
                                       c['severity'] or c['outcome'], ' (%s)' % c['note'] if c.get('note') else '')
                       for c in r['classes'])
        off = ', '.join(code(c['class']) for c in r['classes_not_carried'])
        rows.append((r['id'], on, off))
    out += table(('Rule', 'Class and severity, in the order tried', 'Not carried'), rows)
    out += ['', 'Parameters.', '']
    rows = []
    for r in d['rules']:
        for p in r['parameters']:
            rows.append((r['id'], code(p['name']), p['default'], p['unit'], p['status'],
                         'yes' if p['awaits_bench_test'] else 'no', p.get('note', '')))
    out += table(('Rule', 'Parameter', 'Default', 'Unit', 'Status', 'Awaits the bench test', 'Note'), rows)
    return out


def gen_deferred(d):
    return table(('Rules', 'Reason', 'Re-opened at'), [(x['rules'], x['reason'], x['gate']) for x in d['deferred']])


def gen_log_types(d):
    rows = [(t['name'], code(t['machine_name']), t['records'], t['signed_by'], t['written_by'],
             ', '.join(t['payload_fields'])) for t in d['types']]
    return table(('Entry type', 'Machine name', 'What it records', 'Signed by', 'Written by', 'Record fields'), rows)


def gen_exceptions(d):
    rows = [(e['name'], e['records'], e['signed_by'], '%s; `%s`' % (e['log_entry_type'], e['command']),
             e['permits'], e['verdict_effect']) for e in d['exceptions']]
    out = table(('Exception', 'What it records', 'Written or signed by', 'Entry type; command',
                 'What it permits afterwards', 'Effect on the verdict'), rows)
    out += ['', 'The holder is notified of each: ' + d['exceptions'][0]['holder_notified'] + '.', '',
            'Verifier output, one form per exception:', '', '```text']
    for e in d['exceptions']:
        for line in e['verifier_output'].split(' ; then one line per act: '):
            out.append(('  ' if line.startswith('SIGNED-AFTER') else '') + line)
    out.append('EXCEPTIONS total=<n> missed-anchor=<n> spool-gap=<n> key-exposure=<n> restore=<n> account-succession=<n>')
    out.append('```')
    return out


def gen_verdicts(d):
    rows = [(v['rank'], code(v['name']), v['exit_code'], v['when']) for v in d['verdicts']]
    out = table(('Rank', 'Verdict', 'Exit code', 'When'), rows)
    out += ['', 'Second anchor (doc 15, section 6.2).', '']
    rows = [(x['case'], x['verdict'], x.get('note', '')) for x in d['second_anchor']]
    out += table(('Case', 'Verdict', 'Proposal of the specification'), rows)
    return out


def gen_commands(d):
    rows = [(n, c['name'], code(c['cli']), c['does'], c['personal_signature'],
             ', '.join(code(x) for x in c['entities_written']) or 'none', c['log_entry_type'])
            for n, c in enumerate(d['commands'], 1)]
    return table(('#', 'Command', 'Spelling', 'What it does', 'Personal signature', 'Entities written', 'Log entry'), rows)


def gen_constants(d):
    rows = [(code(c['name']), c['value'], c['unit'], c['status'], c['source'], c.get('note', ''))
            for c in d['constants']]
    return table(('Name', 'Value', 'Unit', 'Status', 'Source', 'Note'), rows)


GENERATORS = {
    'entities': ('entities.json', gen_entities),
    'states': ('states.json', gen_states),
    'rules': ('rules.json', gen_rules),
    'deferred-rules': ('rules.json', gen_deferred),
    'log-entry-types': ('log-entry-types.json', gen_log_types),
    'exceptions': ('exceptions.json', gen_exceptions),
    'verdicts': ('verdicts.json', gen_verdicts),
    'commands': ('commands.json', gen_commands),
    'constants': ('constants.json', gen_constants),
}
assert set(GENERATORS) == set(NAMES)


def find_defs(md_path, given):
    here = os.path.dirname(os.path.abspath(__file__))
    candidates = [given] if given else [
        os.path.join(os.path.dirname(os.path.abspath(md_path)), 'spec'),
        os.path.join(here, 'spec'),
        os.path.join(here, '..', 'spec'),
    ]
    for c in candidates:
        if c and os.path.isfile(os.path.join(c, 'entities.json')):
            return c
    sys.exit('error: no definition files found in: ' + ', '.join(str(c) for c in candidates))


def build(name, defs, cache):
    fname, fn = GENERATORS[name]
    if fname not in cache:
        with open(os.path.join(defs, fname), encoding='utf-8') as f:
            cache[fname] = json.load(f)
        if not isinstance(cache[fname].get('about'), str):
            sys.exit('error: %s has no top-level "about" string' % fname)
    return fn(cache[fname])


def rewrite(text, defs, need_all=False):
    """Return (new text, list of (name, words)) or exit with a message."""
    lines = text.split('\n')
    out, sizes, cache = [], [], {}
    seen = {}
    fence = None
    i = 0
    while i < len(lines):
        line = lines[i]
        m = FENCE.match(line)
        if m:
            if fence is None:
                fence = m.group(1)
            elif m.group(1) == fence:
                fence = None
            out.append(line)
            i += 1
            continue
        o = OPEN.match(line) if fence is None else None
        if not o:
            if fence is None and CLOSE.match(line):
                sys.exit('error: line %d: closing marker without an opening one' % (i + 1))
            if fence is None and LIKE.match(line):
                sys.exit('error: line %d: malformed marker line: %s' % (i + 1, line.strip()))
            out.append(line)
            i += 1
            continue
        name = o.group(1)
        if name not in GENERATORS:
            sys.exit('error: line %d: unknown table "%s"; known: %s' % (i + 1, name, ', '.join(NAMES)))
        if name in seen:
            sys.exit('error: line %d: table "%s" is already used at line %d' % (i + 1, name, seen[name]))
        seen[name] = i + 1
        j = i + 1
        while j < len(lines):
            c = CLOSE.match(lines[j])
            if c:
                if c.group(1) != name:
                    sys.exit('error: line %d: "%s" closed by "%s"' % (j + 1, name, c.group(1)))
                break
            if OPEN.match(lines[j]):
                sys.exit('error: line %d: "%s" opened at line %d is not closed' % (j + 1, name, i + 1))
            if LIKE.match(lines[j]):
                sys.exit('error: line %d: malformed marker line inside "%s": %s' % (j + 1, name, lines[j].strip()))
            j += 1
        else:
            sys.exit('error: line %d: "%s" is not closed' % (i + 1, name))
        body = build(name, defs, cache)
        sizes.append((name, len(' '.join(body).split())))
        out.append(line)
        out.append('')
        out.extend(body)
        out.append('')
        out.append(lines[j])
        i = j + 1
    if fence is not None:
        sys.exit('error: a fenced code block is not closed')
    missing = [n for n in NAMES if n not in seen]
    if need_all and missing:
        sys.exit('error: --all: no marker for: ' + ', '.join(missing))
    return '\n'.join(out), sizes


def main(argv):
    check = '--check' in argv
    need_all = '--all' in argv
    show = '--sizes' in argv
    defs = None
    args = []
    it = iter(argv)
    for a in it:
        if a == '--defs':
            defs = next(it, None)
            if defs is None:
                sys.exit('error: --defs needs a folder')
        elif a in ('--check', '--sizes', '--all'):
            continue
        elif a in ('-h', '--help'):
            print(__doc__)
            return 0
        else:
            args.append(a)
    if len(args) != 1:
        sys.exit('usage: gen-spec-tables.py [--check] [--all] [--sizes] [--defs DIR] FILE.md')
    path = args[0]
    with open(path, encoding='utf-8') as f:
        old = f.read()
    new, sizes = rewrite(old, find_defs(path, defs), need_all)
    words = len(new.split())
    status = 0
    if check:
        if new != old:
            print('%s: generated tables are out of date; run without --check' % path)
            status = 1
    elif new != old:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(new)
    if show:
        for name, n in sizes:
            print('%-16s %6d words' % (name, n))
    print('%s: %d generated table(s), %d words (limit %d)' % (path, len(sizes), words, WORD_LIMIT))
    if words > WORD_LIMIT:
        print('%s: over the limit of %d words by %d' % (path, WORD_LIMIT, words - WORD_LIMIT))
        status = 1
    return status


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
