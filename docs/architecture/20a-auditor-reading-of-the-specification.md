# 20a · Auditor-role reading of the Version 2 specification draft

| | |
|---|---|
| Document type | Auditor-role reading of doc 20 and the response to it (internal; not an external audit) |
| Status | Dated record, 2026-12-31. Not edited after that date; a later reading is added as a new section. |
| Study date | 2026-12-30; this reading 2026-12-31 |
| Basis | Doc 20 and spec/ as amended on 2026-12-31; doc 15, sections 1 to 13 |
| Authorship | Drafted by an AI system on the founders' brief. "Auditor", "reader" and "architect" name separate runs of it, with separate instructions. Not reviewed by any person outside QWATT (README.md, section 1). May not be cited as third-party assurance or as an independent audit. |

## 1. Nature of this document

This document records two readings of doc 20, the first draft of the Version 2 specification, and the response between them.

The first reading was made on 2026-12-31 by three runs of the AI system, each under one lens: the standing, size and structure of the text; what a package and a verifier report can be made to say; and whether two people can build and operate what is specified. It produced 63 findings (section 2) and a list of what it found sound (section 3). A fourth run, in the role of architect, answered each finding and amended doc 20 and the eight definition files (section 4). Two further runs wrote the class predicates of the fourteen rules into the rule definition file and checked them (section 5). A last run, in the role of auditor, made the second reading (sections 6 to 9). That run wrote no part of doc 20, made none of the findings and none of the amendments.

The findings keep their numbers. The prefixes of the three lenses are written here as R1-, R2- and R3-.

What the second reading read: doc 20 as amended, from start to end; the eight files of spec/; the generator and the three check scripts; doc 15 §5.4, §5.7 and §5.8 and doc 15 Annex A; seven rule cards of doc 06a; the first reading's findings, the response and the two reports on the predicates.

What was not done. No code was run except the four document checks of the folder, small scripts that count the items of the definition files, and a hash of the standard texts listed in doc 20 §6.7. No predicate was executed against data. No test of either repository was run. No person read anything. No party outside QWATT was asked anything. Doc 14 and doc 15 Annex A were not reopened (section 8). A status of "closed in design" says that the text now answers the finding; nothing it describes is built, signed or agreed.

In the tables a bare section number is a section of doc 20, and "step" is a step of doc 20 §27. An identifier beginning SP- is a row of doc 20 §38.

## 2. First reading: findings

The reading was made on the draft of 28,184 words. Quotations and counts in this section describe that draft, not the amended text.

First lens: standing, size and structure.

|Id|Severity|Where|Finding|What was required|
|---|---|---|---|---|
|R1-01|High|§1; §30; spec/|The definition files are prose in JSON. No program can execute them, and the objects a builder and a verifier must agree on byte for byte are in no file.|Decide file by file whether code reads it; give each such file a checkable form and a test that fails when code and file differ.|
|R1-02|High|§1; §12; §29|The word limit is met because what produces a result is absent: the predicates of 42 rule classes, the inputs object of each rule and three file formats. The predicates stay in doc 06a.|Say which sections can be built from; decide whether the limit covers the whole normative set and where the predicates live.|
|R1-03|High|§38; §29|Decisions on hashed or parsed objects are given to parties engaged at EG-5 (b), while the sealed run at EG-4 fixes the format first.|Separate the points that change a hashed or parsed object; the founders decide those before the vector author starts, or the cases stay out of the sealed set.|
|R1-04|High|§29|A package vector needs its author to build a package and predict sixteen steps: a second builder and most of a verifier. Nothing sizes that work.|Say how a package vector is made; give the estimate before an author is approached.|
|R1-05|High|§12.1; §18|A release the adviser has not approved "decides nothing"; under the state table every interval is then validated and may enter a lot.|Make the rule fail-closed in the definition file, the lot guards and the verifier, with a vector.|
|R1-06|High|§23; §25.3; §26|The format trust root is the hash of the Markdown file. The definition files, which prevail, are outside it, and an edit of a register section makes a new trust root.|Define the format over a closed list of normative artefacts; keep the registers outside; say what a format change is and how the holder learns of it.|
|R1-07|High|§1; header|The adoption act has no form: one signature over the whole text, no identifier per proposal, no rule on whether a default binds.|Define the bytes signed, a numbered list of proposals and open points with an answer each, and the text that owns each topic afterwards.|
|R1-08|Medium|header; §1; §15|The specification replaces nothing. The maintained set is larger than before and the same rule lives in more places.|On adoption name one owning text per topic, or record the size as a risk the founders accept.|
|R1-09|Medium|§7; §12.1; §12.3; §21|Numeric parameters have three homes, bound to different hashes held by different parties, where doc 15 CH-15 fixes one parameter file.|One home per parameter; say from which file the verifier reads each value.|
|R1-10|Medium|§3; §7; §12.3|Parameter status has six values where doc 15 has three; none is "sourced"; three defaults were promoted so that their rules can decide.|The three statuses of doc 15 CH-15, provenance apart; give the basis of the three values or let the rule quarantine until a fit.|
|R1-11|Medium|§1; §30; spec/|The proposal marker is true on every item of five files and distinguishes nothing. Fields that no table renders hold rules.|Mark the basis per field by one rule and render it; render or delete every field that carries a rule; fail the check on an unrendered field.|
|R1-12|Medium|§25.3; §28|The limitation sentences, the one on AI-assisted authorship included, reach the report only if the builder put them in the manifest.|The verifier prints them itself; a missing required sentence fails.|
|R1-13|Medium|§1; §6|The reading of five RFCs and two sources is asserted and not registered: no address, date or file hash.|Record each text with address, retrieval time and SHA-256; keep the files with the study.|
|R1-14|Medium|§1|The draft was written before EG-1, behind which doc 16 places it. Its standing against doc 16 BL-033 is not stated.|State that it is an input to that item and not its deliverable.|
|R1-15|Medium|§3; §12.1; §19; §23; §27|Rules written both in prose and in a file already differ in five places.|Write each rule once; remove normative text from the generator; resolve the five before any vector.|
|R1-16|Medium|§19; entities|The first entries of a log cannot be written under the constraints as given: a key record needs a party, a party needs a valid key.|Specify the start of a log as one procedure, with a vector.|
|R1-17|Medium|§38; §3|Open points and proposals carry no identifier and sit in a second register beside doc 17. "A later draft" is named as decider 26 times.|One register with identifiers and statuses; a person or a role as decider.|
|R1-18|Medium|§25.3; §26|The user's route to the holder runs through a contact document that QWATT supplies and the public variant does not carry.|Say how the holder becomes known independently of a package; have the report say where the pointer came from.|
|R1-19|Medium|§15; §16; §18|Three operative conditions wait for a recorded receipt whose interval doc 15 Annex A.7 left open. Their joint effect is not stated.|State the three together with the worst case; decide them with the receipt interval.|
|R1-20|Low|§35; §1|The generator is a Python script outside the repository's Node test chain and does not guard the counts doc 20 promises to keep.|Decide its language with the build; add the counts of doc 15 §5.7 and the references between files to its check.|
|R1-21|Low|§3; §23|Proposed behaviour is in the present tense by a convention of section 3 that is not visible in the section the holder is sent to.|A status line at the head of every section a named reader is sent to and in each table legend.|

