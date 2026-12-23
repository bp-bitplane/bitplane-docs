import type { LucideIcon, LucideProps } from "lucide-react";

// Inline style, not CSS: the theme's own styles set `fill` on some icons, which would fill Lucide's outlines.
export const themeIcon = (Icon: LucideIcon, defaults: LucideProps = {}) =>
  function ThemeIcon(props: LucideProps) {
    return (
      <Icon {...defaults} {...props} style={{ fill: "none", ...defaults.style, ...props.style }} />
    );
  };
