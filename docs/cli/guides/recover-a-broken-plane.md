---
title: Recover a plane that broke
sidebar_label: Recover a broken plane
---

# Recover a plane that broke

:::in-progress

Everything on this page works today. What is missing is a command that reconnects
a plane after something moved: [`bp repair`](../reference/plane/repair.md),
[`bp rename`](../reference/plane/rename.md) and
[`bp doctor`](../reference/plane/doctor.md) are not built yet, and some of `bp`'s
own messages already name them.

:::

Something moved, something vanished, or a `create` died halfway. Every one of
these has a named shape and a way out.

**Start by looking.** All three diagnostic commands are reads: no locks, no
files written, nothing repaired behind your back. Running them cannot make
anything worse.

```sh
bp list           # every plane, and its health
bp show           # this plane, in detail
bp status         # git's own view of every member
```

A finding is reported at **exit `3`**, which means *the command worked, now look
at what it found* — not *the command failed*. And a finding is never about your
uncommitted work; see
[the ownership boundary](../concepts/ownership-boundary.md#working-in-a-plane-is-not-drift).

## "create never completed"

```
bp-7c1e0d44  ~/planes/bp-7c1e0d44  created 2026-09-19
  create never completed, started 3 days ago
```

A `bp create` was interrupted — Ctrl-C, a crash, a dead network — and left a
directory behind.

**Throw it away.**

```sh
bp destroy -p bp-7c1e0d44
```

This is the one case where you can be certain without looking. The plane carries
an [incomplete marker](../concepts/plane.md#a-plane-that-never-worked) written
before anything else and removed only when the last worktree lands, so it says
something no other signal can: **this plane never worked.** Not *it worked and
has since lost something* — it never worked at all. No script ever ran, so there
are no untracked files; the branches are seconds old, so nothing is uncommitted
or unpushed.

Which is why `destroy` runs **no refusal checks at all** here, and why every
other command declines and points at it:

```
error[plane_incomplete]: bp-7c1e0d44 was never finished being created

remedy: Nothing in it is yours; run bp destroy -p bp-7c1e0d44 to clear it.
```

There is no "finish the half-built one". The window a `create` can die in holds
only cheap, discardable work by design — the fetch and the scripts are
deliberately outside it — so discarding and re-running *is* the repair.

## You moved the plane directory with `mv`

```sh
mv ~/planes/bp-a3f9c2e1 ~/planes/auth-work     # don't
```

The repositories still record every worktree at its old path, and the plane
file's `id` no longer matches the directory:

```
findings
  plane.toml says bp-a3f9c2e1; this directory is auth-work
  the plane was moved outside bp, or a rename was interrupted; bp repair reconnects the worktrees and settles the id
```

`bp repair` is not built yet, so **move the directory back**:

```sh
mv ~/planes/auth-work ~/planes/bp-a3f9c2e1
```

## You moved a worktree inside the plane

```sh
mv acme/www acme/web     # don't
```

:::danger[Move it back before you run `bp destroy`]

`bp` looks for the worktree only at the path in `plane.toml`. Once it has moved,
`bp destroy` can't see uncommitted or untracked files in it, so it deletes them
with the plane directory **without refusing**.

:::

```sh
mv acme/web acme/www
```

`bp` reports a moved worktree as `worktree missing`, exactly as if it had been
deleted. Look for the directory before you decide which of the two happened.

## A member's worktree is gone

```
auth-work  ~/planes/auth-work

  @api   feat-login  3 modified, 1 untracked
  @web   -           worktree missing

findings
  @web  the worktree at acme/web is not there
        bp rm @web drops it; bp add @web:<branch> puts it back
```

The plane lists a member whose directory is not there. bitplane reports it and
does not fix it: recreating a worktree you deleted would be bitplane deciding you
did not mean it.

Two commands, and which one you want depends on what you meant:

```sh
# I am done with it: drop the member and, for an owned project, its branch
bp rm @web
```

```sh
# I want it back: rebuild the worktree at the same path, on the same branch
cd ~/.local/share/bitplane/projects/web/repo.git
git worktree prune
git worktree add ~/planes/auth-work/acme/web feat-login
```

`bp rm` refuses if the branch has commits that are not on `origin`, even though the
directory is gone: the commits are still in the project's repository, and deleting
the branch would lose them. Uncommitted work went with the directory.

## The source repository is gone

```
  @api  -  source repo missing
```

The repository the worktree came from has been deleted. There is nothing left to
repair against — the worktree's directory may still be full of files, but git
cannot operate on it.

Rescue anything in there by hand first, because `bp rm @api` will refuse until
you say otherwise: a missing source repository is
[a refusal reason in its own right](../reference/refusals-and-waivers.md#the-five-waivable-reasons),
raised by a single `stat` whenever the repository is not there.

It is a different *kind* of reason from the other four. They mean *I know there
is work here and I accept losing it*; this one means *I cannot check at all*, so
`--waive source_repo_missing` is you saying you looked instead.

## You interrupted a destroy

Run it again.

```sh
bp destroy
```

```
auth-work  ~/planes/auth-work

  @api   feat-login  removed       acme/api
  @web   -           already gone  -

destroyed auth-work
```

`destroy` and `rm` **converge**: rollback is not available — you cannot
un-remove a worktree — so the design makes finishing safe instead. Refusals are
re-checked against what survived, and members already gone come back
`already gone`.

## A `plane.toml` that will not parse

```
broken.plane  ~/planes/broken.plane
  ~/planes/broken.plane/plane.toml: unknown key "status"
```

The listing keeps going — one unreadable file never aborts a scan — and
**nothing is auto-repaired**. A file bitplane cannot read is a file it has no
business rewriting.

Fix it by hand. A plane file has exactly three keys: `version`, `id` and
`[members]`. The same applies to a `project.toml` that will not parse;
[`bp project list`](../reference/project/list.md) names the offending key.

Fix a broken `project.toml` before you destroy a plane that holds the project. Until
you do, `bp destroy` and `bp rm` say `the source repo is missing`, which is not what
is wrong. Don't answer that with `--waive source_repo_missing`: it skips the checks
for uncommitted and unpushed work.

## Nothing is wrong but nothing works either

`bp list` reads the planes directory, so there are things it cannot see. Until
[`bp doctor`](../reference/plane/doctor.md) is built, check for them by hand:

- **A project root with a `repo.git` and no `project.toml`** is a
  `bp project add` that did not finish. Run it again; it reuses the objects.
- **A directory in the planes directory with no `plane.toml`** is not a plane, and
  `bp create --id` refuses its name.
- **A branch you switched away from** before the plane was destroyed is still in
  the project's repository. `git branch` in its `repo.git` lists it.

## "Another bitplane process holds it"

```
error[lock_timeout]: timed out waiting for the lock on ~/planes/bp-a3f9c2e1/.bitplane/lock

remedy: Another bitplane process holds it; retry once that one finishes.
```

Exit `5`, and it means **try again** and nothing else. bitplane tried the lock
without blocking, printed a `waiting for …` line, and blocked for two minutes — a
cold fetch of a large repository genuinely takes that long — before giving up.
When the other process finishes, the identical command works.

Reads never take locks, so `bp list`, `bp show` and `bp status` are always
available, even mid-operation.

## The plane is fine, git is not

```
error[git_too_old]: git 2.35.9 is too old; bitplane requires git 2.36 or newer

remedy: Upgrade git to 2.36 or newer.
```

Exit `4`, checked once before anything is touched, so this never leaves a plane
half-built. See [the requirement](../install.md#before-anything-git-236).

## Quick reference

| what you see | what to run |
| --- | --- |
| `create never completed` | `bp destroy -p <id>` |
| `plane_incomplete` from anything else | `bp destroy -p <id>` |
| you `mv`'d the plane, or a worktree in it | `mv` it back |
| the plane file's id disagrees with its directory | `mv` the plane back to that id |
| `worktree missing` | look for a moved directory first; then `bp rm <member>`, or `git worktree add` to get it back |
| `source repo missing` | rescue by hand, then `bp rm <member> --waive source_repo_missing` |
| an interrupted `destroy` or `rm` | run it again — they converge |
| `plane.toml: unknown key` | edit the file; nothing is auto-repaired |
| `lock_timeout`, exit `5` | wait, then run the same command |

## Next

- [`bp destroy`](../reference/plane/destroy.md) ·
  [`bp rm`](../reference/plane/rm.md)
- [Exit codes](../reference/exit-codes.md) — what each one means, and why `3` is
  a success
- [The ownership boundary](../concepts/ownership-boundary.md) — why bitplane
  reports rather than fixes
