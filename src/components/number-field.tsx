"use client";

import { NumberField as UINumberField } from "@base-ui/react/number-field";
import { cn, type ClassValue } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import { useFieldset } from "../composables/use-fieldset";
import { type ComponentConfig } from "../internal/tv";
import theme from "../theme/number-field";

import { DashIcon } from "./icons/dash";
import { PlusIcon } from "./icons/plus";

type NumberField = ComponentConfig<typeof theme>;

interface NumberFieldProps
  extends Omit<
      UINumberField.Root.Props,
      | "aria-describedby"
      | "aria-label"
      | "aria-labelledby"
      | "children"
      | "className"
      | "style"
    >,
    VariantProps<typeof theme> {
  /** Accessible name for the field when no visible label is rendered. */
  "aria-label"?: string;
  /** Names the field from another element. */
  "aria-labelledby"?: string;
  /** Additional description IDs applied to the field input. */
  "aria-describedby"?: string;
  /** Accessible name for the decrement button. */
  decrementLabel?: string;
  /** Accessible name for the increment button. */
  incrementLabel?: string;
  /** Tailwind classes merged into the root element. */
  className?: ClassValue;
  /** Inline styles merged into the same element as `className`. */
  style?: React.CSSProperties;
  /** Tailwind classes for internal slots, keyed by `data-slot`. */
  ui?: NumberField["slots"];
}

function NumberField({
  className,
  ui,
  size,
  decrementLabel = "Decrease",
  incrementLabel = "Increase",
  disabled,
  style,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: NumberFieldProps) {
  const styles = theme({ size });
  const fieldset = useFieldset();
  const fieldsetDisabled = fieldset.disabled || disabled;

  return (
    <UINumberField.Root
      {...props}
      disabled={fieldsetDisabled}
      data-slot="root"
      className={cn(styles.root(), ui?.root, className)}
      style={style}
    >
      <UINumberField.Group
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

        <UINumberField.Decrement
          aria-label={decrementLabel}
          data-slot="decrement"
          className={cn(styles.decrement(), ui?.decrement)}
        >
          <DashIcon />
        </UINumberField.Decrement>

        <UINumberField.Input
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          data-slot="input"
          className={cn(styles.input(), ui?.input)}
        />

        <UINumberField.Increment
          aria-label={incrementLabel}
          data-slot="increment"
          className={cn(styles.increment(), ui?.increment)}
        >
          <PlusIcon />
        </UINumberField.Increment>
      </UINumberField.Group>
    </UINumberField.Root>
  );
}

export { NumberField };
export type { NumberFieldProps };
