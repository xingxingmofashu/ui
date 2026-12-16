"use client";

import { Combobox as UICombobox } from "@base-ui/react/combobox";
import { cn, type ClassValue } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import { useAria } from "../composables/use-aria";
import { useFieldset } from "../composables/use-fieldset";
import { type ComponentConfig } from "../internal/tv";
import theme from "../theme/combobox";

import { CheckIcon } from "./icons/check";
import { ChevronDownIcon } from "./icons/chevron-down";
import { CloseIcon } from "./icons/close";

type Combobox = ComponentConfig<typeof theme>;

type ComboboxPrimitiveValue = string | number | bigint | boolean;

/** One option rendered by the combobox. */
type ComboboxItemProps<Value extends ComboboxPrimitiveValue = any> = {
  /** Value submitted and passed to `onValueChange`. */
  value: Value;
  /** Plain-text label displayed in the input, list, and filtering. */
  label: string;
  /** Whether the option is disabled. */
  disabled?: boolean;
};

/** A labelled group of options. */
type ComboboxItemGroupProps<Value extends ComboboxPrimitiveValue = any> = {
  /** Visible heading rendered above the group. */
  label?: React.ReactNode;
  /** Options in the group. */
  items: readonly ComboboxItemProps<Value>[];
};

type ComboboxItemOrGroup<Value extends ComboboxPrimitiveValue> =
  | ComboboxItemProps<Value>
  | ComboboxItemGroupProps<Value>;

type NormalizedGroup<Value extends ComboboxPrimitiveValue> = {
  value: string;
  label?: React.ReactNode;
  items: readonly ComboboxItemProps<Value>[];
};

type ComboboxProps<
  Value extends ComboboxPrimitiveValue = any,
  Multiple extends boolean | undefined = false,
> = Omit<
  UICombobox.Root.Props<Value, Multiple, ComboboxItemProps<Value>>,
  "children" | "filteredItems" | "items" | "ref"
> &
  VariantProps<typeof theme> &
  Pick<
    UICombobox.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "collisionPadding"
  > & {
    /** Options rendered by the combobox, optionally grouped. */
    items: readonly ComboboxItemOrGroup<Value>[];
    /** Ref forwarded to the root element. */
    ref?: React.Ref<HTMLDivElement>;
    /** Visible label associated with the input. */
    label?: React.ReactNode;
    /** Supporting text under the control. */
    description?: React.ReactNode;
    /** Text shown in the input when no value is selected. */
    placeholder?: string;
    /** Content rendered inside the empty status when no option matches the query. */
    empty?: React.ReactNode;
    /** Element rendered as the clear button. Must be a button that forwards props and refs and provides an accessible name. Omit to render the default Base UI button. */
    clear?: React.ReactElement;
    /** Element rendered as the trigger button. Must be a button that forwards props and refs and provides an accessible name. Omit to render the default Base UI button. */
    trigger?: React.ReactElement;
    /** Element rendered as the chips container when `multiple` is true. Chips and the input are passed as its children. */
    chips?: React.ReactElement;
    /** Returns a custom remove button element for each chip. Must be a button that forwards props and refs and provides an accessible name. Omit to render the default Base UI button. */
    chipRemove?: (item: ComboboxItemProps<Value>) => React.ReactElement;
    /** Accessible name for the input when no visible label is rendered. */
    "aria-label"?: string;
    /** Names the input from another element. */
    "aria-labelledby"?: string;
    /** Additional description IDs applied to the input. */
    "aria-describedby"?: string;
    /** Tailwind classes merged into the root element. */
    className?: ClassValue;
    /** Inline styles merged into the root element. */
    style?: React.CSSProperties;
    /** Tailwind classes for internal slots, keyed by `data-slot`. */
    ui?: Combobox["slots"];
  };

function Combobox<
  Value extends ComboboxPrimitiveValue = any,
  Multiple extends boolean | undefined = false,
