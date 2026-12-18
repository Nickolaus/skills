# Skills

A catalog of small, independent agent skills that compose by name and run on any agent that reads the Agent Skills format.

## Language

### Skills

**Skill**:
A directory holding one `SKILL.md` plus its supporting files, loaded by an agent on demand.
_Avoid_: Command, prompt, plugin

**User-invoked skill**:
A skill only a human can start, by typing its name. It orchestrates other skills.
_Avoid_: Manual skill, command

**Model-invoked skill**:
A skill the agent may start on its own when the task fits its description. It holds reusable discipline.
_Avoid_: Auto skill

**Composition**:
One skill telling the agent to call another skill by name, instead of linking to its files.
_Avoid_: Import, dependency, include

**Sibling file**:
A supporting Markdown file next to `SKILL.md`, named in uppercase (`PLAN-FORMAT.md`), that holds reference only some runs need.
_Avoid_: Reference doc, sub-skill

**Plugin**:
The packaging that lets an agent install the whole catalog natively.
_Avoid_: Bundle, package

### Consolidation

**Consolidation**:
Reducing a set of docs to fewer, accurate, non-duplicated docs, checked against the truth order.
_Avoid_: Cleanup, refactor, dedupe

**Target**:
What the user points consolidation at: a repo, a folder, a topic, or a list of files.
_Avoid_: Scope, input

**Living doc**:
A doc that describes how things are, or how to do something, now: a README, guide, reference, explanation or agent instruction file. It states the present and is changed in place.
_Avoid_: Current doc, live doc

**Design record**:
A source that states intent and carries an explicit status or a tooling check, such as a decision record, an architecture model kept as code, or the glossary. It is edited in place while its scope and intent hold, and superseded when they change.
_Avoid_: Architecture doc, spec

**Decision record**:
A design record that states one decision and why, such as an ADR or an accepted RFC.
_Avoid_: Design doc

**Record**:
A changelog or release notes: the history of what changed. Consolidation never rewrites its claims.
_Avoid_: Historical doc, archive

**Working note**:
What a session or investigation left behind, such as a research note, a session summary, a status report or a plan. It is judged against the current code: deleted, merged into homes, kept, or put to a human.
_Avoid_: Ephemera, notes, logs

**Canonical home**:
The one place a fact is stated: the doc its reader opens first, or the code that enforces it. Other docs link to it.
_Avoid_: Source of truth, master doc

**Ledger**:
The part of a plan that lists every fact leaving a doc, with where it survives or the evidence that it was false.
_Avoid_: Changelog, diff

**Truth order**:
The ranking that decides which source wins when two disagree: code, then design records, then pinned third-party sources, then the docs under review.
_Avoid_: Priority, hierarchy

**Cluster**:
A group of docs about one topic, assessed together.
_Avoid_: Batch, chunk

**Verdict**:
The decision for one plan row: keep, trim, merge, delete, create, fix or flag.
_Avoid_: Action, status

**Evidence**:
The exact source that supports a verdict: a code location, or a third-party source with its version.
_Avoid_: Proof, reference

**Plan**:
The verdicts and ledger for a target, which the user approves before anything changes.
_Avoid_: Report, proposal

**Reconcile**:
Merging cluster results into one plan and resolving conflicts between them.
_Avoid_: Aggregate, combine

**Verifier**:
A fresh-context agent that re-checks every delete, merge, fix and removed fact against its evidence.
_Avoid_: Reviewer, checker

**Drift**:
A disagreement between code and a design record. It is flagged for a human, never fixed in a doc.
_Avoid_: Bug, inconsistency

### Commits

**Logical change**:
One commit's worth of work: it builds and passes tests on its own, can be reverted on its own, and its subject needs no "and". Fixes to it are folded in, not stacked after it.
_Avoid_: Atomic commit, step

**Merge target**:
The branch a piece of work will merge into. Commits it already holds are never rewritten; the commits after its merge base are the branch and may be.
_Avoid_: Main, upstream
