---
title: CLI glossary
---

# CLI glossary

Terms that belong to `bp`. They build on the [protocol's glossary](https://protocol.bitplane.cloud/reference/glossary), which defines **plane**, **plane root**, **plane id**, **planes directory**, **member**, **project**, **draft** and the other core terms.

Terms marked *not built yet* describe behaviour `bp` doesn't have today.

## Planes

### Plane file

The file at the plane root that lists the plane's members.

_Avoid_: Marker

### Ad-hoc member

A member whose worktree comes from a repo that is not a project; it has no name and no scripts.

_Avoid_: Unregistered member, bare member, non-adopted project

### Plane layout

Where a member's worktree sits inside the plane root: a path derived once, when the member is created, from where its repo came from.

## Projects

### Project source

A project's git URL or local path; which of the two it is decides whether the project is owned or adopted.

### Owned project

A project whose source repo bitplane built and owns: always a URL, always a bare repo inside the project root.

_Avoid_: URL project, URL-sourced project, remote project, cloned project

### Adopted project

A project whose source repo is the user's own checkout, pointed at in place; bitplane never moves it, converts it or deletes branches in it.

_Avoid_: Local project, local-path project

### Add

Registering an owned project from a URL by building a bare source repo for it. `bp add`, without `project`, is something else: it puts members into a plane.

### Adopt

Registering an existing local checkout as an adopted project, in place. *Not built yet:* `bp` understands adopted projects but has no command that creates one.

### Project name

A `/`-separated path of lowercase segments, unique per host, such as `acme/platform/codestyle`; one name never nests inside another.

### @ sigil

How a project is referenced, as in `@acme/codestyle`; syntax only, never part of the name.

### Projects directory

The directory on a host holding one project root per project; it is the only record of which projects exist.

_Avoid_: Registry, store

### Project root

The directory that holds one project: its settings and, for an owned project, its source repo.

_Avoid_: Project directory, project folder

### Source repo

The local git repo a member's worktree is derived from: the bare repo of an owned project, or the user's checkout for an adopted project or an ad-hoc member.

_Avoid_: Bare mirror, mirror

### Plane branch

A branch that a plane member was created on.

### Base branch

The commit a new plane branch is cut from, resolved per project and never stored.

_Avoid_: Default branch, main branch

### Occupied branch

A branch checked out in any worktree of a source repo, which a plane therefore cannot use.

### Script

A named command declared on a project, bound to zero or more script points and runnable on demand with `bp run`.

_Avoid_: Hook, action, task, command

### Script point

A moment in a worktree's lifecycle at which bound scripts run: `post_worktree_create` or `pre_worktree_remove`.

## State

### State

Everything bitplane knows, which is exactly what is on disk in the planes and projects directories.

_Avoid_: Store, database, index, cache

### Incomplete plane

A plane whose creation started but never finished.

### Repair

Reconnecting a plane's worktrees to their source repos after a directory moved. *Not built yet.*

### Reap

Destroying a plane judged to be garbage, never over uncommitted or unpushed work. *Not built yet.*

### Unpushed

Said of a branch with commits that aren't on `origin`.

_Avoid_: Unmerged, ahead of upstream

### Prunable

Git's word for a worktree whose directory is gone; never said of a branch.

## Contract

### bp

The command the bitplane CLI installs on `PATH`.

_Avoid_: bitplane (when meaning the command)

### Engine

The request/response interface every mutation passes through; the machine contract the command line renders.

### Request

One user intent as data; every command line becomes one before it runs, and `bp --stdin` takes one as JSON.

_Avoid_: Command (for the data; a command is what a user types)

### Response

What a request returns when it succeeds.

### Error envelope

The one structure every failure is reported in, for people and for programs.

_Avoid_: The JSON error, the error JSON

### Contract version

The version of `bp`'s requests, responses, error envelopes and progress events; it changes only when an existing client would misread them.

### Progress event

One update `bp` reports while creating a plane, about a member or a lock it is waiting for.

### Waiver

Consent, for one reason and one invocation, to lose a specific piece of work the user is looking at.

### Refusal

An operation stopped because no informed consent is possible; it cannot be waived.
