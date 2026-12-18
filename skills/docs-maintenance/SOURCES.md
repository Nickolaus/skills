# Sources

Which source wins when two disagree, and how to check a third-party claim at the right version.

## Truth order

1. **Code** in the repo: source, tests, configuration, scripts, CI, lockfiles, and machine-checked contracts and schemas (such as OpenAPI, protobuf or JSON Schema). The truth for what the system does.
2. **Design records**: sources that state intent and carry an explicit status or a tooling check, whatever their format. Examples: decision records (ADRs, accepted RFCs and design docs), architecture models kept as code (such as ADL or Structurizr), and the domain glossary for terms. The truth for why, and for what is intended. A source with neither a status nor a check ranks as a doc, even when it looks authoritative.
3. **Third-party sources** at the version the repo resolves.
4. **The docs under review**: the docs you are editing or checking. They win nothing.

A higher source beats a lower one, with one exception: when code and a design record disagree, that is **drift**. A human decides whether the code or the record is wrong; never settle drift by editing a doc.

## Third-party claims

A claim about a library, framework, tool or service is checked against the version the repo actually uses.

**Find the version** in the lockfile: the resolved version, not the range in the manifest. In a monorepo, use the version of the package the doc is about. Without a lockfile, use the manifest pin; with no pin at all, use the latest release and say "unpinned" in the evidence.

**Look it up**, using the first route available:

1. A documentation tool your harness provides, queried for that version.
2. The project's official docs for that version.
3. The installed source (`node_modules/<pkg>`, Python `site-packages`, `vendor/`, the Cargo registry, the Go module cache), only when its own version matches the lockfile.
4. The upstream repository at the matching tag.

Your own memory of a library is not a source.

## Evidence

Evidence is what a plan or report cites, so a reader can open it and see the claim:

- code: `path:line`;
- third party: `package@version path:line`, or `URL (version)`.

Examples: `src/config.ts:42`, `zod@3.23.8 node_modules/zod/lib/types.d.ts:412`, `https://docs.example.com/v2/config (v2.4)`.

When no route reaches the source, the claim is unverified.
