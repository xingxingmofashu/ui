# Docs Package

Bilingual Fumadocs site for `@xingxingmofashu/ui` v2.

## Commands

From the repository root:

- `pnpm docs:dev` — Next.js dev server on port 3001.
- `pnpm docs:build` — static export to `out/`.
- `pnpm docs:typecheck` — TypeScript check.

## Content

- English: `content/docs/en/get-started/*.mdx`
- Chinese: `content/docs/zh/get-started/*.mdx`
- Navigation: per-locale `meta.json`.

The v2 docs currently cover installation and the parts-based API for Button, Dialog, and Accordion. More component pages will be added as components migrate from `main`.

## Examples

- `components/examples/<component>/basic.tsx` — React live demos shown in docs and loaded by the React playground.
- `components/examples/<component>/basic.vue` — Vue SFC examples shown in docs code tabs and loaded by the Vue playground.
- `components/examples/registry.ts` — discovers React demos and raw React/Vue sources with `import.meta.glob`.
- Keep demos standalone: React demos import from `@xingxingmofashu/ui/react/*`, Vue demos from `@xingxingmofashu/ui/vue/*`, plus their framework runtime.

The site is served at `https://ui.xingxingmofashu.com/` through the Cloudflare Worker `ui`.
