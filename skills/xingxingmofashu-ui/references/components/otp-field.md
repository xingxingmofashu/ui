# OTP Field

`OTPField` renders a row of separate character slots for one-time passwords, verification codes, and PINs. Pass `length` to choose how many slots to render, and wrap the field in `Field` to provide a visible label, description, and validation message.

> This reference mirrors the English documentation for convenience. If it disagrees with the installed package types or the canonical docs, trust the installed package and the canonical docs.

## When to use

Use for one-time verification codes and PINs with automatic slot focus, paste, validation, and form submission. Wrap it in Field for a label, description, and error. Use Input for free-form text or NumberField for bounded numbers with stepper buttons.

Canonical: [OTP Field documentation](https://xingxingmofashu.github.io/ui/docs/en/components/otp-field)

## Import

```tsx
import { OTPField } from "@xingxingmofashu/ui";
```

Deep import:

```tsx
import { OTPField } from "@xingxingmofashu/ui/components/otp-field";
```

## Basic usage

```tsx
"use client";

import { useState } from "react";

import { Field, OTPField } from "@xingxingmofashu/ui";

export default function OTPFieldBasicDemo() {
  const [code, setCode] = useState("");

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Field
        label="Verification code"
        description="Enter the 6-digit code we sent to your device."
      >
        <OTPField length={6} value={code} onValueChange={setCode} />
      </Field>

      <p aria-live="polite" className="text-sm text-ui-ink/70">
        {code.length === 6
          ? "Code complete."
          : `${code.length} of 6 digits entered.`}
      </p>
    </div>
  );
}
```

## API reference

**OTPField**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `length` | `number` | — | Number of character slots. Required. |
| `value` | `string` | — | Controlled OTP value. |
| `defaultValue` | `string` | `""` | Initial value when uncontrolled. |
| `onValueChange` | `(value: string, details) => void` | — | Called when the OTP value changes. |
| `onValueComplete` | `(value: string, details) => void` | — | Called when every slot is filled or a complete value is pasted. |
| `onValueInvalid` | `(value: string, details) => void` | — | Called when typed or pasted characters are rejected by validation. |
| `validationType` | `"numeric" \| "alpha" \| "alphanumeric" \| "none"` | `"numeric"` | Character set accepted by the slots. |
| `normalizeValue` | `(value: string) => string` | — | Normalizes the value after filtering and before clamping to `length`. |
| `mask` | `boolean` | `false` | Renders entered characters as password dots. |
| `autoSubmit` | `boolean` | `false` | Submits the owning form when the OTP becomes complete. |
| `autoComplete` | `string` | `"one-time-code"` | Autocomplete hint applied to the first slot and hidden validation input. |
| `inputMode` | `HTMLAttributes<HTMLInputElement>["inputMode"]` | Validation default | Virtual keyboard hint for the slot inputs. |
| `disabled` | `boolean` | `false` | Disables every slot. |
| `readOnly` | `boolean` | `false` | Prevents changes while keeping the code focusable. |
| `required` | `boolean` | `false` | Requires a complete value before form submission. |
| `getSlotLabel` | `(index: number) => string` | — | Optional accessible name for each slot after the first. When omitted, slots use the field label. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Controls slot size, radius, gap, and text. |
| `render` | `ReactElement \| ((props, state) => ReactElement)` | — | Replaces the root element. |
| `className` | `ClassValue` | — | Tailwind classes merged into the root element. |
| `style` | `CSSProperties` | — | Inline styles merged into the same element as `className`. |
| `ui` | `{ root?: ClassValue; slot?: ClassValue; glass?: ClassValue; overlay?: ClassValue; input?: ClassValue }` | — | Tailwind classes for internal slots, keyed by `data-slot`. |

`id` sets the first input id, `name` names the hidden form field, and `form` links the field to a form elsewhere in the document. `ref` targets the root element.

| Attribute | Description |
| --- | --- |
| `data-complete` | Present when every slot is filled. |
| `data-filled` | Present when at least one slot is filled, and on each filled slot. |
| `data-focused` | Present when any slot is focused. |
| `data-disabled` | Present when the OTP field is disabled. |
| `data-readonly` | Present when the OTP field is read-only. |
| `data-required` | Present when a complete value is required. |
| `data-valid` | Present when the value is valid and wrapped in `Field`. |
| `data-invalid` | Present when the value is invalid and wrapped in `Field`. |
| `data-touched` | Present after the field is touched while wrapped in `Field`. |
| `data-dirty` | Present after the value changes while wrapped in `Field`. |
| `data-slot` | Marks internal parts (`root`, `slot`, `glass`, `overlay`, `input`) for styling. |

## Styling

`className` targets the root element. Use `ui` to style internal slots keyed by `data-slot`; the `ui` row lists the available keys. Prefer shared `--ui-glass-*` tokens for material changes instead of overriding colors, blur, or shadows on one component.

`style` merges into the same root element as `className`. Use it for computed values or per-instance CSS variables. The theme also exposes `--ui-otp-slot-size`, `--ui-otp-radius`, and `--ui-otp-gap` for layout tuning.

## Accessibility

Wrap `OTPField` in `Field` to give it a visible label, description, and validation message. The first slot is named by the field label, and remaining slots inherit that label. Pass `getSlotLabel` to give each slot after the first a distinct accessible name. Because the first input ignores `aria-label`, provide a visible label or use `aria-labelledby` on the root rather than labeling the first slot directly; placeholder text is not a label.

The root renders `role="group"` and links the field description and error message, and individual inputs expose `aria-invalid` when validation fails. Typing a digit fills the current slot and advances to the next; pasting a full code fills the remaining slots. `ArrowLeft` and `ArrowRight` move between slots (reversed in RTL), `Home` or `ArrowUp` jumps to the first slot, `End` or `ArrowDown` jumps to the last, `Backspace` removes the previous character, and `Delete` clears the current slot. The row is one composite focus stop, so `Tab` moves past the whole group.

Only the first slot receives the `autoComplete` hint (default `one-time-code`) to support system autofill. Disabled and read-only inputs expose native states. Set `name` to submit the value through a hidden form field; `required` participates in form validation, and `autoSubmit` submits the owning form when the code becomes complete. See the [accessibility guide](https://xingxingmofashu.github.io/ui/docs/en/guides/accessibility) for form patterns.

## Gotchas

- `length` is required.
- Without a visible label, use `aria-labelledby` on the root; the first input ignores `aria-label`.
- `onValueChange` emits the raw string even when `mask` is enabled.
- Paste a full code on the first slot or any slot to fill the remaining slots.
- Slots after the first inherit the field label; pass `getSlotLabel` when each slot should have a unique accessible name.
- `className` targets the root; use `ui.input` for each native input.

## Related components

- [Field](https://xingxingmofashu.github.io/ui/docs/en/components/field) — Adds a label, description, and validation message around the OTP field.
- [Input](https://xingxingmofashu.github.io/ui/docs/en/components/input) — For free-form single-line text entry.
- [Number Field](https://xingxingmofashu.github.io/ui/docs/en/components/number-field) — For bounded numeric values with stepper buttons.
- [Form](https://xingxingmofashu.github.io/ui/docs/en/components/form) — Consolidates validation errors and submit state across fields.

## Canonical API

- [OTP Field documentation](https://xingxingmofashu.github.io/ui/docs/en/components/otp-field)
- [Full documentation (llms-full.txt)](https://xingxingmofashu.github.io/ui/llms-full.txt)
- [Theming guide](https://xingxingmofashu.github.io/ui/docs/en/guides/theming)
