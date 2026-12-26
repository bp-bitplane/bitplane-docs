---
title: Adjutant extension
---

# Adjutant extension

:::implemented

Everything on this page works as described.

:::

The methods and events of [adjutant](../concepts/adjutant.md), for clients. They are an extension of the daemon and not part of the [protocol](https://protocol.bitplane.cloud), but use the same connection and framing.

`hello` lists the module as `adjutant`, with `{ "contract": 1 }` as its info. In names and fields, `session` is adjutant's own id of a conversation, not a terminal session. `agentSession` is the agent's id of it.

## Methods

| Method | What it does |
| --- | --- |
| `adjutant.watch` | Returns the open conversations as `sessions`, then sends `adjutant.changed` and `adjutant.removed` |
| `adjutant.open { root, plane?, kind }` | Opens a conversation in the directory `root` and returns it as `session`. `kind` is `claude` |
| `adjutant.close { session }` | Ends the agent and closes the conversation |
| `adjutant.send { session, message: { id, text }, settings? }` | Starts a turn. `id` is a UUID the client picks |
| `adjutant.stop { session }` | Stops the turn. Background work goes on, unless the agent doesn't react and has to be ended |
| `adjutant.answer { session, ask, answer }` | Answers an approval or a question. The first answer wins |
| `adjutant.attach { session, after? }` | Returns `{ attachment, last }`, then sends the records after number `after`, and new ones as they come. `last` is the newest record's number |
| `adjutant.detach { attachment }` | Ends an attachment |
| `adjutant.ack { attachment, n }` | A notification: the client has received the records up to `n` |

**Settings** are `model`, `effort` and `permissionMode`, all optional. Without a model or effort, the agent's default applies; without a permission mode, it stays as it is. If the agent refuses them, the message isn't sent.

**An answer** is one of:

- `{ "type": "allow", "mode"? }`, where `mode` is the permission mode from then on
- `{ "type": "deny", "message"? }`
- `{ "type": "answers", "answers" }`, with a list of strings for each question's id

## Events

Only connections that watch or are attached get them.

| Event | Carries |
| --- | --- |
| `adjutant.changed` | `session`: the whole conversation as it is now |
| `adjutant.removed` | `session`: the id of one that was closed |
| `adjutant.record` | `attachment`, `n`, `record` |
| `adjutant.live` | `attachment`, `record`: a piece of text that is still being written. It has no number and isn't stored; the whole text follows in a record |
| `adjutant.options` | `attachment`, `models`, `efforts`, `permissionModes`, `commands`: what there is to choose from |

A permission mode is `{ value, label, offerWith }`: what to send, what to call it, and the approvals that can switch to it, `plan` and `edit`. Offer the modes in the order they come.

A conversation has these fields:

| Field | Meaning |
| --- | --- |
| `id`, `kind`, `agentSession`, `root`, `plane`, `createdAt` | What it is and where it runs. `plane` is left out if it has none |
| `seq` | Its place in the order tabs were opened, counted together with terminal sessions |
| `lastActiveAt` | When it was opened or last stopped being busy, in milliseconds |
| `name` | The start of the first message; `null` before it |
| `state` | `idle`, `busy` or `waiting` for an answer |
| `background` | How many commands and sub-agents run in the background |
| `settings` | The settings in use |
| `context` | `used` and `max` tokens; left out until known |
| `notices` | Lines the agent printed as warnings |
| `error` | `code` and `message`: why the agent doesn't run. Left out when nothing is wrong |

`error.code` is `AGENT_TOO_OLD`, `NO_CONVERSATION` (the agent no longer has the conversation) or `FAILED`.

## Records

A record is `{ at, from, m }`: the time in milliseconds, who it is from, and the message. Records are numbered from 1.

| `from` | `m` |
| --- | --- |
| `agent` | A message in the agent's own form |
| `client` | `{ "type": "message", id, text }` |
| `daemon` | `spawn { kind, version }`, `answered { ask, answer }`, `cut` or `closed`, each named in `type` |

- `spawn`: the agent was started. Every approval still open is withdrawn.
- `cut`: the running turn was cut off.
- In a record over 1 MB, long strings are replaced by a short note.

## Slow clients

The daemon sends about 1 MB beyond the last `adjutant.ack`, live text included, then waits and goes on from the file. Acknowledge records as they arrive.

A client that is behind misses only live text. It gets every record, also when the conversation is closed meanwhile: the attachment ends after the `closed` record.

One long answer can be over 1 MB of live text without a record in between. To keep it coming, send `adjutant.ack` with the last record's number again from time to time. Once every record is acknowledged, that also acknowledges the live text.

## Errors

Adjutant's own errors have the code `ADJUTANT`, with one of these in `detail.code`:

| Code | When |
| --- | --- |
| `UNKNOWN_SESSION` | The conversation isn't open |
| `TURN_RUNNING` | A message was sent during a turn |
| `UNSUPPORTED_COMMAND` | The message is `/clear` or one of its aliases |
| `SETTINGS_REFUSED` | The agent didn't take the message's settings |
| `ASK_GONE` | The approval was answered or withdrawn already |
| `AGENT_TOO_OLD`, `NO_CONVERSATION`, `FAILED` | The agent couldn't be started for the message |
