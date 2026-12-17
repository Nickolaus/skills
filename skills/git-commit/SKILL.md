---
name: git-commit
description: 'Commit so a branch reads as a short series of logical changes, not a trail of fixes. Use whenever you are about to commit, and when new work fixes, completes or tests a commit already on the branch. Not for pushing or pull requests.'
---

# Git Commit

Commit so the history shows what changed and why. A finished commit leaves:

- each commit on the branch one **logical change**: it builds and passes tests on its own, could be reverted on its own, and its subject needs no "and";
- every fix, review change, lint fix or test for a commit folded into that commit, not stacked after it;
- each message describing its commit's final diff, not the session that produced it;
- nothing on the **merge target** rewritten, and nothing pushed.

## Branch and base

The merge target is the branch this work will merge into. Take the first that applies:

1. the target of the open pull or merge request, when the host's CLI can tell you;
2. the branch the user named;
3. the default branch (`git symbolic-ref refs/remotes/origin/HEAD`).

If another long-lived branch, such as `staging` or `develop`, forks closer to `HEAD` than the default branch does, or you cannot tell, ask. The base is `git merge-base HEAD origin/<target>`. The commits in `<base>..HEAD` are the branch: rewrite them freely, pushed or not. Never rewrite a commit the target already holds.

Ask before rewriting when `<base>..HEAD` holds a commit by another author than `git config user.email`: someone else works on this branch.

When `HEAD` is the target itself, commit there only when its history shows that direct commits are normal (recent first-parent commits that are not merges) and nothing says the branch is protected: host settings you can read, or the contributing guide. Otherwise create a branch first, named in the repo's pattern.

## Process

1. **Read the state.** Run `git status --short`, `git diff`, `git diff --cached` and `git log --oneline <base>..HEAD`. Read the repo's commit conventions: commitlint config, `.gitmessage`, the contributing guide, the last ten subjects on the target. They override the message format below.
2. **Stage only your work.** Stage by path. Leave the user's own staged and uncommitted changes as they are. For a file that mixes their changes with yours, stage your hunks with `git apply --cached <patch>`, or ask. Interactive commands such as `git add -p` hang an agent.
3. **Place each change.**
   - It fixes, completes or tests `HEAD`: amend, `git commit --amend --no-edit`.
   - It fixes, completes or tests an earlier branch commit: `git commit --fixup=<sha>`.
   - It stands alone (revertable on its own, a different Conventional type, or a subject that would need "and"): a new commit.

   A refactor and the feature built on it are two commits. A change that holds two logical changes is split into two commits.
4. **Fix the existing history.** Two branch commits that form one logical change become one; a message that no longer matches its diff (a `feat` that became a `fix`, a changed scope) is rewritten. Use the recipes in "Rewriting" below.
5. **Write each message** as "Message" below describes, through stdin: `git commit -F - <<'EOF'`.
6. **Check.** No subject in `<base>..HEAD` starts with `fixup!`, `amend!` or `squash!`, and `git log --oneline <base>..HEAD` reads as the list of logical changes.
7. **Report** one line per commit made or rewritten. When a rewritten commit had been pushed, add: "History rewritten; the next push needs `--force-with-lease`."

Never push, never pass `--no-verify`, never turn off signing. When a hook changes files, stage them and amend once, then report. When a hook fails, fix the cause or report it.

## Rewriting

Before a rewrite, record `old=$(git rev-parse HEAD)`. Every rewrite runs the same command; `GIT_SEQUENCE_EDITOR=:` keeps it free of an editor:

```
GIT_SEQUENCE_EDITOR=: git rebase -i --autosquash --autostash <base>
```

- **Fold** `fixup!` commits: run the command.
- **Reword** a commit: commit an empty `amend!` with the full new message, then run the command. `--fixup=reword:` needs an editor.

  ```
  git commit --allow-empty -F - <<'EOF'
  amend! <sha of the commit to reword>

  <new subject>

  <new body>
  EOF
  ```
- **Squash** commit B into an earlier commit A: reword B so its subject is `fixup! <subject of A>`, run the command, then run it again to fold B. Use A's subject, not its SHA: the first run can change the SHA.

After the rewrite, `git diff --exit-code $old HEAD` must show nothing: folding and rewording never change the final tree. If it shows a difference, stop and tell the user; `$old` stays in the reflog. On a conflict, run `git rebase --abort`, keep the change as a commit of its own with its own message, and tell the user.

## Message

**Subject:** `type(scope): summary`, per Conventional Commits. Imperative mood, at most 72 characters, about 50 when it fits. Take the types and scopes the repo already uses. Mark a breaking change with `!` and a `BREAKING CHANGE:` footer.

**Body:** optional; omit it when the subject says everything. State why the change is needed, the constraints behind it, and the alternatives rejected. Write gotchas as rules. For a breaking change, add the migration step. Describe the net change, not the session: no "first tried X, then fixed Y", no hedges, no praise, no restating the diff. Wrap at 72.

**Trailers:** add the ones the repo, the user or the harness requires, such as `Signed-off-by` (`git commit -s`), issue references or the harness's own attribution. Add none of your own.

Done when every change you made is committed, every commit on the branch is one logical change with a message that matches its diff, and the report names every rewrite.
