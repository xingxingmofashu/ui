"use client";

import { Radio as UIRadio } from "@base-ui/react/radio";
import { RadioGroup as UIRadioGroup } from "@base-ui/react/radio-group";
import { cn, type ClassValue } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import { useAria } from "../composables/use-aria";
import { useFieldset } from "../composables/use-fieldset";
import { useGroupControl } from "../composables/use-group-control";
import { type ComponentConfig } from "../internal/tv";
import theme from "../theme/radio-group";
import { mergeUI } from "../utils/ui";

type RadioGroup = ComponentConfig<typeof theme>;

const itemStyles = theme();

/** One option managed by the radio group. */
type RadioGroupItemProps<Value = any> = Omit<
  UIRadio.Root.Props<Value>,
  "className" | "children" | "style"
> & {
  /** Visible label rendered next to the control. */
  label?: React.ReactNode;
  /** Supporting text rendered under the label. */
  description?: React.ReactNode;
  /** Tailwind classes merged into the item root. */
  className?: ClassValue;
  /** Inline styles merged into the same element as `className`. */
  style?: React.CSSProperties;
  /** Tailwind classes for this item's internal slots, keyed by `data-slot`. */
  ui?: Partial<
    Pick<
      RadioGroup["slots"],
      | "item"
      | "box"
      | "glass"
      | "overlay"
      | "indicator"
      | "dot"
      | "wrapper"
      | "itemLabel"
      | "itemDescription"
    >
  >;
};

type RadioGroupProps<Value = any> = Omit<
  UIRadioGroup.Props<Value>,
  "className" | "children" | "style"
> &
  VariantProps<typeof theme> & {
    /** Options rendered by the radio group. */
    items: readonly RadioGroupItemProps<Value>[];
    /** Visible label for the group. */
    label?: React.ReactNode;
    /** Supporting text rendered under the group label. */
    description?: React.ReactNode;
    /** Tailwind classes merged into the group root. */
    className?: ClassValue;
    /** Inline styles merged into the same element as `className`. */
    style?: React.CSSProperties;
    /** Tailwind classes for internal slots, keyed by `data-slot`. */
    ui?: RadioGroup["slots"];
  };

function RadioGroup<Value>({
  className,
  ui,
  size,
  items,
  label,
  description,
  disabled,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: RadioGroupProps<Value>) {
  const styles = theme({ size });
  const fieldset = useFieldset();
  const fieldsetDisabled = fieldset.disabled || disabled;
  const { controlProps, descriptionProps, labelProps } = useAria({
    description,
    label,
    "aria-describedby": ariaDescribedBy,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
  });

  // Match Base UI's CheckboxGroup: the group is the field's control and takes
  // its name from `aria-labelledby`. Tell the wrapper Field to drop `htmlFor`
  // so its label does not point at one arbitrary radio inside the group.
  useGroupControl();

  return (
    <UIRadioGroup
      {...props}
      {...controlProps}
      disabled={fieldsetDisabled}
      data-slot="root"
      className={cn(styles.root(), ui?.root, className)}
    >
      {label || description ? (
        <div data-slot="header" className={cn(styles.header(), ui?.header)}>
          {label ? (
            <span
              {...labelProps}
              data-slot="label"
              className={cn(styles.label(), ui?.label)}
            >
              {label}
            </span>
          ) : null}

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
      ) : null}

      <div data-slot="items" className={cn(styles.items(), ui?.items)}>
        {items.map((item, index) => (
          <RadioGroupItem
            key={index}
            {...item}
            ui={mergeUI<RadioGroup["slots"]>(
              { wrapper: styles.wrapper() },
              ui,
              item.ui,
            )}
          />
        ))}
      </div>
    </UIRadioGroup>
  );
}

function RadioGroupItem<Value>({
  className,
  ui,
  label,
  description,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: RadioGroupItemProps<Value>) {
  const { controlProps, descriptionProps, labelProps } = useAria({
    description,
    label,
    "aria-describedby": ariaDescribedBy,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
  });

  return (
    <UIRadio.Root
      {...props}
      {...controlProps}
      data-slot="item"
      className={cn(itemStyles.item(), ui?.item, className)}
    >
      <span data-slot="box" className={cn(itemStyles.box(), ui?.box)}>
        <span
          aria-hidden="true"
          data-slot="glass"
          className={cn(itemStyles.glass(), ui?.glass)}
        >
          <span
            aria-hidden="true"
            data-slot="overlay"
            className={cn(itemStyles.overlay(), ui?.overlay)}
          />
        </span>

        <UIRadio.Indicator
          keepMounted
          aria-hidden="true"
          data-slot="indicator"
          className={cn(itemStyles.indicator(), ui?.indicator)}
        >
          <span data-slot="dot" className={cn(itemStyles.dot(), ui?.dot)} />
        </UIRadio.Indicator>
      </span>

      {label || description ? (
        <span
          data-slot="wrapper"
          className={cn(itemStyles.wrapper(), ui?.wrapper)}
        >
          {label ? (
            <span
              {...labelProps}
              data-slot="item-label"
              className={cn(itemStyles.itemLabel(), ui?.itemLabel)}
            >
              {label}
            </span>
          ) : null}

          {description ? (
            <span
              {...descriptionProps}
              data-slot="item-description"
              className={cn(
                itemStyles.itemDescription(),
                ui?.itemDescription,
              )}
            >
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
    </UIRadio.Root>
  );
}

export { RadioGroup };
export type { RadioGroupItemProps, RadioGroupProps };
