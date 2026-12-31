# Checks for the architecture documents

Small scripts used while the study was written. They read the Markdown files of `docs/architecture/`; they change nothing except `gen-doc19.py`, which rewrites doc 19, and `gen-spec-tables.py`, which rewrites the generated tables of doc 20. Two scripts read something else: `compare-batches.py` reads batch files of the evidence feed, and `live-site-check.py` reads a commit of the repository and the files a host serves. They are documentation tooling, not part of the QWATT pipeline, and nothing in the repository's test suite runs them.

Run from `docs/architecture/`. Node.js 18 or later and Python 3.9 or later; no dependencies.

| Command | What it does |
|---|---|
| `node tools/cite-check.mjs *.md` | Every `[R<n>:<ID>]` citation must exist in `working-papers/sources.json`. Prints the number of fetched, snippet-level and memory-level sources each file cites. |
| `node tools/xref-check.mjs .` | Every reference of the form `doc 06 §4.2` must point at a document and a numbered heading that exist. |
| `node tools/id-check.mjs .` | Every identifier of a registered series (AF, CH, EG, CAP, BL, OQ, study FD, DEP, ADR, T, DQ, SA) must be defined in the document that owns the series. |
| `node tools/lint-claims.mjs *.md` | Lists wording that the study's claims discipline forbids or that needs a human look ("immutable", "guarantee", internal records called certificates, promotional words). Heuristic: it prints candidates and decides nothing. |
| `python3 tools/harvest-toverify.py . /tmp/harvest.md` | Collects every TO VERIFY section and local identifier, to check doc 17 for completeness. |
| `python3 tools/gen-doc19.py .` | Regenerates doc 19 from `working-papers/sources.json`, the fact-check tables and the citations found in the documents. |
| `python3 tools/gen-spec-tables.py --all 20-version-2-specification.md` | Rewrites the nine generated tables of doc 20 (between the `<!-- gen:NAME -->` markers) from the definition files in `spec/`, and prints the word count of the document. It fails above the 30,000 words of doc 15 CH-20, on an unknown, repeated, unclosed or missing marker. With `--check` it writes nothing and exits 1 if the document is not up to date. |
| `python3 tools/compare-batches.py <published run> <replayed feed>` | Compares every published batch of a run with its replayed twin, field by field (the check of doc 02 §6). The docstring gives the commands to repeat it. Reads only. |
| `python3 tools/live-site-check.py <repository dir> <commit> <base URL> <output.json>` | Lists the files tracked at the commit, removes those the hosting ignore list (`.vercelignore`) of that commit matches, fetches each remaining file from the base URL and compares its SHA-256 with that of the file at the commit; then fetches a sample of ignored paths, for which a 404 is expected (the check of doc 02 §9). It sends plain GET requests, one at a time, changes nothing on the host and writes nothing to the repository. With `--list` in place of the output file it prints the file list and sends no request. Needs `git` and `curl`. It does not show which commit the host was built from. |

Mermaid diagrams were rendered with mermaid-cli during the study to confirm that each parses. That check needs a browser binary and is not included here.
