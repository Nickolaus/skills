# Agent instructions

This repo is a catalog of agent skills in the Agent Skills format. Terms are defined in `GLOSSARY.md`.

## Rules and decisions

Every enforced rule is an assertion in `adl/skills-repo.adl` (Architecture Definition Language, from *Architecture as Code*). Read it before adding or reshaping a skill. `bun run check` enforces each assertion it can check mechanically; check the rest by reading the ADL against your change. When a check fails, decide whether the change or the ADL is wrong, then change that one.

`docs/adr/` records why, only where the why is non-obvious: hard to reverse, surprising without context, and the result of a real trade-off. An ADR names the ADL section it explains and never restates its rules. While the repo is pre-1.0, a changed decision is edited into its existing ADR, even when its scope changes (rename the file if the title changes); git history keeps the old version. This overrides the supersede rule for decision records in `GLOSSARY.md`.

Research notes stay local in `docs/research/` (gitignored). What remains true and worth keeping moves into an ADR, the ADL or a doc; the rest is dropped.

## Writing a skill (guidance, not enforced)

- Push reference that only some runs need into sibling files.
- Choose the invocation first: user-invoked or model-invoked (see `GLOSSARY.md`). A user-invoked skill gets a one-line human-facing description; a model-invoked one names what it does and when to use it.
- A user-invoked name usually ends in a verb, a model-invoked one in a noun.
- Every subagent a skill dispatches starts with a fresh context window; some harnesses fork the parent conversation by default.
- Read the project's glossary and ADRs through a one-line pointer in prose, so a skill still works in repos that have neither.
- Compose before creating: a behaviour that existing skills can produce together does not get a new skill.