Second lens: what a package and a report can be made to say.

|Id|Severity|Where|Finding|What was required|
|---|---|---|---|---|
|R2-01|Critical|§25.3; §27|A package cut at an earlier checkpoint verifies CONSISTENT. `last_seq` is the builder's choice and nothing reports that the log continues.|The report states the range covered; a later checkpoint line in a supplied receipt counts against the verdict.|
|R2-02|Critical|§28; step 13; §23|Fixed sentence 6 says that both founders' signatures show the hosts' agreement. The verifier requires one recording entry under one key and records no comparison.|A recording entry under each of two personal keys of different holders, each stating whether the host's lines agree; sentence 6 reworded as a limit.|
|R2-03|High|§19; §16; §24|The lost-key record lets one founder hold both valid personal keys. The stop that follows can be met by that founder alone and is not a verifier check.|A replacement key counts as second signer only after something the other founder alone can produce confirms it; the stop becomes a verifier check.|
|R2-04|High|§14; §15|Every input of the T3 conditions and of display closure is a field one founder types. "Cross-attested" covers the document, not the fields.|Print those fields as a founder's transcription; either the verifier reads the values from the outside party's document or T3 does not rest on them.|
|R2-05|High|§18; §26|"Cross-attested" rests on a sender address that a founder enters. No party address reaches the verifier from outside the log.|The user supplies the party's address from outside QWATT's log; without it the label is `operator-recorded`.|
|R2-06|High|§12.1; §18; §19|A run in which nothing decides validates every interval. An unapproved release, which one founder can cause, switches off all deciding rules, the first-day rules included.|Intervals stay out of lots, or the last approved files stay in force; structural rules do not depend on the adviser's approval.|
|R2-07|High|§25.3; §28|Four of six fixed sentences come from the manifest; the builder can leave out those that apply.|The verifier prints them from its own reading; a manifest lacking one fails, with a vector case.|
|R2-08|High|§29; §12.1; §9; §22|The sealed set that EG-4 requires cannot be written from the draft. Section 29 lists as cases several that its own second list blocks.|Mark each case writable or blocked, and by what; fix position base, inputs objects, reason codes and predicates before an author is engaged.|
|R2-09|High|§13; §27; §28|An approved lot whose intervals were later rejected or replaced stays APPROVED and the report says nothing.|The verifier recomputes the hold, prints each such lot and counts it against CONSISTENT.|
|R2-10|High|§20|The agreement of host 2 is unspecified: how entries reach it, what it refuses, what "structural" leaves out.|State hand-over, refusal of a conflicting `seq`, what it checks and does not, and whether its sending needs its founder.|
|R2-11|Medium|§16; step 9|The two stops on lot approval exist only in the tool.|Both become verifier checks with reason codes; the reviewer's decision is a named declaration.|
|R2-12|Medium|step 6; §16; §6.4|Step 6 does not say that purpose, role and payload type are checked.|Step 6 names what each entry type requires; a vector with a `reject` envelope in an approval.|
|R2-13|Medium|step 12; §28|Nothing the verifier reads says which anchoring branch a log is in. Leaving out the anchor records switches the validity rule off.|The branch reaches the verifier from outside the package; a missing anchor record then counts.|
|R2-14|Medium|step 10|The PC-7 check compares the holder's arrival time with a time a founder types, and tests only the last criteria file.|A bound no founder types; the file in force at commissioning.|
|R2-15|Medium|§19; step 5|An entry has no lower time bound. History left without runs and anchored later reaches CONSISTENT_WITH_EXCEPTIONS once one later day is complete.|Print the first carried day, the days bounded only by a later day and the longest delay; say where the ceiling of PC-6 is fixed.|
|R2-16|Medium|§3; §25.2|The format trust root covers the Markdown text only; the definition files travel unchecked and the notice is sent once.|The format covers text and files; the verifier checks `definitions/`; a further notice for a new format.|
|R2-17|Medium|step 15; §28|CONSISTENT can stand beside closure lines that contradict the pilot's hypothesis. No fixed sentence says what a verdict does not cover.|One more fixed sentence; each closure line prints the bound and the labels.|
|R2-18|Medium|§10; rules table|With the gateway key and the spool head, the first segment stored under a sequence number wins. The real chain is refused for good and leaves no trace.|Keep a second verified segment as evidence under a hold; say how a displaced chain is admitted.|
|R2-19|Medium|§9; §6.1|A reading carries the register value twice, `count` and `raw`, with no rule on agreement.|One member, or a stated decoding with a check and a vector.|
|R2-20|Medium|§15; §16|The report shows neither findings that fired without deciding inside a lot nor unused lot sequence numbers.|Print both per lot.|
|R2-21|Low|§24|The restore check repeats step 5 and draws no conclusion from the two heads it prints.|State what the check adds and what is printed when the heads differ.|
|R2-22|Low|step 11; §25.3|PENDING is judged at a time the builder states, compared with nothing.|Refuse a `built_at` before the day after the last carried day; print the deadline.|
|R2-23|Low|§3; §6.1|The time form is a pattern; calendar validity and second 60 are not ruled.|State the valid ranges; vectors for the refusals.|

