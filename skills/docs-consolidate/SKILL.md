---
name: docs-consolidate
description: Consolidate the docs in a repo, folder, topic or file so each fact lives once, in the right doc, and holds against the code and pinned library versions. Plans first, changes files only after approval.
disable-model-invocation: true
---

# Docs Consolidate

Turn a sprawling doc set into a small one a reader can trust. A finished run leaves:

- each fact stated once, in its **canonical home**, with links where other docs need it;
- each doc serving one audience (people, agents, or both) and one purpose;
- each kept claim true against the **truth order**;
- each rationale, constraint and gotcha still findable after the doc that held it is gone;
- no link, from any file, pointing at a removed doc or section.

Fewer words is the result, not the goal. A run that cuts half the text but loses one reason or writes one unsupported "fix" has failed.

The **target** is what the user named: a repo, a folder, a topic or files. With none named, ask. The target bounds what you change, not what you read: duplicates, homes and evidence outside it all count. Changes you would make outside it go in the plan as suggestions, not rows; only inbound links get repointed everywhere.

A run moves, checks and trims what the docs already say. A question that needs a new or changed decision, requirement or scope becomes a `flag` holding that question.

A run changes doc files only and leaves them uncommitted. Any other change it would make goes under "Suggestions outside the target".

Call the Skill tool with "docs-maintenance".
It holds the rules every step applies: read design records first, doc kinds, the truth order and evidence, canonical homes, what a doc keeps, glossary terms, what to cut and what must survive. If it cannot be loaded, stop and tell the user to install docs-maintenance alongside this skill. [VERDICTS.md](VERDICTS.md) turns those rules into plan rows.


## Process

Keep every artifact in a run directory, `<OS temp dir>/docs-consolidate-<timestamp>/`. Each stage writes its result there as a file, and later stages read the files, not their memory of them. A small target shortens each stage but skips none, and the verifier runs whenever the plan has a risky row.

### 1. Inventory

List every doc in the target: Markdown, MDX and plain text, plus agent instruction files (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/`, `.github/copilot-instructions.md` and their kin) and diagram files, at any depth. For a topic, search for its terms and their glossary synonyms, not only file names. Leave out vendored, generated and build trees.

For each doc, record its kind, audience and purpose, its word count, and its inbound links from any file, code and CI config included. Record the baseline: docs, words, words in agent instruction files, broken links.

Done when every file in the target is in the inventory or listed as left out, with a reason.

### 2. Map topics to homes

Group the docs into **clusters** by topic, not by folder, so docs that repeat each other land together. A doc that spans topics joins its main cluster and is noted as touching the others. Working notes join the topic they are about; when they are too many or too long to read alongside that topic's living docs, they get clusters of their own.

For each topic, choose the one doc that should be its canonical home, by the canonical-home rules. Prefer an existing doc; a new one gets a `create` row. Write this map to the run directory; every merge and move follows it.

Done when every topic has exactly one home and every doc is in exactly one cluster.

### 3. Assess

With about 15 docs or fewer, or a set that fits comfortably in your context, assess it yourself as one cluster. Otherwise dispatch one subagent per cluster, in parallel, each started with a fresh context window and given the cluster brief from [BRIEFS.md](BRIEFS.md). Without subagents, assess clusters one at a time and write each result before starting the next.

For each cluster, following the rules and [VERDICTS.md](VERDICTS.md):

1. Read every doc in full. Judging a doc from its name or its first screen is the most common failure.
2. List each checkable claim and check it against the truth order.
3. Give each doc one verdict, and log every fact that is removed, moved or changed in the ledger, in the format of [PLAN-FORMAT.md](PLAN-FORMAT.md).

Done when every doc has one verdict; every checkable claim in surviving text is verified, fixed or flagged; and every removed fact that carried information has a ledger line naming where it survives, or the evidence that it was false.

### 4. Reconcile

Gather all cluster results into one plan and run every check in [RECONCILE.md](RECONCILE.md), even when there is only one cluster. Resolve each finding by changing rows, then run the checks again.

Done when a full pass finds nothing.

### 5. Verify

Dispatch a **verifier**: a subagent started with a fresh context window, given the verifier brief from [BRIEFS.md](BRIEFS.md) and the risky rows (delete, merge, trim, fix, and every ledger line that removes a fact or an agent instruction) with their evidence, and none of the reasoning behind them. Without subagents, run the brief yourself, re-opening every source instead of recalling it.

For each unconfirmed row, either correct it from newly opened evidence or turn it into a flag. Send every corrected row to a fresh verifier again; a row it still cannot confirm becomes a flag.

Done when every risky row is confirmed or flagged.

### 6. Present the plan

Write `plan.md` to the run directory in the format of [PLAN-FORMAT.md](PLAN-FORMAT.md). In chat, give:

- the plan file's absolute path;
- the baseline against the projected result: docs, words, words in agent instruction files;
- row counts per verdict;
- every delete, merge and fix, one line each;
- the number of flags, with every **drift** item listed.

Ask the user to approve all rows, rows by verdict, a list of row IDs, or none. Wait for the answer. Only a reply to the presented plan approves rows; the request that started the run approves none, whatever it says. If the user edits rows, run Reconcile again on the changed plan. Rejecting a row also rejects every row that depends on it, such as a merge into a doc whose `create` row was rejected.

### 7. Check before writing

In a git repo, look for uncommitted changes in the files the approved rows touch. If any exist, name them and ask whether to continue or stop so the user can commit or stash first. Outside git, say there is no undo and ask once.

### 8. Apply

Apply the approved rows only, as planned. Every sentence you write comes from the doc set or from a row's evidence; a claim found in neither does not go in. A merge moves the source's surviving sentences into the home's structure, then deletes the source. Each sentence keeps its wording unless a row gives its new text or it has a defect that step 2 of docs-maintenance names. Repoint every link to a removed doc or section, in any file.

### 9. Check the result

1. Re-read each changed doc in full: it reads as one doc, with no dangling "as mentioned above", no new duplicates and no point stated twice in a section. Headings and line wrapping match the doc's conventions.
2. Diff each changed doc against its old text: every removed sentence has a ledger line or is chatter.
3. Every ledger fact with a home is now in that home.
4. No link or anchor points at anything removed.
5. Run the repo's own doc checks if it has any (link checker, Markdown lint, check script).

Report the files changed and removed, the baseline against the actual result, and the flags left for a human; in git, include `git diff --stat`.

Done when every approved row is applied and every check passes, or each remaining failure is reported.
