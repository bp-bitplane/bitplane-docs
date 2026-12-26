---
title: Files and directories
---

# Files and directories

:::implemented

Everything on this page works as described.

:::

## State

```text
~/.bitplane/
  bin/<version>/bitplane-sessiond    daemons installed by a gateway
  sessiond/<instance>/
    settings.toml                    your settings
    adjutant/
      sessions.json                  the open adjutant conversations
      <id>.jsonl                     one conversation, a record per line
      lock                           locked while a daemon runs adjutant
    <version>/
      session/sessions.json          the saved sessions
      job/jobs.json                  the saved jobs
      sessiond.log                   the log, if a command started the daemon
```

`~` is `$BITPLANE_HOME_DIR` when that is set.

`settings.toml` is the only file here meant for editing. A new version takes over the older version's sessions and jobs and removes those two files.

The `adjutant/` directory is shared by all versions. The daemon never deletes a conversation's file once a message was sent, also after it is closed, and only your OS account can read it.

The log is written only when `restart`, `stdio` or `dev` started the daemon. With `serve`, it goes to stderr, so it ends up wherever your service manager or gateway puts it.

## Socket

```text
$XDG_RUNTIME_DIR/bitplane/sessiond/<hash>-<version>/
  sessiond.sock      clients connect here
  sessiond.pid       locked while the daemon runs
  hook.sock          agents report here
  agent-hooks/       one hooks file per agent terminal
```

If `XDG_RUNTIME_DIR` isn't set, this is under `$TMPDIR`, or on macOS the temporary directory of your account. `<hash>` stands for the home directory and the instance name, which keeps the path short enough for a socket.

Only your OS account can open these directories, and the daemon also refuses connections from any other account.

## Removing it

```sh
# Stop the daemon; without --restore, this forgets every session
bitplane-sessiond shutdown
```

Then delete the binary and `~/.bitplane/sessiond/`. Your planes aren't stored there and stay as they are.
