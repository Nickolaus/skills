# Universal install first, one native manifest for Claude Code and Codex

Rules: "Portability" and "Plugin manifests" in `adl/skills-repo.adl`.

The catalog must install on any agent without tooling from the author's machine, so the universal route (`npx skills add`) comes first and the native plugin second. One `.claude-plugin/` directory serves both native agents: Codex falls back to it when no `.codex-plugin/` exists, so a second manifest would only add a copy that can drift. Codex's behaviour also explains the manifest rules: a `skills` key replaces its default scan of `skills/` instead of adding to it, it drops symlinks when it copies a plugin into its cache, and it rejects dots in marketplace names.

Sources: [Codex manifest fallback](https://github.com/openai/codex/blob/0c62cf6cbf623f3518d2b9bf333fc2baef14cb46/codex-rs/core-plugins/src/store.rs#L411-L423), [Codex plugin copy](https://github.com/openai/codex/blob/0c62cf6cbf623f3518d2b9bf333fc2baef14cb46/codex-rs/core-plugins/src/store.rs#L736-L760), [Codex plugin names](https://github.com/openai/codex/blob/0c62cf6cbf623f3518d2b9bf333fc2baef14cb46/codex-rs/core-plugin-common/src/plugin_id.rs#L16-L78), [Claude Code plugin manifest](https://code.claude.com/docs/en/plugins/manifest-reference). Verified by installing a `.claude-plugin`-only repo on Codex 0.175.0.
