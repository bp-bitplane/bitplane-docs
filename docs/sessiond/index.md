---
sidebar_label: Overview
---

# sessiond

`bitplane-sessiond` is the **daemon**: one long-lived process on a host that runs shells and coding agents and keeps them running when clients disconnect.

You rarely use it directly. A client such as the Command Center asks it to open a session, and it does the rest:

- It **owns the sessions**. Closing the client, losing the network or shutting the laptop's lid on a remote session doesn't stop what runs in them.
- It lets **several clients** see and type into the same session, each starting from the current screen and scrollback.
- It **saves its sessions**, so after a restart each comes back in its directory, and an agent continues its conversation.
- It **follows agents**: whether Claude Code is busy, idle or waiting for you.
- It **runs `bp`** for clients, and reads files and git status for them.

It has no network port and no accounts. It listens on a unix socket that only your own OS account can connect to; reaching it from elsewhere is the [gateway](../architecture/gateways-and-routing.md)'s job.

## Do you need to install it?

| Your setup | What to do |
| --- | --- |
| The Command Center on your own machine | Nothing. Its gateway installs, starts and updates the daemon |
| The machine where you run `bpg-server` | Nothing, for the same reason |
| Another machine that a gateway reaches over ssh | [Install the daemon there](../introduction/install.md#add-a-host) and [keep it running](./guides/run-as-a-service.md) |

## Where to go next

- [Sessions and restore](./concepts/sessions.md): what survives a restart, and what doesn't
- [Change the environment of your sessions](./guides/set-the-environment.md): when a tool or variable is missing
- [Commands](./reference/commands.md) and [`settings.toml`](./reference/settings.md)
- The [protocol](https://protocol.bitplane.cloud), if you are writing a client
