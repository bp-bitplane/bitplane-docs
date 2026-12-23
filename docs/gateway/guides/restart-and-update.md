---
title: Restart and update
---

# Restart and update

:::warning

Restarting a daemon stops everything running in its sessions. They come back [as fresh processes](../../sessiond/concepts/sessions.md#restore), and an agent's current turn is cut off. Restarting the gateway restarts the daemons of all its gateway-run hosts.

:::

## Restart one gateway-run host

Do this to apply the daemon's changed settings, a changed shell profile or a newly installed `bp`. Restart the host's daemon from your client. In the Command Center, the button is in Settings, on the host's page.

Other hosts and the gateway aren't affected. If the daemon doesn't stop within 30 seconds, the restart fails and the daemon keeps running.

## Restart the gateway

Do this to apply an edited [`config.toml`](../reference/config.md).

- **The Command Center's own gateway:** use the restart button in Settings, on the gateway's page.
- **A gateway you run as a service:** restart the service:

  ```sh
  # Restart the gateway and every daemon it runs
  systemctl --user restart bpg-server
  ```

- **A gateway in a terminal:** stop it with Ctrl-C and start it again.

If the config has a mistake, the gateway [doesn't start](../reference/config.md#mistakes). Sessions on user-run hosts keep running throughout.

## Update the gateway and its daemons

The gateway comes with its own daemon version and always starts that one, so you update both together.

- **The Command Center's own gateway** is updated with the Command Center. If an older one is still running, the new Command Center replaces it when it connects.
- **A gateway you run:** build the new version in its checkout, then replace the binary and restart:

  ```sh
  # Get the new version
  git pull
  # Build the gateway, with the daemon inside
  scripts/with-daemon.sh cargo build --release --bin bpg-server
  # Replace the installed binary
  install -m 755 target/release/bpg-server ~/.local/bin/bpg-server
  # Start the new version
  systemctl --user restart bpg-server
  ```

## User-run hosts

The gateway can't restart or update their daemons. [Do it on the host](../../sessiond/guides/restart-and-update.md).

:::protocol

[`gateway.hosts.restart`](https://protocol.bitplane.cloud/reference/gateway/methods#gateway-hosts-restart)

:::
