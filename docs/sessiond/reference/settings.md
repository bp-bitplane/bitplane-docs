---
title: settings.toml
---

# `settings.toml`

:::implemented

Everything on this page works as described.

:::

```
~/.bitplane/sessiond/<instance>/settings.toml
```

Each [instance](../concepts/instances.md) has one file, shared by all its versions. The daemon reads it **once, when it starts**, so a change applies after a [restart](../guides/restart-and-update.md). The file is optional. Clients can edit it too, and keep your comments and formatting.

```toml
version = 1

[env]
PATH = "/opt/bin:${PATH}"
LESS = false

[agent.claude]
command = "${HOME}/.local/bin/claude"

[agent.claude.env]
CLAUDE_CONFIG_DIR = "${HOME}/.claude-work"

[terminal]
shell = "/opt/homebrew/bin/fish"

[capture]
enabled = true
timeout_secs = 10
```

## Keys

### `version`

The format of the file. Always `1`.

### `[env]`

Variables for everything the daemon runs: sessions, agents, `bp` and `git`. In a regular session, your shell profile [runs after them](../concepts/environment.md#layers).

### `[agent.claude]`

`command` is the absolute path of the `claude` to run. By default it is the first `claude` on `PATH`. If the file doesn't exist or can't be executed, agent terminals fail to start and say so.

### `[agent.claude.env]`

Variables for Claude Code only, on top of `[env]`.

### `[terminal]`

`shell` is the absolute path of the shell for sessions and for the [capture](../concepts/environment.md#login-shell-capture). By default it is `$SHELL`, then your account's login shell, then `/bin/sh`.

### `[capture]`

| Key | Default | Meaning |
| --- | --- | --- |
| `enabled` | `true` | `false` skips your shell profile and starts from the daemon's own environment |
| `timeout_secs` | `10` | How long the shell may take, from 1 to 120 seconds |

## Values

| You write | You get |
| --- | --- |
| `"${NAME}"` | The variable's value from the [layer](../concepts/environment.md#layers) below; empty, with a warning, if it isn't set there |
| `"$$"` | A literal `$` |
| `"$NAME"` | The text `$NAME`; only the form with braces is replaced |
| `false` | The variable is removed |
| `"false"` | The text `false` |

A variable can't refer to another one in the same table: `${A}` reads the value `A` had before the table was applied. There are no defaults such as `${NAME:-default}`; an entry with one is ignored.

`command` and `shell` can use `${NAME}` too.

## Variables you can't set

An entry for one of these is ignored with a warning:

- the [variables the daemon sets](./environment-variables.md#set-in-every-session); for `SHELL`, use `[terminal] shell`
- `PWD`
- the variables Claude Code sets for its child processes, such as `CLAUDECODE` and `CLAUDE_CODE_SESSION_ID`

## When something is wrong

**One bad entry** is ignored with a warning, or replaced by its default, and the rest of the file applies. This covers unknown keys, values of the wrong type or out of range, and paths that aren't absolute.

**A file that can't be used at all** is skipped, and the daemon starts without settings. This happens when it can't be read, isn't valid TOML, or has a `version` newer than the daemon knows. Clients can't edit it until you fix it by hand.

Both are reported to clients, and you can see them yourself:

```sh
# Look for "status" and "warnings"
bitplane-sessiond dev --no-start call settings.get
```

:::protocol

[Settings](https://protocol.bitplane.cloud/settings)

:::
