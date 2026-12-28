---
title: bpg-server
---

# `bpg-server`

:::implemented

Everything on this page works as described.

:::

```
bpg-server [--listen <address>]
```

Runs the gateway in the foreground until it gets SIGTERM or Ctrl-C. It then closes its connections, and the daemons of its [gateway-run hosts](../concepts/hosts.md#gateway-run-hosts) save their sessions and stop.

It has no other commands. Hosts are set in [`config.toml`](./config.md), and everything else is done by a client.

## Options

| Option | Meaning |
| --- | --- |
| `--listen <address>` | Listen here, as `host:port`, instead of on the config's [`listen`](./config.md#listen) |
| `--version` | Print the gateway's version |
| `--help` | Print the options |

### For clients that start a gateway

`--on-demand` makes the gateway [exit by itself](../concepts/what-keeps-running.md#when-the-gateway-exits) when it is no longer used. It is meant for programs such as the Command Center, so `--help` doesn't list it.

## Addresses

| Path | What it is |
| --- | --- |
| `/ws` | The gateway connection |
| `/ws/hosts/<host id>` | A host connection |

Both are plain WebSockets, without TLS. An unknown host id gets HTTP 404, and a request whose `Origin` header is neither the Command Center app's nor in [`allowed_origins`](./config.md#allowed_origins) gets 403.

## Environment variables

| Variable | Meaning |
| --- | --- |
| `BITPLANE_HOME_DIR` | Keep [`.bitplane`](./files.md) here instead of in `$HOME`. Gateway-run hosts use it too, unless they set `home_dir`. Must be an absolute path, or it is ignored |
| `BPG_ALLOWED_ORIGINS` | Web pages that may connect, as comma-separated URLs. When it lists any, it replaces the config's [`allowed_origins`](./config.md#allowed_origins). One that isn't a URL with a host stops the gateway with exit code `1` |
| `RUST_LOG` | How much to log; `info` by default |

## Exit codes

| Code | Meaning |
| --- | --- |
| `0` | It was stopped, or an on-demand gateway was no longer used |
| `1` | It couldn't start, for example because of a mistake in the config or an address already in use. The reason is on stderr |
| `2` | The command line was wrong |

:::protocol

[Gateway transport](https://protocol.bitplane.cloud/transport#gateway) · [Gateway methods](https://protocol.bitplane.cloud/reference/gateway/methods)

:::
