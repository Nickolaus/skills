# Invocation flags over the reference validator

Rules: "Invocation parity" and "Portability" in `adl/skills-repo.adl`.

No single setting stops every agent from starting a skill on its own: Claude Code, Mistral Vibe and OpenCode read `disable-model-invocation` in `SKILL.md`, while Codex reads only `agents/openai.yaml`. `disable-model-invocation` is outside the Agent Skills spec, so the reference validator `skills-ref` rejects these skills and claude.ai and the Skills API refuse to upload them. We accept that: `skills-ref` is marked demo-only, and keeping a destructive skill out of auto-invocation on every agent matters more than API upload.

Sources: [skills-ref allowed fields](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/skills-ref/src/skills_ref/validator.py#L15-L22), [Codex skill frontmatter](https://github.com/openai/codex/blob/0c62cf6cbf623f3518d2b9bf333fc2baef14cb46/codex-rs/skills/src/parser.rs#L6-L20), [Claude Code skill frontmatter](https://code.claude.com/docs/en/skills).
