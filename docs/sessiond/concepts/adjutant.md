---
title: Adjutant
---

# Adjutant

**Adjutant** is the part of the daemon that runs an agent's conversation without a terminal. The daemon starts Claude Code itself, keeps the conversation in a file, and passes it to clients as messages instead of a screen. A client that supports it can then show the conversation in its own way.

As with a session, the conversation belongs to the daemon and not to a client. Closing the client never stops a turn, and several clients can follow and answer the same conversation at once.

## What it needs

Claude Code **2.1.358 or newer**, signed in, on the host. There is nothing else to install. The daemon finds `claude` the same way as for an [agent terminal](./agents.md#how-it-starts-claude-code), and your own Claude Code settings and hooks apply.

If Claude Code is missing or too old, the conversation shows the reason. Once that is fixed, open the conversation again or send a message; the daemon doesn't need a restart.

## Opening and closing

A conversation is opened in a directory and named after the start of its first message. While it is open, it is among the host's [agents](./agents.md), and the daemon refuses to resume it in an agent terminal.

Closing it ends Claude Code. The daemon keeps its [file](../reference/files.md#state), unless no message was ever sent. A closed conversation can't be opened in adjutant again, but it can be resumed in an agent terminal.

`/clear` isn't available, because it would leave the conversation. Open a new one instead.

## When the daemon restarts

Open conversations come back, and Claude Code starts again once a client opens one or sends a message. A turn that was running is cut off and marked as such, and **nothing continues by itself**: send a message to go on.

If the daemon is stopped [without `--restore`](../guides/restart-and-update.md#stop-it), its open conversations are closed.

## Known limits

- **A conversation can split.** The daemon can't stop you from opening a conversation that is open in adjutant with `/resume` inside an agent terminal, or with `claude --resume` in a shell. Both then write to it, and it splits without a warning.
- **Claude Code deletes old conversations**, after 30 days by default. Adjutant still shows its own copy, but can't continue it.
- **Closed conversations leave the list of agents when the daemon restarts**, like those of closed sessions. `claude --resume` in a shell still finds them.
- **Two versions of the daemon can't both run it.** While an older and a newer daemon of one instance run side by side, the one that started second reports adjutant as unavailable. It also doesn't know which conversations the other has open, so it doesn't refuse to resume them.

The methods and events are in the [adjutant extension](../reference/adjutant.md).
