"use client";

import {
  Checkbox as UICheckbox,
  CheckboxGroup as UICheckboxGroup,
  CheckboxIndicator as UICheckboxIndicator,
  createCheckboxController,
  createCheckboxGroupController,
} from "@ui-sdk/react/checkbox";
import { type CheckboxGroupOptions } from "@ui-sdk/core/checkbox";
import { cn, type ClassValue } from "cn";
import { Check, Minus } from "lucide-react";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import theme from "@xingxingmofashu/ui/theme/checkbox";

type CheckboxSize = NonNullable<VariantProps<typeof theme>["size"]>;

type UICheckboxProps = React.ComponentProps<typeof UICheckbox>;
type CheckboxProps = Omit<UICheckboxProps, "className" | "size" | "style"> & {
  /** Tailwind classes merged into the checkbox. */
  className?: ClassValue;
  /** Inline styles forwarded to the checkbox. */
  style?: UICheckboxProps["style"];
  /** Visual size variant. */
  size?: CheckboxSize;
};

function Checkbox({ className, size, style, ...props }: CheckboxProps) {
  const styles = theme({ size });

  return (
    <UICheckbox
      {...props}
      style={style}
      className={cn(styles.root(), className)}
    />
  );
}

type UICheckboxGroupProps = React.ComponentProps<typeof UICheckboxGroup>;
type CheckboxGroupProps<T extends string = string> = Omit<
  UICheckboxGroupProps,
  "defaultValue" | "onValueChange" | "value" | "className" | "style"
> & {
  /** Controlled checked values. */
  value?: CheckboxGroupOptions<T>["value"];
  /** Checked values at first, when uncontrolled. */
  defaultValue?: CheckboxGroupOptions<T>["defaultValue"];
  /** Called when the checked values want to change. */
  onValueChange?: CheckboxGroupOptions<T>["onValueChange"];
  /** Tailwind classes merged into the group. */
  className?: ClassValue;
  /** Inline styles forwarded to the group. */
  style?: UICheckboxGroupProps["style"];
};

function CheckboxGroup<T extends string = string>({
  className,
  style,
  ...props
}: CheckboxGroupProps<T>) {
  return (
    <UICheckboxGroup
      {...(props as React.ComponentProps<typeof UICheckboxGroup>)}
      style={style}
      className={cn(theme().group(), className)}
    />
  );
}

type UICheckboxIndicatorProps = React.ComponentProps<typeof UICheckboxIndicator>;
type CheckboxIndicatorProps = Omit<
  UICheckboxIndicatorProps,
  "children" | "className" | "style"
> & {
  /** Indicator content, or a function of the checkbox state. */
  children?: UICheckboxIndicatorProps["children"];
  /** Tailwind classes merged into the indicator. */
  className?: ClassValue;
  /** Inline styles forwarded to the indicator. */
  style?: UICheckboxIndicatorProps["style"];
};

function CheckboxIndicator({
  children,
  className,
  style,
  ...props
}: CheckboxIndicatorProps) {
  const styles = theme();

  return (
    <UICheckboxIndicator
      {...props}
      style={style}
      className={cn(styles.indicator(), className)}
    >
      {children === undefined
        ? (state) =>
            state.indeterminate ? (
              <Minus aria-hidden="true" />
            ) : (
              <Check aria-hidden="true" />
            )
        : children}
    </UICheckboxIndicator>
  );
}

export {
  Checkbox,
  CheckboxGroup,
  CheckboxIndicator,
  createCheckboxController,
  createCheckboxGroupController,
};
export type {
  CheckboxGroupProps,
  CheckboxIndicatorProps,
  CheckboxProps,
  CheckboxSize,
};
export type {
  CheckboxApi,
  CheckboxChangeOptions,
  CheckboxCheckedChangeReason,
  CheckboxController,
  CheckboxGroupApi,
  CheckboxGroupChangeOptions,
  CheckboxGroupController,
  CheckboxGroupOptions,
  CheckboxGroupPrimitive,
  CheckboxGroupState,
  CheckboxGroupValueChangeReason,
  CheckboxIndicatorState,
  CheckboxOptions,
  CheckboxPrimitive,
  CheckboxState,
  CheckedState,
} from "@ui-sdk/core/checkbox";
