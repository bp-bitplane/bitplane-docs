type Shape = ["rect" | "circle" | "path", Record<string, string>];

const rect = (x: number, y: number, width: number, height: number, rx: number): Shape => [
  "rect",
  { x: `${x}`, y: `${y}`, width: `${width}`, height: `${height}`, rx: `${rx}` },
];
const circle = (cx: number, cy: number, r: number): Shape => [
  "circle",
  { cx: `${cx}`, cy: `${cy}`, r: `${r}` },
];
const path = (d: string): Shape => ["path", { d }];

// Plain data, so docusaurus.config.ts can render them to HTML strings and React can render them as elements.
export const ICONS = {
  terminal: [rect(3, 4, 18, 16, 2), path("m7 9 3 3-3 3M13 15h4")],
  sessions: [rect(7, 3, 14, 12, 2), path("M3 9v8a2 2 0 0 0 2 2h10"), path("M11 7h6")],
  gateway: [
    circle(12, 12, 2.5),
    circle(4.5, 5, 1.5),
    circle(19.5, 5, 1.5),
    circle(4.5, 19, 1.5),
    circle(19.5, 19, 1.5),
    path("m6 6.4 4.2 3.9M18 6.4l-4.2 3.9M6 17.6l4.2-3.9M18 17.6l-4.2-3.9"),
  ],
  dashboard: [
    rect(3, 3, 7, 9, 1.5),
    rect(14, 3, 7, 5, 1.5),
    rect(14, 12, 7, 9, 1.5),
    rect(3, 16, 7, 5, 1.5),
  ],
} satisfies Record<string, Shape[]>;

export type IconName = keyof typeof ICONS;

export const iconHtml = (name: IconName) =>
  `<span class="tool-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]
    .map(
      ([tag, attrs]) =>
        `<${tag} ${Object.entries(attrs)
          .map(([k, v]) => `${k}="${v}"`)
          .join(" ")}/>`,
    )
    .join("")}</svg></span>`;
