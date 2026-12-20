# Reconcile checks

Cluster results are each right about their own docs and can still be wrong together. Run every check on the gathered plan, even when there is only one cluster. Fix a finding by changing rows, then run all checks again.

1. **Complete.** Every cluster reported a full result, and every doc in the inventory has exactly one docs row. A doc judged by two clusters keeps the better-evidenced row; merge their ledger lines.
2. **One home per topic.** Two clusters that chose different homes for one topic are settled by the canonical-home rules of docs-maintenance, and the losing cluster's rows are rewritten to match.
3. **Coverage closes.** Follow every merge `home` and every ledger `to` to its end. The doc there must survive (`keep` or `trim`), and no other row may remove the named section or fact; a `retire` line ends at a commit on the merge target. Collapse chains (A into B, B into C) into direct moves to the survivor.
4. **No new duplicates.** A fact kept in two homes after the plan keeps one home; the other becomes a link.
5. **Same claim, same answer.** A claim checked in two clusters gets the same verdict, text and evidence. When the clusters disagree, re-check the claim yourself against the truth order; disagreement usually means one cluster used the wrong version.
6. **Truth order holds.** Every `fix` is allowed for its doc's kind in [VERDICTS.md](VERDICTS.md), leaves drift as a `flag`, and cites a source above the docs under review.
7. **Terminology.** Kept and moved text uses the glossary's terms. A term the glossary says to avoid gets a fix.
8. **Agent instructions agree.** After the plan, no two agent instruction files contradict each other, and no instruction appears in two of them.
9. **Links.** Every `merge`, `delete` and moved section lists its inbound links, from any file.
10. **Spot-check correctness.** For each cluster, re-open the sources of three claims it marked verified, chosen at random. A cluster with a wrong one skimmed: dispatch it again with the same brief.