Third lens: whether two people can build and operate it.

|Id|Severity|Where|Finding|What was required|
|---|---|---|---|---|
|R3-01|High|§19; §25.2; §30; §33|The 19 tables have no place for the bytes of records, signed lots, decision inputs or a segment index, though ingestion, the package and restore need them.|For every hashed object say where its canonical bytes are stored, with the retention and deletion rule.|
|R3-02|High|§16|The approver's check before a lot approval cannot be made: the verifier reads packages only, and a pending lot is in none.|State what the approver runs and on which inputs, inside the count of commands.|
|R3-03|High|§33; §6.2; §19|The restore procedure cannot pass its own head test: re-ingestion appends entries with fresh salts. Host 2's copy is undefined.|Say what host 2's copy holds, how readings are rebuilt without new entries, the backup interval and the expected verifier output.|
|R3-04|High|§4.4; §12.1; §15|Behaviour that exists only in `ENV-C` must be tested at EG-4, before `ENV-C` exists. The environment model does not say how.|Fix the environment model and the keys per environment; say how a test object can never be read as pilot evidence.|
|R3-05|High|§12.1; rules table|One decision per rule and reading gives about 70,000 decision records a day and millions of package files. No volume is computed.|A volume budget per table and package path; then choose the subject of the door rules and a package layout.|
|R3-06|High|§28; §27; §23|As R2-02: no step checks that both founders recorded a receipt, yet sentence 6 says so.|A check with a reason code; the comparison recorded; sentence 6 as a limit.|
|R3-07|High|§38; §3; §29|The 65 open points have no order of decision. Thirteen belong to "a later draft" and 26 to parties engaged after the sealed run.|Sort into what closes before doc 16 BL-034, before each later item, and before `ENV-C` only; name the item blocked and who owes it.|
|R3-08|High|§36; §22|The anchoring inventory is not enough to sign the criterion of doc 16 BL-027: it does not separate existing code from new and sums whole items.|List per branch what is reused, changed and new; decide the ledger path on `ENV-A` and `ENV-B` before signing.|
|R3-09|High|§1; §12.2|At 28,184 of 30,000 words the text owes more than the margin. The predicates stay in a frozen Version 1 document.|Decide where the predicates live and count them; cut what is not specification.|
|R3-10|Medium|entities; §8|A device event has no field for a new profile, image hash, firmware or replacing device. DQ-020 then quarantines everything after a re-profiling.|Give the event the fields; say from which records the values in force derive.|
|R3-11|Medium|entities; §18|A party's address, functions and declaration are fixed at enrolment; no command changes them; one column is circular.|Say how they change at a log position, within the counts of doc 15.|
|R3-12|Medium|§30; entities|Constraint lines mix database constraints with application rules. The slot exclusion needs a value its table lacks.|Mark each line by kind; give `lot_slot` the value; extend the spike of doc 16 BL-029.|
|R3-13|Medium|§8; §9; §10; §34|Doc 20 changes acceptance tests of doc 16 BL-037, BL-038 and BL-040 without saying so, and places the EG-4 drills before EG-5.|List every difference with its backlog item; state the gate per drill.|
|R3-14|Medium|§19; §20|Three links have no form: host 1 to host 2, a founder's machine to the system, first signer to second.|Specify content, direction, authentication and failure behaviour; say whether any is an interface of doc 15 §5.7.|
|R3-15|Medium|§25.1; §25.4; §27|In routine use the verifier cannot return CONSISTENT. Which verdict lets a founder sign is not said.|State per act the verdict and checks that must hold and the expected `not-run` reasons.|
|R3-16|Medium|§20; §21|The 48-hour rule leaves one upgrade attempt. The proof is over a file that neither feed nor package contains.|Separate upgrades from the daily run; carry the stamped file in the package and on the feed.|
|R3-17|Medium|§20; §23; §32; §34|The founders' recurring acts are not counted; who starts the daily run is open; nothing covers an absence of both.|One table of recurring acts; a scheduled run under an account the assistant cannot use.|
|R3-18|Low|entities; §31|Columns, a parameter and states that nothing uses, against the entity file's own statement.|Remove them or name their user.|
|R3-19|Low|§1|Doc 20 does not say that it leaves doc 16 BL-033 undone or what adoption will cost.|Say so in section 1; list what adoption requires.|

Count by severity.

|Lens|Critical|High|Medium|Low|All|
|---|---|---|---|---|---|
|First (R1)|0|7|12|2|21|
|Second (R2)|2|8|10|3|23|
|Third (R3)|0|9|8|2|19|
|All|2|24|30|7|63|

## 3. What the first reading found sound

The three readers' statements are merged. Each describes the draft before the amendments; the second reading repeated the checks marked "repeated" on the amended text (section 6).

