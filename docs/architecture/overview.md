---
sidebar_label: Overview
---

# System architecture

bitplane has three roles. A **daemon** on each host runs the work, a **gateway** gives access to many hosts through one endpoint, and a **client** is any program that connects and asks for something to be done.

- The **daemon** (`bitplane-sessiond`) owns everything that runs on its host: sessions, the agents in them, and jobs such as creating a plane. It knows nothing about other hosts or the gateway.
- The **gateway** (`bpg-server`) knows how to reach each host. It relays a client's connection to that host's daemon without reading it, and stores no planes or sessions.
- The **client** can be anything that speaks the protocol: an app such as the Command Center, an editor extension, a chat bot, or an automation with nobody watching. It owns no terminals, so work [carries on when it disconnects](./sessions.md#sessions-outlive-clients). Several clients can work with the same host at once.
- **`bp`** creates and removes planes. The daemon runs it for clients, and you can run it yourself in a terminal. Both see the same planes, because the directories on disk are the only record of them.

## One protocol on every hop

This is bitplane's main feature: clients, gateways and daemons all speak the same open [protocol](https://protocol.bitplane.cloud), so **you can replace any of them with your own implementation**. The others won't notice the difference.

That makes it easier to build a custom stack, because you write only the part you want to change:

- **Your own client**, such as an automation or an app for your team, on top of the existing gateway and daemon.
- **Your own gateway**, for example one with your company's sign-in, in front of the same daemons and clients.
- **Your own daemon**, for example one that runs sessions in a sandbox, behind the same gateway and clients.

The protocol is JSON-RPC messages, plus binary frames for terminal data. A hop can change how they are carried, over a WebSocket, ssh or a local pipe, but not the messages themselves. A client therefore works with a remote host exactly as it does with a local one.

## Two ways to run the gateway

The roles are the same everywhere. What differs is where the gateway runs, and for how long.

### Remote gateway

The gateway runs on a server and stays up. Clients on any machine connect to the same one and see the same hosts, so this is the setup for automations and bots, and for sharing hosts between your own machines.

```mermaid
flowchart LR
  subgraph clients["Clients, on any machine"]
    app["Command Center"]
    automation["automation"]
    bot["chat bot"]
  end
  subgraph server["A server"]
    gateway["gateway"]
    local["daemon<br/>host: local"]
  end
  subgraph other["Another machine"]
    remote["daemon<br/>host: devbox"]
  end
  app --> gateway
  automation -- "WebSocket" --> gateway
  bot --> gateway
  gateway -- "stdio" --> local
  gateway -- "ssh" --> remote
```

### Local gateway

The gateway runs on the same machine as the client. This is what the Command Center does by itself: it starts a gateway when it needs one, so sessions on your own machine need no setup. The gateway can still reach other hosts over ssh.

```mermaid
flowchart LR
  subgraph you["Your machine"]
    app["Command Center"]
    gateway["gateway"]
    local["daemon<br/>host: local"]
  end
  subgraph other["Another machine"]
    remote["daemon<br/>host: devbox"]
  end
  app -- "WebSocket" --> gateway
  gateway -- "stdio" --> local
  gateway -- "ssh" --> remote
```

You can use both at once: the Command Center keeps its own local gateway and connects to remote ones next to it. [Gateways and routing](./gateways-and-routing.md#remote-and-local-gateways) compares the two.

## Where things live

| What | Where it lives | Survives |
| --- | --- | --- |
| Planes and projects | Directories on the host | Everything, until you remove them |
| Sessions and agents | The host's daemon | Clients and gateway connections closing; after a daemon restart they [come back as fresh processes](./sessions.md#when-the-daemon-restarts) |
| The host list | The gateway's config file | Everything, until you edit it |
| Anything a client adds, such as an app's tabs and layout | The client | Up to the client |

## Principles

- **Each tool is useful by itself.** You can run `bp` without a daemon, or a daemon and gateway without the Command Center.
- **Tools talk through documented interfaces**: `bp`'s command line and JSON output, and the protocol. The protocol's own package holds only definitions, no logic.
- **Company features stay out of the core.** Single sign-on, quotas and audit logs belong in a gateway plugin or in [your own gateway](#one-protocol-on-every-hop).
- **Hosts run macOS or Linux.** Windows terminals work differently enough to be a project of their own, so on Windows, [use WSL2](../introduction/install.md).

## Next

- [Hosts and planes](./hosts-and-planes.md)
- [Sessions](./sessions.md)
- [Gateways and routing](./gateways-and-routing.md)
- [Authentication](./authentication.md) (upcoming)