>({
  className,
  ui,
  size,
  items,
  label,
  description,
  placeholder,
  empty,
  clear,
  trigger,
  chips,
  chipRemove,
  multiple,
  side,
  align,
  sideOffset = 6,
  alignOffset,
  collisionPadding,
  disabled,
  id: idProp,
  ref,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  style,
  ...props
}: ComboboxProps<Value, Multiple>) {
  const generatedId = React.useId();
  const inputId = idProp ?? generatedId;
  const styles = theme({ size });
  const fieldset = useFieldset();
  const fieldsetDisabled = fieldset.disabled || disabled;
  const {
    controlProps: inputAriaProps,
    descriptionProps,
    labelProps,
  } = useAria({
    label,
    description,
    "aria-describedby": ariaDescribedBy,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    descriptionAssociation: "always",
  });
  const grouped = items.some(
    (entry): entry is ComboboxItemGroupProps<Value> => "items" in entry,
  );
  const sourceItems = React.useMemo<readonly any[]>(() => {
    if (!grouped) {
      return items as readonly ComboboxItemProps<Value>[];
    }

    return items.map<NormalizedGroup<Value>>((entry, index) => {
      if ("items" in entry) {
        return {
          value: `group-${index}`,
          label: entry.label,
          items: entry.items,
        };
      }

      return {
        value: `group-${index}`,
        label: null,
        items: [entry],
      };
    });
  }, [grouped, items]);
  const collection = React.useMemo(
    () =>
      UICombobox.createItems(sourceItems as any, {
        getValue: (item: ComboboxItemProps<Value>) => item.value,
        getLabel: (item: ComboboxItemProps<Value>) => item.label,
      }),
    [sourceItems],
  );
  const itemLookup = React.useMemo(() => {
    const map = new Map<Value, ComboboxItemProps<Value>>();

    for (const entry of items) {
      if ("items" in entry) {
        for (const item of entry.items) {
          map.set(item.value, item);
        }
      } else {
        map.set(entry.value, entry);
      }
    }

    return map;
  }, [items]);

  function renderItem(item: ComboboxItemProps<Value>, key: React.Key) {
    return (
      <UICombobox.Item
        key={key}
        value={item.value}
        disabled={item.disabled}
        data-slot="item"
        className={cn(styles.item(), ui?.item)}
      >
        <UICombobox.ItemIndicator
          data-slot="item-indicator"
          className={cn(styles.itemIndicator(), ui?.itemIndicator)}
        >
          <CheckIcon />
        </UICombobox.ItemIndicator>

        <span
          data-slot="item-text"
          className={cn(styles.itemText(), ui?.itemText)}
        >
          {item.label}
        </span>
      </UICombobox.Item>
    );
  }

  function renderInput(currentPlaceholder: string | undefined) {
    return (
      <UICombobox.Input
        {...inputAriaProps}
        id={inputId}
        placeholder={currentPlaceholder}
        data-slot="input"
        className={cn(styles.input(), ui?.input)}
      />
    );
  }

  return (
    <UICombobox.Root
      {...props}
      id={inputId}
      multiple={multiple}
      items={collection}
      disabled={fieldsetDisabled}
    >
      <div
        ref={ref}
        data-slot="root"
        data-disabled={fieldsetDisabled || undefined}
        data-multiple={multiple || undefined}
        className={cn(styles.root(), ui?.root, className)}
        style={style}
      >
        {label ? (
          <label
            {...labelProps}
            htmlFor={inputId}
            data-slot="label"
            className={cn(styles.label(), ui?.label)}
          >
            {label}
          </label>
        ) : null}

        <UICombobox.InputGroup
          data-slot="control"
          className={cn(styles.control(), ui?.control)}
        >
          <span
            aria-hidden="true"
            data-slot="glass"
            className={cn(styles.glass(), ui?.glass)}
          >
            <span
              aria-hidden="true"
              data-slot="overlay"
              className={cn(styles.overlay(), ui?.overlay)}
            />
          </span>

          {multiple ? (
            <UICombobox.Value>
              {(selectedValues: readonly Value[] | null | undefined) => {
                const selected = Array.isArray(selectedValues)
                  ? selectedValues
                  : [];
                return (
                  <UICombobox.Chips
                    render={chips}
                    data-slot="chips"
                    className={cn(styles.chips(), ui?.chips)}
                  >
                    {selected.map((value) => {
                      const item =
                        itemLookup.get(value) ?? {
                          value,
                          label: String(value),
                        };
                      const remove = chipRemove?.(item);

                      return (
                        <UICombobox.Chip
                          key={`${typeof value}:${String(value)}`}
                          data-slot="chip"
                          aria-label={item.label}
                          className={cn(styles.chip(), ui?.chip)}
                        >
                          <span
                            data-slot="chip-label"
                            className={cn(styles.chipLabel(), ui?.chipLabel)}
                          >
                            {item.label}
                          </span>

                          <UICombobox.ChipRemove
                            render={remove}
                            aria-label={remove ? undefined : `Remove ${item.label}`}
                            data-slot="chip-remove"
                            className={cn(
                              styles.chipRemove(),
                              ui?.chipRemove,
                            )}
                          >
                            {remove ? null : <CloseIcon />}
                          </UICombobox.ChipRemove>
                        </UICombobox.Chip>
                      );
                    })}

                    {renderInput(selected.length > 0 ? undefined : placeholder)}
                  </UICombobox.Chips>
                );
              }}
            </UICombobox.Value>
          ) : (
            renderInput(placeholder)
          )}

          {clear ? (
            <UICombobox.Clear
              render={clear}
              data-slot="clear"
              className={cn(styles.clear(), ui?.clear)}
            >
              {null}
            </UICombobox.Clear>
          ) : (
            <UICombobox.Clear
              aria-label="Clear selection"
              data-slot="clear"
              className={cn(styles.clear(), ui?.clear)}
            >
              <CloseIcon />
            </UICombobox.Clear>
          )}

          {trigger ? (
            <UICombobox.Trigger
              render={trigger}
              data-slot="trigger"
              className={cn(styles.trigger(), ui?.trigger)}
            />
          ) : (
            <UICombobox.Trigger
              aria-label="Open popup"
              data-slot="trigger"
              className={cn(styles.trigger(), ui?.trigger)}
            >
              <ChevronDownIcon />
            </UICombobox.Trigger>
          )}
        </UICombobox.InputGroup>

        {description ? (
          <span
            {...descriptionProps}
            data-slot="description"
            className={cn(styles.description(), ui?.description)}
          >
            {description}
          </span>
        ) : null}
      </div>

      <UICombobox.Portal>
        <UICombobox.Positioner
          data-slot="positioner"
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          collisionPadding={collisionPadding}
          className={cn(styles.positioner(), ui?.positioner)}
        >
          <UICombobox.Popup
            data-slot="popup"
            className={cn(styles.popup(), ui?.popup)}
          >
            <span
              aria-hidden="true"
              data-slot="popup-glass"
              className={cn(styles.popupGlass(), ui?.popupGlass)}
            >
              <span
                aria-hidden="true"
                data-slot="popup-overlay"
                className={cn(styles.popupOverlay(), ui?.popupOverlay)}
              />
            </span>

            <UICombobox.Empty
              data-slot="empty"
              className={cn(styles.empty(), ui?.empty)}
            >
              {empty}
            </UICombobox.Empty>

            <UICombobox.List
              data-slot="list"
              className={cn(styles.list(), ui?.list)}
            >
              {grouped
                ? (group: NormalizedGroup<Value>, index: number) => (
                    <UICombobox.Group
                      key={group.value || index}
                      items={group.items as any}
                      data-slot="group"
                      className={cn(styles.group(), ui?.group)}
                    >
                      {group.label !== undefined && group.label !== null ? (
                        <UICombobox.GroupLabel
                          data-slot="group-label"
                          className={cn(styles.groupLabel(), ui?.groupLabel)}
                        >
                          {group.label}
                        </UICombobox.GroupLabel>
                      ) : null}

                      <UICombobox.Collection>
                        {(item: ComboboxItemProps<Value>, itemIndex: number) =>
                          renderItem(item, itemIndex)
                        }
                      </UICombobox.Collection>
                    </UICombobox.Group>
                  )
                : (item: ComboboxItemProps<Value>, index: number) =>
                    renderItem(item, index)}
            </UICombobox.List>
          </UICombobox.Popup>
        </UICombobox.Positioner>
      </UICombobox.Portal>
    </UICombobox.Root>
  );
}

export { Combobox };
export type {
  ComboboxItemGroupProps,
  ComboboxItemProps,
  ComboboxProps,
};
