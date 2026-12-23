---
title: Run the gateway yourself
---

# Run the gateway yourself

Run `bpg-server` yourself when automations or bots need it, when several of your machines should share the same hosts, or when work must not stop with the Command Center.

[Build it](../../introduction/install.md#remote-gateway) first, on the machine where it will run. The first sections are for a server. For the machine where you use the Command Center, see [On your own machine](#on-your-own-machine).

## Run it as a service

This keeps the gateway running with systemd. From the `bitplane-gateway` checkout:

```sh
# Put the binary where the service expects it
install -D -m 755 target/release/bpg-server ~/.local/bin/bpg-server
```

Create `~/.config/systemd/user/bpg-server.service`:

```ini
[Unit]
Description=bitplane gateway

[Service]
ExecStart=%h/.local/bin/bpg-server
KillMode=process
Restart=on-failure

[Install]
WantedBy=default.target
```

`KillMode=process` makes systemd stop only the gateway. The daemons it runs then notice that it is gone, save their sessions and exit. By default systemd would signal every program in the sessions at the same moment, so an agent may exit first and be saved as exited instead of resuming.

```sh
# Make systemd read the new unit
systemctl --user daemon-reload
# Start the gateway now and at every login
systemctl --user enable --now bpg-server
# Keep it running after you log out
loginctl enable-linger "$USER"
```

Don't add a service for the daemon on this machine. The gateway runs it.

## Check it

```sh
# Should say "active (running)"
systemctl --user status bpg-server
# Should contain "listening on 127.0.0.1:7420"
journalctl --user -u bpg-server
```

## Connect to it

Keep the default address and [forward the port over ssh](../../introduction/install.md#connect-to-it) from the machine your client runs on.

If you use a private network instead, set [`listen`](../reference/config.md#listen) to the server's address on that network. Everyone on it can then control all the gateway's hosts, and the gateway logs a warning about this when it starts.

## Give it hosts

The server itself is the host `local`. To add others, see [Add a user-run host](./add-a-user-run-host.md).

A service doesn't get the ssh agent of your terminal. Use a key that needs no passphrase, or set `SSH_AUTH_SOCK` in the unit to an agent that is always running.

## On your own machine

You can run `bpg-server` on the machine where you use the Command Center, so that sessions don't stop with it. Leave it on the default port, and the Command Center uses it instead of starting its own.

If `bpg-server` fails because the address is already in use, the Command Center's gateway is still running. Quit the Command Center and wait for its gateway [to exit](../concepts/what-keeps-running.md#when-the-gateway-exits).
