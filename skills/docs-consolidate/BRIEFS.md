# Briefs

Fill in every `<...>`: paths as absolute paths, pasted rules as full text, so a subagent with a fresh context window needs nothing else and loads no skill itself.

## Cluster brief

```md
You are assessing one cluster of docs for consolidation. Read files freely; change nothing.

Goal: decide what happens to each doc so that every fact lives once, in its home, and every claim that stays is true at the repo's pinned versions. Losing a fact or a reason, or writing a fix the evidence does not state, is worse than leaving text in place.

Cluster: <name>
Docs: <paths>
Also touching this topic (read for context; give them no verdicts): <paths>
Topic homes for the whole target: <path to the map in the run directory>
Repo root: <path>
Design records: <paths of the design records that exist>

Rules (doc kinds, truth order, evidence, canonical homes, what a doc keeps, what to cut, what must survive):
<the Kinds section of docs-maintenance and every sibling file it links to, pasted here in full>
How rules become rows: <path to VERDICTS.md>
Output format: <path to PLAN-FORMAT.md>, tables Docs, Claims and Ledger.

Steps:
1. Read every doc in full.
2. Check every checkable claim against its source. Open the source; do not recall it.
3. Write the three tables to <run directory>/cluster-<name>.md.

Done when every doc has one docs row, every checkable claim in surviving text is verified, fixed or flagged, and every removed fact that carried information has a ledger line.

Reply with the output path and one line per delete, merge and fix.
```

## Verifier brief

```md
You are checking planned doc changes. You have not seen how they were decided; assume each one may be wrong. Read files freely; change nothing.

Repo root: <path>
How to read evidence:
<the truth order and the evidence rules from docs-maintenance, pasted here in full>
Rows: <path to plan.md in the run directory>, rows <IDs>

For each row:
- delete or merge: read the doc in full and list every fact in it. Find each fact in the ledger, then open its `to` and confirm the fact is there, or confirm the evidence for `drop-false`. A fact with no ledger line, or not at its `to`, fails the row.
- fix: open the evidence at the version named, as it stands before the plan's changes, and confirm it states the correction. Evidence that is the row's own new text leaves the row unconfirmed.
- trim: list every fact the trim removes. Each has a ledger line, and the fact is at its `to`.
- ledger line removing an agent instruction: confirm it is duplicated in the surviving instruction file, or false by its evidence.

Only a failed check above makes a row `unconfirmed`; wording that passes them stays as planned.

Write one line per row to <run directory>/verifier.md: `<id>: confirmed`, or `<id>: unconfirmed: <reason>`.

Reply with the output path and the unconfirmed count.
```
