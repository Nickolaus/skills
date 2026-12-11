# Flat catalog, domain-first names

Rules: "Structural assertions" and "Naming" in `adl/skills-repo.adl`.

mattpocock/skills, the design reference for this repo, groups skills in bucket folders. Mistral Vibe discovers skills only one directory deep, and Claude Code and Codex scan `skills/` by default, so buckets would hide skills from some agents. Without folders the name is the only grouping, so it leads with the domain: a domain's skills sort together, Claude Code and Codex still match a word inside the name, and one-word built-ins of the agents cannot collide. Anthropic's naming guidance prefers other forms but asks above all for one consistent pattern.

A personal prefix would add nothing for plugin installs, which Claude Code already namespaces by plugin name; `npx skills add` installs bare names, which is why a name without a domain must be allowlisted. A shipped skill is never renamed when an agent later adds a built-in of the same name: renaming breaks every install and every composition that calls it.

Sources: [Vibe skill discovery](https://github.com/mistralai/mistral-vibe/blob/35af0100f57d59ec8b259de2d448527680176943/vibe/core/skills/manager.py#L388-L401), [Claude Code command matching](https://code.claude.com/docs/en/commands), [Anthropic skill naming](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices).