|Statement|Checked against|
|---|---|
|The nine generated tables equal the definition files and the text is under the limit.|The generator's check mode, run in the folder: 9 tables, 28,184 words. Repeated.|
|Doc 20 adds no table, entry type, command, typed exception, verdict, state or rule to doc 15. A sixth hold reason and the seven envelope purposes are new values, not counted items.|A count of the definition files against doc 15 §5.4 and §5.7. Repeated.|
|What the definition files call doc 15 verbatim is verbatim, and the files agree with one another.|A script comparing names, state lists and references between files. Repeated in part.|
|The sampled citations of the borrowed standards are accurate.|The opened texts of RFC 8785, RFC 8032, RFC 6962, RFC 9162 and RFC 3161 and the OpenTimestamps sources.|
|The Merkle rule, the separation of the twelve tags, the signature acceptance rule, the strict parsing rule of the canonical form and the salted commitment hold: no second-preimage route and no second accepted encoding was found, except the two cases reported as R2-19 and R2-23.|Byte counts made by hand; the RFC sections named above; the marks of doc 20 §25.2.|
|The claims discipline holds, and proposed behaviour is not written as existing.|The claims lint (0 candidates); a word search; the repositories at the basis commit, which hold no database, gateway agent, time-stamp client or backup code.|
|The disclosure that doc 14 AF-19 asked for is in the header and in section 1.|Doc 20 §1 and §3.|
|The exception table that AF-23 and doc 16 BL-033 asked for exists, with succession as the fifth exception, and permits no change of an entry, a checkpoint or an approved lot.|Doc 15 §5.4.|
|The two wordings doc 15 Annex A.7 left "Not closed" are each carried in one sense: the inspection without notice is not a visit and has a display reading; a lot takes the tier of its approval day.|Doc 15 §13.3 and CH-07.|
|A rewrite after delivery fails on the user's copy of a receipt; a holder who does not answer leaves the verdict at best INCOMPLETE and no lot at T3; an omitted segment can lower a lot's energy and cannot raise it.|Doc 15 §7 (PF-6), §8 and CH-11, item 5.|
|The four second-anchor cases and the timing figures equal doc 15.|Doc 15 §6.2 and CH-11.|
|The anchoring table of section 36 did not overstate: its figures were size classes of doc 16 and the sums were right. The table has since been cut.|Doc 16 §5.1.|
|Every code citation opened describes the code as doc 20 says.|The files the readers opened, at commit 78e8e3c.|
|Where doc 20 is stricter than doc 15 at a cost in waiting time, it says so at the place.|Doc 20 §15, §16, §18.|
|The draft states its own incompleteness, and its cross-references and identifiers resolve.|The cross-reference and identifier checks. Repeated.|

## 4. The architect's response

"In part" means accepted in part. No finding was refused, and the architect found none wrong on the evidence.

|Id|Response|What changed|What remains, and with whom|
|---|---|---|---|
|R1-01|In part|§1, item 7: no code reads the files and none can as they stand; the form a file that code reads must take|The files were not given that form. Founders, before adoption (SP-02)|
|R1-02|In part|§1, item 9: the draft is declared incomplete; §11 to §17 are not a text to build from|Predicates, inputs objects, file forms. Next pass, then founders (SP-03)|
|R1-03|Accepted|§38: a register with classes F, B and C; class F is decided by the founders before the vector author starts|The decisions. Founders|
|R1-04|In part|§29: the two ways of making a package vector and what each shows|Choice and estimate. Founders, before doc 16 BL-052 (SP-48)|
|R1-05|Accepted|§12.1, "Release in force": fail-closed; lot guard; step 10|Stricter than doc 15. Founders, adviser|
|R1-06|In part|§25.1: the format identifier covers a list of nine hashes; §1, §2 and §33 to §38 are outside; step 2 checks `definitions/`|A format change in a running log. Founders, holder (SP-43)|
|R1-07|In part|§37: adoption is a signed tag and a record that answers each section, table and register row|No identifier per proposal; the act. Founders|
|R1-08|In part|§37: ownership before and after adoption; the set is stated as five documents|Disposition lines in docs 15 and 16; acceptance of the size. Founders|
|R1-09|In part|§12.1, "Parameters": one home each; §7 cut to nine constants|§12.3 still prints defaults. Founders, adviser|
|R1-10|Accepted|§3: three statuses defined, none sourced; the basis of the three values in notes; the hard class of DQ-017 quarantines|The three values. Founders, adviser (SP-17)|
|R1-11|In part|§1, item 1 corrected; unrendered fields deleted from the eight files|A basis mark in every table and a check on unrendered fields need the generator (SP-54)|
|R1-12|Accepted|§28: seven sentences, printed by the verifier; manifest member `sentences` removed|The wording. Founders|
|R1-13|In part|§6.7: eleven files by name, SHA-256 and retrieval time|Addresses were not recorded; the files are outside the folder; doc 19 is unedited. Founders' log of EG-1 (c)|
|R1-14|Accepted|§1, item 5|Nothing|
|R1-15|In part|§3: a rule is written once; duplicates removed in §13, §16, §19, §24|The generator still holds normative text (SP-54)|
|R1-16|Accepted|§19, "Start of a log": entries 1 to 4 in one transaction; step 4|Founders, at adoption|
|R1-17|In part|§38: identifiers, class and decider per point; no draft decides|Proposals have no identifier; named persons (doc 16 BL-002)|
|R1-18|In part|§25.3: `holder.contact` in both variants; §28: a `HOLDER` line with its source|Publication by the holder itself. Founders, holder (SP-39)|
|R1-19|Accepted|§23, "Limits": the three waits and their worst case|The receipt interval. Founders, holder (SP-37)|
|R1-20|In part|§35: what the generator's check must fail on|The generator was not changed for this (SP-54)|
|R1-21|In part|Status lines at the head of §6, §8, §16 and §23|Table legends; a line per section|
|R2-01|Accepted|§25.1, §25.3: the log from entry 1 to `last_seq`, fixed at the latest agreed checkpoint; `PACKAGE` line; sentence 7; step 13|Nothing|
|R2-02|Accepted|Step 13: a record under each of two personal keys; `host_lines` in the record; sentence 6 reworded|Nothing|
|R2-03|In part|§16, stop 1; steps 6 and 9|It rests on host 2's address. Founders, holder (SP-27)|
|R2-04|In part|§14; §15, "What the tier rests on"; step 9; sentence 7|Whether the verifier reads the observer's document. Founders, reviewer (SP-24)|
|R2-05|Accepted|§26: input form `party-address`; §18, "Labels"; step 10|How the holder knows a party's address (SP-29)|
|R2-06|Accepted|As R1-05; stage 1 always runs; the approval names three files|Founders, adviser|
|R2-07|In part|As R1-12; `disclosure` checked at step 3|The vector case was not added: it has no object|
|R2-08|In part|§29: each blocked case names its blocking point; position from 0 (§9); spike before vectors (§6.7)|SP-03, SP-22, SP-34, SP-46|
|R2-09|Accepted|Step 8 recomputes every hold; step 9 gives `pending`|A time limit. Founders, adviser (SP-27)|
|R2-10|In part|§20, "Host 2"|Authentication of the link; protection of the copy (SP-32)|
|R2-11|Accepted|§16, "Stops"; step 9; a `review_opinion` declaration|Founders, reviewer|
|R2-12|Accepted|Step 6, reason `purpose`; §29|Values given by reference only|
|R2-13|Accepted|§26; step 12|Nothing|
|R2-14|Accepted|Step 10: PC-7 by arrivals in a receipt|Nothing|
|R2-15|In part|§20, "Coverage"; §28: a `BOUNDS` line|The ceiling of PC-6. Adviser, reviewer (SP-47)|
|R2-16|In part|As R1-06|SP-43|
|R2-17|Accepted|§28, sentence 7; step 15|Nothing|
|R2-18|In part|§10, step 3: a second verified segment is kept and held; step 7|Admission of a displaced chain. Founders, adviser (SP-14)|
|R2-19|Accepted|§9: one member, `count`|Founders|
|R2-20|Accepted|Step 9: two printed lines per lot|Nothing|
|R2-21|Accepted|§24: definition of `head-match`; §33, step 5|Founders (SP-42)|
|R2-22|Accepted|Step 2, reason `built-at`; the deadline on each `SECOND-ANCHOR` line|Nothing|
|R2-23|Accepted|§3: ranges; §6.1, rule 10; §29|Nothing|
|R3-01|In part|§30, "Bytes": hashed objects are kept in the raw store; `raw_object` gains three columns|Retention and deletion. Counsel (SP-52); the spike|
|R3-02|Accepted|§16, "Approval": a confidential package and a verifier run|Founders accept or change the path|
|R3-03|In part|§33 rewritten: bodies from host 2; no entry appended|Copy intervals; protection of the copy (SP-42, SP-32)|
|R3-04|In part|§4.4: one database, log and chain per environment; test logs under test keys|Keys in `ENV-A` and `ENV-B` (SP-07)|
|R3-05|In part|§12.1, "Volume": the figures, stated as not usable|Budget, subject, layout. Founders (SP-18)|
|R3-06|Accepted|As R2-02|Nothing|
|R3-07|In part|§38: classes, with the item blocked|Named persons (doc 16 BL-002)|
|R3-08|In part|§36 cut to a note on what the inventory must hold|Inventory, figures, decision. Founders (SP-36, SP-55)|
|R3-09|In part|Cuts in §7, §36, §37, §38|Where the predicates live (SP-03)|
|R3-10|Accepted|`device_event` gains four columns; §14: values in force|Founders, at adoption|
|R3-11|Accepted|§18, "Changes": a further `enrol`; two columns removed|Founders, at adoption|
|R3-12|In part|§30: each constraint marked by kind; `lot_slot.slot_end`|The spike extension. Founders|
|R3-13|Accepted|§37, "Differences"; §9; §34|The decisions. Founders (SP-56)|
|R3-14|In part|§20; §32: the host link is internal|SP-32|
|R3-15|In part|§25.4|The approver's package; the public variant (SP-45)|
|R3-16|Accepted|§21: upgrades on their own schedule; `proofs/<day>.input`|Interval and spike (SP-34)|
|R3-17|In part|§34: a table of recurring acts; a scheduled run|SP-53, SP-41|
|R3-18|Accepted|Four columns and one parameter removed|Nothing|
|R3-19|Accepted|§1, item 5; §37|The sizing (doc 16 BL-002)|

