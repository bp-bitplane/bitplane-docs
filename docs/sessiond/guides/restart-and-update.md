---
title: Restart and update the daemon
sidebar_label: Restart and update
---

# Restart and update the daemon

A restart applies changed settings, a changed shell profile and a newly installed `bp`. Sessions come back afterwards, but as [fresh processes](../concepts/sessions.md#restore): **anything running in a shell is stopped, and an agent's current turn is cut off**.

To see whether an agent is working:

```sh
# Prints something like {"sessions":3,"busyAgents":1}
bitplane-sessiond status
```

`busyAgents` counts only agents that are working. It leaves out an agent that is **waiting for your permission or answer**, whose turn is cut off too, and anything running in a shell, such as a build.

## A daemon the gateway runs

Restart or update it from the client; in the protocol this is [`gateway.hosts.restart`](https://protocol.bitplane.cloud/reference/gateway/methods#gateway-hosts-restart). Don't use the commands below for it.

## A daemon you started yourself

```sh
# Restart the running daemon and restore its sessions
bitplane-sessiond restart
```

To update, install the new binary first, then run it:

```sh
# Replace an older daemon with this version and restore its sessions
bitplane-sessiond restart --update
```

If no daemon is running, both commands start one.

## A daemon run by a service manager

Don't use `bitplane-sessiond restart` here: it would start a daemon that the service manager doesn't know about.

On Linux, replace the binary first if you are updating, then:

```sh
# Stop the daemon, which saves its sessions, and start it again
systemctl --user restart bitplane-sessiond
```

On macOS, stop the daemon first:

```sh
# Stop the daemon, wait until it has exited, and keep its sessions
bitplane-sessiond shutdown --restore
```

If you are updating, replace the binary now, not earlier: `shutdown` only stops a daemon of its own version. Then start the service again:

```sh
# Start the service, which restores the sessions
launchctl kickstart "gui/$(id -u)/io.bitplane.sessiond"
```

## Stop it

```sh
# Stop the daemon and keep its sessions for the next start
bitplane-sessiond shutdown --restore
```

:::warning

Without `--restore`, `shutdown` forgets every session.

:::
