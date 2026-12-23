# Install

:::in-progress

No bitplane tool has a release yet. Building from source is the only way to install them.

:::

bitplane runs on macOS and Linux. On Windows, use WSL2.

What you need depends on [how you run the gateway](../architecture/overview.md#two-ways-to-run-the-gateway):

| You want | Install |
| --- | --- |
| Only planes, from the command line | [`bp`](#bp) |
| A local gateway: sessions and agents on your own machine | [`bp`](#bp) and the [Command Center](#command-center-with-a-local-gateway) |
| A remote gateway: automations, bots, or several machines using the same hosts | [`bp` and `bpg-server` on a server](#remote-gateway) |
| More machines behind either gateway | [The daemon on each of them](#add-a-host) |

## bp

You need git 2.36 or newer and [Rust](https://rustup.rs).

```sh
# Build bp and put it in ~/.cargo/bin
cargo install --git https://github.com/bp-bitplane/bitplane-cli bitplane-cli
# Check that it works
bp --version
```

This is all you need to work with planes from the command line.

## Command Center with a local gateway

The Command Center bundles the gateway and the daemon and starts them itself, so on your own machine you don't install those separately. Its build compiles all three.

You need:

- `bp` on the `PATH` your login shell sets up
- Node 26 and pnpm 12
- Rust, through rustup
- Zig 0.15.2, exactly that version
- on macOS, an SDK older than 26.4; sessiond's [build notes](https://github.com/bp-bitplane/bitplane-sessiond/blob/main/docs/build.md#macos-sdk--264) explain how to get one
- on Linux, WebKitGTK

```sh
git clone https://github.com/bp-bitplane/bitplane-cc
cd bitplane-cc
pnpm install
# Build the app into src-tauri/target/release/bundle
pnpm build
```

## Remote gateway

Run `bpg-server` on a server when clients other than the Command Center need to connect, or when it should always be up.

On the server, install `bp` as above, then build the gateway. The build includes the daemon, and needs Rust, Zig 0.15.2 and, on macOS, an [SDK older than 26.4](https://github.com/bp-bitplane/bitplane-sessiond/blob/main/docs/build.md#macos-sdk--264):

```sh
git clone https://github.com/bp-bitplane/bitplane-gateway
cd bitplane-gateway
# Build the gateway, with the daemon inside, into target/release/bpg-server
scripts/with-daemon.sh cargo build --release --bin bpg-server
# Run it in the foreground
target/release/bpg-server
```

It listens on `127.0.0.1:7420` and starts a daemon on the server, as the host `local`. Keep it running with whatever you use for long-lived processes, such as a systemd user service. systemd stops user services when you log out, and every session with them, unless you allow them to stay:

```sh
# Keep your user services running after you log out
loginctl enable-linger "$USER"
```

### Connect to it

A client on the server itself connects to `ws://127.0.0.1:7420/ws`. The [protocol](https://protocol.bitplane.cloud) describes what to send.

The gateway has [no authentication yet](../architecture/authentication.md), so don't open its port to a network you don't trust. From another machine, forward it over ssh:

```sh
# Make the server's gateway available on this machine, on port 7421
ssh -N -L 7421:127.0.0.1:7420 me@server.example
```

Port 7420 on your own machine may already be taken by the Command Center's local gateway, hence 7421. In the Command Center, open Settings, choose **Add gateway** and enter `http://127.0.0.1:7421`.

## Add a host

A gateway, local or remote, can reach other machines over ssh. Install the daemon on each of them yourself: the gateway connects to it but doesn't install or start it.

**On the new host**, install `bp` as above, then build the daemon. It needs Rust, Zig 0.15.2 and, on macOS, an [SDK older than 26.4](https://github.com/bp-bitplane/bitplane-sessiond/blob/main/docs/build.md#macos-sdk--264):

```sh
git clone https://github.com/bp-bitplane/bitplane-sessiond
cd bitplane-sessiond
# Build the daemon into target/release/bitplane-sessiond
scripts/build-env.sh cargo build --release --bin bitplane-sessiond
```

Put `bitplane-sessiond` on the `PATH` that a non-interactive ssh command sees, and start it:

```sh
# Run the daemon in the foreground
bitplane-sessiond serve
```

Keep it running with whatever you use for long-lived processes, such as a systemd user service. As with the gateway, a user service needs `loginctl enable-linger` to survive logging out.

**On the gateway's machine**, add the host to the gateway's config, `~/.bitplane/gateway/config.toml`. The gateway writes this file the first time it starts.

```toml
[hosts.devbox]
destination = "me@devbox.example"
```

`ssh` from the gateway's machine must be able to log in without asking for anything, so use a key or an agent. If `bitplane-sessiond` isn't on the remote `PATH`, set the whole command:

```toml
[hosts.devbox]
destination = "me@devbox.example"
command = "~/bin/bitplane-sessiond stdio --no-start"
```

The gateway reads its config only when it starts, so restart it to apply the change. That also restarts the daemons it runs on its own machine: their sessions come back [as fresh processes](../architecture/sessions.md#when-the-daemon-restarts).
