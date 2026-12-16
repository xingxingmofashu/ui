# Combobox

`Combobox` renders an editable input paired with a filtered list of options on one glass control. Use it for searchable single selections when the option list is long or users know what they are looking for; pass `items` to define the options and receive the chosen primitive value through `onValueChange`.

> This reference mirrors the English documentation for convenience. If it disagrees with the installed package types or the canonical docs, trust the installed package and the canonical docs.

## When to use

Use for a searchable single selection with free-text filtering. Use Select for fixed option lists without filtering, Input for free-form text, and Field to add validation messaging.

Canonical: [Combobox documentation](https://xingxingmofashu.github.io/ui/docs/en/components/combobox)

## Import

```tsx
import { Combobox } from "@xingxingmofashu/ui";
```

Deep import:

```tsx
import { Combobox } from "@xingxingmofashu/ui/components/combobox";
```

## Basic usage

## Multiple selection

Set `multiple` to allow selecting several options. `value`, `defaultValue`, and `onValueChange` then use arrays, and selected options render as removable chips inside the input group. Pass `chips` for the chips container's accessible name, and the required `chipRemove` callback for each chip's remove button.

```tsx
"use client";

import { useState } from "react";

import { Combobox } from "@xingxingmofashu/ui";

const languages = [
  { value: "typescript", label: "TypeScript" },
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
];

export default function ComboboxMultipleDemo() {
  const [value, setValue] = useState<string[]>(["typescript"]);

  return (
    <Combobox
      multiple
      label="Languages"
      items={languages}
      value={value}
      onValueChange={setValue}
      clear="Clear"
      trigger="Open list"
      chips="Selected languages"
      chipRemove={(item) => `Remove ${item.label}`}
    />
  );
}
```

## Basic usage

```tsx
"use client";

import { useState } from "react";

import { Combobox } from "@xingxingmofashu/ui";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "mango", label: "Mango" },
  { value: "orange", label: "Orange" },
];

export default function ComboboxBasicDemo() {
  const [value, setValue] = useState<string | null>(null);

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Combobox
        label="Fruit"
        description="Search and choose the fruit for the next delivery."
        placeholder="Search fruit..."
        items={fruits}
        value={value}
        onValueChange={setValue}
        clear="Clear"
        trigger="Open list"
      />

      <p aria-live="polite" className="text-sm text-ui-ink/70">
        Selected: {value ?? "None"}
      </p>
    </div>
  );
}
```

## API reference

**Combobox**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly (ComboboxItemProps<Value> \| ComboboxItemGroupProps<Value>)[]` | — | Options rendered by the combobox, optionally grouped. Required. |
| `label` | `ReactNode` | — | Visible label associated with the input. |
| `description` | `ReactNode` | — | Supporting text under the control, linked with `aria-describedby`. |
| `placeholder` | `string` | — | Text shown in the input when no value is selected. |
| `empty` | `ReactNode` | — | Optional message shown when no option matches the current query. |
| `clear` | `string` | — | Accessible name for the clear button. Required. |
| `trigger` | `string` | — | Accessible name for the trigger button. Required. |
| `multiple` | `boolean` | `false` | Allows selecting several options. `value`, `defaultValue`, and `onValueChange` then use arrays. |
| `chips` | `string` | — | Accessible name for the chips container when at least one option is selected. |
| `chipRemove` | `(item: ComboboxItemProps<Value>) => string` | — | Accessible name for each chip remove button. Required when `multiple` is true. |
| `value` | `Value \| readonly Value[] \| null` | — | Controlled selected value. Use `readonly Value[]` when `multiple` is true. |
| `defaultValue` | `Value \| readonly Value[] \| null` | — | Initial selected value when uncontrolled. Use `readonly Value[]` when `multiple` is true. |
| `onValueChange` | `(value: Value \| Value[] \| null, details) => void` | — | Called when the selected value changes. Receives `Value[]` when `multiple` is true. |
| `inputValue` | `string \| number \| readonly string[]` | — | Controlled text in the input. |
| `defaultInputValue` | `string \| number \| readonly string[]` | — | Initial input text when uncontrolled. |
| `onInputValueChange` | `(value: string, details) => void` | — | Called when the input text changes. |
| `open` | `boolean` | — | Controlled popup open state. |
| `defaultOpen` | `boolean` | `false` | Initial popup open state when uncontrolled. |
| `onOpenChange` | `(open: boolean, details) => void` | — | Called when the popup opens or closes. |
| `onOpenChangeComplete` | `(open: boolean) => void` | — | Called after open or close animations finish. |
| `autoHighlight` | `boolean` | `false` | Highlights the first matching option while filtering. |
| `highlightItemOnHover` | `boolean` | `true` | Highlights options on pointer move. |
| `loopFocus` | `boolean` | `true` | Loops keyboard focus through the input and list at the ends. |
| `openOnInputClick` | `boolean` | `true` | Opens the popup when clicking the input. |
| `filter` | `null \| ((item, query, itemToString?) => boolean)` | — | Custom filter used to match options against the query; built-in filtering is used when omitted. |
| `autoComplete` | `string` | — | Autofill hint for the input. |
| `disabled` | `boolean` | `false` | Disables the input, buttons, and popup. |
| `readOnly` | `boolean` | `false` | Prevents edits and new selections while keeping the current value visible. |
| `required` | `boolean` | `false` | Requires a selected value before form submission. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Controls height, radius, padding, icon size, and text. |
| `side` | `"top" \| "bottom" \| "left" \| "right" \| "inline-start" \| "inline-end"` | `"bottom"` | Preferred side of the popup. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | Alignment relative to the input. |
| `sideOffset` | `number \| OffsetFunction` | `6` | Distance between the input and popup in pixels. |
| `alignOffset` | `number \| OffsetFunction` | `0` | Offset along the alignment axis in pixels. |
| `collisionPadding` | `Padding` | `5px per side` | Space kept between the popup and the collision boundary. |
| `className` | `ClassValue` | — | Tailwind classes merged into the root element. |
| `style` | `CSSProperties` | — | Inline styles merged into the same element as `className`. |
| `ui` | `{ root?: ClassValue; label?: ClassValue; control?: ClassValue; glass?: ClassValue; overlay?: ClassValue; input?: ClassValue; clear?: ClassValue; trigger?: ClassValue; description?: ClassValue; chips?: ClassValue; chip?: ClassValue; chipLabel?: ClassValue; chipRemove?: ClassValue; positioner?: ClassValue; popup?: ClassValue; popupGlass?: ClassValue; popupOverlay?: ClassValue; empty?: ClassValue; list?: ClassValue; group?: ClassValue; groupLabel?: ClassValue; item?: ClassValue; itemIndicator?: ClassValue; itemText?: ClassValue }` | — | Tailwind classes for internal slots, keyed by `data-slot`. |

**ComboboxItemProps**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Value` | — | Primitive value submitted and passed to `onValueChange`. Required. |
| `label` | `string` | — | Plain-text label displayed in the input, shown in the list, and matched by typing. Required. |
| `disabled` | `boolean` | `false` | Disables the option. |

**ComboboxItemGroupProps**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Visible heading rendered above the group. |
| `items` | `readonly ComboboxItemProps<Value>[]` | — | Options in the group. Required. |

`name`, `form`, and `id` configure the hidden form value and input id; `ref` targets the root element. `aria-label`, `aria-labelledby`, and `aria-describedby` are applied to the input. Options and labelled groups may be mixed in `items`; flat options appear as unlabelled groups.

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present on the root, control, and buttons when disabled. |
| `data-popup-open` | Present on the input and trigger while the popup is open. |
| `data-placeholder` | Present on the input and trigger when no value is selected. |
| `data-valid` | Present when the field is valid and wrapped in `Field`. |
| `data-invalid` | Present when the field is invalid and wrapped in `Field`. |
| `data-touched` | Present after the field is touched while wrapped in `Field`. |
| `data-dirty` | Present after the value changes while wrapped in `Field`. |
| `data-filled` | Present when the field has a value while wrapped in `Field`. |
| `data-focused` | Present while the field is focused while wrapped in `Field`. |
| `data-highlighted` | Present on the keyboard- or pointer-highlighted option. |
| `data-selected` | Present on the selected option and its indicator. |
| `data-open` | Present on the popup while it is open. |
| `data-side` | Indicates the resolved side of the popup. |
| `data-align` | Indicates the resolved alignment of the popup. |
| `data-starting-style` | Present when the popup begins animating in. |
| `data-ending-style` | Present when the popup is animating out. |
| `data-empty` | Present on the list and empty status when no option matches. |
| `data-slot` | Marks internal parts (`root`, `label`, `control`, `glass`, `overlay`, `input`, `clear`, `trigger`, `description`, `chips`, `chip`, `chip-label`, `chip-remove`, `positioner`, `popup`, `popup-glass`, `popup-overlay`, `empty`, `list`, `group`, `group-label`, `item`, `item-indicator`, `item-text`) for styling. |

## Styling

`className` targets the root element. Use `ui` to style internal slots keyed by `data-slot`; the `ui` row lists the available keys. Prefer shared `--ui-glass-*` tokens for material changes instead of overriding colors, blur, or shadows on one component.

`style` merges into the same root element as `className`. Use it for computed values or per-instance CSS variables. The theme also exposes `--ui-combobox-height`, `--ui-combobox-radius`, `--ui-combobox-padding`, `--ui-combobox-gap`, `--ui-combobox-icon-size`, and `--ui-combobox-action-size` for layout tuning.

## Accessibility

`Combobox` renders a label linked to the input when `label` is provided, and links `description` with `aria-describedby`. Without a visible label, pass `aria-label` or `aria-labelledby`; placeholder text is not a label. The input has the `combobox` role, exposes its expanded state, controls the listbox, and announces `aria-autocomplete="list"`.

The clear and trigger controls are native buttons with `type="button"` and accessible names from the required `clear` and `trigger` props. Their icons are decorative and hidden from assistive technology. The clear button only renders when there is a selection or query to clear. The trigger is not in the Tab order because the input owns keyboard focus; use it for pointer discovery while the input handles typing and navigation.

On the focused input, `ArrowDown` and `ArrowUp` move the highlight through the options, `Enter` selects the highlighted option, `Escape` closes the popup, and typing filters the options. The popup exposes a `listbox` with `option` items, the selected option is marked, and disabled options expose `aria-disabled`. Set `name` to submit the selected value through a hidden form field; `required` participates in form validation, and disabled or read-only fields expose native states.

In `multiple` mode, selected options render as chips inside the input group. The chips container uses `chips` for its accessible name, each chip is named by its option label, and each remove button uses the required `chipRemove` callback. `ArrowLeft` and `ArrowRight` move between chips, `Backspace` or `Delete` removes the focused chip, and typing from a focused chip returns to the input. Each selected value submits under `name`. See the [accessibility guide](https://xingxingmofashu.github.io/ui/docs/en/guides/accessibility) for labeling and form patterns.

## Gotchas

- `clear` and `trigger` are required so the icon buttons stay named in every language.
- `items` labels must be plain strings because they are matched by typing and shown in the input.
- `value`, `defaultValue`, and `onValueChange` use each option's primitive `value`, not the full item object.
- Provide `empty` when you want custom copy shown for no matches.
- In `multiple` mode, `value` and `defaultValue` are arrays and `chipRemove` is required to name each remove button.
- `className` targets the root; use `ui.input` for the native input.

## Related components

- [Select](https://xingxingmofashu.github.io/ui/docs/en/components/select) — For choosing from a fixed set of values without free-text filtering.
- [Input](https://xingxingmofashu.github.io/ui/docs/en/components/input) — For free-form text entry.
- [Field](https://xingxingmofashu.github.io/ui/docs/en/components/field) — Adds a label, description, and validation message around a form control.
- [Form](https://xingxingmofashu.github.io/ui/docs/en/components/form) — Consolidates validation errors and submit state across fields.

## Canonical API

- [Combobox documentation](https://xingxingmofashu.github.io/ui/docs/en/components/combobox)
- [Full documentation (llms-full.txt)](https://xingxingmofashu.github.io/ui/llms-full.txt)
- [Theming guide](https://xingxingmofashu.github.io/ui/docs/en/guides/theming)
