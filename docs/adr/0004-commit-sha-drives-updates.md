# The commit SHA drives updates

Rules: "Plugin manifests" in `adl/skills-repo.adl`.

Codex and `npx skills` ignore a plugin's `version` and update on every new commit; Claude Code falls back to the commit SHA when no `version` is set. A manual version would only hold Claude Code users back each time a bump is forgotten, so the agents would drift apart. Every push to `main` is a release.

## Consequences

- `claude plugin validate --strict` fails on its "No version specified" warning, and `claude plugin tag` is unavailable.
- Planned: release-please, which would set `version` on each release PR. Adopting it means rewriting this ADR.

Sources: [Claude Code plugin versions](https://code.claude.com/docs/en/plugins/loading#how-claude-code-computes-the-version), [Codex marketplace upgrade](https://github.com/openai/codex/blob/0c62cf6cbf623f3518d2b9bf333fc2baef14cb46/codex-rs/core-plugins/src/marketplace_upgrade.rs#L216-L351), [skills CLI updates](https://github.com/vercel-labs/skills/blob/d6a9216cb6f70efaec9906aa923dd4a3d4b1f5a3/README.md).
