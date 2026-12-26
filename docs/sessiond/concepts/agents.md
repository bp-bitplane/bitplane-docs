---
title: Agents
---

# Agents

The daemon can start a coding agent in its own session, follow what it is doing, and resume its conversation later. Claude Code is the only agent it supports.

This works only in an **agent terminal**, a session a client opened for an agent. If you type `claude` in a shell session, it runs as usual, but the daemon doesn't follow or resume it.

:::note

The daemon can also run a conversation without a terminal. That works differently from what this page describes: see [Adjutant](./adjutant.md).

:::

## How it starts Claude Code

The daemon runs the first `claude` on its `PATH`, or the one named in [`settings.toml`](../reference/settings.md#agentclaude), with one extra argument:

```sh
claude --settings <hooks file>
```

The hooks file belongs to that one session. It adds hooks that report to the daemon when a turn starts, ends, fails or waits for you. **Your own Claude Code settings and hooks still apply**, and the daemon never edits your files.

It looks for `claude` again on every launch, so you can install or update Claude Code without restarting the daemon, as long as it lands in a directory already on the daemon's `PATH`.

## How it knows the state

| State | Meaning |
| --- | --- |
| Resuming | Started with an earlier conversation, not ready yet |
| Idle | Waiting for your next prompt |
| Busy | Working on a turn |
| Waiting | Stopped in a turn until you give permission or an answer |
| Exited | The conversation's process has ended |

The hooks report changes at once. While an agent is busy or waiting, the daemon also asks Claude Code for its list of running agents every few seconds, and that list wins when the two disagree.

If the hooks don't load, for example because a policy blocks them, the daemon relies on that list alone. The state then lags by a few seconds, and errors such as a rate limit aren't reported.

## The agent link

Each agent terminal remembers one conversation to resume, its **agent link**. Restarting the session or the daemon runs `claude --resume` with it.

- A new conversation, such as after `/clear`, takes over the link once it has had a turn. Until then the previous one is kept, because Claude Code can't resume an empty conversation.
- Exiting Claude Code keeps the link. Only closing the session drops it.
- A conversation can be live in only one session at a time, and in none while it is open in [adjutant](./adjutant.md).

Moving a conversation to the background with `/bg` takes it out of the session, so the daemon lists that agent as exited.

:::protocol

[Agents](https://protocol.bitplane.cloud/agent)

:::
