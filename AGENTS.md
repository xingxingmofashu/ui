# UI Workspace (v2)

Packages: `@xingxingmofashu/ui`, `@xingxingmofashu/ui/react`, `@xingxingmofashu/ui/vue`

Visual style: Liquid Glass. Behavior layer: UI SDK (`@ui-sdk/core`, `@ui-sdk/react`, `@ui-sdk/vue`).

## Commands

- `pnpm build` — build `dist` with unbuild.
- `pnpm lint` — lint with oxlint.
- `pnpm typecheck` — `tsc` for React plus `vue-tsc` for Vue.
- `pnpm test` — Vitest suite; `pnpm test:react`, `pnpm test:vue`.
- `pnpm docs:dev|build|typecheck` — Fumadocs site in `docs/`.
- `pnpm playgrounds:react:dev` — React Vite REPL in `playgrounds/react/` (port 3002).
- `pnpm playgrounds:vue:dev` — Vue Vite playground in `playgrounds/vue/` (port 3003).

## Structure

- `dist/` — published package output for `@xingxingmofashu/ui` (root package).
- `packages/core/` — `@xingxingmofashu/ui/core` private source package (`src/theme/`, `src/utils/`, `src/index.css`).
- `packages/react/` — `@xingxingmofashu/ui/react` private React source package (`src/components/*`, `src/index.ts`).
- `packages/vue/` — `@xingxingmofashu/ui/vue` private Vue source package (`src/components/*`, `src/index.ts`).
- `test/react`, `test/vue`, `test/support` — Vitest suites and jsdom shims for UI SDK popups.
- `playgrounds/repl/` — shared framework-agnostic REPL core (`src/core/*`, shared styles, adapter contract).
- `playgrounds/react/` — React REPL shell (`src/repl/`, `src/components/`, React adapter/runtime).
- `playgrounds/vue/` — Vue REPL shell (`src/repl/`, `src/components/`, Vue SFC adapter/runtime).

## Conventions

- Components are parts: export each UI SDK part separately (e.g. `Accordion`, `AccordionItem`, `AccordionHeader`, `AccordionTrigger`, `AccordionPanel`); do not collapse a component into a single compound wrapper.
- Every part wraps the matching `@ui-sdk/react` / `@ui-sdk/vue` part and forwards its behavior props, controllers, `render` / `#render`, and state attributes.
- Keep `data-slot` from UI SDK. Internal decoration uses `data-ui-slot`; `ui` only overrides decoration slots (`glass`, `overlay`, indicator).
- `className` / Vue `class` merges theme classes via `cn`; React `className` is `ClassValue` (no state function form).
- Props types derive from SDK part props with `UI...Props` names (e.g. `UIAccordionProps`); don't redeclare behavior props.
- React wrappers that contain SDK parts use `"use client"`.
- Icons in React/Vue components come directly from `lucide-react` and `@lucide/vue`; shared theme/CSS keeps no icon assets.
- `packages/vue/src/components/dialog.ts`, `alert-dialog.ts`, `accordion.ts`, `button.ts`, `checkbox.ts`, `field.ts`, `input.ts`, `popover.ts`, `radio.ts`, `switch.ts`, `textarea.ts`, `tooltip.ts` keep local typed wrappers; no shared Vue styled helper files.
- Theme recipes stay framework-agnostic; light is the default, dark switches through `.dark` / `data-theme="dark"`, nested `.light` wins.
- Playground files use kebab-case names and folder layers: `repl/` for REPL shell parts, `components/` for reusable UI, `core/` for framework-agnostic logic.
- Keep React and Vue playground shells framework-native; share only framework-agnostic code through `playgrounds/repl/`.
- No glass-preset plugin or Base UI dependency on v2.
