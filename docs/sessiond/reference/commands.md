---
title: Commands
---

# Commands

:::implemented

Everything on this page works as described.

:::

```
bitplane-sessiond [--instance <name>] <command>
```

`--instance` chooses the [instance](../concepts/instances.md) and is accepted by every command. The default is `local`.

## `serve`

Runs the daemon in the foreground until it gets SIGTERM or Ctrl-C. It then saves its sessions for the next start.

| Option | Meaning |
| --- | --- |
| `--exclusive` | Exit with `4` at once if any version of this instance already runs |
| `--runtime-dir <path>` | Use this directory for the socket and pidfile |
| `--state-dir <path>` | Use this directory for the saved state |
| `--lifeline-fd <n>` | Stop, saving sessions, when this inherited file descriptor closes |
| `--ready-fd <n>` | Write one byte to this inherited file descriptor once clients can connect |

The last two are for programs that manage the daemon, such as the gateway.

With `--exclusive`, a refusal also prints the running version to stdout:

```json
{"owned":{"version":"0.1.0"}}
```

### Socket activation

If systemd passes `serve` a listening socket, the daemon uses it instead of creating its own. Clients still look for the socket at [its usual path](./files.md#socket), so the socket unit must listen there. That path contains the daemon's version and changes with an update, which is why the [service guide](../guides/run-as-a-service.md) uses a plain service instead. launchd's socket activation isn't supported.

## `status`

Prints the running daemon's sessions and busy agents as one JSON line. Exits with `3` if none is running.

```json
{"sessions":3,"busyAgents":1}
```

## `restart`

Restarts the daemon, restores its sessions, and prints the [version line](#version) of the daemon now running. If none is running, it starts one.

| Option | Meaning |
| --- | --- |
| `--update` | If the running daemon is older than this binary, replace it with this version |

Without `--update`, a daemon of another version is restarted as that version, using the copy in `~/.bitplane/bin/<version>/`. Only a gateway puts copies there; without one, the restart fails and the daemon keeps running.

It is for daemons you run by hand. [Restart and update the daemon](../guides/restart-and-update.md) covers the other cases.

## `shutdown`

Stops the daemon of this binary's version. Exits with `3` if none is running.

| Option | Meaning |
| --- | --- |
| `--restore` | Save the sessions for the next start. **Without it, they are forgotten** |

## `stdio`

Connects stdin and stdout to the running daemon. This is what a gateway runs over ssh. It picks the newest running version that speaks its protocol version.

| Option | Meaning |
| --- | --- |
| `--no-start` | Exit with `3` if no daemon is running, instead of starting one |

## `version`

Prints this binary's version and the protocol versions it speaks:

```json
{"name":"bitplane-sessiond","version":"0.1.0","protocolVersion":1,"minProtocolVersion":1}
```

`--version` prints the same version as plain text.

## `dev`

A small client for trying things out. It connects only to a daemon of this binary's own version, and starts one if there is none.

:::warning

If a daemon of another version is running, `dev` starts a second one next to it. Add `--no-start` to prevent that, or use the binary that matches the running daemon.

:::

| Command | What it does |
| --- | --- |
| `dev hello` | Prints the daemon's version, modules and settings problems |
| `dev call <method> [params]` | Calls one [protocol method](https://protocol.bitplane.cloud), with its params as JSON |
| `dev events` | Prints every event as a JSON line |
| `dev attach <session>` | Attaches this terminal to a session; Ctrl-] detaches |

`--no-start`, before the command, makes it fail instead of starting a daemon. `--socket <path>` connects to a given socket.

```sh
# List the sessions, with the ids that attach takes
bitplane-sessiond dev --no-start call session.list
```

## `hook`

Used by Claude Code's [hooks](../concepts/agents.md#how-it-starts-claude-code) to report to the daemon. You never run it yourself.

## Exit codes

| Code | Meaning |
| --- | --- |
| `0` | It worked |
| `1` | It failed; the reason is on stderr |
| `2` | The command line was wrong |
| `3` | No daemon is running: `status`, `shutdown`, `stdio --no-start` |
| `4` | Another daemon of the instance is running: `serve --exclusive` |
