---
title: Change the environment of your sessions
sidebar_label: Set the environment
---

# Change the environment of your sessions

Sessions normally have the same `PATH` and variables as your terminal. When something is missing, first check whether a restart is enough.

## You changed your shell profile

The daemon reads your profile [once, when it starts](../concepts/environment.md). [Restart it](./restart-and-update.md), and the change applies to every session.

## Set a variable for one host

Edit the host's settings file, `~/.bitplane/sessiond/local/settings.toml`. For another instance, replace `local` with its name. Create the file if it doesn't exist:

```toml
version = 1

[env]
PATH = "/opt/tools/bin:${PATH}"
EDITOR = "nvim"
LESS = false            # unset it
```

Restart the daemon to apply it.

If a regular session ignores a value but Claude Code has it, your shell profile sets the same variable. The profile runs last, so change it there.

## Set a variable only for Claude Code

```toml
version = 1

[agent.claude.env]
CLAUDE_CONFIG_DIR = "${HOME}/.claude-work"
```

## Use another shell or another claude

```toml
version = 1

[terminal]
shell = "/opt/homebrew/bin/fish"

[agent.claude]
command = "${HOME}/.local/bin/claude"
```

Both must be absolute paths.

## Your profile is slow or prints an error

If the capture takes too long, raise its limit, or turn it off and set what you need in `[env]`:

```toml
version = 1

[capture]
timeout_secs = 30       # 1 to 120, 10 by default
# enabled = false
```

## Check the result

```sh
# Show the file's problems, what is in effect now and what the next restart would use
bitplane-sessiond dev --no-start call settings.get
```

Look at `effective` for the current values and `next.warnings` for entries the daemon would ignore. [`settings.toml`](../reference/settings.md) lists every key.
