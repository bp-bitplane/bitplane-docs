// Landing-page copy per tool. Status is the tool's own, not a page's: `usable`, `preview` or `not-yet`.
export const TOOLS = {
  cli: {
    name: 'cli',
    bin: 'bp',
    pitch: 'Named sets of git worktrees that share one lifecycle.',
    description:
      'A change rarely stops at one repository. bp turns the worktrees a change needs into one plane you create, inspect and tear down with one command.',
    status: 'preview',
    statusNote: 'Not released yet: build from source.',
  },
  sessiond: {
    name: 'sessiond',
    bin: 'bitplane-sessiond',
    pitch: 'Keeps shells and agents alive across disconnects.',
    description:
      'A long-lived daemon on each host that owns the terminals: several clients can attach, scrollback is kept, and agent sessions resume after a restart.',
    status: 'preview',
    statusNote: 'Ships inside the Command Center; no standalone release yet.',
  },
  gateway: {
    name: 'gateway',
    bin: 'bpg',
    pitch: 'Reach your hosts and their sessions by host id.',
    description:
      'A gateway keeps a list of hosts, reaches each over ssh, sets up bp and sessiond there, and routes clients to the right session daemon.',
    status: 'not-yet',
    statusNote: 'In development; not usable yet.',
  },
};

export const TOOL_ORDER = ['gateway', 'sessiond', 'cli'];

export const STATUS_LABEL = {usable: 'Usable', preview: 'Preview', 'not-yet': 'Not usable yet'};
