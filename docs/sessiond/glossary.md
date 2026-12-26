---
title: Sessiond glossary
---

# Sessiond glossary

Terms that belong to the daemon's own operation. They build on the [protocol's glossary](https://protocol.bitplane.cloud/reference/glossary), which defines **daemon**, **daemon instance**, **daemon restart**, **daemon update**, **module**, **session**, **attachment**, **job**, **agent**, **agent link** and the other core terms.

### Adjutant

The daemon's module that runs agent sessions without a terminal and passes them to clients as messages.

_Avoid_: Chat, headless mode

### Instance name

The name that keeps several daemons apart under one account, each a host with its own sessions, jobs and settings; it is `local` unless chosen. It stays the same across restarts and updates, and is separate from the [host id](https://protocol.bitplane.cloud/reference/glossary) a gateway uses.

_Avoid_: Host name, profile, namespace

### Restore

Bringing the saved sessions back when a daemon starts, each as a fresh process: a new shell, or the agent resuming its linked agent session.

_Avoid_: Reattach (that is a client opening a new attachment to a running session), persist

### Handover

What a daemon update does: the new version stops the old daemon instance of the same instance name and restores its sessions.

_Avoid_: Drain, migration, hot upgrade

### Login-shell capture

The environment the daemon reads once at startup by running the user's login shell; sessions and the programs the daemon runs start from it.