Counts: 30 accepted, 33 accepted in part, none not accepted. After the response the generator counted 29,371 words.

By its own note the architect also made cuts that no finding asked for, to stay under the limit, among them the diagrams of sections 5, 10 and 27. The response added one verifier input form, three report lines, a seventh fixed sentence, two package paths and eight columns, and removed three manifest members. It added no item that doc 15 §5.4 or §5.7 counts.

## 5. Rule predicates

**What was written.** After the response a separate run wrote, in the rule definition file, a predicate for each of 43 class entries of the fourteen rules, the terms of each rule, the reasons for 20 card classes and 15 card provisions that are not carried, and a member `engine` that states the notation, the order of classes, the points at which rules run, the record-only window, the released files and what is not stated. It changed the generator in its rule table only, added the paragraph "Classes" to doc 20 §12.1 and the row SP-57 to doc 20 §38, and rewrote doc 20 §1, item 9. The predicates are printed in no table. They are therefore outside the generator's count; doc 20 puts them at about 7,600 words, and the second reading counted 7,576. With them the normative text is about 37,300 words. The writer's report says: "Nothing here was checked by anyone but the drafting pass. Every predicate was written from the cards, doc 15 and doc 20 on paper; none was executed against data, and no second reading has compared them with the cards."

**What the checker corrected.** A further run read all 43 entries against doc 06a and doc 15. In its words: "Checked on paper, with one small arithmetic script for boundary values; no predicate was executed against data. This is another AI pass, not a second human reading." It made sixteen corrections. The ones that change a result: the value-conflict class of DQ-002 no longer fires on a reading that is an exact duplicate; no decision of DQ-010 decides while no solar function is pinned; the form classes of DQ-026 each have one subject; the chain lookup of DQ-027 sets a conflicting segment aside; catch-up runs subject by subject; DQ-028 requires more than one slot, as its card does. It raised the entries marked as proposals from 37 to 42 of 43. It reported and left uncorrected, as outside its sections: a contradiction between doc 20 §35 and doc 20 §1, item 9 (section 6); a reference to this document, which did not yet exist; and the older word count in README.md (section 8).

**What the checker could not confirm.** For the 42 entries marked as proposals the card or doc 15 supports the class name and the severity, not the exact predicate. No card predicate exists for the one class of DQ-009, which rests on one sentence of doc 15 §5.4, or for the five classes of DQ-026. The clock limit of DQ-005 is applied to the gateway's own estimate, which no source supports. DQ-010 and DQ-017 use the AC rating where the cards use the DC nameplate, for which no column exists. The hard class of DQ-017 quarantines where the card rejects. The engine member has no source beyond the passages it cites.

**Where a decision cannot be computed.** For all fourteen rules the hash of the inputs and the bytes of a decision file cannot be computed, because the inputs object of no rule is stated (SP-03). Beyond that the checker lists: DQ-010 (no solar function, SP-20; all its parameters are placeholders, so it never decides); DQ-005 (no value for the warning band, SP-19); the day class of DQ-015 (a fitted parameter has no value, and behaviour outside a criteria bound is not stated, SP-21); DQ-026 on a refused segment and DQ-027 where a rejected segment occupies a sequence (SP-13); the holds that several classes open on an already validated slot (SP-22); the day classes of DQ-001 and DQ-002, which wait on a placeholder. Computable now on stated inputs, by the checker's list: DQ-009, DQ-028, the hard class of DQ-017, two classes of DQ-002, DQ-003, and DQ-011 and DQ-012 given a stated profile and parameter file.

