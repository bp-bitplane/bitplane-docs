# bitplane-docs

The bitplane website and documentation at [bitplane.cloud](https://bitplane.cloud): the landing page and the docs for every bitplane tool (CLI, gateway, sessiond).

Pages are plain Markdown in `docs/`; the repo root is the Docusaurus project.

```sh
pnpm install
pnpm start   # dev server
pnpm check   # typecheck, lint and build, as CI runs it
```

To link a page to the protocol, end it with a `:::protocol` box:

```md
:::protocol

[Files](https://protocol.bitplane.cloud/fs) · [Git](https://protocol.bitplane.cloud/git)

:::
```
