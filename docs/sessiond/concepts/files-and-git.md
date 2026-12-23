---
title: Files, git and watches
---

# Files, git and watches

Clients show more than sessions: a file tree, a diff, which files changed. The daemon reads these for them on the host, so a client doesn't need its own access to the machine.

- **Files:** it lists folders and reads files up to 8 MB. It can read anything your OS account can, not only what is in a plane. It never writes them.
- **Git:** it reads the status of a repository, and a file as it is in the last commit or in the index. It runs the host's `git`, with your own git configuration.

Files that git ignores are marked as ignored, so a client can grey them out.

If `git` isn't on the daemon's `PATH`, everything else keeps working. Install it and [restart the daemon](../guides/restart-and-update.md) to get git status.

## Watches

A client doesn't have to keep asking whether something changed. It gives the daemon a list of paths to **watch**, and the daemon tells it when one of them changes.

| | A watched folder | A watched repository |
| --- | --- | --- |
| Covers | What is directly in the folder, not in its subfolders | The whole worktree, commits and the index |
| Reports | That something changed; the client then lists the folder again | The new status, and only if it is different |
| Skips | Nothing | Changes to files that git ignores |

- **Watches belong to one connection.** Clients don't see each other's, and they end when the connection closes. After reconnecting, a client asks for them again.
- **Changes are grouped.** The daemon waits a quarter of a second, so a burst of changes arrives as one event.
- **A path that disappears is reported once** and is no longer watched, even if it comes back.

The daemon also watches the planes directory [for itself](./planes-and-jobs.md#the-daemon-runs-bp).

:::warning[Known problem on Linux]

The daemon's own reads count as changes, so it can keep refreshing planes and watched folders several times a second while nothing happens. This uses some CPU but does no harm to your files. See [the issue](https://github.com/bp-bitplane/bitplane-sessiond/issues/71).

:::

:::protocol

[Files](https://protocol.bitplane.cloud/fs) · [Git](https://protocol.bitplane.cloud/git)

:::
