import { ICONS, type IconName } from "@site/src/data/icons";
import clsx from "clsx";

export default function ToolIcon({ name, className }: { name: IconName; className?: string }) {
  return (
    <span className={clsx("tool-icon", className)}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {ICONS[name].map(([Tag, attrs]) => (
          <Tag key={JSON.stringify(attrs)} {...attrs} />
        ))}
      </svg>
    </span>
  );
}
