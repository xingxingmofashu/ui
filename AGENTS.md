# UI Package (v2)

Package: `@xingxingmofashu/ui`

Visual style: Liquid Glass. Behavior layer: UI SDK (`@ui-sdk/core`, `@ui-sdk/react`, `@ui-sdk/vue`).

## Commands

- `pnpm build` — build `dist` with unbuild.
- `pnpm lint` — lint with oxlint.
- `pnpm typecheck` — `tsc` for React plus `vue-tsc` for Vue.
- `pnpm test` — Vitest suite; `pnpm test:react`, `pnpm test:vue`.
- `pnpm docs:dev|build|typecheck` — Fumadocs site in `docs/`.
- `pnpm playgrounds:react:dev|build|typecheck` — React Vite REPL in `playgrounds/react/`.
- `pnpm playgrounds:vue:dev|build|typecheck` — Vue Vite playground in `playgrounds/vue/`.

## Structure

- `src/index.ts` — root shared entry: theme recipes.
- `src/index.css` — tokens, shared glass material, icon masks, Tailwind source scan.
- `src/shared/` — framework-agnostic helpers (`tv.ts`) and SVG icons.
- `src/theme/` — shared tailwind-variants recipes for migrated components.
- `src/react/` — React parts (`button.tsx`, `dialog.tsx`, `accordion.tsx`, `index.ts`).
- `src/vue/` — Vue parts (`button.ts`, `dialog.ts`, `accordion.ts`, `index.ts`).
- `test/react`, `test/vue`, `test/support` — Vitest suites and jsdom shims for UI SDK popups.

## Conventions

- Components are parts: export each UI SDK part separately (e.g. `Accordion`, `AccordionItem`, `AccordionHeader`, `AccordionTrigger`, `AccordionPanel`); do not collapse a component into a single compound wrapper.
- Every part wraps the matching `@ui-sdk/react` / `@ui-sdk/vue` part and forwards its behavior props, controllers, `render` / `#render`, and state attributes.
- Keep `data-slot` from UI SDK. Internal decoration uses `data-ui-slot`; `ui` only overrides decoration slots (`glass`, `overlay`, indicator).
- `className` / Vue `class` merges theme classes via `cn`; React `className` is `ClassValue` (no state function form).
- Props types derive from SDK part props with `UI...Props` names (e.g. `UIAccordionProps`); don't redeclare behavior props.
- React wrappers that contain SDK parts use `"use client"`.
- Icons live as SVG files in `src/shared/icons/` and are referenced through CSS masks in `src/index.css`.
- `src/vue/dialog.ts`, `src/vue/accordion.ts`, `src/vue/button.ts` keep local typed wrappers; no shared Vue styled helper files.
- Theme recipes stay framework-agnostic; light is the default, dark switches through `.dark` / `data-theme="dark"`, nested `.light` wins.
- No glass-preset plugin or Base UI dependency on v2.