**The second reading's own comparison.** Seven rules were read against their cards, and one more in the file only.

- DQ-001 (doc 06a §4.1). The three classes follow the card; the grid starts at the first interval version where the card has commissioning, and the classes are judged at other moments than the card's. All three are marked. The availability class is not carried, with a reason. The card's unit test gives one coarse interval of 14 slots and no missing slot, as the card expects.
- DQ-011 (doc 06a §4.11). Two classes equal the card in integers. The third is recorded on the returning reading and leaves the energy null, where the card joins the neighbours; it is marked. The card's unit test of five readings gives the card's result when worked by hand through the file.
- DQ-012 (doc 06a §4.12). The three classes equal the card, with one added guard that is stated. The hold covers the reading's slots, where the card holds the channel; marked. The card's unit test reproduces.
- DQ-017 (doc 06a §5.4). The soft class equals the card's formula without its DC term. The hard class differs in factor, rating and outcome; marked. The card's three test values give pass, soft and hard by hand.
- DQ-028 (doc 06a §6.3). The one class equals the card. It is the only entry not marked as a proposal, and that is correct.
- DQ-003 (doc 06a §4.3). Both disjuncts of the register-order class and the split of the time-regression class equal the card; the unit test reproduces.
- DQ-027 (doc 06a §6.2). For a key retired by exposure the card rejects the segment; the file accepts it under a hold. That is more lenient than the card. It is marked as a proposal. Doc 20 §37 lists differences from doc 15 and doc 16 only, so the founders are not asked about this one by name.
- DQ-020, in the file only. The register-jump class is not evaluated at a position where stages 2 to 5 do not run, and a stored decision is never replaced. A segment received while no release is in force is therefore never judged for a register jump. This is reported in section 6.

The class of DQ-009 can never fire: a constraint of the interval table refuses the row first. No disagreement with a card was found that the file does not mark. None of this replaces a reading by a person or a run against data.

## 6. Second reading

**Method.** Every Critical and High finding and every finding accepted in part was checked against the amended text and files. The 21 Medium and Low findings accepted in full were all checked too, but only at the passage the response names. No finding is left unchecked. "Partly closed" names what is missing.

|Id|Status|Evidence, and what is missing|
|---|---|---|
|R1-01|Partly closed|§1, item 7 says it. No file has a checkable form; the decision per file is owed (SP-02)|
|R1-02|Partly closed|The predicates exist, unprinted, uncounted and read by no person; inputs objects and three file forms are owed. Headroom is 257 words|
|R1-03|Closed in design|§38: 31 points of class F, decided by the founders before the vector author starts; 14 of them name an outside party, which the rule covers|
|R1-04|Partly closed|§29 states the two ways. Neither is chosen and no estimate exists (SP-48)|
|R1-05|Closed in design|§12.1; state table; step 10 `release-not-in-force`|
|R1-06|Partly closed|§25.1 and step 2 as stated. A format change means a new log until SP-43 is decided|
|R1-07|Partly closed|§37 defines the act by section, table and register row. A proposal inside a section cannot be accepted alone; the act is unsized|
|R1-08|Partly closed|§37 gives about 186,000 words in five documents; a count gives 186,033. Nothing is retired|
|R1-09|Partly closed|The maximum delay of the second anchor still has two homes, the constants file and the signed criterion; §12.3 prints defaults|
|R1-10|Closed in design|§3; only two statuses occur in the files (18 rule parameters, 9 constants)|
|R1-11|Partly closed|The marker claim is corrected. Unrendered normative content is now larger than at the first reading (section 5), declared in §1, item 9|
|R1-12|Closed in design|§28: "The verifier prints them itself; none is read from the package"|
|R1-13|Partly closed|The eleven hashes of §6.7 equal a fresh hash of the kept files. The files are not in the folder and no address is recorded|
|R1-14|Closed in design|§1, item 5|
|R1-15|Partly closed|§3 states the rule. The generator still holds the count line of the exceptions, a notification sentence and the reason-code pattern|
|R1-16|Closed in design|§19; step 4 `log-start`. Side effect: contradiction 2 below|
|R1-17|Partly closed|57 rows with identifiers. Deciders are roles; proposals are answered by section|
|R1-18|Partly closed|The `HOLDER` line says the pointer came from the package. No route outside QWATT exists (SP-39)|
|R1-19|Closed in design|§23, "Limits". The interval itself is the founders' and the holder's (SP-37)|
|R1-20|Partly closed|§35 states the requirement; the generator does not meet it. The counts hold by this reading's script|
|R1-21|Partly closed|Four status lines; none in a table legend|
|R2-01|Closed in design|§25.3; step 13 `later-days`; `PACKAGE` line; sentence 7. Side effect: contradiction 2|
|R2-02|Closed in design|Step 13: `receipt-one-founder` counts, `host-line-differs` fails; sentence 6 is a limit. See contradiction 5|
|R2-03|Partly closed|Steps 6 and 9 check the stop. Host 2 sends its notice "with no act of its founder" (§20), so the stop still needs no act of the other person (SP-27, SP-40)|
|R2-04|Partly closed|Stated and printed (`tier-inputs`, sentence 7). Neither remedy is chosen: T3 still rests on typed fields (SP-24)|
|R2-05|Closed in design|§26; step 10 `party-address-not-supplied`|
|R2-06|Partly closed|Intervals stay NORMALIZED. But one stage-1 class reads a released parameter and is skipped while no release is in force: contradiction 6|
|R2-07|Closed in design|As R1-12. The reason for the part not accepted holds: the manifest has no member the case could test|
|R2-08|Partly closed|§29 marks the cases. Every package case that carries a decision is blocked by SP-03, others by SP-13, SP-22, SP-34 and SP-46; §29 says EG-4 cannot be passed meanwhile|
|R2-09|Closed in design|Steps 8 and 9; the PENDING row of the verdict table. No time limit (SP-27)|
|R2-10|Partly closed|§20 states hand-over, refusal and checks. Authentication and protection of the copy are open (SP-32)|
|R2-11|Closed in design|Step 9: `stop-key-exposure`, `stop-load-test`|
|R2-12|Closed in design|Step 6, reason `purpose`|
|R2-13|Closed in design|Step 12 `anchor-record-missing`. See contradiction 5|
|R2-14|Closed in design|Step 10: "by a bound no founder types"|
|R2-15|Partly closed|`BOUNDS` line. The ceiling is not stated (SP-47)|
|R2-16|Partly closed|As R1-06|
|R2-17|Closed in design|Sentence 7; step 15 prints the bound of PC-1 and both labels|
|R2-18|Partly closed|The second segment is kept and held. How the displaced chain is admitted is open (SP-14, SP-13)|
|R2-19|Closed in design|§9: one member; no `raw` in the text|
|R2-20|Closed in design|Step 9: `lot-findings`, `lot-sequence-gap`|
|R2-21|Partly closed|The definition now contradicts §33: contradiction 1|
|R2-22|Closed in design|Step 2 `built-at`|
|R2-23|Closed in design|§3; §6.1, rule 10|
|R3-01|Partly closed|§30, "Bytes". Retention and deletion (SP-52) and the binding of a rejection's reason (SP-26) are open|
|R3-02|Partly closed|§16 states a path. Contradiction 3: its verdict, its recipient and its range are not stated|
|R3-03|Partly closed|§33 no longer makes entries anew for restored ones, but step 3 still appends entries before the record: contradiction 1|
|R3-04|Partly closed|§4.4. Which keys sign in the two test environments, and whether test keys are keys beside the five of doc 15 §5.7, is open (SP-07)|
|R3-05|Open|§12.1 states the figures and calls the result not usable. No budget per table or path, no subject and no layout is chosen (SP-18)|
|R3-06|Closed in design|As R2-02|
|R3-07|Partly closed|Classes: 31 F, 12 B, 14 C. No order inside a class; roles, not persons. See contradiction 7|
|R3-08|Partly closed|§36 says what the inventory must hold. The inventory and both figures do not exist (SP-36, SP-55)|
|R3-09|Partly closed|As R1-02. The limit is met only by the exception of §1, item 9|
|R3-10|Closed in design|Four columns in the entity file; §14|
|R3-11|Closed in design|§18, "Changes"; the party table has five columns|
|R3-12|Partly closed|Marks present. The exclusion is unverified on the managed service|
|R3-13|Closed in design|§37 lists seven differences; §34 gives the gate per drill|
|R3-14|Partly closed|As R2-10; the two other links are open (SP-32)|
|R3-15|Partly closed|§25.4 states that only FAILED stops a signature. The approver's package has no stated verdict; contradiction 2 adds a case|
|R3-16|Partly closed|The stamped file is in the package, not on the feed; the hourly upgrade is an assumption (SP-34)|
|R3-17|Partly closed|§34 has the table. Cadence, thresholds and the test environments during the pilot are open (SP-53, SP-41)|
|R3-18|Closed in design|The columns and the parameter are gone from the files|
|R3-19|Closed in design|§1, item 5; §37|

