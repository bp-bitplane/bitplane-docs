---
title: Add a user-run host
---

# Add a user-run host

A [user-run host](../concepts/hosts.md#user-run-hosts) is one whose daemon you install and start. The gateway only connects to it over ssh. This guide adds another machine.

1. **On the new host**, [install the daemon](../../introduction/install.md#add-a-host) and [keep it running](../../sessiond/guides/run-as-a-service.md).

2. **On the gateway's machine**, log in once by hand, as the account the gateway runs as. This lets you confirm the host key, which the gateway can't do:

   ```sh
   # Log in and accept the host key
   ssh me@devbox.example
   ```

3. Add the host to `~/.bitplane/gateway/config.toml`. The name after `hosts.` becomes its host id:

   ```toml
   [hosts.devbox]
   destination = "me@devbox.example"
   # Only if bitplane-sessiond isn't on the PATH of a non-interactive ssh command
   # command = "~/.local/bin/bitplane-sessiond stdio --no-start"
   ```

4. [Restart the gateway](./restart-and-update.md#restart-the-gateway). This also restarts the daemons on its own machine.

The host now appears in your clients. If it shows an error, see [When a host shows an error](./fix-a-host-error.md).

## Other ssh options

Put them in `~/.ssh/config`, or in `ssh_args` if only the gateway should use them:

```toml
[hosts.devbox]
destination = "me@devbox.example"
ssh_args = ["-p", "2222"]
```

## Several daemons on one machine

Add one host for each [instance](../../sessiond/concepts/instances.md) and name the instance in `command`. [Run a second instance](../../sessiond/guides/second-instance.md) has an example.
