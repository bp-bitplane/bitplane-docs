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
    name: "cli",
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
    bin: "bpg",
    pitch: "Reach your hosts and their sessions by host id.",
    description:
      "A gateway keeps a list of hosts, reaches each over ssh, sets up bp and sessiond there, and routes clients to the right session daemon.",
    status: "not-yet",
    statusNote: "In development; not usable yet.",
  },
} satisfies Record<string, Tool>;

export const STATUS_LABEL: Record<Status, string> = {
  usable: "Usable",
  preview: "Preview",
  "not-yet": "Not usable yet",
};
