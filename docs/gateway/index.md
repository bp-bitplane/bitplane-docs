---
sidebar_label: Overview
---

# gateway

`bpg-server` is the **gateway**: one address through which a client reaches all your hosts. It keeps a list of hosts, and connects a client to the daemon on the one it asks for.

- It **runs the daemon on its own machine**. The daemon is built into the gateway, which installs, starts, restarts and stops it.
- It **reaches other machines over ssh**, with your own keys and ssh config.
- It **reports how each host is doing**, and why one can't be reached.
- It **relays, and stores no work**. Sessions and planes live on the hosts. The gateway never reads what a client and a daemon say to each other.

[Gateways and routing](../architecture/gateways-and-routing.md) shows how it fits with the other tools.

:::warning

The gateway has [no authentication yet](../architecture/authentication.md). Anyone who can connect to it controls every host on its list.

:::

## Do you need to run it yourself?

| What you want | What to do |
| --- | --- |
| Use the Command Center on your own machine | Nothing. It comes with a gateway and starts it when needed |
| Reach another machine from the Command Center | [Add the machine as a host](./guides/add-a-user-run-host.md) |
| Run automations or bots, or share hosts between your machines | [Run a gateway on a server](./guides/run-the-gateway-yourself.md) |

## Where to go next

- [Hosts](./concepts/hosts.md): the two kinds, and what their statuses mean
- [When a host shows an error](./guides/fix-a-host-error.md)
- [`config.toml`](./reference/config.md)
- The [protocol](https://protocol.bitplane.cloud/transport#gateway), if you are writing a client
