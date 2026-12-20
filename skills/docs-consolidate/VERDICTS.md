# Verdicts

Turn the doc kinds, standards and sources of docs-maintenance into plan rows. Row formats are in [PLAN-FORMAT.md](PLAN-FORMAT.md).

## By kind

- **Living doc**: any verdict.
- **Design record**: `keep`, or `fix` rows that leave its decision and scope unchanged: corrections, and reasons moved in from notes. Detail that fails the test in "What a doc keeps" of docs-maintenance gets a `trim` with a ledger line naming its home where the repo edits records in place, and a `flag` where it freezes accepted records. A new decision, requirement, option or scope is a `flag`, or a `create` row for a new record. Drift is a `flag` with both sides as evidence. A superseded record missing its "Superseded by" line gets a `fix`.
- **Record**: `keep` only; any doubt about its claims is a `flag`.
- **Working note**: read it against the code as it is now, then choose:
  - **delete**: nothing in it is still true and needed;
  - **merge**: its decisions, reasons, constraints and gotchas still hold; they move to their homes, then the file goes. A decision with its reasons and no design record to hold it gets a proposed decision record in the repo's format (a `create` row);
  - **keep**: it is still the best home for something true and needed;
  - **flag**: you cannot tell. Ask the human the one question that decides it.

## By finding

- A claim the evidence contradicts and corrects directly: `fix`.
- An unverified claim: `flag`.
- A diagram file that disagrees with the code: `flag`.
- Implementation detail restated from code: `trim`, with a ledger line naming the file and symbol.
- A contract consumers depend on that no published schema states: `flag`.
- Two agent instructions that contradict each other where the truth order cannot settle it: `flag`.
- Chatty text, or facts already stated in their home: `trim`, with a ledger line for every fact that leaves.
- A topic with no doc that can be its home: `create`.
- A design record or living doc linking a working note: `fix` that moves the needed reason or rule in and removes the link. Where the repo's own policy allows such links: `flag`.
