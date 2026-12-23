---
title: The environment
---

# The environment

A daemon started by an app, a service manager or ssh doesn't have the `PATH` and variables your terminal has. So it asks your shell for them.

## Login-shell capture

When it starts, the daemon runs your shell once as a login and interactive shell, reads the variables it ends up with, and uses them for everything it runs: sessions, agents, `bp` and `git`. This is the **login-shell capture**.

It happens **once**. If you change `.zshrc` or install a tool in a new directory, [restart the daemon](../guides/restart-and-update.md) to pick it up.

If the shell fails or takes longer than 10 seconds, the daemon carries on with the environment it was started with and tells clients why.

## Layers

[`settings.toml`](../reference/settings.md) adds variables on top. A later layer wins:

| | Regular session | Agent terminal |
| --- | --- | --- |
| 1 | The capture | The capture |
| 2 | `[env]` | `[env]` |
| 3 | | `[agent.claude.env]` |
| 4 | What the client passed for this session | What the client passed for this session |
| 5 | [The daemon's own variables](../reference/environment-variables.md) | The daemon's own variables |
| 6 | Your shell profile, as the shell starts | |

:::note

**In a regular session your profile runs last.** If it sets a variable outright, it overrides `[env]`. On macOS it also moves the system directories to the front of `PATH`. An agent terminal has no shell, so it gets exactly the first five layers.

:::

## Variables that aren't passed on

If the daemon was started from inside a Claude Code session, that session's own variables, such as `CLAUDECODE`, are removed. Otherwise Claude Code would treat every agent as a child of that session and save nothing to resume.
