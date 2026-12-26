---
title: Planes and jobs
---

# Planes and jobs

## The daemon runs bp

The daemon has no plane logic of its own. It runs the first [`bp`](../../cli/index.md) on its `PATH` and passes on the answer, so planes made by a client and planes made in a terminal are the same.

- It lists planes with `bp list` and watches the planes directory, so clients see a change made in a terminal too.
- It uses `BITPLANE_PLANES_DIR` when that is set, and `~/planes` otherwise.
- `git` runs without prompts. A fetch that needs a password or passphrase fails instead of waiting, so use a key in an agent or a credential helper.

The daemon looks for `bp` only when it starts. If `bp` is missing, or too old to take requests from the daemon, sessions still work but planes are unavailable. Install or update `bp`, then [restart the daemon](../guides/restart-and-update.md).

:::warning

The daemon doesn't read `planes_dir` from `bp`'s `config.toml`. If you changed the planes directory, set `BITPLANE_PLANES_DIR` in your shell profile or in [`[env]`](../reference/settings.md#env).

:::

## What clients see besides planes

The daemon adds two things to the list that `bp` doesn't report:

- **Drafts.** Any directory in the planes directory without a `plane.toml` is a [draft](../../architecture/hosts-and-planes.md#plane), unless its name starts with a dot. A client can also ask the daemon to create an empty one. This is the only thing the daemon makes there without `bp`.
- **Gone planes.** A plane or draft that was removed or renamed stays on the list, marked as gone, until the daemon restarts. That way a client can still show the sessions that were opened in it.

If `bp list` fails, clients keep the last planes the daemon knew, together with the error.

## Jobs

Creating a plane can take minutes, so it runs as a **job**. A job belongs to the daemon, not to the client that started it: the client can disconnect, and any other client can follow, cancel or dismiss it.

The daemon keeps the last 50 finished jobs, and up to 10,000 lines or 1 MB of each job's log.

**Jobs don't survive a daemon restart.** A job that was running is listed as failed afterwards, and the logs of all jobs are gone. The plane may be half made; [Recover a plane that broke](../../cli/guides/recover-a-broken-plane.md) explains how to clear it.

## Parts that can be missing

The daemon is made of modules: `session`, `agent`, `fs`, `git`, `plane` and `adjutant`. One that can't work on a host is reported to clients as unavailable, with the reason, and the rest carry on. To see them:

```sh
# Show the running daemon's modules and any that are unavailable
bitplane-sessiond dev --no-start hello
```

:::protocol

[Planes](https://protocol.bitplane.cloud/plane) · [Jobs](https://protocol.bitplane.cloud/job)

:::
