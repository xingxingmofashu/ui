"use client";

import {
  Field as UIField,
  FieldControl as UIFieldControl,
  FieldDescription as UIFieldDescription,
  FieldError as UIFieldError,
  FieldGroup as UIFieldGroup,
  FieldLabel as UIFieldLabel,
  FieldLegend as UIFieldLegend,
  FieldSet as UIFieldSet,
  useFieldControl,
} from "@ui-sdk/react/field";
import { cn, type ClassValue } from "cn";
import * as React from "react";

import theme from "@xingxingmofashu/ui/theme/field";

type UIFieldProps = React.ComponentProps<typeof UIField>;
type FieldProps = Omit<UIFieldProps, "className" | "style"> & {
  /** Tailwind classes merged into the field. */
  className?: ClassValue;
  /** Inline styles forwarded to the field. */
  style?: UIFieldProps["style"];
};

function Field({ className, style, ...props }: FieldProps) {
  return (
    <UIField
      {...props}
      style={style}
      className={cn(theme().root(), className)}
    />
  );
}

type UIFieldLabelProps = React.ComponentProps<typeof UIFieldLabel>;
type FieldLabelProps = Omit<UIFieldLabelProps, "className" | "style"> & {
  /** Tailwind classes merged into the label. */
  className?: ClassValue;
  /** Inline styles forwarded to the label. */
  style?: UIFieldLabelProps["style"];
};

function FieldLabel({ className, style, ...props }: FieldLabelProps) {
  return (
    <UIFieldLabel
      {...props}
      style={style}
      className={cn(theme().label(), className)}
    />
  );
}

type UIFieldDescriptionProps = React.ComponentProps<typeof UIFieldDescription>;
type FieldDescriptionProps = Omit<
  UIFieldDescriptionProps,
  "className" | "style"
> & {
  /** Tailwind classes merged into the description. */
  className?: ClassValue;
  /** Inline styles forwarded to the description. */
  style?: UIFieldDescriptionProps["style"];
};

function FieldDescription({
  className,
  style,
  ...props
}: FieldDescriptionProps) {
  return (
    <UIFieldDescription
      {...props}
      style={style}
      className={cn(theme().description(), className)}
    />
  );
}

type UIFieldErrorProps = React.ComponentProps<typeof UIFieldError>;
type FieldErrorProps = Omit<UIFieldErrorProps, "className" | "style"> & {
  /** Tailwind classes merged into the error message. */
  className?: ClassValue;
  /** Inline styles forwarded to the error message. */
  style?: UIFieldErrorProps["style"];
};

function FieldError({ className, style, ...props }: FieldErrorProps) {
  return (
    <UIFieldError
      {...props}
      style={style}
      className={cn(theme().error(), className)}
    />
  );
}

type FieldControlUI = {
  glass?: ClassValue;
  overlay?: ClassValue;
};

type UIFieldControlProps = React.ComponentProps<typeof UIFieldControl>;
type FieldControlProps = Omit<UIFieldControlProps, "className" | "style"> & {
  /** Tailwind classes merged into the control. */
  className?: ClassValue;
  /** Inline styles forwarded to the control. */
  style?: UIFieldControlProps["style"];
  /** Tailwind classes for internal decoration slots. */
  ui?: FieldControlUI;
};

function FieldControl({ className, style, ui, ...props }: FieldControlProps) {
  const styles = theme();

  return (
    <span className={styles.controlRoot()}>
      <span
        aria-hidden="true"
        data-ui-slot="glass"
        className={cn(styles.controlGlass(), ui?.glass)}
      >
        <span
          aria-hidden="true"
          data-ui-slot="overlay"
          className={cn(styles.controlOverlay(), ui?.overlay)}
        />
      </span>
      <UIFieldControl
        {...props}
        style={style}
        className={cn(styles.control(), className)}
      />
    </span>
  );
}

type UIFieldSetProps = React.ComponentProps<typeof UIFieldSet>;
type FieldSetProps = Omit<UIFieldSetProps, "className" | "style"> & {
  /** Tailwind classes merged into the field set. */
  className?: ClassValue;
  /** Inline styles forwarded to the field set. */
  style?: UIFieldSetProps["style"];
};

function FieldSet({ className, style, ...props }: FieldSetProps) {
  return (
    <UIFieldSet
      {...props}
      style={style}
      className={cn(theme().set(), className)}
    />
  );
}

type UIFieldLegendProps = React.ComponentProps<typeof UIFieldLegend>;
type FieldLegendProps = Omit<UIFieldLegendProps, "className" | "style"> & {
  /** Tailwind classes merged into the legend. */
  className?: ClassValue;
  /** Inline styles forwarded to the legend. */
  style?: UIFieldLegendProps["style"];
};

function FieldLegend({ className, style, ...props }: FieldLegendProps) {
  return (
    <UIFieldLegend
      {...props}
      style={style}
      className={cn(theme().legend(), className)}
    />
  );
}

type UIFieldGroupProps = React.ComponentProps<typeof UIFieldGroup>;
type FieldGroupProps = Omit<UIFieldGroupProps, "className" | "style"> & {
  /** Tailwind classes merged into the field group. */
  className?: ClassValue;
  /** Inline styles forwarded to the field group. */
  style?: UIFieldGroupProps["style"];
};

function FieldGroup({ className, style, ...props }: FieldGroupProps) {
  return (
    <UIFieldGroup
      {...props}
      style={style}
      className={cn(theme().group(), className)}
    />
  );
}

export {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  useFieldControl,
};
export type {
  FieldControlProps,
  FieldControlUI,
  FieldDescriptionProps,
  FieldErrorProps,
  FieldGroupProps,
  FieldLabelProps,
  FieldLegendProps,
  FieldProps,
  FieldSetProps,
};
export type {
  FieldApi,
  FieldDescriptionState,
  FieldErrorState,
  FieldGroupPrimitive,
  FieldOptions,
  FieldPrimitive,
  FieldSetOptions,
  FieldSetPrimitive,
  FieldSetState,
  FieldState,
  ValidityKey,
} from "@ui-sdk/core/field";
