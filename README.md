# skills

Small, independent agent skills that compose by name. Each skill is a folder with a `SKILL.md` in the open [Agent Skills](https://agentskills.io) format, so it runs on Claude Code, Codex, Mistral Vibe, Gemini CLI, GitHub Copilot, OpenCode and any other agent that reads that format. The design follows [mattpocock/skills](https://github.com/mattpocock/skills): one job per skill. Terms are defined in [GLOSSARY.md](GLOSSARY.md).

**Status: pre-release.** There is no supported install route yet; see [#2](https://github.com/Nickolaus/skills/issues/2).

## Skills

### User-invoked

- **docs-consolidate**: point it at a repo, folder, topic or file. It merges duplicated docs, trims chatty ones, deletes stale ones and fixes claims against the code and the library versions you pin. You approve a plan before any file changes.

### Model-invoked

- **docs-maintenance**: keeps docs true while an agent works. It changes docs in place instead of appending, restructures instead of piling up, checks claims against the code, and leaves the story of a change to the commit. Both docs skills share its rules.
- **git-commit**: commits so a branch reads as a short series of logical changes. It folds fixes into the commit they belong to, rewrites only what the merge target does not hold yet, and never pushes.

## Contributing

Rules and decisions live in [AGENTS.md](AGENTS.md). Run `bun install && bun run check` before committing.

## License

MIT
