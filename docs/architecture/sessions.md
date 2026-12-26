# Sessions

A **session** is one process with its own terminal, run by a host's daemon. The process is either your shell or, in an **agent terminal**, the coding agent itself.

## Sessions outlive clients

The daemon owns the terminal, not the client. When a client exits or loses its connection, the process keeps running, whether that client was an app or a script that only started it.

There is one exception. A gateway that the Command Center started exits a few minutes after its last client, and the daemons it runs on that machine stop with it. It waits for busy agents, but not for a command running in a shell. Sessions stopped this way [come back as fresh processes](#when-the-daemon-restarts). To avoid it, [run the gateway yourself](./gateways-and-routing.md#remote-and-local-gateways).

A client's live view of a session is an **attachment**. When it opens, the daemon sends the terminal as it is now, scrollback included, and then the live output. A session can have many attachments from many clients at once, and all of them can type. A slow client never slows down the program or the other clients: if it falls too far behind, it gets a fresh snapshot instead of the output it missed.

When the process exits, the session stays with its last screen until you restart or close it.

## Agents

Four things sound alike here:

| Term | What it is |
| --- | --- |
| **Agent terminal** | A session that runs a coding agent instead of a shell |
| **Agent session** | One conversation of that agent, with the agent's own id |
| **Agent** | The daemon's live record of an agent session, including its state: resuming, idle, busy, waiting or exited |
| **Agent link** | Which agent session an agent terminal resumes when it is started again |

One agent terminal can go through several agent sessions. In Claude Code, `/clear` starts a new one.

The **agent link** is what brings a conversation back. It moves to a new agent session once that one has had a turn, because an empty conversation can't be resumed. The agent exiting doesn't clear the link, so restarting the session continues the conversation. Only closing the session does.

The daemon tracks agents in agent terminals, and those it runs itself [without a terminal](../sessiond/concepts/adjutant.md). If you start `claude` by hand in a shell session, it runs as usual, but the daemon doesn't know its state and won't resume it.

Claude Code is the only agent supported today.

## When the daemon restarts

The daemon saves its sessions, so they come back after a restart, an update, a crash or a reboot. Each keeps its id, name, plane and directory but gets a **fresh process**:

- A shell session gets a new shell. Whatever was running in it is gone, and so is the scrollback.
- An agent terminal that was running starts its agent again and resumes the linked conversation. A turn in progress is cut off.
- An agent terminal that had exited stays exited, and you can still resume it.

A **daemon update** is a restart into a newer version. It happens when you ask for it, or, for the daemon a gateway runs on its own machine, when you update the gateway or the Command Center.

Each running daemon process is a **daemon instance**. A client that reconnects can tell from the instance whether it lost only the connection or the daemon restarted.

:::protocol

[Sessions and attachments](https://protocol.bitplane.cloud/session) · [Agents](https://protocol.bitplane.cloud/agent)

:::
