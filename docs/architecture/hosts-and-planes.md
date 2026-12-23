# Hosts and planes

## Host

A **host** is a place where one daemon runs and keeps its sessions, such as your laptop, a server or a container.

A host and its daemon are not the same thing. The host is still there while its daemon is stopped, restarting or being updated, and clients keep addressing it by the same id.

**A host is also the trust boundary.** Everyone who can reach a host can do anything its daemon can: open shells, read files, remove planes. The daemon has no permissions of its own. To keep two people's or two agents' work apart, give them hosts under separate accounts, or in separate containers.

You can run several daemons under one account on the same machine, each as its own host with its own sessions and settings. They share the account's files, so they are not isolated from each other.

## Plane

A **plane** is a named set of git worktrees that you create and remove together. Each worktree is a **member**, and a plane has at most one per project. A plane is one directory in the host's **planes directory**, `~/planes` by default:

```text
~/planes/auth-work/
  plane.toml
  acme/api/     a worktree of the api repository
  acme/web/     a worktree of the web repository
```

The directory is the plane: its name is the plane's id, and there is no database behind it. A plane lives on one host and can't span two.

A plane has no branch of its own. Each member is on whatever branch its worktree has checked out.

A directory in the planes directory without a `plane.toml` is a **draft**. Clients show it, and you can open sessions in it, before you decide which projects it needs.

## Who does what

`bp` is the only tool that creates, changes or removes planes. When a client creates one, the daemon runs `bp` as a **job**: it keeps going if the client disconnects, and any client can follow or cancel it. Without `bp` on the host, the daemon still runs sessions but can't show or create planes.

Planes and sessions are linked loosely. A session records which plane it was opened in, but the daemon never closes a session because its plane went away.

[The cli docs](../cli/index.md) cover planes, projects and scripts in detail.
