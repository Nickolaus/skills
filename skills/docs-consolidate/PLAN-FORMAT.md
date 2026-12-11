# Plan format

The contract between the cluster subagents, reconcile, the verifier and the user. A plan has three tables. IDs are `<cluster>-<n>` (such as `auth-3`) and stay stable from assessment to apply.

## Docs

One row per doc in the inventory.

| Column | Content |
| --- | --- |
| `id` | Row ID. |
| `file` | Path, relative to the repo root. |
| `kind` | `living`, `decision`, `record` or `working`. |
| `audience` | `people`, `agents` or `both`. |
| `verdict` | `keep`, `trim`, `merge`, `delete`, `create` or `flag`. |
| `home` | For `merge`: the doc it goes into. Otherwise empty. |
| `why` | One line. |
| `words` | Current word count, then projected (`820 → 310`). |
| `inbound` | Files that link to it. Required for `merge` and `delete`. |

Verdicts:

- **keep**: accurate, in its home, already tight.
- **trim**: stays, but loses chatter or duplicated facts.
- **merge**: its surviving facts move into `home`; the file goes.
- **delete**: no fact in it needs to survive, or every one already has a ledger line.
- **flag**: a human decides what happens to the doc. `why` holds the one question that decides it.
- **create**: a new doc that becomes a topic's home, such as a proposed ADR. `file` is the path it will have; `words` is `0 → <projected>`.

The kinds limit the verdicts as [ASSESS.md](ASSESS.md) describes: a record takes only `keep`; a decision record takes `keep` or scope-preserving fixes; a working note takes `keep`, `merge` or `delete`, or a flag when unsure.

## Claims

One row per claim that is fixed or flagged. Verified claims need no row.

| Column | Content |
| --- | --- |
| `id` | Row ID. |
| `where` | `file:line`. |
| `verdict` | `fix` or `flag`. |
| `claim` | The exact text in question. |
| `correction` | For `fix`: the replacement text. For `flag`: the question a human must answer. |
| `evidence` | In the format of [SOURCES.md](SOURCES.md). For drift, both sides. |

A `fix` needs evidence that states the correction directly. A record or a drift item only ever gets a `flag`. A fix to a decision record leaves its decision unchanged.

## Ledger

One line per fact that leaves a doc. Chatter that carries no information needs no line.

| Column | Content |
| --- | --- |
| `id` | The docs row it belongs to. |
| `from` | `file#section`. |
| `fact` | The fact, in one line. |
| `action` | `dedupe` (already in its home), `move` (goes to its home), `harvest` (from a working note), or `drop-false` (contradicted by evidence). |
| `to` | For `dedupe`, `move` and `harvest`: `file#section` where it survives. For `drop-false`: the evidence. |

## Plan file

```md
# Consolidation plan: <target>

Generated: <timestamp>
Run directory: <path>
Docs assessed: <n> in <k> clusters. Left out: <paths, with reasons>

## Result
| | Before | Projected |
| --- | --- | --- |
| Docs | | |
| Words | | |
| Words in agent instruction files | | |
| Broken links | | 0 |

## Topic homes
<topic: home doc, one line each>

## Drift
<`<id>: <decision record file:line> says <x>; <code path:line> does <y>`, one line per drift item>

## Flags
<`<id>: <file or file:line>: <the question a human must answer>`, one line per doc or claim flag>

## Docs
<table>

## Claims
<table>

## Ledger
<table, grouped by docs row>

## Suggestions outside the target
<changes outside the target that would help; not rows, not applied>
```
