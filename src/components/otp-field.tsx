"use client";

import { OTPField as UIOTPField } from "@base-ui/react/otp-field";
import { cn, type ClassValue } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import { useFieldset } from "../composables/use-fieldset";
import { type ComponentConfig } from "../internal/tv";
import theme from "../theme/otp-field";

type OTPField = ComponentConfig<typeof theme>;

interface OTPFieldProps
  extends Omit<UIOTPField.Root.Props, "children" | "className" | "style">,
    VariantProps<typeof theme> {
  /** Tailwind classes merged into the root element. */
  className?: ClassValue;
  /** Inline styles merged into the same element as `className`. */
  style?: React.CSSProperties;
  /** Tailwind classes for internal slots, keyed by `data-slot`. */
  ui?: OTPField["slots"];
}

function OTPField({
  className,
  ui,
  size,
  length,
  disabled,
  style,
  ...props
}: OTPFieldProps) {
  const styles = theme({ size });
  const fieldset = useFieldset();
  const fieldsetDisabled = fieldset.disabled || disabled;

  return (
    <UIOTPField.Root
      {...props}
      length={length}
      disabled={fieldsetDisabled}
      data-slot="root"
      className={cn(styles.root(), ui?.root, className)}
      style={style}
    >
      {Array.from({ length }, (_, index) => (
        <span
          key={index}
          data-slot="slot"
          className={cn(styles.slot(), ui?.slot)}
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

          <UIOTPField.Input
            data-slot="input"
            className={cn(styles.input(), ui?.input)}
          />
        </span>
      ))}
    </UIOTPField.Root>
  );
}

export { OTPField };
export type { OTPFieldProps };
