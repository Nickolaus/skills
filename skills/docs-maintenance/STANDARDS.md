# Standards

Where a fact belongs, what a doc keeps, what to cut, what must survive, and how to check a claim.

## Audiences

- **People** read the README (what it is, why, quick start), guides, reference and explanations. To place content, ask: does it inform action or understanding, and does it serve learning or doing? Action and learning is a tutorial, action and doing a how-to guide, understanding and doing reference, understanding and learning explanation.
- **Agents** read instruction files. These load into every session, so each line costs context and attention every time. Keep only what an agent cannot infer from the code and would get wrong without: commands, conventions, boundaries, pointers to other docs. A project description belongs in the README. Several instruction files hold one copy between them: one file is the source, the others point to it (an import or a one-line pointer). Two instructions that contradict each other are resolved against the truth order in [SOURCES.md](SOURCES.md).
- **Both** read the glossary, design records and architecture overviews.

## Canonical homes

A fact's home is the place its reader opens first when they need it:

- How to install, build, run or test: the README quick start, or the agent instruction file for agent-only detail.
- Why something is the way it is: a design record or an explanation doc.
- What a term means: the glossary.
- Exact values, limits, field lists, formats and validation steps: the code or schema that enforces them. The doc names the file and symbol. A reference doc holds only what no code or schema states, or is generated from it, or serves readers who cannot open the code.
- How a library behaves: the library's own docs at the pinned version. Link instead of paraphrasing.

Other docs link to the home. Links point from a working note to the docs that outlive it, never the other way, because the note is meant to go. A design record or living doc states what it needs from a note itself, with its evidence ([SOURCES.md](SOURCES.md)). When the repo's own policy lets these docs link working notes, follow it and report each such link. Link to code by path and symbol (function, constant, schema file), never by line number or copied snippet. A procedure (install, run, test, release) lives whole in one doc; elsewhere, link to it and at most name its single command. Restate a fact outside its home only when the reader would otherwise leave the page mid-task, and then match the home exactly.

Prefer an existing doc as a home; create a new one only when none fits.

## What a doc keeps

Keep purpose, how to use it, promises consumers rely on, trust boundaries, and why. If a routine code change would make a sentence false, and nobody would call that change a contract change, the sentence belongs in the code. A promise changes only on purpose.

When consumers depend on a contract that no published schema states, say so instead of copying the code into prose.

## Chatty: what to cut

- Narration of the work: "I've now implemented…", "Let's look at…", "In this document we will…".
- Summary, overview and conclusion sections that repeat the body; intros that announce the structure.
- Hedges, filler, enthusiasm, emoji status markers, checklists of finished work.
- Generic praise and feature lists: "robust", "seamless", "comprehensive".
- Restatements of code: validation rules, limits, key lists, function walk-throughs, pasted config.
- Advice true of any project: "write tests", "follow best practices".
- The story of how the code got here, in a living doc.

## What must survive

Cutting, merging or deleting never loses:

- a fact, or the only example of something;
- a reason: why this and not that, and the alternatives rejected;
- a constraint, and where it comes from;
- a warning, gotcha or lesson from an incident, stated as a rule;
- a non-obvious invariant, a security note, an owner or contact;
- migration steps someone on an older version still needs;
- the only link to something.

When the only copy sits in a doc that is going, move it to its home first. A fact the code or a schema states needs no copy in a doc: the code is its home.

## Checking claims

Checkable claims are concrete: a file path, a command, a script name, a config key, an environment variable, an API name or signature, a default value, a version, a stated behaviour, a count.

Check each by opening its source as [SOURCES.md](SOURCES.md) describes: the path exists, the command is defined (`package.json` scripts, `Makefile`, CI), the key is read by the code, the default matches the code or the library at the pinned version. Run a command only when it is read-only, such as `--help` or `--version`; otherwise read its definition.

A correction replaces the claim with what the evidence states, and nothing more. When the evidence does not state the corrected text directly, the claim is unverified.

Claims about intent (plans, roadmaps, opinions) cannot be checked against code. Judge them by their doc's purpose: a stale roadmap in a living doc is unverified.

## Diagrams

A diagram kept as its own file and not a design record is checked like a doc, but never redrawn: rewriting a drawing loses its layout and intent, so a mismatch with the code is reported, not fixed. A diagram written as text inside a doc is fixed like the rest of that doc.
