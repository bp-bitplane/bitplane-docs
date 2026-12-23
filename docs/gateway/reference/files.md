---
title: Files and logs
---

# Files and logs

:::implemented

Everything on this page works as described.

:::

```text
~/.bitplane/
  bin/<version>/bitplane-sessiond    the daemon the gateway unpacked
  gateway/
    config.toml                      your hosts
    state/
      hosts/<host id>.log            one log per host
      gateway.log                    the log of the Command Center's gateway
```

`~` is `$BITPLANE_HOME_DIR` when that is set. `config.toml` is the only file here meant for editing.

The gateway keeps no sessions or planes. Those of a gateway-run host are in [the daemon's files](../../sessiond/reference/files.md).

## Logs

| Log | What is in it |
| --- | --- |
| A gateway-run host's log | Everything its daemon logs |
| A user-run host's log | What `ssh` and the command on the host print to stderr. The daemon's own log is on the host |
| The gateway's own log | Goes to stderr, so it ends up wherever your service manager puts it. The Command Center puts it in `gateway.log` |

Logs are only added to. Neither they nor older daemon versions in `bin/` are ever deleted, and you can remove both while the gateway is stopped.

## Removing it

Stop the gateway, which also stops the daemons it runs. Then delete the `bpg-server` binary and `~/.bitplane/gateway/`. [The daemon's files](../../sessiond/reference/files.md#removing-it) and your planes stay until you remove them.
