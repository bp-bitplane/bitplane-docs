# bitplane-docs

The [bitplane.cloud](https://bitplane.cloud) site: the landing page, and the docs of the stack (`docs/introduction/`, `docs/architecture/`) and of each tool (`docs/cli/`, `docs/gateway/`, `docs/sessiond/`). The protocol's spec is published from `bitplane-protocol`, and the Command Center's docs from `bitplane-cc`.

## Reference pages

Every page of a feature under a tool's `reference/` carries a status admonition under its `# ` heading: `:::implemented`, `:::in-progress` (body names what is missing) or `:::not-implemented`. Check the status against the tool's code before changing it.

The CLI's reference is written ahead of the code, and its examples are copied into `bitplane-cli`, where the tests run them. A change to a synopsis, flags table, section heading, example, exit code or status under `docs/cli/reference/` needs the same change in a `bitplane-cli` PR: see `crates/bitplane-cli/tests/reference/AGENTS.md` there.

## Glossaries

Each term is defined once. Terms the whole stack shares are in `bitplane-protocol`'s `GLOSSARY.md`; a term only one tool uses is in `docs/<tool>/glossary.md`. Use those words, and none of the synonyms they list under _Avoid_.

## Adding a page

List it in `sidebars.ts`; a page that is missing there builds but can't be reached from the menu. `pnpm check` is what CI runs, and it fails on broken links.
