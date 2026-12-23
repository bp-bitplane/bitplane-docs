import { ICONS, type IconName } from "@site/src/data/icons";
import clsx from "clsx";

export default function ToolIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = ICONS[name];
  return (
    <span className={clsx("tool-icon", className)}>
      <Icon />
    </span>
  );
}
