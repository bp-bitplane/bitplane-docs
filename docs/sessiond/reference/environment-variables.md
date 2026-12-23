---
title: Environment variables
---

# Environment variables

:::implemented

Everything on this page works as described.

:::

## Set in every session

| Variable | Value |
| --- | --- |
| `BITPLANE_SESSION_ID` | The session's id |
| `BITPLANE_PLANE_ID` | The plane's id, if the session was opened in a plane |
| `BITPLANE_PLANE_DIR` | The session's root, if it was opened in a plane |
| `BITPLANE_HOME_DIR` | The directory that holds `.bitplane`; see [below](#read-by-the-daemon) |
| `SHELL` | The shell the daemon uses, unless the client chose another for the session |
| `TERM` | `xterm-256color` |
| `COLORTERM` | `truecolor` |
| `TERM_PROGRAM` | `bitplane-sessiond` |
| `TERM_PROGRAM_VERSION` | The daemon's version |

A script can check `BITPLANE_SESSION_ID` to find out whether it runs in a bitplane session.

Agent terminals also get `BITPLANE_HOOK_SOCKET` and `BITPLANE_HOOK_TOKEN`, which the agent's hooks use to report to the daemon.

## Read by the daemon

These are read from the environment the daemon is started with:

| Variable | Meaning |
| --- | --- |
| `BITPLANE_HOME_DIR` | Keep [`.bitplane`](./files.md) and the default `planes` directory here instead of in `$HOME`. Must be an absolute path |
| `XDG_RUNTIME_DIR` | Where the socket goes; `$TMPDIR` if unset |
| `SHELL` | The shell to use, unless [`[terminal] shell`](./settings.md#terminal) is set |
| `RUST_LOG` | How much to log; `info` by default |

Every command must see the same `BITPLANE_HOME_DIR` and `XDG_RUNTIME_DIR` (or `TMPDIR`) as the daemon, or it won't find it.

`BITPLANE_PLANES_DIR` is read after your shell profile and `[env]` have been applied, so you can set it in either. It chooses the planes directory.
