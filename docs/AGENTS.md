# Docs Package (v2)

Bilingual Fumadocs site for `@xingxingmofashu/ui` v2.

## Commands

- `pnpm docs:dev` — port 3001.
- `pnpm docs:build` — static export to `out/`.
- `pnpm docs:typecheck` — TypeScript check.

## Editing

- Keep English and Chinese pages in sync (`content/docs/en`, `content/docs/zh`).
- Use only live examples that exist under `components/examples/<component>/basic.tsx`.
- Examples import from `@xingxingmofashu/ui/react/*`; update `playgrounds/react/src/repl/modules.ts` when adding a new subpath import.
- Do not reference components not yet migrated to v2.
- Docs use Fumadocs' black-and-white theme; no accent colors.
