---
title: Run a second instance
sidebar_label: Second instance
---

# Run a second instance

A second [instance](../concepts/instances.md) has its own sessions and settings under the same account. This example uses one named `work`, with its own Claude Code configuration, on a machine that a gateway reaches over ssh.

1. Create `~/.bitplane/sessiond/work/settings.toml`:

   ```toml
   version = 1

   [agent.claude.env]
   CLAUDE_CONFIG_DIR = "${HOME}/.claude-work"
   ```

2. Start the instance, here in the foreground. To keep it running, make a second [service](./run-as-a-service.md) with this command:

   ```sh
   # Run the daemon as the instance "work"
   bitplane-sessiond serve --instance work
   ```

3. On the gateway's machine, add it to `~/.bitplane/gateway/config.toml` as its own host, then restart the gateway:

   ```toml
   [hosts.devbox-work]
   destination = "me@devbox.example"
   command = "bitplane-sessiond --instance work stdio --no-start"
   ```

Every command takes `--instance`:

```sh
# Count the sessions of the "work" instance
bitplane-sessiond --instance work status
```

Both instances see the same planes, because they share the planes directory.
