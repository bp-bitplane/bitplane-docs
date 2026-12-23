---
title: When a host shows an error
sidebar_label: Host errors
---

# When a host shows an error

A host in `error` names the step that failed, its **phase**, and a message. Your client may show only the message. More is in the host's log on the gateway's machine:

```sh
# Show the end of the log of the host "devbox"
tail -n 50 ~/.bitplane/gateway/state/hosts/devbox.log
```

After you fix the cause, connect again. The error clears once a connection succeeds. On a gateway-run host, a successful restart of the daemon clears it too.

## `ssh`

ssh couldn't log in. The message is what ssh printed, or `could not run ssh` if the gateway couldn't start `ssh` at all.

| Message contains | What to do |
| --- | --- |
| `Permission denied` | The gateway can't type a password or passphrase. Set up a key that works without one, or an agent the gateway can reach |
| `Host key verification failed` | Log in once by hand, as the account the gateway runs as, and confirm the key. If the key has *changed*, find out why first |
| `Could not resolve hostname`, `Connection refused`, `timed out` | Check `destination`, and that the machine is up |

To try it without the gateway:

```sh
# Log in without any prompts, as the gateway does
ssh -o BatchMode=yes me@devbox.example true
```

## `bridge`

The gateway got to the machine but not to a working daemon.

| Message contains | What to do |
| --- | --- |
| `no compatible daemon running (found: none)` | Start the daemon on the host, and [keep it running](../../sessiond/guides/run-as-a-service.md) |
| `no compatible daemon running (found: 0.1.0)`, or another version | The running daemon and the `bitplane-sessiond` that the gateway calls don't share a protocol version. [Restart the daemon](../../sessiond/guides/restart-and-update.md) with the installed version |
| `command not found` | `bitplane-sessiond` isn't on the `PATH` of a non-interactive ssh command. Set its full path in [`command`](../reference/config.md#user-run-hosts) |

On a gateway-run host, this phase means that its daemon didn't start. The message or the log says why.

## `owned`

A daemon with this instance name already runs on the gateway's machine, and this gateway didn't start it. It may be one you started by hand or as a service, or one that belongs to another gateway.

Stop it, and the gateway starts its own on the next connection:

```sh
# Stop the daemon and keep its sessions
bitplane-sessiond --instance local shutdown --restore
```

If it runs as a service, disable the service instead, or the daemon comes back at the next login:

```sh
# Stop the service, which saves the sessions, and don't start it again
systemctl --user disable --now bitplane-sessiond
```

`shutdown` stops only a daemon of the same version as the binary. If the daemon belongs to another gateway, stop that gateway instead.

Right after a gateway restart, the error can also mean that the previous daemon is still saving its sessions. Connect again.

## `install`

The gateway couldn't unpack its daemon into `~/.bitplane/bin/`.

- `this bpg-server build embeds no daemon`: the gateway was built without one. Build it with [`scripts/with-daemon.sh`](../../introduction/install.md#remote-gateway).
- Anything else is usually about the disk: free space, permissions, or a file system that doesn't allow running programs.

## `shutdown`

The daemon didn't stop during a restart, so it keeps running with its sessions. Try again, and look in the host's log if it keeps failing.

## The client can't reach the gateway

Check that the gateway runs. A gateway with a [mistake in its config](../reference/config.md#mistakes) doesn't start. The Command Center's own gateway logs to `~/.bitplane/gateway/state/gateway.log`.
