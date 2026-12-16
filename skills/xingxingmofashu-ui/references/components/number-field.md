# Number Field

`NumberField` renders a numeric input with decrement and increment buttons on one glass control. Use it for quantities, budgets, and bounded settings where users may type a value or step through it; wrap it in `Field` to provide a visible label, description, and validation message.

> This reference mirrors the English documentation for convenience. If it disagrees with the installed package types or the canonical docs, trust the installed package and the canonical docs.

## When to use

Use for a bounded numeric value with stepper buttons and optional Intl formatting. Wrap it in Field for a label, description, and error. Use Slider for ranges along a track and Input for free-form text.

Canonical: [Number Field documentation](https://xingxingmofashu.github.io/ui/docs/en/components/number-field)

## Import

```tsx
import { NumberField } from "@xingxingmofashu/ui";
```

Deep import:

```tsx
import { NumberField } from "@xingxingmofashu/ui/components/number-field";
```

## Basic usage

```tsx
"use client";

import { useState } from "react";

import { Field, NumberField } from "@xingxingmofashu/ui";

export default function NumberFieldBasicDemo() {
  const [value, setValue] = useState<number | null>(2);

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Field label="Seats" description="Choose between 1 and 12 seats.">
        <NumberField
          decrementLabel="Decrease"
          incrementLabel="Increase"
          value={value}
          onValueChange={setValue}
          min={1}
          max={12}
        />
      </Field>

      <p aria-live="polite" className="text-sm text-ui-ink/70">
        Selected: {value === null ? "None" : `${value} seats`}
      </p>
    </div>
  );
}
```

## API reference

**NumberField**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null` | — | Controlled numeric value. |
| `defaultValue` | `number` | — | Initial value when uncontrolled. |
| `onValueChange` | `(value: number \| null, details) => void` | — | Called when the numeric value changes, including when the input is cleared. |
| `onValueCommitted` | `(value: number \| null, details) => void` | — | Called when the value is committed after blur or a button press. |
| `min` | `number` | — | Minimum value. |
| `max` | `number` | — | Maximum value. |
| `step` | `number \| "any"` | `1` | Amount used by the buttons, arrow keys, wheel scrubbing, and step validation. |
| `smallStep` | `number` | `0.1` | Step used while Alt is held. |
| `largeStep` | `number` | `10` | Step used while Shift is held. |
| `snapOnStep` | `boolean` | `false` | Snaps off-grid values to the nearest step when stepping. |
| `allowWheelScrub` | `boolean` | `false` | Allows changing the value with the mouse wheel while the input is focused. |
| `allowOutOfRange` | `boolean` | `false` | Allows typed text outside `min`/`max` without clamping so native range validation can run. |
| `format` | `Intl.NumberFormatOptions` | — | Options used to format and parse the displayed value. |
| `locale` | `Intl.LocalesArgument` | Runtime locale | Locale used for formatting and parsing. |
| `disabled` | `boolean` | `false` | Disables the input and both buttons. |
| `readOnly` | `boolean` | `false` | Prevents changes while keeping the input focusable. |
| `required` | `boolean` | `false` | Requires a value before form submission. |
| `decrementLabel` | `string` | — | Accessible name for the decrement button. Required. |
| `incrementLabel` | `string` | — | Accessible name for the increment button. Required. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Controls height, radius, padding, button size, and text. |
| `render` | `ReactElement \| ((props, state) => ReactElement)` | — | Replaces the root element. |
| `className` | `ClassValue` | — | Tailwind classes merged into the root element. |
| `style` | `CSSProperties` | — | Inline styles merged into the same element as `className`. |
| `ui` | `{ root?: ClassValue; control?: ClassValue; glass?: ClassValue; overlay?: ClassValue; decrement?: ClassValue; input?: ClassValue; increment?: ClassValue }` | — | Tailwind classes for internal slots, keyed by `data-slot`. |

`name`, `form`, and `id` configure the hidden input and the visible input element. `ref` targets the root element and `inputRef` targets the native input. `aria-label`, `aria-labelledby`, and `aria-describedby` are applied to the input.

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the number field is disabled. |
| `data-readonly` | Present when the number field is read-only. |
| `data-required` | Present when a value is required. |
| `data-valid` | Present when the value is valid and wrapped in `Field`. |
| `data-invalid` | Present when the value is invalid and wrapped in `Field`. |
| `data-touched` | Present after the field is touched while wrapped in `Field`. |
| `data-dirty` | Present after the value changes while wrapped in `Field`. |
| `data-filled` | Present when the field has a value while wrapped in `Field`. |
| `data-focused` | Present while the field is focused while wrapped in `Field`. |
| `data-slot` | Marks internal parts (`root`, `control`, `glass`, `overlay`, `decrement`, `input`, `increment`) for styling. |

## Styling

`className` targets the root element. Use `ui` to style internal slots keyed by `data-slot`; the `ui` row lists the available keys. Prefer shared `--ui-glass-*\ tokens for material changes instead of overriding colors, blur, or shadows on one component.

`style` merges into the same root element as `className`. Use it for computed values or per-instance CSS variables. The theme also exposes `--ui-number-field-height`, `--ui-number-field-radius`, `--ui-number-field-padding`, `--ui-number-field-gap`, and `--ui-number-field-button-size` for layout tuning.

## Accessibility

Wrap `NumberField` in `Field` to give it a visible label, description, and validation message; `Field` wires `aria-describedby` and `aria-invalid` for you. Without a visible label, pass `aria-label` or `aria-labelledby`; placeholder text is not a label. The input is a text input with a numeric `inputmode` and `aria-roledescription="Number field"`.

The decrement and increment controls are native `button` elements with `type="button"`. Pass required `decrementLabel` and `incrementLabel` props to give them accessible names in the active language. The icons are decorative and hidden from assistive technology. Buttons become disabled at the `min` and `max` bounds, and disabled or read-only fields expose native states on the input.

In the input, `ArrowUp` and `ArrowDown` increment and decrement by `step`, `Home` and `End` jump to `min` and `max` when those bounds are set, Alt applies `smallStep`, and Shift applies `largeStep`. Typing accepts numeric characters for the active locale, and Tab moves focus to the buttons. Set `name` to submit the numeric value through a hidden form field. See the [accessibility guide](https://xingxingmofashu.github.io/ui/docs/en/guides/accessibility) for labeling and form patterns.

## Gotchas

- Without a visible label, pass `aria-label` or `aria-labelledby`; placeholder text is not a label.
- `onValueChange` emits the raw number or `null`, even when `format` displays currency or other localized text.
- Set `name` on `NumberField` to submit the value through a form.
- `decrementLabel` and `incrementLabel` are required so the stepper buttons stay named in every language.
- `className` targets the root; use `ui.input` for the native input.

## Related components

- [Field](https://xingxingmofashu.github.io/ui/docs/en/components/field) — Adds a label, description, and validation message around the number field.
- [Input](https://xingxingmofashu.github.io/ui/docs/en/components/input) — For free-form text entry.
- [Slider](https://xingxingmofashu.github.io/ui/docs/en/components/slider) — For selecting a numeric range along a track.
- [Form](https://xingxingmofashu.github.io/ui/docs/en/components/form) — Consolidates validation errors and submit state across fields.

## Canonical API

- [Number Field documentation](https://xingxingmofashu.github.io/ui/docs/en/components/number-field)
- [Full documentation (llms-full.txt)](https://xingxingmofashu.github.io/ui/llms-full.txt)
- [Theming guide](https://xingxingmofashu.github.io/ui/docs/en/guides/theming)
