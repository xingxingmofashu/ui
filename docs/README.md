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

The v2 docs cover installation and the parts-based API for Button, Input, Textarea, Field, Checkbox, Switch, Radio, Dialog, Alert Dialog, Popover, Tooltip, and Accordion. More component pages will be added as components migrate from `main`.

## Examples

- `components/examples/<component>/basic.tsx` — React live demos shown in docs and loaded by the React playground.
- `components/examples/<component>/basic.vue` — Vue SFC examples shown in docs code tabs and loaded by the Vue playground.
- `components/examples/registry.ts` — discovers React demos and raw React/Vue sources with `import.meta.glob`.
- Keep demos standalone: React demos import from `@xingxingmofashu/ui/react/*`, Vue demos from `@xingxingmofashu/ui/vue/*`, plus their framework runtime.

The site is served at `https://ui.xingxingmofashu.com/` through the Cloudflare Worker `ui`.

Workers Builds builds the docs and both playgrounds into `docs/out`:

```bash
pnpm install --frozen-lockfile
pnpm docs:build
VITE_BASE_PATH=/playground/ pnpm --filter @xingxingmofashu/playground-react exec vite build
VITE_BASE_PATH=/playground/vue/ pnpm --filter @xingxingmofashu/playground-vue exec vite build
mkdir -p docs/out/playground/vue
cp -R playgrounds/react/dist/. docs/out/playground/
cp -R playgrounds/vue/dist/. docs/out/playground/vue/
```

Preview branches deploy with `npx cf previews deploy ./docs/out`.
