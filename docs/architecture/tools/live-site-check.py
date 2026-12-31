#!/usr/bin/env python3
"""Compare the files a host serves with the files of the repository at one commit.

Read-only. It sends plain GET requests, one at a time, with curl's default client
name, and writes nothing to the repository.

usage: live-site-check.py <repository dir> <commit> <base URL> <output.json | --list>
  e.g. live-site-check.py . 78e8e3c https://qwatt.org site-check.json

What it does
  1. Lists the files tracked at <commit>.
  2. Removes those matched by .vercelignore at that commit (the hosting upload ignore
     list), using git's own matcher. What is left is what a deployment of that commit
     would serve.
  3. Fetches each of them from <base URL>/<path> and compares the SHA-256 of the body
     with the SHA-256 of the file at <commit>.
  4. Fetches a sample of ignored paths and records the status code: a 404 is expected.

What it does not show
  Which commit the host was built from (only the hosting record shows that), anything
  about response headers beyond the status, or pages reached only through a rewrite.
"""
import hashlib, json, subprocess, sys, tempfile, time, os

repo, commit, base, out = sys.argv[1], sys.argv[2], sys.argv[3].rstrip('/'), sys.argv[4]


def git(*a, binary=False):
    r = subprocess.run(['git', '-C', repo] + list(a), capture_output=True)
    if r.returncode != 0:
        raise SystemExit(f'git {" ".join(a)}: {r.stderr.decode()[:300]}')
    return r.stdout if binary else r.stdout.decode()


full = git('rev-parse', commit).strip()
tracked = [p for p in git('ls-tree', '-r', '--name-only', full).splitlines() if p]

# Match the hosting ignore list of that commit with git's own matcher, in an empty
# temporary repository, so that no other ignore file of this repository takes part.
ign_text = git('show', f'{full}:.vercelignore')
with tempfile.TemporaryDirectory() as td:
    subprocess.run(['git', 'init', '-q', td], check=True)
    open(os.path.join(td, '.gitignore'), 'w').write(ign_text)
    r = subprocess.run(['git', '-C', td, 'check-ignore', '--no-index', '--stdin'],
                       input='\n'.join(tracked).encode(), capture_output=True)
ignored = set(r.stdout.decode().splitlines())
served = [p for p in tracked if p not in ignored and p not in ('.vercelignore', '.gitignore', 'vercel.json')]
if out == '--list':
    print(f'{len(tracked)} tracked, {len(ignored)} ignored by the hosting list, {len(served)} expected to be served')
    print('\n'.join(served))
    raise SystemExit(0)


def fetch(path):
    url = f'{base}/{path}'
    with tempfile.NamedTemporaryFile(delete=False) as f:
        tmp = f.name
    try:
        r = subprocess.run(['curl', '-sS', '--compressed', '--max-time', '40', '-o', tmp, '-w', '%{http_code} %{size_download} %{content_type}', url],
                           capture_output=True, text=True)
        if r.returncode != 0:
            return {'path': path, 'error': (r.stderr.strip() or f'curl exit {r.returncode}')[:200]}
        code, size, ctype = (r.stdout.split(' ', 2) + ['', ''])[:3]
        body = open(tmp, 'rb').read()
        return {'path': path, 'status': int(code), 'bytes': len(body), 'content_type': ctype.strip(),
                'sha256': hashlib.sha256(body).hexdigest()}
    finally:
        os.unlink(tmp)


results = []
for i, p in enumerate(served):
    want = hashlib.sha256(git('show', f'{full}:{p}', binary=True)).hexdigest()
    got = fetch(p)
    got['repo_sha256'] = want
    got['equal'] = got.get('status') == 200 and got.get('sha256') == want
    results.append(got)
    if 'error' in got and i == 0:
        # First request failed outright: the host is not reachable from here. Stop.
        break
    time.sleep(1.0)

# A host may refuse a run of requests from one client with 403 for a while. Ask again,
# slowly, for the files it refused; a file that still answers 403 stays in the result.
for _ in range(3):
    refused = [x for x in results if x.get('status') == 403]
    if not refused:
        break
    time.sleep(20)
    for x in refused:
        again = fetch(x['path'])
        x.update(again)
        x['equal'] = x.get('status') == 200 and x.get('sha256') == x['repo_sha256']
        x['asked_again_after_403'] = True
        time.sleep(1.5)

sample_ignored = [p for p in ['deployment.json', 'package-lock.json', '_headers', 'README.md', 'qwatt-wallet.js', 'set-home-domain.js',
                              'og-image.png', '.env.example', 'ops/site-sync.js', 'docs/DESIGN.md', 'anchor/package.json',
                              'relay/package.json', 'assets/gates.generated.js', 'protocol/gen.js']
                  if p in ignored]
neg = []
if results and 'error' not in results[0]:
    for p in sample_ignored:
        g = fetch(p)
        neg.append({'path': p, 'status': g.get('status'), 'error': g.get('error')})
        time.sleep(1.0)

summary = {
    'base_url': base, 'commit': full, 'tracked_files': len(tracked), 'ignored_by_hosting_list': len(ignored & set(tracked)),
    'expected_served': len(served), 'fetched': len(results),
    'equal': sum(1 for x in results if x.get('equal')),
    'status_200_but_different': sorted(x['path'] for x in results if x.get('status') == 200 and not x.get('equal')),
    'not_200': sorted(f"{x['path']} ({x.get('status') or x.get('error')})" for x in results if x.get('status') != 200),
    'asked_again_after_403': sum(1 for x in results if x.get('asked_again_after_403')),
    'ignored_sample': neg,
    'ignored_sample_served': sorted(x['path'] for x in neg if x.get('status') == 200),
}
json.dump({'summary': summary, 'files': results}, open(out, 'w'), indent=1)
print(json.dumps(summary, indent=1))
