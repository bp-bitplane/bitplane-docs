---
title: What keeps running
---

# What keeps running

Closing a client never stops a session by itself. **The gateway exiting does**, for sessions on its [gateway-run hosts](./hosts.md#gateway-run-hosts), because their daemons stop with it.

| What happens | Sessions on gateway-run hosts | Sessions on user-run hosts |
| --- | --- | --- |
| You close the client | Keep running for as long as the gateway does | Keep running |
| The gateway exits, crashes or is restarted | Stop, and come back with the next gateway | Keep running |

Sessions that come back do so [as fresh processes](../../sessiond/concepts/sessions.md#restore): an agent resumes its conversation, but a command that was running in a shell is gone.

So what happens after you close the client depends on how long the gateway stays.

## When the gateway exits

**A gateway you started** with `bpg-server` runs until you stop it. Clients can't stop it.

**A gateway that a client started**, called an **on-demand gateway**, exits by itself. The Command Center uses one on your own machine. It exits when both are true:

- No client has been connected for five minutes.
- No agent on its gateway-run hosts is busy. It checks once a minute.

Only a **busy** agent keeps it running. These don't:

- a command running in a shell, such as a long build
- an agent waiting for your answer

For example, if you start a build in a shell on your laptop and quit the Command Center, the build is stopped about five minutes later. An agent in the middle of a turn gets to finish it.

Any client can also ask an on-demand gateway to exit at once. The Command Center does this when you restart its gateway, and when it finds one of another version than its own.

## Keep work running without a client

- **On your own machine**, [run the gateway yourself](../guides/run-the-gateway-yourself.md#on-your-own-machine).
- **On another machine**, work on a user-run host, or connect to [a gateway that runs there](../guides/run-the-gateway-yourself.md).

:::protocol

[`gateway.shutdown`](https://protocol.bitplane.cloud/reference/gateway/methods#gateway-shutdown)

:::
