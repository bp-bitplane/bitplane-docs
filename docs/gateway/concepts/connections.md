---
title: Connections
---

# Connections

A client opens one **gateway connection**, for the host list and for restarting daemons, and a **host connection** for each host it works with. Both are WebSockets.

## What a host connection does

For every host connection, the gateway starts one process that leads to the daemon and copies data between the two:

| Host | Process |
| --- | --- |
| Gateway-run host | `bitplane-sessiond stdio --no-start` on the gateway's machine |
| User-run host | `ssh`, which runs the same command on the host |

The client and the daemon agree on a protocol version between themselves. A user-run host can therefore run another daemon version than the gateway's own.

When a host connection closes, that process ends. The daemon and its sessions carry on.

## How ssh is used

The gateway runs the `ssh` program of its machine, as the account the gateway runs as. Your `~/.ssh/config` applies, so a destination can be an alias from it, and jump hosts and per-host keys work as they do in a terminal.

Three things differ from running `ssh` yourself:

- **It never asks anything.** `BatchMode=yes` is always set, so a login that needs a password, a passphrase or a confirmation of the host key fails.
- **It notices a dead connection** after about 45 seconds without an answer. You can change this with [`ssh_args`](../reference/config.md#user-run-hosts).
- **Every host connection logs in separately.** If logins are slow, ssh's own `ControlMaster` setting lets them share one.

## Why a connection closes

The gateway tells the client why it closed a host connection: the daemon connection ended, the host couldn't be reached, the gateway is shutting down, or the daemon is restarting. In every case the client can reconnect and attach to its sessions again.

## Who can connect

Anyone who can reach the address the gateway listens on, because there is [no authentication yet](../../architecture/authentication.md). By default only programs on the same machine can.

A browser always sends the page's origin in an `Origin` header. The gateway serves the Command Center app's page and those listed in [`allowed_origins`](../reference/config.md#allowed_origins), so other web pages can't control your hosts through your browser; by default it lists none. Clients outside a browser send no `Origin` and are always served.

:::protocol

[Gateway transport and close codes](https://protocol.bitplane.cloud/transport#gateway) · [Handshake](https://protocol.bitplane.cloud/handshake)

:::
