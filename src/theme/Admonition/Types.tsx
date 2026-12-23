import DefaultAdmonitionTypes from "@theme-original/Admonition/Types";
import AdmonitionTypeProtocol from "./Type/Protocol";
import {
  AdmonitionTypeImplemented,
  AdmonitionTypeInProgress,
  AdmonitionTypeNotImplemented,
} from "./Type/Status";

// Keep in step with `admonitions.keywords` in docusaurus.config.ts: a keyword missing here renders as `info`.
export default {
  ...DefaultAdmonitionTypes,
  implemented: AdmonitionTypeImplemented,
  "in-progress": AdmonitionTypeInProgress,
  "not-implemented": AdmonitionTypeNotImplemented,
  protocol: AdmonitionTypeProtocol,
};
