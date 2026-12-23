---
title: Use an existing checkout
sidebar_label: Use a checkout
---

# Use an existing checkout

You already have `~/projects/bitplane`, you have had it for two years, and there
are shell aliases, editor projects and an `.envrc` pointing at it. You want it
in planes without any of that breaking.

Name its path, and `bp` makes a worktree of it:

```sh
bp create ~/projects/bitplane @api -b feat-x
```

That is an [ad-hoc member](../concepts/member.md#ad-hoc-members). Your checkout has
not moved, has not been copied, and has not been converted into anything.

:::note[Giving it a name is not built yet]

[`bp project adopt`](../reference/project/adopt.md) will register a checkout in
place, so you can write `@bitplane` and declare [scripts](../concepts/script.md) for
it. Until then an ad-hoc member has no name, no scripts and no `bin/`, and `bp run`
against one is an error.

:::

## What `bp` will not do to it

`bp` owns the refs and the config in a repository it built, and owns nothing
in a repository you brought.

| | `bp project add` | **your checkout** |
| --- | --- | --- |
| sets git config of its own | yes | **no** |
| deletes the member's branch on `destroy` | yes | **no** |
| has anything to fetch | yes | **no** |

With nothing recorded, `bp` cannot tell whether a branch in your repository
is one it created last Tuesday or one you have had since 2023. So it deletes
none of them. Destroying a plane removes the worktree; every branch stays.

That includes a branch `bp` created for the plane, and the upstream git may have
set for it in `.git/config`. Delete the branch yourself when you are done with it:
`git branch -d` clears both. Git's administrative record of each worktree, under
`.git/worktrees/`, goes when you destroy the plane that owns it.

## The one thing that will bite you

Your checkout is sitting on a branch, and git will not let two worktrees of one
repository hold the same branch. Ask a plane for the branch you are standing on
and it is refused:

```sh
bp create ~/projects/bitplane -b main
```

```
error[branch_occupied]: main is already checked out in /Users/alfonz/projects/bitplane

  /Users/alfonz/projects/bitplane  its working tree is on main

remedy: Check out a different branch there, or give this member a branch no worktree holds.
```

Two ways out: name a different branch, or switch your own checkout to something
else.

### A stale record of a worktree that is gone

If you deleted a plane's directory by hand rather than destroying it, git still
records the worktree and still considers its branch taken. The refusal is the
same; only the remedy changes:

```
error[branch_occupied]: feat-login is already checked out in /Users/alfonz/planes/bp-a3f9c2e1/projects/bitplane

  /Users/alfonz/planes/bp-a3f9c2e1/projects/bitplane  is gone, but git still records it as holding the branch

remedy: Run git worktree prune in /Users/alfonz/projects/bitplane to clear the stale record, then try again.
```

`bp` prints the command rather than running it. Pruning is repository-wide
and this repository is yours.

## Fetching

`bp` never fetches your checkout. `bp create` fetches every owned project
before it resolves branches, but a new branch in your checkout is cut from
whatever you last fetched. A week-stale checkout gives you a week-stale branch,
quietly. Run `git fetch` there yourself before you build a plane you care about.

## Your checkout, or `bp project add`?

**Use the checkout** when you already work in it, or when you are touching the
repository once.

**[`bp project add <url>`](../reference/project/add.md)** when you want a name and
scripts, or do not care about the checkout you have. `bp` builds a bare
repository it owns, which is sitting on no branch — so nothing can ever collide —
and which it can clean branches out of when planes are destroyed. Your checkout
stays as an unrelated directory.

## Next

- [The member](../concepts/member.md) — projects and ad-hoc members, side by side
- [Member syntax](../reference/member-syntax.md) — how to write a path with a branch
- [Refusals and waivers](../reference/refusals-and-waivers.md#branch_occupied)