**Differences from the response.** The architect marked R2-06, R2-21 and R3-16 as accepted; this reading holds each partly closed. The architect marked R2-07 as accepted in part; this reading holds it closed in design. R3-05 is the one finding that is open: stating a defect does not answer it.

**Contradictions the amendments introduced.** Seven were found on the reading from start to end. None is a slip of a name, a number or a cross-reference, so none was corrected.

1. Restore. Doc 20 §24 gives `head-match=yes` where both recorded heads equal the hash of the entry before the restore record. Doc 20 §33, step 3, ingests anew the segments that have no receipt, and each appends an entry before step 5 signs the record. The entry before the record is then not the last entry restored, the result is `head-match=no`, and the exception table makes that FAILED. The same holds for any entry appended between the restore and the record. Doc 20 §33 nevertheless expects `head-match=yes` from the drill that EG-4 names "restore with re-ingestion".
2. Public variant. Both variants now carry the log from entry 1 (doc 20 §25.1), and entries 1 and 2 of every log are key events (doc 20 §19). Step 14 gives a public package that holds a key-event body "at best" CONSISTENT_WITH_EXCEPTIONS. No public package can then be CONSISTENT. The text does not say so.
3. The approver's check. Doc 20 §16 has the approver build a confidential package and run the verifier. Doc 20 §25.4 has the tool refuse in `ENV-C` any recipient but owner, reviewer and adviser; whether this package has a recipient is not stated. A package ends at the latest agreed checkpoint, so readings received after it are outside; what the approver does then is not stated. Which verdict permits the approval is not stated. Each such package carries the volume of R3-05.
4. Unrendered fields. Doc 20 §35 requires the generator's check to fail on a field no table renders. Doc 20 §1, item 9, keeps the predicates as unrendered normative members. Both cannot hold. The checker reported this and did not correct it. Which gives way is the decision of SP-03.
5. Sentence 6. It is printed "where the package has no anchor record". Since the answer to R2-13 the branch is told by the `ledger-account` line. Where the ledger anchor is kept and the records are left out, the report prints a missing-record line and also says "No key signed the daily checkpoint messages".
6. Stage 1. Doc 20 §12.1 says "Stage 1 always runs". The rule file skips the register-jump class of DQ-020 where stages 2 to 5 do not run, and a stored decision is never replaced. The phrase "in force" is also used in two senses: of a release that is approved, and of the files the latest release entry names.
7. Class of SP-21. Doc 20 §38 gives it class C, which blocks `ENV-C` only. Doc 20 §29 names it as blocking a vector case, which is the mark of class F.

**Observations outside the first reading's points.** They are not findings and are not counted. In the entity file the column `lot_slot.slot_end` lacks the member that says whether it may be null; the generator reads that as not null, and no rendered cell changes. In the public variant step 6 does not run, so nothing ties the builder's key to the user's trust roots. README.md, section 6, still says that every item doc 15 does not fix is marked as a proposal in the definition files; the response deleted those marks outside the entity columns.

