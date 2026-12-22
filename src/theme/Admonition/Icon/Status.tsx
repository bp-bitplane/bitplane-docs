import type { ComponentProps, ReactNode } from "react";

const RADIUS = 9.25;

type IconProps = ComponentProps<"svg">;

export function IconImplemented(props: IconProps) {
  return (
    <StatusIcon {...props}>
      <path d="m7.6 12.2 3 3 5.8-6.4" />
    </StatusIcon>
  );
}

export function IconInProgress(props: IconProps) {
  return (
    <StatusIcon {...props}>
      <path
        d={`M12 ${12 - RADIUS}A${RADIUS} ${RADIUS} 0 0 1 12 ${12 + RADIUS}Z`}
        style={{ fill: "currentColor", stroke: "none" }}
      />
    </StatusIcon>
  );
}

export function IconNotImplemented(props: IconProps) {
  const offset = Number((RADIUS / Math.SQRT2).toFixed(2));
  return (
    <StatusIcon {...props}>
      <path d={`M${12 - offset} ${12 + offset}L${12 + offset} ${12 - offset}`} />
    </StatusIcon>
  );
}

// Inline style, not CSS: the theme's `.admonitionIcon svg { fill }` ties on specificity and stylesheet order decides.
function StatusIcon({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }}
      {...props}
    >
      <circle cx="12" cy="12" r={RADIUS} />
      {children}
    </svg>
  );
}
