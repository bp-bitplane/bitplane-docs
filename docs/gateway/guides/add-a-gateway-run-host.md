---
title: Add a gateway-run host
sidebar_label: Gateway-run host
---

# Add a gateway-run host

A second gateway-run host is another daemon on the gateway's machine, with its own sessions and settings. This example keeps a work Claude Code account apart from a personal one.

1. Add it to `~/.bitplane/gateway/config.toml`:

   ```toml
   [hosts.work]
   transport = "local"
   ```

2. Create its settings, `~/.bitplane/sessiond/work/settings.toml`:

   ```toml
   version = 1

   [agent.claude.env]
   CLAUDE_CONFIG_DIR = "${HOME}/.claude-work"
   ```

3. [Restart the gateway](./restart-and-update.md#restart-the-gateway). It starts the new daemon by itself, and `work` appears in your clients next to `local`.

Both run as your account and see the same planes. This keeps things tidy, but it is **not a security boundary**.

## Separate planes too

Give the host its own home directory:

```toml
[hosts.work]
transport = "local"
home_dir = "/home/me/work"
```

Its `.bitplane` directory and its default planes directory are then under `/home/me/work`, so its settings file is `/home/me/work/.bitplane/sessiond/work/settings.toml`. `$HOME` in its sessions doesn't change.

## Remove a gateway-run host

Delete its entry and restart the gateway. Its saved sessions and settings stay in `~/.bitplane/sessiond/<host id>/`, and come back if you add it again under the same id.
