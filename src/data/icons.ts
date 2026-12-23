import { type LucideIcon, Network, Server, SquareTerminal } from "lucide-react";

export const ICONS = {
  terminal: SquareTerminal,
  sessions: Server,
  gateway: Network,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;
