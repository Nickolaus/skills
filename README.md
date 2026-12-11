# skills

Small, independent agent skills that compose by name. Each skill is a folder with a `SKILL.md` in the open [Agent Skills](https://agentskills.io) format, so it runs on Claude Code, Codex, Mistral Vibe, Gemini CLI, GitHub Copilot, OpenCode and any other agent that reads that format. The design follows [mattpocock/skills](https://github.com/mattpocock/skills): one job per skill. Terms are defined in [GLOSSARY.md](GLOSSARY.md).

## Skills

### User-invoked

- **docs-consolidate**: point it at a repo, folder, topic or file. It merges duplicated docs, trims chatty ones, deletes stale ones and fixes claims against the code and the library versions you pin. You approve a plan before any file changes.

## Install

### Any agent

```sh
npx skills add Nickolaus/skills
```

Uses [vercel-labs/skills](https://github.com/vercel-labs/skills); pick your agents when prompted, or pass `-a <agent>`.

### Claude Code

```sh
claude plugin marketplace add Nickolaus/skills
claude plugin install nickolaus-skills@nickolaus
```

Run a skill with `/nickolaus-skills:docs-consolidate` (or `/docs-consolidate` after `npx skills add`).

### Codex

```sh
codex plugin marketplace add Nickolaus/skills
codex plugin add nickolaus-skills@nickolaus
```

Pick a skill with `$` and its name in the skill picker.

Pick one route per agent: installing through both gives you every skill twice.

## Update

Every push to `main` is a release.

- **Any agent**: `npx skills update`
- **Claude Code**: `claude plugin update nickolaus-skills@nickolaus`. Claude Code does not auto-update third-party marketplaces unless you turn it on in `/plugin` → Marketplaces.
- **Codex**: upgrades on startup, or run `codex plugin marketplace upgrade nickolaus`.

## Contributing

Rules and decisions live in [AGENTS.md](AGENTS.md). Run `bun install && bun run check` before committing.

## License

MIT
