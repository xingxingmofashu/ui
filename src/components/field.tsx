"use client";

import { Field as UIField } from "@base-ui/react/field";
import { cn, type ClassValue } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import {
  GroupControlProvider,
  useGroupControlFlag,
} from "../composables/use-group-control";
import { type ComponentConfig } from "../internal/tv";
import theme from "../theme/field";

type Field = ComponentConfig<typeof theme>;

interface FieldProps
  extends Omit<UIField.Root.Props, "children" | "className" | "style">,
    VariantProps<typeof theme> {
  /** Single form control labelled and validated by the field. */
  children: React.ReactElement;
  /** Visible label associated with the control. */
  label?: React.ReactNode;
  /** Supporting text rendered under the control. */
  description?: React.ReactNode;
  /** Error message shown under the control. Accepts any React node. */
  error?: React.ReactNode;
  /** Tailwind classes merged into the field root. */
  className?: ClassValue;
  /** Inline styles merged into the same element as `className`. */
  style?: React.CSSProperties;
  /** Tailwind classes for internal slots, keyed by `data-slot`. */
  ui?: Field["slots"];
}

function FieldLabel({ label, ui }: Pick<FieldProps, "label" | "ui">) {
  const styles = theme();
  const grouped = useGroupControlFlag();

  if (!label) {
    return null;
  }

  return (
    <UIField.Label
      {...(grouped ? { htmlFor: undefined } : {})}
      data-slot="label"
      className={cn(styles.label(), ui?.label)}
    >
      {label}
    </UIField.Label>
  );
}

function FieldError({
  error,
  ui,
}: Pick<FieldProps, "error" | "ui">) {
  const styles = theme();

  return (
    <UIField.Error
      {...(error ? { match: true, children: error } : {})}
      data-slot="error"
      className={cn(styles.error(), ui?.error)}
    />
  );
}

function Field({
  children,
  className,
  ui,
  size,
  label,
  description,
  error,
  invalid,
  disabled,
  ...props
}: FieldProps) {
  const styles = theme({ size });

  return (
    <GroupControlProvider>
      <UIField.Root
        {...props}
        disabled={disabled}
        invalid={invalid || (error ? true : undefined)}
        data-slot="root"
        className={cn(styles.root(), ui?.root, className)}
      >
        <FieldLabel label={label} ui={ui} />

        {children}

        <FieldError error={error} ui={ui} />

        {description ? (
          <UIField.Description
            data-slot="description"
            className={cn(styles.description(), ui?.description)}
          >
            {description}
          </UIField.Description>
        ) : null}
      </UIField.Root>
    </GroupControlProvider>
  );
}

export { Field };
export type { FieldProps };
