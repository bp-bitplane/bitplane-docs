---
title: config.toml
---

# `config.toml`

:::implemented

Everything on this page works as described.

:::

The gateway's config is `~/.bitplane/gateway/config.toml`, or `$BITPLANE_HOME_DIR/.bitplane/gateway/config.toml` when that variable is set. The gateway reads it **only when it starts**, so [restart it](../guides/restart-and-update.md#restart-the-gateway) after an edit.

```toml
listen = "127.0.0.1:7420"
allowed_origins = ["http://localhost:5173"]

# A daemon on this machine, run by the gateway
[hosts.local]
transport = "local"

# A daemon you run on another machine
[hosts.devbox]
destination = "me@devbox.example"
ssh_args = ["-p", "2222"]
icon = "server"
```

If the file is missing, the gateway creates one with the single host `local`. After that it changes the file only when a client saves a host's icon, and keeps your comments and everything else.

## `listen`

The address to listen on, as `host:port`. The default is `127.0.0.1:7420`. The [`--listen`](./bpg-server.md#options) option overrides it.

:::warning

There is [no authentication yet](../../architecture/authentication.md). On any address other than the machine's own `127.0.0.1`, everyone who can reach the port controls all your hosts.

:::

## `allowed_origins`

The web pages that may connect, as a list of URLs. Only each URL's scheme, host and port count, so `"http://localhost:5173/app"` allows the page origin `http://localhost:5173`. A browser always sends a page's origin in the `Origin` header, and the gateway refuses every other origin with HTTP 403. The Command Center app's own page, `tauri://localhost`, is always served, and so are requests without an `Origin`, from `bp` or a script. The default is an empty list, which refuses every other web page.

The [`BPG_ALLOWED_ORIGINS`](./bpg-server.md#environment-variables) variable replaces the list.

:::warning

This is no authentication: any program that isn't a browser can send whatever `Origin` it likes.

:::

## `[hosts.<id>]`

One table for each host. The id is at most 64 characters: lowercase letters, digits, `.`, `_` and `-`, starting with a letter or digit. Put an id that contains a dot in quotes: `[hosts."devbox.example"]`.

| Key | Meaning |
| --- | --- |
| `transport` | `"local"` for a gateway-run host, `"system"` for a user-run host reached with the system's `ssh`. The default is `"system"` |
| `icon` | The [icon](#icons) clients show for the host. Optional |

The other keys depend on the kind of host.

### Gateway-run hosts

| Key | Meaning |
| --- | --- |
| `home_dir` | An absolute path that replaces `BITPLANE_HOME_DIR` for this daemon, so its `.bitplane` and default planes directory are there. The default is the gateway's own |

The host id is the daemon's [instance name](../../sessiond/concepts/instances.md#instance-names).

### User-run hosts

| Key | Meaning |
| --- | --- |
| `destination` | Where to log in, as you would write it after `ssh`: `me@devbox.example`, or an alias from `~/.ssh/config`. Required |
| `ssh_args` | More arguments for `ssh`, one list item each |
| `command` | What to run on the host. The default is `bitplane-sessiond stdio --no-start` |

The gateway sets three ssh options itself:

| Option | Can `ssh_args` change it? |
| --- | --- |
| `BatchMode=yes` | No |
| `ServerAliveInterval=15` | Yes, with `["-o", "ServerAliveInterval=60"]` |
| `ServerAliveCountMax=3` | Yes, the same way |

They come first on the command line, so they also win over `~/.ssh/config`.

## Icons

`laptop`, `monitor`, `server`, `boxes`, `container`, `cloud`, `cpu`, `database`, `house`, `terminal`, `bug`, `building-complex`, `bot`, `folder-network`, `piggy-bank`, `ghost`, `layers`, and `letter-a` to `letter-z`.

Without an icon, the client picks one. The gateway doesn't check the name in the file, so a misspelled one isn't reported.

## Mistakes

With a mistake in the file, the gateway doesn't start. It prints the file, the host and the problem to stderr, and exits with `1`:

```text
bpg-server: /home/me/.bitplane/gateway/config.toml: [hosts.devbox]: missing field `destination`
```

An unknown key is a mistake too, and so is a key that belongs to the other kind of host, or an entry of `allowed_origins` that isn't a URL with a host.
