---
slug: /
sidebar_label: What is bitplane
---

# What is bitplane

bitplane is infrastructure for running coding agents: it gives them a workspace that spans repositories, keeps them running when you disconnect, and lets you reach them on any of your machines.

It is a set of small tools, each with one job:

| Tool | Command | What it does |
| --- | --- | --- |
| [cli](/tools/cli) | `bp` | Creates and removes **planes**: named sets of git worktrees, one per project, in one directory |
| [sessiond](/tools/sessiond) | `bitplane-sessiond` | The **daemon**: runs shells and agents on a host and keeps them alive when clients disconnect |
| [gateway](/tools/gateway) | `bpg-server` | Gives clients one endpoint for many hosts, local or over ssh |

Whatever connects to them is a **client**, and a client can be anything that speaks the [protocol](https://protocol.bitplane.cloud): a desktop app, an editor extension, a chat bot, a CI job, or a workflow that starts an agent when an issue is labelled. It doesn't need a user interface, or a person behind it.

The [Command Center](https://cc.bitplane.cloud) is one such client: a desktop app that bundles the gateway and the daemon. It has no special access, so your own client can do everything it does with planes, sessions and agents.

The same goes for the other parts. Clients, gateways and daemons all speak one open protocol, so you can [replace any of them](../architecture/overview.md#one-protocol-on-every-hop) with your own and keep the rest.

The client, the gateway and the daemons connect like this:

```mermaid
flowchart LR
  client["client<br/>(app, bot, CI job, …)"]
  subgraph gateway["gateway"]
    methods["gateway.* methods"]
    relay["relay"]
  end
  local["daemon<br/>local"]
  devbox["daemon<br/>devbox"]
  ci["daemon<br/>ci"]
  client -- "/ws" --> methods
  client -- "/ws/hosts/&lt;id&gt;" --> relay
  relay -- "stdio" --> local
  relay -- "ssh" --> devbox
  relay -- "ssh" --> ci
```

The gateway answers questions about itself and its hosts, and relays everything else to the daemon on the host the client asked for. It can run on a server for any client to use, or on your own machine, where the Command Center starts it for you. [System architecture](../architecture/overview.md) explains the roles and both setups.

`bp` also works on its own. If all you want is worktrees across several repositories, you need nothing else.

## An example

Here the client is the Command Center. A change needs work in an API, a web app and the docs.

1. You create a plane with a worktree of each repository. All three sit in one directory, separate from any other work on the same repositories.
2. You open an agent terminal in the plane, which runs Claude Code. It sees all three repositories.
3. You quit the Command Center. The agent finishes its turn, because the daemon owns its terminal.
4. You open the Command Center again and continue the conversation where the agent left off.
5. When the change is merged, you destroy the plane. `bp` refuses if a worktree still has uncommitted or unpushed work.

If the plane is on a server, the steps are the same. An automation could take them too: create the plane, start the agent, disconnect, and check back later.

## Status

bitplane is in preview. There are no releases yet, so you [build it from source](./install.md). Claude Code is the only agent the daemon supports today; any other program runs in a regular terminal session.

## Next

- [Install](./install.md)
- [System architecture](../architecture/overview.md): how the tools fit together
- [Glossary](./glossary.md)
