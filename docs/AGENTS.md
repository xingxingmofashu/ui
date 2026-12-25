# Docs Package (v2)

Bilingual Fumadocs site for `@xingxingmofashu/ui` v2.

## Commands

- `pnpm docs:dev` — port 3001.
- `pnpm docs:build` — static export to `out/`.
- `pnpm docs:typecheck` — TypeScript check.

## Editing

- Keep English and Chinese pages in sync (`content/docs/en`, `content/docs/zh`).
- React examples live at `components/examples/<component>/basic.tsx`; Vue examples live at `components/examples/<component>/basic.vue`.
- React examples import from `@xingxingmofashu/ui/react/*`, React, and `lucide-react`; Vue examples import from `@xingxingmofashu/ui/vue/*` and `vue` (plus its icon library).
- Docs render the React demo live and show React/Vue source tabs in the example code panel.
- Update `playgrounds/react/src/repl/modules.ts` or `playgrounds/vue/src/repl/modules.ts` when adding a new subpath import.
- Do not reference components not yet migrated to v2.
- Docs use Fumadocs' black-and-white theme; no accent colors.
