# @xingxingmofashu/ui

Liquid Glass UI components built on headless [UI SDK](https://ui-sdk.dev/) behaviors.

v2 is an active rewrite. The package currently ships:

- `@xingxingmofashu/ui` — framework-agnostic theme recipes and shared CSS
- `@xingxingmofashu/ui/react` — React 19 parts built on `@ui-sdk/react`
- `@xingxingmofashu/ui/vue` — Vue 3.5 parts built on `@ui-sdk/vue`
- Button, Input, Textarea, Field, Checkbox, Switch, Radio, Dialog, Alert Dialog, Popover, Tooltip, and Accordion parts in both frameworks

## Install

```bash
# React
pnpm add @xingxingmofashu/ui @ui-sdk/core@0.1.0-beta.26 @ui-sdk/react@0.1.0-beta.26 lucide-react

# Vue
pnpm add @xingxingmofashu/ui @ui-sdk/core@0.1.0-beta.26 @ui-sdk/vue@0.1.0-beta.26 @lucide/vue
```

## Styles

```css
@import "@ui-sdk/core/layer.css";
@import "tailwindcss";
@import "@xingxingmofashu/ui";
```

## Usage

```tsx
import { Button } from "@xingxingmofashu/ui/react/button";

export function Example() {
  return <Button>Continue</Button>;
}
```

Components are exported as composable parts. For example:

```tsx
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@xingxingmofashu/ui/react/accordion";
```

## Development

```bash
pnpm build
pnpm lint
pnpm typecheck
pnpm test
pnpm docs:dev        # http://localhost:3001
pnpm playgrounds:react:dev  # http://localhost:3002
pnpm playgrounds:vue:dev    # http://localhost:3003
```

## License

MIT
