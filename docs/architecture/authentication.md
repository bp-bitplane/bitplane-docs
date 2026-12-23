# Authentication

:::info[Upcoming feature]

The gateway has no authentication yet. This page describes what is planned and how to protect a gateway until then. How clients will sign in is not decided.

:::

## Today

Anyone who can connect to a gateway controls every host on its list: they can open shells, read files and remove planes. What protects a gateway is that others can't reach it.

- **Keep the default address.** The gateway listens on `127.0.0.1:7420`, so only programs on the same machine can connect. That includes other users' programs on a shared machine.
- **Reach a remote gateway over ssh.** [Forward its port](../introduction/install.md#connect-to-it), and ssh decides who gets in. A private network works too, if you trust everyone on it.
- **Never listen on a public address.**

The other connections are already protected. The gateway logs in to remote hosts with your own ssh setup, and a daemon accepts only connections from the account it runs as.

## Planned

- **A gateway you can expose.** Clients will have to authenticate, so that a remote gateway is safe to reach from outside a trusted network. Automations and bots need this as much as people do.
- **Shared mode.** One gateway will serve many users of an organisation. They sign in through a plugin, and an access list decides which hosts each of them can reach.

A host will stay the [trust boundary](./hosts-and-planes.md#host): authentication decides who reaches a host, not what they can do once there.
