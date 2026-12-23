---
title: Sessions and restore
---

# Sessions and restore

[Sessions](../../architecture/sessions.md) explains what sessions, attachments and agent terminals are. This page is about how the daemon keeps them.

## What a session runs

A regular session runs your shell as a login shell, in the session's **root**: the directory it was opened in, usually a plane. An agent terminal runs the agent directly, with no shell around it.

The daemon reads everything the process prints, whether or not a client is attached, and keeps the screen and about 10 MB of scrollback per session in memory. That is what a client gets when it attaches.

A session has one size, shared by all its attachments. The attachment that last typed or was resized decides it. Opening a session to watch it changes nothing, but resizing that window does, unless the client asked for its size to be ignored.

## Restore

The daemon saves the list of sessions half a second after something in it changes, and once more when it stops. When it starts, it **restores** every saved session as a fresh process.

| Comes back | Is gone |
| --- | --- |
| The session's id, name, plane, root and size | The running program |
| The environment the client gave it | The screen and scrollback |
| The agent's conversation, through its [agent link](./agents.md#the-agent-link) | A turn that was in progress |

Some sessions come back without a process:

- **The root no longer exists.** The session is listed as exited. Restart it once the directory is back, or close it.
- **The agent had already exited.** The session stays exited, and restarting it resumes the conversation.
- **The program can't start**, for example because `claude` is no longer installed. The session shows the error. Fix the cause, then restart the session.

The daemon never closes a session by itself, not even when its plane is destroyed. A session is forgotten only when a client closes it, or when the daemon is stopped [without `--restore`](../reference/commands.md#shutdown).

## When the root disappears

If the root is deleted or renamed while a session runs, the process keeps running and clients are told that the root is gone. The session can't be restarted until the directory exists again.

:::protocol

[Sessions and attachments](https://protocol.bitplane.cloud/session)

:::
