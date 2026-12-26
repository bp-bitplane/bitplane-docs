# Reference

Every page starts with its status: whether what it describes works today.

- [Commands](./commands.md): what `bitplane-sessiond` can do from a terminal, and its exit codes
- [`settings.toml`](./settings.md): every key, and what happens when one is wrong
- [Environment variables](./environment-variables.md): the ones it reads, and the ones it sets in sessions
- [Files and directories](./files.md): where it keeps its state, socket and log

The methods and events clients use are in the [protocol's reference](https://protocol.bitplane.cloud).

## Modules outside the protocol

The protocol doesn't cover every module of the daemon. The methods and events of these are documented here instead:

- [Adjutant](./adjutant.md): agent conversations without a terminal
