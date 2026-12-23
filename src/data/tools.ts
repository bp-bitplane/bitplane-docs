export type Status = "usable" | "preview" | "not-yet";

import type { IconName } from "./icons";

export type Tool = {
  name: string;
  icon: IconName;
  bin: string;
  pitch: string;
  description: string;
  // The tool's own status, not a page's.
  status: Status;
  statusNote: string;
};

export const TOOLS = {
  cli: {
    name: "CLI",
    icon: "terminal",
    bin: "bp",
    pitch: "Named sets of git worktrees that share one lifecycle.",
    description:
      "A change rarely stops at one repository. bp turns the worktrees a change needs into one plane you create, inspect and tear down with one command.",
    status: "preview",
    statusNote: "Not released yet: build from source.",
  },
  sessiond: {
    name: "sessiond",
    icon: "sessions",
    bin: "bitplane-sessiond",
    pitch: "Keeps shells and agents alive across disconnects.",
    description:
      "A long-lived daemon on each host that owns the terminals: several clients can attach, scrollback is kept, and agent sessions resume after a restart.",
    status: "preview",
    statusNote: "Ships inside the Command Center; no standalone release yet.",
  },
  gateway: {
    name: "gateway",
    icon: "gateway",
    bin: "bpg-server",
    pitch: "Reach your hosts and their sessions by host id.",
    description:
      "A gateway keeps a list of hosts, runs the daemon on its own machine, reaches other hosts over ssh, and routes clients to the right daemon.",
    status: "preview",
    statusNote: "Ships inside the Command Center; no standalone release yet.",
  },
} satisfies Record<string, Tool>;

export const STATUS_LABEL: Record<Status, string> = {
  usable: "Usable",
  preview: "Preview",
  "not-yet": "Not usable yet",
};
