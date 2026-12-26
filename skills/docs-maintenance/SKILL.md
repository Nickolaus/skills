---
name: docs-maintenance
description: 'Keep the docs true as the code changes, so each one states the present instead of piling up history. Use before you plan or edit a doc or an agent instruction file (such as AGENTS.md), after changing code, config or commands that a doc describes, before writing a summary or report file, and when reviewing doc changes. Not for writing skills.'
---

# Docs Maintenance

Keep the docs true while the work changes what they describe. A finished change leaves:

- each doc stating what is true now, plus lasting lessons stated as rules;
- each fact stated once, in its **canonical home**, with links where other docs need it;
- each claim you wrote true against the code and the pinned library versions;
- the story of the change in the commit or pull request, or in the repo's decision or incident records where they exist.

Read [STANDARDS.md](STANDARDS.md) and [SOURCES.md](SOURCES.md) in full before you plan an edit. A subagent you give doc edits or a doc review loads this skill, or gets this file pasted into its brief with the absolute paths of its sibling files.

## Kinds

Every doc is one of four kinds.

- **Living doc**: README, guide, reference, explanation or agent instruction file. Change what no longer matches the present.
- **Design record**: states intent and carries an explicit status or a tooling check, such as a decision record, an architecture model kept as code, or the glossary. Follow the repo's own policy for changing design records when it states one. Otherwise edit in place while its scope and intent hold. When the code shows the intent has changed, that is **drift**: leave the record as it is, tell the user, and propose a new record that supersedes it. A superseded record stays; add its "Superseded by" line when missing, since that link leaves its scope unchanged.
- **Record**: a changelog or release notes. Add entries; never rewrite past ones.
- **Working note**: what a session or investigation left behind, such as a research note, session summary, status report, finished plan, TODO list, scratch file or `FINAL` copy. A date in the file name does not make it a record. Write what it would hold into its living doc or design record instead.

## Process

1. **Find the home.** Read the project's design records first when they exist; the docs must agree with them. Then find the doc where the fact belongs ("Canonical homes" in [STANDARDS.md](STANDARDS.md)) and read it in full, with the docs it links to.
2. **Change in place.** Replace what is no longer true; reshape the section when new content changes its structure. Write with the glossary's terms, and match the doc's heading style and line wrapping. Cut what [STANDARDS.md](STANDARDS.md) lists as chatty in the parts you touch, and keep everything it lists as what must survive. Text that is true and not chatty keeps its wording, where it stands or wherever you move it. Change a sentence only to fix a named defect: false, stale, chatty, duplicated, in the wrong home, off the glossary's terms, breaking a repo rule, broken by its new place, or misread in a way you can state.
3. **Check every claim you write** against [SOURCES.md](SOURCES.md), as "Checking claims" in [STANDARDS.md](STANDARDS.md) describes. A claim you cannot verify stays out.
4. **Fix the neighbours.** Direct neighbours are the docs that link to or from a doc you touched, and the README or index in its folder. Remove duplicates of what you changed there, and repoint every link to anything you moved.
5. **Decide whether the work is yours.** Move or merge a section, or move or delete a file, only when all of these hold:
   - the work stays within the docs you touched and their direct neighbours;
   - the file is tracked and has no uncommitted changes;
   - every fact keeps a home you can name;
   - every inbound link, from any file, is repointed;
   - the file is neither a design record nor a record.

   When any of these fails, or you find drift, leave the files as they are and tell the user that a full docs consolidation is needed, and why.
6. **Report.** End your reply with these parts, omitting empty ones:
   - one line per doc you moved, merged or deleted, naming where its content went;
   - the evidence for each claim you added or changed;
   - each claim you left out as unverified;
   - the neighbours you checked, or "none".

Done when every touched doc is true, every neighbour agrees with it, and the report is complete.

## Reviewing doc changes

A finding names one defect and its evidence: a step 2 defect in changed text, an unverified claim, a fact or qualifier the change lost, or a neighbour or link left wrong. Anything else is a suggestion: report it and leave it unapplied. A re-review gets the earlier findings and their fixes, and checks those fixes and the sentences they touched. A finding that reverses a change an earlier round accepted needs evidence that round did not have. Review ends when no finding remains.
