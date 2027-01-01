# Working papers of the architecture study

These files are the research notes behind docs 03, 03a and 19. They are **not** part of the nineteen deliverables. They are kept so that a reader can trace a statement in the study to what the research actually saw.

| File | What it is |
|---|---|
| `r1-…` to `r8-….md` | Notes of the eight research streams, each ending with its own source register |
| `r1-…` to `r8-….verify.md` | The fact-check of each stream: a second pass re-tested the claims with the highest decision weight |
| `sources.json` | The consolidated source register (one entry per source, keyed `R<n>:<ID>`), from which doc 19 §5 is generated |
| `live-site-check.json` | The result of the comparison of the live site with the basis commit on 2026-12-31, file by file, in the output format of `tools/live-site-check.py` (doc 02 §9). Its `run` entry records the request spacing of that run, which differs from the script as published. Not a research note: the rules below do not concern it |

Rules for reading them:

0. **Who wrote them.** The notes and the fact-checks were produced by an AI system working from web search and from the two repositories. Each fact-check was a second, separate pass of that same process under the same access limits. Words such as "researcher", "reviewer" and "I" in these files describe those passes. No person outside QWATT has reviewed them (doc 19 §1.5).
1. **They are unedited.** They were written quickly, for the study team. Wording, structure and vocabulary do not follow the conventions of the numbered documents.
2. **Corrections prevail.** Where a `.verify.md` file corrects a research note, the correction is right and the note is wrong. Docs 03 and 03a carry the corrected wording.
3. **Most sources were not opened.** Of 666 registered sources, 531 were seen only as summaries written by a web-search tool and 18 are from memory. Of the 117 that were fetched, none comes from the site of a certificate scheme, a registry, a Chilean energy authority, or an energy or carbon standards body; most are QWATT's own repository files and Stellar documentation (doc 19 §2.1 gives the composition). Doc 19 §1.2 explains the retrieval statuses. A statement resting on a summary is a lead to check at the publisher, not a finding.
4. **Captured evidence is not included.** The notes refer to captured pages and files under `study-workspace/…`. Those captures were working copies of third-party material and are not kept in this repository. The source URL is in the register.
5. **Nothing here is a claim by QWATT.** The notes describe schemes, registries, standards and laws operated by others. QWATT holds no recognition, accreditation or authorization from any body named in them.

The notes of the repository audit are not published here. Doc 02 carries their content with `path:line` citations that can be checked against the repositories.
