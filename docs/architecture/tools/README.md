# Checks for the architecture documents

Small scripts used while the study was written. They read the Markdown files of `docs/architecture/`; they change nothing except `gen-doc19.py`, which rewrites doc 19. One script, `compare-batches.py`, reads batch files of the evidence feed instead. They are documentation tooling, not part of the QWATT pipeline, and nothing in the repository's test suite runs them.

Run from `docs/architecture/`. Node.js 18 or later and Python 3.9 or later; no dependencies.

| Command | What it does |
|---|---|
| `node tools/cite-check.mjs *.md` | Every `[R<n>:<ID>]` citation must exist in `working-papers/sources.json`. Prints the number of fetched, snippet-level and memory-level sources each file cites. |
| `node tools/xref-check.mjs .` | Every reference of the form `doc 06 §4.2` must point at a document and a numbered heading that exist. |
| `node tools/id-check.mjs .` | Every identifier of a registered series (AF, CH, EG, CAP, BL, OQ, study FD, DEP, ADR, T, DQ, SA) must be defined in the document that owns the series. |
| `node tools/lint-claims.mjs *.md` | Lists wording that the study's claims discipline forbids or that needs a human look ("immutable", "guarantee", internal records called certificates, promotional words). Heuristic: it prints candidates and decides nothing. |
| `python3 tools/harvest-toverify.py . /tmp/harvest.md` | Collects every TO VERIFY section and local identifier, to check doc 17 for completeness. |
| `python3 tools/gen-doc19.py .` | Regenerates doc 19 from `working-papers/sources.json`, the fact-check tables and the citations found in the documents. |
| `python3 tools/compare-batches.py <published run> <replayed feed>` | Compares every published batch of a run with its replayed twin, field by field (the check of doc 02 §6). The docstring gives the commands to repeat it. Reads only. |

Mermaid diagrams were rendered with mermaid-cli during the study to confirm that each parses. That check needs a browser binary and is not included here.
