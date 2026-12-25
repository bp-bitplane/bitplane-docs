# Gateways and routing

A **gateway** gives a client one address for all its hosts. It has a list of hosts, each with a **host id**, and routes the client to a host's daemon by that id.

```mermaid
sequenceDiagram
  participant C as client
  participant G as gateway
  participant D as daemon on devbox
  C->>G: connect to /ws
  G-->>C: hosts: local, devbox
  C->>G: connect to /ws/hosts/devbox
  G->>D: ssh
  Note over C,D: the gateway relays, the client talks to the daemon
  C->>D: list sessions
  D-->>C: a shell, an agent
  C->>D: attach to the agent
  D-->>C: its screen, then live output
```

A client opens two kinds of connection:

- The **gateway connection** (`/ws`) is for the gateway itself: which hosts there are, whether each can be reached, and restarting a daemon.
- A **host connection** (`/ws/hosts/<id>`) leads to one host's daemon. The gateway passes it through unread.

When a host connection drops, nothing on the host stops. The client reconnects and attaches again.

The gateway serves web pages only from the origins its config allows, so a client can run in a browser once its page's origin is listed.

## Two kinds of host

| | Gateway-run host | User-run host |
| --- | --- | --- |
| Where | The gateway's own machine | Anywhere `ssh` reaches |
| Who runs the daemon | The gateway installs, starts, restarts and updates it | You do |
| When the gateway stops | The daemon stops, and its sessions come back with the next start | Nothing changes |

The gateway comes with the daemon version it runs locally. The daemon on a user-run host can be a different version, as long as it shares a protocol version with the client: the two agree on one when the client connects, and the gateway isn't involved.

## Remote and local gateways

| | Remote gateway | Local gateway |
| --- | --- | --- |
| Where | A server | The client's own machine |
| Who starts it | You run `bpg-server` | The Command Center, when it needs one |
| How long it runs | Until you stop it | About five minutes after its last client disconnects, or longer while an agent on a gateway-run host is busy |
| Who connects | Any client that can reach the server | Mostly the Command Center |
| Good for | Automations, bots, several machines sharing the same hosts | Working on your own machine without any setup |

Don't build an automation on the Command Center's gateway, because it may not be running. If you want an automation on your own machine, run `bpg-server` there yourself. It then runs until you stop it, like a remote one.

A client can use several gateways at once, and host ids only have to be unique within one gateway. The same host can be on the list of more than one.

[Install](../introduction/install.md) has the steps for both.

:::warning

The gateway has no authentication. Anyone who can connect to it controls every host on its list. It listens on `127.0.0.1:7420` by default, so only clients on the same machine can connect. To reach a remote gateway, [forward the port over ssh](../introduction/install.md#connect-to-it) or use a private network, and never listen on a public address. [Authentication](./authentication.md) is an upcoming feature.

:::

## Not built yet

- **[Authentication](./authentication.md)** for clients that connect to a gateway.
- **Container hosts** that the gateway creates for you.
- **Installing the daemon** on remote hosts.
- **Shared mode**, where one gateway serves many users who sign in and reach only the hosts they were granted.
