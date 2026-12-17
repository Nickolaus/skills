# Assessing docs

How to judge a doc, where its facts belong, and what may go.

## Kinds

Every doc is one of four kinds. The kind limits its verdicts.

- **Living doc**: describes how things are, or how to do something, now. Any verdict.
- **Design record**: states intent and carries an explicit status or a tooling check (see [SOURCES.md](SOURCES.md)), such as a decision record, an architecture model kept as code, or the glossary. When the repo states its own policy for changing design records (in its agent instructions, contributing guide or record index), follow that instead of this paragraph. Otherwise, edit it in place while its scope and intent stay the same: a moved path, a renamed module, a broken link, a detail the code has since settled. When the code shows the intent itself has changed, that is drift: flag it, and propose a new record that supersedes it, with a "Superseded by" line on the old one. A superseded record stays; add its "Superseded by" line when missing.
- **Record**: a changelog or release notes, the history of what changed. Its claims describe their own time, so it takes only keep or flag.
- **Working note**: what a session or an investigation left behind: research notes, session summaries, progress and status reports, `IMPLEMENTATION_SUMMARY`-style files, plans and TODO lists, scratch notes, `FINAL` or `v2` copies. A date in the file name does not make it a record. Read it against the code as it is now, then choose:
  - **delete**: nothing in it is still true and needed;
  - **merge**: its decisions, reasons, constraints and gotchas still hold; they move to their homes, then the file goes. A decision with its reasons and no design record to hold it gets a proposed decision record in the repo's format (a `create` row);
  - **keep**: it is still the best home for something true and needed, such as a sourced research note behind a current decision;
  - **flag**: you cannot tell. Ask the human the one question that decides it.

## Diagrams

A diagram kept as its own file and not a design record is reviewed like a doc, but never redrawn: rewriting a drawing loses its layout and intent, so a mismatch with the code becomes a flag. A diagram written as text inside a doc is fixed like the rest of that doc.

## Audiences

- **People** read the README (what it is, why, quick start), guides, reference and explanations. To place content, ask: does it inform action or understanding, and does it serve learning or doing? Action and learning is a tutorial, action and doing a how-to guide, understanding and doing reference, understanding and learning explanation.
- **Agents** read instruction files. These load into every session, so each line costs context and attention every time. Keep only what an agent cannot infer from the code and would get wrong without: commands, conventions, boundaries, pointers to other docs. A project description belongs in the README. Several instruction files hold one copy between them: one file is the source, the others point to it (an import or a one-line pointer). Two instructions that contradict each other are resolved against the truth order, or flagged.
- **Both** read the glossary, design records and architecture overviews.

## Canonical homes

A fact's home is the doc its reader opens first when they need it:

- How to install, build, run or test: the README quick start, or the agent instruction file for agent-only detail.
- Why something is the way it is: a design record or an explanation doc.
- What a term means: the glossary.
- Exact API, config or schema: a reference doc, or the code itself when the code already states it. Link to the code instead of restating it.
- How a library behaves: the library's own docs at the pinned version. Link instead of paraphrasing.

Other docs link to the home. A procedure (install, run, test, release) lives whole in one doc; elsewhere, link to it and at most name its single command. Restate a fact outside its home only when the reader would otherwise leave the page mid-task, and then match the home exactly.

When no existing doc can be a topic's home, plan a new one with a `create` row. Prefer an existing doc.

## Chatty: what a trim removes

- Narration of the work: "I've now implemented…", "Let's look at…", "In this document we will…".
- Summary, overview and conclusion sections that repeat the body; intros that announce the structure.
- Hedges, filler, enthusiasm, emoji status markers, checklists of finished work.
- Generic praise and feature lists: "robust", "seamless", "comprehensive".
- Paraphrases of code that the code states more precisely: function walk-throughs, pasted copies of config.
- Advice true of any project: "write tests", "follow best practices".
- The story of how the code got here, in a living doc.

## What must survive

A trim, merge or delete never loses:

- a fact, or the only example of something;
- a reason: why this and not that, and the alternatives rejected;
- a constraint, and where it comes from;
- a warning, gotcha or lesson from an incident;
- a non-obvious invariant, a security note, an owner or contact;
- migration steps someone on an older version still needs;
- the only link to something.

When the only copy sits in a doc that is going, its ledger line moves it to a home.

## Checking claims

Checkable claims are concrete: a file path, a command, a script name, a config key, an environment variable, an API name or signature, a default value, a version, a stated behaviour, a count.

Check each by opening its source as [SOURCES.md](SOURCES.md) describes: the path exists, the command is defined (`package.json` scripts, `Makefile`, CI), the key is read by the code, the default matches the code or the library at the pinned version. Run a command only when it is read-only, such as `--help` or `--version`; otherwise read its definition.

A **fix** replaces the claim with what the evidence states, and nothing more. When the evidence does not state the corrected text directly, the row is a **flag**.

Claims about intent (plans, roadmaps, opinions) cannot be checked against code. Judge them by their doc's purpose: a stale roadmap in a living doc is a flag.
