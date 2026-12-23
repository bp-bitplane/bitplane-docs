---
title: Keep the daemon running
sidebar_label: Run as a service
---

# Keep the daemon running

On a machine that a gateway reaches over ssh, the gateway doesn't start the daemon, so a service manager should.

:::warning

Don't do this on the machine where the gateway or the Command Center runs. The gateway starts its own `local` daemon there and reports an error if one is already running.

:::

[Install the daemon](../../introduction/install.md#add-a-host) first. The examples expect it at `~/.local/bin/bitplane-sessiond`.

If you started a daemon by hand while installing, stop it. Only one can run, so the service would fail to start:

```sh
# Stop the daemon you started by hand and keep its sessions for the service
bitplane-sessiond shutdown --restore
```

## Linux, with systemd

Create `~/.config/systemd/user/bitplane-sessiond.service`:

```ini
[Unit]
Description=bitplane session daemon

[Service]
ExecStart=%h/.local/bin/bitplane-sessiond serve
KillMode=mixed
Restart=on-failure

[Install]
WantedBy=default.target
```

`KillMode=mixed` makes systemd signal only the daemon, which then saves its sessions. By default it signals every program in them at the same moment, so an agent may exit first and be saved as exited instead of resuming.

```sh
# Make systemd read the new unit
systemctl --user daemon-reload
# Start the daemon now and at every login
systemctl --user enable --now bitplane-sessiond
# Keep it running after you log out
loginctl enable-linger "$USER"
```

```sh
# Show the daemon's log, for example when it doesn't start
journalctl --user -u bitplane-sessiond
```

## macOS, with launchd

Create `~/Library/LaunchAgents/io.bitplane.sessiond.plist`, with your own name in place of `YOU`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>Label</key>
	<string>io.bitplane.sessiond</string>
	<key>ProgramArguments</key>
	<array>
		<string>/Users/YOU/.local/bin/bitplane-sessiond</string>
		<string>serve</string>
	</array>
	<key>RunAtLoad</key>
	<true/>
	<key>KeepAlive</key>
	<dict>
		<key>SuccessfulExit</key>
		<false/>
	</dict>
	<key>StandardErrorPath</key>
	<string>/Users/YOU/Library/Logs/bitplane-sessiond.log</string>
</dict>
</plist>
```

`KeepAlive` starts the daemon again if it crashes, but not after you stop it.

```sh
# Load it now and at every login
launchctl bootstrap "gui/$(id -u)" ~/Library/LaunchAgents/io.bitplane.sessiond.plist
```

This needs you to be logged in to the Mac's desktop, not only over ssh, and the daemon stops when you log out.

## Check it

First check that the service itself is running, because a daemon started another way would answer too.

On Linux:

```sh
# Should say "active (running)"
systemctl --user status bitplane-sessiond
```

On macOS:

```sh
# Should show "state = running"
launchctl print "gui/$(id -u)/io.bitplane.sessiond"
```

Then check that the daemon answers:

```sh
# Prints the number of sessions and busy agents, or exits with 3 if no daemon runs
bitplane-sessiond status
```

To apply changed settings or update the daemon, [restart it through the service manager](./restart-and-update.md#a-daemon-run-by-a-service-manager).
