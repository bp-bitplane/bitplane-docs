import type { Props } from "@theme/Admonition";
import AdmonitionLayout from "@theme/Admonition/Layout";
import clsx from "clsx";
import type { ReactNode } from "react";
import { IconImplemented, IconInProgress, IconNotImplemented } from "../Icon/Status";

function statusAdmonition(infimaClassName: string, icon: ReactNode, title: string) {
  return function StatusAdmonition(props: Props) {
    return (
      <AdmonitionLayout
        icon={icon}
        title={title}
        {...props}
        className={clsx(infimaClassName, props.className)}
      >
        {props.children}
      </AdmonitionLayout>
    );
  };
}

export const AdmonitionTypeImplemented = statusAdmonition(
  "alert alert--success",
  <IconImplemented />,
  "Fully implemented",
);

export const AdmonitionTypeInProgress = statusAdmonition(
  "alert alert--warning",
  <IconInProgress />,
  "In progress",
);

export const AdmonitionTypeNotImplemented = statusAdmonition(
  "alert alert--danger",
  <IconNotImplemented />,
  "Not implemented",
);
