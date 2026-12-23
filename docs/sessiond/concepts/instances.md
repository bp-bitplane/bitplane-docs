---
title: Instances and versions
---

# Instances and versions

## Instance names

One account can run several daemons side by side, each with its own **instance name**, sessions, jobs and settings. To a gateway, each is a separate [host](../../architecture/hosts-and-planes.md#host). The name is `local` unless you choose another with `--instance`.

Use a second instance to keep two sets of sessions or settings apart, such as work and personal Claude Code accounts. It is **not a security boundary**: both run as the same OS account, with the same files and the same planes.

A name is at most 64 characters: lowercase letters, digits, `.`, `_` and `-`, starting with a letter or digit.

## Only one per version

Within an instance, only one daemon of each version can run. Starting another fails with `another daemon instance of this version is running`.

Two *different* versions can run at the same time. New connections then go to the newest one that speaks the client's protocol version. This is normally a brief state during an update.

## Updates

The daemon never updates itself. It changes version in two cases:

- **You ask for it**, from a client or with [`restart --update`](../reference/commands.md#restart).
- **You update the gateway.** A gateway comes with its own daemon version and starts that one on its machine, so a newer gateway or Command Center also brings a newer local daemon. Daemons on other machines stay as they are.

The new version then does a **handover**:

1. The older daemon stops, if it still runs, and saves its sessions.
2. The new one starts, and takes over the saved sessions and jobs.
3. It restores the sessions as [fresh processes](./sessions.md#restore).

The settings file belongs to the instance, not to a version, so it stays as it is. `restart --update` never replaces a newer daemon with an older one. A gateway always starts its own daemon version, so going back to an older gateway or Command Center also brings back its older local daemon.

[Restart and update the daemon](../guides/restart-and-update.md) has the commands.
