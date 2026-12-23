---
title: Hosts
---

# Hosts

The gateway's **host list** is written in its [`config.toml`](../reference/config.md). Each entry has a **host id**, the name clients use for the host. The gateway reads the list only when it starts, so an edit needs a gateway restart.

There are two kinds of host. They differ in who runs the daemon: the gateway, or you.

## Gateway-run hosts

On a **gateway-run host**, the gateway takes care of the daemon completely. Such a host is always on the gateway's own machine, and is set up with `transport = "local"`.

- It installs the daemon it was built with into `~/.bitplane/bin/<version>/`.
- It starts the daemon when it starts itself. If the daemon exits later, the next client that connects to the host starts it again.
- It stops the daemon [when it exits](./what-keeps-running.md).

A new config has one gateway-run host, `local`. You can [add more](../guides/add-a-gateway-run-host.md), each with its own sessions and settings. The host id is also the daemon's [instance name](../../sessiond/concepts/instances.md#instance-names).

If a daemon with the same instance name already runs outside the gateway, the gateway leaves it alone and reports [an error](../guides/fix-a-host-error.md#owned).

## User-run hosts

A **user-run host** is reached over ssh. You install its daemon and keep it running. The gateway only connects to it, and never installs, starts, restarts or updates it.

It is usually another machine, but it can be anything `ssh` can log in to, including another account on the gateway's machine.

## Status

The gateway reports a status for every host:

| Status | Meaning |
| --- | --- |
| `idle` | No client is connected to the host. This doesn't tell you whether its daemon runs |
| `connecting` | A client is connecting |
| `ready` | At least one client is connected |
| `restarting` | The gateway is restarting the daemon |
| `error` | The last attempt failed. The status says [at which step, and why](../guides/fix-a-host-error.md) |

The gateway doesn't check hosts on its own. A user-run host that is down stays `idle` until a client tries to connect, and an `error` stays until a connection succeeds or the gateway restarts the daemon.

:::protocol

[`gateway.hosts.watch`](https://protocol.bitplane.cloud/reference/gateway/methods#gateway-hosts-watch) · [`gateway.hosts.changed`](https://protocol.bitplane.cloud/reference/gateway/methods#gateway-hosts-changed)

:::