**Counts against doc 15.** Counted by script in the files and read in the prose: 19 tables; 14 log entry types; 13 operator commands and one verifier command; 5 typed exceptions; 5 verdicts; 5 state sets with 21 states; 14 active rules; 5 keys in 3 classes; 6 roles; 9 outside functions and two single acts. These are the counts of doc 15 §5.4 and §5.7. Doc 20 adds none. The response added input forms, report lines, columns and a fixed sentence, which doc 15 does not count; the founders should know that they were added.

**In-place corrections.** None. Doc 20 and the definition files are as the predicate checker left them.

**Counts of this reading.**

|Status|Critical|High|Medium|Low|All|
|---|---|---|---|---|---|
|Closed in design|2|6|15|4|27|
|Partly closed|0|17|15|3|35|
|Open|0|1|0|0|1|
|Not checked|0|0|0|0|0|

## 7. Conclusions on the uses of the draft

|Use|Conclusion|Reason|
|---|---|---|
|(a) The text the founders read and decide on|Suitable with conditions|The draft marks what is proposed, what is not stated and who decides, and its counts are those of doc 15. Conditions: it is read with this document; the seven contradictions of section 6 are decided first; the founders read the unprinted predicates or treat doc 20 §12 as undecided; and nothing is adopted except by the act of doc 20 §37, after EG-1 (b) and (c).|
|(b) Basis for building the cryptographic profile and its vectors (doc 16 BL-034)|Suitable with conditions|Doc 20 §6 is the most complete part, and the first reading's checks of it against the opened RFCs found no defect beyond R2-19 and R2-23, since answered. Conditions: only §3 and §6 are used; the spike of doc 16 BL-028 is answered before any vector on signatures or envelopes; the founders' own reading of the three RFCs at EG-1 (c) confirms or corrects doc 20 §6.7; SP-09 and SP-10 are decided.|
|(c) Basis for the outside author's sealed vector set (doc 16 BL-052)|Not suitable|Missing: the inputs object of every rule, the forms of the rule-set, parameter and criteria files, predicates that a person has checked, the way a package vector is made with its estimate (SP-48), and the points SP-13, SP-22, SP-34 and SP-46. Doc 20 §1, item 9, itself withholds the text from a vector author.|
|(d) Basis for building the five modules|Not suitable|Missing: definition files that code can read; a subject and layout for rule decisions that give a usable volume (R3-05); a restore procedure that passes its own test; the link to host 2; the keys of the test environments. Doc 20 says that §11 to §17 are not a text to build from. The log, checkpoint, package and verifier sections are nearest.|
|(e) The normative specification of a physical pilot|Not suitable|Missing: adoption by both founders; anything built; any gate passed; any outside party engaged; the criteria file; the holder's terms; the 14 points of class C. Until adoption doc 15 prevails, and doc 15 itself is an unsigned draft.|

## 8. Relation to the earlier readings

This reading changes no finding count, no status and no suitability conclusion of doc 14 or of doc 15 Annex A. It cannot. Those are dated readings of other documents: doc 14 read Version 1, and the three readings of doc 15 Annex A read doc 15. The 90 findings of doc 14 stand as rated. The final counts of doc 15 Annex A.7 stand: of the 83 findings rated Critical, High or Medium, 65 answered in design, 15 partly answered and 3 that no design can answer. The five conclusions of doc 14 §8, as doc 15 Annex A.7 last stated them, stand: synthetic testing suitable with conditions; the four other uses not suitable. The five conclusions of section 7 above concern uses of doc 20 and are not those five.

A future reading of doc 15 could revisit the following rows of doc 15 Annex A.7 in the light of doc 20. This reading does not revisit them.

- Weakness NW-10, held partly closed because, among other things, "no specification exists". A draft now exists. It is unsigned and is not the deliverable of doc 16 BL-033.
- Point 3, on how the daily run establishes that a proof is complete and in time: doc 20 §20 and §21.
- Point 5, on the interval of the holder's receipts: doc 20 §23, where the interval is still not stated (SP-37).
- Point 9, on the notice after a lost personal key: doc 20 §16, §23 and §24, with SP-27 and SP-40, and finding R2-03 above.
- Weakness NW-5, on succession as a typed exception: the table of doc 20 §24.
- Weakness NW-6, on the inventory and the effort figure per branch: doc 20 §36, which states what is owed and supplies neither.

The two rows that doc 15 Annex A.7 added as "Not closed", on the word "visit" and on how a lot reaches T3, were assigned to the specification; doc 20 §14 and §15 carry one wording for each.

README.md was not edited. Its sections 4, 7 and 8 still say that the review has not read doc 20 and give 28,184 words. The generator now counts 29,743, and this document records two auditor-role readings. Neither reading is the review of doc 14, and neither was made by a person.

## 9. What a founder should check first

Each item can be done by one person in under an hour.

1. Run the four document checks from the folder and confirm 9 tables and 29,743 words. Then count the words of the predicates and terms in the rule definition file, which no table prints, and decide whether the limit of doc 15 CH-20 is meant to cover them (SP-03).
2. Take the unit test of the card of DQ-011 (doc 06a §4.11: five readings) and work it by hand through the three predicates of that rule in the definition file. Do the same for the three values of DQ-017 (doc 06a §5.4). Compare with the cards' expected results.
3. Read doc 20 §24 on `head-match` beside doc 20 §33, steps 3 and 5. Decide what the two heads should be compared with when a segment is ingested anew.
4. Read the last sentence of step 14 in doc 20 §27 beside "Start of a log" in doc 20 §19. Decide whether a public package may ever be CONSISTENT, and say so in the text.
5. Read stop 1 of doc 20 §16 beside "Host 2" in doc 20 §20. Name one act after a lost-key record that only the other founder can make. If there is none, R2-03 is open.
6. Fetch the five RFCs of doc 20 §6.7 from their publisher, hash them and compare with the listed SHA-256. Record address, date and reader: this starts the reading log of EG-1 (c).
7. Go through the 31 rows of class F in doc 20 §38. Mark those the two founders can decide now, and those among the 14 naming an outside party that must wait.
