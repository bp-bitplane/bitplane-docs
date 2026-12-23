import { translate } from "@docusaurus/Translate";
import type { Props } from "@theme/Icon/ExternalLink";
import { ExternalLink } from "lucide-react";

export default function IconExternalLink({ width = 13.5, height = 13.5 }: Props) {
  return (
    <ExternalLink
      width={width}
      height={height}
      style={{ marginLeft: "0.3rem" }}
      aria-label={translate({
        id: "theme.IconExternalLink.ariaLabel",
        message: "(opens in new tab)",
        description: "The ARIA label for the external link icon",
      })}
    />
  );
}
