---
title: Gateway glossary
---

# Gateway glossary

Terms that belong to the gateway. They build on the [protocol's glossary](https://protocol.bitplane.cloud/reference/glossary), which defines **gateway**, **host**, **host id**, **daemon** and the other core terms.

## Gateways

### Local gateway

A gateway on the client's own machine.

_Avoid_: Embedded gateway

### On-demand gateway

A local gateway that a client started itself; it exits once no client has used it for a while and no agent on its gateway-run hosts is busy.

_Avoid_: Auto gateway, managed gateway

### Remote gateway

A gateway on another machine, which its user runs and configures.

_Avoid_: Hosted gateway, cloud gateway

## Hosts

### Host list

The hosts one gateway can reach, as written in its config.

_Avoid_: Registry, host registry, inventory

### Host entry

One host in a host list: its host id and how to reach it.

_Avoid_: Host record, host config

### Gateway-run host

A host whose daemon the gateway installs, starts, restarts and updates. The daemon stops when the gateway exits. It is on the gateway's own machine, and its host id is also the daemon's [instance name](../sessiond/glossary.md#instance-name).

_Avoid_: Local instance, local host, localhost, managed host, provisioned host

### User-run host

A host whose daemon the user installs and starts, and which the gateway only connects to.

_Avoid_: Unmanaged host, external host, attached host

## Connections

### Gateway connection

A client's connection to the gateway itself, used for its host list and for restarting daemons; it never reaches a daemon.

_Avoid_: Control connection, admin connection

### Host connection

A client's connection to one host's daemon through a gateway, which passes it through unchanged.

_Avoid_: Tunnel, channel, session (a session is a terminal)
